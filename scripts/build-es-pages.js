#!/usr/bin/env node
// Build Spanish and Brazilian Portuguese mirrors for the site, catalog, and tools.
const fs = require('fs');
const path = require('path');
const { homeMetadata, logoCatalogMetadata } = require('./lib/catalog-discovery');
const { loadDict, transformToEn } = require('./lib/en-transform');
const { translateSpanishHome } = require('./lib/home-es');
const { translatePortugueseHome } = require('./lib/home-pt-br');
const { PT_LOGOS } = require('./lib/pt-pages');
const { ES_LOGOS } = require('./lib/es-pages');
const { localizedLogoItems } = require('./lib/localized-logo-pages');
const { localizeLogoPage } = require('./lib/logo-localization');
const manifest = require('../logos/manifest.json');
const { collectionPaths } = require('./lib/emoji-collections');
const { emojiCategoryPaths, localizedEmojiCategories, collectionPages, catalogGrid } = require('./build-emoji-category-pages');
const { utilityPaths, localizeSectionPage, localizedSectionAssets } = require('./lib/localized-collections-tools');
const {
  catalogPaths, sections, localizedMirror, withLocalizedAlternates,
  sitePageFile: locationOf,
} = require('./lib/localized-site');

const ROOT = path.join(__dirname, '..');
const DRY_RUN = process.argv.includes('--dry-run');
const logoItems = localizedLogoItems(ROOT);
const routes = new Set([...catalogPaths, ...emojiCategoryPaths, ...collectionPaths, ...logoItems.keys(), ...sections]);
const LOCALES = {
  es: {
    code: 'es', htmlLang: 'es', ogLocale: 'es_ES', about: ES_LOGOS,
    logo: 'Logotipo de', download: 'Descargar gratis', closeMenu: 'Cerrar el menú',
    translateHome: translateSpanishHome,
  },
  'pt-br': {
    code: 'pt-br', htmlLang: 'pt-BR', ogLocale: 'pt_BR', about: PT_LOGOS,
    logo: 'Logotipo de', download: 'Baixar grátis', closeMenu: 'Fechar menu',
    translateHome: translatePortugueseHome,
  },
};

function writePage(file, html) {
  if (DRY_RUN) return;
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === html) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
}

function localizedHome(home, dictionary, locale) {
  return homeMetadata(locale.translateHome(home, dictionary), locale.code, dictionary);
}

function main() {
  const dictionaries = loadDict();
  for (const locale of Object.values(LOCALES)) {
    const dictionary = dictionaries[locale.code];
    if (DRY_RUN) {
      console.log(`[dry-run] ${locale.code}: ${routes.size} pages`);
      continue;
    }
    const categoryLabels = new Map(manifest.categories.map(cat =>
      [cat.section_en || cat.section, dictionary[`sitemapCat_${cat.slug}`]]));
    const home = fs.readFileSync(locationOf('/', 'en'), 'utf8');
    writePage(locationOf('/', locale.code),
      localizedMirror(localizedHome(home, dictionary, locale), dictionary, '/', locale.code, locale.closeMenu));
    for (const url of catalogPaths.slice(1)) {
      let catalog = fs.readFileSync(locationOf(url, 'en'), 'utf8');
      if (url === '/emoji/') catalog = catalogGrid(catalog, locale.code);
      if (url === '/logos/') catalog = logoCatalogMetadata(catalog, locale.code, dictionary);
      writePage(locationOf(url, locale.code), localizedMirror(catalog, dictionary, url, locale.code, locale.closeMenu));
    }

    for (const [url, html] of localizedEmojiCategories(dictionary, locale.code)) {
      writePage(locationOf(url, locale.code), localizedMirror(html, dictionary, url, locale.code, locale.closeMenu));
    }

    for (const [url, html] of collectionPages(dictionary, locale.code)) {
      writePage(locationOf(url, locale.code), localizedMirror(html, dictionary, url, locale.code, locale.closeMenu));
    }
    for (const [url, entry] of logoItems) {
      const english = fs.readFileSync(locationOf(url, 'en'), 'utf8');
      const translated = localizeLogoPage(english, entry, url, locale, dictionary, categoryLabels);
      writePage(locationOf(url, locale.code), localizedMirror(translated, dictionary, url, locale.code, locale.closeMenu));
    }
    for (const url of sections) {
      // Utility dictionaries use the original Russian body with English navigation.
      const rel = url.slice(1) + 'index.html';
      const source = utilityPaths.has(url)
        ? transformToEn(fs.readFileSync(path.join(ROOT, rel), 'utf8'), rel, dictionaries.en)
        : fs.readFileSync(locationOf(url, 'en'), 'utf8');
      const translated = localizeSectionPage(source, url, locale.code);
      writePage(locationOf(url, locale.code), localizedMirror(translated, dictionary, url, locale.code, locale.closeMenu));
    }
    for (const { pathname, code } of localizedSectionAssets(locale.code)) {
      writePage(path.join(ROOT, locale.code, pathname.slice(1)), code);
    }
    console.log(`✓ ${locale.htmlLang}: ${routes.size} pages`);
  }

  if (DRY_RUN) return;
  for (const url of routes) {
    for (const lang of ['', 'en']) {
      const file = locationOf(url, lang);
      writePage(file, withLocalizedAlternates(fs.readFileSync(file, 'utf8'), url));
    }
  }
}

main();
