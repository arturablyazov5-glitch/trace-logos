#!/usr/bin/env node
/**
 * Generates the static grids for /emoji/ and /en/emoji/ and category landings:
 *   emoji/<slug>/index.html     (RU)
 *   en/emoji/<slug>/index.html  (EN)
 *
 * Slug + per-emoji URLs come from emoji/_url-map.json (produced by
 * build-emoji-seo-pages.js) — single source of slug truth.
 *
 * JSON-LD: BreadcrumbList + CollectionPage + ItemList + FAQPage.
 *
 * Usage:
 *   node scripts/build-emoji-category-pages.js            # build all
 *   node scripts/build-emoji-category-pages.js --dry-run
 */

const fs   = require('fs');
const path = require('path');
const { loadTemplate } = require('./lib/render');
const { loadDict, bakeI18n, makePathsAbsolute, hreflangBlock, transformToEn } = require('./lib/en-transform');
const { buildStaticGrid } = require('./lib/static-grid');
const { emojiVariants, variantFormat } = require('./lib/emoji-variants');

const BASE_URL = 'https://trace-logos.ru';
const ROOT     = path.resolve(__dirname, '..');
const TEMPLATE = loadTemplate(path.join(ROOT, 'templates', 'emoji-category-page.html'));
const DRY_RUN  = process.argv.includes('--dry-run');
const EN       = loadDict().en;

const CATEGORIES = {
  'smileys-emotion': { slug: 'smileys',    name: 'Смайлы и эмоции',       nameEn: 'Smileys & Emotion',  icon: '😀' },
  'people-body':     { slug: 'people',     name: 'Люди и жесты',          nameEn: 'People & Body',      icon: '🧑' },
  'animals-nature':  { slug: 'animals',    name: 'Животные и природа',    nameEn: 'Animals & Nature',   icon: '🐶' },
  'food-drink':      { slug: 'food',       name: 'Еда и напитки',         nameEn: 'Food & Drink',       icon: '🍔' },
  'travel-places':   { slug: 'travel',     name: 'Путешествия и места',   nameEn: 'Travel & Places',    icon: '✈️' },
  'activities':      { slug: 'activities', name: 'Активности',            nameEn: 'Activities',         icon: '⚽' },
  'objects':         { slug: 'objects',    name: 'Предметы',              nameEn: 'Objects',            icon: '💡' },
  'symbols':         { slug: 'symbols',    name: 'Символы',               nameEn: 'Symbols',            icon: '❤️' },
  'flags':           { slug: 'flags',      name: 'Флаги',                 nameEn: 'Flags',              icon: '🏁' },
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function emojiChar(item) { return (item.tags || '').trim().split(/\s+/)[0] || ''; }

// Extract English name from tags: "<emoji> english name русское название"
function englishName(item) {
  const toks = (item.tags || '').trim().split(/\s+/).slice(1);
  return toks.filter(t => /[a-z]/i.test(t) && !/[а-яё]/i.test(t)).join(' ');
}

function buildCards(items, urlMap, lang = 'ru', names) {
  return items.map(item => {
    const pageUrl = urlMap[item.file];
    if (!pageUrl) return '';
    // The absolute-path pass runs in the EN context. The shared locale pass
    // resolves these English routes to their final language afterwards.
    const href = names ? '/en' + pageUrl : pageUrl.split('/').filter(Boolean).at(-1) + '/';
    const name = names?.[item.file] || (lang === 'en' ? (englishName(item) || item.name) : item.name);
    return `<a class="emoji-cat-card" href="${href}" title="${esc(name)}">
        <span class="emoji-cat-glyph" aria-hidden="true">${esc(emojiChar(item))}</span>
        <span class="emoji-cat-name">${esc(name)}</span>
      </a>`;
  }).filter(Boolean).join('\n      ');
}

function countFormats(items) {
  const counts = new Map();
  for (const item of items) {
    const formats = new Set(emojiVariants(item).map(variantFormat));
    for (const format of formats) counts.set(format, (counts.get(format) || 0) + 1);
  }
  return counts;
}

function categoryCopy(cat, count, formatCounts, lang) {
  const isEn = lang === 'en';
  const formats = new Intl.ListFormat(lang)
    .format([...formatCounts].map(([format, total]) => `${format} (${total})`));
  const summary = isEn
    ? `${count} emoji in the "${cat.nameEn}" category.`
    : `${count} эмодзи в категории «${cat.name}».`;
  const downloads = isEn
    ? `Available versions by emoji count — ${formats}.`
    : `Версии по количеству эмодзи — ${formats}.`;
  return {
    metaDesc: `${summary} ${downloads}`,
    lead: isEn
      ? `${summary} Open an emoji to copy the character or download a file. ${downloads}`
      : `${summary} Откройте карточку, чтобы скопировать символ или скачать файл. ${downloads}`,
  };
}

function buildFaqItems(cat, lang) {
  if (lang === 'en') {
    return [
      {
        q: `How do I copy an emoji from the "${cat.nameEn}" category?`,
        a: `Open the emoji page and click "Copy emoji" — the character will be ready to paste in any text, message or document.`,
      },
      {
        q: `How do I download an emoji image?`,
        a: `Open the emoji page and choose an available version. Downloads are free and require no sign-up.`,
      },
    ];
  }
  return [
    {
      q: `Как скопировать эмодзи из категории «${cat.name}»?`,
      a: `Откройте страницу нужного эмодзи и нажмите «Скопировать эмодзи» — символ вставится в любой текст, сообщение или документ.`,
    },
    {
      q: `Как скачать изображение эмодзи?`,
      a: `Откройте карточку эмодзи и выберите доступную версию. Скачивание бесплатно и без регистрации.`,
    },
  ];
}

function buildFaqSection(faq, lang = 'ru', title = lang === 'en' ? 'FAQ' : 'Частые вопросы') {
  const rows = faq.map(f =>
    `<details class="faq-item">
          <summary class="faq-q">${esc(f.q)}</summary>
          <p class="faq-a">${esc(f.a)}</p>
        </details>`).join('\n        ');
  return `
  <section class="faq-section" aria-labelledby="faq-title">
    <h2 id="faq-title" class="faq-title">${title}</h2>
    <div class="faq-list">
        ${rows}
    </div>
  </section>`;
}

function buildJsonLd(cat, fullUrl, description, items, urlMap, faq, lang, names, title) {
  const isEn = lang === 'en';
  const localeBase = lang === 'ru' ? BASE_URL : `${BASE_URL}/${lang}`;
  const list = items
    .map((it, i) => {
      const u = urlMap[it.file];
      const name = names?.[it.file] || (isEn ? (englishName(it) || it.name) : it.name);
      return u ? { "@type": "ListItem", "position": i + 1, "name": name, "url": localeBase + u } : null;
    })
    .filter(Boolean)
    .slice(0, 100);

  const graph = [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": `${localeBase}/` },
        { "@type": "ListItem", "position": 2,
          "name": lang === 'ru' ? "Эмодзи" : "Emoji",
          "item": `${localeBase}/emoji/` },
        { "@type": "ListItem", "position": 3, "name": isEn ? cat.nameEn : cat.name, "item": fullUrl },
      ],
    },
    {
      "@type": "CollectionPage",
      "name": title || (isEn ? `${cat.nameEn} emoji` : `Эмодзи — ${cat.name}`),
      "description": description,
      "url": fullUrl,
      "mainEntity": { "@type": "ItemList", "numberOfItems": items.length, "itemListElement": list },
    },
    {
      "@type": "FAQPage",
      "mainEntity": faq.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function renderTemplate(vars) {
  return TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in vars)) { console.warn(`Unknown placeholder {{${k}}}`); return ''; }
    return vars[k];
  });
}

function buildCatalogs(sections, urlMap) {
  const sourcePath = 'emoji/index.html';
  const source = fs.readFileSync(path.join(ROOT, sourcePath), 'utf8');
  const markers = /(<!-- EMOJI_GRID:START -->)[\s\S]*?(<!-- EMOJI_GRID:END -->)/;
  if (!markers.test(source)) throw new Error(`Missing emoji grid markers in ${sourcePath}`);

  for (const lang of ['ru', 'en']) {
    const isEn = lang === 'en';
    const grid = buildStaticGrid(sections.map(({ base, cat, data, items }) => ({
      label: isEn ? (data.section_en || cat.nameEn) : data.section,
      titleHref: `${cat.slug}/`,
      titleAttrs: `data-emoji-category="${base}"`,
      items: isEn ? items.map(item => {
        const en = /[а-яё]/i.test(item.name) ? englishName(item) : item.name;
        const name = en ? en[0].toUpperCase() + en.slice(1) : item.name;
        return { ...item, name_en: item.name_en || name };
      }) : items,
    })), {
      assetBase: '../',
      assetSection: 'emoji',
      hrefFor: item => urlMap[item.file]?.slice('/emoji/'.length),
      lang,
    });
    if (!grid) throw new Error('Empty emoji catalog grid');
    const html = source.replace(markers, (_, start, end) => `${start}\n${grid}\n        ${end}`);
    const relative = isEn ? `en/${sourcePath}` : sourcePath;
    fs.writeFileSync(path.join(ROOT, relative), isEn ? transformToEn(html, sourcePath, EN) : html, 'utf8');
    console.log(`✓ ${relative} — static emoji grid`);
  }
}

// Apply EN chrome: absolute asset paths + lang=en + __LANG__ + og:locale
function applyEnChrome(html, catSlug) {
  html = makePathsAbsolute(html, `emoji/${catSlug}/index.html`);
  html = html.replace(/<html(\s+lang="[^"]*")?(\s*)>/, (m, _l, sp) => `<html lang="en"${sp || ' '}>`);
  html = html.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n  <script>window.__LANG__='en';</script>`);
  html = html.replace(/content="ru_RU"/, 'content="en_US"');
  return html;
}

const LOCALIZED_COPY = {
  es: {
    summary: (count, name) => `${count} emojis en la categoría «${name}».`,
    formats: formats => `Versiones disponibles y número de emojis: ${formats}.`,
    open: 'Abre una ficha para copiar el símbolo o descargar un archivo.',
    action: 'copiar y descargar',
    catalog: count => `${count} emojis en el catálogo`,
    faq: [
      ['¿Cómo copio un emoji de esta categoría?', 'Abre la ficha y pulsa «Copiar emoji». Luego puedes pegar el símbolo en un mensaje o documento.'],
      ['¿Cómo descargo la imagen de un emoji?', 'Abre la ficha y elige una de las versiones disponibles. La descarga es gratuita y no requiere registro.'],
    ],
  },
  'pt-br': {
    summary: (count, name) => `${count} emojis na categoria «${name}».`,
    formats: formats => `Versões disponíveis e quantidade de emojis: ${formats}.`,
    open: 'Abra a página de um emoji para copiar o símbolo ou baixar um arquivo.',
    action: 'copiar e baixar',
    catalog: count => `${count} emojis no catálogo`,
    faq: [
      ['Como copiar um emoji desta categoria?', 'Abra a página e clique em “Copiar emoji”. Depois, cole o símbolo em uma mensagem ou documento.'],
      ['Como baixar a imagem de um emoji?', 'Abra a página do emoji e escolha uma das versões disponíveis. O download é gratuito e não exige cadastro.'],
    ],
  },
};

function localizedEmojiCategories(dictionary, lang) {
  const names = require(`../emoji/names-${lang}.json`);
  const urlMap = require('../emoji/_url-map.json');
  const copy = LOCALIZED_COPY[lang];
  const emojiCount = Object.keys(urlMap).length;
  const faq = copy.faq.map(([q, a]) => ({ q, a }));
  return Object.entries(CATEGORIES).map(([base, cat]) => {
    const { items: source } = require(`../emoji/categories/${base}.json`);
    const items = source.filter(item => urlMap[item.file]);
    const name = dictionary[`sitemapEmoji_${cat.slug}`];
    const title = `Emoji: ${name}`;
    const url = `/emoji/${cat.slug}/`;
    const fullUrl = `${BASE_URL}/${lang}${url}`;
    const summary = copy.summary(items.length, name);
    const formats = copy.formats(new Intl.ListFormat(lang)
      .format([...countFormats(items)].map(([format, count]) => `${format} (${count})`)));
    const description = `${summary} ${formats}`;
    const html = renderTemplate({
      REL: '../../', HOME_REL: '/en/', DATA_BASE: '/',
      BREADCRUMB_EMOJI: dictionary.breadcrumbEmoji,
      TITLE: esc(`${title} — ${copy.action} · Trace Logo's`),
      META_DESC: esc(description),
      CANONICAL_URL: fullUrl,
      HREFLANG_TAGS: hreflangBlock(BASE_URL + url, BASE_URL + '/en' + url),
      OG_TITLE: esc(title),
      OG_DESC: esc(description),
      OG_IMAGE: `${BASE_URL}/favicon-512.png`,
      JSON_LD: buildJsonLd({ ...cat, name }, fullUrl, description, items, urlMap, faq, lang, names, title),
      CATEGORY_ICON: cat.icon,
      CATEGORY_NAME: esc(name),
      H1: esc(title),
      LEAD: esc(`${summary} ${copy.open} ${formats}`),
      CARDS: buildCards(items, urlMap, lang, names),
      EMOJI_CAT_CTA_TITLE: esc(copy.catalog(emojiCount)),
      EMOJI_CAT_CTA_SUB: 'Apple, Google &amp; Microsoft',
      EMOJI_CAT_OPEN: esc(dictionary.navAllEmoji),
      FAQ_SECTION: buildFaqSection(faq, lang, esc(dictionary.faqTitle)),
    });
    return [url, applyEnChrome(html, cat.slug)];
  });
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', 'manifest.json'), 'utf8'));
  let urlMap = {};
  try { urlMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', '_url-map.json'), 'utf8')); }
  catch { console.error('✗ emoji/_url-map.json not found — run build-emoji-seo-pages.js first'); process.exit(1); }

  const rel = '../../';
  let written = 0;
  const sections = [];

  for (const catRef of manifest.categories) {
    const base = path.basename(catRef.file, '.json');
    const cat  = CATEGORIES[base];
    if (!cat) { console.warn(`⚠ no mapping for ${base}`); continue; }

    const data  = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', catRef.file), 'utf8'));
    const items = (data.items || []).filter(i => i.file && urlMap[i.file]);
    sections.push({ base, cat, data, items });
    const fullUrlRu = `${BASE_URL}/emoji/${cat.slug}/`;
    const fullUrlEn = `${BASE_URL}/en/emoji/${cat.slug}/`;

    if (DRY_RUN) {
      console.log(`emoji/${cat.slug}/index.html  (${items.length} emoji)`);
      console.log(`en/emoji/${cat.slug}/index.html  (${items.length} emoji)`);
      continue;
    }

    const formatCounts = countFormats(items);

    // ── RU page ──
    const faqRu = buildFaqItems(cat, 'ru');
    const { metaDesc: metaDescRu, lead: leadRu } = categoryCopy(cat, items.length, formatCounts, 'ru');

    const htmlRu = renderTemplate({
      REL: rel, HOME_REL: rel, DATA_BASE: rel,
      BREADCRUMB_EMOJI: 'Эмодзи',
      TITLE: `Эмодзи — ${cat.name}: копировать и скачать · Trace Logo's`,
      META_DESC: esc(metaDescRu),
      CANONICAL_URL: fullUrlRu,
      HREFLANG_TAGS: hreflangBlock(fullUrlRu, fullUrlEn),
      OG_TITLE: esc(`Эмодзи — ${cat.name}`),
      OG_DESC: esc(metaDescRu),
      OG_IMAGE: `${BASE_URL}/favicon-512.png`,
      JSON_LD: buildJsonLd(cat, fullUrlRu, metaDescRu, items, urlMap, faqRu, 'ru'),
      CATEGORY_ICON: cat.icon,
      CATEGORY_NAME: esc(cat.name),
      H1: esc(`Эмодзи: ${cat.name}`),
      LEAD: esc(leadRu),
      CARDS: buildCards(items, urlMap, 'ru'),
      EMOJI_CAT_CTA_TITLE: '1918 эмодзи в каталоге',
      EMOJI_CAT_CTA_SUB: 'Apple, Google и Microsoft — поиск на русском',
      EMOJI_CAT_OPEN: 'Открыть каталог',
      FAQ_SECTION: buildFaqSection(faqRu, 'ru'),
    });

    const outRu = path.join(ROOT, 'emoji', cat.slug, 'index.html');
    fs.mkdirSync(path.dirname(outRu), { recursive: true });
    fs.writeFileSync(outRu, htmlRu, 'utf8');
    written++;

    // ── EN page ──
    const faqEn = buildFaqItems(cat, 'en');
    const { metaDesc: metaDescEn, lead: leadEn } = categoryCopy(cat, items.length, formatCounts, 'en');

    let htmlEn = renderTemplate({
      REL: rel, HOME_REL: '/en/', DATA_BASE: '/',
      BREADCRUMB_EMOJI: 'Emoji',
      TITLE: `${cat.nameEn} Emoji — copy and download · Trace Logo's`,
      META_DESC: esc(metaDescEn),
      CANONICAL_URL: fullUrlEn,
      HREFLANG_TAGS: hreflangBlock(fullUrlRu, fullUrlEn),
      OG_TITLE: esc(`${cat.nameEn} emoji`),
      OG_DESC: esc(metaDescEn),
      OG_IMAGE: `${BASE_URL}/favicon-512.png`,
      JSON_LD: buildJsonLd(cat, fullUrlEn, metaDescEn, items, urlMap, faqEn, 'en'),
      CATEGORY_ICON: cat.icon,
      CATEGORY_NAME: esc(cat.nameEn),
      H1: esc(`${cat.nameEn} emoji`),
      LEAD: esc(leadEn),
      CARDS: buildCards(items, urlMap, 'en'),
      EMOJI_CAT_CTA_TITLE: '1918 emoji in the catalog',
      EMOJI_CAT_CTA_SUB: esc('Apple, Google & Microsoft'),
      EMOJI_CAT_OPEN: 'Open catalog',
      FAQ_SECTION: buildFaqSection(faqEn, 'en'),
    });
    htmlEn = bakeI18n(htmlEn, EN);
    htmlEn = applyEnChrome(htmlEn, cat.slug);

    const outEn = path.join(ROOT, 'en', 'emoji', cat.slug, 'index.html');
    fs.mkdirSync(path.dirname(outEn), { recursive: true });
    fs.writeFileSync(outEn, htmlEn, 'utf8');
    written++;
  }

  if (DRY_RUN) console.log('\nWould generate static grids for /emoji/ and /en/emoji/.');
  else {
    buildCatalogs(sections, urlMap);
    console.log(`✓ Emoji category pages: ${written} (RU + EN)`);
  }
}

module.exports = { emojiCategoryPaths: Object.values(CATEGORIES).map(({ slug }) => `/emoji/${slug}/`), localizedEmojiCategories };

if (require.main === module) main();
