#!/usr/bin/env node
/**
 * Generates the blog: blog/index.html + blog/<slug>/index.html
 *
 * Source of truth:
 *   blog/posts/<slug>/             — markdown posts with YAML-ish frontmatter
 *   templates/blog-index.html, templates/blog-post.html
 *
 * Frontmatter keys: title, description, date (YYYY-MM-DD), slug, optional author.
 * Minimal self-contained markdown → HTML (no deps): headings, paragraphs,
 * lists, bold, inline code, links, hr. JSON-LD: BlogPosting + Breadcrumb (post),
 * Blog + Breadcrumb (index).
 *
 * Usage:
 *   node scripts/build-blog.js            # build all
 *   node scripts/build-blog.js --dry-run
 */

const fs   = require('fs');
const { articleEntries, articleSlug, russianSource, parseArticleMarkdown } = require('./lib/blog-sources');
const path = require('path');
const { loadTemplate, expandIncludes } = require('./lib/render');
const { renderCatalogStats } = require('./lib/catalog-stats');
const { getBlogViews, blogViewsRequired } = require('./lib/views');
const { loadDict, transformToEn, hreflangBlock } = require('./lib/en-transform');
const { coverStem, authoredCover, iconSvg, coverGradient, pickIcon } = require('./lib/blog-cover');
const { extractBrandColors } = require('./lib/brand-colors');
const { resolveCategoryLabels } = require('./lib/labels');
const { LOCALES, localDate, localPublicationDay, blogBuildPosts, loadLocalizedPosts, pruneLocalizedPosts } = require('./lib/blog-locales');
const { localizedRuntime, localizeSiteLinks } = require('./lib/localized-site');

const BASE_URL  = 'https://trace-logos.ru';
const { PERSON: AUTHOR } = require('./lib/site-publisher');
const AUTHOR_EN = {
  ...AUTHOR, name: AUTHOR.alternateName, alternateName: AUTHOR.name,
  jobTitle: 'Landing page specialist',
  knowsAbout: [
    'Marketing', 'Copywriting', 'UX design', 'UI design', 'Web analytics',
    'Website design methodology', 'Web design', 'SEO', 'Web development',
  ],
};
const ROOT      = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(ROOT, 'blog', 'posts');
const T_INDEX   = loadTemplate(path.join(ROOT, 'templates', 'blog-index.html'));
const T_POST    = loadTemplate(path.join(ROOT, 'templates', 'blog-post.html'));
const CATALOG_FOOTER = loadTemplate(path.join(ROOT, 'templates/partials/blog-catalog-footer.html')).trimEnd();
const DRY_RUN   = process.argv.includes('--dry-run');
const DICTS     = loadDict();
const EN        = DICTS.en;

const MONTHS    = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

// Yandex RTB ad slot, injected verbatim before the second H2 of every post
// (renderBlocks, h2Count === 2). Same block ID on every language/post — the
// slot itself is not localized.
const AD_BANNER = `<div class="blog-ad-slot"><!-- Yandex.RTB R-A-19679616-3 -->
<div id="yandex_rtb_R-A-19679616-3"></div>
<script>
window.yaContextCb.push(() => {
    Ya.Context.AdvManager.render({
        "blockId": "R-A-19679616-3",
        "renderTo": "yandex_rtb_R-A-19679616-3"
    })
})
</script></div>`;

// Second in-article Yandex RTB slot, injected before the LAST H2 of every
// post (renderBlocks, h2Count === totalH2). Same block ID on every
// language/post — the slot itself is not localized.
const AD_BANNER_END = `<div class="blog-ad-slot"><!-- Yandex.RTB R-A-19679616-4 -->
<div id="yandex_rtb_R-A-19679616-4"></div>
<script>
window.yaContextCb.push(() => {
    Ya.Context.AdvManager.render({
        "blockId": "R-A-19679616-4",
        "renderTo": "yandex_rtb_R-A-19679616-4"
    })
})
</script></div>`;

// Yandex RTB slot for the blog index grid — one card every 10 posts (same
// blockId reused per Yandex's own multi-placement pattern; each occurrence
// gets its own container id via `n` so AdvManager.render doesn't collide).
function adGridCardHtml(n) {
  const id = `yandex_rtb_R-A-19679616-7-${n}`;
  return `<div class="blog-ad-card"><!-- Yandex.RTB R-A-19679616-7 -->
<div id="${id}"></div>
<script>
window.yaContextCb.push(() => {
    Ya.Context.AdvManager.render({
        "blockId": "R-A-19679616-7",
        "renderTo": "${id}"
    })
})
</script></div>`;
}

// Interleave an ad card after every 10th post card (build-time, static order —
// js/blog-sort.js only re-appends `.blog-card` elements on client-side sort,
// so ad cards stay put; that's an accepted tradeoff for a static ad slot).
function interleaveAds(cardsArr) {
  const out = [];
  let n = 0;
  cardsArr.forEach((c, i) => {
    out.push(c);
    if ((i + 1) % 10 === 0) out.push(adGridCardHtml(++n));
  });
  return out.join('\n      ');
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// test-blog-covers.js verifies the PNG before articles are rendered.
function ogImageFor(slug) {
  return `${BASE_URL}/assets/og/blog/social/${slug}.png`;
}

// Read the actual PNG dimensions of the editorial cover.
function ogImageDims(slug) {
  const filePath = path.join(ROOT, 'assets', 'og', 'blog', 'social', `${slug}.png`);
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(24);
    fs.readSync(fd, buf, 0, 24, 0);
    fs.closeSync(fd);
    if (buf.toString('ascii', 12, 16) === 'IHDR') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
  } catch { /* file missing on first run — falls back below */ }
  return { width: 1200, height: 630 };
}

// ── Logo lookup, for the `icon-row` widget ──────────────────────────────────
// Same slug rule as build-seo-pages.js's seoUrl(): figma "Icon/Cat/Slug" →
// "cat/slug" (lowercased, non-alnum collapsed to "-"). Duplicated here rather
// than shared — every build-*.js script in this repo owns its own slugify.
function slugify(value) {
  return String(value || '')
    .trim().toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

const ASSET_VERSION = (() => {
  try {
    return fs.readFileSync(path.join(ROOT, 'js', 'version.js'), 'utf8')
      .match(/ASSET_VERSION\s*=\s*'([^']+)'/)[1];
  } catch { return ''; }
})();

// Lazily builds a "cat/slug" → item map from every logos/categories/*.json,
// keyed the same way as the catalog URLs already used throughout blog posts
// (e.g. `../../logos/delivery/yandexgo/` → key "delivery/yandexgo"). Read-only
// lookup: the widget never writes back to the catalog data.
let _logoIndex = null;
function loadLogoIndex() {
  if (_logoIndex) return _logoIndex;
  _logoIndex = new Map();
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));
  for (const cat of manifest.categories) {
    const data = resolveCategoryLabels(JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', cat.file), 'utf8')), ROOT);
    for (const item of data.items || []) {
      const parts = (item.figma || '').split('/').map(slugify).filter(Boolean);
      if (parts[0] !== 'icon' || parts.length < 3) continue;
      _logoIndex.set(parts.slice(1).join('/'), item);
    }
  }
  return _logoIndex;
}

// Снапшот скачиваний (figma-путь → число), который пишет build-download-stats.js.
// Отсутствие файла не должно ронять сборку блога — виджет просто покажет нули.
let _downloadStats = null;
let _statsDate = '';
function loadDownloadStats() {
  if (_downloadStats) return _downloadStats;
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'download-stats.json'), 'utf8'));
    _downloadStats = raw.downloads || {};
    _statsDate = raw.updated || '';
  } catch { _downloadStats = {}; }
  return _downloadStats;
}

// Разбор тела виджета: строки вида "cat/slug" → элементы каталога. Это те же
// пути, которыми статья и так ссылается на каталог ([…](../../logos/cat/slug/)),
// поэтому автору не нужно знать ни имён файлов, ни названий брендов — всё
// подтягивается из данных и не может с ними разойтись.
function resolveWidgetItems(lines, widgetName) {
  const index = loadLogoIndex();
  return lines.map(l => l.trim()).filter(Boolean).map(key => {
    const item = index.get(key);
    if (!item) throw new Error(`${widgetName}: неизвестный логотип "${key}" (нет в каталоге по этому пути)`);
    return { key, item };
  });
}

function assetUrl(file, rel) {
  const v = ASSET_VERSION ? `?v=${ASSET_VERSION}` : '';
  if (file.startsWith('/')) return `${file}${v}`;
  return `${rel}assets/logos/${file.endsWith('.png') ? 'pngs' : 'svgs'}/${file}${v}`;
}

function itemName(item, en) { return esc(en ? (item.name_en || item.name) : item.name); }

function widgetLogoLabel(name, lang, full = false) {
  const localized = LOCALES[lang]?.widgets;
  if (localized) return `${full ? localized.fullLogo : localized.logo} ${name}`;
  if (lang === 'en') return `${name} ${full ? 'full logo' : 'logo'}`;
  return `${full ? 'Полный логотип' : 'Логотип'} ${name}`;
}

// ── `:::widget icon-row` ─────────────────────────────────────────────────────
// Ряд квадратных плиток. Разметка — тот же компонент `.ecosystem-grid`/
// `.ecosystem-card`, что блок «Экосистема» на страницах логотипов
// (buildOneEcosystemSection в build-seo-pages.js). Своего CSS у виджета нет и
// быть не должно: стили живут в css/seo-page.css, который
// templates/blog-post.html уже подключает, — поэтому ряд выглядит в статье
// ровно так же, как в каталоге, и остаётся таким после правки компонента.
function buildIconRowWidget(lines, lang, rel) {
  const en = lang !== 'ru';
  const cards = resolveWidgetItems(lines, 'icon-row').map(({ key, item }) => {
    // thumb переопределяет только миниатюру — как в buildCard()/static-grid.
    const thumbFile = item.thumb || item.file;
    const nm = itemName(item, en);
    const alt = widgetLogoLabel(nm, lang);
    return `<a class="ecosystem-card" href="${rel}logos/${key}/" aria-label="${nm}">
            <img src="${assetUrl(thumbFile, rel)}" alt="${alt}" width="48" height="48" loading="lazy" decoding="async">
            <span class="ecosystem-label">${nm}</span>
          </a>`;
  }).join('\n          ');
  return `<div class="ecosystem-grid blog-ecosystem-grid">\n          ${cards}\n        </div>`;
}

// ── `:::widget logo-full` ────────────────────────────────────────────────────
// Витрина ГОРИЗОНТАЛЬНОГО начертания (variant type "full"): у иконки и
// полного логотипа разная работа, и в статье про систему знаков показать
// именно full — содержательно. Фон светлый (--light), потому что почти все
// full-начертания рисуются под светлую подложку; тёмный вариант включается
// строкой "dark" в теле (у Плюса и Кинопоиска знак белый).
// Строка тела: `cat/slug`, опционально `cat/slug full_en` (какое именно
// начертание показать) и `| Подпись` (вместо названия бренда — когда в ряду
// сравниваются два начертания ОДНОГО логотипа и «Яндекс/Яндекс» ничего не
// объясняет). Подпись пишется на языке своей версии тела: RU и EN у поста
// разные, так что переводить её отдельно не нужно.
const RE_LOGO_FULL_LINE = /^(\S+)(?:\s+(full|full_en))?(?:\s*\|\s*(.+))?$/;

function buildLogoFullWidget(lines, lang, rel) {
  const en = lang !== 'ru';
  const dark = lines.some(l => l.trim() === 'dark');
  const specs = lines.map(l => l.trim()).filter(Boolean).filter(l => l !== 'dark').map(line => {
    const m = line.match(RE_LOGO_FULL_LINE);
    if (!m) throw new Error(`logo-full: не разобрал строку "${line}"`);
    return { key: m[1], type: m[2] || null, cap: m[3] || null };
  });
  const index = loadLogoIndex();
  const cards = specs.map(({ key, type, cap }) => {
    const item = index.get(key);
    if (!item) throw new Error(`logo-full: неизвестный логотип "${key}" (нет в каталоге по этому пути)`);
    const variants = item.variants || [];
    // Явно заданный тип — приоритетнее; иначе на EN-зеркале предпочитаем
    // латинское начертание, если бренд его рисует.
    const full = (type && variants.find(v => v.type === type))
      || (!type && en && variants.find(v => v.type === 'full_en'))
      || variants.find(v => v.type === 'full');
    if (!full) throw new Error(`logo-full: у "${key}" нет варианта type:"${type || 'full'}" — используйте icon-row`);
    const nm = itemName(item, en);
    const label = cap ? esc(cap) : nm;
    const alt = widgetLogoLabel(nm, lang, true);
    return `<a class="blog-logo-full" href="${rel}logos/${key}/">
            <span class="blog-logo-full-canvas${dark ? ' is-dark' : ''}"><img src="${assetUrl(full.file, rel)}" alt="${alt}" loading="lazy" decoding="async"></span>
            <span class="blog-logo-full-cap">${label}</span>
          </a>`;
  }).join('\n          ');
  return `<div class="blog-logo-fulls">\n          ${cards}\n        </div>`;
}

// ── `:::widget logo-colors` ──────────────────────────────────────────────────
// Палитра бренда: цвета берутся из самого SVG (lib/brand-colors.js — общий
// модуль со страницами логотипов, чтобы палитра в статье не разошлась с
// палитрой на странице того же логотипа).
//
// Почему не .color-swatch со страницы логотипа: там плашки лежат в ряд под
// ОДИН бренд, а здесь брендов несколько и у них разное число цветов (у Яндекса
// один, у Плюса три). В ряд получались рваные строки с пустотой справа. Здесь
// цвет — главный герой блока, поэтому он растянут на всю карточку сегментами
// (flex: 1), и ряд всегда выглядит плотным независимо от числа цветов.

// Контрастный текст поверх заливки: относительная яркость по WCAG-формуле
// (та же логика, что в color-math.js рантайма) — на жёлтом #FFEA00 подпись
// обязана стать чёрной, иначе hex не прочитать.
function contrastOn(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? '#000' : '#fff';
}

function buildLogoColorsWidget(lines, lang, rel) {
  const en = lang !== 'ru';
  const cards = resolveWidgetItems(lines, 'logo-colors').map(({ key, item }) => {
    const colors = extractBrandColors(item);
    if (!colors.length) throw new Error(`logo-colors: у "${key}" не нашлось цветов в SVG (монохромный знак?)`);
    const nm = itemName(item, en);
    const bar = colors.slice(0, 3).map(c => {
      const hex = c.toUpperCase();
      return `<span class="blog-colors-seg" style="background:${c};color:${contrastOn(c)}">${hex}</span>`;
    }).join('');
    return `<a class="blog-colors-card" href="${rel}logos/${key}/">
            <span class="blog-colors-bar">${bar}</span>
            <span class="blog-colors-foot">
              <img src="${assetUrl(item.thumb || item.file, rel)}" alt="${widgetLogoLabel(nm, lang)}" width="22" height="22" loading="lazy" decoding="async">
              <span class="blog-colors-name">${nm}</span>
            </span>
          </a>`;
  }).join('\n          ');
  return `<div class="blog-colors">\n          ${cards}\n        </div>`;
}

// ── `:::widget logo-timeline` ─────────────────────────────────────────────────
// Эволюция ОДНОГО логотипа по годам: ряд знаков, объединённых линией с точками
// и годами под ними (как в статьях об истории редизайна). Каждая строка тела —
// `cat/slug [вариант] | подпись`: вариант — точное совпадение с variants[].label
// или .type (например "1991", "2009"); без варианта берётся текущий item.file.
// Подпись обязательна и пишется руками (год редко совпадает с текстом label
// вроде "2009 Alternative", поэтому подпись не выводится из label автоматически).
const RE_TIMELINE_LINE = /^(\S+)(?:\s+(.+?))?\s*\|\s*(.+)$/;

function buildLogoTimelineWidget(lines, lang, rel) {
  const en = lang !== 'ru';
  const index = loadLogoIndex();
  const nodes = lines.map(l => l.trim()).filter(Boolean).map(line => {
    const m = line.match(RE_TIMELINE_LINE);
    if (!m) throw new Error(`logo-timeline: не разобрал строку "${line}" (формат: "cat/slug [вариант] | подпись")`);
    const [, key, variantSel, caption] = m;
    const item = index.get(key);
    if (!item) throw new Error(`logo-timeline: неизвестный логотип "${key}" (нет в каталоге по этому пути)`);
    let file = item.file;
    if (variantSel) {
      const v = (item.variants || []).find(v => v.label === variantSel || v.type === variantSel);
      if (!v) throw new Error(`logo-timeline: у "${key}" нет варианта "${variantSel}"`);
      file = v.file;
    }
    const nm = itemName(item, en);
    const capEsc = esc(caption.trim());
    const alt = `${widgetLogoLabel(nm, lang)}, ${capEsc}`;
    return { key, file, caption: capEsc, alt };
  });
  const cards = nodes.map(({ key, file, caption, alt }) => `<a class="blog-timeline-node" href="${rel}logos/${key}/">
            <span class="blog-timeline-logo${/-full(?:\.|-)/i.test(file) ? ' blog-timeline-logo--full' : ''}"><img src="${assetUrl(file, rel)}" alt="${alt}" loading="lazy" decoding="async"></span>
            <span class="blog-timeline-track"><span class="blog-timeline-dot"></span></span>
            <span class="blog-timeline-year">${caption}</span>
          </a>`).join('\n          ');
  return `<div class="blog-timeline">\n          ${cards}\n        </div>`;
}

// ── `:::widget logo-top` ─────────────────────────────────────────────────────
// Рейтинг по РЕАЛЬНОЙ статистике скачиваний каталога (logos/download-stats.json,
// снапшот обновляет build-download-stats.js в начале пайплайна — то есть до
// build-blog.js, данные всегда свежие). Автор задаёт только состав; порядок,
// числа и длина полос считаются на сборке, поэтому рейтинг в статье не может
// устареть или разойтись с сайтом — при следующем билде он пересоберётся сам.
function buildLogoTopWidget(lines, lang, rel) {
  const en = lang !== 'ru';
  const stats = loadDownloadStats();
  const items = resolveWidgetItems(lines, 'logo-top')
    .map(x => ({ ...x, n: stats[x.item.figma] || 0 }))
    .sort((a, b) => b.n - a.n);
  const max = Math.max(...items.map(x => x.n), 1);
  const rows = items.map(({ key, item, n }, i) => {
    const nm = itemName(item, en);
    return `<a class="blog-top-row" href="${rel}logos/${key}/">
            <span class="blog-top-rank">${i + 1}</span>
            <img class="blog-top-icon" src="${assetUrl(item.thumb || item.file, rel)}" alt="${widgetLogoLabel(nm, lang)}" width="28" height="28" loading="lazy" decoding="async">
            <span class="blog-top-name">${nm}</span>
            <span class="blog-top-bar"><span style="width:${Math.round(n / max * 100)}%"></span></span>
            <span class="blog-top-num">${n}</span>
          </a>`;
  }).join('\n          ');
  return `<div class="blog-top" aria-label="${LOCALES[lang]?.widgets.top || (en ? 'Top downloads' : 'Топ скачиваний')}">
          ${rows}
          <div class="blog-top-foot">${LOCALES[lang]?.widgets.downloads || (en ? 'Downloads from our catalog' : 'Скачивания из нашего каталога')}${
            // Дата снапшота: рейтинг пересобирается каждым билдом, и читателю
            // видно, на какой момент цифры, — без неё таблица выглядит вечной.
            _statsDate ? ` · ${humanDate(_statsDate, lang)}` : ''}</div>
        </div>`;
}

// Frontmatter: --- ... --- at top of file
// Supports optional EN body section after a `---EN---` line
function parseFrontmatter(raw) {
  const { meta, body } = parseArticleMarkdown(raw);
  const parts = body.split(/\n---EN---\n/);
  return { meta, body: parts[0], body_en: parts[1] || null };
}

// A link's href, when it's an author-relative path into the catalog
// ("../../logos/cat/slug/"), points at a real item in loadLogoIndex() — reuse
// that lookup (same one `icon-row` etc. use) to render a tiny brand icon right
// after the link text, inside the same <a> so it's part of the click target
// too, not just decoration next to it. Absolute/EN-mirror hrefs aren't
// produced yet at this render stage (transformToEn runs on the finished
// HTML), so a plain relative-path match is enough. Returns '' for anything
// that isn't a catalog logo link.
function catalogMentionIcon(href) {
  const m = href.match(/^(?:\.\.\/)*logos\/([a-z0-9-]+\/[a-z0-9-]+)\/?$/i);
  if (!m) return '';
  const item = loadLogoIndex().get(m[1]);
  if (!item) return '';
  const relPrefix = href.slice(0, href.indexOf('logos/'));
  const file = item.thumb || item.file;
  return `<img class="blog-mention-icon" src="${assetUrl(file, relPrefix)}" alt="" width="20" height="20" loading="lazy" decoding="async">`;
}

// Inline: bold, inline code, links. Input is already-escaped text.
function inline(text) {
  return text
    .replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')   // italic — after bold so ** isn't eaten
    // Negative lookbehind excludes `![...]` (block image syntax, handled separately in
    // renderBlocks) so a stray inline image reference doesn't turn into a broken `!<a>`.
    .replace(/(?<!!)\[([^\]]+)\]\(([^)]+)\)/g, (_, t, href) =>
      `<a href="${href}" target="_blank" rel="noopener">${t}${catalogMentionIcon(href)}</a>`);
}

// Non-breaking spaces for Russian typography — keeps short prepositions/conjunctions,
// number+unit pairs, and dashes from being orphaned at a line break. Runs on raw
// markdown text before esc()/inline(), with code spans and links protected so nbsp
// never leaks into `code`, URLs, or link text.
const NBSP = ' ';
const NBHYPHEN = '‑'; // U+2011 — keeps word-internal hyphens (по-прежнему, альфа-каналом) from wrapping
// Compound prepositions must be listed before the hyphen pass converts their "-" to
// NBHYPHEN below, so they're matched here as a single non-breaking token.
const SHORT_WORDS = `из${NBHYPHEN}за|из${NBHYPHEN}под|по${NBHYPHEN}над|в|к|с|у|о|и|а|но|же|ли|бы|из|за|до|по|от|на|для|при|не|что|как|или|без|там|тут|уже|чем|это|над|под|со|во|ко|та|то`;
// Lookbehind (not a consuming capture group) so consecutive short words (e.g. "а не как")
// each get their own nbsp — a consuming prefix group would eat the whitespace the next
// word needs and silently skip every other word in a run.
const RE_SHORT_WORD = new RegExp(`(?<=^|[\\s(«"'])(${SHORT_WORDS})[ ](?=\\S)`, 'giu');
const RE_NUMBER_UNIT = /(\d+)[ ](мб|кб|гб|тб|px|см|мм|кг|г|лет|дня|дней|день|года|год|руб|₽|%|мин|ч|км)\b/giu;
const RE_DASH = /(\S)[ ](—|–)[ ]/g;
const RE_WORD_HYPHEN = /(?<=[а-яёa-z])-(?=[а-яёa-z])/giu;

function typo(text) {
  const placeholders = [];
  const protect = m => { placeholders.push(m); return `\u0000${placeholders.length - 1}\u0000`; };
  let t = text.replace(/`[^`]+`|\[[^\]]+\]\([^)]+\)/g, protect);
  t = t.replace(RE_WORD_HYPHEN, NBHYPHEN);
  t = t.replace(RE_SHORT_WORD, (_, w) => `${w}${NBSP}`);
  t = t.replace(RE_NUMBER_UNIT, (_, n, u) => `${n}${NBSP}${u}`);
  t = t.replace(RE_DASH, (_, before, dash) => `${before}${NBSP}${dash} `);
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => placeholders[Number(i)]);
}
function slugifyHeading(text) {
  return String(text).toLowerCase().trim()
    .replace(/[^\wа-яё]+/gi, '-').replace(/^-+|-+$/g, '');
}

// Parenthesized asides in headings ("Текстовый логотип (wordmark)") render
// at half opacity — de-emphasizes the clarifying term vs. the main word.
function dimParens(html) {
  return html.replace(/\(([^)]+)\)/g, '<span class="heading-dim">($1)</span>');
}

// "N. название" / "Бонус: название" pulls the title out onto its own line
// (badge + title), so a lowercase continuation from the source sentence
// ("Бонус: динамический логотип") needs its own capital now that it opens a line.
function capFirst(s) {
  return s.replace(/^([^\wа-яё]*)([a-zа-яё])/i, (_, pre, ch) => pre + ch.toUpperCase());
}

// Callout blocks (`:::type [Заголовок]` … `:::`) — the main readability tool.
// Each type = accent colour + icon + a default localized label (overridable by
// a title on the fence line). SVG icons match the site's stroke-icon look.
const CALLOUT_ICONS = {
  note:    '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',
  tip:     '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.2 1 2.5h6c0-1.3.3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
  warning: '<path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
  success: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  danger:  '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
};
const CALLOUT_LABELS = {
  note:    { ru: 'Заметка', en: 'Note' },
  tip:     { ru: 'Совет',   en: 'Tip' },
  warning: { ru: 'Важно',   en: 'Important' },
  success: { ru: 'Можно',   en: 'Allowed' },
  danger:  { ru: 'Нельзя',  en: 'Not allowed' },
};

function calloutHead(type, title, lang) {
  const icon = CALLOUT_ICONS[type] || CALLOUT_ICONS.note;
  const localized = LOCALES[lang]?.callouts;
  const label = title || (localized && (localized[type] || localized.note)) || (CALLOUT_LABELS[type] || CALLOUT_LABELS.note)[lang] || '';
  const svg = `<svg class="callout-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
  return label ? `<div class="callout-head">${svg}<span>${inline(esc(label))}</span></div>` : svg;
}

// ── Виджеты (`:::widget <name>` … `:::`) ─────────────────────────────────────
// Интерактивный блок внутри статьи. Разметка запекается из партиала на этапе
// сборки (поисковик видит обычный HTML), а css/js подключаются ТОЛЬКО на тех
// страницах, где виджет реально встретился — остальные посты не платят за него
// лишними запросами. Сырой HTML в markdown намеренно экранируется, поэтому
// вставить такой блок руками в .md нельзя — только через эту директиву.
const WIDGETS = {
  'catalog-stats': {
    build: (_, lang) => renderCatalogStats(lang),
    css: 'css/catalog-stats.css',
  },
  'svg-viewer': {
    partial: 'blog-widget-svg-viewer',
    css:     'css/blog-widget-svg.css',
    js:      'js/blog-svg-viewer.min.js',
  },
  'ad-rtb-12': {
    partial: 'blog-ad-rtb-12',
  },
  'ad-rtb-13': {
    partial: 'blog-ad-rtb-13',
  },
  'ad-rtb-14': {
    partial: 'blog-ad-rtb-14',
  },
  // Body-driven, без своих css/js: разметка запекается из каталога на сборке
  // (build*Widget выше), гидрировать нечего, а стили опираются на компоненты
  // css/seo-page.css + css/blog.css, уже подключённые в blog-post.html.
  'illustrated':   { css: 'css/blog-illustrated.css', js: 'js/blog-illustrated.min.js' },
  'icon-row':      { build: buildIconRowWidget },
  'logo-full':     { build: buildLogoFullWidget },
  'logo-colors':   { build: buildLogoColorsWidget },
  'logo-top':      { build: buildLogoTopWidget },
  'logo-timeline': { build: buildLogoTimelineWidget },
};
const _widgetCache = {};
function widgetHtml(name, bodyLines, lang) {
  // Body-driven виджеты собираются из каталога на каждый вызов (у них своё
  // тело и своя локаль), партиальные — один раз и кэшируются.
  if (WIDGETS[name].build) return WIDGETS[name].build(bodyLines, lang, '../../');
  if (!(name in _widgetCache)) {
    // Комментарии партиала — документация для разработчика, в страницу их не тащим.
    _widgetCache[name] = expandIncludes(`{{> ${WIDGETS[name].partial}}}`)
      .replace(/<!--[\s\S]*?-->/g, '').trim();
  }
  return _widgetCache[name];
}

// <link>/<script> для набора использованных виджетов. `rel` — путь до корня
// (в /en/ его перепишет makePathsAbsolute из lib/en-transform.js). Перевод строки
// внутри значения, а не в шаблоне: без виджетов подстановка пустая и страница
// остаётся байт в байт прежней. Ключи css/js необязательны: виджет может не
// иметь ни того, ни другого (icon-row — чистая разметка на общих стилях),
// тогда его тег просто не выводится.
// hasCode: в теле есть fenced code (.blog-code) — его стили живут в общем
// css/code-block.css (им же пользуется /developers/) и подключаются только туда,
// где блок кода реально есть, как css виджетов.
function widgetAssets(used, rel, hasCode = false) {
  const names = [...used];
  const codeCss = hasCode ? `\n  <link rel="stylesheet" href="${rel}css/code-block.css">` : '';
  return {
    head: codeCss + names.filter(n => WIDGETS[n].css).map(n => `\n  <link rel="stylesheet" href="${rel}${WIDGETS[n].css}">`).join(''),
    scripts: names.filter(n => WIDGETS[n].js).map(n => `\n<script type="module" src="${rel}${WIDGETS[n].js}"></script>`).join(''),
  };
}

// One pass over a block of lines → HTML. Recursive: callouts re-enter this to
// render their own body. `headings` collects H2s for the auto table of contents,
// `widgets` — имена встреченных виджетов (для подключения их css/js на странице).
function renderBlocks(lines, lang, headings, widgets, totalH2 = 0, figure = null) {
  const out = [];
  let i = 0, listType = null, h2Count = 0;
  const closeList = () => { if (listType) { out.push(`</${listType}>`); listType = null; } };

  while (i < lines.length) {
    const t = lines[i].trim();

    if (!t) { closeList(); i++; continue; }

    if (t === '---') { closeList(); out.push('<hr>'); i++; continue; }

    // Fenced code block: ```lang ... ``` — raw content, no inline markdown processing.
    const codeFence = t.match(/^```(\w*)\s*$/);
    if (codeFence) {
      closeList();
      const codeLang = codeFence[1] || '';
      const code = [];
      i++;
      while (i < lines.length && lines[i].trim() !== '```') { code.push(lines[i]); i++; }
      i++; // skip closing fence
      const label = codeLang ? esc(codeLang) : LOCALES[lang]?.code || (lang === 'en' ? 'code' : 'код');
      const copy = LOCALES[lang]?.copy || (lang === 'en' ? 'Copy' : 'Копировать');
      const copied = LOCALES[lang]?.copied || (lang === 'en' ? 'Copied' : 'Скопировано');
      out.push(`<div class="blog-code">
        <div class="blog-code-head">
          <span class="blog-code-lang">${label}</span>
          <button type="button" class="blog-code-copy" data-copy-label="${copy}" data-copied-label="${copied}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span>${copy}</span>
          </button>
        </div>
        <pre><code class="language-${esc(codeLang)}">${esc(code.join('\n'))}</code></pre>
      </div>`);
      continue;
    }

    // Widget fence: `:::widget <name>` … `:::` — проверяется до коллаутов,
    // иначе `:::widget` был бы разобран как коллаут неизвестного типа. Тело
    // обычно пустое (svg-viewer), но body-driven виджеты вроде icon-row
    // читают его как данные — по одной строке на пункт.
    const wg = t.match(/^:::widget\s+([\w\-\u2010-\u2015]+)\s*$/);
    if (wg) {
      closeList();
      const name = wg[1].replace(/[\u2010-\u2015]/g, '-');
      const bodyLines = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') { bodyLines.push(lines[i]); i++; }
      i++;
      if (!WIDGETS[name]) throw new Error(`Неизвестный виджет :::widget ${name} — добавьте его в WIDGETS в scripts/build-blog.js`);
      widgets.add(name);
      out.push(widgetHtml(name, bodyLines, lang));
      continue;
    }

    // Callout fence: `:::type` or `:::type Custom title`
    const co = t.match(/^:::(\w+)(?:\s+(.*))?$/);
    if (co) {
      closeList();
      const type = co[1], title = (co[2] || '').trim();
      const inner = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') { inner.push(lines[i]); i++; }
      i++; // skip closing :::
      out.push(`<div class="callout callout-${esc(type)}">${calloutHead(type, title, lang)}<div class="callout-body">${renderBlocks(inner, lang, [], widgets, 0, figure)}</div></div>`);
      continue;
    }

    // Blockquote: consecutive `> ` lines
    if (/^>\s?/.test(t)) {
      closeList();
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) { quote.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
      out.push(`<blockquote>${renderBlocks(quote, lang, [], widgets, 0, figure)}</blockquote>`);
      continue;
    }

    // Pipe table: header row + `|---|---|` separator
    if (t.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1].trim())) {
      closeList();
      const cells = row => row.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(lines[i]); i += 2;
      const body = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { body.push(cells(lines[i])); i++; }
      const thead = `<thead><tr>${head.map(c => `<th>${inline(esc(typo(c)))}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(esc(typo(c)))}</td>`).join('')}</tr>`).join('')}</tbody>`;
      out.push(`<div class="blog-table-wrap"><table class="blog-table">${thead}${tbody}</table></div>`);
      continue;
    }

    // Block image: `![alt](src)` or `![alt](src "caption")` on its own line.
    // Own-line only (not inline mid-paragraph) — this is for breaking up a wall of
    // text with a full-width figure, not for inline icons.
    const img = t.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (img) {
      closeList();
      const [, alt, src, caption] = img;
      const capHtml = caption ? `<figcaption>${inline(esc(typo(caption)))}</figcaption>` : '';
      let image = `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
      if (figure && src === figure.src) {
        widgets.add('illustrated');
        const zoom = { ru: 'Увеличить', en: 'Enlarge', es: 'Ampliar', 'pt-br': 'Ampliar' }[lang];
        image = `<a class="figure-open" href="${esc(src)}" aria-label="${zoom} · ${esc(alt)}">
          <img src="${esc(src)}" alt="${esc(alt)}" width="${figure.width}" height="${figure.height}" loading="lazy" decoding="async">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg>
        </a>`;
      }
      out.push(`<figure class="blog-figure">${image}${capHtml}</figure>`);
      i++; continue;
    }

    // Headings (## / ###). H2s get an anchor id and feed the TOC.
    const h = t.match(/^(#{2,3})\s+(.*)$/);
    if (h) {
      closeList();
      const lvl = h[1].length;
      if (lvl === 2) {
        h2Count++;
        if (h2Count === 2) out.push(AD_BANNER);
        if (totalH2 >= 2 && h2Count === totalH2) out.push(AD_BANNER_END);
        const title = LOCALES[lang] ? h[2].normalize('NFD').replace(/\p{Mark}/gu, '') : h[2];
        const headingSlug = slugifyHeading(title);
        const id = LOCALES[lang] && (!headingSlug || headings.some(previous => previous.id === headingSlug))
          ? `${headingSlug || 'section'}-${h2Count}` : headingSlug;
        headings.push({ id, text: esc(stripMd(h[2])) });
        // «Шаг/Уровень N. Название» / "Step/Tier N. Title" → badge + title on its own line
        const step = h[2].match(/^(Шаг|Step|Уровень|Tier|Paso|Passo|Nível|Nivel)\s+(\d+)\.\s*(.+)$/);
        // Bare "N. Название" (numbered list of items, e.g. logo types) → same badge, just the digit
        const numbered = !step && h[2].match(/^(\d+)\.\s*(.+)$/);
        // "Бонус: Название" / "Bonus: Title" → same badge, word instead of a number
        const bonus = !step && !numbered && h[2].match(/^(Бонус|Bonus|Bônus)\s*:\s*(.+)$/);
        // "Задача первая: Название" / "Task one: Title" → same badge, two-word prefix
        const task = !step && !numbered && !bonus && h[2].match(/^((?:Задача|Task)\s+\S+)\s*:\s*(.+)$/);
        // "1976: Название" / "1999–2016: Название" / "2010-е: Название" — a year,
        // year range, or decade opening a timeline entry → same badge, the year(s).
        // Character class includes U+2011 (non-breaking hyphen) — apply-typography.js
        // rewrites a plain "-" between two digits (or digit+letter, as in "2010-е")
        // into that character, which a bare ASCII "-" in this class would miss.
        const year = !step && !numbered && !bonus && !task && h[2].match(/^(\d{4}(?:\s*[–—‑-]\s*\d{4}|[–—‑-]е)?)\s*:\s*(.+)$/);
        if (step) {
          const titleHtml = dimParens(inline(esc(typo(step[3]))));
          out.push(`<h2 id="${id}" class="step-heading"><span class="step-badge">${step[1]}&nbsp;${step[2]}</span><span class="step-title">${titleHtml}</span></h2>`);
        } else if (numbered) {
          const titleHtml = dimParens(inline(esc(typo(capFirst(numbered[2])))));
          out.push(`<h2 id="${id}" class="step-heading"><span class="step-badge">${numbered[1]}</span><span class="step-title">${titleHtml}</span></h2>`);
        } else if (bonus) {
          const titleHtml = dimParens(inline(esc(typo(capFirst(bonus[2])))));
          out.push(`<h2 id="${id}" class="step-heading"><span class="step-badge">${bonus[1]}</span><span class="step-title">${titleHtml}</span></h2>`);
        } else if (task) {
          const titleHtml = dimParens(inline(esc(typo(capFirst(task[2])))));
          out.push(`<h2 id="${id}" class="step-heading"><span class="step-badge">${task[1]}</span><span class="step-title">${titleHtml}</span></h2>`);
        } else if (year) {
          const titleHtml = dimParens(inline(esc(typo(capFirst(year[2])))));
          out.push(`<h2 id="${id}" class="step-heading"><span class="step-badge">${year[1]}</span><span class="step-title">${titleHtml}</span></h2>`);
        } else {
          out.push(`<h2 id="${id}">${dimParens(inline(esc(typo(h[2]))))}</h2>`);
        }
      } else {
        out.push(`<h3>${dimParens(inline(esc(typo(h[2]))))}</h3>`);
      }
      i++; continue;
    }

    const ul = t.match(/^[-*]\s+(.*)$/);
    if (ul) {
      if (listType !== 'ul') { closeList(); listType = 'ul'; out.push('<ul>'); }
      out.push(`<li>${inline(esc(typo(ul[1])))}</li>`); i++; continue;
    }
    const ol = t.match(/^\d+\.\s+(.*)$/);
    if (ol) {
      if (listType !== 'ol') { closeList(); listType = 'ol'; out.push('<ol>'); }
      out.push(`<li>${inline(esc(typo(ol[1])))}</li>`); i++; continue;
    }

    // Paragraph: gather until blank line or the next block marker
    closeList();
    const para = [];
    while (i < lines.length && lines[i].trim() &&
           !/^(#{2,3}\s|[-*]\s|\d+\.\s|>\s?|:::|```|\||---$|!\[)/.test(lines[i].trim())) {
      para.push(lines[i].trim()); i++;
    }
    if (!para.length) { para.push(t); i++; }
    out.push(`<p>${inline(esc(typo(para.join(' '))))}</p>`);
  }
  closeList();
  return out.join('\n      ');
}

// Block-level markdown → HTML. Returns headings (H2s) alongside the body so
// the caller can build the auto-generated section-nav sidebar, и набор
// использованных виджетов — чтобы подключить их css/js только на этой странице.
// `{{stat:cat/slug}}` в тексте → число скачиваний этого логотипа на момент сборки.
//
// Зачем: виджет `logo-top` пересчитывается из logos/download-stats.json при каждом
// билде, а числа, вписанные в абзац руками, остаются прежними — через полгода
// проза начинает противоречить таблице прямо над ней. Плейсхолдер даёт тексту тот
// же источник, что и виджету, поэтому расходиться им нечем. Неизвестный путь
// роняет сборку намеренно: молча подставленный ноль читателю не виден.
function substituteStats(md) {
  return md.replace(/\{\{stat:([a-z0-9\/._-]+)\}\}/gi, (_, key) => {
    const item = loadLogoIndex().get(key);
    if (!item) throw new Error(`{{stat:${key}}}: нет такого логотипа в каталоге`);
    return String(loadDownloadStats()[item.figma] || 0);
  });
}

// Counts ## H2s a plain regex would miss the mark on: text inside a fenced
// code block can start with `##` without being a heading. Mirrors the fence
// tracking in renderBlocks just enough to get an accurate total ahead of time.
function countH2(lines) {
  let count = 0, inFence = false;
  for (const line of lines) {
    const t = line.trim();
    if (/^```/.test(t)) { inFence = !inFence; continue; }
    if (!inFence && /^##\s+/.test(t)) count++;
  }
  return count;
}

// Optional frontmatter: figure: diagram.webp 1600x960. Keep other images unchanged.
function articleFigure(value, slug) {
  if (!value) return null;
  const match = /^([\w-]+\.(?:png|webp|svg|jpe?g)) ([1-9]\d*)x([1-9]\d*)$/.exec(value);
  if (!match) throw new Error(`Invalid figure in ${slug}: ${value}`);
  return { src: `/assets/blog/${slug}/${match[1]}`, width: match[2], height: match[3] };
}

function mdToHtml(md, lang = 'ru', figure = null) {
  const headings = [];
  const widgets  = new Set();
  const src = substituteStats(md.replace(/\r\n/g, '\n'));
  // Consume the closing catalog link once. Only its destination varies by post.
  const link = src.trimEnd().match(/(?:^|\n\s*\n)\[[^\]\n]+\]\(\.\.\/\.\.\/(logos|emoji)\/\)$/);
  const lines = (link ? src.slice(0, link.index) : src).split('\n');
  const body = renderBlocks(lines, lang, headings, widgets, countH2(lines), figure);
  const footer = CATALOG_FOOTER.replace('{{CATALOG}}', link?.[1] || 'logos');
  return { body, headings, widgets, footer };
}

// Sidebar: reading-progress bar + auto section nav (≥2 H2s, active item
// highlighted on scroll by js/blog-toc.js) + a catalog link pinned at the
// bottom. Generated for every post — this is what makes the sidebar "self-generating".
function buildSidebar(headings, lang) {
  const navLabel = LOCALES[lang]?.onPage || (lang === 'en' ? 'On this page' : 'В этой статье');
  const progressLabel = LOCALES[lang]?.progress || (lang === 'en' ? 'Reading progress' : 'Прогресс чтения');
  const progress = `<div class="blog-progress-wrap">
      <span class="blog-progress-label">${progressLabel}</span>
      <div class="blog-progress-row">
        <div class="blog-progress" role="progressbar" aria-label="${progressLabel}" aria-valuemin="0" aria-valuemax="100"><div class="blog-progress-bar"></div></div>
        <span class="blog-progress-pct">0%</span>
      </div>
    </div>`;
  let nav = '';
  if (headings.length >= 2) {
    const items = headings.map(h => `<li><a href="#${h.id}">${h.text}</a></li>`).join('');
    nav = `<nav class="blog-sidebar-nav" aria-label="${navLabel}"><span class="blog-sidebar-label">${navLabel}</span><ol>${items}</ol></nav>`;
  }
  return nav + '\n      ' + progress;
}

// Approximate reading time (~180 wpm for RU prose).
function readTime(md, lang = 'ru') {
  const words = stripMd(md).replace(/[#>*`|:-]/g, ' ').split(/\s+/).filter(Boolean).length;
  const min = Math.max(1, Math.round(words / 180));
  return `${min} ${LOCALES[lang]?.readTime || (lang === 'en' ? 'min read' : 'мин чтения')}`;
}

function humanDate(iso, lang = 'ru') {
  if (LOCALES[lang]) return localDate(iso, lang);
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'en') return `${MONTHS_EN[m - 1]} ${d}, ${y}`;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function shortDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

// "Изменено <дата>" под текстом статьи. Пост, уже стоящий в индексе, живёт
// дальше: факты в нём стареют и правятся. Дата публикации остаётся датой
// публикации (её знают ссылающиеся и агрегаторы), а правку показывает
// отдельная строка — и она же уходит в JSON-LD dateModified как сигнал
// свежести для поиска.
//
// Источник — поле `updated:` во фронтматтере, а НЕ mtime файла и не git log:
// массовые проходы (apply-typography.js, билд-коммиты вроде «массовый
// билд-апдейт») трогают все 180 постов разом и проставили бы всем одну дату,
// хотя текст в них никто не менял. Дату ставит автор правки, руками.
function updatedNoteHtml(p, lang) {
  if (!p.updated) return '';
  const label = LOCALES[lang]?.updated || (lang === 'en' ? 'Updated' : 'Изменено');
  return `<p class="blog-updated"><time datetime="${p.updated}">${label} ${humanDate(p.updated, lang)}</time></p>`;
}

// Related posts widget (bottom of article) — RELATED_TAG_COUNT ranked by
// shared tags (ties broken by recency), plus RELATED_RANDOM_COUNT picked at
// random from the rest. Pure tag-ranking clusters posts into "islands" —
// tightly tag-linked groups that only ever point at each other, leaving
// posts outside the cluster unreachable via this widget. The random slots
// are a deliberate escape hatch out of that cluster.
// The "random" pick is seeded by the post's own slug (not Math.random()) so
// a rebuild with unchanged data reproduces the same picks — otherwise every
// full site rebuild would rewrite every single post's HTML for no reason.
const RELATED_TAG_COUNT = 4;
const RELATED_RANDOM_COUNT = 2;
const RELATED_COUNT = RELATED_TAG_COUNT + RELATED_RANDOM_COUNT;

function seededRandom(seed) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return function next() {
    h ^= h << 13; h >>>= 0;
    h ^= h >>> 17;
    h ^= h << 5; h >>>= 0;
    return h / 4294967296;
  };
}

function pickRelated(post, allPosts, n = RELATED_COUNT) {
  const others = allPosts.filter(p => p.slug !== post.slug);

  const tagPicks = others
    .map(p => ({ p, shared: p.tags.filter(t => post.tags.includes(t)).length }))
    .sort((a, b) => b.shared - a.shared || b.p.date.localeCompare(a.p.date))
    .slice(0, Math.max(0, n - RELATED_RANDOM_COUNT))
    .map(s => s.p);

  const pickedSlugs = new Set(tagPicks.map(p => p.slug));
  const pool = others.filter(p => !pickedSlugs.has(p.slug));
  const rand = seededRandom(post.slug);
  const randomPicks = [];
  while (randomPicks.length < RELATED_RANDOM_COUNT && pool.length) {
    const idx = Math.floor(rand() * pool.length);
    randomPicks.push(pool.splice(idx, 1)[0]);
  }

  return [...tagPicks, ...randomPicks].slice(0, n);
}

function blogCardDateHtml(date) {
  return `<div class="blog-card-date"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -1px; margin-right: 3px; opacity: 0.7;"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>${shortDate(date)}</div>`;
}

function blogCardViewsHtml(count) {
  return `
          <div class="blog-card-views">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -1px; margin-right: 2px; opacity: 0.7;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${count}
          </div>`;
}

function blogCardCtaHtml(label) {
  return `
          <div class="blog-card-cta">${esc(label)}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>`;
}

function blogCardTagsHtml(tags) {
  if (!tags || !tags.length) return '';
  return `<div class="blog-card-tags">${tags.map(t => `<span class="blog-card-tag">${esc(t)}</span>`).join('')}</div>`;
}

const { blogTool, withFinderLink } = require('./lib/blog-tools');

function translatedCover(p, lang) {
  const stem = coverStem(p.slug, lang);
  return stem === p.slug ? p : { ...p, cover: authoredCover(stem) };
}

const coverDescriptions = require('./lib/blog-cover-alt.json');

function articleArt(post, lang) {
  const stem = coverStem(post.slug, lang);
  const title = lang === 'en' ? post.title_en : post.title;
  const src = authoredCover(stem);
  // A separately drawn translation needs its own description. The shared
  // artwork can use the description written in the reader's language.
  const alt = coverDescriptions[stem]?.[lang] || '';
  return { stem, src, alt, title };
}

function articleImages(post, lang) {
  const { stem, src, alt, title } = articleArt(post, lang);
  const social = ogImageFor(stem);
  if (!src) return social;
  return [{
    '@type': 'ImageObject', url: BASE_URL + src, contentUrl: BASE_URL + src,
    encodingFormat: 'image/webp', name: title, ...(alt && { description: alt }),
  }, social];
}

function localizedArtwork(post, lang, i = 0) {
  const { stem, src, alt, title } = articleArt(post, lang);
  const dims = ogImageDims(stem);
  const hero = src
    ? `<div class="blog-article-cover has-art" id="cover"><img src="${esc(src)}" alt="${esc(alt)}" fetchpriority="high"></div>`
    : `<div class="blog-article-cover" style="${coverGradient(i)}" aria-hidden="true">${iconSvg(pickIcon(post.slug), 72, 'blog-article-icon')}</div>`;
  return {
    COVER_ART: hero,
    OG_IMAGE: ogImageFor(stem),
    OG_IMAGE_ALT: esc(alt || title),
    OG_IMAGE_WIDTH: dims.width,
    OG_IMAGE_HEIGHT: dims.height,
  };
}

function blogCardCover(p, i, tags) {
  const style = p.cover ? '' : ` style="${coverGradient(i)}"`;
  const art = p.cover
    ? `<img src="${esc(p.cover)}" alt="" width="1200" height="675" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover">`
    : iconSvg(pickIcon(p.slug), 40, 'blog-card-icon');
  return `<div class="blog-card-cover"${style} aria-hidden="true">${blogCardTagsHtml(tags)}${art}</div>`;
}

function relatedCard(p, i, lang, views = {}, prefix = '../') {
  const title = lang === 'en' ? p.title_en : p.title;
  const tags = lang === 'en' ? p.tags_en : p.tags;
  const count = views[p.slug] || 0;
  const ctaLabel = LOCALES[lang]?.read || (lang === 'en' ? 'Read article' : 'Читать статью');
  return `<a class="blog-card" href="${prefix}${p.slug}/" data-date="${p.date}" data-views="${count}">
        ${blogCardCover(translatedCover(p, lang), i, tags)}
        <div class="blog-card-body">
          <div class="blog-card-meta">
            ${blogCardDateHtml(p.date)}
            ${blogCardViewsHtml(count)}
          </div>
          <div class="blog-card-title">${esc(typo(title))}</div>
          ${blogCardCtaHtml(ctaLabel)}
        </div>
      </a>`;
}

function relatedCardsHtml(list, lang, views) {
  return list.map((p, i) => relatedCard(p, i, lang, views)).join('\n      ');
}

// Strip inline markdown markers for plain-text excerpts/descriptions.
function stripMd(text) {
  return text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

// Фронтматтер `updated:` — дата правки уже опубликованного поста (см.
// updatedNoteHtml). Молча отбрасываем то, что показывать нельзя: кривой
// формат и дату, которая не позже публикации (там правка ничего не значит —
// пост в этот день и вышел). Оба случая печатаем предупреждением, чтобы
// опечатка в дате не растворилась в выводе сборки.
function parseUpdated(meta, slug) {
  const raw = (meta.updated || '').trim();
  if (!raw) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    console.warn(`⚠ ${slug}: updated: "${raw}" — ожидается YYYY-MM-DD, поле пропущено`);
    return '';
  }
  const date = meta.date || '';
  if (date && raw <= date) {
    console.warn(`⚠ ${slug}: updated: ${raw} не позже date: ${date} — поле пропущено`);
    return '';
  }
  return raw;
}

function firstParagraph(md) {
  for (const block of md.split(/\n\s*\n/)) {
    const t = block.trim();
    if (t && !/^(#|---|[-*]\s|\d+\.\s)/.test(t)) return stripMd(t.replace(/\s+/g, ' '));
  }
  return '';
}

function blogAlternates(slug, localizedSlugs) {
  const suffix = slug ? `blog/${slug}/` : 'blog/';
  const ruUrl = `${BASE_URL}/${suffix}`;
  const extra = Object.entries(localizedSlugs)
    .filter(([, slugs]) => slug ? slugs.has(slug) : slugs.size > 0)
    .map(([lang]) => `  <link rel="alternate" hreflang="${LOCALES[lang].locale}" href="${BASE_URL}/${lang}/${suffix}">`);
  return [hreflangBlock(ruUrl, `${BASE_URL}/en/${suffix}`), ...extra].join('\n');
}

function localizedBlogHtml(html, source, lang, allSlugs) {
  const { locale, ogLocale } = LOCALES[lang];
  const out = transformToEn(html, source, DICTS[lang])
    .replace(/<html lang="en"/, `<html lang="${locale}"`)
    .replace("<script>window.__LANG__='en';</script>", localizedRuntime(lang))
    .replace(/\bcontent="en_US"/g, `content="${ogLocale}"`)
    .replace(/(i18n-dict)-en(?=(?:\.min)?\.js)/g, `$1-${lang}`)
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")https:\/\/trace-logos\.ru\/en\//g, `$1${BASE_URL}/${lang}/`)
    .replace(/(<a\b[^>]*?\shref=")https:\/\/trace-logos\.ru(?=\/(?:en\/)?blog\/)/g, '$1')
    .replace(/<a\b[^>]*?\shref="\/(?:en\/)?blog\/([a-z0-9-]+)(?=[/?#"])[^>]*>(.*?)<\/a>/gs,
      (link, slug, label) => allSlugs.has(slug) ? link : label)
    .replace('</head>', '  <link rel="stylesheet" href="/css/localized-links.css">\n</head>');
  return localizeSiteLinks(out, lang);
}

function articleAuthor(post, lang) {
  if (post.author) return { '@type': 'Person', name: post.author };
  return lang === 'ru' ? AUTHOR : AUTHOR_EN;
}

function authorHtml(author) {
  const name = esc(author.name);
  if (!author.url) return `<span class="blog-author">${name}</span>`;
  return `<a class="blog-author" rel="author" href="${esc(new URL(author.url).pathname)}" hreflang="ru">${name}</a>`;
}

function blogJsonLd(entries) {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': entries }, null, 2).replace(/</g, '\\u003c');
}

function blogBreadcrumbs(lang, post) {
  const blogUrl = `${BASE_URL}/${lang}/blog/`;
  return {
    '@type': 'BreadcrumbList',
    'itemListElement': [
      { '@type': 'ListItem', position: 1, name: "Trace Logo's", item: `${BASE_URL}/${lang}/` },
      { '@type': 'ListItem', position: 2, name: LOCALES[lang].blog, item: blogUrl },
      ...(post ? [{ '@type': 'ListItem', position: 3, name: post.title, item: `${blogUrl}${post.slug}/` }] : []),
    ],
  };
}

function writeLocalizedPost(post, posts, vars, lang, allSlugs, views) {
  const postUrl = `${BASE_URL}/${lang}/blog/${post.slug}/`;
  const author = articleAuthor(post, lang);
  const parsed = mdToHtml(post.body, lang, post.figure);
  const assets = widgetAssets(parsed.widgets, vars.REL, /class="blog-code"/.test(parsed.body));
  const localizedVars = {
    ...vars,
    ...localizedArtwork(post, lang),
    HOME_REL: '/',
    DATA_BASE: '/',
    TITLE: esc(`${post.title} · Trace Logo's`),
    META_DESC: esc(post.description),
    H1: esc(post.title),
    OG_TITLE: esc(post.title),
    DATE_HUMAN: humanDate(post.date, lang),
    UPDATED_NOTE: updatedNoteHtml(post, lang),
    AUTHOR_HTML: authorHtml(author),
    READ_TIME: readTime(post.body, lang),
    JSON_LD: blogJsonLd([blogBreadcrumbs(lang, post), {
      '@type': 'BlogPosting', headline: post.title, description: post.description,
      datePublished: post.date, dateModified: post.updated || post.date,
      url: postUrl, inLanguage: LOCALES[lang].locale, image: articleImages(post, lang), author,
      publisher: { '@type': 'Organization', '@id': `${BASE_URL}/#organization`, name: "Trace Logo's" },
      mainEntityOfPage: postUrl,
    }]),
    CATALOG_FOOTER: parsed.footer,
    BODY: withFinderLink(parsed.body, post.slug, lang),
    RELATED_TOOL: blogTool(post.slug, lang),
    SIDEBAR: buildSidebar(parsed.headings, lang),
    RELATED_POSTS: relatedCardsHtml(pickRelated(post, posts), lang, views),
    WIDGET_CSS: assets.head,
    WIDGET_JS: assets.scripts,
  };
  const out = localizedBlogHtml(
    T_POST.replace(/\{\{(\w+)\}\}/g, (_, key) => localizedVars[key] ?? ''),
    `blog/${post.slug}/index.html`, lang, allSlugs);
  const directory = path.join(ROOT, lang, 'blog', post.slug);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), out, 'utf8');
}

// Local builds include the queue. Keep the published feed newest first,
// then show upcoming posts in the order readers will receive them.
function feedOrder(posts) {
  if (process.env.TRACE_BLOG_INCLUDE_SCHEDULED !== '1') return posts;
  const today = localPublicationDay();
  const published = posts.filter(p => p.date <= today);
  const scheduled = posts.filter(p => p.date > today).sort((a, b) => a.date.localeCompare(b.date));
  return published.concat(scheduled);
}

function writeLocalizedIndex(posts, lang, localizedSlugs, allSlugs, views) {
  const directory = path.join(ROOT, lang, 'blog');
  pruneLocalizedPosts(directory, posts);
  if (!posts.length) {
    const stale = path.join(directory, 'index.html');
    if (fs.existsSync(stale)) fs.unlinkSync(stale);
    return;
  }
  const url = `${BASE_URL}/${lang}/blog/`;
  const cards = feedOrder(posts).map((post, i) => relatedCard(post, i, lang, views, ''));
  const vars = {
    REL: '../', HOME_REL: '/', DATA_BASE: '/',
    JSON_LD: blogJsonLd([blogBreadcrumbs(lang), {
      '@type': 'Blog', name: LOCALES[lang].blogTitle, url, inLanguage: LOCALES[lang].locale,
      blogPost: posts.map(post => ({
        '@type': 'BlogPosting', headline: post.title, url: `${url}${post.slug}/`, datePublished: post.date,
      })),
    }]),
    POST_CARDS: interleaveAds(cards),
  };
  const html = replaceIndexAlternates(T_INDEX.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? ''), localizedSlugs);
  const out = localizedBlogHtml(html, 'blog/index.html', lang, allSlugs);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), out, 'utf8');
}

function replaceIndexAlternates(html, localizedSlugs) {
  return html.replace(/<link rel="alternate" hreflang="ru"[^>]*>\s*<link rel="alternate" hreflang="en"[^>]*>\s*<link rel="alternate" hreflang="x-default"[^>]*>/,
    blogAlternates(null, localizedSlugs));
}

// Both the static generator and local development server use the same markup.
function readPost(f) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, russianSource(f)), 'utf8');
  const { meta, body, body_en } = parseFrontmatter(raw);
  const english = f.endsWith('.md') ? null :
    parseArticleMarkdown(fs.readFileSync(path.join(POSTS_DIR, f, 'en.md'), 'utf8'));
  if (english) {
    for (const [key, value] of Object.entries(english.meta)) meta[key + '_en'] = value;
  }
  const slug = meta.slug || articleSlug(f);
  const tags = meta.tags ? meta.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
  const tags_en = meta.tags_en ? meta.tags_en.split(',').map(t => t.trim()).filter(Boolean) : tags;
  return {
    slug,
    title: meta.title || slug,
    title_en: meta.title_en || meta.title || slug,
    description: meta.description || firstParagraph(body).slice(0, 160),
    description_en: meta.description_en || meta.description || firstParagraph(body).slice(0, 160),
    date: meta.date || '1970-01-01',
    author: meta.author || '',
    figure: articleFigure(meta.figure, slug),
    updated: parseUpdated(meta, slug),
    excerpt: firstParagraph(body).slice(0, 180),
    tags,
    tags_en,
    cover: authoredCover(slug) || meta.cover || '',
    body,
    body_en: (english ? english.body : body_en) || null,
  };
}

function renderPost(p, i, posts, views, localizedSlugs) {
  const rel = '../../';
  const fullUrl = `${BASE_URL}/blog/${p.slug}/`;
  const author = articleAuthor(p, 'ru');
  const jsonLd = blogJsonLd([
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Блог", "item": `${BASE_URL}/blog/` },
        { "@type": "ListItem", "position": 3, "name": p.title, "item": fullUrl },
      ],
    },
    {
      "@type": "BlogPosting",
      "headline": p.title,
      "description": p.description,
      "datePublished": p.date,
      "dateModified": p.updated || p.date,
      "url": fullUrl,
      "inLanguage": "ru",
      "image": articleImages(p, 'ru'),
      "author": author,
      "publisher": { "@type": "Organization", "@id": `${BASE_URL}/#organization`, "name": "Trace Logo's" },
      "mainEntityOfPage": fullUrl,
    },
  ]);

  const { body: ruBody, headings: ruHeadings, widgets: ruWidgets, footer: ruFooter } = mdToHtml(p.body, 'ru', p.figure);
  const { body: enBody, headings: enHeadings, widgets: enWidgets, footer: enFooter } =
    p.body_en ? mdToHtml(p.body_en, 'en', p.figure) : mdToHtml(p.body, 'en', p.figure);
  // Один набор css/js на обе версии: RU и EN тела пишутся отдельно и виджет
  // может стоять только в одном из них.
  const assets  = widgetAssets(new Set([...ruWidgets, ...enWidgets]), rel,
    /class="blog-code"/.test(ruBody + enBody));
  const related = pickRelated(p, posts);
  const vars = {
    REL: rel,
    HOME_REL: rel,
    DATA_BASE: rel,
    TITLE: esc(`${p.title} · Trace Logo's`),
    META_DESC: esc(p.description),
    CANONICAL_URL: fullUrl,
    HREFLANG_TAGS: blogAlternates(p.slug, localizedSlugs),
    OG_TITLE: esc(p.title),
    ...localizedArtwork(p, 'ru', i),
    DATE_ISO: p.date,
    DATE_HUMAN: humanDate(p.date),
    MODIFIED_META: p.updated
      ? `\n  <meta property="article:modified_time" content="${p.updated}">`
      : '',
    UPDATED_NOTE: updatedNoteHtml(p, 'ru'),
    AUTHOR_HTML: authorHtml(author),
    READ_TIME: readTime(p.body, 'ru'),
    VIEWS: views[p.slug] || 0,
    JSON_LD: jsonLd,
    H1: esc(typo(p.title)),
    CATALOG_FOOTER: ruFooter,
    BODY: withFinderLink(ruBody, p.slug, 'ru'),
    RELATED_TOOL: blogTool(p.slug, 'ru'),
    SIDEBAR: buildSidebar(ruHeadings, 'ru'),
    RELATED_POSTS: relatedCardsHtml(related, 'ru', views),
    WIDGET_CSS: assets.head,
    WIDGET_JS: assets.scripts,
  };
  const html = T_POST.replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (!(k in vars)) { console.warn(`Unknown placeholder {{${k}}}`); return ''; }
    return vars[k];
  });
  // EN page — English title/meta/JSON-LD + EN body when available
  const enFullUrl = `${BASE_URL}/en/blog/${p.slug}/`;
  const enAuthor = articleAuthor(p, 'en');
  const enJsonLd = blogJsonLd([
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": `${BASE_URL}/en/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/en/blog/` },
        { "@type": "ListItem", "position": 3, "name": p.title_en, "item": enFullUrl },
      ],
    },
    {
      "@type": "BlogPosting",
      "headline": p.title_en,
      "description": p.description_en,
      "datePublished": p.date,
      "dateModified": p.updated || p.date,
      "url": enFullUrl,
      "inLanguage": "en",
      "image": articleImages(p, 'en'),
      "author": enAuthor,
      "publisher": { "@type": "Organization", "@id": `${BASE_URL}/#organization`, "name": "Trace Logo's" },
      "mainEntityOfPage": enFullUrl,
    },
  ]);
  const enVars = {
    ...vars,
    ...localizedArtwork(p, 'en', i),
    HOME_REL: '/en/',
    DATA_BASE: '/',
    TITLE: esc(`${p.title_en} · Trace Logo's`),
    META_DESC: esc(p.description_en),
    OG_TITLE: esc(p.title_en),
    H1: esc(typo(p.title_en)),
    DATE_HUMAN: humanDate(p.date, 'en'),
    UPDATED_NOTE: updatedNoteHtml(p, 'en'),
    AUTHOR_HTML: authorHtml(enAuthor),
    READ_TIME: readTime(p.body_en || p.body, 'en'),
    VIEWS: views[p.slug] || 0,
    JSON_LD: enJsonLd,
    CATALOG_FOOTER: enFooter,
    BODY: withFinderLink(enBody, p.slug, 'en'),
    RELATED_TOOL: blogTool(p.slug, 'en'),
    SIDEBAR: buildSidebar(enHeadings, 'en'),
    RELATED_POSTS: relatedCardsHtml(related, 'en', views),
  };
  const htmlEn = transformToEn(
    T_POST.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in enVars ? enVars[k] : '')),
    `blog/${p.slug}/index.html`,
    EN
  );
  return { html, htmlEn, vars };
}

async function main() {
  if (!fs.existsSync(POSTS_DIR)) { console.error('✗ blog/posts/ not found'); process.exit(1); }
  const views = await getBlogViews();

  const files = articleEntries(POSTS_DIR);
  const posts = files.map(readPost).sort((a, b) => b.date.localeCompare(a.date));   // newest first
  if (blogViewsRequired() && !posts.some(post => views[post.slug] > 0)) {
    throw new Error('В статистике Supabase нет просмотров ни одной статьи из текущего выпуска.');
  }

  const localizedPosts = loadLocalizedPosts(ROOT, posts);
  const localizedBySlug = Object.fromEntries(Object.entries(localizedPosts).map(([lang, entries]) =>
    [lang, new Map(entries.map(post => [post.slug, post]))]));
  const localizedSlugs = Object.fromEntries(Object.entries(localizedBySlug).map(([lang, entries]) =>
    [lang, new Set(entries.keys())]));
  const allSlugs = new Set(blogBuildPosts(posts).map(post => post.slug));

  if (DRY_RUN) {
    for (const [lang, entries] of Object.entries(localizedPosts)) console.log(`${lang}/blog/ (${entries.length} posts)`);
    posts.forEach(p => console.log(`blog/${p.slug}/index.html  — ${p.title}`));
    console.log(`\nblog/index.html  (${posts.length} posts)`);
    return;
  }

  // ── Post pages ──
  posts.forEach((p, i) => {
    const { html, htmlEn, vars } = renderPost(p, i, posts, views, localizedSlugs);
    const outPath = path.join(ROOT, 'blog', p.slug, 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');

    const enOutPath = path.join(ROOT, 'en', 'blog', p.slug, 'index.html');
    fs.mkdirSync(path.dirname(enOutPath), { recursive: true });
    fs.writeFileSync(enOutPath, htmlEn, 'utf8');

    for (const [lang, entries] of Object.entries(localizedBySlug)) {
      const localized = entries.get(p.slug);
      if (localized) writeLocalizedPost(localized, localizedPosts[lang], vars, lang, allSlugs, views);
    }
  });

  // ── Index page ──
  const ordered = feedOrder(posts);
  const cards = ordered.map((p, i) => {
    const count = views[p.slug] || 0;
    return `<a class="blog-card" href="${p.slug}/" data-date="${p.date}" data-views="${count}">
        ${blogCardCover(p, i, p.tags)}
        <div class="blog-card-body">
          <div class="blog-card-meta">
            ${blogCardDateHtml(p.date)}
            ${blogCardViewsHtml(count)}
          </div>
          <div class="blog-card-title">${esc(typo(p.title))}</div>
          ${blogCardCtaHtml('Читать статью')}
        </div>
      </a>`;
  });
  const cardsHtml = interleaveAds(cards);

  const indexJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Блог", "item": `${BASE_URL}/blog/` },
        ],
      },
      {
        "@type": "Blog",
        "name": "Блог Trace Logo's",
        "url": `${BASE_URL}/blog/`,
        "inLanguage": "ru",
        "blogPost": posts.map(p => ({
          "@type": "BlogPosting",
          "headline": p.title,
          "url": `${BASE_URL}/blog/${p.slug}/`,
          "datePublished": p.date,
        })),
      },
    ],
  }, null, 2);

  const indexHtml = replaceIndexAlternates(T_INDEX, localizedSlugs).replace(/\{\{(\w+)\}\}/g, (_, k) => {
    if (k === 'REL' || k === 'HOME_REL' || k === 'DATA_BASE') return '../';
    if (k === 'JSON_LD') return indexJsonLd;
    if (k === 'POST_CARDS') return cardsHtml;
    console.warn(`Unknown placeholder {{${k}}}`); return '';
  });
  fs.writeFileSync(path.join(ROOT, 'blog', 'index.html'), indexHtml, 'utf8');

  // ── EN blog index — same structure, English card titles ──
  const enCards = ordered.map((p, i) => {
    const count = views[p.slug] || 0;
    return `<a class="blog-card" href="${p.slug}/" data-date="${p.date}" data-views="${count}">
        ${blogCardCover(translatedCover(p, 'en'), i, p.tags_en)}
        <div class="blog-card-body">
          <div class="blog-card-meta">
            ${blogCardDateHtml(p.date)}
            ${blogCardViewsHtml(count)}
          </div>
          <div class="blog-card-title">${esc(typo(p.title_en))}</div>
          ${blogCardCtaHtml('Read article')}
        </div>
      </a>`;
  });
  const enCardsHtml = interleaveAds(enCards);
  const enIndexJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Trace Logo's", "item": `${BASE_URL}/en/` },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/en/blog/` },
        ],
      },
      {
        "@type": "Blog",
        "name": "Trace Logo's Blog",
        "url": `${BASE_URL}/en/blog/`,
        "inLanguage": "en",
        "blogPost": posts.map(p => ({
          "@type": "BlogPosting",
          "headline": p.title_en,
          "url": `${BASE_URL}/en/blog/${p.slug}/`,
          "datePublished": p.date,
        })),
      },
    ],
  }, null, 2);
  const enIndexHtml = transformToEn(
    replaceIndexAlternates(T_INDEX, localizedSlugs).replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (k === 'REL' || k === 'HOME_REL' || k === 'DATA_BASE') return '/';
      if (k === 'JSON_LD') return enIndexJsonLd;
      if (k === 'POST_CARDS') return enCardsHtml;
      return '';
    }),
    'blog/index.html',
    EN
  );
  fs.mkdirSync(path.join(ROOT, 'en', 'blog'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'en', 'blog', 'index.html'), enIndexHtml, 'utf8');

  for (const [lang, entries] of Object.entries(localizedPosts)) {
    writeLocalizedIndex(entries, lang, localizedSlugs, allSlugs, views);
    console.log(`✓ Blog (${lang}): ${entries.length} translated posts`);
  }
  console.log(`✓ Blog: ${posts.length} posts + index (RU + EN)`);
}

module.exports = { readPost, renderPost, relatedCard };
if (require.main === module) main().catch(err => { console.error(err); process.exit(1); });
