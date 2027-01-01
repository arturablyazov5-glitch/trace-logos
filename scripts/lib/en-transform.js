// ─────────────────────────────────────────────────────────────────────────────
// en-transform.js — запекание английской статики в /en/ на этапе сборки.
//
// Перевод НЕ должен зависеть от JS в рантайме (поисковики, особенно Яндекс,
// плохо рендерят JS). Поэтому /en/ страницы получают английский текст прямо
// в HTML. Источник переводов — js/i18n-dict-<lang>.js (те же, что и у рантайма).
//
// Две операции:
//   enChrome(html, relPath) — lang=en, window.__LANG__, абсолютные пути,
//                             canonical/og:url с префиксом /en/.
//   bakeI18n(html, EN)      — заменяет текст элементов с data-i18n / data-label
//                             на английский из словаря; placeholder/aria-атрибуты;
//                             разворачивает data-*-en подсказки (h1/faq/section).
// ─────────────────────────────────────────────────────────────────────────────
const fs   = require('fs');
const path = require('path');
const { URL } = require('url');

const ROOT        = path.join(__dirname, '..', '..');
const BASE_ORIGIN = 'https://trace-logos.ru';

// Языки, у которых есть словарь js/i18n-dict-<lang>.js. Держать в синхроне с LANGS
// в js/i18n.js — scripts/test-i18n.js падает, если списки разошлись.
const LANGS   = ['ru', 'en', 'es', 'pt-br'];
const DEFAULT = 'ru';

// js/i18n-dict-*.js — браузерные ESM (нет build-step), Node не может их require().
// Читаем исходник и исполняем тело модуля в изолированной функции: `export const`
// → `const`, затем возвращаем DICT. Файлы наши и доверенные (без import-ов и
// сайд-эффектов), поэтому eval здесь безопасен и даёт ОДИН источник переводов.
//
// Рантайм грузит ровно один словарь (только язык страницы), билду нужны все сразу —
// поэтому здесь собираем их обратно в { ru: {...}, en: {...} }: ту же форму, что
// loadDict() возвращал до разделения файла, чтобы все 8 вызывающих скриптов
// (`loadDict().en`) продолжали работать без правок.
function loadDict() {
  const out = {};
  for (const lang of LANGS) {
    const src = fs.readFileSync(path.join(ROOT, 'js', `i18n-dict-${lang}.js`), 'utf8')
      .replace(/export\s+const\s+/g, 'const ');
    out[lang] = new Function(src + '\nreturn DICT;')();
  }
  return out;
}

const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// ── chrome: lang / paths / canonical ──────────────────────────────────────────

// Any href/src NOT starting with a URL scheme (http:, mailto:, javascript: …),
// "//" (protocol-relative), "/" (already absolute) or "#" (in-page anchor) is
// relative — including bare paths with no leading "./" like the hand-written
// homepage's href="css/home.css" or href="logos/". Values containing "${" are
// JS template-literal placeholders from inline <script> source (e.g. the Figma
// plugin's `cardHtml` building `src="${escAttr(...)}"` as a JS string, not a
// real HTML attribute) — leave those untouched.
const isRelativePath = (rel) => rel !== '' && !rel.includes('${') && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(rel);

// Data feeds have no /en/ mirror (logos.json, emoji.json, llms.txt, sitemap.xml…) —
// <a> links to these must keep pointing at the root, not get an /en/ prefix.
const isDataFeed = (rel) => /\.(?:json|txt|xml)$/i.test(rel);

// /assets/ has no /en/ mirror either — download links (SVG/PNG/ICNS/ZIP/…) built
// as site-absolute "/assets/logos/..." must keep pointing at the root, same as
// isDataFeed above, or they 404 under /en/assets/.
const isAssetPath = (rel) => /^\/(?:assets\/|favicon\.ico(?:[?#]|$))/.test(rel);

// Some hand-authored pages (404.html, admin/index.html) already write internal
// <a> links as site-root-absolute ("/logos/", "/#h-collections") rather than
// relative. Those bypass isRelativePath entirely, so without this they'd stay
// pointing at the RU page even inside the /en/ mirror.
// Localized blog widgets already supply absolute /es/ and /pt-br/ links
// before the shared chrome pass. Preserve the existing language exactly once.
const isSiteAbsolutePath = (rel) => /^\/(?!\/|(?:en|es|pt-br)\/)/.test(rel) && !isDataFeed(rel) && !isAssetPath(rel);

// Исходники плагинов и расширений (code.js, ui.html, README.md… рядом с лендингом
// tools/figma-plugins/<slug>/) — файлы для ручной установки, в /en/ их не
// зеркалим (ни ui.html, ни code.js): ссылка на них остаётся корневой, иначе 404.
// index.html лендинга сюда не попадает — он как раз зеркалится.
const isProductSourceFile = (abs) =>
  /^\/tools\/(?:figma-plugins|extensions)\/[^/]+\/[^/]+\.(?:js|html|md|zip|css)$/i.test(abs.split(/[?#]/)[0]) &&
  !/\/index\.html$/i.test(abs.split(/[?#]/)[0]);

function makePathsAbsolute(html, sourceRelPath) {
  const baseUrl   = `${BASE_ORIGIN}/${sourceRelPath}`;
  // <a> tags are page navigation. This function only ever runs while building the
  // /en/ mirror (see callers), so an internal page link must resolve to a URL
  // still inside /en/ — otherwise "logos/" on the homepage becomes "/logos/"
  // (the RU page) instead of "/en/logos/". Resolve those against an /en/-prefixed
  // base instead of the root one used for shared assets.
  const enBaseUrl = `${BASE_ORIGIN}/en/${sourceRelPath}`;
  const resolve = (rel, base) => {
    if (!isRelativePath(rel)) return null;
    try { const u = new URL(rel, base); return u.pathname + u.search + u.hash; } catch { return null; }
  };
  html = html.replace(
    /(<(?:link|script|img|source)\b[^>]*?\s(?:href|src))="([^"]*)"/gi,
    (m, pre, rel) => {
      const abs = resolve(rel, baseUrl);
      return abs ? `${pre}="${abs}"` : m;
    }
  );
  html = html.replace(
    /(<a\b[^>]*?\shref)="([^"]*)"/gi,
    (m, pre, rel) => {
      // The founder profile is published only in Russian.
      if (rel.startsWith('/rafael-mansurov/')) return m;
      if (isSiteAbsolutePath(rel)) return `${pre}="/en${rel}"`;
      let abs = resolve(rel, isDataFeed(rel) ? baseUrl : enBaseUrl);
      if (abs && isProductSourceFile(resolve(rel, baseUrl) || '')) abs = resolve(rel, baseUrl);
      return abs ? `${pre}="${abs}"` : m;
    }
  );
  html = html.replace(
    /(window\.__\w+__\s*=\s*['"])((?:\.\.\/|\.\/)[^'"]*)(['"]\s*;)/g,
    (m, pre, rel, post) => {
      const abs = resolve(rel, baseUrl);
      return abs ? `${pre}${abs}${post}` : m;
    }
  );
  return html;
}

function enChrome(html, sourceRelPath) {
  html = html.replace(/<html(\s+lang="[^"]*")?(\s*)>/,
    (m, _lang, sp) => `<html lang="en"${sp || ' '}>`);
  html = makePathsAbsolute(html, sourceRelPath);
  // Detail pages use a root-relative action. Keep the form in the same
  // catalog language on Enter, including when scripts are unavailable.
  html = html.replace(/(<form\b[^>]*\bid="seo-search-form"[^>]*\saction=")\/logos\/"/g, '$1/en/logos/"');
  html = html.replaceAll('class="mcp-nav-link" href="/mcp/"', 'class="mcp-nav-link" href="/en/mcp/"');
  html = html.replaceAll('href="/mcp/#connect"', 'href="/en/mcp/#connect"');
  // (?!en\/) — EN-пара лендинга (scripts/lib/en-landings.js) может уже нести
  // /en/ canonical; без защиты получился бы /en/en/. То же с __LANG__.
  html = html.replace(
    /(<link\s+rel="canonical"\s+href=")https:\/\/trace-logos\.ru\/(?!en\/)/,
    `$1${BASE_ORIGIN}/en/`
  );
  html = html.replace(
    /(<meta\s+property="og:url"\s+content=")https:\/\/trace-logos\.ru\/(?!en\/)/,
    `$1${BASE_ORIGIN}/en/`
  );
  if (!html.includes("<script>window.__LANG__='en';</script>")) {
    html = html.replace('<meta charset="UTF-8">',
      '<meta charset="UTF-8">\n  <script>window.__LANG__=\'en\';</script>');
  }
  html = html.replace(/\bcontent="ru_RU"/g, 'content="en_US"');
  // Подсказка <link rel="modulepreload"> в исходнике всегда указывает на русский
  // словарь (RU — язык по умолчанию). На /en/ странице js/i18n.js импортирует
  // английский; без этой замены браузер прогрел бы не тот файл — качал бы оба.
  // Хвост после -ru обязан допускать и .min (build-js-minify.js), и ?v=…
  // (build-cache-bust.js): обе конвенции появились ПОЗЖЕ этой замены, и с
  // 2026-08 она молча не срабатывала — каждая /en/ страница прогревала русский
  // словарь и тянула оба файла. Тот же класс промаха, что был у test-css-parity.js.
  html = html.replace(
    /(<link\b[^>]*\brel="modulepreload"[^>]*\bhref="[^"]*i18n-dict)-ru((?:\.min)?\.js(?:\?[^"]*)?")/g,
    '$1-en$2',
  );
  return html;
}

// ── bake: data-i18n / data-label inner text + placeholder/aria attrs ──────────

function bakeI18n(html, EN) {
  // Inner text for [data-i18n] and [data-label] (elements contain plain text only).
  for (const attr of ['data-i18n', 'data-label']) {
    const re = new RegExp(`(<(\\w+)\\b[^>]*\\b${attr}="([^"]+)"[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g');
    html = html.replace(re, (m, open, tag, key, inner, close) => {
      const v = EN[key];
      if (v == null || typeof v === 'function') return m;
      return open + escHtml(v) + close;
    });
  }
  // placeholder attribute for [data-i18n-placeholder]
  html = html.replace(/<[a-zA-Z][^>]*\bdata-i18n-placeholder="[^"]+"[^>]*>/g, (tag) => {
    const key = tag.match(/data-i18n-placeholder="([^"]+)"/)[1];
    const v = EN[key];
    if (v == null || typeof v === 'function') return tag;
    if (/ placeholder="/.test(tag)) return tag.replace(/ placeholder="[^"]*"/, ` placeholder="${escAttr(v)}"`);
    return tag.replace(/\s*>$/, ` placeholder="${escAttr(v)}">`);
  });
  // aria-label attribute for [data-i18n-aria]
  html = html.replace(/<[a-zA-Z][^>]*\bdata-i18n-aria="[^"]+"[^>]*>/g, (tag) => {
    const key = tag.match(/data-i18n-aria="([^"]+)"/)[1];
    const v = EN[key];
    if (v == null || typeof v === 'function') return tag;
    if (/\baria-label="/.test(tag)) return tag.replace(/\baria-label="[^"]*"/, `aria-label="${escAttr(v)}"`);
    return tag.replace(/\s*>$/, ` aria-label="${escAttr(v)}">`);
  });
  // content attribute for [data-i18n-content] (meta description, og tags)
  html = html.replace(/<[a-zA-Z][^>]*\bdata-i18n-content="[^"]+"[^>]*>/g, (tag) => {
    const key = tag.match(/data-i18n-content="([^"]+)"/)[1];
    const v = EN[key];
    if (v == null || typeof v === 'function') return tag;
    if (/ content="/.test(tag)) return tag.replace(/ content="[^"]*"/, ` content="${escAttr(v)}"`);
    return tag.replace(/\s*>$/, ` content="${escAttr(v)}">`);
  });
  // title attribute for [data-i18n-title] (link rel=alternate, etc.)
  html = html.replace(/<[a-zA-Z][^>]*\bdata-i18n-title="[^"]+"[^>]*>/g, (tag) => {
    const key = tag.match(/data-i18n-title="([^"]+)"/)[1];
    const v = EN[key];
    if (v == null || typeof v === 'function') return tag;
    if (/ title="/.test(tag)) return tag.replace(/ title="[^"]*"/, ` title="${escAttr(v)}"`);
    return tag.replace(/\s*>$/, ` title="${escAttr(v)}">`);
  });
  return html;
}

function transformToEn(html, sourceRelPath, EN) {
  return bakeI18n(enChrome(html, sourceRelPath), EN);
}

// hreflang must be IDENTICAL on both the RU and EN version of a page (Google/Yandex
// require reciprocity). Callers building RU/EN separately from a template pass the
// same block into both var sets; pages piped through enChrome/transformToEn carry
// it through untouched (absolute URLs, no canonical/og:url match).
function hreflangBlock(ruUrl, enUrl) {
  return [
    `<link rel="alternate" hreflang="ru" href="${ruUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
    `<link rel="alternate" hreflang="x-default" href="${ruUrl}">`,
  ].join('\n  ');
}

module.exports = { loadDict, LANGS, DEFAULT, enChrome, bakeI18n, transformToEn, makePathsAbsolute, escHtml, escAttr, hreflangBlock, BASE_ORIGIN };
