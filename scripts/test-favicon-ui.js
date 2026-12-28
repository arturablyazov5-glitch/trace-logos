#!/usr/bin/env node
// Run after npm run build against the local site with PORT set to its HTTP port.
const assert = require('node:assert/strict');

const path = require('node:path');
const puppeteer = require('puppeteer');
const JSZip = require('jszip');
const sharp = require('sharp');
const origin = 'http://127.0.0.1:' + (process.env.PORT || 3000);
async function run(browser) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('_vercel')) errors.push(r.status() + r.url());
  });
  await page.setRequestInterception(true);
  page.on('request', (req) =>
    req.url().startsWith('http') && !req.url().startsWith(origin) ? req.abort() : req.continue(),
  );
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('trace_analytics_consent', 'off');
    localStorage.setItem('tl_notrack', '1');
    // Inspect the browser-created ZIP without writing downloads into the user's Downloads folder.
    const native = URL.createObjectURL;
    URL.createObjectURL = function (b) {
      if (b.type === 'application/zip') window.zip = b;
      return native.call(URL, b);
    };
    const click = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (!this.download) click.call(this);
    };
  });
  page.setDefaultTimeout(25000);
  const open = async (p) => {
    await page.goto(origin + p, { waitUntil: 'domcontentloaded' });
  };
  const archive = async (selector) => {
    await page.evaluate(() => (window.zip = null));
    await page.click(selector);
    await page.waitForFunction(() => window.zip);
    return JSZip.loadAsync(
      await page.evaluate(async () => Array.from(new Uint8Array(await window.zip.arrayBuffer()))),
    );
  };
  await page.setViewport({ width: 1390, height: 940 });
  await open('/tools/favicon-generator/');
  await page.waitForSelector('#fv-download:enabled');
  await page.click('#fv-browse');
  await page.type('#fv-search', 'тинькофф');
  await page.waitForFunction(() => document.querySelector('#fv-results button')?.textContent === 'Т-Банк');
  await page.click('#fv-results button');
  await page.waitForSelector('#fv-download:enabled');
  assert.equal(await page.$eval('#fv-title', (el) => el.value), 'Т-Банк');
  await page.click('[data-theme=dark]');
  await page.click('[data-color="#c1b2ff"]');
  await page.$eval('#fv-pad', (e) => {
    e.value = 12;
    e.dispatchEvent(new Event('input'));
  });
  const kit = await archive('#fv-download');
  assert.equal(Object.keys(kit.files).length, 10);
  const ico = await kit.file('favicon.ico').async('nodebuffer');
  assert.equal(ico.readUInt16LE(4), 4);
  for (const [i, size] of [256, 48, 32, 16].entries()) {
    const start = ico.readUInt32LE(6 + 16 * i + 12);
    const { width, height } = await sharp(
      ico.subarray(start, start + ico.readUInt32LE(6 + 16 * i + 8)),
    ).metadata();
    assert.deepEqual([width, height], [size, size]);
  }
  for (const [name, size] of Object.entries({
    'favicon-16': 16,
    'favicon-32': 32,
    'apple-touch-icon': 180,
    'android-chrome-192': 192,
    'android-chrome-512': 512,
  })) {
    const { width, height } = await sharp(await kit.file(name + '.png').async('nodebuffer')).metadata();
    assert.deepEqual([width, height], [size, size]);
  }
  const head = await kit.file('head.html').async('text');
  for (const m of head.matchAll(/href="\/(.*?)"/g)) assert(kit.file(m[1]));
  const manifest = JSON.parse(await kit.file('site.webmanifest').async('text'));
  assert.equal(manifest.name, 'Т-Банк');
  for (const { src } of manifest.icons) assert(kit.file(src));
  for (const [name, bg] of [
    ['favicon.svg', 'none'],
    ['favicon-dark.svg', '#c1b2ff'],
  ]) {
    const text = await kit.file(name).async('text');
    assert(text.includes('fill="' + bg + '"'));
    assert(text.includes('data:image/svg+xml;base64,'));
    const distinct = await page.evaluate(async (svg) => {
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await img.decode();
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, 64, 64);
      return new Set(new Uint32Array(ctx.getImageData(0, 0, 64, 64).data.buffer)).size;
    }, text);
    assert(distinct > 3, name + ' is blank');
  }
  console.log('ZIP OK: 10 files, 4 ICO frames, both SVG renders, manifest and HTML');
  for (const file of ['favicon-192.png', 'tools/favicon-generator/spark.svg']) {
    const upload = await page.$('#fv-file');
    await upload.uploadFile(path.resolve(file));
    await page.waitForFunction(
      (name) => document.getElementById('fv-title').value === name,
      {},
      path.basename(file).split('.')[0],
    );
    const kit2 = await archive('#fv-download');
    assert(kit2.file('favicon.svg'));
  }
  console.log('Upload SVG/PNG OK');
  await open('/collections/checkout/');
  await page.waitForSelector('[data-zip]');
  const count = await page.$$eval('.collection-grid a', (a) => a.length);
  const collected = await archive('[data-zip]');
  assert.equal(count, Object.keys(collected.files).length);
  console.log('Collection ZIP OK', count);
  const alternates = require('../logos/grid-index.json').flatMap((c) =>
    c.items.filter((x) => x.svgVariant && !x.comingSoon),
  );
  assert(alternates.length);
  for (const { name, figma } of alternates) {
    console.log('Checking SVG', name);
    await open('/logos/?format=svg&q=' + encodeURIComponent(name));
    const selector = '.card img[title="' + figma + '"]';
    await page.waitForSelector(selector, { visible: true });
    await page.click(selector);
    await page.waitForSelector('.variant-card.active');
    await page.waitForFunction(() => !!document.getElementById('btn-download-trigger').onclick);
    await page.waitForSelector('#btn-download-trigger', { visible: true });
    await page.locator('#btn-download-trigger').click();
    await page.waitForSelector('#dl-favicon', { visible: true });
    const href = await page.$eval('#dl-favicon', (e) => e.getAttribute('href'));
    const target = new URLSearchParams(href.split('#')[1]);
    assert.match(target.get('file'), /\.svg$/i, name);
    assert.equal(target.get('name'), name);
  }
  console.log('SVG alternatives OK', alternates.length);
  await open('/logos/?format=svg&q=' + encodeURIComponent('Газпромбанк'));
  await page.waitForSelector('.card img[title="Icon/Bank/Gazprombank"]', { visible: true });
  await page.click('.card img[title="Icon/Bank/Gazprombank"]');
  await page.waitForSelector('.variant-card.active');
  await page.waitForFunction(() => !!document.getElementById('btn-download-trigger').onclick);
  assert.equal(await page.$eval('.variant-card.active', (el) => el === el.parentNode.children[1]), true);
  await page.waitForSelector('#btn-download-trigger', { visible: true });
  await page.locator('#btn-download-trigger').click();
  await page.waitForSelector('#dl-favicon', { visible: true });
  const href = await page.$eval('#dl-favicon', (e) => e.getAttribute('href'));
  assert(href.includes('gazprombank-full.svg'), href);
  await open(href);
  await page.waitForSelector('#fv-download:enabled');
  console.log('SVG filter → catalog → generator OK', await page.$eval('#fv-title', (e) => e.value));
  for (const prefix of ['', '/en', '/es', '/pt-br']) {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewport({ width, height: 900 });
      if (width === 320) await open(prefix + '/tools/favicon-generator/');
      await page.waitForSelector('#fv-download:enabled');
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        prefix + ' overflow ' + width,
      );
    }
    const heading = await page.$eval('h1', (el) => el.textContent);
    assert.equal(
      heading,
      {
        '': 'Генератор фавиконок',
        '/en': 'Favicon generator',
        '/es': 'Generador de favicons',
        '/pt-br': 'Gerador de favicons',
      }[prefix],
    );
    await open(prefix + '/logos/bank/gazprombank/');
    await page.waitForSelector('#btn-download-trigger', { visible: true });
    await page.locator('#btn-download-trigger').click();
    await page.waitForSelector('#dl-favicon', { visible: true });
    const link = await page.$eval('#dl-favicon', (e) => e.getAttribute('href'));
    assert(link.startsWith(prefix + '/tools/favicon-generator/'), link);
    assert.doesNotMatch(link, /name=undefined/);
    console.log(prefix, heading);
  }
  assert.deepEqual(errors, []);
}
(async () => {
  const browser = await puppeteer.launch({ headless: true });
  try {
    await run(browser);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
