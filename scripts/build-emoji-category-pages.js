#!/usr/bin/env node
/**
 * The RU and EN grids, category pages and thematic collections use the same
 * catalog as the detail pages. Verify their URLs against emoji/_url-map.json
 * before writing. The ES and PT-BR mirrors reuse the exported renderers.
 *
 * This stage runs as part of the site pipeline.
 */

const fs   = require('fs');
const path = require('path');
const { categoryPage, catalogGrid: renderGrid } = require('./lib/emoji-category-page');
const { loadDict, transformToEn } = require('./lib/en-transform');
const { localizedHreflang } = require('./lib/localized-site');

const ROOT     = path.resolve(__dirname, '..');
const DRY_RUN  = process.argv.includes('--dry-run');
const dictionaries = loadDict();

const { emojiCatalog, emojiCategoryPaths } = require('./lib/emoji-catalog');
const { collectionIndex } = require('./lib/emoji-collections');
const { collectionPage } = require('./lib/emoji-collection-page');
const { decoderPage } = require('./lib/emoji-decoder-page');
const { referencePage } = require('./lib/emoji-reference-page');
const { colorPage } = require('./lib/emoji-color-page');
const { referencePaths } = require('./lib/emoji-references');
let index;
function collections() {
  return index ??= collectionIndex(emojiCatalog());
}

function catalogGrid(html, lang) {
  return renderGrid(html, lang, dictionaries[lang], collections().catalog);
}

function* collectionPages(dictionary, lang) {
  const catalog = collections();
  for (const group of [null, ...catalog.groups.values()]) {
    yield collectionPage(group, catalog, lang, dictionary, localizedHreflang);
  }
  yield decoderPage(catalog, lang, dictionary, localizedHreflang);
  yield colorPage(catalog.catalog, lang, dictionary, localizedHreflang);
  for (const url of referencePaths) {
    yield referencePage(catalog.catalog, lang, dictionary, localizedHreflang, url);
  }
}

function buildCatalogs() {
  const sourcePath = 'emoji/index.html';
  const source = fs.readFileSync(path.join(ROOT, sourcePath), 'utf8');
  for (const lang of ['ru', 'en']) {
    const isEn = lang === 'en';
    const html = catalogGrid(source, lang);
    const relative = isEn ? `en/${sourcePath}` : sourcePath;
    fs.writeFileSync(path.join(ROOT, relative), isEn ? transformToEn(html, sourcePath, dictionaries.en) : html, 'utf8');
    console.log(`✓ ${relative} — static emoji grid`);
  }
}

function* localizedEmojiCategories(dictionary, lang) {
  const index = collections();
  for (const slug of index.catalog.categories.keys()) {
    yield categoryPage(slug, index, lang, dictionary);
  }
}

function main() {
  const urlMap = require('../emoji/_url-map.json');
  const { catalog } = collections();
  for (const row of catalog.rows) {
    if (urlMap[row.item.file] !== row.url) throw new Error('Emoji URL mismatch: ' + row.item.file);
  }
  if (DRY_RUN) return;
  buildCatalogs();
  let written = 0;
  for (const lang of ['ru', 'en']) {
    const dict = dictionaries[lang];
    for (const pages of [localizedEmojiCategories(dict, lang), collectionPages(dict, lang)]) {
      for (const [url, html] of pages) {
        const file = path.join(ROOT, lang === 'ru' ? '' : lang, url.slice(1), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html, 'utf8');
        written++;
      }
    }
  }
  console.log('✓ Emoji categories and collections: ' + written + ' (RU + EN)');
}

module.exports = { catalogGrid, collectionPages, emojiCategoryPaths, localizedEmojiCategories };

if (require.main === module) main();
