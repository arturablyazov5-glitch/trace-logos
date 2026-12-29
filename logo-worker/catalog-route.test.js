import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { finderIndex } from '../scripts/lib/finder-index.js';

const source = await readFile(new URL('../js/logo-finder-route.js',import.meta.url),'utf8');
const { catalogRoute, normalize, publicAddress } = await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const route = (index, address, parent) => catalogRoute(index, new URL('https://'+address), parent);
const entry = (name, tags, url, file) => ({
  name, tags, brandUrl:'https://'+url, svgUrl:'https://trace-logos.ru/assets/logos/svgs/'+file+'.svg'
});
const company = entry('Example','example.org','example.org','example');
const product = entry('Example Maps','maps.example.org','example.org/legal/brand_identity/','example-maps');

test('both official Vkusno i tochka domains and internal pages resolve to the same SVG pair', async()=>{
  const {items} = JSON.parse(await readFile(new URL('../logos/categories/eda-i-restorany.json',import.meta.url),'utf8'));
  const item = items.find(logo=>logo.figma==='Icon/Food/VkusnoITocka');
  const url = file=>'https://trace-logos.ru/assets/logos/svgs/'+file;
  const index = finderIndex([{...item,svgUrl:url(item.file),
    variants:item.variants.map(v=>({...v,svgUrl:url(v.file)}))}]);
  for (const address of ['vkusnoitochka.ru','www.vkusnoitochka.ru/menu','вкусноиточка.рф']) {
    assert.deepEqual(index[route(index,address)],['/assets/logos/svgs/vkusno-i-tochka.svg','/assets/logos/svgs/vkusno-i-tochka-full.svg']);
  }
});

test('new product subdomains generate path matches without relying on catalogue order', () => {
  const index = finderIndex([product,company]);
  assert.deepEqual(index,finderIndex([company,product]));
  assert.deepEqual(index['example.org/maps'],index['maps.example.org']);
  for (const address of ['example.org/maps/213','www.example.org/MAPS','example.org/ru/maps/213?x=2','m.example.org/maps']) {
    assert.equal(route(index,address),'example.org/maps');
  }
  assert.equal(route(index,'maps.example.org/'),'maps.example.org');
  assert.equal(route(index,'example.org/maps-extra/'),undefined);
  assert.equal(route(index,'example.org/legal/brand_identity/'),'example.org');
});

test('a product outranks a company section and the longest matching route wins', () => {
  const index = finderIndex([company,
    entry('Example Search','search.example.org','example.org/press','example-search'),
    entry('Studio','','example.org/search/studio/','studio')]);
  assert.equal(route(index,'example.org/search/'),'example.org/search');
  assert.equal(route(index,'example.org/search/studio/editor'),'example.org/search/studio');
  assert.equal(route(index,'example.org/search/studios'),'example.org/search');
});

test('conflicts, disabled products and shared brand kits cannot assign a product', () => {
  const data = [company,product,entry('Maps','','example.org/maps/','other-map'),
    {...entry('Events','events.example.org','example.org/events','events'),finder:false},
    entry('Example Drive','drive.example.org','example.org/press/brand','example-drive')];
  const index = finderIndex(data);
  assert.deepEqual(index,finderIndex(data.reverse()));
  assert.equal(route(index,'example.org/maps/213'),undefined);
  assert.equal(route(index,'example.org/events'),undefined);
  assert.equal(route(index,'example.org/press/brand'),'example.org');
});

test('a product inside a brand card uses only its assigned mark and full logo', () => {
  const productVariant = (file, wide) => ({
    svgUrl: 'https://trace-logos.ru/assets/logos/svgs/'+file+'.svg',
    wide, finderPath:'/editor', ...(wide && {type:'full'})
  });
  const mark = productVariant('editor',false);
  const full = productVariant('editor-full',true);
  const build = variants => finderIndex([{...company,variants}]);
  const index = build([full,mark]);
  assert.deepEqual(index,build([mark,full]));
  assert.deepEqual(index['example.org'],['/assets/logos/svgs/example.svg']);
  assert.deepEqual(index[route(index,'example.org/ru/editor/abc')],[
    '/assets/logos/svgs/editor.svg','/assets/logos/svgs/editor-full.svg'
  ]);
  assert.equal(route(index,'example.org/editor-tools/abc'),undefined);
  for (const variants of [[mark],[mark,{...full,finder:false}],[mark,full,productVariant('other',false)]]) {
    assert.equal(route(build(variants),'example.org/editor/abc'),undefined);
  }
});

test('single-brand domains accept arbitrary inner pages but exclude assets and unrelated hosts', () => {
  const index = finderIndex([company]);
  for (const path of ['','/search/','/search?q=foo','/prices/','/en-US/pricing/','/ru/','/blog/post','/another-service','/winter/2027/outerwear']) {
    assert.equal(route(index,'example.org'+path),'example.org');
  }
  for (const address of ['example.org/blog/logo.avif','example.org/blog/logo%2esvg','example.org/blog/logo.svg','example.org.evil.com/prices','unknown.org/','unknown.example.org/']) {
    assert.equal(route(index,address),undefined);
  }
});

test('dashboards inherit only unambiguous brands and never forward account paths', () => {
  const index = finderIndex([company]);
  for (const prefix of ['dash','dashboard']) {
    const url = normalize(prefix+'.example.org/private-id/settings');
    assert.equal(catalogRoute(index,url),'example.org');
    assert.equal(publicAddress(url,'example.org').href,'https://example.org/');
    assert.equal(publicAddress(url).href,url.origin+'/');
    assert.equal(route(finderIndex([company,product]),url.host+'/login'),undefined);
  }
  assert.equal(route(index,'dash.example.org/logo.svg'),undefined);
  assert.equal(publicAddress(normalize('dash.example.org/logo.svg')).pathname,'/logo.svg');
  assert.equal(route(index,'dash.example.org.other.org/login'),undefined);
  assert.equal(route({'github.com':['github.svg']},'dash.github.com/login'),undefined);
  assert.equal(route({...index,'dash.example.org':['own.svg']},'dash.example.org/login'),'dash.example.org');
});

test('a failed parser cannot fall back to the hosting platform for a project or user page', () => {
  const index = finderIndex([entry('GitHub','github.com','github.com','github')]);
  assert.equal(route(index,'github.com/'),'github.com');
  for (const address of ['github.com/ru','github.com/company/project','github.com/ru/project','github.com/about/project','user.github.com/']) {
    assert.equal(route(index,address,'github.com'),undefined);
  }
});

test('existing catalogue entries resolve the requested brand and service pairs',async()=>{
  const {logos} = JSON.parse(await readFile(new URL('../logos.json',import.meta.url),'utf8'));
  const index = finderIndex(logos);
  for (const [address,brand] of [
    ['yandex.ru/search/?text=example','yandex'],['yandex.ru/pogoda/ru','yandex-weather'],
    ['yandex.ru/maps/213/','yandex-maps'],['aviasales.ru/prices/','aviasales'],
    ['www.figma.com/design/ExampleFile/Project?node-id=1-2','figma-design'],
    ['stripe.com/pricing','stripe'],['notion.so','notion'],['notion.com','notion']
  ]) {
    const files = index[route(index,address)];
    assert.deepEqual(files?.map(file=>file.split('/').pop()),[brand+'.svg',brand+'-full.svg'],address);
  }
});

test('inner URLs resolve from catalogue before redirects and never forward private identifiers',async()=>{
  const {logos} = JSON.parse(await readFile(new URL('../logos.json',import.meta.url),'utf8'));
  const index = finderIndex(logos);
  const dashboard = normalize('dash.cloudflare.com/login');
  const brandKey = catalogRoute(index,dashboard);
  assert.deepEqual(index[brandKey],['/assets/logos/svgs/cloudflare-full.svg']);
  assert.equal(publicAddress(dashboard,brandKey).href,'https://cloudflare.com/');
  for (const [input,brand,path='/'] of [
    ['www.instagram.com/p/DhLx8r2xKnx/?igsh=abc','instagram'],
    ['instagram.com/reel/abc/','instagram'], ['instagram.com/stories/user/42','instagram'],
    ['m.instagram.com/accountname/p/abc/','instagram'], ['facebook.com/name/posts/123','facebook'],
    ['youtube.com/shorts/123','youtube'], ['youtube.com/watch?v=abc','youtube'],
    ['x.com/name/status/123','x'], ['vk.ru/wall-123_42','vk'],
    ['t.me/dezigma','telegram'], ['t.me/s/dezigma/123','telegram'],
    ['telegram.me/dezigma','telegram'], ['t.me/+secret','telegram'],
    ['t.me/bazabazon/42','baza','/bazabazon/'], ['t.me/s/bazabazon/42','baza','/bazabazon/'],
    ['x.com/person','x'],['vk.ru/club123','vk'],['instagram.com/profile','instagram'],
    ['wa.me/123456','whatsapp'],['youtu.be/abcd','youtube'],['threads.com/@user','threads'],
    ['yandex.ru/images/search','yandex','/images/'],['ya.ru/images/search','yandex','/images/'],
    ['x.com/home','x'],['twitter.com/home','x'],['vk.ru/im/convo/123?x=secret','vk'],
    ['m.vk.ru/im/convo/42','vk'],['vk.com/im','vk'],['mail.google.com/mail/u/1/#private','google-mail'],
    ['gmail.com/mail/u/2','google-mail'],['www.sportmaster.ru/catalog/shoes/123','sportmaster'],
    ['www.figma.com/design/secret/project','figma-design','/design/'],
    ['docs.google.com/spreadsheets/d/private','google-sheets','/spreadsheets/'],
    ['docs.google.com/presentation/d/private','google-slides','/presentation/'],
    ['docs.google.com/document/d/private','google-docs','/document/'],
    ['docs.google.com/forms/d/private','google-form','/forms/'],
    ['kontur.ru/extern/docs','konturextern','/extern/'],['ok.ru','odnoklassniki'],
    ['ya.ru/neuro-search/test','yandex-neiro-search','/neuro-search/']
  ]) {
    const url=normalize(input), key=catalogRoute(index,url);
    assert.equal(index[key]?.[0],'/assets/logos/svgs/'+brand+'.svg',input);
    assert.equal(publicAddress(url,key).href,url.origin+path,input);
    if (/private|secret/.test(input)) assert.equal(publicAddress(url).pathname,'/',input);
  }
  for(const name of ['vk.ru','sportmaster.ru','t.me']) assert.equal(index[name].length,2);
  assert.deepEqual(index['t.me'],index['telegram.org']);
  assert.equal(index.$more[index['t.me'][0]],'/logos/social/telegram/');
  assert.equal(route(index,'t.me/channel/logo.svg'),undefined);
  assert.equal(route(index,'t.me.example.com/dezigma'),undefined);
  assert.equal(index.$more[index['x.com'][0]],'/logos/social/x/');
  for (const file of index['vk.ru']) assert.equal(index.$more[file],'/logos/social/vk/');
  for (const file of index['sportmaster.ru']) assert.equal(index.$more[file],undefined);
  for(const input of ['kontur.ru','ya.ru/unknown','instagram.com/p/a.svg','instagram.com.example.org/p/abc','x.com.evil.example/home','sportmaster.ru/artwork.png']) {
    assert.equal(route(index,input),undefined,input);
  }
});

test('link only the primary with distinct alternatives and keep extra files out of the public index',()=>{
  const base='https://trace-logos.ru/assets/logos/svgs/';
  const page='/logos/design/example/';
  const alt={label:'Old',svgUrl:base+'old.svg'};
  const full={type:'full',wide:true,svgUrl:base+'example-full.svg'};
  const brand={...company,url:'https://trace-logos.ru'+page};
  const audit={};
  const index=finderIndex([{...brand,variants:[
    full,alt,alt,{...alt,svgUrl:company.svgUrl},{...alt,wide:true,svgUrl:base+'disabled.svg',finder:false}
  ]}],audit);
  const [mark,wordmark]=index['example.org'];
  assert.deepEqual(index.$more,{[mark]:page});
  assert.deepEqual(audit.alternatives,['/assets/logos/svgs/old.svg']);
  assert.ok(!JSON.stringify(index).includes('old.svg'));
  const other=finderIndex([{...brand,variants:[full,{...alt,wide:true}]}]);
  assert.deepEqual(other.$more,{[wordmark]:page});
  assert.equal(finderIndex([{...brand,variants:[full]}]).$more,undefined);
});

test('all generated addresses round-trip independently of catalogue order',async()=>{
  const {logos} = JSON.parse(await readFile(new URL('../logos.json',import.meta.url),'utf8'));
  const index = finderIndex(logos);
  assert.deepEqual(index, finderIndex([...logos].reverse()));
  for (const [key,files] of Object.entries(index)) {
    if (key.startsWith('$')) continue;
    const url = normalize(key+'/');
    assert.ok(url,key);
    assert.equal(catalogRoute(index,url),files ? key : undefined,key);
  }
});

test('missing index strips private paths even if encoded and keeps public asset URLs',()=>{
  for (const input of ['mail.google.com/mail/u/1/','vk.ru/%69m/convo/42','figma.com/design/secret/project','docs.google.com/spreadsheets/d/id']) {
    assert.equal(publicAddress(normalize(input)).pathname,'/',input);
  }
  assert.equal(publicAddress(normalize('example.org/design/logo.svg?token=private')).href,
    'https://example.org/design/logo.svg');
});

test('shared domains use the most specific known product and never guess a shared parent', async()=>{
  const {logos}=JSON.parse(await readFile(new URL('../logos.json',import.meta.url),'utf8'));
  const index=finderIndex(logos);
  for (const [input,file] of [
    ['microsoft.com/en-us/microsoft-365/word','microsoft-word.png'],
    ['adobe.com/ru/products/photoshop.html','photoshop.png'],
    ['apps.apple.com/gb/app/weather/id1069513131','apple-Weather.svg'],
    ['apps.apple.com/ru/app/id1069513131','apple-Weather.svg'],
    ['tbank.ru/business/payments','t-bank-business.svg'],
    ['vk.ru/clips/123','vk-clips.svg'],['icloud.com/mail','apple-Mail.svg'],
    ['proton.me/mail','proton-mail.svg'],['proton.me/vpn','protonvpn.png'],
    ['t.me/t_bank_data/42','t-data.png']
  ]) assert.equal(index[route(index,input)]?.[0].split('/').pop(),file,input);
  for(const input of ['proton.me','savage.com','node.js','apps.apple.com/us/app/weather/id0000000','apps.apple.com/us/other/id1069513131']) {
    assert.equal(route(index,input),undefined,input);
  }
});

test('text tags do not add fake TLDs, and a shared design site resolves to its owner',async()=>{
  const {logos}=JSON.parse(await readFile(new URL('../logos.json',import.meta.url),'utf8'));
  const index=finderIndex(logos);
  for(const name of ['дом.рф','banki.ru','klerk.ru']) assert.ok(route(index,name),name);
  for(const name of ['dom.rf','банки.ру','клерк.система']) assert.equal(route(index,name),undefined,name);
  assert.deepEqual(index['atlassian.design'],index['atlassian.com']);
  assert.deepEqual(index['atlassian.com/software/jira'],index['jira.com']);
});
