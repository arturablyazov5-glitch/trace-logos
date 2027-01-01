'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { toLab, distance } = require('../../js/emoji-palette.mjs');

const root = path.resolve(__dirname, '../..');
const fileName = path.join(__dirname, 'emoji-palette-samples.json');
const saved = fs.existsSync(fileName) ? JSON.parse(fs.readFileSync(fileName, 'utf8')) : {};
const revision = 1;
const samples = new Map();

// Sample the original PNG pixels. For a scalable drawing take a transparent
// sRGB render with its long side close to 256 px and preserve the aspect ratio.
async function pixels(source, ext) {
  const sharp = require('sharp');
  let image = sharp(source, { failOn: 'warning' });
  if (ext === 'svg') {
    const { width, height } = await image.metadata();
    const density = Math.max(1, Math.min(2400, Math.round(72 * 256 / Math.max(width, height))));
    image = sharp(source, { density, failOn: 'warning' });
  }
  return image.toColourspace('srgb').ensureAlpha().raw().toBuffer();
}

// Represent each group by an actual pixel, never by an average of two
// colors. A transparent background, soft shadows and isolated edge pixels
// should not contribute swatches. Keep a single swatch for a flat drawing.
function palette(rgba) {
  let peak = 0;
  for (let i = 3; i < rgba.length; i += 4) peak = Math.max(peak, rgba[i]);
  if (!peak) throw new Error('Empty image');
  const opaque = peak * 0.94;
  const counts = new Map();
  let total = 0;
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < opaque) continue;
    const value = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    counts.set(value, (counts.get(value) || 0) + 1);
    total++;
  }
  // Aggregate fine gradients before perceptual grouping. Choose the most
  // frequent source pixel in each bucket and keep the densest bucket in each Oklab cluster.
  const bins = new Map();
  for (const [rgb, count] of counts) {
    const key = rgb & 0xf8f8f8;
    let bin = bins.get(key);
    if (!bin) bins.set(key, bin = { area: 0, peak: 0 });
    bin.area += count;
    if (count > bin.peak) Object.assign(bin, { rgb, peak: count });
  }
  const byArea = (a, b) => b.area - a.area || b.peak - a.peak || a.rgb - b.rgb;
  const groups = [];
  for (const bin of [...bins.values()].sort(byArea)) {
    const lab = toLab(bin.rgb);
    let match, limit = 0.085;
    for (const group of groups) {
      const d = distance(group.lab, lab);
      if (d < limit) { limit = d; match = group; }
    }
    if (!match) groups.push({ ...bin, lab });
    else match.area += bin.area;
  }
  const eligible = groups.sort(byArea).filter((g, i) => !i || g.area >= 0.025 * total);
  const chosen = [eligible.shift()];
  // Prefer a distinct accent over a slightly darker shade of a color
  // already selected. Never move a small highlight into first place.
  while (eligible.length && chosen.length < 5) {
    let pick = 0, best = 0;
    for (const [i, group] of eligible.entries()) {
      const gap = Math.min(...chosen.map(other => distance(group.lab, other.lab)));
      const score = group.area * Math.min(gap, 0.28);
      if (score > best) { best = score; pick = i; }
    }
    chosen.push(eligible.splice(pick, 1)[0]);
  }
  return chosen.map(g => '#' + g.rgb.toString(16).padStart(6, '0').toUpperCase());
}

function readColors(file) {
  if (!samples.has(file.href)) {
    const values = saved.items?.[file.href]?.[1];
    if (!values?.length || values.length > 5 || values.some(code => !/^#[A-F0-9]{6}$/.test(code))) {
      throw new Error('Missing emoji swatches for ' + file.href + '. Run npm run build.');
    }
    samples.set(file.href, values);
  }
  return samples.get(file.href);
}

// A normal site build refreshes only changed artwork. Save in catalog order
// so parallel decoding and identical rebuilds do not churn the source table.
async function measure(catalog) {
  const images = catalog.rows.flatMap(row => row.images);
  const items = Object.fromEntries(images.map(({ href }) => [href, null]));
  let next = 0, updated = 0;
  async function worker() {
    while (next < images.length) {
      const { href, ext } = images[next++];
      const bytes = fs.readFileSync(path.join(root, decodeURIComponent(href)));
      const hash = createHash('sha256').update(bytes).digest('base64');
      const cached = saved.revision === revision && saved.items?.[href];
      if (cached && cached[0] === hash) {
        items[href] = cached;
      } else {
        const data = await pixels(bytes, ext);
        items[href] = [hash, palette(data)];
        updated++;
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  return { revision, items, updated };
}

function serialize({ revision, items }) {
  return '{"revision":' + revision + ',"items":{\n' + Object.entries(items)
    .map(([href, values]) => JSON.stringify(href) + ':' + JSON.stringify(values)).join(',\n') + '\n}}\n';
}

async function refreshColors(catalog) {
  const result = await measure(catalog);
  if (result.updated || Object.keys(saved.items || {}).length !== Object.keys(result.items).length) {
    fs.writeFileSync(fileName, serialize(result));
    saved.revision = result.revision;
    saved.items = result.items;
    samples.clear();
  }
  return result.updated;
}

module.exports = { readColors, pixels, palette, measure, serialize, refreshColors };
