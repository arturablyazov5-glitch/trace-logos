'use strict';
const { BASE_ORIGIN: site, escHtml } = require('./en-transform');
const { buildStaticGrid } = require('./static-grid');
const { rankCategoryItems } = require('./category-popularity');
const { logoPath } = require('./localized-logo-pages');
const manifest = require('../../logos/manifest.json');

function searchAction(url) {
  return {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: url + '?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  };
}

const home = lang => site + (lang === 'ru' ? '/' : '/' + lang + '/');
const encode = data => JSON.stringify(data).replaceAll('<', '\\u003c');

// Language mirrors can be generated from either RU or EN. Localize the
// existing WebSite and navigation nodes, keeping the person and organization
// IDs, profile URL and publisher details identical in every language.
function homeMetadata(html, lang, dictionary) {
  const base = home(lang);
  let updated = 0;
  const result = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,
    (block, start, json, end) => {
      const graph = JSON.parse(json);
      const website = graph['@graph']?.find(n => n['@type'] === 'WebSite');
      if (!website) return block;
      updated++;
      website['@id'] = base + '#website';
      website.url = base;
      website.inLanguage = Intl.getCanonicalLocales(lang)[0];
      website.potentialAction = searchAction(base + 'logos/');
      for (const node of graph['@graph']) {
        if (node['@type'] !== 'SiteNavigationElement' || !node.url?.startsWith(site + '/')) continue;
        const route = node.url.slice(site.length).replace(/^\/(?:en|es|pt-br)\//, '/');
        node.url = base + route.slice(1);
        if (route === '/emoji/') node.description = dictionary.emojiMetaDesc;
        if (route === '/logos/') node.description = dictionary.logosMetaDesc;
      }
      // Preserve readable formatting for the home translation dictionaries.
      return start + '\n  ' + JSON.stringify(graph, null, 2).replaceAll('<', '\\u003c').replaceAll('\n', '\n  ') + '\n  ' + end;
    });
  if (updated !== 1) throw new Error('Expected one WebSite on ' + base);
  return result;
}

// The static grid must show the same names and order as the live catalog.
// ES and PT-BR use the Latin names from the EN grid and localize its chrome.
function logoGrid(html, lang, dictionary, categories) {
  const local = lang === 'ru';
  const base = local ? '' : '/en/logos/';
  const grid = buildStaticGrid(categories.map(({ slug, items }) => ({
    label: dictionary['sitemapCat_' + slug],
    heading: 'h2', titleHref: base + slug + '/',
    titleLinkAttrs: 'data-i18n="sitemapCat_' + slug + '"', items,
  })), {
    assetBase: local ? '../' : '/', lang,
    hrefFor: item => logoPath(item)?.replace('/logos/', base),
  });
  const start = '<div class="ssr-grid instant-grid"><h1 class="section-title" data-i18n="logosIndexH1">' +
    escHtml(dictionary.logosIndexH1) + '</h1>';
  const content = grid.replace('<div class="ssr-grid">', start);
  return html.replace(/(<!-- CATLINKS:START[^>]*-->)[\s\S]*?(<!-- CATLINKS:END -->)/,
    (_, before, after) => before + content + after);
}

function logoCatalogMetadata(html, lang, dictionary, categories) {
  if (lang === 'en') {
    categories = manifest.categories.map(({ slug, file }) =>
      ({ slug, items: rankCategoryItems(require('../../logos/' + file).items) }));
  }
  if (categories) html = logoGrid(html, lang, dictionary, categories);
  const base = home(lang);
  const url = base + 'logos/';
  const entries = manifest.categories.map(({ slug }, i) => ({
    '@type': 'ListItem', position: i + 1,
    name: dictionary['sitemapCat_' + slug], url: url + slug + '/',
  }));
  const page = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url,
    url, name: dictionary.logosIndexH1, description: dictionary.logosMetaDesc,
    inLanguage: Intl.getCanonicalLocales(lang)[0], isPartOf: { '@id': base + '#website' },
    potentialAction: searchAction(url),
    mainEntity: { '@type': 'ItemList', numberOfItems: entries.length, itemListElement: entries },
  };
  return html
    .replace(/<script id="logos-directory" type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
    .replace('</head>', () => '<script id="logos-directory" type="application/ld+json">' + encode(page) + '</script>\n</head>')
    // Category pages are translated. The data files have a single shared URL.
    .replace(/<noscript>[\s\S]*?<\/noscript>/gi, block =>
      block.replace(/href="https:\/\/trace-logos\.ru\/(?:(?:en|es|pt-br)\/)?logos\/([^"]*)"/g,
        (_, route) => 'href="' + (route.endsWith('/') ? url : site + '/logos/') + route + '"'));
}

function serviceMetadata(url, lang, copy) {
  return encode({
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': url,
    url, name: copy.title, description: copy.description,
    inLanguage: Intl.getCanonicalLocales(lang)[0], isPartOf: { '@id': home(lang) + '#website' },
    mainEntity: {
      '@type': 'Service', '@id': url + '#service', name: 'Trace Logos MCP',
      url, description: copy.description, provider: { '@id': site + '/#organization' },
    },
  });
}

module.exports = { homeMetadata, logoCatalogMetadata, searchAction, serviceMetadata };
