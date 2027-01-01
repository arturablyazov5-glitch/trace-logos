'use strict';
// A matching filename and a valid PNG header do not guarantee the right
// picture. A renderer can silently return only the initial glyph of a ZWJ.
const assert = require('node:assert/strict');
const path = require('node:path');
const sharp = require('sharp');
const { emojiCatalog } = require('./lib/emoji-catalog');

const { pixels, readColors, palette } = require('./lib/emoji-palette');
const { closest, toLab, distance } = require('../js/emoji-palette.mjs');

const { rows, byChar } = emojiCatalog();
const images = rows.flatMap(row => row.images);
const samples = new Map();
const fileFor = (char, label) => byChar.get(char).images.find(file => file.label === label);
const compare = new Map();

function distinct(a, b) {
  for (const { href, label } of byChar.get(a).images) {
    const other = fileFor(b, label);
    if (!other) continue;
    compare.set(href, { other: other.href, reason: label + ' ' + a + ' = ' + b });
    samples.set(href, null);
    samples.set(other.href, null);
  }
}

// Different families with the same number of members may intentionally use
// the same silhouette. A family must never be its first adult's portrait.
for (const { char } of rows) {
  if (/^[👨👩🧑]\u200d.*[👧👦🧒]$/u.test(char)) distinct(char, [...char][0]);
  if (char.endsWith('\u200d➡️')) distinct(char, char.slice(0, -'\u200d➡️'.length));
}
distinct('🤭', '🫢');

assert.ok(distance(toLab(0xffffff), [1,0,0]) < 0.00001);
assert.ok(distance(toLab(0xff0000), [0.62796, 0.22486, 0.12585]) < 0.0001);
assert.deepEqual(palette(Buffer.from([0,0,255,255, 0,0,0,0, 0,0,0,5])), ['#0000FF']);
const fixture = ['#FFFFFF','#000000'].map((hex, i) => ({ images: [{ vendor: 'A', colors: [hex, '#123456'] }] }));
assert.equal(closest(fixture, '#000001')[0].item, fixture[1]);
assert.equal(closest(fixture, '#123456', 'A', true)[0].diff, 0);
assert.deepEqual(closest(fixture, '#123456', 'B'), []);
let next = 0, colorCount = 0;
async function decode() {
  while (next < images.length) {
    const { href, ext } = images[next++];
    const file = path.join(__dirname, '..', href);
    const image = sharp(file, { failOn: 'warning' });
    const meta = await image.metadata();
    assert.equal(meta.format, ext, href);
    assert.ok(meta.width > 0 && meta.height > 0, href);
    const data = await image.resize(64, 64, {
      fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 },
    }).toColourspace('srgb').ensureAlpha().raw().toBuffer();
    let visible = false;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i]) { visible = true; break; }
    }
    assert.ok(visible, 'Empty emoji image: ' + href);
    const actual = await pixels(file, ext);
    const colors = readColors({ href });
    colorCount += colors.length;
    const pending = new Set(colors.map(hex => parseInt(hex.slice(1), 16)));
    for (let i = 0; i < actual.length && pending.size; i += 4) {
      if (actual[i + 3]) pending.delete(actual.readUIntBE(i, 3));
    }
    assert.equal(pending.size, 0, 'Unobserved colors: ' + href);
    assert.deepEqual(palette(actual), colors, href);
    if (samples.has(href)) samples.set(href, data);
  }
}

Promise.all(Array.from({ length: 4 }, decode)).then(() => {
  for (const [file, { other, reason }] of compare) {
    assert.ok(!samples.get(file).equals(samples.get(other)), 'Duplicated artwork: ' + reason);
  }
  console.log('✓ ' + images.length + ' emoji images decoded, ' + colorCount + ' real swatches, ' + compare.size + ' distinct pairs verified');
}).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
