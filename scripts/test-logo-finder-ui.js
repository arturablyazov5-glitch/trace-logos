#!/usr/bin/env node
// Run against the local server after npm run build. Only the scanner response
// is simulated. The browser loads the real catalogue, assets, CSS and JS.
const assert = require('node:assert/strict');
const puppeteer = require('puppeteer');

async function verify(page) {
  const origin = 'http://127.0.0.1:' + (process.env.PORT || 4197);
  const calls = [], errors = [];
  let reply = { error:'blocked', items:[] }, pending, missing;
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => errors.push(e.message));
  await page.evaluateOnNewDocument(()=>localStorage.setItem('tl_notrack','1'));
  await page.setRequestInterception(true);
  page.on('request', req => {
    const url = new URL(req.url());
    if (url.pathname === '/api/logo-finder') {
      calls.push(JSON.parse(req.postData()).url);
      const send = () => req.respond({status:reply.error ? 502 : 200,
        contentType:'application/json',body:JSON.stringify(reply)}).catch(()=>{});
      return pending ? pending.then(send) : send();
    }
    if (/\/(twitter\.svg|x-twitter\.png|vk-alternative-[^/]+\.png)$/.test(url.pathname)) errors.push(url.pathname);
    if (url.pathname.endsWith('/history')) errors.push('Unexpected history request');
    if (url.pathname === missing || (url.protocol.startsWith('http') && url.origin !== origin)) return req.abort();
    return req.continue();
  });
  const start = value => page.evaluate(address=>{
    const input = document.querySelector('#lf-url');
    input.value = address;
    input.dispatchEvent(new Event('input'));
    input.form.requestSubmit();
  },value);
  const ready = () => page.waitForSelector('#lf-output:not([hidden]) #lf-check-site:not([hidden]):not(:disabled)');
  const cards = () => page.$$eval('.lf-card', els => els.map(el=>({
    meta:el.querySelector('.lf-meta').innerText,
    variants:el.querySelectorAll('nav button').length,
    link:el.querySelector('nav a')?.getAttribute('href')
  })));
  await page.setViewport({width:982,height:878});
  await page.goto(origin+'/tools/logo-finder/?notrack',{waitUntil:'domcontentloaded'});
  await page.waitForSelector('#lf-check-site');
  for (const [address,count,request] of [
    ['vkusnoitochka.ru',2],['www.vkusnoitochka.ru/menu/',2],['вкусноиточка.рф',2],
    ['x.com/home',1,'https://x.com/'],['mail.google.com/mail/u/1/',1,'https://mail.google.com/'],
    ['www.instagram.com/p/DhLx8r2xKnx/',2],['instagram.com/reel/abc/',2],
    ['instagram.com/profile',2],['vk.ru/club123',2],['wa.me/123456',2],['youtu.be/watchid',2],
    ['t.me/dezigma',2],['www.sportmaster.ru/catalog/shoes/123',2],['yandex.ru/pogoda/ru',2],
    ['www.figma.com/design/secret/project',2],['vk.ru/im/convo/123',2]
  ]) {
    const before = calls.length;
    await start(address);
    await ready();
    assert.deepEqual(calls.slice(before),request ? [request] : [],address);
    const results = await cards();
    assert.equal(results.length,count,address);
    assert.ok(results.every(item=>item.meta.includes('SVG')),address);
    if (address.startsWith('x.com')) {
      assert.equal(results[0].variants,1);
      assert.equal(results[0].link,'/logos/social/x/');
    }
    if (address.startsWith('t.me/')) {
      assert.equal(results[0].link,'/logos/social/telegram/');
      assert.equal(results[1].link,undefined);
    }
    if (address.startsWith('vk.ru')) assert.ok(results.every(item=>item.variants===1 && item.link==='/logos/social/vk/'));
    if (address.includes('sportmaster')) assert.ok(results.every(item=>!item.variants && !item.link));
  }

  for (const width of [982,641,390,320]) {
    await page.setViewport({width,height:878});
    assert.ok(await page.$eval('.lf-card nav',nav=>
      document.documentElement.scrollWidth <= innerWidth &&
      nav.clientHeight <= nav.firstElementChild.offsetHeight + 16 &&
      nav.scrollWidth <= nav.clientWidth));
  }
  // The public site supplies the mark alongside the catalogue's full logo.
  const before = calls.length;
  reply = {domain:'www.cloudflare.com',items:[{
    source:'icon',kind:'mark',width:192,height:192,format:'png',
    data:require('node:fs').readFileSync(require.resolve('../favicon-192.png'),'base64')
  }]};
  await start('dash.cloudflare.com/login');
  await ready();
  assert.deepEqual(calls.slice(before),['https://cloudflare.com/']);
  const pair = await cards();
  assert.equal(pair.length,2);
  assert.match(pair[0].meta,/PNG/);
  assert.match(pair[1].meta,/Из каталога Trace Logos/);
  assert.match(pair[1].meta,/SVG/);
  assert.equal(await page.$eval('#lf-partial',el=>el.hidden),true);
  reply = {error:'blocked',items:[]};
  await start('dash.cloudflare.com/login');
  await ready();
  const remaining = await cards();
  assert.equal(remaining.length,1);
  assert.match(remaining[0].meta,/Из каталога Trace Logos/);
  // Keep the user's choice while a malformed image and a valid wordmark arrive.
  let finish;
  pending = new Promise(resolve=>{finish=resolve});
  reply = {domain:'x.com',items:[{format:'png',data:'???'},{
    source:'inline',kind:'full',width:170,height:34,format:'svg',
    data:'<svg xmlns="http://www.w3.org/2000/svg" width="170" height="34"><path fill="red" d="M0 0h165v23H0Z"/></svg>'
  }]};
  await start('x.com/home');
  await page.waitForSelector('#lf-check-site:disabled');
  const selected = await page.$eval('.lf-card nav button',button=>{
    button.click();
    return button.querySelector('img').src;
  });
  finish();
  pending = null;
  await ready();
  assert.equal((await cards()).length,2);
  assert.equal(await page.$eval('.lf-art img',img=>img.src),selected);
  reply.items.push({...reply.items[1],kind:'mark',width:34,data:reply.items[1].data.replace('170','34').replace('165','23')});
  await page.$eval('#lf-check-site',el=>el.click());
  await ready();
  assert.equal((await cards())[1].variants,0,'duplicate wordmark');
  assert.equal((await cards())[0].variants,2,'website thumbnail');
  await page.$eval('.lf-card nav button:nth-child(2)',el=>el.click());
  assert.notEqual(await page.$eval('.lf-art img',img=>img.src),selected);
  assert.equal(await page.$eval('.lf-card nav a:last-child',a=>a.getAttribute('aria-pressed')),null);
  // A Figma blur layer must not prevent preview or PNG export in Chromium.
  reply = { error:'blocked', items:[] };
  await start('apps.apple.com/us/app/weather/id1069513131');
  await ready();
  assert.equal((await cards()).length,1);
  assert.match((await cards())[0].meta,/SVG/);
  await page.waitForFunction(()=>document.querySelector('.lf-card [data-action="btn-download-png"] .btn-size')?.textContent.trim().length>0);
  missing = '/assets/logos/svgs/sportmaster-full.svg';
  reply = {error:'timeout',items:[]};
  await start('sportmaster.ru/catalog/x');
  await ready();
  assert.equal((await cards()).length,1);
  // The accent occupies more ink, but the lettering spans more columns.
  reply = {domain:'example.org',items:['black','white'].map(color=>({
    source:'file',kind:'full',width:128,height:27,format:'svg',
    data:'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="27">'+
      '<path fill="#ffce00" d="M0 0h50v27H0Z"/><path fill="'+color+'" d="M54 6h74v15H54Z"/></svg>'
  }))};
  await start('example.org');
  await page.waitForSelector('#lf-output[aria-busy="false"] nav button:nth-child(2)');
  const isDark = () => page.$eval('.lf-art',el=>el.classList.contains('lf-dark'));
  assert.equal(await isDark(),false);
  assert.deepEqual(await page.$$eval('.lf-card nav button',buttons=>buttons.map(b=>b.classList.contains('lf-dark'))),[false,true]);
  await page.$eval('.lf-card nav button:nth-child(2)',el=>el.click());
  assert.equal(await isDark(),true);
  await page.$eval('.lf-card nav button:first-child',el=>el.click());
  assert.equal(await isDark(),false);
  assert.deepEqual(errors,[]);
}

(async()=>{
  const browser = await puppeteer.launch({headless:true});
  try { await verify(await browser.newPage()); console.log('Logo Finder UI OK'); }
  finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
