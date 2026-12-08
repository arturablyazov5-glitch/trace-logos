#!/usr/bin/env node
// Build Spanish and Brazilian Portuguese mirrors for the site, catalog, and tools.
const fs = require('fs');
const path = require('path');
const { bakeI18n, BASE_ORIGIN, loadDict } = require('./lib/en-transform');
const { translateSpanishHome } = require('./lib/home-es');
const { translatePortugueseHome } = require('./lib/home-pt-br');
const { PT_LOGOS } = require('./lib/pt-pages');
const { ES_LOGOS } = require('./lib/es-pages');
const { localizedLogoItems } = require('./lib/localized-logo-pages');
const { localizeLogoPage } = require('./lib/logo-localization');
const { buildStaticGrid } = require('./lib/static-grid');
const manifest = require('../logos/manifest.json');
const emojiManifest = require('../emoji/manifest.json');
const { emojiCategoryPaths, localizedEmojiCategories } = require('./build-emoji-category-pages');
const { localizeSectionPage, localizedSectionAssets } = require('./lib/localized-collections-tools');
const {
  catalogPaths, sections, localizedRuntime, withLocalizedAlternates, localizeSiteLinks,
  sitePageFile: locationOf,
} = require('./lib/localized-site');

const ROOT = path.join(__dirname, '..');
const DRY_RUN = process.argv.includes('--dry-run');
const logoItems = localizedLogoItems(ROOT);
const routes = new Set([...catalogPaths, ...emojiCategoryPaths, ...logoItems.keys(), ...sections]);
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

function addFallbackStyles(html) {
  return html.replace('</head>', '  <link rel="stylesheet" href="/css/localized-links.css">\n</head>');
}

function localizedMirror(html, dictionary, url, locale) {
  const translated = html
    .replace('<html lang="en"', `<html lang="${locale.htmlLang}"`)
    .replace("<script>window.__LANG__='en';</script>", localizedRuntime(locale.code))
    .replace(/i18n-dict-(?:ru|en)\.min\.js/g, `i18n-dict-${locale.code}.min.js`)
    .replace(/content="(?:ru_RU|en_US)"/g, `content="${locale.ogLocale}"`)
    .replace(/((?:rel="canonical" href|property="og:url" content)="https:\/\/trace-logos\.ru)\/en\//g, `$1/${locale.code}/`)
    .replace(/\balt="Logo /g, 'alt="Logotipo de ')
    .replace('aria-label="Закрыть меню"', `aria-label="${locale.closeMenu}"`);
  return addFallbackStyles(localizeSiteLinks(bakeI18n(withLocalizedAlternates(translated, url), dictionary), locale.code));
}

function localizedHome(home, dictionary, locale) {
  const base = `${BASE_ORIGIN}/${locale.code}`;
  return locale.translateHome(home, dictionary)
    .replace(`"@id": "${BASE_ORIGIN}/#website"`, `"@id": "${base}/#website"`)
    .replace(`"url": "${BASE_ORIGIN}/",\n        "inLanguage": "${locale.htmlLang}"`,
      `"url": "${base}/",\n        "inLanguage": "${locale.htmlLang}"`)
    .replace(`"urlTemplate": "${BASE_ORIGIN}/logos/`, `"urlTemplate": "${base}/logos/`)
    .replace(`"url": "${BASE_ORIGIN}/logos/"`, `"url": "${base}/logos/"`);
}

function translateEmojiCatalog(html, dictionary, locale) {
  const names = require(`../emoji/names-${locale.code}.json`);
  const urlMap = require('../emoji/_url-map.json');
  const sections = emojiManifest.categories.map(({ file }) => {
    const category = path.basename(file, '.json');
    const { items } = require(`../emoji/${file}`);
    const url = urlMap[items[0].file];
    const slug = url.split('/')[2];
    return {
      label: dictionary[`sitemapEmoji_${slug}`],
      titleAttrs: `data-emoji-category="${category}"`,
      titleHref: `/en/emoji/${slug}/`,
      items: items.map(item => ({ ...item, name_en: names[item.file] || item.name_en || item.name })),
    };
  });
  const grid = buildStaticGrid(sections, {
    assetBase: '/', assetSection: 'emoji', lang: 'en',
    hrefFor: item => urlMap[item.file] && '/en' + urlMap[item.file],
  });
  const markers = /(<!-- EMOJI_GRID:START -->)[\s\S]*?(<!-- EMOJI_GRID:END -->)/;
  if (!markers.test(html) || !grid) throw new Error('Missing emoji catalog grid');
  return html.replace(markers, (_, start, end) => `${start}\n${grid}\n        ${end}`);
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
      localizedMirror(localizedHome(home, dictionary, locale), dictionary, '/', locale));
    for (const url of catalogPaths.slice(1)) {
      let catalog = fs.readFileSync(locationOf(url, 'en'), 'utf8');
      if (url === '/emoji/') catalog = translateEmojiCatalog(catalog, dictionary, locale);
      writePage(locationOf(url, locale.code), localizedMirror(catalog, dictionary, url, locale));
    }

    for (const [url, html] of localizedEmojiCategories(dictionary, locale.code)) {
      writePage(locationOf(url, locale.code), localizedMirror(html, dictionary, url, locale));
    }

    for (const [url, entry] of logoItems) {
      const english = fs.readFileSync(locationOf(url, 'en'), 'utf8');
      const translated = localizeLogoPage(english, entry, url, locale, dictionary, categoryLabels);
      writePage(locationOf(url, locale.code), localizedMirror(translated, dictionary, url, locale));
    }
    for (const url of sections) {
      const english = fs.readFileSync(locationOf(url, 'en'), 'utf8');
      const translated = localizeSectionPage(english, url, locale.code);
      writePage(locationOf(url, locale.code), localizedMirror(translated, dictionary, url, locale));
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
