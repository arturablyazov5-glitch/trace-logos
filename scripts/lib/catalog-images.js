'use strict';

const { encodeUrlPath } = require('./url-path');
const { emojiVariants } = require('./emoji-variants');
const { assetExt } = require('./item-date');
const { loadLabelsMap } = require('./labels');
const { escHtml, escAttr } = require('./en-transform');

const path = require('node:path');
const fs = require('node:fs');
const ROOT = path.resolve(__dirname, '../..');
const ORIGIN = 'https://trace-logos.ru';

function searchImageRel(item) {
  if (assetExt(item.file) !== 'svg') return null;
  const rel = `assets/logos/search/${item.file.replace(/\.svg$/i, '.png')}`;
  return fs.existsSync(path.join(ROOT, rel)) ? rel : null;
}

function image(file, url, label) {
  const ext = assetExt(file);
  if (!['svg', 'png'].includes(ext)) throw new Error('Unsupported catalog image: ' + file);
  return { file, label, ext, href: encodeUrlPath(url), mime: ext === 'svg' ? 'image/svg+xml' : 'image/png' };
}

function emojiImages(item) {
  return emojiVariants(item).map(({ file, label, ext }) =>
    image(file, '/assets/emoji/' + ext + 's/' + file, label));
}

// Keep search renders, originals, alternate lockups and macOS styles distinct.
// A variant may already have an absolute site path (for example a flag).
function logoImages(item, searchRel) {
  const files = new Map();
  function add(file, key, variant) {
    if (!file) return;
    const url = file.startsWith('/') ? file : '/assets/logos/' + assetExt(file) + 's/' + file;
    if (!files.has(url)) files.set(url, { ...image(file, url, key), variant });
  }
  if (searchRel) add('/' + searchRel, 'render');
  add(item.file, 'primary');
  for (const v of item.variants || []) add(v.file, 'variant', v);
  for (const v of [item, ...(item.variants || [])]) {
    for (const [style, file] of Object.entries(v.macos_styles || {})) add(file, style, v);
  }
  return [...files.values()];
}

const words = {
  ru: ['Скачать отдельные файлы', 'Превью', 'Основной', 'Вариант', 'Тёмный', 'Светлый', 'Полный логотип'],
  en: ['Download individual files', 'Preview', 'Original', 'Variant', 'Dark', 'Light', 'Full logo'],
  es: ['Descargar archivos por separado', 'Vista previa', 'Original', 'Variante', 'Oscuro', 'Claro', 'Logotipo completo'],
  'pt-br': ['Baixar arquivos separados', 'Prévia', 'Original', 'Versão', 'Escuro', 'Claro', 'Logotipo completo'],
};

function logoCaption(entry, index, lang, translations = {}) {
  const { label, ext, variant: v } = entry;
  const [, render, primary, variant, dark, light, full] = words[lang];
  let title = { render, primary, dark, light }[label];
  if (!title) {
    const labels = v?.labelKey ? loadLabelsMap(ROOT)[v.labelKey] : v;
    const name = lang === 'ru' ? labels?.label : (labels?.label_en || labels?.label);
    const localized = lang === 'ru' || lang === 'en' ? name : translations[name];
    const type = v?.type === 'full' || v?.type === 'full_en' ? full + (v.type === 'full_en' ? ' EN' : '') : variant;
    title = localized && (lang === 'ru' || !/[а-яё]/i.test(localized)) ? localized : type;
  }
  return title + ' · ' + ext.toUpperCase() + (entry.variant ? ' · ' + index : '');
}

function logoFileLinks(files, lang, translations) {
  const links = files.map((row, i) =>
    `<a download href="${escAttr(row.href)}">${escHtml(logoCaption(row, i, lang, translations))}</a>`);
  return `<details class="logo-files"><summary>${words[lang][0]}</summary><div>${links.join('')}</div></details>`;
}

function imageData(entry, name, description, id) {
  return {
    '@type': 'ImageObject', '@id': id, name, description,
    contentUrl: ORIGIN + entry.href, encodingFormat: entry.mime,
  };
}

function logoSchema(files, heading, lang, page, translations) {
  return files.map((row, index) => {
    const caption = logoCaption(row, index, lang, translations);
    return imageData(row, index ? heading + ' — ' + caption : heading,
      heading + ' — ' + caption, page + (index ? '#logo-' + index : '#logo'));
  });
}

function sitemapImages(files) {
  return files.map(({ href }) =>
    '    <image:image><image:loc>' + ORIGIN + href.replaceAll('&', '&amp;') + '</image:loc></image:image>');
}

module.exports = { searchImageRel, emojiImages, logoImages, logoSchema, imageData, logoFileLinks, sitemapImages };
