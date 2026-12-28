import test from 'node:test';
import assert from 'node:assert/strict';
import { findLogos } from './finder.js';
import { readFile } from 'node:fs/promises';
import { handle } from './worker.js';
import { decodeImage } from './artwork.js';
import { finderIndex } from '../scripts/lib/finder-index.js';
const origin = 'https://example.org';
const svg = (w=120,h=32,color='red')=>`<svg viewBox="0 0 ${w} ${h}"><path d="M0 0H${w}V${h}Z" fill="${color}"/></svg>`;
const call = async (html,assets={},render) => {
  const requests=[];
  const request = async address=>{requests.push(address.href);const value=address.href===origin+'/'?html:assets[address.href]??assets[address.pathname];return new Response(value??null,{status:value?200:404});};
  const response=await handle(new Request(origin,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:origin})}),request,{},render);
  return {body:await response.json(),requests,status:response.status};
};
test('HTTP 200 CAPTCHA and browser interstitial stop before loading challenge artwork',async()=>{
  for(const html of ['<title>Вы не робот?</title><header><img class="logo" src="/cloudlogo.svg"></header><form id="captcha">','<title>Browser verification</title><link rel="icon" href="/icon.svg"><script src="/challenge.js"></script>','<title>Just a moment...</title><div id="challenge-form"></div>']) {
    const result=await call(html,{'/cloudlogo.svg':svg(),'/icon.svg':svg(32)});
    assert.equal(result.body.error,'blocked'); assert.deepEqual(result.requests,[origin+'/']);
  }
});
test('parked domains cannot contribute registrar icons',async()=>{
  const result=await call('<title>Домен продаётся</title><link rel="icon" href="https://reg.ru/favicon.ico"><h1>Домен example.org продаётся</h1><a href="https://reg.ru/">REG.RU</a>');
  assert.deepEqual(result.body.items,[]); assert.deepEqual(result.requests,[origin+'/']);
});
test('ordinary login, captcha or parking references do not block a real home page',async()=>{
  const result=await call('<title>Example — parking and access</title><header><a href="/"><img class="logo" src="/logo.svg"></a></header><form><div class="captcha"></div></form><a href="/login">Login</a>',{'/logo.svg':svg()});
  assert.equal(result.body.items[0].url,origin+'/logo.svg');
});
test('GIF artwork and a GIF favicon survive normal search',async()=>{
  const gif=(width,height)=>{const b=Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64');b.writeUInt16LE(width,6);b.writeUInt16LE(height,8);return b;};
  const result=await call('<header><a href="/"><img class="logo" src="/top.gif"></a></header><link rel="icon" href="/icon.gif">',{'/top.gif':gif(160,47),'/icon.gif':gif(32,32)});
  assert.deepEqual(result.body.items.map(i=>[i.kind,i.format]),[['full','gif'],['mark','gif']]);
});
test('fragment in a standalone SVG can reference an ordinary group and inherited CSS/defs',async()=>{
  const raw='<svg viewBox="0 0 120 30"><style>.brand { fill: #e99700; } #cut { fill-rule: evenodd; }</style><defs><linearGradient id="g"><stop offset="0" stop-color="red"/><stop offset="1" stop-color="blue"/></linearGradient></defs><g id="brand"><path class="brand" id="cut" d="M0 0H120V30Z"/><path fill="url(#g)" d="M0 0H20V20Z"/></g></svg>';
  const result=await call('<header><a href="/"><img class="logo" src="/sprite.svg#brand"></a></header>',{'/sprite.svg':raw});
  assert.equal(result.body.items[0].kind,'full');
  assert.match(result.body.items[0].data,/#e99700/); assert.match(result.body.items[0].data,/fill-rule="evenodd"/); assert.match(result.body.items[0].data,/linearGradient id="g"/);
});
test('do not return pixels hidden by CSS visibility or opacity',()=>{
  for(const data of ['<svg viewBox="0 0 75 75"><path opacity="0" d="M0 0H20V20Z"/></svg>','<svg viewBox="0 0 75 75"><g style="display:none"><path d="M0 0H20V20Z"/></g></svg>','<svg viewBox="0 0 75 75"><path fill="none" stroke="none" d="M0 0H20V20Z"/></svg>']) assert.equal(decodeImage(new TextEncoder().encode(data)),undefined);
});
test('common UI decoration, language and advertisement excluded even when named logo',async()=>{
  const result=await call('<header><a href="/"><img class="logo" src="/actual.svg"></a><svg class="main-header-logo__age" viewBox="0 0 16 14"><path d="M0 0H16V14Z"/></svg><svg class="advertising-logo" viewBox="0 0 64 12"><path d="M0 0H64V12Z"/></svg><img class="logo" src="/checkerboard.png"><img class="brand-logo" src="/ar-icon-contrast@2x.png"><img class="logo" src="/not_optimized.svg"></header>',{'/actual.svg':svg(),'/checkerboard.png':svg(30,30),'/ar-icon-contrast@2x.png':svg(30,30),'/not_optimized.svg':svg(14,14)});
  assert.deepEqual(result.body.items.map(i=>i.url),[origin+'/actual.svg']);
});
test('catalogue product with a path-based official URL cannot claim the parent domain',()=>{
  const index=finderIndex([{name:'Example Product',tags:'example product',brandUrl:origin+'/product',svgUrl:'https://trace-logos.ru/assets/logos/svgs/product.svg'}]);
  assert.equal(index['example.org'],undefined);
});

test('a language-labelled header asset is not a full brand logo', async () => {
  const result = await call(
    '<header><a href="/"><img class="logo" src="/actual.svg"></a><img class="logo" src="/lang-en.svg"></header>',
    {'/actual.svg':svg(), '/lang-en.svg':svg()},
  );
  assert.deepEqual(result.body.items.map(item => item.url), [origin+'/actual.svg']);
});

test('a full header does not starve a declared favicon',async()=>{
  const files={'/icon.svg':svg(32,32,'black')};
  const logos=Array.from({length:8},(_,i)=>{
    files['/logo-'+i+'.svg']=svg(120+i,30,'red');
    return '<img class="logo" src="/logo-'+i+'.svg">';
  }).join('');
  const result=await call('<header><a href="/">'+logos+'</a></header><link rel="icon" href="/icon.svg">',files);
  assert(result.body.items.some(i=>i.kind==='mark' && i.source==='icon'));
  assert(result.body.items.some(i=>i.kind==='full'));
});

test('responsive variants in different slots are not combined into a double logo',async()=>{
  const result=await call('<header><a class="logo" href="/"><span class="mobile">'+svg(32,32)+'</span><span class="desktop">'+svg(120,30,'blue')+'</span></a></header>');
  assert(result.body.items.some(i=>i.kind==='full' && i.width===120));
  assert(result.body.items.some(i=>i.kind==='mark'));
  assert(!result.body.items.some(i=>i.source==='combined'));
});

test('a cross-domain move uses the final site and never mixes in the original homepage',async()=>{
  const requested=[];
  const moved=new URL('https://example.net/new/');
  const result=await findLogos(new URL(origin+'/old/'),async url=>{
    requested.push(url.href);
    if (url.href===origin+'/old/') return Response.redirect(moved);
    if (url.href===moved.href) return new Response('<link rel="icon" href="/icon.svg">');
    if (url.href==='https://example.net/') return new Response('<header><a href="/"><img class="logo" src="/logo.svg"></a></header>');
    if (url.href==='https://example.net/icon.svg') return new Response(svg(32,32));
    if (url.href==='https://example.net/logo.svg') return new Response(svg());
    return new Response(null,{status:404});
  },AbortSignal.timeout(1000));
  assert.equal(result.domain,'example.net');
  assert.deepEqual(new Set(result.items.map(i=>i.kind)),new Set(['mark','full']));
  assert(!requested.includes(origin+'/'));
});

test('bounded HTML prefix can provide header artwork on an oversized page',async()=>{
  const result=await findLogos(new URL(origin),async url=>{
    if(url.pathname==='/') return new Response('<header><a href="/"><img class="logo" src="/logo.svg"></a></header><link rel="icon" href="/icon.svg">'+'x'.repeat(4300000),{headers:{'Content-Type':'text/html'}});
    if(url.pathname==='/logo.svg') return new Response(svg());
    if(url.pathname==='/icon.svg') return new Response(svg(32,32));
    return new Response(null,{status:404});
  },AbortSignal.timeout(2000),()=>{throw Error('Do not render truncated HTML');});
  assert.deepEqual(new Set(result.items.map(i=>i.kind)),new Set(['mark','full']));
});

test('pixel checks discard empty or flat images, detect a padded wordmark, preserve dark versions',async()=>{
  const source=await readFile(new URL('../js/logo-finder-artwork.js',import.meta.url),'utf8');
  const {inspectPixels,previewKind,distinct}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  const size=32, blank=new Uint8ClampedArray(size*size*4);
  assert.equal(inspectPixels(blank,size,size).visible,false);
  assert.equal(inspectPixels(blank.fill(255),size,size).visible,false);
  const make=(color,shift=0)=>{
    const pixels=new Uint8ClampedArray(size*size*4);
    for(let y=12;y<19;y++) for(let x=2;x<30;x++) pixels.set([color,color,color,255],(y*size+x+shift)*4);
    return pixels;
  };
  const dark=make(0), light=make(255);
  const item={kind:'mark',source:'file',format:'svg',width:32,height:32,...inspectPixels(dark,size,size)};
  assert.equal(previewKind(item),'full');
  assert.equal(previewKind({...item,source:'icon'}),'mark');
  assert.equal(previewKind({...item,kindHint:'mark'}),'mark');
  assert.equal(inspectPixels(light,size,size).dark,true);
  assert.equal(distinct([{...item,pixels:dark},{...item,pixels:make(1)},{...item,pixels:light}]).length,2);
});

test('a solid badge does not hide a thin wordmark on the wrong background',async()=>{
  const source=await readFile(new URL('../js/logo-finder-artwork.js',import.meta.url),'utf8');
  const {inspectPixels}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  for (const text of [0,255]) {
    const pixels=new Uint8ClampedArray(60*12*4);
    for(let y=0;y<12;y++) for(let x=0;x<60;x++) {
      if(x>=12 && !(x>=16 && y===6)) continue;
      const color=x<12 ? 255-text : text;
      pixels.set([color,color,color,255],(y*60+x)*4);
    }
    assert.equal(inspectPixels(pixels,60,12).dark,text===255);
  }
});

test('a catalogue can retain historical/product artwork without returning it for the root site',()=>{
  const path='https://trace-logos.ru/assets/logos/svgs/';
  const entries=[{name:'Example',tags:'example.org',brandUrl:origin,svgUrl:path+'example.svg',variants:[{type:'full',finder:false,svgUrl:path+'old-full.svg'},{type:'full',svgUrl:path+'current-full.svg'}]},
    {name:'Group product',tags:'other.org',brandUrl:'https://other.org/',svgUrl:path+'product.svg',finder:false}];
  assert.deepEqual(finderIndex(entries),{'example.org':['/assets/logos/svgs/example.svg','/assets/logos/svgs/current-full.svg']});
});

test('JS-only protection templates with a spinner or delayed refresh are reported as blocked',async()=>{
  const spinner='<style>.spinner{position:absolute}</style><img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><script>document.cookie="test=1";location.reload()</script>';
  const refresh='<title>..</title><meta http-equiv="refresh" content="10;URL=/random"><noscript>javascript disabled</noscript><script>void 0</script>';
  for(const html of [spinner,refresh]) {
    const result=await call(html);
    assert.equal(result.body.error,'blocked'); assert.deepEqual(result.requests,[origin+'/']);
  }
});

test('parking application template is recognized even when its title is only the domain',async()=>{
  const result=await call('<title>example.org</title><noscript>domain_page requires JavaScript</noscript><link rel="icon" href="/templates/button/favicon.ico"><script>const btn="shopbtn"</script><a href="https://reg.ru/">REG.RU</a>');
  assert.deepEqual(result.body.items,[]); assert.deepEqual(result.requests,[origin+'/']);
});

test('CAPTCHA redirect is classified without opening the challenge endpoint',async()=>{
  const requested=[];
  await assert.rejects(findLogos(new URL(origin),async url=>{
    requested.push(url.href);
    return Response.redirect(origin+'/protected/showcaptcha?challenge=example');
  },AbortSignal.timeout(1000)),/blocked/);
  assert.deepEqual(requested,[origin+'/']);
});

test('a real header with a banner suffix may contain its own sprite logo',async()=>{
  const result=await call('<header class="site-header-wbanner"><a class="brand-logo" href="/"><svg width="135" height="40"><use href="/stack.svg#brand-logo"/></svg></a></header>',{'/stack.svg':'<svg><symbol id="brand-logo" viewBox="0 0 135 40"><path d="M0 0H120V40Z"/></symbol></svg>'});
  assert(result.body.items.some(i=>i.kind==='full' && i.width===135));
});

test('carousel logos pointing to a placeholder home link cannot displace the real header',async()=>{
  const result=await call('<header><div class="logo"><img src="/logo.svg"></div></header><section><div class="swiper-wrapper"><a class="swiper-slide" href="/"><img class="item-logo" src="/project.svg"></a></div></section>',{'/logo.svg':svg(),'/project.svg':svg(180,35,'blue')});
  assert.deepEqual(result.body.items.map(i=>i.url),[origin+'/logo.svg']);
});

test('a strongly identified large external SVG keeps its long path within a bounded response',async()=>{
  const longPath='M0 0'+('L1 1L0 0'.repeat(50000))+'Z';
  const art='<svg viewBox="0 0 120 30"><path d="'+longPath+'"/></svg>';
  const result=await call('<header><a href="/"><img class="logo" src="/logo.svg"></a></header>',{'/logo.svg':art});
  assert.equal(result.body.items[0].kind,'full');
  assert(result.body.items[0].data.includes(longPath));
});

test('a monochrome placeholder tile is retained only when no informative icon exists',async()=>{
  const source=await readFile(new URL('../js/logo-finder-artwork.js',import.meta.url),'utf8');
  const {inspectPixels,distinct}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  const n=64,pixels=new Uint8ClampedArray(n*n*4),detailed=new Uint8ClampedArray(pixels.length);
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) if((x-31.5)**2+(y-31.5)**2<28**2) {
    pixels.set([0,0,0,255],(y*n+x)*4);
    if(x<26||x>38||y<20||y>42) detailed.set([0,0,0,255],(y*n+x)*4);
  }
  const item=p=>({source:'icon',format:'svg',width:n,height:n,pixels:p,...inspectPixels(p,n,n)});
  assert.equal(item(pixels).simpleTile,true);
  assert.equal(item(detailed).simpleTile,false);
  assert.equal(distinct([item(pixels)]).length,1);
  assert.deepEqual(distinct([item(pixels),item(detailed)]),[item(detailed)]);
});

test('an SVG pattern can safely retain its embedded raster and use transform',()=>{
  const png='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLttAAAAABJRU5ErkJggg==';
  const encoded='<svg viewBox="0 0 32 32"><defs><pattern id="pat" width="1" height="1" patternContentUnits="objectBoundingBox"><use href="#im" transform="scale(.5)"/></pattern><image id="im" width="1" height="1" href="data:image/png;base64,'+png+'"/></defs><rect width="32" height="32" fill="url(#pat)"/></svg>';
  const image=decodeImage(new TextEncoder().encode(encoded));
  assert.equal(image.source,'mixed');
  assert.match(image.data,/patternContentUnits="objectBoundingBox"/);
  assert.match(image.data,/transform="scale\(\.5\) translate\(0 0\)"/);
  assert.match(image.data,/href="data:image\/png;base64,/);
  for(const href of ['https://other.example/logo.png','data:image/svg+xml;base64,PHN2Zz4=']) {
    assert.equal(decodeImage(new TextEncoder().encode('<svg viewBox="0 0 32 32"><image width="32" height="32" href="'+href+'"/></svg>')),undefined);
  }
});

test('SVG CDATA paint survives and nested dark-mode rules are not applied to the default view',()=>{
  const image=decodeImage(new TextEncoder().encode('<svg viewBox="0 0 120 30"><defs><style><![CDATA[.sun { fill: #FFD749; } #light {display:inline;} #dark {display:none;} @media (prefers-color-scheme: dark) {#light {display:none;} #dark {display:inline;}}]]></style></defs><g id="light"><path class="sun" d="M0 0H120V30Z"/></g><g id="dark"><path fill="black" d="M0 0H120V30Z"/></g></svg>'));
  assert.match(image.data,/fill="#FFD749"/);
  assert.match(image.data,/id="light" display="inline"/);
  assert.match(image.data,/id="dark" display="none"/);
});

test('unused product-specific CSS logo selectors do not yield a brand candidate',async()=>{
  const result=await call('<link rel="stylesheet" href="/site.css"><link rel="icon" href="/icon.svg">',{'/site.css':'#productLogo{background:url(/product.svg)} .header-logo{background:url(/main.svg)}','/product.svg':svg(32,32,'blue'),'/main.svg':svg(),'/icon.svg':svg(32,32,'red')});
  assert(!result.requests.includes(origin+'/product.svg'));
  assert(result.body.items.some(i=>i.url===origin+'/main.svg'));
});

test('a colour version sharing the verified header filename is preserved',async()=>{
  const result=await call('<header><a href="/"><img class="logo" src="/assets/logo-brand.svg"></a></header><div role="dialog"><img src="/assets/logo-brand-color.svg"></div>',{'/assets/logo-brand.svg':svg(120,30,'white'),'/assets/logo-brand-color.svg':svg(120,30,'red')});
  assert.deepEqual(new Set(result.body.items.map(i=>i.url)),new Set([origin+'/assets/logo-brand.svg',origin+'/assets/logo-brand-color.svg']));
});

test('four distinct high-confidence header theme and responsive variants can survive ranking',async()=>{
  const files={}, nodes=[];
  for(const [i,color] of ['red','blue','white','black'].entries()){files['/logo-'+i+'.svg']=svg(120+i,30,color);nodes.push('<img class="logo" src="/logo-'+i+'.svg">');}
  const result=await call('<header><a href="/">'+nodes.join('')+'</a></header>',files);
  assert.equal(result.body.items.filter(i=>i.kind==='full').length,4);
});

test('a dense yellow mark allows both black and white lettering to choose their own background',async()=>{
  const source=await readFile(new URL('../js/logo-finder-artwork.js',import.meta.url),'utf8');
  const {inspectPixels}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  for (const text of [0,255]) {
    const pixels=new Uint8ClampedArray(128*27*4);
    for(let y=0;y<27;y++) for(let x=0;x<128;x++) {
      if(x<50) pixels.set([255,206,0,255],(y*128+x)*4);
      if(x>=54 && y>=6 && y<21) pixels.set([text,text,text,255],(y*128+x)*4);
    }
    assert.equal(inspectPixels(pixels,128,27).dark,text===255);
  }
});

test('a large page prefers its local contacts link and skips failed header assets',async()=>{
  const requested=[];
  const broken='<header><a href="/"><img class="logo" src="/broken.svg"></a></header>';
  const result=await findLogos(new URL(origin),async url=>{
    requested.push(url.href);
    if(url.pathname==='/') return new Response(broken+'<a href="/about">About</a><a href="https://other.example/contacts">Contact</a><a href="/ru/kontakty/">Контакты</a>'+'x'.repeat(4300000),{headers:{'Content-Type':'text/html'}});
    if(url.pathname==='/broken.svg') return new Response(null,{status:504});
    if(url.pathname==='/ru/kontakty/') return new Response(broken+'<header><img class="logo" src="/brand.svg"></header><link rel="icon" href="/mark.svg">');
    if(url.pathname==='/brand.svg') return new Response(svg());
    if(url.pathname==='/mark.svg') return new Response(svg(32));
    return new Response(null,{status:404});
  },AbortSignal.timeout(3000));
  assert.deepEqual(new Set(result.items.map(i=>i.kind)),new Set(['mark','full']));
  assert.equal(requested.filter(u=>u===origin+'/broken.svg').length,1);
  assert(requested.includes(origin+'/ru/kontakty/'));
  assert(!requested.some(u=>/other\.example|about|sitemap/.test(u)));
});

test('without a visible link or sitemap, try contacts once and reject off-site redirects',async()=>{
  const requested=[];
  const result=await findLogos(new URL(origin),async url=>{
    requested.push(url.href);
    if(url.pathname==='/') return new Response('<body>'+'x'.repeat(4300000),{headers:{'Content-Type':'text/html'}});
    if(url.pathname==='/contacts') return Response.redirect('https://other.example/contacts');
    return new Response(null,{status:404});
  },AbortSignal.timeout(3000));
  assert.equal(result.error,'size');
  assert.equal(requested.filter(u=>u===origin+'/contacts').length,1);
  assert(requested.every(u=>new URL(u).origin===origin));
});

test('an image timeout on a partial page is not a document size failure',async()=>{
  const result=await findLogos(new URL(origin),async url=>{
    if(url.pathname==='/') return new Response('<header><img class="logo" src="/logo.svg"></header>'+'x'.repeat(4300000),{headers:{'Content-Type':'text/html'}});
    return new Response(null,{status:url.pathname==='/logo.svg'?504:404});
  },AbortSignal.timeout(3000));
  assert.equal(result.error,'timeout');
});

test('Tilda image transport uses the static mirror for a timeout while preserving the original file path',async()=>{
  const src='https://static.tildacdn.com/tild1234-1111/__9.svg';
  const mirror=src.replace('static.', 'static3.');
  const requested=[];
  const result=await findLogos(new URL(origin),async url=>{
    requested.push(url.href);
    if(url.pathname==='/') return new Response('<header><a href="/"><img class="tn-atom__img t-img" data-original="'+src+'" src="'+src+'" alt=""></a></header>');
    if(url.href===src) return new Response(null,{status:504});
    if(url.href===mirror) return new Response(svg(91,28));
    return new Response(null,{status:404});
  },AbortSignal.timeout(1500));
  assert.equal(result.items[0]?.url,mirror);
  assert.equal(result.items[0]?.kind,'full');
  assert.deepEqual(requested.filter(x=>x.endsWith('/__9.svg')),[src,mirror]);
});

test('no backup request on restricted responses, signed links, other hosts or cancellation',async()=>{
  const {loadImage}=await import('./network.js');
  const src='https://static.tildacdn.com/tild1234-1111/__9.svg';
  for(const [url,status] of [[src,403],[src,429],[src+'?signature=test',504],[src.replace('.com/', '.com.example.org/'),504],[src,0]]) {
    let count=0;
    const controller=new AbortController();
    await assert.rejects(loadImage(new URL(url),async()=>{
      count++;
      if(!status) {controller.abort(); throw Error('timeout');}
      return new Response(null,{status});
    },controller.signal,1000));
    assert.equal(count,1);
  }
});

test('white letters remain legible next to a wide coloured flourish',async()=>{
  const source=await readFile(new URL('../js/logo-finder-artwork.js',import.meta.url),'utf8');
  const {inspectPixels}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
  const pixels=new Uint8ClampedArray(120*30*4);
  for(let y=0;y<27;y++) for(let x=0;x<120;x++) {
    pixels.set(x<38 ? [255,255,255,255] : [255,80,0,255], (y*120+x)*4);
  }
  assert.equal(inspectPixels(pixels,120,30).dark,true);
});

test('clip paths referencing a primitive keep visible geometry without a nested group or repeated IDs',()=>{
  const svg='<svg viewBox="0 0 42 32"><defs><rect id="bounds" width="36" height="32"/></defs>'+
    '<clipPath id="crop"><use href="#bounds" x="3"/></clipPath><path clip-path="url(#crop)" d="M0 0H42V32Z"/></svg>';
  const image=decodeImage(new TextEncoder().encode(svg));
  assert.match(image.data,/<clipPath id="crop"><rect [^>]*transform="translate\(3 0\)"/);
  assert.equal(image.data.match(/id="bounds"/g).length,1);
});

test('SVG paint can use a literal fallback inside two CSS variables',()=>{
  const svg='<svg viewBox="0 0 32 32"><path style="fill:var(--a, var(--logo, #123456))" d="M0 0H32V32Z"/></svg>';
  const image=decodeImage(new TextEncoder().encode(svg));
  assert.match(image.data,/fill="#123456"/);
});
