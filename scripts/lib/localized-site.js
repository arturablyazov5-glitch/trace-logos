const fs = require('node:fs');
const { articleEntries, articleSlug, russianSource } = require('./blog-sources');
const path = require('node:path');
const { BASE_ORIGIN, LANGS, DEFAULT, bakeI18n, hreflangBlock } = require('./en-transform');
const { localizedLogoItems, logoDirectoryPaths } = require('./localized-logo-pages');
const { loadLocalizedPosts } = require('./blog-locales');
const { sectionPaths } = require('./localized-collections-tools');
const { collectionPaths } = require('./emoji-collections');
const { emojiCategoryPaths, emojiCatalog } = require('./emoji-catalog');

const ROOT = path.join(__dirname, '../..');
const LANG_INFO = {
  es: { inEnglish: 'En inglés' },
  'pt-br': { inEnglish: 'Em inglês' },
};
const mcpPath = '/mcp/';
const catalogPaths = ['/', '/logos/', '/emoji/'];
const sections = sectionPaths();
const navigationPaths = new Set([...catalogPaths, ...emojiCategoryPaths, ...collectionPaths, ...sections, mcpPath, '/sitemap/']);
const englishFiles = new Map();
let nestedRoutes;

function sourceBlogPosts(root = ROOT) {
  const postsDir = path.join(root, 'blog/posts');
  return articleEntries(postsDir).map(file => {
    const source = fs.readFileSync(path.join(postsDir, russianSource(file)), 'utf8');
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] ?? '';
    return {
      slug: frontmatter.match(/^slug:\s*(\S+)/m)?.[1] ?? articleSlug(file),
      date: frontmatter.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m)?.[1],
      updated: frontmatter.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m)?.[1],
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
  const localized = LANGS.filter(code => code !== DEFAULT && code !== 'en').map(code =>
    `<link rel="alternate" hreflang="${Intl.getCanonicalLocales(code)[0]}" href="${BASE_ORIGIN}/${code}${url}">`);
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
  if (navigationPaths.has(url) || logoDirectoryPaths.has(url)) return true;
  if (!/^\/(?:blog|emoji|logos)\//.test(url)) return false;
  if (!nestedRoutes) {
    const emoji = emojiCatalog().rows.map(row => row.url);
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
  const inEnglish = LANG_INFO[lang]?.inEnglish || new Intl.DisplayNames(lang, { type: 'language' }).of('en');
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

function localizedMirror(html, dictionary, url, code, closeMenu = dictionary.detailCloseAriaLabel) {
  const locale = new Intl.Locale(code);
  const { language, region } = locale.maximize();
  const translated = html
    .replace('<html lang="en"', `<html lang="${locale.baseName}"`)
    .replace("<script>window.__LANG__='en';</script>", localizedRuntime(code))
    .replace(/i18n-dict-(?:ru|en)\.min\.js/g, `i18n-dict-${code}.min.js`)
    .replace(/content="(?:ru_RU|en_US)"/g, `content="${language}_${region}"`)
    .replace(/((?:rel="canonical" href|property="og:url" content)="https:\/\/trace-logos\.ru)\/en\//g, `$1/${code}/`)
    .replace(/\balt="Logo /g, 'alt="Logotipo de ')
    .replace('aria-label="Закрыть меню"', `aria-label="${closeMenu}"`);
  return localizeSiteLinks(bakeI18n(withLocalizedAlternates(translated, url), dictionary), code)
    .replace('</head>', '  <link rel="stylesheet" href="/css/localized-links.css">\n</head>');
}

module.exports = {
  catalogPaths, mcpPath, blogPaths, sourceBlogPosts, sections, localizedRuntime, localizedHreflang,
  withLocalizedAlternates, localizeSiteLinks, localizedMirror, sitePageFile,
};
