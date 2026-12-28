#!/usr/bin/env node
/**
 * Generates the human-readable HTML sitemap page: sitemap/index.html
 *
 * Mirrors the XML sitemap structure (build-sitemap.js) but as a crawlable,
 * browsable page linked from the homepage footer. Sources are the same
 * manifests/JSON, so it stays in sync.
 *
 * Groups: Логотипы (all categories) · Эмодзи (9 categories) ·
 *         Подборки (collections.json) · Разделы (static + blog posts).
 *
 * Usage:
 *   node scripts/build-home-sitemap.js            # write sitemap/index.html
 *   node scripts/build-home-sitemap.js --dry-run  # print stats only
 */

const fs   = require('fs');
const path = require('path');
const { loadDict, transformToEn } = require('./lib/en-transform');
const { collection } = require('./lib/case-schema');
const { loadTemplate } = require('./lib/render');
const { getLogoReadyCount, getLogoCategoryCount } = require('./lib/counts');

const ROOT     = path.resolve(__dirname, '..');
const PAGE     = 'sitemap/index.html';
const TEMPLATE = loadTemplate(path.join(ROOT, 'templates', 'sitemap-page.html'));
const DRY_RUN  = process.argv.includes('--dry-run');

// Homepage (root index.html) has hand-written marketing copy that quotes the
// logo count / category count ("288 логотипов", "35 разделов") — these drift
// out of sync as the catalog grows. Patch them from the same manifests used
// for the rest of this script, the same way build-category-pages.js patches
// logos/index.html's "N+ SVG-логотипов" counter.
function patchHomepageCounts() {
  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const before = html;

  const logoCount = getLogoReadyCount();
  const categoryCount = getLogoCategoryCount();

  html = html.replace(/\d+(?=\+?\s+(?:SVG\/PNG\s+)?логотип)/g, String(logoCount));
  html = html.replace(/\d+(?=\s+раздел)/g, String(categoryCount));

  if (html !== before) {
    fs.writeFileSync(indexPath, html, 'utf8');
    console.log(`  ✓ index.html — счётчики обновлены (${logoCount} логотипов, ${categoryCount} разделов)`);
  }
}

// Single source of truth for the footer is templates/partials/site-footer.html
// (same component every SEO template includes via {{> site-footer}}). index.html
// is hand-maintained and can't use {{> }} directly, so — same pattern as
// build-category-pages.js's DETAIL markers — we expand it here and splice it
// between markers instead. Edit the footer ONLY in the partial, never here.
function patchHomepageFooter() {
  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const before = html;

  let footer = loadTemplate(path.join(ROOT, 'templates', 'partials', 'site-footer.html')).trimEnd();
  footer = footer.replace(/\{\{REL\}\}/g, '').replace(/\{\{HOME_REL\}\}/g, './');

  html = html.replace(
    /(<!-- FOOTER:START -->)[\s\S]*?(<!-- FOOTER:END -->)/,
    `$1\n${footer}\n$2`
  );

  if (html !== before) {
    fs.writeFileSync(indexPath, html, 'utf8');
    console.log(`  ✓ index.html — подвал обновлён`);
  }
}

// Single source of truth for the header is templates/partials/nav-header.html
// (same component blog templates include via {{> nav-header}}). Same pattern as
// patchHomepageFooter() above — index.html can't use {{> }} directly, so we
// expand the partial here and splice it between HEADER:START/END markers.
// Edit the header ONLY in the partial, never here. The partial's data-i18n
// attributes are what let build-en-pages.js's generic transformToEn() pass
// translate the header on en/index.html — no hardcoded strings needed in
// home-i18n.js for it.
function patchHomepageHeader() {
  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const before = html;

  let header = loadTemplate(path.join(ROOT, 'templates', 'partials', 'nav-header.html')).trimEnd();
  header = header.replace(/\{\{REL\}\}/g, '').replace(/\{\{HOME_REL\}\}/g, './');

  html = html.replace(
    /(<!-- HEADER:START -->)[\s\S]*?(<!-- HEADER:END -->)/,
    `$1\n${header}\n$2`
  );

  if (html !== before) {
    fs.writeFileSync(indexPath, html, 'utf8');
    console.log(`  ✓ index.html — хедер обновлён`);
  }
}

const EMOJI_CATS = {
  'smileys-emotion': { slug: 'smileys',    name: 'Смайлы', name_en: 'Smileys' },
  'people-body':     { slug: 'people',     name: 'Люди', name_en: 'People' },
  'animals-nature':  { slug: 'animals',    name: 'Животные', name_en: 'Animals' },
  'food-drink':      { slug: 'food',       name: 'Еда', name_en: 'Food' },
  'travel-places':   { slug: 'travel',     name: 'Путешествия', name_en: 'Travel' },
  'activities':      { slug: 'activities', name: 'Активности', name_en: 'Activities' },
  'objects':         { slug: 'objects',    name: 'Предметы', name_en: 'Objects' },
  'symbols':         { slug: 'symbols',    name: 'Символы', name_en: 'Symbols' },
  'flags':           { slug: 'flags',      name: 'Флаги', name_en: 'Flags' },
};

const REL = '../';   // sitemap/index.html → repo root

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const COPY = {
  ru: {
    TITLE: "Карта сайта · Trace Logo's",
    DESCRIPTION: "Карта сайта Trace Logo's: все категории логотипов и эмодзи, подборки и разделы в одном месте.",
    OG_DESCRIPTION: "Все категории логотипов и эмодзи, подборки и разделы Trace Logo's.",
    LEAD: "Все разделы Trace Logo's: категории логотипов и эмодзи, подборки и страницы — в одном списке.",
    HEADING: 'Карта сайта',
    BREADCRUMB: 'Навигация',
    groups: ['Логотипы', 'Эмодзи', 'Подборки', 'Разделы'],
  },
  en: {
    TITLE: "Sitemap · Trace Logo's",
    DESCRIPTION: "Browse all logo and emoji categories, collections, and sections of Trace Logo's.",
    OG_DESCRIPTION: "All logo and emoji categories, collections, and sections of Trace Logo's.",
    LEAD: "Browse the logo and emoji categories, collections, and pages of Trace Logo's.",
    HEADING: 'Sitemap',
    BREADCRUMB: 'Breadcrumb',
    groups: ['Logos', 'Emoji', 'Collections', 'Site sections'],
  },
};

function group(title, titleHref, links) {
  const head = titleHref ? `<a href="${titleHref}">${esc(title)}</a>` : esc(title);
  const items = links.map(l => `<a href="${l.href}"${l.i18n ? ` data-i18n="${l.i18n}"` : ''}>${esc(l.name)}</a>`).join('\n          ');
  return `      <div class="sitemap-group">
        <h2 class="sitemap-group-title">${head}</h2>
        <div class="sitemap-links">
          ${items}
        </div>
      </div>`;
}

function main() {
  const logoManifest  = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));
  const emojiManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'emoji', 'manifest.json'), 'utf8'));

  // Логотипы — все категории каталога
  const logoLinks = logoManifest.categories.map(c => ({ name: c.section, name_en: c.section_en, href: `${REL}logos/${c.slug}/` }));

  // Эмодзи — 9 категорий
  const emojiLinks = emojiManifest.categories
    .map(ref => EMOJI_CATS[path.basename(ref.file, '.json')])
    .filter(Boolean)
    .map(c => ({ name: c.name, name_en: c.name_en, href: `${REL}emoji/${c.slug}/` }));

  // Подборки
  let collLinks = [];
  try {
    const cols = JSON.parse(fs.readFileSync(path.join(ROOT, 'collections.json'), 'utf8')).collections;
    collLinks = cols.map(c => ({ name: c.h1 || c.title, name_en: c.h1_en || c.title_en, href: `${REL}collections/${c.slug}/` }));
  } catch {}

  const toolLinks = [
    ...require('../tools.json').tools.map(t => ({
      name: t.label, name_en: t.label_en, href: `${REL}tools/${t.slug}/`, i18n: `footerTool_${t.slug}`,
    })),
    ...require('../products.json').products.filter(p => p.page?.startsWith('/tools/')).map(p => ({
      name: p.title, name_en: p.title_en, href: REL + p.page.slice(1),
    })),
  ];

  // Разделы — статические страницы (без отдельных статей блога)
  const sectionLinks = [
    { name: 'Главная', name_en: 'Home', href: REL },
    { name: 'Все логотипы', name_en: 'All logos', href: `${REL}logos/` },
    { name: 'Все эмодзи', name_en: 'All emoji', href: `${REL}emoji/` },
    { name: 'Блог', name_en: 'Blog', href: `${REL}blog/` },
    { name: 'Люди, благодаря которым каталог жив', name_en: 'Credits', href: `${REL}credits/` },
    { name: 'Рафаэль Мансуров — основатель Trace Logos', name_en: 'Rafael Mansurov, founder of Trace Logos (RU)', href: '/rafael-mansurov/' },
    { name: 'Кейсы Рафаэля Мансурова', name_en: 'Rafael Mansurov’s case studies (RU)', href: collection.pathname },
    { name: 'Партнерство', name_en: 'Partnership', href: `${REL}partnership/`, i18n: 'footerPartnership' },
    { name: 'Для разработчиков', name_en: 'For developers', href: `${REL}developers/`, i18n: 'footerDevelopersPage' },
    { name: 'Правила использования', name_en: 'Terms of use', href: `${REL}terms/` },
    { name: 'Согласие на обработку данных', name_en: 'Consent to data processing', href: `${REL}consent/` },
  ];

  if (DRY_RUN) {
    console.log(`logos:${logoLinks.length} emoji:${emojiLinks.length} collections:${collLinks.length} sections:${sectionLinks.length}`);
    return;
  }

  const { en } = loadDict();
  for (const [lang, copy] of Object.entries(COPY)) {
    const [logosTitle, emojiTitle, collectionsTitle, sectionsTitle] = copy.groups;
    const localized = links => lang === 'ru' ? links : links.map(link => ({ ...link, name: link.name_en }));
    const cols = [
      group(logosTitle, `${REL}logos/`, localized(logoLinks)),
      group(emojiTitle, `${REL}emoji/`, localized(emojiLinks)),
      group(collectionsTitle, null, localized(collLinks)),
      group(lang === 'ru' ? 'Инструменты' : 'Tools', `${REL}tools/`, localized(toolLinks)),
      group(sectionsTitle, null, localized(sectionLinks)),
    ].join('\n');
    const html = TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (k === 'REL' || k === 'HOME_REL' || k === 'DATA_BASE') return REL;
      if (k === 'GROUPS') return cols;
      if (Object.hasOwn(copy, k)) return esc(copy[k]);
      console.warn(`Unknown placeholder {{${k}}}`); return '';
    });
    const relative = lang === 'ru' ? PAGE : `en/${PAGE}`;
    const out = path.join(ROOT, relative);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, lang === 'ru' ? html : transformToEn(html, PAGE, en), 'utf8');
    console.log(`✓ ${relative} → logos:${logoLinks.length} emoji:${emojiLinks.length} collections:${collLinks.length} sections:${sectionLinks.length}`);
  }

  patchHomepageCounts();
  patchHomepageFooter();
  patchHomepageHeader();
}

main();
