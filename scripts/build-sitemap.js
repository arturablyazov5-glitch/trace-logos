#!/usr/bin/env node
/**
 * Single authoritative sitemap generator.
 *
 * Produces a sitemap index (sitemap.xml) + child sitemaps:
 *   sitemap-pages.xml   — static pages, logo categories, emoji categories, collections
 *   sitemap-logos.xml   — per-logo pages
 *   sitemap-emoji.xml   — per-emoji pages
 *   sitemap-en.xml      — the /en/ mirror of all of the above (hreflang alone
 *                         doesn't get ~2500 EN pages crawled; they must be
 *                         listed explicitly). Only URLs whose en/<path>/index.html
 *                         actually exists on disk are included.
 *   sitemap-es.xml      — Spanish routes declared by scripts/lib/es-pages.js
 *
 * Sources (run the page builders first so URL lists exist):
 *   logos/manifest.json + logos/categories/*.json  → logo + logo-category URLs
 *   collections.json                                → collection URLs
 *   emoji/manifest.json                             → emoji-category URLs
 *   emoji/_urls.json (from build-emoji-seo-pages)   → per-emoji URLs
 *
 * Usage: node scripts/build-sitemap.js
 */

const fs   = require('fs');
const path = require('path');
const { itemDate } = require('./lib/item-date');
const { searchImageRel, logoImages, sitemapImages } = require('./lib/catalog-images');
const { collectionPaths } = require('./lib/emoji-collections');
const { sectionImages } = require('./lib/section-images');
const { localPublicationDay } = require('./lib/blog-locales');
const { LANDINGS } = require('./lib/en-landings');
const { localizedLogoItems, logoDirectoryPaths } = require('./lib/localized-logo-pages');
const { emojiCategoryPaths, emojiCatalog } = require('./lib/emoji-catalog');
const { LANGS, DEFAULT } = require('./lib/en-transform');
const { catalogPaths, mcpPath, blogPaths, sourceBlogPosts, sections, sitePageFile } = require('./lib/localized-site');
const { collection, caseSitemap } = require('./lib/case-schema');
const { cases } = require('./lib/client-cases');
const pageMetadata = require('./lib/sitemap-page-metadata.json');

const BASE_URL = 'https://trace-logos.ru';
const ROOT     = path.resolve(__dirname, '..');
const DRY_RUN  = process.argv.includes('--dry-run');
// Local previews may include scheduled pages. Only published dates belong
// in discovery feeds, even when testing without the publication hold.
const publicationDay = localPublicationDay();
const sourcePosts = sourceBlogPosts(ROOT).filter(({ date }) => date && date <= publicationDay);
const translatedBlogPaths = blogPaths(ROOT, sourcePosts);
const localizedCommon = [
  ...catalogPaths, mcpPath, '/sitemap/', ...emojiCategoryPaths, ...collectionPaths, ...logoDirectoryPaths, ...localizedLogoItems(ROOT).keys(),
  ...sections.filter(url => !isNoIndex(sitePageFile(url, '', ROOT))),
];
const localizedPaths = Object.fromEntries(LANGS.filter(lang => lang !== DEFAULT && lang !== 'en').map(lang =>
  [lang, new Set([...localizedCommon, ...(translatedBlogPaths[lang] ?? [])])]));
const IMAGE_NS = 'http://www.google.com/schemas/sitemap-image/1.1';

// Escape external image URLs used by case studies.
function escXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function slugify(value) {
  return String(value || '').trim().toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '');
}
function seoUrl(item) {
  const parts = (item.figma || '').split('/').map(slugify).filter(Boolean);
  if (parts[0] !== 'icon' || parts.length < 3) return '';
  return '/logos/' + parts.slice(1).join('/') + '/';
}

function urlEntry(loc, freq, priority, lastmod, images = []) {
  const modification = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '';
  return `  <url>\n    <loc>${loc}</loc>\n${modification}    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n${images.length ? images.join('\n') + '\n' : ''}  </url>`;
}

// Every RU URL is mirrored at /en/<path>/ by build-en-pages.js and the EN-aware
// page builders. Collect the EN twin only when the file is really there —
// build order or a skipped builder must not produce 404s in the sitemap.
const enEntries = [];
const localizedEntries = Object.fromEntries(Object.keys(localizedPaths).map(lang => [lang, []]));
const foundLocalized = Object.fromEntries(Object.keys(localizedPaths).map(lang => [lang, new Set()]));

function isNoIndex(file) {
  return fs.existsSync(file) && /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(fs.readFileSync(file, 'utf8'));
}
function pushEn(rusLoc, freq, priority, lastmod, images) {
  const relPath = rusLoc.slice(BASE_URL.length); // "/logos/bank/sber/"
  if (!fs.existsSync(path.join(ROOT, 'en', relPath.slice(1), 'index.html'))) return;
  const pictures = lang => images ?? sectionImages(ROOT, relPath, lang);
  if (!isNoIndex(sitePageFile(relPath, 'en', ROOT))) {
    enEntries.push(urlEntry(`${BASE_URL}/en${relPath}`, freq, priority, pageMetadata[`/en${relPath}`]?.lastmod ?? lastmod, pictures('en')));
  }
  for (const [locale, entries] of Object.entries(localizedEntries)) {
    if (!localizedPaths[locale].has(relPath)) continue;
    const localizedFile = sitePageFile(relPath, locale, ROOT);
    if (!fs.existsSync(localizedFile)) continue;
    foundLocalized[locale].add(relPath);
    if (!isNoIndex(localizedFile)) entries.push(urlEntry(`${BASE_URL}/${locale}${relPath}`, freq, priority, pageMetadata[`/${locale}${relPath}`]?.lastmod ?? lastmod, pictures(locale)));
  }
}

function wrapUrlset(entries, withImageNs = false) {
  const imageAttr = withImageNs ? ` xmlns:image="${IMAGE_NS}"` : '';
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imageAttr}>\n${entries.join('\n')}\n</urlset>\n`;
}

function main() {
  // ── Pages sitemap: static + logo categories + emoji categories + collections ──
  const pageEntries = [];
  const pushPage = (loc, freq, priority, lastmod, images) => {
    const url = loc.slice(BASE_URL.length);
    pageEntries.push(urlEntry(loc, freq, priority, pageMetadata[url]?.lastmod ?? lastmod, images ?? sectionImages(ROOT, url, '')));
    pushEn(loc, freq, priority, lastmod);
  };
  pushPage(`${BASE_URL}/`,        'weekly',  '1.0');
  pushPage(`${BASE_URL}/logos/`,  'weekly',  '0.9');
  pushPage(`${BASE_URL}/emoji/`,  'weekly',  '0.8');
  pushPage(`${BASE_URL}/blog/`,   'weekly',  '0.6');
  pushPage(`${BASE_URL}/tools/`,  'weekly',  '0.8');
  // Public browser utilities are owned by tools.json. Extension and Figma-plugin
  // landings come from scripts/lib/en-landings.js (one list with their EN pairs);
  // a folder without index.html is source-only.
  const toolPages = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools.json'), 'utf8')).tools
    .map(tool => `tools/${tool.slug}/`);
  for (const { relPath } of LANDINGS) toolPages.push(relPath.replace(/index\.html$/, ''));
  for (const rel of toolPages) {
    const file = path.join(ROOT, rel, 'index.html');
    if (!fs.existsSync(file)) throw new Error(`Missing tool landing page: ${rel}`);
    const html = fs.readFileSync(file, 'utf8');
    if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
    pushPage(`${BASE_URL}/${rel}`, 'monthly', '0.6');
  }
  pushPage(`${BASE_URL}/sitemap/`, 'monthly', '0.3');
  // /credits/ намеренно не в sitemap.xml — страница noindex, пока данные заглушки
  // (см. templates/credits-page.html). Вернуть строку, когда снимем noindex.
  pushPage(`${BASE_URL}/partnership/`, 'yearly', '0.4');
  pushPage(`${BASE_URL}/rafael-mansurov/`, 'monthly', '0.5');
  const imageBlock = url => `    <image:image><image:loc>${escXml(url)}</image:loc></image:image>`;
  for (const { url, images, lastmod } of caseSitemap(cases)) {
    pushPage(url, 'monthly', url === collection.href ? '0.6' : '0.5', lastmod, images.map(imageBlock));
  }
  pushPage(`${BASE_URL}/developers/`, 'monthly', '0.5');
  pushPage(`${BASE_URL}${mcpPath}`, 'monthly', '0.6');
  pushPage(`${BASE_URL}/terms/`,  'yearly',  '0.3');
  pushPage(`${BASE_URL}/consent/`, 'yearly', '0.3');
  if (!isNoIndex(sitePageFile('/icons/', '', ROOT))) {
    pushPage(BASE_URL + '/icons/', 'monthly', '0.5');
  }

  const logoManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));
  for (const cat of logoManifest.categories) {
    pushPage(`${BASE_URL}/logos/${cat.slug}/`, 'weekly', '0.8');
  }

  // Match the source used by the renderer. Old output folders can
  // survive a local rebuild after an ecosystem was renamed or removed.
  for (const slug of Object.keys(require('../logos/ecosystems.json'))) {
    pushPage(`${BASE_URL}/logos/ecosystem/${slug}/`, 'weekly', '0.7');
  }

  for (const url of [...emojiCategoryPaths, ...collectionPaths]) {
    pushPage(BASE_URL + url, 'weekly', '0.7');
  }

  for (const c of require('../collections.json').collections) {
    pushPage(`${BASE_URL}/collections/${c.slug}/`, 'weekly', '0.7');
  }

  for (const { slug, date, updated } of sourcePosts) {
    pushPage(`${BASE_URL}/blog/${slug}/`, 'monthly', '0.5', updated ?? date);
  }

  // ── Logos sitemap ──
  const logoEntries = [];
  for (const cat of logoManifest.categories) {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', cat.file), 'utf8'));
    for (const item of data.items) {
      if (item.comingSoon || !item.file || item.file === 'placeholder.svg') continue;
      const url = seoUrl(item);
      if (!url) continue;
      const images = sitemapImages(logoImages(item, searchImageRel(item)));
      logoEntries.push(urlEntry(BASE_URL + url, 'monthly', '0.6', itemDate(item), images));
      pushEn(BASE_URL + url, 'monthly', '0.6', itemDate(item), images);
    }
  }

  // ── Emoji sitemap ──
  const emojiUrls = require('../emoji/_urls.json');
  const urlMap = require('../emoji/_url-map.json');
  const imagesByPath = new Map();
  for (const { item, url, images } of emojiCatalog().rows) {
    if (url !== urlMap[item.file] || imagesByPath.has(url)) throw new Error('Invalid emoji image route: ' + item.file);
    imagesByPath.set(url, sitemapImages(images));
  }
  if (!emojiUrls.length || imagesByPath.size !== emojiUrls.length) throw new Error('Emoji sitemap mismatch');
  for (const routes of Object.values(localizedPaths)) {
    for (const url of emojiUrls) routes.add(url);
  }
  const emojiEntries = emojiUrls.map(u => {
    const images = imagesByPath.get(u);
    if (!images?.length) throw new Error('No images for ' + u);
    pushEn(BASE_URL + u, 'monthly', '0.5', undefined, images);
    return urlEntry(BASE_URL + u, 'monthly', '0.5', undefined, images);
  });

  if (DRY_RUN) {
    console.log(`[dry-run] sitemap.xml → ${Object.entries(localizedPaths).map(([lang, paths]) => `${lang}:${paths.size}`).join(' ')}`);
    return;
  }
  for (const [locale, routes] of Object.entries(localizedPaths)) {
    const missing = [...routes].filter(url => !foundLocalized[locale].has(url));
    if (missing.length) {
      throw new Error(`${locale} sitemap: ${missing.length} missing translated pages, starting with ${missing.slice(0, 5).join(', ')}`);
    }
  }

  // ── Write child sitemaps ──
  fs.writeFileSync(path.join(ROOT, 'sitemap-pages.xml'), wrapUrlset(pageEntries, true), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'sitemap-logos.xml'), wrapUrlset(logoEntries, true), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'sitemap-emoji.xml'), wrapUrlset(emojiEntries, true), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'sitemap-en.xml'),    wrapUrlset(enEntries, true), 'utf8');

  for (const [locale, entries] of Object.entries(localizedEntries)) {
    fs.writeFileSync(path.join(ROOT, `sitemap-${locale}.xml`), wrapUrlset(entries, true), 'utf8');
  }

  // ── Write sitemap index ──
  const children = ['sitemap-pages.xml', 'sitemap-logos.xml', 'sitemap-emoji.xml', 'sitemap-en.xml', ...Object.keys(localizedEntries).map(locale => `sitemap-${locale}.xml`)];
  const indexBody = children
    .map(c => `  <sitemap>\n    <loc>${BASE_URL}/${c}</loc>\n  </sitemap>`)
    .join('\n');
  const index = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexBody}\n</sitemapindex>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), index, 'utf8');

  const total = pageEntries.length + logoEntries.length + emojiEntries.length + enEntries.length + Object.values(localizedEntries).reduce((sum, entries) => sum + entries.length, 0);
  const localizedCounts = Object.entries(localizedEntries).map(([lang, entries]) => `${lang}:${entries.length}`).join(' ');
  console.log(`✓ sitemap.xml (index) → pages:${pageEntries.length} logos:${logoEntries.length} emoji:${emojiEntries.length} en:${enEntries.length} ${localizedCounts}  total ${total} URLs`);
}

main();
