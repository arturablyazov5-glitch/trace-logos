'use strict';
const path = require('node:path');
const { BASE_ORIGIN: site, LANGS, escAttr, escHtml } = require('./en-transform');
const { loadTemplate } = require('./render');
const { referenceLabels, colorPath, colorFeed } = require('./emoji-references');
const { imageMeta } = require('./emoji-art');
const { words, localized, hub } = require('./emoji-collections');
const { renderCollection } = require('./emoji-collection-page');
const { paletteFeed } = require('./emoji-feeds');
const { closest } = require('../../js/emoji-palette.mjs');
const head = loadTemplate(path.resolve(__dirname, '../../templates/emoji-color-head.html'));

const copy = {
  "ru": {
    "title": "Эмодзи по цвету — подбор по HEX, оттенки для PNG и SVG",
    "desc": "Подберите эмодзи под цвет макета. Введите HEX или выберите оттенок, сравните рисунки Apple, Google, Microsoft и Noto. Скопируйте символ или код цвета.",
    "method": "Откуда берутся цвета",
    "note": "Для каждого рисунка мы берём до пяти оттенков из пикселей PNG или отрисованного SVG в sRGB. Почти прозрачные края пропускаем. У близких оттенков выбираем один образец, а на первое место ставим цвет самой большой группы пикселей.",
    "rank": "Поиск сначала показывает ближайшие оттенки в пространстве Oklab. Чтобы найти цвет небольшой детали, включите поиск по всей палитре. Выбранный HEX относится к рисунку на этой странице. В сообщении внешний вид эмодзи зависит от устройства.",
    "search": "Найти по цвету",
    "picker": "Выбрать цвет",
    "design": "Рисунок",
    "source": "Все версии",
    "section": "Категория",
    "categories": "Все категории",
    "accent": "По всей палитре",
    "preset": "Подборки по цветам",
    "find": "Похожие оттенки",
    "more": "Показать ещё",
    "clear": "К подборкам",
    "copy": "Скопировать HEX",
    "copied": "Код скопирован",
    "extra": "Подобрать похожие",
    "error": "Не удалось загрузить палитры. Попробуйте ещё раз.",
    "busy": "Подбираем оттенки…",
    "empty": "В этой категории нет рисунков выбранной версии.",
    "hexerror": "Введите три или шесть знаков HEX, например #F44336.",
    "download": "Палитры в JSON"
  },
  "en": {
    "title": "Emoji by color — find matching emoji by HEX code",
    "desc": "Find emoji that match a design. Enter a HEX code or pick a color, compare Apple, Google, Microsoft and Noto artwork, then copy the emoji or the color code.",
    "method": "How the colors are sampled",
    "note": "Each palette contains up to five sRGB samples from a PNG or a rendered SVG. We skip translucent edges and group similar shades. The first swatch represents the largest group of pixels.",
    "rank": "Results are ordered by color distance in Oklab. To match a small detail, search the full palette. Each sample belongs to the design shown here. Emoji in a message can look different on another device.",
    "search": "Find matches",
    "picker": "Choose color",
    "design": "Design",
    "source": "All designs",
    "section": "Category",
    "categories": "All categories",
    "accent": "Search full palette",
    "preset": "Browse by color",
    "find": "Closest colors",
    "more": "Show more",
    "clear": "Back to collections",
    "copy": "Copy HEX",
    "copied": "Code copied",
    "extra": "Find similar colors",
    "error": "Could not load the palettes. Try again.",
    "busy": "Finding colors…",
    "empty": "This category has no artwork for the selected design.",
    "hexerror": "Enter a three- or six-digit HEX code such as #F44336.",
    "download": "Palettes in JSON"
  },
  "es": {
    "title": "Emojis por color — buscar emojis por código HEX",
    "desc": "Encuentra emojis para tu diseño. Introduce el código HEX o elige un color, compara los dibujos de Apple, Google, Microsoft y Noto y copia el emoji o el código.",
    "method": "Cómo se obtienen los colores",
    "note": "Tomamos hasta cinco muestras en sRGB de cada PNG o SVG renderizado. Omitimos los bordes translúcidos y agrupamos los tonos parecidos. La primera muestra representa el grupo de píxeles más numeroso.",
    "rank": "Los colores se ordenan por cercanía en el espacio Oklab. Para buscar el color de un detalle, activa la paleta completa. Las muestras corresponden al dibujo que ves aquí. En un mensaje, el emoji puede cambiar según el dispositivo.",
    "search": "Buscar por color",
    "picker": "Elegir color",
    "design": "Diseño",
    "source": "Todos los diseños",
    "section": "Categoría",
    "categories": "Todas las categorías",
    "accent": "Buscar en toda la paleta",
    "preset": "Colecciones por color",
    "find": "Colores más cercanos",
    "more": "Mostrar más",
    "clear": "Volver a las colecciones",
    "copy": "Copiar HEX",
    "copied": "Código copiado",
    "extra": "Buscar tonos parecidos",
    "error": "No se han podido cargar las paletas. Vuelve a intentarlo.",
    "busy": "Buscando tonos…",
    "empty": "Esta categoría no incluye imágenes del diseño elegido.",
    "hexerror": "Introduce un código HEX de tres o seis dígitos, como #F44336.",
    "download": "Paletas en JSON"
  },
  "pt-br": {
    "title": "Emojis por cor — encontre emojis pelo código HEX",
    "desc": "Encontre emojis para o seu projeto. Digite o código HEX ou escolha uma cor, compare os desenhos da Apple, Google, Microsoft e Noto e copie o emoji ou o código.",
    "method": "Como obtemos as cores",
    "note": "Coletamos até cinco amostras em sRGB de cada PNG ou SVG renderizado. Descartamos as bordas translúcidas e agrupamos tons próximos. A primeira amostra representa o maior grupo de pixels.",
    "rank": "Os resultados aparecem por proximidade de cor no espaço Oklab. Para buscar a cor de um detalhe, use a paleta inteira. As amostras correspondem ao desenho mostrado aqui. Em uma mensagem, a aparência do emoji pode mudar conforme o dispositivo.",
    "search": "Buscar por cor",
    "picker": "Escolher cor",
    "design": "Desenho",
    "source": "Todos os desenhos",
    "section": "Categoria",
    "categories": "Todas as categorias",
    "accent": "Buscar na paleta inteira",
    "preset": "Coleções por cor",
    "find": "Cores mais próximas",
    "more": "Mostrar mais",
    "clear": "Voltar às coleções",
    "copy": "Copiar HEX",
    "copied": "Código copiado",
    "extra": "Buscar tons parecidos",
    "error": "Não foi possível carregar as paletas. Tente de novo.",
    "busy": "Buscando tons…",
    "empty": "Esta categoria não tem imagens do desenho selecionado.",
    "hexerror": "Digite um código HEX de três ou seis dígitos, como #F44336.",
    "download": "Paletas em JSON"
  }
};

// Curated starting points are part of the HTML. Use the closest available
// primary swatch for each example, and credit that exact design.
const examples = require('../../emoji/color-groups.json');

function colorPage(catalog, lang, dictionary, alternates) {
  const t = copy[lang], w = words(lang), label = referenceLabels(lang).colors;
  const href = url => localized(lang, url);
  const page = site + href(colorPath);
  const feed = paletteFeed(catalog, lang);
  const data = href(colorFeed);
  const bySymbol = new Map(feed.items.map(entry => [entry.emoji, entry]));
  const groups = examples.map(([id, code, ...names]) => ({
    id, code: '#' + code, title: names[LANGS.indexOf(lang)],
    entries: names.at(-1).split(' ').map(emoji => closest([bySymbol.get(emoji)], '#' + code)[0]),
  }));
  function tile({ item, art, sample }) {
    return `<li class="emoji-tile">
      <a class="emoji-open" href="${item.url}#colors">
        <img src="${art.src}" width="52" height="52" alt="${escAttr(item.name + ' · ' + art.vendor)}" loading="lazy">
        <span>${escHtml(item.name)}</span><small>${art.vendor}</small></a>
      <button type="button" class="color-value" style="--chip:${sample}" aria-label="${t.copy} ${sample}">${sample}</button>
      <button type="button" data-char="${item.emoji}" aria-label="${escAttr(w.copy + ' ' + item.name)}">${w.copy} ${item.emoji}</button>
    </li>`;
  }
  const vendors = [...new Set(feed.items.flatMap(item => item.images.map(image => image.vendor)))];
  const options = [...catalog.categories.keys()].map(slug =>
    `<option value="${slug}">${escHtml(dictionary['sitemapEmoji_' + slug])}</option>`);
  const nav = groups.map(group =>
    `<a href="#${group.id}" style="--chip:${group.code}">${group.title}</a>`);
  const sections = groups.map(group =>
    `<section id="${group.id}"><div class="color-heading"><h2>${group.title}</h2>
      <button type="button" data-find="${group.code}" hidden>${t.extra} →</button></div>
      <ul class="color-grid">${group.entries.map(tile).join('')}</ul></section>`);
  const body = `<div class="color-tool" data-source="${data}" data-copied="${t.copied}" data-copy="${t.copy}"
    data-symbol="${w.copy}" data-error="${t.error}" data-empty="${t.empty}" data-loading="${t.busy}">
    <form class="color-filter" hidden>
      <div class="color-text"><label for="color-hex">HEX</label><div><input type="color" id="color-pick" value="#8a6bff" aria-label="${t.picker}">
        <input id="color-hex" type="text" inputmode="text" spellcheck="false" maxlength="9" value="#8A6BFF" autocomplete="off" aria-label="HEX" aria-errormessage="color-error" required></div></div>
      <label>${t.design}<select id="color-vendor"><option value="">${t.source}</option>${vendors.map(v => `<option>${v}</option>`).join('')}</select></label>
      <label>${t.section}<select id="color-category"><option value="">${t.categories}</option>${options.join('')}</select></label>
      <label class="color-accents"><input type="checkbox" id="color-all">${t.accent}</label>
      <button type="submit">${t.search}</button>
      <p id="color-error" class="color-error" role="alert" hidden>${t.hexerror}</p>
    </form>
    <output id="color-status" aria-live="polite"></output>
    <section id="color-matches" hidden>
      <div class="color-heading"><h2>${t.find} <span></span></h2><button type="button" id="color-clear">${t.clear}</button></div>
      <ul class="color-grid"></ul><button type="button" id="color-more">${t.more}</button>
    </section>
    <details class="emoji-overview" id="method"><summary>${t.method}</summary>
      <p>${t.note}</p><p>${t.rank}</p>
      <p><a href="https://bottosson.github.io/posts/oklab/">Oklab · Björn Ottosson ↗</a> · <a href="${data}">${t.download}</a></p>
    </details>
    <nav class="color-jump" aria-label="${t.preset}">${nav.join('')}</nav>
    ${sections.join('')}
  </div>`;
  const crumbs = [["Trace Logo's", '/'], [w.emoji, '/emoji/'], [label, colorPath]];
  const breadcrumbs = crumbs.map(([name, url]) => url === colorPath
    ? `<span class="current" aria-current="page">${escHtml(name)}</span>`
    : `<a href="${href(url)}">${escHtml(name)}</a>`).join('<span class="sep">/</span>');
  const cover = catalog.byChar.get('🎨').images[0];
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': page, url: page,
    name: label, description: t.desc, inLanguage: Intl.getCanonicalLocales(lang)[0],
    isPartOf: { '@type': 'CollectionPage', url: site + href('/emoji/'), name: w.emoji },
    image: site + cover.href,
    hasPart: { '@type': 'Dataset', name: t.download, url: page + '#method', description: t.note,
      measurementTechnique: t.rank, distribution: { '@type': 'DataDownload', contentUrl: site + data, encodingFormat: 'application/json' } },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, url], i) =>
      ({ '@type': 'ListItem', name, position: i + 1, item: site + href(url) })) },
    mainEntity: { '@type': 'ItemList', numberOfItems: groups.length, itemListElement: groups.map((group, i) => ({
      '@type': 'ListItem', name: group.title, url: page + '#' + group.id, position: i + 1,
    })) },
  };
  return renderCollection({
    REL: '/', HOME_REL: lang === 'ru' ? '/' : '/en/', DATA_BASE: '/',
    TITLE: escHtml(t.title), HEADING: label, DESCRIPTION: escAttr(t.desc),
    EXTRA_HEAD: head, ALTERNATES: alternates(colorPath), BREADCRUMBS: breadcrumbs,
    URL: site + localized(lang === 'ru' ? 'ru' : 'en', colorPath), FEED_URL: site + data,
    IMAGE: site + cover.href, IMAGE_META: imageMeta(cover), IMAGE_ALT: escAttr(bySymbol.get('🎨').name + ' — ' + cover.label),
    SCHEMA: JSON.stringify(schema).replaceAll('<', '\\u003c'), BODY: body,
    FOOT: `<nav class="emoji-links" aria-label="${w.emoji}"><a href="${href(hub)}">${w.title}</a>
      <a href="${href(hub + 'hearts/')}">❤️ 🧡 💛 💚 💙 💜</a><a href="${href('/emoji/')}">${w.emoji}</a></nav>`,
    FEEDBACK: `data-copied="${escAttr(dictionary['toast.copiedEmojiChar'])}" data-copy-error="${escAttr(dictionary['toast.copyError'])}"`,
  }, colorPath, lang, dictionary);
}

module.exports = { colorPage, examples };
