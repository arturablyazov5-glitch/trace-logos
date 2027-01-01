'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { BASE_ORIGIN } = require('./en-transform');
const { sitemapImages } = require('./catalog-images');
const { hub, sets } = require('./emoji-collections');
const { versions, colorPath } = require('./emoji-references');

// A sitemap should point at the images a person actually sees, in the
// language of the article. Exclude navigation, related posts, tracking
// pixels, repeated platform catalogs and images embedded in code examples.
const topics = new Set(sets.filter(set => set.chars).map(set => hub + set.slug + '/'));
const allowed = {
  article: /^\/assets\/(?:og\/blog\/webp|blog)\//,
  logos: /^\/assets\/logos\/(?:svgs|pngs|previews)\//,
  emoji: /^\/assets\/emoji\/(?:svgs|pngs)\//,
  tools: /^\/(?:tools\/(?:[^/]+\/)*assets|assets\/tools)\//,
};

function sectionKind(url) {
  if (/^\/blog\/[^/]+\/$/.test(url)) return 'article';
  if (/^\/collections\/[^/]+\/$/.test(url)) return 'logos';
  if (url === versions || url === colorPath || topics.has(url)) return 'emoji';
  if (/^\/tools\/.+\/$/.test(url)) return 'tools';
}

function visibleImages(html, page, kind) {
  let main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (kind === 'article') main = main.split('<section class="blog-related"')[0];
  const images = new Set();
  main = main.replace(/<!--[\s\S]*?-->|<(script|template|pre|code|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  for (const [, quote, src] of main.matchAll(/<img\b[^>]*?\ssrc=(["'])(.*?)\1/gi)) {
    if (!src || /^(?:data:|blob:)/i.test(src)) continue;
    const url = new URL(src.replaceAll('&amp;', '&'), BASE_ORIGIN + page);
    if (url.origin !== BASE_ORIGIN || !allowed[kind].test(url.pathname)) continue;
    if (!/\.(?:png|webp|jpe?g|svg|gif|avif)$/i.test(url.pathname) ||
        /\/(?:placeholder|favicon|logo-brand)\./.test(url.pathname)) continue;
    images.add(url.pathname);
  }
  return [...images];
}

function sectionImages(root, url, lang) {
  const kind = sectionKind(url);
  if (!kind) return [];
  const page = lang ? '/' + lang + url : url;
  const html = fs.readFileSync(path.join(root, page, 'index.html'), 'utf8');
  const files = visibleImages(html, page, kind).map(href => {
    if (!fs.existsSync(path.join(root, decodeURIComponent(href)))) throw new Error('Missing image on ' + page + ' ' + href);
    return { href };
  });
  if (files.length > 1000) throw new Error('Too many sitemap images on ' + page);
  return sitemapImages(files);
}

module.exports = { sectionImages, visibleImages, sectionKind };
