#!/usr/bin/env node
/**
 * Generates per-emoji SEO pages: emoji/<category>/<slug>/index.html
 *
 * Source of truth:
 *   templates/emoji-seo-page.html
 *   emoji/manifest.json + emoji/categories/*.json + emoji/meanings.json
 *   assets/emoji/pngs|svgs/<vendor>/<slug>_<codepoints>.<ext>
 *
 * URL:  /emoji/<category-slug>/<emoji-slug>/   (e.g. /emoji/smileys/grinning-face/)
 * Slug: filename basename without the trailing _<codepoints> (deduped within a category).
 * JSON-LD: BreadcrumbList + ImageObject + FAQPage.
 *
 * Also emits emoji/_urls.json (for build-sitemap.js) and
 * emoji/_url-map.json (file → page URL, for build-emoji-json.js).
 *
 * Usage:
 *   node scripts/build-emoji-seo-pages.js            # build all
 *   node scripts/build-emoji-seo-pages.js --dry-run  # preview
 */

const fs   = require('fs');
const path = require('path');
const { loadTemplate } = require('./lib/render');
const { encodeUrlPath } = require('./lib/url-path');
const { loadDict, bakeI18n } = require('./lib/en-transform');
const { assetExt, emojiVariants, variantFormat } = require('./lib/emoji-variants');
const { LOCALIZED_EMOJI_LOCALES } = require('./lib/emoji-seo-locales');
const { localizedRuntime, localizedHreflang, localizeSiteLinks } = require('./lib/localized-site');

const BASE_URL = 'https://trace-logos.ru';
const ROOT     = path.resolve(__dirname, '..');
const TEMPLATE = loadTemplate(path.join(ROOT, 'templates', 'emoji-seo-page.html'));
const PAGE_NOTES = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', 'page-notes.json'), 'utf8'));
const DRY_RUN  = process.argv.includes('--dry-run');
const DICT     = loadDict();
const LOCALES  = Object.entries(LOCALIZED_EMOJI_LOCALES);
const LANGS    = ['ru', 'en', ...LOCALES.map(([lang]) => lang)];
const NAMES    = Object.fromEntries(LOCALES.map(([lang]) => [
  lang, require(`../emoji/names-${lang}.json`),
]));

// category file basename → { slug (URL), name (RU), nameEn (EN) }
const CATEGORIES = {
  'smileys-emotion': { slug: 'smileys',    name: 'Смайлы и эмоции',       nameEn: 'Smileys & Emotion' },
  'people-body':     { slug: 'people',     name: 'Люди и жесты',           nameEn: 'People & Body' },
  'animals-nature':  { slug: 'animals',    name: 'Животные и природа',     nameEn: 'Animals & Nature' },
  'food-drink':      { slug: 'food',       name: 'Еда и напитки',          nameEn: 'Food & Drink' },
  'travel-places':   { slug: 'travel',     name: 'Путешествия и места',    nameEn: 'Travel & Places' },
  'activities':      { slug: 'activities', name: 'Активности',             nameEn: 'Activities' },
  'objects':         { slug: 'objects',    name: 'Предметы',               nameEn: 'Objects' },
  'symbols':         { slug: 'symbols',    name: 'Символы',                nameEn: 'Symbols' },
  'flags':           { slug: 'flags',      name: 'Флаги',                  nameEn: 'Flags' },
};

const CATEGORY_ICONS = {
  smileys: '😀', people: '🧑', animals: '🐶', food: '🍔', travel: '✈️',
  activities: '⚽', objects: '💡', symbols: '❤️', flags: '🏁',
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const DL_ICON   = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
const COPY_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ZIP_ICON  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><rect x="1" y="3" width="22" height="5" rx="1"/><path d="M10 12h4"/></svg>`;

function fileSize(relPath, lang = 'ru') {
  try {
    const { size } = fs.statSync(path.join(ROOT, 'assets', 'emoji', relPath));
    if (size < 1000) return lang === 'ru' ? `${size} Б` : `${size} B`;
    const kb = size / 1024;
    const unit = lang === 'ru' ? 'КБ' : 'KB';
    return kb < 100 ? `${kb.toFixed(1)} ${unit}` : `${Math.round(kb)} ${unit}`;
  } catch { return ''; }
}

// "apple/grinning-face_1f600.png" → { slug:"grinning-face", codes:["1f600"] }
function parseFile(file) {
  const base = (file || '').split('/').pop().replace(/\.[^.]+$/, '');
  const us = base.lastIndexOf('_');
  if (us === -1) return { slug: base, codes: [] };
  const slug = base.slice(0, us);
  const codes = base.slice(us + 1).split('-').filter(Boolean);
  return { slug, codes };
}

function codepointsLabel(codes) {
  return codes.map(c => 'U+' + c.toUpperCase()).join(' ');
}

// First whitespace-token of tags is the emoji character (per data convention).
function emojiChar(item) {
  return (item.tags || '').trim().split(/\s+/)[0] || '';
}

// tags = "<char> english name русское название" → english name (middle, latin words)
function englishName(item) {
  const toks = (item.tags || '').trim().split(/\s+/).slice(1);
  const en = toks.filter(t => /[a-z]/i.test(t) && !/[а-яё]/i.test(t));
  return en.join(' ');
}

function assetUrlRel(file, rel) {
  const ext = assetExt(file);
  return `${rel}assets/emoji/${ext === 'svg' ? 'svgs' : 'pngs'}/${encodeUrlPath(file)}`;
}
function assetUrlAbs(file) {
  const ext = assetExt(file);
  return `${BASE_URL}/assets/emoji/${ext === 'svg' ? 'svgs' : 'pngs'}/${encodeUrlPath(file)}`;
}

function buildVariantCards(variants, name, rel, lang) {
  return variants.map(({ label, file, ext }, i) => {
    const src = assetUrlRel(file, rel);
    const subdir = ext === 'svg' ? 'svgs' : 'pngs';
    const size = fileSize(`${subdir}/${file}`, lang);
    const filename = path.basename(file);
    const format = ext.toUpperCase();
    return `<div class="evar-card${i === 0 ? ' active' : ''}" data-src="${src}" data-label="${esc(label)}" data-ext="${esc(format)}" data-size="${esc(size)}" data-filename="${esc(filename)}" data-vendor="${esc(label)}">
            <span class="evar-preview"><img src="${src}" alt="${esc(`${name} — ${label}`)}" width="48" height="48" loading="lazy"></span>
            <span class="evar-label">${esc(label)} · ${format}</span>
          </div>`;
  }).join('\n          ');
}

function buildDownloadButtons(item, variants, rel, lang) {
  const char = emojiChar(item);
  const copyBtn = `<button class="btn btn-primary" id="btn-copy-char" type="button" data-char="${esc(char)}">${COPY_ICON} <span id="btn-copy-lbl" data-label="copyEmojiPage">Скопировать эмодзи</span></button>`;

  // Initial state — Apple (first variant)
  const { ext, label, file } = variants[0];
  const subdir   = ext === 'svg' ? 'svgs' : 'pngs';
  const size     = fileSize(`${subdir}/${file}`, lang);
  const sizeSpan = size ? ` <span class="btn-size">${size}</span>` : '';
  const filename = path.basename(file);
  const dlBtn = `<a class="btn btn-secondary" id="btn-dl" href="${assetUrlRel(file, rel)}" download="${esc(filename)}">${DL_ICON} <span id="btn-dl-lbl">${ext.toUpperCase()} (${esc(label)})</span>${sizeSpan}</a>`;

  const zipBtn = variants.length > 1
    ? `<button class="btn btn-zip" id="btn-zip" type="button">${ZIP_ICON} <span id="btn-zip-label" data-label="dlZipAll">Скачать всё (.zip)</span><span class="btn-progress" id="btn-zip-progress"></span></button>`
    : '';

  return [copyBtn, dlBtn, zipBtn].filter(Boolean).join('\n          ');
}

function buildEmojiPageData(variants, rel) {
  const { file: primary } = variants[0];
  // The paths include the vendor directory. Apple and Google use the same basenames.
  const zipFiles = variants.map(({ file }) => ({ url: assetUrlRel(file, rel), name: file }));
  const zipName = `${path.basename(primary, path.extname(primary))}.zip`;
  return `window.__EMOJI_PAGE__ = ${JSON.stringify({ zipName, zipFiles }, null, 2).replace(/</g, '\\u003c')};`;
}

function buildFaqItems(name, char, formats, lang) {
  if (LOCALIZED_EMOJI_LOCALES[lang]) return LOCALIZED_EMOJI_LOCALES[lang].faq(name, char, formats);
  if (lang === 'en') {
    return [
      {
        q: `How do I copy the ${name} emoji?`,
        a: `Click "Copy emoji" on this page and paste ${char} into your message or document.`,
      },
      {
        q: `Which versions of the ${name} emoji can I download?`,
        a: `This page offers ${formats}. Downloads are free and require no sign-up.`,
      },
    ];
  }
  return [
    {
      q: `Как скопировать эмодзи «${name}»?`,
      a: `Нажмите «Скопировать эмодзи» и вставьте ${char} в сообщение или документ.`,
    },
    {
      q: `Какие версии эмодзи «${name}» можно скачать?`,
      a: `На этой странице доступны ${formats}. Скачивание бесплатно и без регистрации.`,
    },
  ];
}

function buildFaqSection(faq, lang) {
  const title = LOCALIZED_EMOJI_LOCALES[lang]?.faqTitle ?? (lang === 'en' ? 'Frequently asked questions' : 'Частые вопросы');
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

function buildJsonLd(item, displayName, catName, catSlug, fullUrl, faq, lang) {
  const isEn = lang === 'en';
  const char = emojiChar(item);
  const locale = LOCALIZED_EMOJI_LOCALES[lang];
  const homeBase = lang === 'ru' ? `${BASE_URL}/` : `${BASE_URL}/${lang}/`;
  const emojiLabel  = locale?.emoji ?? (isEn ? 'Emoji' : 'Эмодзи');
  const emojiBase   = `${homeBase}emoji/`;
  const catBase     = `${emojiBase}${catSlug}/`;
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": homeBase },
      { "@type": "ListItem", "position": 2, "name": emojiLabel,     "item": emojiBase },
      { "@type": "ListItem", "position": 3, "name": catName,        "item": catBase },
      { "@type": "ListItem", "position": 4, "name": displayName,    "item": fullUrl },
    ],
  };
  const format = assetExt(item.file).toUpperCase();
  const imageObj = {
    "@type": "ImageObject",
    "name": locale?.title(displayName) ?? (isEn ? `${displayName} Emoji` : `Эмодзи ${item.name}`),
    "description": locale?.imageDescription(displayName, char, format) ?? (isEn
      ? `${displayName} ${char} emoji in PNG (Apple)`
      : `Эмодзи ${item.name} ${char} в PNG (Apple)`),
    "contentUrl": assetUrlAbs(item.file),
    "encodingFormat": assetExt(item.file) === 'svg' ? 'image/svg+xml' : 'image/png',
  };
  const faqPage = {
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [breadcrumb, imageObj, faqPage] }, null, 2);
}

function buildPage(item, cat, slug, meaning, lang) {
  const isEn    = lang === 'en';
  const locale  = LOCALIZED_EMOJI_LOCALES[lang];
  const rel     = locale ? '/' : isEn ? '../../../../' : '../../../';
  const homeRel = lang === 'ru' ? rel : `/${lang}/`;
  const catSlug = cat.slug;
  const pagePath = `/emoji/${catSlug}/${slug}/`;
  const note = PAGE_NOTES[lang === 'ru' ? pagePath : `/${lang}${pagePath}`];
  const fullUrl = lang === 'ru' ? BASE_URL + pagePath : `${BASE_URL}/${lang}${pagePath}`;
  const char    = emojiChar(item);
  const en      = englishName(item);
  const displayName = locale ? NAMES[lang][item.file] : isEn ? (en || item.name) : item.name;
  const { codes } = parseFile(item.file);
  const codesLabel = codepointsLabel(codes) || '—';
  const catName = locale ? DICT[lang][`sitemapEmoji_${catSlug}`] : isEn ? cat.nameEn : cat.name;
  const variants = emojiVariants(item);
  const formats = new Intl.ListFormat(lang).format(variants.map(variantFormat));
  const primaryFormat = variants[0].ext.toUpperCase();
  const faq = buildFaqItems(displayName, char, formats, lang);
  const heading = locale?.title(displayName) ?? (isEn ? `${displayName} Emoji` : `Эмодзи ${displayName}`);
  const titleLead = locale ? `${heading} ${char}` : isEn ? `${displayName} ${char} emoji` : `Эмодзи ${displayName} ${char}`;
  const titleAction = locale?.titleAction(meaning, primaryFormat) ?? (isEn
    ? `${meaning ? 'meaning' : 'copy'}, download ${primaryFormat}`
    : `${meaning ? 'значение' : 'копировать'}, скачать ${primaryFormat}`);
  const title = `${titleLead} — ${titleAction}`;
  const metaLead = meaning ? `${titleLead}. ${meaning}` : `${titleLead}.`;
  const metaAction = locale?.metaAction(formats) ?? (isEn
    ? `Copy the symbol or download ${formats}.`
    : `Скопируйте символ или скачайте ${formats}.`);
  const metaDesc = `${metaLead} ${metaAction}`;

  const enRow = en && !isEn
    ? `<div class="meta-row"><span class="meta-key">${locale?.english ?? "English"}</span><span class="meta-val">${esc(en)}</span></div>`
    : '';

  const vars = {
    LANG_ATTR:      locale?.htmlLang ?? lang,
    LANG_SCRIPT:    locale ? localizedRuntime(lang) : isEn ? `<script>window.__LANG__='en';</script>\n` : '',
    REL:            rel,
    HOME_REL:       homeRel,
    DATA_BASE:      isEn ? '/' : rel,
    TITLE:          esc(`${title} · Trace Logo's`),
    META_DESC:      esc(metaDesc),
    CANONICAL_URL:  fullUrl,
    HREFLANG_TAGS:  localizedHreflang(pagePath),
    OG_TITLE:       esc(title),
    OG_DESC:        esc(metaDesc),
    OG_IMAGE:       assetUrlAbs(item.file),
    OG_LOCALE:      locale?.ogLocale ?? (isEn ? 'en_US' : 'ru_RU'),
    JSON_LD:        buildJsonLd(item, displayName, catName, catSlug, fullUrl, faq, lang),
    LABEL_EMOJI_CRUMB: locale?.emoji ?? (isEn ? 'Emoji' : 'Эмодзи'),
    LABEL_DOWNLOAD:    locale?.download ?? (isEn ? 'Download & Copy' : 'Скачать и копировать'),
    LABEL_VARIANTS:    locale?.variants ?? (isEn ? 'Variants' : 'Варианты'),
    LABEL_SYMBOL:      locale?.symbol ?? (isEn ? 'Symbol' : 'Символ'),
    LABEL_UNICODE:     'Unicode',
    LABEL_CATEGORY:    locale?.category ?? (isEn ? 'Category' : 'Категория'),
    CATALOG_CTA_TITLE: locale?.catalogTitle(Object.keys(NAMES[lang]).length) ?? (isEn ? '1918 emoji in the catalog' : '1918 эмодзи в каталоге'),
    CATALOG_CTA_SUB:   locale?.catalogSub ?? (isEn ? 'Apple, Google and Microsoft — search in English' : 'Apple, Google и Microsoft — поиск на русском'),
    LABEL_OPEN_CATALOG: locale?.openCatalog ?? (isEn ? 'Open catalog' : 'Открыть каталог'),
    BREADCRUMB_CAT:       esc(catName),
    BREADCRUMB_CAT_SLUG:  catSlug,
    BREADCRUMB_CURRENT:   esc(displayName),
    CATEGORY_ICON:  CATEGORY_ICONS[catSlug] || '🙂',
    CATEGORY_NAME:  esc(catName),
    EMOJI_CHAR:     esc(char),
    PREVIEW_SRC:    assetUrlRel(item.file, rel),
    PREVIEW_ALT:    esc(heading),
    H1:             esc(note?.heading || heading),
    EMOJI_DESC:     esc(note?.lead || meaning || `${char} ${displayName}${en && lang === 'ru' ? ` · ${en}` : ''}`),
    EMOJI_NOTE:     note?.related
      ? `\n        <p class="logo-desc">${esc(note.related.text)} ${note.related.links.map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join(' · ')}</p>`
      : '',
    DOWNLOAD_BUTTONS:  buildDownloadButtons(item, variants, rel, lang),
    VARIANT_CARDS:     buildVariantCards(variants, displayName, rel, lang),
    EMOJI_PAGE_DATA:   buildEmojiPageData(variants, rel),
    CODEPOINTS:     esc(codesLabel),
    EN_ROW:         enRow,
    FAQ_SECTION:    buildFaqSection(faq, lang),
  };

  return TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in vars)) { console.warn(`Unknown placeholder {{${k}}}`); return ''; }
    return vars[k];
  });
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', 'manifest.json'), 'utf8'));
  const meanings = new Map(Object.entries(JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', 'meanings.json'), 'utf8'))));
  const resolvedMeanings = new Set();
  const builtUrls = [];
  const urlMap = {};   // item.file (globally unique) → page URL — shared with build-emoji-json.js
  let written = 0, skipped = 0;

  for (const catRef of manifest.categories) {
    const base = path.basename(catRef.file, '.json');
    const cat  = CATEGORIES[base];
    if (!cat) { console.warn(`⚠ no slug mapping for ${base} — skipped`); continue; }

    const data  = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', catRef.file), 'utf8'));
    const items = data.items || [];
    const usedSlugs = new Set();

    for (const item of items) {
      if (!item.file) { skipped++; continue; }
      let { slug, codes } = parseFile(item.file);
      if (!slug) { skipped++; continue; }
      if (usedSlugs.has(slug)) slug = slug + '-' + codes.join('-');   // dedupe collisions
      usedSlugs.add(slug);

      const url = `/emoji/${cat.slug}/${slug}/`;
      builtUrls.push(url);
      urlMap[item.file] = url;
      const meaningKey = `${cat.slug}/${slug}`;
      const meaning = meanings.get(meaningKey);
      if (meanings.has(meaningKey)) {
        for (const lang of LANGS) {
          if (!meaning?.[lang]?.trim()) throw new Error(`Missing ${lang} emoji meaning for ${url}`);
        }
        resolvedMeanings.add(meaningKey);
      }

      for (const [lang] of LOCALES) {
        if (!NAMES[lang][item.file]?.trim()) throw new Error(`Missing ${lang} emoji name for ${url}`);
      }
      if (DRY_RUN) continue;

      for (const lang of LANGS) {
        let html = buildPage(item, cat, slug, meaning?.[lang], lang);
        if (lang !== 'ru') {
          html = bakeI18n(html, DICT[lang]).replace('i18n-dict-ru.min.js', `i18n-dict-${lang}.min.js`);
        }
        if (LOCALIZED_EMOJI_LOCALES[lang]) {
          html = localizeSiteLinks(html, lang)
            .replace('</head>', '  <link rel="stylesheet" href="/css/localized-links.css">\n</head>');
        }
        const outPath = path.join(ROOT, lang === 'ru' ? '' : lang, 'emoji', cat.slug, slug, 'index.html');
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        const prev = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
        if (prev !== html) { fs.writeFileSync(outPath, html, 'utf8'); written++; }
      }
    }
  }

  for (const key of meanings.keys()) {
    if (!resolvedMeanings.has(key)) throw new Error(`Emoji meaning has no matching card: ${key}`);
  }

  if (DRY_RUN) {
    console.log(`Dry run: ${builtUrls.length * LANGS.length} emoji pages would be generated.`);
    return;
  }

  console.log(`✓ Emoji pages written: ${written}  (total ${builtUrls.length * LANGS.length}, skipped ${skipped})`);

  // Emit URL list for the sitemap builder + file→url map for build-emoji-json.js.
  fs.writeFileSync(path.join(ROOT, 'emoji', '_urls.json'), JSON.stringify(builtUrls), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'emoji', '_url-map.json'), JSON.stringify(urlMap), 'utf8');
}

main();
