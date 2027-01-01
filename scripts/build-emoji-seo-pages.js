#!/usr/bin/env node
// Owns the four card locales and the two source-to-URL maps consumed by
// the catalog, search feeds and sitemap. All decisions use the same routes.
const fs = require('node:fs');
const path = require('node:path');
const { LANGS } = require('./lib/en-transform');
const { emojiCatalog, displayName } = require('./lib/emoji-catalog');
const { emojiPage } = require('./lib/emoji-page');
const { collectionIndex, localized } = require('./lib/emoji-collections');
const { validateEditorial } = require('./lib/emoji-insights');
const { refreshColors } = require('./lib/emoji-palette');
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const catalog = emojiCatalog();
  const index = collectionIndex(catalog);
  validateEditorial(catalog);
  if (!dryRun) console.log('Emoji artwork palettes refreshed: ' + await refreshColors(catalog));
  let written = 0;
  for (const row of catalog.rows) {
    for (const lang of LANGS) {
      displayName(row.item, lang);
      if (dryRun) continue;
      const file = path.join(ROOT, localized(lang, row.url).slice(1), 'index.html');
      const html = emojiPage(row, lang, catalog, index);
      if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === html) continue;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html, 'utf8');
      written++;
    }
  }
  if (!dryRun) {
    const urls = catalog.rows.map(row => row.url);
    const map = Object.fromEntries(catalog.rows.map(row => [row.item.file, row.url]));
    fs.writeFileSync(path.join(ROOT, 'emoji/_urls.json'), JSON.stringify(urls), 'utf8');
    fs.writeFileSync(path.join(ROOT, 'emoji/_url-map.json'), JSON.stringify(map), 'utf8');
  }
  console.log(`Emoji cards: ${catalog.rows.length * LANGS.length} total, ${written} written`);
}

if (require.main === module) main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
