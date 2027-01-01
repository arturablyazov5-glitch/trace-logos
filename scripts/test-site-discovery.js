#!/usr/bin/env node
'use strict';
// Read-only integration check. Run on a finished site with npm run test:discovery.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { BASE_ORIGIN: site, LANGS, escHtml } = require('./lib/en-transform');
const { emojiCategoryPaths, emojiCatalog } = require('./lib/emoji-catalog');
const { localized, collectionPaths } = require('./lib/emoji-collections');
const { colorPath } = require('./lib/emoji-references');
const colorGroups = require('../emoji/color-groups.json');
const { localizedLogoItems, logoDirectoryPaths } = require('./lib/localized-logo-pages');
const { localPublicationDay } = require('./lib/blog-locales');
const { sourceBlogPosts } = require('./lib/localized-site');
const { tools } = require('../tools.json');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const stamp = read('js/version.js').match(/ASSET_VERSION\s*=\s*'(\d{8})'/)?.[1];
assert.ok(stamp && read('js/main.min.js').includes(stamp), 'Stale asset version in catalog bundle');
const xmlValue = s => s.replaceAll('&amp;', '&').replaceAll('&apos;', "'").replaceAll('&quot;', '"');
const locations = xml => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => xmlValue(m[1]));
const routes = new Set();
const images = new Set();
const { rows } = emojiCatalog();
const emoji = new Map(rows.map(row => [row.url, row]));
const logos = localizedLogoItems(root);
const previews = new Set(['/emoji/', '/logos/', ...collectionPaths, ...emojiCategoryPaths,
  ...logoDirectoryPaths, ...tools.map(t => '/tools/' + t.slug + '/')]);
const shareImages = new Set();
const fullLocales = new Set(['/', '/sitemap/', '/emoji/', '/logos/', ...collectionPaths, ...emojiCategoryPaths,
  ...emoji.keys(), ...logos.keys(), ...logoDirectoryPaths]);
const day = localPublicationDay();
const published = new Set(sourceBlogPosts(root).filter(p => p.date && p.date <= day).map(p => '/blog/' + p.slug + '/'));
let imageEntries = 0, captions = 0;
const errors = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

function inspectPage(url, pictures) {
  const relative = url.slice(site.length);
  const local = relative.replace(/^\/(en|es|pt-br)\//, '/');
  const lang = local === relative ? 'ru' : relative.split('/')[1];
  const html = read(decodeURIComponent(relative) + 'index.html');
  const head = html.slice(0, html.indexOf('</head>'));
  const home = site + localized(lang, '/');
  const form = html.match(/<form\b[^>]*\bid="seo-search-form"[^>]*>/)?.[0];
  if (form) {
    const action = form.match(/\saction="([^"]+)"/)?.[1];
    check(action && new URL(action, url).href === home + 'logos/', 'search form language: ' + url);
    const emojiLink = html.match(/<a class="nav-emoji" href="([^"]+)"/)?.[1];
    check(emojiLink && new URL(emojiLink, url).href === home + 'emoji/', 'emoji navigation language: ' + url);
  }
  if (local === colorPath) {
    const count = colorGroups.reduce((sum, group) => sum + group.at(-1).split(' ').length, 0);
    check(pictures.length === count, 'color page images: ' + url);
    for (const [id] of colorGroups) check(html.includes('id="' + id + '"'), 'color section: ' + url + id);
  }
  if (local === '/') {
    check(html.includes('js/home.min.js?v=' + stamp) && !html.includes('lucide.createIcons()'),
      'home scripts: ' + url);
  }
  if (local === '/logos/' || local === '/emoji/') {
    const pictures = [...html.matchAll(/<img\b[^>]*src="[^"]*assets\/(?:logos|emoji)\/[^"]*\?v=(\d{8})"/g)];
    check(pictures.length && pictures.every(m => m[1] === stamp), 'stale catalog images: ' + url);
    check(html.includes('main.min.js?v=' + stamp), 'stale script: ' + url);
  }
  check(!head.includes('/_vercel/speed-insights/'), 'retired tracking script: ' + url);
  check(!/href="\/(?:en|es|pt-br)\/(?:en|es|pt-br)\//.test(html), 'stacked language prefixes: ' + url);
  if (lang === 'en' && /^\/(?:blog|collections|terms|consent)\//.test(local)) {
    const crumbs = Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]+?)<\/script>/gi),
      m => JSON.parse(m[1])).flatMap(doc => doc['@graph'] || doc).find(node => node['@type'] === 'BreadcrumbList');
    check(crumbs?.itemListElement.every(link => link.item?.startsWith(home)), 'breadcrumb language: ' + url);
  }
  if (head.includes('/assets/og/share/') || previews.has(local) || lang !== 'ru' && local.startsWith('/collections/')) {
    check((head.match(/property="og:image"/g) || []).length === 1 &&
      (head.match(/property="og:image:alt"/g) || []).length === 1 &&
      head.includes('name="twitter:title"') && head.includes('name="twitter:description"') &&
      head.includes('property="og:locale" content="' + lang.slice(0, 2) + '_'), 'share fields: ' + url);
    const og = head.match(/property="og:image" content="([^"]+)"/)?.[1];
    check(og?.startsWith(site + '/assets/og/share/') && head.includes('name="twitter:image" content="' + og + '"') &&
      /property="og:image:alt" content="[^"]+"/.test(head), 'social preview: ' + url);
    if (og && !shareImages.has(og)) {
      shareImages.add(og);
      const png = fs.readFileSync(path.join(root, new URL(og).pathname));
      check(png.readUInt32BE(0) === 0x89504e47 && png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630,
        'preview dimensions: ' + og);
    }
  }
  if (local === '/' || local === '/logos/' || local === '/emoji/' || local === '/mcp/') {
    const nodes = Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]+?)<\/script>/gi),
      match => JSON.parse(match[1])).flatMap(doc => doc['@graph'] || doc);
    if (local === '/') {
      const sites = nodes.filter(node => node['@type'] === 'WebSite');
      const web = sites[0];
      check(sites.length === 1 && web.url === home && web['@id'] === home + '#website' &&
        web.creator?.['@id'] === site + '/#person-rafael-mansurov' &&
        web.creator?.url === site + '/rafael-mansurov/' && web.creditText === 'Разработчик сайта — Рафаэль Мансуров',
      'home identity: ' + url);
      check(web?.potentialAction?.target?.urlTemplate === home + 'logos/?q={search_term_string}', 'search language: ' + url);
      for (const nav of nodes.filter(n => n['@type'] === 'SiteNavigationElement')) {
        check(nav.url.startsWith(home), 'menu language: ' + nav.url);
      }
    } else {
      const page = nodes.find(n => n.url === url);
      check(page?.isPartOf?.['@id'] === home + '#website', 'language of parent site: ' + url);
      if (local !== '/mcp/') check(page?.potentialAction?.target?.urlTemplate === url + '?q={search_term_string}', 'catalog search: ' + url);
      if (local === '/logos/') {
        const labels = new Map(Array.from(html.matchAll(/<a class="card" href="([^"]+)"><div class="icon-wrap"><img [^>]+alt="([^"]*)"[^>]*><\/div><div class="label">([^<]+)<\/div>/g),
          ([, href, alt, label]) => [decodeURIComponent(new URL(href, url).pathname), { label, alt }]));
        check(labels.size === logos.size, 'catalog size: ' + url);
        const prefix = lang === 'ru' ? 'Логотип ' : lang === 'en' ? 'Logo ' : 'Logotipo de ';
        for (const [route, { item }] of logos) {
          const label = lang === 'ru' ? item.name : item.name_en || item.name;
          const card = labels.get(localized(lang, route));
          const value = escHtml(label).replaceAll('"', '&quot;');
          check(card?.label === value && card.alt === prefix + value, 'catalog name and image: ' + lang + route);
        }
        const fallback = html.match(/<noscript>[\s\S]*?<\/noscript>/gi)?.join('') || '';
        for (const feed of ['manifest.json', 'categories/banki.json']) {
          check(fallback.includes('href="' + site + '/logos/' + feed + '"'), 'shared catalog file: ' + url + feed);
        }
        check(fallback.includes('href="' + url + 'bank/"'), 'fallback category language: ' + url);
      }
    }
  }
  const canonicals = Array.from(head.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/gi), m => m[1]);
  check(canonicals.length === 1 && canonicals[0] === url, 'canonical: ' + url + ' → ' + canonicals);
  check(!/<meta\b[^>]*name="(?:robots|googlebot|yandex)"[^>]*content="[^"]*\bnoindex\b/i.test(head), 'noindex: ' + url);
  const locale = head.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1]?.toLowerCase();
  check(locale === lang, 'language: ' + url + ' → ' + locale);
  if (fullLocales.has(local)) {
    const alternates = Array.from(head.matchAll(/<link\b[^>]+hreflang="([^"]+)"[^>]*href="([^"]+)"/gi));
    const links = new Map(alternates.map(m => [m[1].toLowerCase(), m[2]]));
    const expected = [...LANGS, 'x-default'];
    check(alternates.length === expected.length && expected.every(code =>
      links.get(code) === site + localized(code === 'x-default' ? 'ru' : code, local)), 'hreflang: ' + url);
  }

  if (emoji.has(local) || logos.has(local)) {
    const files = Array.from(head.matchAll(/"contentUrl"\s*:\s*("([^"\\]|\\.)*")/g), m => JSON.parse(m[1]));
    check(pictures.length && pictures.every(src => files.includes(src)), 'image metadata: ' + url);
    if (emoji.has(local)) {
      const expected = emoji.get(local).images.map(f => site + f.href);
      check(expected.length === pictures.length && expected.every(src => pictures.includes(src)), 'emoji images: ' + url);
      check(/<p\b[^>]*\bid="meaning"[^>]*>/.test(html) && html.includes('id="example"'), 'missing meaning or example: ' + url);
    }
  }
  if (/^\/blog\/[^/]+\/$/.test(local)) {
    check(published.has(local), 'undated or scheduled article: ' + url);
    const cover = html.match(/<div class="blog-article-cover has-art"[^>]*>\s*<img\b[^>]*\bsrc="([^"]+)"[^>]*\balt="([^"]*)"/);
    if (cover) {
      const src = new URL(cover[1], url);
      check(pictures.includes(src.origin + src.pathname), 'article cover absent from sitemap: ' + url);
      if (cover[2].trim()) captions++;
    }
  }
}

const maps = locations(read('sitemap.xml'));
assert.ok(maps.length && maps.length === new Set(maps).size, 'Empty or duplicate sitemap index');
for (const map of maps) {
  assert.ok(map.startsWith(site + '/'), map);
  const xml = read(map.slice(site.length));
  const blocks = Array.from(xml.matchAll(/<url>([\s\S]+?)<\/url>/g), m => m[1]);
  check(blocks.length > 0 && blocks.length <= 50000 && Buffer.byteLength(xml) <= 52428800, 'size: ' + map);
  check(blocks.length === locations(xml).length, 'unexpected entry: ' + map);
  let count = 0;
  for (const block of blocks) {
    const [url] = locations(block);
    assert.ok(url?.startsWith(site + '/') && url.endsWith('/') && !/[?#]/.test(url), 'invalid page: ' + url);
    check(!routes.has(url), 'duplicate: ' + url);
    routes.add(url);
    const date = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (date) check(date.slice(0, 10) <= day, 'future lastmod: ' + url);
    const pictures = Array.from(block.matchAll(/<image:loc>([^<]+)<\/image:loc>/g), m => xmlValue(m[1]));
    check(pictures.length <= 1000 && new Set(pictures).size === pictures.length, 'duplicate or excess images: ' + url);
    for (const src of pictures) {
      if (images.has(src)) continue;
      const image = new URL(src);
      check(image.protocol === 'https:', 'image protocol: ' + src);
      if (image.origin === site) {
        const file = path.join(root, decodeURIComponent(image.pathname));
        check(fs.statSync(file, { throwIfNoEntry: false })?.isFile(), 'missing image: ' + src);
      }
      images.add(src);
    }
    count += pictures.length;
    inspectPage(url, pictures);
  }
  if (count) check(xml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'), 'image namespace: ' + map);
  console.log(path.basename(map), blocks.length, 'URLs,', count, 'images');
  imageEntries += count;
}

for (const route of fullLocales) {
  for (const lang of LANGS) {
    const url = site + localized(lang, route);
    check(routes.has(url), 'not in sitemap: ' + url);
  }
}
const rss = read('blog/rss.xml');
check(shareImages.size === previews.size + tools.length * (LANGS.length - 1), 'missing or repeated social previews');
if (!require('../icons/manifest.json').categories.length) {
  for (const lang of ['ru', 'en']) {
    const url = localized(lang, '/icons/');
    check(!routes.has(site + url) && read(url + 'index.html').includes('name="robots" content="noindex, follow"'),
      'empty directory: ' + url);
  }
}
const posts = Array.from(rss.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g), m => xmlValue(m[1]));
check(posts.length === published.size && published.size > 0, 'RSS article count');
for (const post of published) {
  check(routes.has(site + post) && posts.includes(site + post), 'missing published article: ' + post);
}
if (errors.length) {
  console.error(errors.slice(0, 20).join('\n'));
  const counts = {};
  for (const error of errors) {
    const group = error.split(':')[0];
    counts[group] = (counts[group] || 0) + 1;
  }
  console.error(counts);
  process.exitCode = 1;
} else {
  console.log('✓', routes.size, 'unique URLs,', images.size, 'unique images in', imageEntries, 'entries,', captions, 'cover descriptions');
}
