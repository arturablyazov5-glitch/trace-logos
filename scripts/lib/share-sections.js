'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { BASE_ORIGIN, LANGS, escHtml } = require('./en-transform');
const { localized } = require('./emoji-collections');
const { logoDirectoryPaths } = require('./localized-logo-pages');
const { collections } = require('../../collections.json');
const root = path.resolve(__dirname, '../..');

const read = route => fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
const plain = text => text.replace(/&(?:nbsp|quot|apos|#39|amp|lt|gt);/g, entity => ({
  '&nbsp;': ' ', '&quot;': '"', '&apos;': "'", '&#39;': "'", '&amp;': '&', '&lt;': '<', '&gt;': '>',
})[entity]);
const imageFile = route => (route === '/' ? 'home' : route.slice(1, -1)).replaceAll('/', '-');

const brandRoutes = ['/logos/', ...logoDirectoryPaths, ...collections.map(c => '/collections/' + c.slug + '/')];

// Use only the same files that the directory actually shows. Thumbnails can
// differ from the primary artwork, especially in the widescreen collections.
function brandSample(route) {
  const sample = new Map();
  const pattern = /<a class="(?:card|logo-card)[^"]*"[^>]*>[\s\S]{0,255}?<img [^>]*src="([^"]+)"[^>]*alt="([^"]+)"/g;
  for (const [, src, alt] of read(route).matchAll(pattern)) {
    const link = new URL(src, BASE_ORIGIN + route);
    const file = decodeURIComponent(link.pathname);
    if (link.origin !== BASE_ORIGIN || !file.startsWith('/assets/logos/')) continue;
    sample.set(file, plain(alt.replace(/^(?:Логотип |Logo(?:tipo)? (?:de |da |do )?)/iu, '')));
    if (sample.size === 6) break;
  }
  if (!sample.size) throw new Error('Empty brand preview on ' + route);
  return sample;
}

function brandPanel(url, logos, asset) {
  const wide = logos.length > 4;
  const size = logos.length < 3 ? 218 : 176;
  const cells = logos.map(file => '<div class="art"><img src="' + asset(file) + '"></div>').join('');
  return '<style>main{display:grid;place-items:center;background:radial-gradient(ellipse at 50% 70%,#322953,#14131b 68%)}' +
    '.board{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:22px;width:1030px;transform:translateY(4px)}' +
    '.art{width:' + (wide ? 296 : logos.length < 3 ? 300 : 220) + 'px;height:' + (wide ? 184 : 260) + 'px;display:grid;place-items:center;' +
    'background:#181721;box-shadow:inset 0 0 0 2px #ffffff18;border-radius:32px}' +
    '.art.light{background:#f8f8fb}.art img{width:' + (size - 12) + 'px;height:' + (wide ? 132 : size - 12) +
    'px;object-fit:contain}.art.solid img{width:' + (wide ? 132 : size - 12) + 'px;border-radius:20%}' +
    '</style><main><div class="board">' + cells + '</div></main><footer>trace-logos.ru' + escHtml(url.slice(0, -1)) + '</footer>';
}

function* brandPreviews(asset) {
  for (const url of brandRoutes) {
    // The existing Russian collection covers have a dedicated design and copy.
    const langs = url.startsWith('/collections/') ? LANGS.slice(1) : LANGS;
    const pages = langs.map(lang => ({ lang, route: localized(lang, url) }));
    const first = brandSample(pages[0].route);
    const logos = [...first.keys()];
    for (const page of pages) {
      const current = page === pages[0] ? first : brandSample(page.route);
      if (!logos.every(file => current.has(file))) throw new Error('Brand selection differs: ' + page.route);
      page.label = new Intl.ListFormat(page.lang).format(logos.map(file => current.get(file)));
    }
    yield { file: imageFile(url) + '.png', content: brandPanel(url, logos, asset), pages };
  }
}

// Only replace a shared or untranslated preview. Keep purpose-made images
// in their original locale. Use the same localized title as the page itself.
const all = LANGS, mirrors = LANGS.slice(1), secondary = LANGS.slice(2);
const sections = [
  ['/', '😀', mirrors], ['/blog/', '✍️', all], ['/sitemap/', '🗺️', all], ['/mcp/', '💬', all],
  ['/developers/', '💻', ['ru', 'en']], ['/partnership/', '🤝', ['ru', 'en']],
  ['/terms/', '📄', ['ru', 'en']], ['/consent/', '📋', ['ru', 'en']],
  ['/tools/', '🛠️', mirrors],
  ['/tools/figma-plugins/plates-to-component/', '🧩', all],
  ['/tools/figma-plugins/trace-logos/', '🎨', all],
  ...Object.entries({
    'extensions/reviews-exporter': '⭐', 'extensions/tilda-helper': '🧰', 'extensions/taptop-helper': '⚙️',
    'extensions/trace-typograf': '📝', 'figma-plugins/typograf': '✒️', 'figma-plugins/photo-editor': '📷',
    'figma-plugins/clean-layers': '🧹', 'figma-plugins/style-scanner': '🔍', 'figma-plugins/pdf-to-svg': '📑',
  }).map(([slug, icon]) => ['/tools/' + slug + '/', icon, secondary]),
];

function* sectionPreviews(catalog, asset) {
  for (const [url, emoji, langs] of sections) {
    const art = asset(catalog.byChar.get(emoji).images[0].href);
    for (const lang of langs) {
      const route = localized(lang, url);
      const html = read(route);
      const meta = html.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
      if (!meta) throw new Error('Missing social title ' + route);
      const title = plain(meta).replace(/^Trace Logo['’]?s\s+[—·|]\s+|\s+[—·|]\s+Trace Logo['’]?s$/g, '')
        .replace(/^./u, first => first.toLocaleUpperCase(lang));
      const content = '<style>main{background:radial-gradient(circle at 81% 48%,#513982,#17151e 39%)}' +
        'h1{position:absolute;left:63px;top:50%;width:695px;transform:translateY(-50%);margin:0;font:720 80px/1.065 Inter,sans-serif;letter-spacing:-.043em;text-wrap:balance}' +
        'main img{position:absolute;right:82px;top:159px;width:310px;height:310px;object-fit:contain;filter:drop-shadow(0 18px 22px #09071142)}</style>' +
        '<main><h1>' + escHtml(title) + '</h1><img src="' + art + '"></main><footer>trace-logos.ru' + escHtml(route.slice(0, -1)) + '</footer>';
      yield { file: 'site-' + imageFile(url) + '-' + lang + '.png', content, pages: [{ route, lang, label: title + ' · Trace Logos' }] };
    }
  }
}

module.exports = { brandRoutes, brandPreviews, sectionPreviews };
