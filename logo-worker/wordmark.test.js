import test from 'node:test';
import assert from 'node:assert/strict';
import {readLettering,composeLettering,letteringMark} from './wordmark.js';

const mark = {format:'svg',data:'<svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15"/></svg>'};

test('separate contours can meet at a pixel corner',()=>{
  const layout={width:120,height:32,icon:{x:0,y:0,w:32,h:32},
    pieces:[{rows:[[1,6],[1,6],[6,14],[6,14]],x:40,y:0,fill:'#000000'}]};
  const result=composeLettering(layout,mark);
  assert.match(result.data,/fill-rule="evenodd"/);
  assert.ok(result.data.includes('Z'));
  layout.pieces[0].fill='red" onload="alert(1)';
  assert.equal(composeLettering(layout,mark),undefined);
});

test('only the brand beside the mark is outlined, never the description',async t=>{
  // The local website installs desktop Puppeteer. The standalone worker
  // package has only the Cloudflare browser binding.
  const puppeteer=await import('puppeteer').catch(e=>{
    if (e.code!=='ERR_MODULE_NOT_FOUND') throw e;
  });
  if (!puppeteer) return t.skip('Install website devDependencies to run browser fixtures');
  const browser=await puppeteer.default.launch({headless:true,...(process.platform==='darwin' && {channel:'chrome'})});
  try {
    const page=await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request',req=>req.respond({contentType:'text/html',body:'<!doctype html><body></body>'}));
    await page.goto('https://brand.example/');
    const check=async (html, name='Brand', label=name)=>{
      await page.setContent('<title>'+name+' | Home</title><meta property="og:site_name" content="'+name+'">'+
        '<style>a{font: bold 24px/32px Arial;display:inline-flex;align-items:center;gap:8px}small{font-size:14px}</style>'+
        '<header><a href="/" aria-label="'+label+'">'+html+'</a></header>');
      return page.evaluate(readLettering);
    };
    const brand=mark.data+'<span>Brand</span>';
    const base=await check(brand);
    assert.ok(base);
    const result=composeLettering(base,mark);
    assert.equal(result.source,'outlined');
    assert.doesNotMatch(result.data,/<text|Brand/);
    assert.match(result.data,/<path [^>]+scale\(\.125\)/);
    for(const extra of ['<small>Design agency</small>','<span class="tagline">Design agency</span>',
        '<span style="font-size:10px">Studio</span>','<span style="position:absolute;top:50px">Design agency</span>']) {
      const layout=await check(brand+extra);
      assert.deepEqual(layout?.pieces,base.pieces,extra);
    }
    assert.equal(await check(brand+'<span>Studio</span>','Brand Studio'),undefined);
    assert.equal(await check(mark.data+'<span>Brand Studio</span>','Brand Studio'),undefined);
    assert.equal(await check(mark.data+'<span>Design agency</span>'),undefined);
    assert.equal(await check(brand+mark.data),undefined);
    assert.equal(await check('<span>Brand</span>'),undefined);
    const split=await check('<span>Br</span>'+mark.data+'<span>and</span>');
    assert.equal(split?.pieces.length,2);
    const mixed=composeLettering(split,{format:'png',data:'AA=='});
    assert.equal(mixed.source,'mixed');
    assert.match(mixed.data,/<image [^>]*href="data:image\/png;base64,/);
    assert.equal((mixed.data.match(/<path /g)||[]).length,2);
  } finally {await browser.close();}
});

test('do not use an unrelated mark when composing lettering',()=>{
  const unrelated={...mark,source:'inline'};
  const matching={format:'svg',source:'inline',data:'<svg id="bird"><path d="M1 0L10 15Z"/></svg>'};
  const marks=[unrelated,matching];
  assert.equal(letteringMark({tag:'svg',path:'M1 0L10 15Z'},marks),matching);
  assert.equal(letteringMark({tag:'svg',ref:'#bird'},marks),matching);
  assert.equal(letteringMark({tag:'svg',ref:'#other'},marks),undefined);
  assert.equal(letteringMark({tag:'img',src:'/photo.png'},marks),undefined);
  assert.equal(letteringMark({tag:'svg'},marks),undefined);
  assert.equal(letteringMark({tag:'video',src:'logo.mp4'},[{source:'schema',data:'a'},{source:'schema',data:'b'}]),undefined);
});
