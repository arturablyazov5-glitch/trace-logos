#!/usr/bin/env node
// Keep the published /emoji/<slug>.json endpoints. Each locale has its own
// category files so a client can fetch a single language and topic area.
const fs = require('node:fs');
const path = require('node:path');
const { LANGS } = require('./lib/en-transform');
const { emojiCatalog } = require('./lib/emoji-catalog');
const { collectionIndex, localized } = require('./lib/emoji-collections');
const { categoryFeed, glossaryFeed, paletteFeed, feedIndex, writeFeed } = require('./lib/emoji-feeds');
const { glossary } = require('./lib/emoji-sequences');
const { colorFeed } = require('./lib/emoji-references');
const ROOT = path.resolve(__dirname, '..');

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const catalog = emojiCatalog();
  const index = collectionIndex(catalog);
  const summary = feedIndex(index);
  let changed = 0;
  for (const { slug } of summary.categories) {
    for (const lang of LANGS) {
      const feed = categoryFeed(index, slug, lang);
      if (dryRun) continue;
      const file = path.join(ROOT, localized(lang, '/emoji/' + slug + '.json'));
      const json = JSON.stringify(feed) + '\n';
      if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === json) continue;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, json, 'utf8');
      changed++;
    }
  }
  if (!dryRun) {
    for (const lang of LANGS) {
      for (const [url, feed] of [[glossary, glossaryFeed(index, lang)], [colorFeed, paletteFeed(catalog, lang)]]) {
        const file = path.join(ROOT, localized(lang, url));
        const json = JSON.stringify(feed) + '\n';
        if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === json) continue;
        fs.writeFileSync(file, json, 'utf8');
        changed++;
      }
    }
    writeFeed(path.join(ROOT, 'emoji-index.json'), summary, changed > 0);
  }
  console.log((dryRun ? '(dry-run) ' : '✓ ') + 'emoji-index.json · ' +
    summary.categories.length + ' categories × ' + LANGS.length + ' locales · ' + summary.total + ' emoji');
}

if (require.main === module) main();
