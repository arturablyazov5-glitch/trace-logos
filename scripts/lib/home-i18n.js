// ─────────────────────────────────────────────────────────────────────────────
// home-i18n.js — перевод главной (index.html) для /en/ на этапе сборки.
//
// index.html — рукописная страница без data-i18n. Чтобы не держать второй
// источник правды (отдельный en/index.html), build-en-pages.js прогоняет
// русский исходник через translateHome() и запекает английский статикой.
//
// PAIRS применяются по порядку, каждый — полная замена (split/join). Строки
// заякорены тегами/кавычками или это уникальные фразы, поэтому порядок важен
// лишь для перекрытий (длинные фразы — раньше коротких).
// ─────────────────────────────────────────────────────────────────────────────

const PAIRS = [
  // ── <head>: meta / OG / Twitter ─────────────────────────────────────────
  // {N} в ключе — «любое число»: счётчики логотипов и эмодзи в index.html правит билд
  // (build-home-sitemap.js → patchHomepageCounts), и ключ с вписанным числом перестаёт находить
  // строку при первом же росте каталога. Так три EN-описания главной и уехали на русском:
  // в ключах стояло 288, а в разметке уже 804. См. translateHome().
  [`Trace Logo's — логотипы брендов в векторе (SVG) и эмодзи: скачать бесплатно`,
   `Trace Logo's — brand logos in vector (SVG) and emoji: free download`],
  [`{N}+ логотипов брендов в векторе (SVG и PNG) и {N} эмодзи Apple, Google, Microsoft. Поиск, редактор цвета, экспорт в Figma — бесплатно.`,
   `{N}+ brand logos in vector (SVG and PNG) and {N} Apple, Google and Microsoft emoji. Search, color editor, Figma export — free.`],
  [`Trace Logo's — логотипы брендов в векторе (SVG) и эмодзи`, `Trace Logo's — brand logos in vector (SVG) and emoji`],
  [`{N}+ логотипов брендов в векторе (SVG и PNG) и {N} эмодзи Apple, Google и Microsoft. Скачивайте, редактируйте цвета, экспортируйте в Figma.`,
   `{N}+ brand logos in vector (SVG and PNG) and {N} Apple, Google and Microsoft emoji. Download, recolor and export to Figma.`],
  [`{N}+ логотипов брендов в векторе (SVG и PNG) и {N} эмодзи Apple, Google и Microsoft. Бесплатно, без регистрации.`,
   `{N}+ brand logos in vector (SVG and PNG) and {N} Apple, Google and Microsoft emoji. Free, no signup.`],
  [`content="ru_RU"`, `content="en_US"`],

  // ── JSON-LD ─────────────────────────────────────────────────────────────
  [`"inLanguage": "ru"`, `"inLanguage": "en"`],
  [`Открытая библиотека векторных логотипов (SVG), эмодзи и иконок`, `Open library of vector logos (SVG), emoji and icons`],
  [`"name": "Логотипы"`, `"name": "Logos"`],
  [`Логотипы российских и международных брендов в векторе: SVG и PNG — скачать бесплатно`,
   `Vector logos of Russian and international brands: SVG and PNG — free download`],
  [`"name": "Эмодзи"`, `"name": "Emoji"`],
  [`Apple, Google и Microsoft эмодзи в PNG — скачать бесплатно`, `Apple, Google and Microsoft emoji in PNG — free download`],
  [`"name": "Блог"`, `"name": "Blog"`],
  [`Статьи о логотипах, форматах SVG и PNG, эмодзи и брендах`, `Articles about logos, SVG and PNG formats, emoji and brands`],
  [`"name": "Логотипы банков"`, `"name": "Bank logos"`],
  [`SVG и PNG логотипы российских банков: Т-Банк, Альфа, ВТБ, Сбер`, `SVG and PNG logos of Russian banks: T-Bank, Alfa, VTB, Sber`],
  [`"name": "Логотипы соцсетей"`, `"name": "Social media logos"`],
  [`SVG и PNG логотипы социальных сетей и мессенджеров`, `SVG and PNG logos of social networks and messengers`],
  [`"name": "Логотипы маркетплейсов"`, `"name": "Marketplace logos"`],
  [`SVG и PNG логотипы маркетплейсов: Ozon, Wildberries, Авито`, `SVG and PNG logos of marketplaces: Ozon, Wildberries, Avito`],
  [`"name": "Логотипы нейросетей"`, `"name": "AI logos"`],
  [`SVG и PNG логотипы нейросетей и AI: ChatGPT, Claude, Gemini`, `SVG and PNG logos of AI and neural networks: ChatGPT, Claude, Gemini`],
  [`"name": "Карта сайта"`, `"name": "Sitemap"`],
  [`Все категории логотипов, эмодзи и подборки Trace Logo's`, `All logo categories, emoji and collections of Trace Logo's`],

  // ── Header / nav ────────────────────────────────────────────────────────
  [`aria-label="Trace Logo's — на главную"`, `aria-label="Trace Logo's — home"`],
  [`aria-label="Разделы"`, `aria-label="Sections"`],
  [`<a href="logos/">Логотипы</a>`, `<a href="logos/">Logos</a>`],
  [`<a href="emoji/">Эмодзи</a>`, `<a href="emoji/">Emoji</a>`],
  [`<a href="blog/">Блог</a>`, `<a href="blog/">Blog</a>`],
  [`Figma плагин`, `Figma plugin`],
  [`>Иконки</a>`, `>Icons</a>`],

  // ── Hero ────────────────────────────────────────────────────────────────
  [`class="hero-h1-row">Логотипы `, `class="hero-h1-row">Logos `],
  [`<br class="hero-br-mobile"> брендов и `, `<br class="hero-br-mobile"> brands and `],
  [`эмодзи</span><span class="accent">`, `emoji</span><span class="accent">`],
  [`"accent">для дизайна и разработки`, `"accent">for design and development`],
  [`Широко улыбается`, `Grinning face`],
  [`Логотипы российских и международных брендов в векторе (SVG) и PNG, эмодзи Apple, Google и Microsoft.`,
   `Logos of Russian and international brands in vector (SVG) and PNG, plus Apple, Google and Microsoft emoji.`],
  [`Скачивайте, меняйте цвета и экспортируйте в Figma — `, `Download, recolor and export to Figma — `],
  [`<strong>без регистрации</strong>`, `<strong>no signup</strong>`],
  [`placeholder="Найдите логотип или эмодзи…"`, `placeholder="Find a logo or emoji…"`],
  [`aria-label="Поиск по логотипам и эмодзи"`, `aria-label="Search logos and emoji"`],
  [`aria-label="Результаты поиска"`, `aria-label="Search results"`],
  [`type="submit">Найти</button>`, `type="submit">Find</button>`],
  [`>или</span>`, `>or</span>`],
  [`>Перейти сразу в библиотеку</a>`, `>Go straight to the library</a>`],

  // ── Section: Popular ────────────────────────────────────────────────────
  [`>Популярные логотипы</h2>`, `>Popular logos</h2>`],
  [`>Самые востребованные бренды каталога</div>`, `>The most in-demand brands in the catalog</div>`],
  [`>Все логотипы →</a>`, `>All logos →</a>`],

  // ── Section: Categories ─────────────────────────────────────────────────
  // Tile names are NOT hardcoded here — see loadCategoryPairs() below,
  // derived straight from logos/manifest.json (section/section_en). A
  // hand-copied list drifted stale repeatedly (36 categories added since,
  // subtitle count outgrowing the tile list more than once) — this can't.
  [`>Категории логотипов</h2>`, `>Logo categories</h2>`],
  [`>Открыть каталог →</a>`, `>Open catalog →</a>`],

  // ── Section: Emoji ──────────────────────────────────────────────────────
  [`>Эмодзи Apple, Google и Microsoft</h2>`, `>Apple, Google and Microsoft emoji</h2>`],
  [`>{N} эмодзи в PNG и SVG — поиск на русском и английском</div>`, `>{N} emoji in PNG and SVG — search in Russian and English</div>`],
  [`>Все эмодзи →</a>`, `>All emoji →</a>`],

  // ── Section: Figma plugin ───────────────────────────────────────────────
  [`>Логотипы и эмодзи — прямо в Figma</h2>`, `>Logos and emoji — right inside Figma</h2>`],
  [`Не нужно скачивать файлы и тащить их на холст. Найдите бренд или эмодзи`,
   `No need to download files and drag them onto the canvas. Find a brand or emoji`],
  [`в плагине и вставьте на макет одним кликом — векторными слоями, готовыми к редактированию.`,
   `in the plugin and insert it into your design in one click — as vector layers ready to edit.`],
  [`Поиск по {N} логотипам и {N} эмодзи на русском и английском`, `Search {N} logos and {N} emoji in Russian and English`],
  [`Вставка как векторных слоёв — без растра и лишнего кода`, `Insert as vector layers — no raster or extra code`],
  [`Редактор цвета и выбор вариантов внутри плагина`, `Color editor and variant picker inside the plugin`],
  [`Установить в Figma`, `Install in Figma`],
  [`>Бесплатно · без регистрации</span>`, `>Free · no signup</span>`],
  [`Найти логотип…`, `Find a logo…`],
  [`class="ff-tab active">Лого</span>`, `class="ff-tab active">Logos</span>`],
  [`class="ff-tab">Эмодзи</span>`, `class="ff-tab">Emoji</span>`],
  [`>Вставить в Figma</div>`, `>Insert into Figma</div>`],
  [`Плагин для Figma`, `Figma plugin`],

  // ── Section: Tools ──────────────────────────────────────────────────────
  [`>Инструменты</h2>`, `>Tools</h2>`],
  [`>Всё для работы с логотипом — прямо в браузере</div>`, `>Everything for working with logos — right in the browser</div>`],
  [`Меняйте цвета логотипа онлайн: HSV-пикер, история изменений, отмена и повтор.`,
   `Recolor logos online: HSV picker, change history, undo and redo.`],
  [`Копируйте готовый SVG и вставляйте прямо на холст Figma — без чистки кода.`,
   `Copy ready SVG and paste straight onto the Figma canvas — no code cleanup.`],
  [`>SVG, PNG и ZIP</div>`, `>SVG, PNG & ZIP</div>`],
  [`Скачивайте в нужном формате или забирайте все варианты логотипа одним архивом.`,
   `Download in the format you need or grab all logo variants in one archive.`],
  [`Редактор цвета`, `Color editor`],
  [`Экспорт в Figma`, `Export to Figma`],
  [`Расширение для Chrome: экспортирует отзывы из Яндекс.Карт, Avito и Ozon, а также комментарии из Telegram в один .md-файл.`,
   `Chrome extension that exports reviews from Yandex Maps, Avito, and Ozon, plus Telegram comments, into one .md file.`],

  [`>Сжать изображение</div>`, `>Compress images</div>`],
  [`>Фото → WebP и безопасная оптимизация SVG. Пакетно, с предпросмотром «до / после».</div>`, `>Convert photos to WebP and optimize SVGs in batches with a before-and-after preview.</div>`],
  [`>Убрать водяной знак</div>`, `>Remove watermarks</div>`],
  [`>Локальное удаление вотермарков с фото через inpainting. Без загрузки на сервер.</div>`, `>Remove watermarks from photos with inpainting. Your images stay on your device.</div>`],
  [`>Объединить PDF</div>`, `>Merge PDFs</div>`],
  [`>Склей несколько PDF в один файл. Перетаскивай, меняй порядок, скачивай.</div>`, `>Drag and reorder PDFs, then download them as a single file.</div>`],
  [`>Обрезать и повернуть фото</div>`, `>Crop and rotate photos</div>`],
  [`>Кадрируй, поворачивай и выравнивай изображение прямо в браузере.</div>`, `>Crop, rotate, and straighten images in your browser.</div>`],
  [`>Экран вызова iOS</div>`, `>iOS call screen</div>`],
  [`>Сгенерируй скриншот входящего звонка iPhone: имя, время, фон, язык кнопок.</div>`, `>Create an incoming iPhone call screenshot with a custom name, time, background, and button language.</div>`],
  [`Бесплатно и без регистрации</span>`, `Free with no signup</span>`],

  // ── Section: Collections ────────────────────────────────────────────────
  // Tile names (cat-name span text) and footer short labels are NOT hardcoded
  // here — see collectionPairs() below, derived straight from collections.json
  // (h1/h1_en, home_label/home_label_en) so a new collection never silently
  // stays untranslated on the EN homepage the way video-streaming did.
  [`>Подборки логотипов</h2>`, `>Logo collections</h2>`],
  [`>Готовые наборы под конкретную задачу</div>`, `>Ready-made sets for a specific task</div>`],

  // ── Footer ──────────────────────────────────────────────────────────────
  [`Открытая библиотека логотипов и эмодзи. Бесплатно, без регистрации, с открытым исходным кодом.`,
   `Open library of logos and emoji. Free, no signup, open source.`],
  [`<h3>Каталог</h3>`, `<h3>Catalog</h3>`],
  [`>Все логотипы</a>`, `>All logos</a>`],
  [`>Нейросети</a>`, `>AI</a>`],
  [`>Банки</a>`, `>Banks</a>`],
  [`>Маркетплейсы</a>`, `>Marketplaces</a>`],
  [`>Соцсети</a>`, `>Social</a>`],
  [`>Флаги</a>`, `>Flags</a>`],
  [`<h3>Подборки</h3>`, `<h3>Collections</h3>`],
  [`<h3>Инструменты</h3>`, `<h3>Tools</h3>`],
  [`>Скачать SVG / PNG</a>`, `>Download SVG / PNG</a>`],
  [`>Предложить логотип</a>`, `>Suggest a logo</a>`],
  [`<h3>Разработчикам</h3>`, `<h3>For developers</h3>`],
  [`>Статус сервисов</a>`, `>Service status</a>`],
  [`Trace Logo's Beta · Изображения могут быть защищены авторским правом их владельцев.`,
   `Trace Logo's Beta · Images may be protected by their owners' copyright.`],
  [`>Карта сайта</a>`, `>Sitemap</a>`],
  [`>Открытый исходный код</a>`, `>Open source</a>`],
];

// Popular-logo card names are DATA-DRIVEN: build-home-popular.js writes the
// picked list (name + name_en) to logos/_popular.json, and we derive the RU→EN
// name pairs + alt map from it here. Keeps brand names single-sourced from the
// category JSON instead of a hardcoded list that drifts as the block changes.
// Read best-effort — if the file is missing (e.g. first build), popular cards
// simply stay in Russian on /en/ until the next build regenerates it.
function loadPopularNames() {
  try {
    const list = require('../../logos/_popular.json');
    const pairs = [];
    const alt = {};
    for (const { name, name_en } of list) {
      if (name_en && name_en !== name) {
        pairs.push([`>${name}</span>`, `>${name_en}</span>`]);
        alt[name] = name_en;
      }
    }
    return { pairs, alt };
  } catch {
    return { pairs: [], alt: {} };
  }
}

// Collection tile names (.cat-name span text) and footer short labels, derived
// straight from collections.json instead of hand-maintained pairs — see the
// note above the "Section: Collections" PAIRS block.
function loadCollectionPairs() {
  try {
    const { collections } = require('../../collections.json');
    const pairs = [];
    for (const c of collections) {
      if (c.h1 && c.h1_en) pairs.push([c.h1, c.h1_en]);
      if (c.home_label && c.home_label_en) pairs.push([`>${c.home_label}</a>`, `>${c.home_label_en}</a>`]);
    }
    return pairs;
  } catch {
    return [];
  }
}

// Logo-category tile names (.catalog-cat-name span text, built by
// scripts/build-home-categories.js), derived straight from
// logos/manifest.json instead of hand-maintained pairs — see the note above
// the "Section: Categories" PAIRS block.
function loadCategoryPairs() {
  try {
    const { categories } = require('../../logos/manifest.json');
    const pairs = [];
    for (const c of categories) {
      if (c.section && c.section_en) pairs.push([`>${c.section}</span>`, `>${c.section_en}</span>`]);
    }
    return pairs;
  } catch {
    return [];
  }
}

function translateHome(html) {
  const popular = loadPopularNames();
  for (const [ru, en] of [...PAIRS, ...loadCategoryPairs(), ...loadCollectionPairs(), ...popular.pairs]) {
    // Source text uses typographic non-breaking spaces (U+00A0) in places, so a
    // plain substring match misses them. Match each space against ' ' OR NBSP.
    let pattern = ru.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[ \\u00A0]');
    // {N} → любое число; в английском тексте k-й {N} получает k-ю найденную цифру.
    if (ru.includes('{N}')) {
      pattern = pattern.split('\\{N\\}').join('(\\d+)');
      html = html.replace(new RegExp(pattern, 'g'), (...m) => {
        let k = 0;
        return en.replace(/\{N\}/g, () => m[++k]);
      });
      continue;
    }
    html = html.replace(new RegExp(pattern, 'g'), () => en);
  }
  // alt="Логотип <name>" → "<name-en> logo" (Latin brands fall back to name).
  html = html.replace(/alt="Логотип ([^"]+)"/g, (m, name) => `alt="${popular.alt[name] || name} logo"`);
  // "N разделов — от банков до нейросетей" — the count is patched live by
  // build-home-sitemap.js's patchHomepageCounts() before this runs, so a
  // literal PAIRS entry for one specific number goes stale the moment the
  // category count changes again (as it already had: hardcoded for "35"
  // while the live page said "43"). Number-agnostic regex instead.
  html = html.replace(/>(\d+) разделов — от банков до нейросетей<\/div>/, (m, n) => `>${n} sections — from banks to AI</div>`);
  return html;
}

module.exports = { translateHome };
