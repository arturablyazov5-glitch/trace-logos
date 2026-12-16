#!/usr/bin/env node
/**
 * Синхронизирует блок «Подборки» на главной, в футере и в EN-словаре с
 * collections.json.
 *
 * collections.json — источник истины. Каждая запись обязана нести:
 *   - `match`          — строки для выбора логотипов в той же очередности,
 *                        что и на странице подборки
 *   - `home_label` / `home_label_en` — короткая RU/EN подпись для футера
 *     (в отличие от h1/h1_en, которые длиннее и предназначены для <title>/<h1>
 *     страницы подборки)
 *
 * Патчит три места, каждое между маркерами COLLECTIONS:START / COLLECTIONS:END:
 *   - index.html                — сетка .cat-grid в секции «Подборки логотипов»
 *   - templates/partials/site-footer.html — список <li> в колонке «Подборки»
 *     (каждая ссылка обёрнута в <span data-i18n="footerColl_<slug>">, текст
 *     на EN-зеркале подставляется из словаря — см. ниже)
 *   - js/i18n-dict-ru.js / js/i18n-dict-en.js — ключи footerColl_<slug> в каждом
 *
 * Почему это отдельный скрипт, а не расширение build-home-sitemap.js: тот
 * скрипт владеет страницей /sitemap/ и лишь патчит счётчики + инъецирует
 * FOOTER целиком из партиала. Этот скрипт — единственный источник истины
 * именно для содержимого блока «Подборки» во всех трёх местах, чтобы новая
 * коллекция в collections.json никогда больше не терялась ни на главной, ни
 * в футере, ни на EN-зеркале (как случилось с video-streaming — она осталась
 * без английского текста в подвале, потому что список был на 100% ручным и
 * не имел data-i18n вовсе).
 *
 * Usage:
 *   node scripts/build-home-collections.js            # записать все файлы
 *   node scripts/build-home-collections.js --dry-run  # только показать статистику
 */

const fs   = require('fs');
const path = require('path');

const ROOT             = path.resolve(__dirname, '..');
const COLLECTIONS_JSON = path.join(ROOT, 'collections.json');
const LOGOS_JSON       = path.join(ROOT, 'logos.json');
const INDEX_HTML       = path.join(ROOT, 'index.html');
const FOOTER_PARTIAL   = path.join(ROOT, 'templates', 'partials', 'site-footer.html');
// Словарь разделён по языкам (js/i18n-dict-ru.js / -en.js) — в каждом файле ровно
// одна пара маркеров, поэтому патчим их по отдельности, а не одним /g-проходом.
const I18N_DICT_RU     = path.join(ROOT, 'js', 'i18n-dict-ru.js');
const I18N_DICT_EN     = path.join(ROOT, 'js', 'i18n-dict-en.js');
const DRY_RUN          = process.argv.includes('--dry-run');

const HTML_MARKER_RE = /([ \t]*)(<!-- COLLECTIONS:START -->)[\s\S]*?([ \t]*)(<!-- COLLECTIONS:END -->)/;
const JS_MARKER_RE   = /([ \t]*)(\/\/ COLLECTIONS:START)[\s\S]*?([ \t]*)(\/\/ COLLECTIONS:END)/;

function patchBetweenMarkers(filePath, re, bodyOrBodies) {
  const src = fs.readFileSync(filePath, 'utf8');
  if (!new RegExp(re.source).test(src)) {
    throw new Error(`${path.relative(ROOT, filePath)}: не найдены маркеры COLLECTIONS:START/END`);
  }
  let i = 0;
  const bodies = Array.isArray(bodyOrBodies) ? bodyOrBodies : [bodyOrBodies];
  const patched = src.replace(re, (...m) => {
    const [, p1, p2, p3, p4] = m;
    const body = bodies[Math.min(i, bodies.length - 1)];
    i++;
    return `${p1}${p2}\n${body}\n${p3}${p4}`;
  });
  if (patched === src) return false;
  if (!DRY_RUN) fs.writeFileSync(filePath, patched, 'utf8');
  return true;
}

function jsStr(s) {
  return `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

const BASE_URL = 'https://trace-logos.ru/';
const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е');

function pickLogos(logos, matches, excludedSlugs = []) {
  const excluded = new Set(excludedSlugs);
  const seen = new Set();
  const picked = [];
  for (const match of matches.map(norm)) {
    for (const logo of logos) {
      if (!norm(logo.name).includes(match)) continue;
      const slug = String(logo.url || '').replace(/^.*\/logos\//, '').replace(/\/+$/, '');
      if (excluded.has(slug)) continue;
      if (seen.has(logo.url)) continue;
      const asset = logo.svgUrl || logo.pngUrl || '';
      if (!asset || asset.includes('placeholder')) continue;
      seen.add(logo.url);
      picked.push(logo);
    }
  }
  return picked;
}

function pickListedLogos(logos, slugs, excludedSlugs = []) {
  const bySlug = new Map(logos.map(logo => [
    decodeURIComponent(String(logo.url || '')).replace(/^.*\/logos\//, '').replace(/\/+$/, ''),
    logo,
  ]));
  const excluded = new Set(excludedSlugs);
  return [...new Set(slugs)].filter(slug => !excluded.has(slug))
    .map(slug => bySlug.get(slug))
    .filter(logo => logo && (logo.svgUrl || logo.pngUrl) &&
      !(logo.svgUrl || logo.pngUrl).includes('placeholder'));
}

function readThumbnails() {
  const { categories } = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos/manifest.json'), 'utf8'));
  const thumbnails = new Map();
  for (const category of categories) {
    const { items } = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos/categories', path.basename(category.file)), 'utf8'));
    for (const { file, thumb } of items) {
      if (file && thumb) thumbnails.set(file, thumb);
    }
  }
  return thumbnails;
}

function thumbnailPath(logo, thumbnails) {
  const asset = (logo.svgUrl || logo.pngUrl || '').replace(BASE_URL, '');
  const thumb = thumbnails.get(decodeURIComponent(asset.split('/').pop()));
  if (thumb) return `/assets/logos/${/\.svg$/i.test(thumb) ? 'svgs' : 'pngs'}/${encodeURIComponent(thumb)}`;
  if (logo.svgUrl || !logo.pngUrl) return asset;
  const preview = asset.replace('/pngs/', '/previews/').replace(/\.png$/i, '.webp');
  return fs.existsSync(path.join(ROOT, preview)) ? preview : asset;
}

function main() {
  const { collections } = JSON.parse(fs.readFileSync(COLLECTIONS_JSON, 'utf8'));
  const { logos } = JSON.parse(fs.readFileSync(LOGOS_JSON, 'utf8'));

  const missing = collections.filter(c => (!Array.isArray(c.logos) && !Array.isArray(c.match)) || !c.home_label || !c.home_label_en);
  if (missing.length) {
    throw new Error(
      `collections.json: у следующих подборок нет match/home_label/home_label_en — ${missing.map(c => c.slug).join(', ')}`
    );
  }

  const thumbnails = readThumbnails();
  const tiles = collections.map(c => {
    const picked = Array.isArray(c.logos)
      ? pickListedLogos(logos, c.logos, c.exclude)
      : pickLogos(logos, c.match, c.exclude);
    const preview = picked.slice(0, 4).map(logo =>
      `<img src="${thumbnailPath(logo, thumbnails)}" alt="" width="20" height="20" loading="lazy">`
    ).join('');
    const more = picked.length > 4
      ? `<span class="catalog-cat-more" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/></svg></span>`
      : '';
    return `        <a class="catalog-cat" href="collections/${c.slug}/">
          <span class="catalog-cat-thumbs" aria-hidden="true">${preview}${more}</span>
          <span class="catalog-cat-bottom">
            <span class="catalog-cat-name">${c.h1 || c.title}</span>
            <span class="catalog-cat-count">${picked.length}</span>
          </span>
        </a>`;
  }).join('\n');

  const items = collections.map(c =>
    `          <li><a href="{{REL}}collections/${c.slug}/"><span data-i18n="footerColl_${c.slug}">${c.home_label}</span></a></li>`
  ).join('\n');

  const dictKeyWidth = Math.max(...collections.map(c => `'footerColl_${c.slug}':`.length));
  const dictRu = collections.map(c =>
    `  ${(`'footerColl_${c.slug}':`).padEnd(dictKeyWidth)} ${jsStr(c.home_label)},`
  ).join('\n');
  const dictEn = collections.map(c =>
    `  ${(`'footerColl_${c.slug}':`).padEnd(dictKeyWidth)} ${jsStr(c.home_label_en)},`
  ).join('\n');

  if (DRY_RUN) {
    console.log(`collections: ${collections.length}`);
    console.log(collections.map(c => {
      const picked = Array.isArray(c.logos)
        ? pickListedLogos(logos, c.logos, c.exclude)
        : pickLogos(logos, c.match, c.exclude);
      return `  ${c.slug} → ${picked.length} / "${c.home_label}" / "${c.home_label_en}"`;
    }).join('\n'));
    return;
  }

  const changedIndex  = patchBetweenMarkers(INDEX_HTML, HTML_MARKER_RE, tiles);
  const changedFooter = patchBetweenMarkers(FOOTER_PARTIAL, HTML_MARKER_RE, items);
  const changedRu     = patchBetweenMarkers(I18N_DICT_RU, JS_MARKER_RE, dictRu);
  const changedEn     = patchBetweenMarkers(I18N_DICT_EN, JS_MARKER_RE, dictEn);
  const changedDict   = changedRu || changedEn;

  if (changedIndex)  console.log('  ✓ index.html — блок «Подборки логотипов» синхронизирован');
  if (changedFooter) console.log('  ✓ templates/partials/site-footer.html — список «Подборки» синхронизирован');
  if (changedDict)   console.log('  ✓ js/i18n-dict-ru.js + js/i18n-dict-en.js — footerColl_* ключи синхронизированы');
  if (!changedIndex && !changedFooter && !changedDict) console.log('  · подборки уже синхронизированы, изменений нет');

  console.log(`✓ build-home-collections.js → collections: ${collections.length}`);
}

main();
