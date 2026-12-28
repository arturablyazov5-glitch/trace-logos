import test from 'node:test';
import assert from 'node:assert/strict';
import {findLogos} from './finder.js';
import {publicUrl, load} from './network.js';
import {isPublic} from './local.js';
import worker from './worker.js';
import {decodeImage,paintMask} from './artwork.js';

const url = new URL('https://example.org/');
const svg = (width, color = 'currentColor') => '<svg viewBox="0 0 '+width+' 30"><path d="M0 0H20V20Z" fill="'+color+'"/></svg>';
function scan(html, files = {}) {
  const request = async address => {
    const body = address.href === url.href ? html : files[address.pathname];
    return new Response(body, {status:body ? 200 : 404});
  };
  return findLogos(url,request,AbortSignal.timeout(1000));
}

test('split logo in homepage link keeps both originals and a combined full file', async () => {
  const {items} = await scan('<a href="/"><span data-test-id="logo">'+svg(30)+svg(107)+'</span></a>'+
    '<nav><a href="/"><span class="icon">'+svg(16)+'</span></a></nav>'+
    '<div class="partners"><img src="/logo.svg"></div><link rel="icon" href="/icon.svg" type="image/svg+xml">',
    {'/icon.svg':svg(30,'blue'),'/logo.svg':svg(90,'red')});
  assert.deepEqual(items.map(i => [i.kind,i.source]), [['full','combined'],['mark','inline'],['mark','icon']]);
  assert.equal(items[0].width,143);
  assert.equal(items[0].data.match(/<path/g).length,2);
  assert.equal(items[2].url,'https://example.org/icon.svg');
});

test('direct URL, structured data and repeated footer image',async () => {
  const {items} = await scan('<header><a href="/"><img src="logo.svg"></a></header><footer><img src="logo.svg"></footer>'+
    '<script type="application/ld+json">{"@graph":[{"@type":"Organization","logo":{"url":"/square.svg"}}]}</script>',
    {'/logo.svg':svg(110),'/square.svg':svg(24)});
  assert.equal(items.length,2);
  assert.equal(items[0].url,'https://example.org/logo.svg');
  assert.equal(items[1].source,'schema');
});

test('resolve CSS background, manifest and sprite',async () => {
  const {items} = await scan('<link rel="manifest" href="/manifest.json"><link rel="stylesheet" href="/css/a.css">',
    {'/css/a.css':'.header-logo {background:url(../logo.svg)}','/logo.svg':svg(90),
     '/manifest.json':'{"icons":[{"src":"icon.svg"}]}','/icon.svg':svg(26)});
  assert.deepEqual(items.map(i => i.kind), ['full','mark']);
  const result = await scan('<svg><symbol id="brand" viewBox="0 0 120 30"><path d="M0 0H20V20Z"/></symbol></svg>'+
    '<header><svg class="logo" viewBox="0 0 120 30"><use href="#brand"/></svg></header>');
  assert.equal(result.items[0].kind,'full');
  assert.match(result.items[0].data,/<path/);
});

test('no fabricated assets from blank pages or broken images',async () => {
  const {items} = await scan('<header><img class="logo" src="/broken.svg"></header><article><img src="/promo.png"></article>',
    {'/broken.svg':'<html>404</html>'});
  assert.deepEqual(items,[]);
});

test('static SVG output rejects active content and external paint', () => {
  const file = decodeImage(new TextEncoder().encode('<svg viewBox="0 0 60 30" onload="bad()"><script>bad()</script>'+
    '<foreignObject><iframe/></foreignObject><path style="fill:url(https://example.net/x)" onclick="bad()" d="M1 1H5V9Z"/></svg>'));
  assert.doesNotMatch(file.data,/script|iframe|foreignObject|https:|onload|onclick|bad\(/);
  assert.match(file.data,/<path d=/);
});

test('local and non-web URLs and non-public DNS answers stay blocked', async () => {
  for (const raw of ['http://127.1','http://[::1]','https://user@site.org','file:///etc','https://a.internal','https://a.org:8080']) {
    assert.equal(publicUrl(raw),null);
  }
  for (const ip of ['127.0.0.1','10.0.0.1','169.254.169.254','::ffff:127.0.0.1','fd00::1','::1']) assert.equal(isPublic(ip),false);
  let calls = 0;
  await assert.rejects(load(url,async () => {
    calls++;
    return Response.redirect('http://127.0.0.1');
  },null,128,'text/html'));
  assert.equal(calls,1);
  await assert.rejects(load(url,async () => new Response('123'),null,2,'text/html'),/size/);
});

test('worker checks origin and rate before a scan', async () => {
  const env = {SEARCH_LIMIT:{limit:async () => ({success:false})}};
  assert.equal((await worker.fetch(new Request(url),env)).status,403);
  const req = new Request(url,{method:'POST',headers:{Origin:'https://trace-logos.ru'}});
  assert.equal((await worker.fetch(req,env)).status,429);
});

test('a product photo mentioning the company logo is not a logo', async () => {
  const {items} = await scan('<div class="tile-wrapper"><img alt="Card with Example logo" src="promo_card.jpg"></div>'+
    '<img class="logo" src="logo.svg">',{'/promo_card.jpg':svg(180),'/logo.svg':svg(110)});
  assert.deepEqual(items.map(i => i.url),['https://example.org/logo.svg']);
});

test('brand in a navigation wrapper retains class-based paint, not the menu next to it', async () => {
  const {items} = await scan('<style>:root{--accent:#d00914}.badge_N{fill:var(--accent)}</style>'+
    '<div role="navigation" data-test-id="pro-partner-header"><div><svg aria-label="Example" class="logo_N" fill="none" viewBox="0 0 24 24">'+
    '<path class="badge_N" d="M1 1L12 12L5 20Z"/></svg><svg class="menu" viewBox="0 0 20 20"><path d="M2 3H20"/></svg></div></div>');
  assert.equal(items.length,1);
  assert.match(items[0].data,/fill="#d00914"/);
});

test('SVG style in defs is resolved without exporting the stylesheet', async () => {
  const {items} = await scan('<img class="logo" src="/logo.svg">',{
    '/logo.svg':'<svg width="140" height="30"><defs><style>.cls-1{fill:#2088de;stroke:url(https://other.example/x)}</style></defs><path class="cls-1" d="M0 0L40 10Z"/></svg>'
  });
  assert.match(items[0].data,/fill="#2088de"/);
  assert.doesNotMatch(items[0].data,/style|stroke|https:/);
});

test('an anonymous language subdomain can supply the icon and the homepage the wordmark', async () => {
  const seen = [];
  const files = {
    'https://ru.example.org/search/':'<style>:root{--brand:#ef0022}</style><link rel="mask-icon" color="var(--brand)" href="/mask.svg">',
    'https://ru.example.org/mask.svg':svg(30),
    'https://example.org/':'<header><a href="/"><div data-test-id="header-logo">'+svg(127)+'</div></a></header>'
  };
  const page = async address => {
    seen.push(address.href);
    return new Response(files[address.href],{status:files[address.href] ? 200 : 404});
  };
  const {items} = await findLogos(new URL('https://ru.example.org/search/'),page,AbortSignal.timeout(1000));
  assert.equal(items.length,2);
  assert.match(items.find(i=>i.kind==='mark').data,/color="#ef0022"/);
  assert.equal(items.find(i=>i.kind==='full').width,127);
  assert.ok(seen.every(h=>new URL(h).hostname.endsWith('example.org')));
});

test('render a JS shell only when needed and retain static files if rendering fails', async () => {
  let calls = 0;
  let html = '<script src="/bundle.js"></script><link rel="icon" href="/icon.svg">';
  const request = async address=>new Response(address.pathname==='/' ? html : svg(30));
  const rendered = '<header><a href="/"><img src="/wide.svg" class="logo"></a></header>';
  const render = async()=>{calls++;return rendered;};
  const scanPage = fn => findLogos(url, address=>address.pathname==='/wide.svg' ? new Response(svg(90)) : request(address),AbortSignal.timeout(2000),fn);
  assert.equal((await scanPage(render)).items.length,2);
  assert.equal((await scanPage(()=>{throw Error('timeout')})).items[0].source,'icon');
  html += rendered;
  await scanPage(render);
  assert.equal(calls,1);
});

test('domain index distinguishes the main company, products and shared press kits', async () => {
  const {finderIndex} = await import('../scripts/lib/finder-index.js');
  const entry = (name, tags, slug)=>({name,tags,brandUrl:'https://example.org/press/',svgUrl:'https://trace-logos.ru/assets/logos/svgs/'+slug+'.svg'});
  const data = [entry('Example Store','shop.example.org','shop'),entry('Example','example.org','example'),
    entry('Example Search','search.example.org','search'),{...entry('New','new.example.org','placeholder'),comingSoon:true}];
  const index = finderIndex(data);
  assert.deepEqual(index,finderIndex(data.reverse()));
  assert.deepEqual(index['example.org'],['/assets/logos/svgs/example.svg']);
  assert.deepEqual(index['shop.example.org'],['/assets/logos/svgs/shop.svg']);
  assert.equal(index['new.example.org'],undefined);
});

test('follow one linked brand page on the same origin when the site only provides an icon',async()=>{
  const {items}=await scan('<link rel="icon" href="/icon.svg"><a href="/about/">About</a><a href="/brand-kit/">Kit</a>',{
    '/icon.svg':svg(30),'/brand-kit/':'<a download href="/assets/logo-horizontal.svg">Download</a>',
    '/assets/logo-horizontal.svg':svg(154),'/about/':'<img class="logo" src="/wrong.svg">','/wrong.svg':svg(102)
  });
  assert.deepEqual(items.map(i=>i.width),[154,30]);
  assert.equal(items[0].url,'https://example.org/assets/logo-horizontal.svg');
});

test('find labelled downloads on a brand subdomain of the same site', async () => {
  const files = {
    'https://example.org/': '<link rel="icon" href="/icon.svg"><a href="https://brand.other.org/">Brand</a><a href="https://brand.example.org/">Brand</a>',
    'https://example.org/icon.svg': svg(30),
    'https://brand.example.org/': '<a href="/assets/1.svg" aria-label="Download wordmark SVG">SVG</a><a href="/assets/reviews.svg">Logo</a>',
    'https://brand.example.org/assets/1.svg': svg(126),
  };
  const requested = [];
  const {items} = await findLogos(url, async address => {
    requested.push(address.href);
    return new Response(files[address.href], {status:files[address.href] ? 200 : 404});
  }, AbortSignal.timeout(1000));
  assert.equal(items[0].kind, 'full');
  assert.equal(items[0].brandKitUrl, 'https://brand.example.org/');
  assert.equal(items[0].url, 'https://brand.example.org/assets/1.svg');
  assert(!requested.includes('https://brand.other.org/'));
  assert(!requested.includes('https://brand.example.org/assets/reviews.svg'));
});

test('read publisher logo, linked image objects, object SVG and explicit logo metadata',async()=>{
  const {items}=await scan('<script type="application/ld+json">{"@graph":[{"@type":"Article","publisher":{"logo":{"@id":"#brand"}}},{"@id":"#brand","url":"/logo.svg"}]}</script><meta property="og:logo" content="/mark.svg">',
    {'/logo.svg':svg(180),'/mark.svg':svg(30)});
  assert.equal(items.length,2);
  assert.ok(items.every(i=>i.source==='schema'));
  const embedded=await scan('<header><a href="/"><object data="/brand-logo.svg"></object></a></header>',{'/brand-logo.svg':svg(110)});
  assert.equal(embedded.items[0].width,110);
});

test('ignore unrelated hosts and arbitrary query links when looking for a press page', async()=>{
  const requests=[];
  await findLogos(url,async address=>{
    requests.push(address.hostname+address.pathname);
    if (address.pathname==='/') return new Response('<a href="https://other.example/press">Press</a><a href="/about?event=5">About</a>');
    return new Response(null,{status:404});
  },AbortSignal.timeout(1000));
  assert.deepEqual(requests,['example.org/','example.org/favicon.ico','example.org/sitemap.xml','example.org/robots.txt']);
});

test('distinguish an access restriction and a timeout from an empty page',async()=>{
  const {handle}=await import('./worker.js');
  for(const [status,expected] of [[403,'blocked'],[429,'blocked'],[504,'timeout'],[200,undefined]]){
    const req=new Request(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:url.href})});
    const result=await handle(req,async()=>new Response('<html></html>',{status}));
    const body=await result.json();
    assert.equal(body.error,expected);
    if (!expected) assert.deepEqual(body.items,[]);
  }
});

test('support a direct vector link without executing embedded scripts', async()=>{
  const {items}=await findLogos(new URL('https://example.org/badge.svg'),async()=>new Response(svg(90)),AbortSignal.timeout(1000));
  assert.equal(items[0].url,'https://example.org/badge.svg');
  assert.equal(items[0].kind,'full');
});

test('cancellation while a browser starts keeps the already loaded site icon',async()=>{
  const controller = new AbortController();
  const request = async address=>new Response(address.pathname==='/' ?
    '<script src="/app.js"></script><link rel="icon" href="/icon.svg">' : svg(30));
  const result = await findLogos(url,request,controller.signal,()=>{
    controller.abort();
    return new Promise(()=>{});
  });
  assert.equal(result.items[0].source,'icon');
});

test('a landscape favicon remains a mark with its actual dimensions',async()=>{
  const {items} = await scan('<link rel="icon" href="/favicon.svg"><header><a href="/" class="logo">Text only</a></header>',{
    '/favicon.svg':svg(49)
  });
  assert.equal(items.length,1);
  assert.deepEqual([items[0].kind,items[0].source,items[0].width,items[0].height],['mark','icon',49,30]);
});

test('local menu anchors and toggles cannot impersonate a home link',async()=>{
  const {items} = await scan('<header><a href="#menuopen"><img src="photo.svg"></a>'+
    '<a href="/#navigation"><img class="logo" src="control.svg"></a>'+
    '<button aria-expanded="false"><span class="logo">'+svg(32)+'</span></button>'+
    '<a href="/"><img src="wide.svg" width="130" height="32"></a></header>',
    {'/photo.svg':svg(30),'/control.svg':svg(31),'/wide.svg':svg(122)});
  assert.deepEqual(items.map(i=>i.width),[122]);
});

test('reject client strips, third party file names, unrelated anchors and payment icons',async()=>{
  const {items} = await scan('<footer><div class="trusted-by"><img class="logo" src="third.svg"></div>'+
    '<img class="logo" src="/somebody_logo_2020.png"><a href="tel:123"><img class="tn-atom__img" src="provider_logo.svg"></a></footer>'+
    '<div class="logos"><img alt="logo" src="logo.svg"></div>'+
    '<a href="https://elsewhere.org/"><img class="logo" src="example.svg"></a>'+
    '<header><img src="/example-logo.svg"></header>',
    {'/third.svg':svg(30),'/somebody_logo_2020.png':svg(29),'/provider_logo.svg':svg(33),'/logo.svg':svg(150),
    '/example.svg':svg(70),'/example-logo.svg':svg(147)});
  assert.deepEqual(items.map(i=>i.width),[147]);
});

test('anonymous positioned images in a builder header prefer original files, never lower tool icons',async()=>{
  const block = (x,y,w,src) => '<div data-elem-type="image" data-field-top-value="'+y+'" data-field-left-value="'+x+
    '" data-field-height-value="40" data-field-width-value="'+w+'"><div><img class="tn-atom__img t-img" data-original="'+src+'" src="/placeholder.svg"></div></div>';
  for (const [file,width] of [['/_.svg',51],['/Logo_4.svg',77],['/asset.svg',130]]) {
    const {items}=await scan(block(940,14,40,'/x.svg')+block(24,16,width,file)+block(20,360,104,'/else_logo.svg'),
      {[file]:svg(width),'/placeholder.svg':svg(42),'/x.svg':svg(30),'/else_logo.svg':svg(160)});
    assert.deepEqual(items.map(i=>i.url),['https://example.org'+file]);
  }
});

test('header dimensions work without a specific builder or filename',async()=>{
  const {items}=await scan('<header><img width="133" height="32" src="/7cf.svg"><img width="24" height="24" src="7a.svg"></header>',
    {'/7cf.svg':svg(133),'/7a.svg':svg(24)});
  assert.deepEqual(items.map(i=>i.width),[133]);
});

test('follow a bounded sitemap index via robots and pick an internal press kit',async()=>{
  const files={
    '/':'<link rel="icon" href="/icon.svg">','/icon.svg':svg(30),
    '/robots.txt':'Sitemap: https://unrelated.org/sitemap.xml\nSitemap: https://example.org/maps.xml',
    '/maps.xml':'<sitemapindex><sitemap><loc>https://example.org/page-sitemap.xml</loc></sitemap></sitemapindex>',
    '/page-sitemap.xml':'<urlset><url><loc>https://other.example/brand</loc></url><url><loc>https://example.org/partners/brand</loc></url>'+
      '<url><loc>https://example.org/about?key=123</loc></url><url><loc><![CDATA[https://example.org/press-kit/]]></loc></url></urlset>',
    '/press-kit/':'<a href="/files/logo-full.svg">Download</a>','/files/logo-full.svg':svg(132)
  };
  const requests=[];
  const {items}=await findLogos(url,async address=>{
    requests.push(address.href);
    return new Response(files[address.pathname],{status:files[address.pathname]?200:404});
  },AbortSignal.timeout(1000));
  assert.deepEqual(items.map(i=>i.width),[132,30]);
  assert.ok(requests.every(address=>address.startsWith(url.href)));
  assert.equal(requests.length,8);
});

test('never follow cross-origin sitemap redirects or repeat branding searches for complete results',async()=>{
  for (const complete of [false,true]) {
    const requests=[];
    await findLogos(url,async address=>{
      requests.push(address.href);
      if (address.pathname==='/favicon.ico') return new Response(null,{status:404});
      if (address.pathname==='/') return new Response(complete ? '<a href="/" class="logo">'+svg(30)+svg(96)+'</a>' : '<main></main>');
      return Response.redirect('https://outside.org/brand/');
    },AbortSignal.timeout(1000));
    if (complete) assert.deepEqual(requests,[url.href]);
    else assert.ok(requests.every(address=>address.startsWith(url.href)));
  }
});

test('ignore dropdown case studies, feature cards and product routes even in navigation',async()=>{
  const {items}=await scan('<header><a href="/ai"><img width="21" height="20" src="spark.svg"></a>'+
    '<dialog><img width="98" height="24" alt="Acme" src="/other.svg"></dialog>'+
    '<div class="products-submenu"><a href="/"><img src="/editor.svg"></a></div>'+
    '<a href="/en/"><img src="/good.svg"></a></header>'+
    '<a href="/" class="full-card-link"><div class="feature-header"><img src="/bill.svg"></div></a>',
    {'/spark.svg':svg(31),'/other.svg':svg(110),'/editor.svg':svg(26),'/bill.svg':svg(36),'/good.svg':svg(149)});
  assert.deepEqual(items.map(i=>i.width),[149]);
});

test('allow a CSS logo directory and a paired brand in the footer',async()=>{
  const page=await scan('<style>.header-logo{background-image:url(/images/logos/logo-black.webp)}</style>',
    {'/images/logos/logo-black.webp':svg(111)});
  assert.equal(page.items[0].width,111);
  const footer=await scan('<footer><article id="logos">'+svg(30)+svg(98).replace('<svg ','<svg class="example-long" ')+
    '<img src="vendor-logo.svg"></article></footer>',{'/vendor-logo.svg':svg(145)});
  assert.ok(footer.items.some(i=>i.source==='combined'));
  assert.ok(!footer.items.some(i=>i.width===145));
});

test('ignore a login redirect and try the public homepage on the requested host',async()=>{
  const target=new URL('https://portal.example.org/dashboard/');
  const request=async u=>{
    if(u.hostname==='login.example.org') return new Response('<header><a href="/">'+svg(120,'red')+'</a></header>');
    if(u.pathname==='/dashboard/') return Response.redirect('https://login.example.org/');
    if(u.pathname==='/') return new Response('<header><a href="/">'+svg(110,'green')+'</a></header>');
    return new Response(null,{status:404});
  };
  const {items}=await findLogos(target,request,AbortSignal.timeout(1000));
  assert.equal(items.length,1);
  assert.match(items[0].data,/green/);
});

test('a sign-in wall only suggests a parent within the registrable domain',async()=>{
  const request=async u=>u.hostname==='passport.example.org' ?
    new Response('<header><a href="/">'+svg(120,'red')+'</a></header>') : Response.redirect('https://passport.example.org/');
  const result=await findLogos(new URL('https://video.tenant.github.io/'),request,AbortSignal.timeout(1000));
  assert.deepEqual(result,{domain:'video.tenant.github.io',parent:'tenant.github.io',error:'login',items:[]});
});

test('two themes on one horizontal SVG strip are returned in separate viewports',async()=>{
  const path=' 8c0 1 4 5 7 11 2 3 4 1 0 0 1 3 2 8 2 3 4 5 6 3z';
  const file='<svg viewBox="0 0 500 30"><path d="M1'+path+'"/><path fill="white" d="M255'+path+'"/></svg>';
  const {items}=await scan('<header><a href="/"><img src="/logo.svg"></a></header>',{'/logo.svg':file});
  assert.equal(items.length,2);
  assert.deepEqual(items.map(i=>i.width),[246,246]);
  assert.ok(items.some(i=>i.data.includes('viewBox="254 0 246 30"')));
  assert.ok(items.some(i=>i.data.includes('viewBox="0 0 246 30"')));
});

test('logo walls and deployment credits do not supply a site brand',async()=>{
  const {items}=await scan('<link rel="icon" href="/icon.svg">'+
    '<div id="logos-holder"><div class="logo" style="background-image:url(/logos/customer.png)"></div></div>'+
    '<footer><div>Deployed on'+svg(120).replace('<svg ','<svg aria-label="Vendor logo" ')+'</div>'+
    '<div class="member-logo"><img src="logo-association.png"></div></footer>',
    {'/icon.svg':svg(30),'/logos/customer.png':svg(120),'/logo-association.png':svg(170)});
  assert.deepEqual(items.map(i=>i.kind),['mark']);
});

test('reject profile controls, promotional badges and raster sprite sheets',async()=>{
  const files=['profile-white.svg','27yearslogo.webp','sprite_1674.png','mf_finder_logo.png','award/choice-logo.svg'];
  const header='<header><a href="/">'+files.map(f=>'<img class="logo" src="/'+f+'">').join('')+
    '</a><button><div class="header_logo">'+svg(114)+'</div></button></header>';
  const {items}=await scan(header,Object.fromEntries(files.map(f=>['/'+f,svg(170)])));
  assert.equal(items.length,0);
});

test('a branded home link can be inside the main navigation menu',async()=>{
  const {items}=await scan('<nav role="menu"><a href="/"><img src="/example-logo.png"></a>'+
    '<button><img src="/menu-logo.svg"></button></nav><ul><li class="masterTooltip"><a href="/"><img src="/vendor-logo.png"></a></li></ul>',
    {'/example-logo.png':svg(120),'/menu-logo.svg':svg(30),'/vendor-logo.png':svg(60)});
  assert.deepEqual(items.map(i=>i.width),[120]);
});

test('a path in an external SVG defs block works as a local brand symbol',async()=>{
  const {items}=await scan('<svg><defs><path id="logo" d="M0 0H120V20Z"/></defs></svg>'+
    '<header><a href="/"><svg class="logo" viewBox="0 0 120 30"><use href="#logo"/></svg></a></header>');
  assert.equal(items.length,1);
  assert.match(items[0].data,/M0 0H120V20Z/);
});

test('reject a clip-only SVG and an unresolved theme, retain literal paint',async()=>{
  const empty='<svg viewBox="0 0 240 60"><defs><clipPath id="c"><rect width="100" height="50"/></clipPath></defs><g clip-path="url(#c)"/></svg>';
  assert.equal(decodeImage(new TextEncoder().encode(empty)),undefined);
  const html='<a class="logo" href="/">'+svg(120,'var(--ink)')+'</a>';
  assert.equal((await scan(html)).items.length,0);
  assert.match((await scan('<style>:root{--ink:#ee3355}</style>'+html)).items[0].data,/#ee3355/);
});

test('follow one immediate page move without leaving the brand for a third party',async()=>{
  const move=to=>'<meta http-equiv="refresh" content="0; url='+to+'">';
  const {items}=await scan(move('/docs/'),{'/docs/':'<header><a href="/">'+svg(100)+'</a></header>'});
  assert.equal(items[0].width,100);
  assert.equal((await scan(move('https://unrelated.org/next'),{'/next':'<a class="logo" href="/">'+svg(100)+'</a>'})).items.length,0);
});

test('retain the larger raster file and distinct color variants',async()=>{
  const files={};
  const tags=['logo.png?width=90','logo@2x.png','logo-white.png'].map((f,i)=>{
    const bytes=Buffer.from('89504e470d0a1a0a0000000d494844520000005a0000001e0806000000','hex');
    bytes.writeUInt32BE((i+1)*90,16); bytes.writeUInt32BE((i+1)*30,20);
    files['/'+f.split('?')[0]]=bytes;
    return '<img src="/'+f+'">';
  });
  const result=await scan('<header><a href="/">'+tags.join('')+'</a></header>',files);
  assert.deepEqual(result.items.map(i=>i.width).sort((a,b)=>a-b),[180,270]);
});

test('CMS resize directories can contain real header logos, distinct from thumbnail files',async()=>{
  const path='/thumb/2/random/640r480/d/logo_camp_03.svg';
  const {items}=await scan('<section class="section_header"><div class="header-wrapper"><div class="image logo-camp">'+
    '<img class="image__img" src="'+path+'" alt="Лого_лагерь_03"></div>'+
    '<img width="140" height="32" src="/thumb/2/photo.svg"><img class="logo" src="/logo-thumb.svg"></div></section>'+
    '<link rel="icon" href="/icon.svg">',{[path]:svg(180),'/thumb/2/photo.svg':svg(140),'/logo-thumb.svg':svg(160),'/icon.svg':svg(30)});
  assert.deepEqual(items.map(i=>i.kind).sort(),['full','mark']);
  assert.equal(items.find(i=>i.kind==='full').url,url.origin+path);
});

test('lazy header logo can use data-origin-src',async()=>{
  const {items}=await scan('<header><a href="/"><img class="logo" data-origin-src="/thumbnail/cdn/brand.svg" src="/placeholder.svg"></a></header>',
    {'/thumbnail/cdn/brand.svg':svg(165),'/placeholder.svg':svg(25)});
  assert.deepEqual(items.map(i=>i.width),[165]);
});

test('wide star-rating badges in the header do not qualify as wordmarks',async()=>{
  const {items}=await scan('<header><img src="/example.svg" width="127" height="25" alt="Example">'+
    '<img src="/photo.svg" width="118" height="48" class="s01-rating-img">'+
    '<img src="/map.svg" width="120" height="40" alt="Оценка 5,0 на карте">'+
    '<span class="store-rating"><img src="/badge.svg" width="124" height="42"></span>'+
    '<img src="/stars.svg" width="115" height="44" alt="Rated 4.8 out of 5"></header>'+
    '<style>.rating-logo {background:url(/widget.svg)}</style>',
    {'/example.svg':svg(127),'/photo.svg':svg(118),'/map.svg':svg(120),'/badge.svg':svg(124),'/stars.svg':svg(115),'/widget.svg':svg(112)});
  assert.deepEqual(items.map(i=>i.width),[127]);
});

test('later section headers need branding evidence beyond image proportions', async()=>{
  const {items}=await scan('<section><header><img src="/a.svg" width="125" height="22"></header></section>'+
    '<section><header><p><img src="/b.svg" width="369" height="44"></p></header></section>'+
    '<article><header><img src="/c.svg" width="216" height="28"></header></article>'+
    '<header><a href="/"><img src="/logo.svg" width="143" height="24"></a></header>',
    {'/a.svg':svg(125),'/b.svg':svg(369),'/c.svg':svg(216),'/logo.svg':svg(143)});
  assert.deepEqual(items.map(i=>i.width).sort(),[125,143]);
});

test('animated header mark retains a nested CSS paint fallback beside its wordmark', async()=>{
  const {items}=await scan('<style>:root{--heat:#fa5d19ff}</style><header><a href="/"><span class="brand-mark-default">'+
    '<svg height="600" viewBox="0 0 600 600" width="600"><path fill="var(--flame, var(--heat))" d="M1 0L10 15Z"><animate attributeName="d"/></path></svg>'+
    '<svg height="15" viewBox="0 0 79 15" width="79"><path d="M0 0H2V10Z"/></svg></span></a></header>');
  assert.equal(items[0].source,'combined');
  assert.match(items[0].data,/fill="#fa5d19ff"/);
  assert.doesNotMatch(items[0].data,/animate|var\(/);
  assert.equal(items[0].data.match(/<path/g).length,2);
  assert.match(items[0].data,/translate\(720 138\) scale\(21\.6\)/);
  assert.equal(items[0].data.match(/<svg /g).length,1);
});

test('a main link can group separate SVG files without the nearby slogan',async()=>{
  const {items}=await scan('<section class="header"><a href="/main" class="logo-wrapper">'+
    '<div class="header_logo-icon"><img src="/thumb/vector.svg"></div>'+
    '<div class="logo-text-wrapper"><div class="logo-text__img"><img src="/thumb/vector1.svg"></div><p>Slogan</p></div></a></section>',
    {'/thumb/vector.svg':svg(43,'red'),'/thumb/vector1.svg':svg(380,'navy')});
  assert.equal(items.find(i=>i.kind==='mark').width,43);
  const full=items.find(i=>i.kind==='full');
  assert.equal(full.source,'combined');
  assert.match(full.data,/red.*navy/);
  assert.doesNotMatch(full.data,/Slogan/);
});

test('a builder logo may link to the registrable parent, never another tenant',async()=>{
  const child=new URL('https://try.team.github.io/for_partners');
  const box=host=>'<div data-elem-type="image" data-field-top-value="14" data-field-left-value="20" data-field-width-value="122" data-field-height-value="41">'+
    '<a href="https://'+host+'/?from=menu"><img class="tn-atom__img" data-original="/logo123.svg"></a></div>';
  for (const host of ['team.github.io','other.github.io','github.io']) {
    const {items}=await findLogos(child,async u=>u.href===child.href ? new Response(box(host)) :
      u.pathname==='/logo123.svg' ? new Response(svg(90)) : new Response('',{status:404}),AbortSignal.timeout(1000));
    assert.equal(items.length,host==='team.github.io'?1:0);
  }
});

test('a rendered navigation image can contain an encoded SVG',async()=>{
  const markup='<nav><a href="/"><img alt="Example" src="data:image/svg+xml,'+encodeURIComponent(svg(110))+'"></a></nav>';
  const {items}=await findLogos(url,async u=>u.pathname==='/'?new Response('<script type="module" src="/app.js"></script>'):
    new Response('',{status:404}),AbortSignal.timeout(1000),async()=>markup);
  assert.equal(items[0].kind,'full');
  assert.equal(items[0].source,'inline');
});

test('only a labelled logo can link back to a hero anchor',async()=>{
  const {items}=await scan('<nav><a data-framer-name="Logo" href="#hero"><img src="/app.svg"></a>'+
    '<a href="#hero"><img src="/product.svg" width="110" height="22"></a></nav>',{'/app.svg':svg(30),'/product.svg':svg(126)});
  assert.deepEqual(items.map(i=>i.width),[30]);
});

async function renderFixture(t, host, files) {
  const {localRender}=await import('./local.js');
  const puppeteer=await import('puppeteer').catch(e=>{
    if (e.code!=='ERR_MODULE_NOT_FOUND') throw e;
  });
  if (!puppeteer) { t.skip('Install website devDependencies to run browser fixtures'); return; }
  let renderError;
  const requested=[];
  const result=await findLogos(host,async u=>{
    requested.push(u.href);
    const body=u.origin===host.origin && files[u.pathname];
    return new Response(body || '',{status:body?200:404});
  },AbortSignal.timeout(20000),async (...args)=>{
    try { return await localRender(...args); }
    catch (error) { renderError=error; throw error; }
  });
  if (renderError) throw renderError;
  return {...result,requested};
}

test('browser resolves CSS brand artwork, outlines the matching brand text and rejects rating widgets',async t=>{
  const host=new URL('https://firecrawl.example.org/');
  const html='<link rel="stylesheet" href="/styles/header.css"><link rel="icon" href="/fallback.svg">'+
    '<header><a href="/" aria-label="Firecrawl"><span class="mark"></span><span>Firecrawl</span></a>'+
    '<a href="https://yandex.ru/maps/"><span class="unlabelled-badge"></span></a>'+
    '<span class="s01-rating-img"></span><button aria-label="Menu"><span class="menu-icon"></span></button>'+
    '<div class="clients"><span class="customer-logo"></span></div>'+
    '<a href="/"><span class="header-logo hidden"></span><span class="invisible"><span class="header-logo"></span></span></a></header>';
  const css='header{display:flex;align-items:center;gap:12px}a{display:inline-flex;align-items:center;gap:8px;font:bold 24px/32px Arial}'+
    '.mark{display:block;width:32px;height:32px;background:color(srgb 0.980392 0.364706 0.098039);mask-image:url(../flame.svg);mask-size:contain;mask-repeat:no-repeat}'+
    '.unlabelled-badge,.s01-rating-img,.menu-icon,.customer-logo{display:block;width:120px;height:30px;background:url(../rating.svg)}'+
    '.header-logo{display:block;width:120px;height:30px;background:url(../hidden.svg)}.hidden{display:none}.invisible{opacity:0}';
  const files={'/':html,'/styles/header.css':css,'/fallback.svg':svg(30,'blue'),'/flame.svg':svg(30,'black'),
    '/rating.svg':svg(120,'purple'),'/hidden.svg':svg(120,'green')};
  const result=await renderFixture(t,host,files);
  if (!result) return;
  const {items,requested}=result;
  const full=items.find(i=>i.kind==='full');
  assert.equal(full?.source,'outlined');
  assert.match(full.data,/rgb\(250, 93, 25\)/);
  assert.match(full.data,/mask-type="alpha"/);
  assert.match(full.data,/scale\(\.125\)/);
  assert.ok(items.some(i=>i.kind==='mark' && i.data.includes('rgb(250, 93, 25)')));
  assert.ok(items.some(i=>i.url===host.origin+'/fallback.svg'));
  assert.ok(!items.some(i=>i.data.includes('purple') || i.data.includes('green')));
  assert.ok(!requested.includes(host.origin+'/rating.svg'));
  assert.ok(items.every(i=>!('slots' in i) && !('cssGuess' in i)));
});

test('browser recognizes a wide computed background and a pseudo-element mask in one brand link',async t=>{
  const html='<link rel="stylesheet" href="/css/site.css"><header><a href="/"><i></i><b></b></a></header>';
  const css='a{display:inline-flex;align-items:center;gap:6px}i{display:block;width:30px;height:30px}'+
    'i::before{content:"";display:block;width:30px;height:30px;background-color:#f05a20;-webkit-mask-image:url(../mark.svg)}'+
    'b{display:block;width:110px;height:24px;background-image:url(../word.svg);background-size:contain;background-repeat:no-repeat}';
  const files={'/':html,'/css/site.css':css,'/mark.svg':svg(30,'black'),'/word.svg':svg(126,'navy')};
  const result=await renderFixture(t,url,files);
  if (!result) return;
  const {items}=result;
  assert.equal(items[0]?.source,'combined');
  assert.match(items[0].data,/rgb\(240, 90, 32\).*navy/);
  assert.ok(items.some(i=>i.kind==='mark' && i.data.includes('rgb(240, 90, 32)')));
  assert.ok(items.some(i=>i.url===url.origin+'/word.svg'));
});

test('rendered CSS masks retain paint variants and discard unconfirmed stylesheet guesses via the API handler',async()=>{
  const {handle}=await import('./worker.js');
  const host=new URL('https://firecrawl.dev/');
  const def='<link rel="icon" href="/icon.svg"><style>.header-logo{background:url(/hidden.svg)}</style>';
  const slot=(id,color)=>'<img data-lf-css="true" data-lf-slot="'+id+'" data-lf-mask="'+color+'" src="/mark.svg" width="32" height="32">';
  const html='<header><a href="/">'+slot('1','rgb(250, 93, 25)')+'</a><a href="/">'+slot('2','rgb(255, 255, 255)')+'</a>'+
    '<a href="https://yandex.ru/maps/"><img data-lf-css="true" src="/rating.svg" width="126" height="30"></a>'+
    '<a href="/"><span class="advertisement"><img data-lf-css="true" src="/ad.svg" width="110" height="30"></span></a>'+
    '<a href="/"><img data-lf-css="true" src="http://127.0.0.1/private.svg" width="110" height="30"></a></header>';
  const layout={tag:'css',slot:'1',width:120,height:32,icon:{x:0,y:0,w:32,h:32},
    pieces:[{rows:[[1,6],[1,6],[6,14],[6,14]],x:40,y:0,fill:'#000000'}]};
  const files={'/':def,'/mark.svg':svg(30,'black'),'/icon.svg':svg(30,'blue'),'/hidden.svg':svg(130,'green')};
  const seen=[];
  const response=await handle(new Request('http://localhost/api/logo-finder',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({url:host.href})}),async u=>{
    seen.push(u.href);
    return new Response(files[u.pathname] || '',{status:files[u.pathname]?200:404});
  },{},async()=>({html,layout}));
  assert.equal(response.status,200);
  const {items}=await response.json();
  assert.equal(items.find(i=>i.kind==='full')?.source,'outlined');
  assert.match(items.find(i=>i.kind==='full').data,/rgb\(250, 93, 25\)/);
  assert.ok(items.some(i=>i.kind==='mark' && i.data.includes('rgb(255, 255, 255)')));
  assert.ok(items.some(i=>i.kind==='mark' && i.url===host.origin+'/icon.svg'));
  assert.ok(!items.some(i=>i.data.includes('green')));
  assert.ok(seen.every(h=>new URL(h).origin===host.origin && !/rating\.svg|ad\.svg/.test(h)));
});

test('rendered CSS logo in Zefirini header wins over Yandex rating and menu artwork',async()=>{
  const host=new URL('https://zefirini.ru/');
  const img=(src)=>'<img data-lf-css="true" width="120" height="30" src="'+src+'">';
  const html='<header><a href="/">'+img('/brand.svg')+'</a><a href="https://yandex.ru/maps/">'+img('/unknown.svg')+'</a>'+
    '<span class="s01-rating-img">'+img('/badge.svg')+'</span><button aria-expanded="false">'+img('/menu.svg')+'</button>'+
    '<div class="clients">'+img('/client-logo.svg')+'</div></header>';
  const seen=[];
  const files={'/':'<header><link rel="stylesheet" href="/site.css"></header>','/brand.svg':svg(150,'red')};
  const {items}=await findLogos(host,async u=>{
    seen.push(u.href);
    return new Response(files[u.pathname] || '',{status:files[u.pathname]?200:404});
  },AbortSignal.timeout(1000),async()=>({html}));
  assert.deepEqual(items.map(i=>i.url),[host.origin+'/brand.svg']);
  assert.ok(seen.every(h=>!/(unknown|badge|menu|client-logo)\.svg/.test(h)));
});

test('CSS mark and inline wordmark in the same home link compose at measured spacing',async()=>{
  const mark='<img data-lf-css="true" data-lf-slot="1" data-lf-x="12" data-lf-y="10" data-lf-w="30" data-lf-h="30" width="30" height="30" src="/mark.svg">';
  const word='<svg class="wordmark" data-lf-x="50" data-lf-y="15" data-lf-w="100" data-lf-h="20" viewBox="0 0 100 20"><path d="M0 0H100V20Z" fill="navy"/></svg>';
  const fixture=async markup=>findLogos(url,async u=>{
    const files={'/':'<header><link rel="stylesheet" href="/header.css"></header>','/mark.svg':svg(30,'red')};
    return new Response(files[u.pathname] || '',{status:files[u.pathname]?200:404});
  },AbortSignal.timeout(1000),async()=>({html:markup}));
  const {items}=await fixture('<header><a href="/">'+mark+word+'</a></header>');
  assert.equal(items[0].source,'combined');
  assert.equal(items[0].width,138);
  assert.equal(items[0].height,30);
  assert.match(items[0].data,/translate\(38 5\) scale\(1\)/);
  assert.ok(items.some(i=>i.kind==='mark' && i.url===url.origin+'/mark.svg'));
  const separate=await fixture('<header><a href="/">'+mark+'</a><a href="/">'+word+'</a></header>');
  assert.ok(separate.items.every(i=>i.source!=='combined'));
});


test('painted raster mask retains its pixels and uses the mixed format label',()=>{
  const image={format:'png',width:30,height:30,data:'AAAA'};
  const painted=paintMask(image,'rgb(255, 0, 0)','luminance');
  assert.equal(painted.format,'svg');
  assert.equal(painted.source,'mixed');
  assert.match(painted.data,/mask-type="luminance"/);
  assert.match(painted.data,/href="data:image\/png;base64,AAAA"/);
  assert.match(painted.data,/fill="rgb\(255, 0, 0\)"/);
  assert.equal(paintMask(image,'red" onload="bad()','alpha'),undefined);
});

test('finds the product wordmark linked to the current section with referral parameters', async () => {
  const product = new URL('/products/weather/', url);
  const html = '<header><div class="ProductLogo"><a class="ProductLogo_service" href="/products/weather?ref=header">' +
    '<img src="/assets/localized.svg" width="101" height="24" alt="Weather home"></a></div>' +
    '<a href="/products/weather?tab=map"><img src="/assets/map.svg" width="100" height="24"></a></header>' +
    '<link rel="icon" href="/favicon.svg">';
  const request = async address => {
    const body = ({
      '/products/weather/': html,
      '/assets/localized.svg': svg(120, 'black'),
      '/assets/map.svg': svg(110, 'red'),
      '/favicon.svg': svg(30, 'blue')
    })[address.pathname];
    return new Response(body, {status:body ? 200 : 404});
  };
  const {items} = await findLogos(product,request,AbortSignal.timeout(1000));
  assert.equal(items.find(item=>item.kind==='full')?.url, new URL('/assets/localized.svg', url).href);
  assert(!items.some(item=>item.url?.endsWith('/assets/map.svg')));
});

test('a denied inner page can use its public homepage and linked press kit',async()=>{
  for (const status of [401,403]) {
    const calls=[];
    const request=async u=>{
      calls.push(u.href);
      if (u.pathname==='/members') return new Response('',{status});
      const files={'/':'<link rel="icon" href="/icon.svg"><a href="/press-kit">Press kit</a>',
        '/icon.svg':svg(30),'/press-kit':'<header><a href="/">'+svg(135)+'</a></header>'};
      return new Response(files[u.pathname] || '',{status:files[u.pathname] ? 200 : 404});
    };
    const {items}=await findLogos(new URL('https://www.example.org/members'),request,AbortSignal.timeout(2000));
    assert.equal(calls[1],'https://www.example.org/');
    assert.deepEqual(new Set(items.map(i=>i.kind)),new Set(['mark','full']));
  }
});

test('no home-page retry on rate limits, legal blocks, redirects or denied assets',async()=>{
  for (const [path,status] of [['/catalog',429],['/about',451],['/badge.svg',403],['/',401],['/redirect',403]]) {
    const calls=[];
    const request=async u=>{
      calls.push(u.pathname);
      return u.pathname==='/redirect' ? Response.redirect('https://example.org/denied') : new Response('',{status});
    };
    await assert.rejects(findLogos(new URL(path,url),request,AbortSignal.timeout(2000)),/blocked/);
    assert.deepEqual(calls,path==='/redirect' ? [path,'/denied'] : [path]);
  }
});

test('skip header ad labels, subcampaign links and device overlays without dropping the site logo', async()=>{
  const {items}=await scan('<header><a href="/"><img src="/logo.svg"></a>'+
    '<div class="wrap advMark_ab12"><svg width="64" height="12" viewBox="0 0 64 12"><path d="M0 0H20V12Z"/></svg></div>'+
    '<a class="header__important" href="/project"><img src="/project_logo.svg"></a>'+
    '<div class="laptop-with-overlay"><img width="150" height="90" src="/device.svg"></div></header>',
    {'/logo.svg':svg(120),'/project_logo.svg':svg(200),'/device.svg':svg(150)});
  assert.deepEqual(items.map(i=>i.width),[120]);
});

test('prefer a regular large touch icon to the alternate pinned-tab stencil',async()=>{
  const {items}=await scan('<link rel="mask-icon" href="/stencil.svg" color="#ff0000"><link rel="apple-touch-icon" href="/touch.svg">',
    {'/stencil.svg':svg(30),'/touch.svg':svg(30).replace('30 30','180 180')});
  assert.deepEqual(items.map(i=>i.width),[180]);
});

test('small mobile glyph is a mark even inside a wordmark container',async()=>{
  const {items}=await scan('<header><a class="wordmark" href="/">'+svg(47)+svg(210)+'</a></header>');
  assert.ok(items.some(i=>i.kind==='mark' && i.width===47));
  assert.ok(items.some(i=>i.kind==='full' && i.width===210));
});

test('finds a compact brand SVG inside a CMS header wrapper with an unlabelled /main link', async()=>{
  const svgPath='/thumb/2/images/640r480/d/id-123.svg';
  const markup='<link rel="icon" href="/favicon.svg">'+
    '<div class="header-wrapper"><div class="logo-wrapper-header"><a class="link-block" href="/main">'+
    '<div class="image logo-img mobile-header-logo"><img class="image__img" src="'+svgPath+'" alt="Site name" data-size="0x0"></div>'+
    '</a></div><div class="partners"><a href="/main"><div class="image logo-img"><img src="/thumb/partner.svg"></div></a></div>'+
    '<a href="/main"><img src="/thumb/unlabelled.svg" width="100" height="50"></a></div>';
  const {items}=await scan(markup,{
    [svgPath]:svg(41,'green'),'/favicon.svg':svg(30,'blue'),
    '/thumb/unlabelled.svg':svg(90,'red'),'/thumb/partner.svg':svg(85,'orange')
  });
  assert.deepEqual(items.map(i=>[i.kind,i.source,i.url]),[
    ['full','file',url.origin+svgPath],['mark','icon',url.origin+'/favicon.svg']
  ]);
});

test('keeps the original header wordmark linked to #top alongside the tab icon', async()=>{
  const {items}=await scan('<header class="hdr"><div class="hdr-in"><a class="brand" href="#top">'+
    '<img src="/logo.svg" alt="Site name" width="118" height="49"></a></div></header>'+
    '<link rel="icon" type="image/svg+xml" href="/icon.svg?icon.cache.svg">',
    {'/logo.svg':svg(73,'green'),'/icon.svg':svg(30,'blue')});
  assert.deepEqual(items.map(i=>[i.kind,i.source,i.url]),[
    ['full','file',url.origin+'/logo.svg'],['mark','icon',url.origin+'/icon.svg?icon.cache.svg']
  ]);
});

test('a square standalone mark remains a mark for a CMS header with /home link', async()=>{
  const {items}=await scan('<div class="header-wrapper"><a href="/home"><span class="logo-img">'+
    '<img src="/thumb/icon.svg"></span></a></div><link rel="icon" href="/favicon.svg">',
    {'/thumb/icon.svg':svg(30,'green'),'/favicon.svg':svg(30,'blue')});
  assert.deepEqual(new Set(items.map(i=>i.kind)),new Set(['mark']));
  assert.ok(items.some(i=>i.url===url.origin+'/thumb/icon.svg'));
  assert.ok(items.some(i=>i.source==='icon'));
});

test('an explicitly icon-only asset remains a mark for a CMS header with /home link', async()=>{
  const {items}=await scan('<header><a href="/home"><span class="logo-img">'+
    '<img src="/thumb/symbol-only.svg"></span></a></header>',
    {'/thumb/symbol-only.svg':svg(41,'green')});
  assert.equal(items.length,1);
  assert.equal(items[0].url,url.origin+'/thumb/symbol-only.svg');
  assert.equal(items[0].kind,'mark');
});
