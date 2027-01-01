// Образцы цветов из файла SVG. Официальную палитру задаёт правообладатель.
//
// Источник истины — сам SVG-файл (тот же принцип, что и в рантайме: цвета
// всегда выводятся из разметки, а не из отдельного поля в JSON, которое можно
// забыть обновить). Общий модуль для двух потребителей:
//   • build-seo-pages.js — блок «Цвета в SVG» на странице логотипа
//   • build-blog.js      — виджет `:::widget logo-colors` в статьях
// Держать копию логики в каждом из них означало бы, что палитра в статье
// однажды разойдётся с палитрой на странице того же логотипа.

const fs   = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

function assetExt(file) { return String(file || '').split('.').pop().toLowerCase(); }

/**
 * @param {object} item — элемент каталога (logos/categories/*.json)
 * @returns {string[]} до 6 hex-цветов, самые частые в файле первыми
 */
function firstVector(item) {
  return [item, ...(item.variants || [])].find(v => !v.comingSoon && assetExt(v.file) === 'svg')?.file;
}

const cache = new Map();
function colorsInFile(svgFile) {
  if (!svgFile) return [];
  if (cache.has(svgFile)) return cache.get(svgFile);

  let svg;
  try { svg = fs.readFileSync(path.join(ROOT, 'assets', 'logos', 'svgs', svgFile), 'utf8'); }
  catch { return []; }

  const counts = new Map();
  const add = h => { h = h.toLowerCase(); counts.set(h, (counts.get(h) || 0) + 1); };

  // Match paint declarations in presentation attributes and CSS. An ID in
  // url(#abc), a style selector or a fragment reference isn't a color.
  svg = svg.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '');
  const paint = /(?:^|[\s;{])(?:fill|stroke|color|stop-color|flood-color|lighting-color|solid-color)\s*(?:=\s*['"]|:)\s*(?:#[0-9a-f]{3,8}(?![\da-f])|rgba?\([^)]*\))/gi;
  for (const [decl] of svg.matchAll(paint)) {
    const hex = decl.match(/#([\da-f]+)$/i)?.[1];
    if (hex) {
      if (![3, 4, 6, 8].includes(hex.length)) continue;
      const full = hex.length <= 4 ? [...hex].map(c => c + c).join('') : hex;
      if (full.length === 8 && full.endsWith('00')) continue;
      add('#' + full.slice(0, 6));
      continue;
    }
    const rgb = decl.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
    if (!rgb || (rgb[4] && parseFloat(rgb[4]) === 0)) continue;
    add('#' + rgb.slice(1, 4).map(n => Math.min(255, +n).toString(16).padStart(2, '0')).join(''));
  }

  // Most frequent first; drop pure white (usually background / negative space).
  const colors = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(e => e[0])
    .filter(c => c !== '#ffffff')
    .slice(0, 6);
  cache.set(svgFile, colors);
  return colors;
}

function extractBrandColors(item) {
  return colorsInFile(firstVector(item));
}

// Keep the source filename alongside each sample. Compare two real variants
// of one logo only when the samples differ, never infer company ownership.
function colorSamples(item) {
  const file = firstVector(item);
  const colors = colorsInFile(file);
  if (!colors.length) return [];
  const samples = [{ file, colors }];
  for (const variant of item.variants || []) {
    if (variant.comingSoon || !variant.file || variant.file === file || assetExt(variant.file) !== 'svg') continue;
    const other = colorsInFile(variant.file);
    if (!other.length || (colors.length === other.length && colors.every(c => other.includes(c)))) continue;
    samples.push({ file: variant.file, colors: other });
    break;
  }
  return samples;
}

/**
 * @param {string} hex — "#rrggbb"
 * @returns {string} "R, G, B" — same components CSS rgb() and print/CMYK
 * conversion tools expect as input, without the model deciding what a
 * "printable" color format looks like.
 */
function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

module.exports = { extractBrandColors, hexToRgb, colorSamples, firstVector };
