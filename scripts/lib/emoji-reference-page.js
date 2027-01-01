'use strict';
const path = require('node:path');
const { BASE_ORIGIN: site, escAttr, escHtml } = require('./en-transform');
const { loadTemplate } = require('./render');
const { pageName } = require('./emoji-insights');
const { words, localized, hub, sets } = require('./emoji-collections');
const { renderCollection } = require('./emoji-collection-page');
const { imageMeta } = require('./emoji-art');
const { sequencePath } = require('./emoji-sequences');
const { data, versions, textStyles, referenceLabels, timeline, textID } = require('./emoji-references');
const head = loadTemplate(path.resolve(__dirname, '../../templates/emoji-reference-head.html'));

const copy = {
  ru: {
    title: 'Когда появились эмодзи — все версии Emoji по годам до 18.0',
    lead: 'Найдите эмодзи по году или версии, от первых смайликов до новинок 2026 года. Откройте карточку, чтобы узнать значение, скопировать знак или скачать рисунок.',
    note: 'Год взят из таблицы Unicode. Для ранних выпусков это условная дата. Некоторые знаки существовали задолго до их включения в список эмодзи. Оттенки кожи доступны внутри карточек и отдельно здесь не считаются.',
    styleTitle: 'Текстовые символы и эмодзи — копировать сердца, звёзды и стрелки',
    styleLead: 'Скопируйте сердце, стрелку или другой знак в текстовом виде либо как эмодзи. В каждой паре один и тот же символ и два разных селектора отображения.',
    styleNote: 'После знака стоит невидимый код. U+FE0E запрашивает текстовое начертание, U+FE0F — оформление эмодзи. Шрифт или приложение могут их проигнорировать. Для точного совпадения скачайте картинку из карточки.',
    styles: 'Знаки в текстовом виде и в виде эмодзи', prompt: 'Символ, название или код Unicode', empty: 'Совпадений нет. Попробуйте название или код.', source: 'Как читать таблицу', full: 'Вся подборка', label: 'Перейти к разделу', reset: 'Очистить',
  },
  en: {
    title: 'When did each emoji come out? Emoji versions by year through 18.0',
    lead: 'Find emoji by year or version, from early smileys to the 2026 additions. Open a card for its meaning, to copy the character or to download its artwork.',
    note: 'Years follow the Unicode chart. Early dates are retrospective. Some characters existed long before they were classified as emoji. Skin tone variants are available on individual pages and are counted with the base emoji.',
    styleTitle: 'Text symbols and emoji to copy — hearts, stars and arrows',
    styleLead: 'Copy a heart, arrow or other symbol as text or as emoji. Each pair uses the same base character with two different presentation selectors.',
    styleNote: 'An invisible code follows the character. U+FE0E requests text presentation and U+FE0F requests emoji presentation. Fonts or apps may ignore the request. Download an image from the emoji page for a fixed appearance.',
    styles: 'Text and emoji presentation', prompt: 'Symbol, name or Unicode code point', empty: 'No match. Try a name or code point.', source: 'How to read this list', full: 'Full collection', label: 'Jump to a section', reset: 'Clear',
  },
  es: {
    title: '¿Cuándo apareció cada emoji? Versiones por año hasta Emoji 18.0',
    lead: 'Busca emojis por año o versión, desde las primeras caritas hasta las novedades de 2026. Abre una ficha para ver el significado, copiar el símbolo o descargar la imagen.',
    note: 'Los años siguen la tabla de Unicode. Las primeras fechas son retrospectivas. Algunos signos ya existían antes de clasificarse como emojis. Los tonos de piel están en las fichas y no se cuentan por separado.',
    styleTitle: 'Símbolos de texto y emojis para copiar — corazones y flechas',
    styleLead: 'Copia un corazón, una flecha u otro signo como texto o como emoji. Cada par combina el mismo carácter con dos selectores de presentación distintos.',
    styleNote: 'Un código invisible sigue al signo. U+FE0E solicita la presentación como texto y U+FE0F como emoji. La fuente o la aplicación pueden ignorarlo. Para conservar el aspecto, descarga la imagen desde la ficha.',
    styles: 'Símbolos como texto y como emoji', prompt: 'Símbolo, nombre o código Unicode', empty: 'Sin resultados. Prueba con un nombre o un código.', source: 'Cómo leer la tabla', full: 'Colección completa', label: 'Ir a una sección', reset: 'Borrar',
  },
  'pt-br': {
    title: 'Quando surgiu cada emoji? Versões por ano até o Emoji 18.0',
    lead: 'Busque emojis por ano ou versão, das primeiras carinhas às novidades de 2026. Abra uma página para ver o significado, copiar o símbolo ou baixar a imagem.',
    note: 'Os anos seguem a tabela do Unicode. As primeiras datas foram atribuídas depois. Alguns sinais já existiam antes de serem classificados como emojis. Os tons de pele ficam nas páginas individuais e não entram na contagem separadamente.',
    styleTitle: 'Símbolos de texto e emojis para copiar — corações e setas',
    styleLead: 'Copie um coração, uma seta ou outro sinal como texto ou como emoji. Cada par usa o mesmo caractere com dois seletores de apresentação diferentes.',
    styleNote: 'Um código invisível segue o sinal. U+FE0E solicita a apresentação como texto e U+FE0F como emoji. A fonte ou o aplicativo podem ignorar o pedido. Para manter a aparência exata, baixe a imagem na página do emoji.',
    styles: 'Símbolos como texto e como emoji', prompt: 'Símbolo, nome ou código Unicode', empty: 'Nenhum resultado. Tente um nome ou código.', source: 'Como ler a tabela', full: 'Coleção completa', label: 'Ir para uma seção', reset: 'Limpar',
  },
};

// All names, links and selectors are present in the initial document. The
// search box only narrows the list and never puts user input in a URL.
function referencePage(catalog, lang, dictionary, alternates, url) {
  const styles = url === textStyles;
  const t = referenceLabels(lang), w = words(lang), c = copy[lang];
  const title = styles ? c.styleTitle : c.title;
  const heading = styles ? c.styles : t.timeline;
  const summary = styles ? c.styleLead : c.lead;
  const href = path => localized(lang, path);
  const page = site + href(url);
  const source = styles ? data.styles : data.byYear;
  const first = catalog.byChar.get(styles ? '♥️' : '🫫');
  const cover = first.images[0];
  const crumbs = [["Trace Logo's", '/'], [w.emoji, '/emoji/'], [heading, url]];
  const breadcrumbs = crumbs.map(([name, path]) => path === url
    ? `<span class="current" aria-current="page">${escHtml(name)}</span>`
    : `<a href="${href(path)}">${escHtml(name)}</a>`).join('<span class="sep">/</span>');
  const groups = styles ? [...catalog.categories].map(([slug, entries]) => ({
    id: 'group-' + slug, label: dictionary['sitemapEmoji_' + slug],
    rows: entries.filter(row => row.ref.styles),
  })).filter(group => group.rows.length).sort((a,b) => b.rows.length - a.rows.length)
    : timeline(catalog, lang).map(group => ({ ...group, label: group.year + ' · Emoji ' + group.version }));
  const nav = groups.map(group =>
    `<a href="#${group.id}">${escHtml(group.label)}</a>`).join('');
  const textRow = row => {
    const name = pageName(row, lang);
    const button = (kind, label) => {
      const symbol = row.ref.styles[kind];
      return `<button type="button" data-char="${symbol}" aria-label="${escAttr([w.copy, name, label].join(' · '))}"><span>${symbol}</span> ${label}</button>`;
    };
    return `<li id="${textID(row)}" data-symbol="${row.char}"><a href="${href(row.url)}#text-style">${escHtml(name)}</a>
      <code>U+${row.codes[0].toUpperCase()}</code><div class="reference-pair">${button('text', t.text)}${button('emoji', t.emoji)}</div></li>`;
  };
  const emojiRow = row => {
    const tones = row.ref.tones ? ' data-tones="' + row.ref.tones.join(' ') + '"' : '';
    const preview = row.ref.year >= 2024
      ? `<img loading="lazy" decoding="async" src="${row.images[0].href}" width="28" height="28" alt="">`
      : `<span aria-hidden="true">${row.char}</span>`;
    return `<li data-symbol="${row.char}"${tones}><a href="${href(row.url)}">${preview}${escHtml(pageName(row, lang))}</a></li>`;
  };
  const sections = groups.map((group, i) => {
    const set = !styles && sets.find(s => s.version === group.version);
    const link = set ? ` <a href="${href(hub + set.slug + '/')}">${c.full} →</a>` : '';
    const note = group.summary ? `<p>${escHtml(group.summary)}${link}</p>` : '';
    const open = styles ? i === 0 : group.year >= 2024;
    return `<details class="reference-group" id="${group.id}"${open ? ' open' : ''}>
      <summary>${escHtml(group.label)} <span>${group.rows.length}</span></summary>${note}
      <ul class="${styles ? 'reference-styles' : 'reference-versions'}">${group.rows.map(styles ? textRow : emojiRow).join('')}</ul></details>`;
  }).join('');
  const count = groups.reduce((n, group) => n + group.rows.length, 0);
  const body = `<div class="reference-body">
    <details class="emoji-overview" id="source"${styles ? ' open' : ''}><summary>${c.source}</summary>
      <p>${escHtml(styles ? c.styleNote : c.note)} <a href="${source}">Unicode · ${data.version} ↗</a></p></details>
    <div class="reference-filter" hidden>
      <label for="reference-search">${c.prompt}</label>
      <div><input id="reference-search" type="search" autocomplete="off" spellcheck="false" maxlength="128" placeholder="${styles ? '♥' : '🤍'}, U+2764, …" aria-controls="reference-results">
        <output for="reference-search">${count}</output><button type="button">${c.reset}</button></div>
    </div>
    <nav class="emoji-links" aria-label="${c.label}">${nav}</nav>
    <div id="reference-results"><p hidden>${c.empty}</p>${sections}</div>
  </div>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': page, url: page,
    name: heading, description: summary, inLanguage: Intl.getCanonicalLocales(lang)[0],
    isPartOf: { '@type': 'CollectionPage', url: site + href('/emoji/'), name: w.emoji },
    citation: [source, data.source], image: site + cover.href,
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], i) =>
      ({ '@type': 'ListItem', name, position: i + 1, item: site + href(path) })) },
    mainEntity: { '@type': 'ItemList', numberOfItems: groups.length, itemListElement: groups.map((group, i) => ({
      '@type': 'ListItem', position: i + 1, name: group.label, url: page + '#' + group.id,
      ...(group.summary && { description: group.summary }),
    })) },
  };
  const other = styles ? versions : textStyles;
  return renderCollection({
    REL: '/', HOME_REL: lang === 'ru' ? '/' : '/en/', DATA_BASE: '/',
    TITLE: escHtml(title), HEADING: escHtml(heading), DESCRIPTION: escAttr(summary),
    EXTRA_HEAD: head, ALTERNATES: alternates(url), BREADCRUMBS: breadcrumbs,
    URL: site + localized(lang === 'ru' ? 'ru' : 'en', url),
    IMAGE: site + cover.href, IMAGE_META: imageMeta(cover), IMAGE_ALT: escAttr(pageName(first, lang) + ' — ' + cover.label),
    SCHEMA: JSON.stringify(schema).replaceAll('<', '\\u003c'), BODY: body,
    FOOT: `<nav class="emoji-links" aria-label="${w.emoji}"><a href="${href(other)}">${styles ? t.timeline : t.symbols}</a>
      <a href="${href(sequencePath)}">${w.combos}</a><a href="${href(hub)}">${w.title}</a><a href="${href('/emoji/')}">${w.emoji}</a></nav>`,
    FEEDBACK: `data-copied="${escAttr(dictionary['toast.copiedEmojiChar'])}" data-copy-error="${escAttr(dictionary['toast.copyError'])}"`,
  }, url, lang, dictionary);
}
module.exports = { referencePage };
