'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const files = new Map();
const weights = new Map();
const notices = new Map();

// Read each original only once across translations. A vector's viewBox is
// not an intrinsic pixel size. PNG dimensions come from its IHDR chunk.
function artwork(file) {
  if (files.has(file.href)) return files.get(file.href);
  const local = path.join(root, decodeURIComponent(file.href));
  const result = {};
  if (file.ext === 'png') {
    const fd = fs.openSync(local, 'r');
    try {
      const header = Buffer.alloc(24);
      const n = fs.readSync(fd, header, 0, header.length, 0);
      if (n !== header.length || header.toString('hex', 0, 16) !== '89504e470d0a1a0a0000000d49484452') {
        throw new Error('Invalid PNG header: ' + file.href);
      }
      result.width = header.readUInt32BE(16);
      result.height = header.readUInt32BE(20);
      result.size = fs.fstatSync(fd).size;
      if (!result.width || !result.height) throw new Error('Empty image: ' + file.href);
    } finally { fs.closeSync(fd); }
  } else {
    result.size = fs.statSync(local).size;
  }
  if (!result.size) throw new Error('Empty artwork: ' + file.href);
  files.set(file.href, result);
  return result;
}

// The catalog ZIP contains the original artwork and one copy of each
// applicable notice. No raster conversion or network requests on opening.
function archiveInfo(images) {
  const paths = new Set(images.map(file => file.source?.license).filter(Boolean));
  let bytes = images.reduce((sum, file) => sum + artwork(file).size, 0);
  for (const url of paths) {
    if (!notices.has(url)) notices.set(url, fs.statSync(path.join(root, url)).size);
    bytes += notices.get(url);
  }
  return { bytes, licenses: [...paths].join(' ') };
}

function assetDetails(file, lang) {
  const { width, height, size } = artwork(file);
  const bytes = size < 1024;
  if (!weights.has(lang)) weights.set(lang, new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }));
  const n = weights.get(lang);
  const units = lang === 'ru' ? ['Б', 'КБ'] : ['B', 'KB'];
  const weight = n.format(bytes ? size : size / 1024) + ' ' + units[bytes ? 0 : 1];
  return width ? width + '×' + height + ' · ' + weight : weight;
}

function imageMeta(file) {
  const { width, height } = artwork(file);
  const fields = width ? { type: file.mime, width, height } : { type: file.mime };
  return Object.entries(fields).map(([field, value]) =>
    '<meta property="og:image:' + field + '" content="' + value + '">').join('\n  ');
}

function imageProperties(file) {
  const { width, height, size } = artwork(file);
  const pixels = value => ({ '@type': 'QuantitativeValue', value, unitText: 'px' });
  return {
    creditText: file.source?.credit || file.label,
    ...(file.source && { license: file.source.licenseURL, isBasedOn: file.source.url }),
    contentSize: size + ' bytes',
    ...(width && { width: pixels(width), height: pixels(height) }),
  };
}

function artCredits(images) {
  const credits = new Set(images.map(file => file.source).filter(Boolean));
  if (!credits.size) return '';
  const links = [...credits].map(source =>
    `<a href="${source.url}">${source.credit}</a> · <a href="${source.license}">${source.licenseName}</a>`);
  return `<p class="emoji-source">${links.join(' · ')}</p>`;
}

module.exports = { artwork, archiveInfo, assetDetails, imageMeta, imageProperties, artCredits };
