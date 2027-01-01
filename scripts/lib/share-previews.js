'use strict';
// A single language-neutral image per emoji group, with local descriptions.
// The downloadable files and the ImageObjects on individual cards stay intact.
const fs = require('node:fs');
const path = require('node:path');
const { BASE_ORIGIN, LANGS, escAttr, escHtml } = require('./en-transform');
const { emojiCatalog } = require('./emoji-catalog');
const { collectionIndex, hub, localized } = require('./emoji-collections');
const { versions, textStyles, colorPath } = require('./emoji-references');
const { sequencePath } = require('./emoji-sequences');
const { pageName } = require('./emoji-insights');
const { tools } = require('../../tools.json');
const { collections } = require('../../collections.json');
const { prepareMarks } = require('./share-logo');
const { brandPreviews, sectionPreviews } = require('./share-sections');

const root = path.resolve(__dirname, '../..');
const output = '/assets/og/share/';
const samples = {
  smileys: '😂 😍 😭 🤔 🥹 🥰 🤣',
  people: '🫶 👋 👍 🤝 🙌 🤞 👌',
  animals: '🦊 🐻 🐱 🐶 🦋 🦉 🐢',
  food: '🍔 🍟 ☕ 🍰 🍓 🍕 🥑',
  travel: '🌍 🚀 ✈️ 🏝️ 🚗 🗽 🚢',
  activities: '🏆 ⚽ 🎲 🥇 🎉 🎾 🎁',
  objects: '💡 🎧 📷 💎 🔑 💻 💰',
  symbols: '✅ 🔴 ➡️ ❌ 🔆 ✳️ ♻️',
  flags: '🏁 🇧🇷 🇯🇵 🏳️‍🌈 🇪🇸 🇷🇺 🏴‍☠️',
};

function emojiGroups() {
  const cat = emojiCatalog();
  const index = collectionIndex(cat);
  const pictures = [];
  function add(url, sample, variant = row => row.images[0]) {
    const rows = typeof sample === 'string' ? sample.split(' ').map(c => cat.byChar.get(c)) : sample;
    if (new Set(rows).size !== 7 || rows.some(row => !row || !variant(row))) throw new Error('Empty preview for ' + url);
    const images = rows.map(variant);
    const labels = LANGS.map(lang => new Intl.ListFormat(lang).format(rows.map(row => pageName(row, lang))));
    pictures.push({ url, file: url.slice(1, -1).replaceAll('/', '-') + '.png', images, labels });
  }
  add('/emoji/', '😍 🔥 🌿 🎉 🤍 👋 🌎');
  for (const [slug, rows] of cat.categories) {
    const group = samples[slug].split(' ').map(c => cat.byChar.get(c));
    if (!group.every(row => rows.includes(row))) throw new Error('Invalid sample for ' + slug);
    add('/emoji/' + slug + '/', group);
  }
  add(hub, '🤍 🐱 🌟 🚀 😀 ✅ 🍰');
  add(sequencePath, '🫶 🤍 🥺 💌 🥳 🙌 ✨');
  add(versions, '🫫 🫠 🥹 🤩 🫩 🫡 🫨');
  add(textStyles, '♥️ ✈️ ☀️ ☕ ☎️ ✏️ ⭐');
  add(colorPath, '🍓 🍊 🌞 🎨 🐸 🧢 🍇');
  for (const [slug, group] of index.groups) {
    const chosen = [];
    // Use the original provider selected by the collection, including SVG.
    // Where a set contains an entire platform, sample distinct categories.
    if (!group.set.chars) {
      for (const char of ['😀', '👋', '🐱', '🍔', '🚀', '❤️', '🎉']) {
        const row = group.items.find(item => item.char === char);
        if (row) chosen.push(row);
      }
    }
    for (const row of group.items) {
      if (chosen.length === 7) break;
      if (!chosen.includes(row)) chosen.push(row);
    }
    add(hub + slug + '/', chosen, group.variant);
  }
  return pictures;
}

function asset(href) {
  const mime = href.endsWith('.svg') ? 'image/svg+xml' : href.endsWith('.webp') ? 'image/webp' : 'image/png';
  return 'data:' + mime + ';base64,' + fs.readFileSync(path.join(root, href)).toString('base64');
}

function socialTags(html, file, label) {
  const src = BASE_ORIGIN + (file.startsWith('/') ? file : output + file);
  const alt = escAttr(label);
  const tags = [
    '<meta property="og:image" content="' + src + '">',
    '<meta property="og:image:alt" content="' + alt + '">',
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image" content="' + src + '">',
    '<meta name="twitter:image:alt" content="' + alt + '">',
  ];
  const headEnd = html.indexOf('</head>');
  const head = html.slice(0, headEnd)
    .replace(/^[ \t]*<meta [^>]+data-share="auto"[^>]*>\s*$/gm, '')
    .replace(/^[ \t]*<meta\s+(?:name|property)="(?:og:image(?::(?:type|alt|width|height))?|twitter:(?:image(?::alt)?|card))"[^>]*>\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n');
  if (headEnd < 0 || !head.includes('property="og:title"')) throw new Error('Missing metadata for ' + file);
  // Keep hand-authored social copy. Pages without Twitter fields inherit
  // the localized Open Graph text each time the site is generated.
  for (const field of ['title', 'description']) {
    if (head.includes('name="twitter:' + field + '"')) continue;
    const attr = head.match(new RegExp('<meta property="og:' + field + '" content="([^"]+)"'))?.[1];
    if (attr) tags.push('<meta name="twitter:' + field + '" content="' + attr + '" data-share="auto">');
  }
  if (!head.includes('property="og:locale"')) {
    const lang = html.match(/<html[^>]+lang="([^"]+)"/)?.[1]?.toLowerCase();
    const locale = { ru: 'ru_RU', en: 'en_US', es: 'es_ES', 'pt-br': 'pt_BR' }[lang];
    if (!locale) throw new Error('Missing language for ' + file);
    tags.push('<meta property="og:locale" content="' + locale + '" data-share="auto">');
  }
  return head.trimEnd() + '\n  ' + tags.join('\n  ') + '\n' + html.slice(headEnd);
}

function baseCss(font, latin) {
  return [
    '@font-face{font-family:Inter;src:url(data:font/woff2;base64,' + font + ')}',
    '@font-face{font-family:Inter;src:url(data:font/woff2;base64,' + latin + ');unicode-range:U+0000-024F}',
    'body{margin:0;width:1200px;height:630px;background:#15141b;color:#fff;overflow:hidden;font-family:Inter,sans-serif}',
    '.mark{position:absolute;display:flex;align-items:center;gap:12px;left:62px;top:48px;font-weight:650;font-size:30px;letter-spacing:-.05em}',
    '.mark img{width:50px;height:50px;border-radius:13px;border:1px solid #ffffff25}',
    '.emoji{position:absolute;filter:drop-shadow(0 14px 18px #09071148);object-fit:contain}',
    'main{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 52%,#503982 0%,#2c2145 37%,#17151f 76%)}',
    'footer{position:absolute;bottom:40px;left:68px;color:#c5bada;letter-spacing:-.02em;font-size:25px}',
  ].join('');
}

function emojiHtml({images, url}) {
  const points = [
    [600,309,361,0], [176,260,197,-9], [382,129,133,8], [319,442,175,10],
    [1025,341,201,11], [871,131,176,3], [827,497,136,-11],
  ];
  const group = images.map(({ href }, i) => {
    const [x, y, d, degrees] = points[i];
    return '<img class="emoji" width="' + d + '" height="' + d + '" style="left:' + (x-d/2) +
      'px;top:' + (y-d/2) + 'px;transform:rotate(' + degrees + 'deg)" src="' + asset(href) + '">';
  });
  return '<main>' + group.join('') + '</main><footer>trace-logos.ru' + url.slice(0,-1) + '</footer>';
}

function toolHtml(slug, title) {
  const tiles = {
    'compress-webp': ['drop-webp', '#154e43'], watermark: ['drop-watermark', '#352961'],
    'merge-pdf': ['drop-pdf', '#702641'], 'edit-image': ['drop-edit', '#214965'],
    'optimize-svg': ['drop-svg', '#503982'],
  };
  const lettering = {
    'favicon-generator': ['<img width="200" src="' + asset('/tools/favicon-generator/spark.svg') + '">', '#27295d'],
    'ios-call-screen': ['<svg width="200" height="200" viewBox="0 0 24 24"><path fill="white" d="M5 2h3l2 5-2 2c1 3 4 6 7 7l2-2 5 2v3c0 2-1 3-3 3C10 22 2 14 2 5c0-2 1-3 3-3Z"/></svg>', '#184e42', '#23954f'],
    typograph: ['<b style="font:italic 180px Georgia">Aa</b>', '#42234e', '#972469'],
    'logo-finder': ['<svg width="196" height="196" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.6"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6" stroke-linecap="round"/></svg>', '#332369', '#674bd8'],
  };
  const [tile, background] = tiles[slug] || lettering[slug];
  const art = tiles[slug] ? '<img width="518" src="' + asset('/tools/assets/directory/' + tile + '.svg') + '">' :
    '<div style="background:' + (lettering[slug][2] || '#272450') + '">' + tile + '</div>';
  return '<style>main{background:radial-gradient(circle at 79% 49%,' + background + ',#16141b 57%)}' +
    'h1{position:absolute;left:63px;top:50%;width:615px;transform:translateY(-50%);margin:0;font-size:80px;line-height:1.04;font-weight:720;letter-spacing:-.052em;text-wrap:balance}' +
    'aside{position:absolute;width:480px;right:32px;top:0;bottom:0;display:grid;place-content:center;filter:drop-shadow(0 26px 37px #0005)}' +
    'aside div{border-radius:76px;width:300px;height:300px;display:grid;place-content:center;box-shadow:inset 0 0 0 3px #ffffff18;transform:rotate(8deg)}</style>' +
    '<main><h1>' + escHtml(title) + '</h1><aside>' + art + '</aside></main><footer>trace-logos.ru/tools/' + slug + '</footer>';
}

async function makeShareCards(page, font, latin) {
  const head = '<!doctype html><meta charset="utf-8"><style>' + baseCss(font, latin) + '</style><body>';
  const mark = '<div class="mark"><img src="' + asset('/assets/logos/svgs/trace-logos.svg') + '">Trace Logos</div>';
  const saved = new Set();
  fs.mkdirSync(path.join(root, output), { recursive: true });
  async function render(file, content) {
    if (saved.has(file)) throw new Error('Duplicate social image ' + file);
    saved.add(file);
    await page.setContent(head + content + mark, { waitUntil: 'load' });
    if (content.includes('class="art"')) await page.evaluate(prepareMarks);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(img => img.decode()));
      const title = document.querySelector('h1');
      if (!title) return;
      for (let size = 80; title.scrollWidth > title.clientWidth || title.clientHeight > 332; size -= 2) {
        if (size < 38) throw new Error('Title does not fit: ' + title.textContent);
        title.style.fontSize = size + 'px';
      }
    });
    const data = await page.screenshot({ type: 'png' });
    const dest = path.join(root, output, file);
    if (!fs.existsSync(dest) || !fs.readFileSync(dest).equals(data)) fs.writeFileSync(dest, data);
  }
  function apply(route, file, label) {
    const dest = path.join(root, route, 'index.html');
    const original = fs.readFileSync(dest, 'utf8');
    const html = socialTags(original, file, label);
    if (html !== original) fs.writeFileSync(dest, html);
  }
  for (const entry of emojiGroups()) {
    await render(entry.file, emojiHtml(entry));
    for (const [i, lang] of LANGS.entries()) apply(localized(lang, entry.url), entry.file, entry.labels[i]);
  }
  for (const tool of tools) {
    const labels = [tool.label, tool.label_en, tool.label_es, tool.label_pt_br];
    for (const [i, lang] of LANGS.entries()) {
      const file = 'tool-' + tool.slug + '-' + lang + '.png';
      await render(file, toolHtml(tool.slug, labels[i]));
      apply(localized(lang, '/tools/' + tool.slug + '/'), file, labels[i] + ' · Trace Logos');
    }
  }
  for (const group of [...brandPreviews(asset), ...sectionPreviews(emojiCatalog(), asset)]) {
    await render(group.file, group.content);
    for (const { route, label } of group.pages) apply(route, group.file, label);
  }
  for (const { slug, h1 } of collections) {
    apply('/collections/' + slug + '/', '/assets/og/collection-' + slug + '.png', h1);
  }
  console.log('✓ ' + saved.size + ' social previews (1200×630)');
}
module.exports = { makeShareCards };
