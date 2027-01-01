'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { firstVector } = require('./brand-colors');
const { escHtml } = require('./en-transform');
const root = path.resolve(__dirname, '../..');
const mark = fs.readFileSync(path.join(root, 'assets/brand/logo.png')).toString('base64');

// One preview per logo, shared by every language. Leave the brand name
// in its original spelling and include a Latin name when the catalog has it.
function logoPreview(item) {
  const svg = item.file.endsWith('.svg');
  const bytes = fs.readFileSync(path.join(root, 'assets/logos', svg ? 'svgs' : 'pngs', item.file));
  const image = 'data:image/' + (svg ? 'svg+xml' : 'png') + ';base64,' + bytes.toString('base64');
  const alternate = item.name_en && item.name_en !== item.name && /\p{Script=Cyrillic}/u.test(item.name)
    ? '<div class="alias">' + escHtml(item.name_en) + '</div>' : '';
  const formats = firstVector(item) ? 'SVG · PNG' : 'PNG';
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' +
    '*{margin:0;padding:0;box-sizing:border-box}' +
    'body{width:1200px;height:630px;overflow:hidden;background:#111;display:flex;align-items:center;' +
    'justify-content:center;gap:72px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;' +
    'position:relative;color:white;background-image:linear-gradient(#ffffff08 1px,transparent 1px),' +
    'linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:60px 60px}' +
    '.art{width:280px;height:280px;position:relative}' +
    '.art.light{border-radius:50px;background:#f7f7fa;box-shadow:0 0 0 16px #f7f7fa}' +
    '.art img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.art.solid img{border-radius:20%}' +
    '.text{width:600px;display:grid;grid-template-columns:100%;gap:16px}' +
    '.formats{font-weight:600;letter-spacing:.07em;color:#baa9ff;font-size:26px}' +
    '.name{font-size:96px;font-weight:700;letter-spacing:-.03em;line-height:1.07;text-wrap:balance}' +
    '.alias{font-size:32px;line-height:1.15;color:#d4d4d6;text-wrap:balance}' +
    '.brand{position:absolute;bottom:44px;right:80px;display:flex;align-items:center;gap:10px;font-size:18px;font-weight:600}' +
    '</style></head><body><div class="art"><img src="' + image + '" alt=""></div>' +
    '<div class="text"><div class="formats">' + formats + '</div><div class="name">' +
    escHtml(item.name) + '</div>' + alternate + '</div>' +
    '<div class="brand"><img width="32" height="32" src="data:image/png;base64,' + mark +
    '" alt="">Trace Logo’s</div></body></html>';
}

// Runs inside the preview browser. Read only the non-transparent pixels.
// The original file is always placed as an <img>, without filters or edits.
async function prepareMarks() {
  const logos = [...document.querySelectorAll('.art img')];
  await Promise.all([...document.images].map(img => img.decode()));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  for (const img of logos) {
    ctx.clearRect(0, 0, 96, 96);
    ctx.drawImage(img, 0, 0, 96, 96);
    const px = ctx.getImageData(0, 0, 96, 96).data;
    let visible = 0, dark = 0;
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 64) continue;
      visible++;
      if (Math.max(px[i], px[i + 1], px[i + 2]) < 104) dark++;
    }
    if (visible === px.length / 4 && img.naturalWidth === img.naturalHeight) img.parentElement.classList.add('solid');
    else if (dark > visible * 0.75) img.parentElement.classList.add('light');
  }
  const block = document.querySelector('.text');
  if (!block) return;
  const name = block.querySelector('.name');
  const secondary = block.querySelector('.alias');
  for (let size = 96; block.scrollWidth > block.clientWidth || block.clientHeight > 426; size -= 2) {
    if (size < 24) throw new Error('Logo title does not fit: ' + name.textContent);
    name.style.fontSize = size + 'px';
    if (secondary) secondary.style.fontSize = Math.min(32, Math.round(size * .64)) + 'px';
  }
}

module.exports = { logoPreview, prepareMarks };
