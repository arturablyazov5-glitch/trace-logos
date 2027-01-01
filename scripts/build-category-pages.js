#!/usr/bin/env node
/**
 * Generates SEO category pages for the logo catalog.
 *
 * Each category gets its own page at /logos/<slug>/index.html
 * (e.g. /logos/bank/, /logos/social/) with proper title, meta, canonical.
 * The page loads the full catalog JS and auto-filters to that category.
 *
 * Slug comes from manifest.json cat.slug — explicit, unique, no derivation.
 *
 * Usage:
 *   node scripts/build-category-pages.js            # build all
 *   node scripts/build-category-pages.js --dry-run  # print paths only
 */

const fs   = require('fs');
const { rankCategoryItems } = require('./lib/category-popularity');
const path = require('path');
const { loadTemplate } = require('./lib/render');
const { writeDirectory } = require('./lib/logo-directory');
const { logoCatalogMetadata } = require('./lib/catalog-discovery');

const ROOT     = path.resolve(__dirname, '..');
const DRY_RUN = process.argv.includes('--dry-run');

// Update localized catalog counters from the same data used by the grids.
function patchDictCounts(readyTotal) {
  const count = require('./lib/counts').getEmojiCount();
  for (const lang of ['ru', 'en', 'es', 'pt-br']) {
    const file = path.join(ROOT, 'js', 'i18n-dict-' + lang + '.js');
    const src = fs.readFileSync(file, 'utf8');
    const out = src.replace(/^(\s*logos(?:Meta|Og)Desc:[^\n\d]*?)\b\d{3,}\b/gm, (_, prefix) => prefix + readyTotal)
      .replace(/^(\s*emojiCatCtaTitle:\s*['"])\d+/gm, (_, prefix) => prefix + count);
    if (out !== src) fs.writeFileSync(file, out, 'utf8');
  }
}

// logos/index.html is hand-maintained, so it can't use {{> }} — instead we keep the
// shared download dropdown between markers and re-inject it here (same pattern as the
// home-sitemap block). Single source: templates/partials/download-dropdown.html.
function patchIndex(readyTotal, cats) {
  const indexPath = path.join(ROOT, 'logos', 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const before = html;

  const { loadDict, escAttr } = require('./lib/en-transform');
  const dictionary = loadDict().ru;
  html = logoCatalogMetadata(html, 'ru', dictionary, cats);
  html = html.replace(/(<meta [^>]+content=")[^"]*("[^>]+data-i18n-content="(logos(?:Meta|Og)Desc)")/g,
    (_, prefix, tail, key) => prefix + escAttr(dictionary[key]) + tail);

  // Inject the shared detail panel; loadTemplate expands its nested {{> download-dropdown}}.
  const detail = loadTemplate(
    path.join(ROOT, 'templates', 'partials', 'detail-panel.html')).trimEnd();
  html = html.replace(
    /(<!-- DETAIL:START[\s\S]*?-->)[\s\S]*?(<!-- DETAIL:END -->)/,
    `$1\n${detail}\n    $2`
  );

  if (html !== before) {
    fs.writeFileSync(indexPath, html, 'utf8');
    console.log(`  ✓ logos/index.html — счётчик + detail-панель обновлены`);
  }
}

// An empty directory only shows the development notice. Remove just our
// own noindex marker once the first downloadable icon is in the manifest.
function syncIconAvailability() {
  const file = path.join(ROOT, 'icons/index.html');
  const source = fs.readFileSync(file, 'utf8');
  const { categories } = JSON.parse(fs.readFileSync(path.join(ROOT, 'icons/manifest.json'), 'utf8'));
  const available = categories.some(category => {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'icons', category.file), 'utf8'));
    return data.items.some(item => item.file && !item.comingSoon && item.file !== 'placeholder.svg');
  });
  const marker = '  <meta name="robots" content="noindex, follow" data-empty-icons>\n';
  const clean = source.replace(marker, '');
  const html = available ? clean : clean.replace('  <!-- Canonical -->', marker + '  <!-- Canonical -->');
  if (html !== source) fs.writeFileSync(file, html, 'utf8');
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));

  let written = 0, readyTotal = 0;
  const catCounts = [];

  for (const cat of manifest.categories) {
    const { slug, section, file } = cat;
    const data    = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', file), 'utf8'));
    const items   = rankCategoryItems(data.items);
    const readyCount = items.filter(i => !i.comingSoon && i.file && i.file !== 'placeholder.svg').length;
    readyTotal   += readyCount;
    if (readyCount > 0) catCounts.push({ slug, section, count: readyCount, items });
    if (!DRY_RUN) written += writeDirectory({ slug, items });
  }

  if (!DRY_RUN) {
    patchDictCounts(readyTotal);
    patchIndex(readyTotal, catCounts);
    syncIconAvailability();
    console.log(`\n✓ Written:   ${written}`);
  }
}

main();
