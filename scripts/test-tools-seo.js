const fs = require('fs');
const { findArticle } = require('./lib/blog-sources');
const assert = require('node:assert/strict');
const { pairFileFor } = require('./lib/en-landings');
const { routes, withRelatedTools } = require('./build-related-tools');
const { build } = require('./build-tools-hub');
const { translateToolsHub } = require('./lib/tools-hub-i18n');
const { loadDict, transformToEn } = require('./lib/en-transform');
const { englishUtility, utilityPaths, localizeSectionPage } = require('./lib/localized-collections-tools');
const { localizedMirror } = require('./lib/localized-site');
const dict = loadDict();
const read = file => fs.readFileSync(file, 'utf8');
const hub = build(read('tools/index.html'));
const enHub = build(transformToEn(translateToolsHub(hub), 'tools/index.html', dict.en), 'en');
const pages = new Map();
for (const lang of ['', 'en', 'es', 'pt-br']) {
  const local = (html, url) => localizedMirror(localizeSectionPage(html, url, lang), dict[lang], url, lang);
  const catalog = !lang ? hub : lang === 'en' ? enHub : local(enHub, '/tools/');
  const prefix = lang ? '/' + lang : '';
  const main = catalog.match(/<main\b[\s\S]*?<\/main>/)[0];
  assert(!/<h3[^>]*>\s*<a|class="ext-status"/.test(main), 'Use the card CTA for tool links');
  for (const match of main.matchAll(/<article [^>]*class="(?:ext-card|figma-feature)"[^>]*>([\s\S]*?)<\/article>/g)) {
    const href = match[1].match(/<a class="ext-btn" href="([^"]+)"/)?.[1];
    assert(href && !/^https?:/.test(href), 'Expected a local tool page on each product card');
  }
  for (const [slug, route] of routes) {
    const url = '/tools/' + route + '/';
    const target = prefix + url;
    assert(catalog.includes('href="' + (lang ? target : route + '/') + '"'), target);
    assert(catalog.includes('"url": "https://trace-logos.ru' + target + '"'), target + ' schema');
    const file = url.slice(1) + 'index.html';
    let html = read(file);
    if (lang && utilityPaths.has(url)) {
      const base = transformToEn(html, file, dict.en);
      html = lang === 'en' ? englishUtility(base, url) : local(base, url);
    } else if (lang && process.argv.includes('--source')) {
      const pair = pairFileFor(file);
      assert(pair, 'Missing English source for ' + file);
      const base = transformToEn(read(pair), file, dict.en);
      html = lang === 'en' ? base : local(base, url);
    } else if (lang) html = read(lang + '/' + file);
    const result = withRelatedTools(html, slug, lang);
    if (slug === 'logo-finder') {
      const brands = result.match(/<div class="lf-brands">([\s\S]*?)<\/div>/)?.[1] || '';
      const links = Array.from(brands.matchAll(/href="([^"]+)"/g), m => m[1]);
      assert.equal(new Set(links).size, 12, target + ' distinct brands');
      for (const href of links) assert(href.startsWith(prefix + '/logos/'), href);
      // The current finder uses four interactive examples, not download links.
      const examples = result.match(/<div class="lf-samples"[\s\S]*?<\/section>/)?.[0] || '';
      assert.deepEqual([...examples.matchAll(/name="lf-sample" value="([^"]+)"/g)].map(m => m[1]), ['svg', 'png', 'ico', 'full'], target);
      assert.equal((examples.match(/class="lf-example /g) || []).length, 4);
      assert(examples.includes('class="lf-curve"'), target + ' SVG example');
      const files = Array.from(examples.matchAll(/<img\b[^>]*src="([^"?]+)/g), m => m[1]);
      assert.equal(files.length, 3, target + ' raster, favicon and full logo examples');
      for (const src of files) assert(src.startsWith('/') && fs.existsSync(src.slice(1)), target + ' ' + src);
    }
    if (slug === 'favicon-generator') {
      for (const id of ['file', 'browse', 'download', 'search']) assert(result.includes('id="fv-' + id + '"'), target + ' ' + id);
      assert.equal((result.match(/data-theme="/g) || []).length, 2, target);
      assert(result.includes('/js/favicon-generator.min.js'), target);
    }
    if (lang && utilityPaths.has(url)) {
      const visible = result.replace(/<!--[\s\S]*?-->|<(script|style)[^>]*>[\s\S]*?<\/\1>|<[^>]*>/g, '');
      assert(!/[а-яё]/i.test(visible.replace(/Напомнить|Сообщение/g, '')), target + ' untranslated text: ' + visible.match(/.*[а-яё].*/ig)?.slice(0,3));
    }
    if (slug === 'edit-image' && (!lang || process.argv.includes('--source'))) {
      const heading = result.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1];
      assert(/\s<span>/.test(heading ?? ''), target + ' heading words run together');
    }
    assert.equal(withRelatedTools(result, slug, lang) === result, true, target + ' not stable');
    if (slug === 'ios-call-screen') {
      assert(!/RELATED_TOOLS:|id="related-tools"|<footer\b/.test(result), target + ' unexpected bottom content');
    } else {
      assert.equal(result.split('RELATED_TOOLS:START').length, 2);
    }
    const match = result.match(/<a data-tools-back[^>]*href="([^"]+)"/);
    const anchor = { 'trace-logos': 'figma-trace-logos', typograf: 'figma-typograf', 'pdf-to-svg': 'pdf-to-figma' }[slug] || slug;
    if (!lang || process.argv.includes('--source')) {
      assert.equal(match?.[1], prefix + '/tools/#' + anchor, target + ' catalog return');
      assert(main.includes('id="' + anchor + '"'), target + ' missing catalog anchor');
    }
    assert(result.includes('rel="canonical" href="https://trace-logos.ru' + target + '"'), target);
    for (const block of result.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(block[1]);
    pages.set(target, result);
  }
}
assert.equal(pages.size, routes.size * 4);
console.log('Tools SEO OK:', pages.size);
module.exports = pages;

const { blogTool, tasks } = require('./lib/blog-tools');
const { localizeSiteLinks } = require('./lib/localized-site');
for (const [, posts] of tasks) {
  for (const slug of posts) {
    assert(findArticle('blog/posts', slug), slug);
    for (const lang of ['ru', 'en', 'es', 'pt-br']) {
      const block = blogTool(slug, lang);
      const translated = lang === 'ru' ? block : transformToEn(block, 'blog/' + slug + '/index.html', dict[lang]);
      const link = ['es', 'pt-br'].includes(lang) ? localizeSiteLinks(translated, lang) : translated;
      const href = link.match(/href="([^"]+)"/)[1];
      assert(pages.has(href) && href.startsWith(lang === 'ru' ? '/tools/' : '/' + lang + '/tools/'), href);
    }
  }
}
