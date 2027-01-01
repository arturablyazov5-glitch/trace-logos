'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { loadTemplate } = require('./render');
const { loadDict, enChrome, bakeI18n, BASE_ORIGIN, LANGS, escHtml, escAttr } = require('./en-transform');
const { localizedMirror, localizedHreflang } = require('./localized-site');
const { logoPath } = require('./localized-logo-pages');
const { firstVector } = require('./brand-colors');
const { buildStaticGrid } = require('./static-grid');
const seo = require('../../logos/category-seo.json');
const ecosystems = require('../../logos/ecosystems.json');
const root = path.resolve(__dirname, '../..');
const template = loadTemplate(path.join(root, 'templates/category-page.html'));
const dictionaries = loadDict();
const nameFor = (item, lang) => lang === 'ru' ? item.name : item.name_en || item.name;
const capitalize = text => text[0].toUpperCase() + text.slice(1);

function directoryCopy(slug, eco, items, lang) {
  const count = items.length;
  const vectors = items.filter(firstVector).length;
  const examples = items.slice(0, 3).map(item => nameFor(item, lang));
  const list = new Intl.ListFormat(lang);
  while (examples.length > 1 && list.format(examples).length > 58) examples.pop();
  const names = list.format(examples);
  const flags = slug === 'flag';
  const info = seo[slug] || {};
  const label = eco ? ecosystems[eco][lang] || ecosystems[eco].en : dictionaries[lang]['sitemapCat_' + slug];
  if (!label) throw new Error('Missing directory name ' + lang + ' ' + (slug || eco));
  const terms = {
    ru: eco ? 'Логотипы экосистемы ' + label : 'Логотипы ' + info.gen,
    en: eco ? label + ' ecosystem logos' : capitalize(info.gen_en || label) + ' logos',
    es: eco ? 'Logos del ecosistema ' + label : flags ? 'Banderas de países' : 'Logos de ' + info.gen_es,
    'pt-br': eco ? 'Logos do ecossistema ' + label : flags ? 'Bandeiras de países' : 'Logos de ' + info.gen_pt,
  }[lang];
  const formats = list.format(vectors ? ['SVG', 'PNG'] : ['PNG']);
  const action = { ru: 'скачать', en: 'download', es: 'descargar', 'pt-br': 'baixar' }[lang];
  const catalogLabel = { ru: 'каталог', en: 'catalog', es: 'catálogo', 'pt-br': 'catálogo' }[lang];
  const title = (lang === 'ru' && info.title) || (lang === 'en' && info.title_en) ||
    (eco ? terms + ' — ' + action + ' ' + formats :
      lang === 'en' ? terms + ' — ' + formats + ' catalog' : terms + ' — ' + catalogLabel + ' ' + formats);
  const all = vectors === count;
  const more = count > examples.length;
  const description = {
    ru: [
      (flags ? 'Флаги стран' : terms) + (more ? ', в том числе ' : ' — ') + names + '.',
      all ? 'Скачайте файлы в SVG и PNG или скопируйте изображение в Figma.' :
        'Скачайте PNG или скопируйте изображение в Figma.' + (vectors ? ' Для ' + vectors + ' из ' + count + ' есть версия в SVG.' : ''),
    ],
    en: [
      (flags ? 'Country flags' : terms) + (more ? ', including ' : ' — ') + names + '.',
      all ? 'Get SVG and PNG files or copy an image into Figma.' :
        'Download PNG files or copy an image into Figma.' + (vectors ? ' SVG is available for ' + vectors + ' of ' + count + ' designs.' : ''),
    ],
    es: [
      terms + (more ? ', como ' : ' — ') + names + '.',
      all ? 'Descarga los archivos en SVG y PNG o copia la imagen en Figma.' :
        'Descarga archivos PNG o copia la imagen en Figma.' + (vectors ? ' Hay una versión SVG para ' + vectors + ' de los ' + count + ' diseños.' : ''),
    ],
    'pt-br': [
      terms + (more ? ', incluindo ' : ' — ') + names + '.',
      all ? 'Baixe os arquivos em SVG e PNG ou copie a imagem para o Figma.' :
        'Baixe em PNG ou copie a imagem para o Figma.' + (vectors ? ' Há uma versão em SVG para ' + vectors + ' dos ' + count + ' itens.' : ''),
    ],
  }[lang].join(' ');
  const heading = flags ? { ru: info.h1, en: info.h1_en, es: terms, 'pt-br': terms }[lang] :
    eco ? terms : label;
  if (!title || !heading || /undefined/.test(title + description)) throw new Error('Missing SEO copy for ' + (slug || eco));
  return { title, description, heading };
}

// Rendering the same rows into HTML, metadata and JSON-LD keeps the locale,
// artwork, count and order in sync without parsing an English page.
function directoryPage({ slug = '', eco = '', items }, lang) {
  const url = eco ? '/logos/ecosystem/' + eco + '/' : '/logos/' + slug + '/';
  const dictionary = dictionaries[lang];
  const rows = items.filter(item => !item.comingSoon && item.file && item.file !== 'placeholder.svg');
  if (!rows.length) throw new Error('Empty logo directory ' + url);
  const links = new Map(rows.map(item => [item, logoPath(item)]));
  if ([...links.values()].includes(null) || new Set(links.values()).size !== rows.length) {
    throw new Error('Bad catalog URLs in ' + url);
  }
  const { title, description, heading } = directoryCopy(slug, eco, rows, lang);
  const base = BASE_ORIGIN + (lang === 'ru' ? '' : '/' + lang);
  const page = base + url;
  const list = rows.map((item, i) => ({
    '@type': 'ListItem', position: i + 1, name: nameFor(item, lang), url: base + links.get(item),
  }));
  const crumbs = [["Trace Logo's", '/'], [dictionary.breadcrumbLogos, '/logos/'], [heading, url]];
  const graph = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, link], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: base + link,
      })) },
      { '@type': 'CollectionPage', '@id': page, name: title, description, url: page,
        inLanguage: Intl.getCanonicalLocales(lang)[0], isPartOf: { '@id': base + '/#website' },
        mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list } },
    ],
  };
  const chrome = lang === 'ru' ? '' : '/en';
  const vars = {
    REL: '/', HOME_REL: chrome + '/', DATA_BASE: '/', MANIFEST_BASE: '/logos/',
    TITLE: escHtml(title + " · Trace Logo's"), META_DESC: escAttr(description),
    CANONICAL_URL: BASE_ORIGIN + chrome + url, HREFLANG_TAGS: localizedHreflang(url),
    OG_TITLE: escAttr(title), OG_DESC: escAttr(description), OG_IMAGE: BASE_ORIGIN + '/assets/og/home.png',
    INTRO_SECTION: '', CAT_SLUG: slug, ECO_SLUG: eco,
    JSON_LD: JSON.stringify(graph).replaceAll('<', '\\u003c'),
    STATIC_GRID: buildStaticGrid(
      [{ label: heading, heading: 'h1', items: rows }],
      { assetBase: '/', hrefFor: item => links.get(item), lang: lang === 'ru' ? 'ru' : 'en' }
    ),
  };
  let html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in vars)) throw new Error('Unknown directory field ' + key);
    return vars[key];
  });
  if (lang !== 'ru') html = enChrome(html, url.slice(1) + 'index.html');
  html = lang === 'ru' || lang === 'en' ? bakeI18n(html, dictionary) : localizedMirror(html, dictionary, url, lang);
  return [url, html];
}

function writeDirectory(data) {
  let written = 0;
  for (const lang of LANGS) {
    const [url, html] = directoryPage(data, lang);
    const file = path.join(root, lang === 'ru' ? '' : lang, url.slice(1), 'index.html');
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === html) continue;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html, 'utf8');
    written++;
  }
  return written;
}

module.exports = { directoryPage, writeDirectory };
