const fs = require('node:fs');
const path = require('node:path');
const { BASE_ORIGIN, hreflangBlock } = require('./en-transform');
const { localizedLogoItems } = require('./localized-logo-pages');
const { loadLocalizedPosts } = require('./blog-locales');
const { sectionPaths } = require('./localized-collections-tools');
const { emojiCategoryPaths } = require('../build-emoji-category-pages');

const ROOT = path.join(__dirname, '../..');
const LANG_INFO = {
  es: { hreflang: 'es', inEnglish: 'En inglés' },
  'pt-br': { hreflang: 'pt-BR', inEnglish: 'Em inglês' },
};
const catalogPaths = ['/', '/logos/', '/emoji/'];
const sections = sectionPaths();
const navigationPaths = new Set([...catalogPaths, ...emojiCategoryPaths, ...sections]);
const englishFiles = new Map();
let nestedRoutes;

function sourceBlogPosts(root = ROOT) {
  const postsDir = path.join(root, 'blog/posts');
  return fs.readdirSync(postsDir).filter(file => file.endsWith('.md')).map(file => {
    const source = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] ?? '';
    return {
      slug: frontmatter.match(/^slug:\s*(\S+)/m)?.[1] ?? path.basename(file, '.md'),
      date: frontmatter.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m)?.[1],
    };
  });
}

function blogPaths(root = ROOT, posts = sourceBlogPosts(root)) {
  return Object.fromEntries(Object.entries(loadLocalizedPosts(root, posts)).map(([lang, localized]) =>
    [lang, localized.length ? ['/blog/', ...localized.map(({ slug }) => `/blog/${slug}/`)] : []]));
}

function localizedRuntime(lang) {
  const paths = [...navigationPaths, '/blog/'];
  return `<script>window.__LANG__='${lang}';window.__LOCALIZED_PATHS__=${JSON.stringify(paths)};window.__LOCALIZED_LOGOS__=true;window.__LOCALIZED_EMOJI__=true;</script>`;
}

function localizedHreflang(url) {
  const ruUrl = BASE_ORIGIN + url;
  const enUrl = BASE_ORIGIN + '/en' + url;
  const localized = Object.entries(LANG_INFO).map(([code, { hreflang }]) =>
    `<link rel="alternate" hreflang="${hreflang}" href="${BASE_ORIGIN}/${code}${url}">`);
  return [hreflangBlock(ruUrl, enUrl), ...localized].join('\n  ');
}

function withLocalizedAlternates(html, url) {
  const alternates = /[ \t]*<link\b(?=[^>]*\brel="alternate")(?=[^>]*\bhreflang="[^"]+")[^>]*>\r?\n?/gi;
  const source = html.replace(alternates, '');
  if (!/<\/head>/i.test(source)) throw new Error(`Missing head for ${url}`);
  return source.replace(/<\/head>/i, `  ${localizedHreflang(url)}\n</head>`);
}

function sitePageFile(url, lang = '', root = ROOT) {
  return path.join(root, lang, url.slice(1), 'index.html');
}

function routeIsLocalized(url, lang) {
  if (navigationPaths.has(url)) return true;
  if (!/^\/(?:blog|emoji|logos)\//.test(url)) return false;
  if (!nestedRoutes) {
    const emoji = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji/_urls.json'), 'utf8'));
    const shared = [...localizedLogoItems(ROOT).keys(), ...emoji];
    nestedRoutes = Object.fromEntries(Object.entries(blogPaths()).map(([code, blog]) =>
      [code, new Set([...shared, ...blog])]));
  }
  return nestedRoutes[lang].has(url);
}

function catalogDestination(url, lang) {
  const ecosystem = url.match(/^\/logos\/ecosystem\/([\w-]+)\/$/);
  if (ecosystem) return `/${lang}/logos/?eco=${ecosystem[1]}`;
  const logo = url.match(/^\/logos\/([^/?#]+)\/([^/?#]+)\/$/);
  if (logo) return `/${lang}/logos/#logo-icon-${logo[1]}-${logo[2]}`;
  const category = url.match(/^\/logos\/([\w-]+)\/$/);
  return category ? `/${lang}/logos/?s=${category[1]}` : '';
}

function localizeSiteLinks(html, lang) {
  const { inEnglish } = LANG_INFO[lang];
  return html.replace(/(<(?:a|form)\b[^>]*?\s(?:href|action))="(\/(?!\/)[^"]*)"/g, (original, attr, href) => {
    const sourcePath = href.replace(/^\/en\//, '/');
    const url = decodeURI(sourcePath.split(/[?#]/, 1)[0]);
    if (routeIsLocalized(url, lang)) return `${attr}="/${lang}${sourcePath}"`;
    if (!url.endsWith('/') || url.startsWith(`/${lang}/`)) return original;
    if (!englishFiles.has(url)) englishFiles.set(url, fs.existsSync(sitePageFile(url, 'en')));
    if (!englishFiles.get(url)) return original;
    const target = catalogDestination(url, lang) || '/en' + sourcePath;
    return target.startsWith('/en/') && attr.startsWith('<a ')
      ? `${attr}="${target}" hreflang="en" data-fallback-language="EN" aria-description="${inEnglish}"`
      : `${attr}="${target}"`;
  });
}

module.exports = {
  catalogPaths, blogPaths, sourceBlogPosts, sections, localizedRuntime, localizedHreflang,
  withLocalizedAlternates, localizeSiteLinks, sitePageFile,
};
