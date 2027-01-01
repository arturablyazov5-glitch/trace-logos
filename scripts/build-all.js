#!/usr/bin/env node
/**
 * Runs the full build pipeline in the correct dependency order, so adding a
 * logo/emoji/collection/post never means remembering which of the ~15
 * scripts to run and in what sequence (see CLAUDE.md "Adding a new logo").
 *
 * Each step is a real `node scripts/x.js` child process — every script here
 * runs its own main() unconditionally at the top level (no exports, no
 * require.main guard), so requiring them in-process would double-run work
 * and let one script's process.exit() kill the whole pipeline.
 *
 * Usage:
 *   node scripts/build-all.js            # весь пайплайн
 *   node scripts/build-all.js --dry-run  # print the plan only; launch no subprocesses
 *
 * НЕТ опциональных шагов и нет флагов «а ещё запусти вот это». Раньше был
 * «slow tier» из четырёх Puppeteer-скриптов, включаемых флагами — и каждый раз
 * это кончалось одинаково: шаг забывали, артефакт уезжал в прод битым или
 * протухшим. Хронология: 125/176 постов блога уехали без OG-картинки
 * (генерация превью была за флагом --og-blog); логотип Ozon Profit — без
 * OG (build-og-images.js был за --with-og); assets/og/home.png и
 * figma-plugin/assets/thumbnail.png провисели с июня с устаревшими счётчиками
 * логотипов, потому что их пересборка была за --og-home / --plugin-assets.
 *
 * Аргумент «эти шаги медленные» оказался неверным при замере: build-og-home 2.2s,
 * build-collection-og-images 1.6s, build-plugin-assets 3.6s — 7 секунд на фоне
 * ~70-секундной сборки. Все Puppeteer-шаги здесь сравнивают байты скриншота с
 * тем, что уже лежит на диске, и пишут только изменившееся: неизменная сборка
 * стоит времени, но не мусорит в git.
 *
 * Правило: если скрипт порождает артефакт, на который ссылается свёрстанная
 * страница, его место здесь. За пределами build-all.js остаются только
 * одноразовые миграции и ручные утилиты (см. CLAUDE.md).
 */

const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const DRY_RUN   = argv.includes('--dry-run');

// Order encodes real data dependencies (see CLAUDE.md "Build Scripts"):
//   api-json → collections (needs logos.json)
//   emoji-seo-pages → emoji-category-pages (needs emoji/_url-map.json)
//   all HTML builders → en-pages (mirrors whatever HTML exists at the time it runs)
//   everything → sitemap.js (sole owner of sitemap.xml, must run last)
const STEPS = [
  { file: 'build-plates-to-component.js',   label: 'Figma-плагин «Плашки в компонент»: модульный vanilla JS → code.js' },
  { file: 'build-figma-search.js',         label: 'Общий поиск логотипов в плагине Figma' },
  { file: 'build-figma-typograf.js',       label: 'Запекание правил типографики из _shared/typograf-rules.js в code.js Figma-плагина — до apply-typography.js, который читает тот же источник' },
  { file: 'test-typograf-sync.js',         label: 'Тест: правила типографики в плагине и на сайте — из одного источника' },
  { file: 'build-figma-yo.js',             label: 'Запекание словаря ёфикатора из resources/yo.js в code.js плагина Typograf (только плагин, не сайт)' },
  { file: 'test-yo-sync.js',               label: 'Тест: словарь ёфикатора в плагине совпадает с resources/yo.js' },
  { file: 'apply-typography.js',            label: 'Русская типографика (НБСП/тире/кавычки/эллипсис) в JSON-текстах и постах блога — до всех остальных шагов, читающих эти данные' },
  { file: 'test-data.js', args: ['--pre'],  label: 'Тесты данных: манифесты, ассеты, экосистемы — до сборки' },
  { file: 'build-ecosystem-nav.js',        label: 'Синхронизация блока ECOSYSTEMS в js/data.js с logos/ecosystems.json — до test-js.js/минификации' },
  { file: 'test-ecosystem-sync.js',        label: 'Тест: блок ECOSYSTEMS в js/data.js совпадает с logos/ecosystems.json, иконки существуют' },
  { file: 'build-home-tools.js',           label: 'Список «Инструменты» в футере (из tools.json)' },
  { file: 'test-i18n.js',                  label: 'Паритет словарей i18n (ru/en/es/pt-br) + сверка ключей с вёрсткой — до запекания /en/' },
  // Both the bundled client and the pre-rendered grids read this stamp.
  // Generate it once, before either consumer. HTML stamping stays last.
  { file: 'build-version.js',              label: 'Версия ассетов для JS и карточек каталога' },
  { file: 'test-js.js',                    label: 'Синтаксис и граф импортов клиентского JS — до генерации страниц' },
  { file: 'build-js-minify.js',            label: 'JS-минификация (js/*.min.js, components/*.min.js) — источники валидны, дальше страницы ссылаются на .min.js' },
  { file: 'build-js-bundles.js',           label: 'JS-бандлы точек входа (граф импортов → один .min.js) — строго после минификации, перезаписывает .min.js входных модулей' },
  { file: 'test-css-parity.js',            label: 'CSS для пасхалок/микроанимаций main.js подключён на всех 4 страницах, что его грузят' },
  { file: 'build-download-stats.js',       label: 'Статистика скачиваний (для «Скачано: N раз» на SEO-страницах)' },
  { file: 'build-search-images.js',        label: 'PNG-рендеры SVG-логотипов для Яндекс.Картинок (инкрементально)' },
  { file: 'build-css-bundles.js',          label: 'CSS-бандл SEO-страниц (css/seo-page.bundle.css) — один <link> вместо семи' },
  { file: 'build-seo-pages.js',           label: 'SEO-страницы логотипов (logos/<cat>/<slug>/)' },
  { file: 'cleanup-orphaned-pages.js',     label: 'Удаление осиротевших страниц' },
  { file: 'build-api-json.js',             label: 'Публичный API (logos.json, logos/<cat>.json)' },
  { file: 'build-home-collections.js',     label: 'Блок «Подборки» на главной и в футере (из collections.json)' },
  { file: 'build-cdn.js',                  label: 'CDN-зеркало по коротким слагам (cdn-dist/)' },
  { file: 'build-collections.js',          label: 'Подборки (collections/<slug>/)' },
  { file: 'build-credits.js',              label: 'Стена благодарностей (credits/) — из credits.json, после logos.json' },
  { file: 'build-collection-og-images.js', label: 'OG-превью подборок (assets/og/collection-<slug>.png)' },
  { file: 'build-category-pages.js',       label: 'Страницы категорий + detail-панель в logos/index.html' },
  { file: 'build-ecosystem-pages.js',      label: 'Страницы экосистем (logos/ecosystem/<key>/)' },
  { file: 'build-webp-previews.js',        label: 'WebP-превью для PNG/SVG-логотипов (инкрементально)' },
  { file: 'build-emoji-seo-pages.js',      label: 'SEO-страницы эмодзи (emoji/<cat>/<slug>/)' },
  { file: 'build-emoji-category-pages.js', label: 'Категории и статическая сетка каталогов эмодзи' },
  { file: 'build-emoji-json.js',           label: 'emoji.json' },
  { file: 'build-browser-feeds.js',         label: 'Компактные данные поиска и анимации заголовка' },
  { file: 'test-logo-search.js',          label: 'Ранжирование логотипов, прежние названия и синхронизация поиска Figma' },
  { file: 'build-emoji-category-json.js',  label: 'GEO-экспорт для LLM (emoji-index.json, emoji/<slug>.json)' },
  { file: 'build-og-images.js',            label: 'OG-превью логотипов (assets/og/<slug>.png)' },
  { file: 'test-data.js', args: ['--post'], label: 'Тесты артефактов: WebP-превью, OG-картинки' },
  { file: 'build-og-extensions.js',        label: 'OG-превью лендингов расширений (assets/og/tools-<slug>.png)' },
  { file: 'build-og-home.js',              label: 'OG-превью главной (assets/og/home.png) — со счётчиками логотипов/эмодзи' },
  { file: 'build-plugin-assets.js',        label: 'Ассеты Figma-плагина (иконка, thumbnail) — тоже со счётчиками' },
  { file: 'build-figma-pdfjs.js',           label: 'pdf.js, запечённый в ui.html плагина PDF → Figma' },
  { file: 'build-figma-promo.js',          label: 'Промо-блок Trace Logo\'s в ui.html остальных Figma-плагинов — тоже со счётчиками' },
  { file: 'build-blog-covers.js',          label: 'Обложки постов из assets/og/blog/originals (PNG + WebP)' },
  { file: 'test-blog-covers.js',           label: 'Проверка обложек статей и языковых вариантов (WebP + PNG)' },
  { file: 'build-blog.js',                 label: 'Страницы блога' },
  { file: 'build-blog-rss.js',             label: 'blog/rss.xml' },
  { file: 'build-home-popular.js',         label: 'Блок «Популярные логотипы» на главной (по статистике)' },
  { file: 'build-home-categories.js',      label: 'Блок «Категории логотипов» на главной (из logos/manifest.json)' },
  { file: 'build-tools-hub.js',            label: 'SEO каталога инструментов из карточек и FAQ' },
  { file: 'build-partnership.js',          label: 'Страница партнерства (RU + EN) с плашкой и кодом вставки' },
  { file: 'build-developers.js',           label: 'Страница «Для разработчиков» (RU + EN): npm, VS Code, JSON API' },
  { file: 'build-home-developers.js',      label: 'Блок «Для разработчиков» на главной (из i18n-словаря)' },
  { file: 'build-founder.js',              label: 'Профиль основателя Trace Logos, статистика каталога и условия разработки сайтов' },
  { file: 'build-home-sitemap.js',         label: 'Блок «Карта сайта» на главной' },
  { file: 'build-tools-headers.js',        label: 'Единый хедер на страницах tools/*' },
  { file: 'build-extension-zip.js',        label: 'Zip + version.json + чейнджлог для tools/extensions/*/ — после хедера, до EN-зеркала' },
  { file: 'build-en-pages.js',             label: 'EN-зеркало (/en/) — обязательно после всех HTML-билдеров выше' },
  { file: 'build-mcp.js',                  label: 'Страница MCP на языках сайта и промо на главной' },
  { file: 'build-es-pages.js',             label: 'Испанские и португальские страницы логотипов и эмодзи' },
  { file: 'build-related-tools.js',        label: 'Инструкции и ссылки между инструментами на всех языках' },
  { file: 'build-og-tools.js',             label: 'Превью каталогов, подборок и инструментов после генерации языковых версий' },
  { file: 'test-en-landings.js',           label: 'Тест EN-лендингов: EN-пары tools/landing-en/, без кириллицы, hreflang, canonical, FAQ — сразу после EN-зеркала' },
  { file: 'test-html.js',                  label: 'Тесты разметки: плейсхолдеры, JSON-LD, title/description/canonical/h1, hreflang — после всех страниц' },
  { file: 'test-links.js',                 label: 'Тесты ссылок: битые href/src/content (страницы и ассеты) в готовом HTML — после всех страниц' },
  { file: 'test-component-wiring.js',      label: 'Custom-element теги без подключённого скрипта, задвоенные script/link, буквальный {{> partial}} в комментарии шаблона — после всех страниц' },
  { file: 'test-dead-code.js',             label: 'js/css/components/templates-partials/scripts-lib без единой ссылки на них — мёртвый код' },
  { file: 'build-redirects.js',            label: '301-редиректы для перенесённых логотипов (vercel.json ← logos/url-aliases.json) — после test-links.js, проверяет destination на реальных страницах' },
  { file: 'build-redirect-pages.js',       label: 'Физические meta-refresh редирект-страницы (для GitHub Pages, у которого нет vercel.json redirects) — из тех же источников, что build-redirects.js; после cleanup-orphaned-pages.js, который иначе снёс бы их как сирот' },
  { file: 'build-sitemap.js',              label: 'sitemap.xml + sitemap-*.xml — ВСЕГДА последним' },
  { file: 'test-mcp-locales.js',           label: 'MCP: паритет переводов, разметка, ссылки и карта сайта' },
  { file: 'build-cache-bust.js',           label: 'Проштамповать ?v=ASSET_VERSION во все css/js/components ссылки во всех HTML — реально последний шаг' },
];

function runStep({ file, label, args: stepArgs = [] }) {
  const scriptPath = path.join(__dirname, file);
  const args = [...stepArgs];
  process.stdout.write(`\n\x1b[36m▶ ${file}\x1b[0m — ${label}\n`);
  const start = process.hrtime.bigint();
  execFileSync(process.execPath, [scriptPath, ...args], { cwd: ROOT, stdio: 'inherit' });
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  return ms;
}

function main() {
  // A plan must not launch steps: some of them start Chrome even without writes.
  if (DRY_RUN) {
    console.log(`build-all (dry-run) — план: ${STEPS.length} шагов; сборка не запускалась`);
    for (const { file, label, args = [] } of STEPS) {
      console.log(`  ${[file, ...args].join(' ')} — ${label}`);
    }
    return;
  }

  const steps = STEPS;
  console.log(`\x1b[1mbuild-all\x1b[0m — ${steps.length} шагов, все обязательные`);

  const timings = [];
  const overallStart = process.hrtime.bigint();

  for (const step of steps) {
    try {
      const ms = runStep(step);
      timings.push({ file: step.file, ms, ok: true });
    } catch (err) {
      timings.push({ file: step.file, ms: 0, ok: false });
      console.error(`\n\x1b[31m✗ Провалился шаг: ${step.file}\x1b[0m`);
      console.error('  Дальнейшие шаги остановлены — они могут зависеть от вывода этого скрипта.');
      printSummary(timings, overallStart);
      process.exit(1);
    }
  }

  printSummary(timings, overallStart);
}

function printSummary(timings, overallStart) {
  const totalMs = Number(process.hrtime.bigint() - overallStart) / 1e6;
  console.log('\n\x1b[1m── Итог ──\x1b[0m');
  for (const t of timings) {
    const mark = t.ok ? '\x1b[32m✓\x1b[0m' : '\x1b[31m✗\x1b[0m';
    console.log(`  ${mark} ${t.file.padEnd(32)} ${t.ok ? (t.ms / 1000).toFixed(1) + 's' : '—'}`);
  }
  console.log(`\nВсего: ${(totalMs / 1000).toFixed(1)}s`);
}

main();
