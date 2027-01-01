'use strict';
const path = require('node:path');
const { loadTemplate } = require('./render');
const { LANGS, BASE_ORIGIN: BASE_URL, loadDict, bakeI18n, enChrome } = require('./en-transform');
const { variantFormat } = require('./emoji-variants');
const { LOCALIZED_EMOJI_LOCALES } = require('./emoji-seo-locales');
const { unicodeList, unicodeData, unicodeStandard, regionSource } = require('./emoji-catalog');
const { readColors } = require('./emoji-palette');
const { feedUrl } = require('./emoji-feeds');
const { sequencePath } = require('./emoji-sequences');
const { data: release, referenceLabels, versionID, versions, textStyles, textID, colorPath } = require('./emoji-references');
const { imageData } = require('./catalog-images');
const { assetDetails, imageMeta, imageProperties, artCredits } = require('./emoji-art');
const { describe, pageName } = require('./emoji-insights');
const { localized, collectionLinks, words, guide } = require('./emoji-collections');
const { localizedHreflang, localizeSiteLinks, localizedRuntime } = require('./localized-site');

const ROOT = path.resolve(__dirname, '../..');
const TEMPLATE = loadTemplate(path.join(ROOT, 'templates', 'emoji-seo-page.html'));
const DICT = loadDict();
function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const DL_ICON   = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
const COPY_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ZIP_ICON  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><rect x="1" y="3" width="22" height="5" rx="1"/><path d="M10 12h4"/></svg>`;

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

// Match full graphemes so ❤️‍🩹, flags and keycaps never link to their individual parts.
const graphemes = new Intl.Segmenter('en', { granularity: 'grapheme' });
function linkMentions(text, lang, row, catalog) {
  if (!catalog || !/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(text)) return esc(text);
  const seen = new Set([row?.char]);
  return Array.from(graphemes.segment(text), ({ segment }) => {
    const other = catalog.byChar.get(segment);
    if (!other || seen.has(segment)) return esc(segment);
    seen.add(segment);
    const label = esc(pageName(other, lang));
    return `<a href="${localized(lang, other.url)}" aria-label="${label}" title="${label}">${esc(segment)}</a>`;
  }).join('');
}

function buildFaqSection(faq, lang, row, catalog) {
  const title = LOCALIZED_EMOJI_LOCALES[lang]?.faqTitle ?? (lang === 'en' ? 'Frequently asked questions' : 'Частые вопросы');
  const sourceLabel = ['Источник', 'Source', 'Fuente', 'Fonte'][LANGS.indexOf(lang)];
  const source = ref => ref ? '<small class="emoji-answer-source">' + sourceLabel + ' · <a href="' +
    esc(ref.url) + '">' + esc(ref.name) + ' ↗</a></small>' : '';
  const combinations = list => list?.length ? '<div class="emoji-answer-combos">' + list.map(value =>
    `<button type="button" data-combination="${esc(value)}" aria-label="${esc(words(lang).copyCombo + ' ' + value)}">${esc(value)} ${COPY_ICON}</button>`
  ).join('') + '</div>' : '';
  const rows = faq.map(f =>
    `<details class="faq-item" id="${f.id}">
          <summary class="faq-q">${esc(f.q)}</summary>
          <p class="faq-a">${linkMentions(f.a, lang, row, catalog)}</p>${combinations(f.combinations)}${source(f.source)}
        </details>`).join('\n        ');
  return `
  <section class="faq-section" id="faq" aria-labelledby="faq-title">
    <h2 id="faq-title" class="faq-title">${title}</h2>
    <div class="faq-list">
        ${rows}
    </div>
  </section>`;
}

function questionData(page, { id, q, a, source }) {
  const url = page + '#' + id;
  const acceptedAnswer = { '@type': 'Answer', text: a };
  if (source) acceptedAnswer.citation = source.url;
  return { '@type': 'Question', '@id': url, url, name: q, acceptedAnswer };
}

function imageTitle(char, name, file) {
  return `${char} ${name} — ${file.label} · ${file.ext.toUpperCase()}`;
}

function imageAlt(char, name, file, appearance) {
  const caption = appearance?.[file.label.toLowerCase()];
  const title = imageTitle(char, name, file);
  return caption ? title + '. ' + caption : title;
}

function schema(row, info, lang, category, faq, description) {
  const { images, char, url, cat, ref } = row;
  const site = BASE_URL + localized(lang, '/');
  const page = BASE_URL + localized(lang, url);
  const crumbs = [["Trace Logo's", site], [words(lang).emoji, site + 'emoji/'],
    [category, site + 'emoji/' + cat.slug + '/'], [info.name, page]];
  const breadcrumb = { '@type': 'BreadcrumbList', '@id': page + '#breadcrumbs', itemListElement: crumbs.map(([name, item], i) =>
    ({ '@type': 'ListItem', name, item, position: i + 1 })) };
  const pictures = images.map(file => {
    const title = imageTitle(char, info.name, file);
    const vendor = file.label.toLowerCase();
    const note = info.appearance?.[vendor];
    const data = imageData(file, title, `${title}. ${note || info.lead}`, `${page}#${vendor}`);
    if (info.aliases.length) data.alternateName = info.aliases;
    data.caption = note || title;
    data.representativeOfPage = file === images[0];
    data.isPartOf = { '@id': page };
    return { ...data, ...imageProperties(file) };
  });
  const webPage = {
    '@type': 'WebPage', '@id': page, url: page, name: info.title, description,
    inLanguage: Intl.getCanonicalLocales(lang)[0],
    isPartOf: { '@type': 'CollectionPage', url: site + 'emoji/' + cat.slug + '/', name: category },
    citation: [ref.url, unicodeData, release.byYear + '#' + ref.year, ref.styles && release.styles, info.technical && unicodeStandard, ref.area && regionSource, info.shortcodeSource].filter(Boolean),
    breadcrumb: { '@id': breadcrumb['@id'] },
    mainEntity: {
      '@type': 'DefinedTerm', '@id': page + '#meaning', name: info.name, url: page + '#meaning',
      alternateName: [...new Set([char, ...info.aliases, ref.name])], termCode: info.unicode, description: info.lead,
      sameAs: ref.url,
      inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Unicode Emoji 18.0', url: unicodeList },
      image: pictures.map(pic => ({ '@id': pic['@id'] })),
    },
    relatedLink: BASE_URL + localized(lang, row.topic.url),
    primaryImageOfPage: { '@id': pictures[0]['@id'] },
    image: pictures.map(pic => ({ '@id': pic['@id'] })),
  };
  const questions = { '@type': 'FAQPage', '@id': page + '#faq', inLanguage: webPage.inLanguage,
    isPartOf: { '@id': page }, mainEntity: faq.map(entry => questionData(page, entry)) };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [webPage, breadcrumb, ...pictures, questions] }).replaceAll('<', '\\u003c');
}

function actions(row, lang) {
  const dict = DICT[lang];
  const { images, char } = row;
  const file = images[0];
  const copy = `<button type="button" class="btn btn-primary" id="btn-copy-char" data-char="${esc(char)}">${COPY_ICON} ${esc(dict.copyEmojiPage)}</button>`;
  const download = `<a class="btn btn-secondary" id="btn-dl" href="${file.href}" download>${DL_ICON} <span id="btn-dl-lbl">${esc(variantFormat(file))}</span></a>`;
  const zip = images.length < 2 ? '' : `<button type="button" class="btn btn-zip" id="btn-zip">${ZIP_ICON} <span id="btn-zip-label">${esc(dict.dlZipAll)}</span></button>`;
  return copy + download + zip;
}

const toneLabels = {
  ru: ['Скопировать с оттенком кожи', 'светлый', 'средне-светлый', 'средний', 'средне-тёмный', 'тёмный'],
  en: ['Copy with a skin tone', 'light', 'medium-light', 'medium', 'medium-dark', 'dark'],
  es: ['Copiar con tono de piel', 'claro', 'claro medio', 'medio', 'oscuro medio', 'oscuro'],
  'pt-br': ['Copiar com tom de pele', 'claro', 'médio claro', 'médio', 'médio escuro', 'escuro'],
};

function tonePicker(row, lang, name) {
  const { tones } = row.ref;
  if (!tones) return '';
  const [label, ...colors] = toneLabels[lang];
  const buttons = tones.map(char => {
    const shades = char.match(/\p{Emoji_Modifier}/gu).map(c => colors[c.codePointAt(0) - 0x1f3fb]);
    const text = esc([words(lang).copy + ' ' + name, ...shades].join(' · '));
    return `<button type="button" data-char="${char}" aria-label="${text}" title="${text}">${char}</button>`;
  });
  return `<details class="emoji-tones" id="skin-tones"><summary>${label} (${tones.length})</summary>
    <div>${buttons.join('')}</div></details>`;
}

function referenceRows(row, lang, info) {
  const { ref, url } = row;
  const i = LANGS.indexOf(lang);
  const line = (label, value) => `<div class="meta-row"><span class="meta-key">${label}</span><span class="meta-val">${value}</span></div>`;
  const codeRow = (label, code) => `<div id="${label.toLowerCase()}" class="meta-row">
    <span class="meta-key">${label}</span><span class="meta-val emoji-code">
      <code>${esc(code)}</code><button type="button" class="emoji-copy-code" aria-label="${words(lang).copy} ${label}">${COPY_ICON}</button>
    </span></div>`;
  const region = ['Код флага', 'Flag code', 'Código de bandera', 'Código da bandeira'][i];
  const area = ['Регион', 'Region', 'Región', 'Região'][i];
  const version = ['Версия Emoji', 'Emoji version', 'Versión Emoji', 'Versão Emoji'][i];
  const t = referenceLabels(lang);
  const variants = !ref.styles ? '' : ['text', 'emoji'].map(key =>
    `<span><code>${ref.styles[key]}</code><button type="button" class="emoji-copy-code" aria-label="${words(lang).copy} · ${t[key]}">${COPY_ICON}</button>
      <small>${t[key]} · U+${key === 'text' ? 'FE0E' : 'FE0F'}</small></span>`).join('');
  const translation = ['На других языках', 'Other languages', 'Otros idiomas', 'Outros idiomas'][i];
  const links = LANGS.filter(code => code !== lang).map(code => {
    const tag = Intl.getCanonicalLocales(code)[0];
    const title = pageName(row, code);
    return `<a lang="${tag}" hreflang="${tag}" href="${BASE_URL + localized(code, url)}">${tag.toUpperCase()} · ${esc(title)}</a>`;
  });
  return [
    codeRow('Unicode', info.unicode),
    codeRow('HTML', info.htmlCode),
    ref.styles && `<div class="meta-row" id="text-style"><span class="meta-key"><a href="${localized(lang, textStyles + '#' + textID(row))}">${t.symbols}</a></span>
      <span class="meta-val emoji-styles">${variants}<a href="${release.styles}">Unicode ↗</a></span></div>`,
    codeRow('Figma', row.item.figma),
    ref.region && line(region, '<code>' + ref.region + '</code> · ' + esc(ref.regionNames[lang])),
    ref.area && line(area, `<a href="${localized(lang, ref.area.url)}">${esc(ref.area.names[lang])}</a> · <a href="${regionSource}">CLDR</a>`),
    line('Unicode CLDR', `<a lang="en" href="${ref.url}">${esc(ref.name)}</a>`),
    line(version, `<a href="${localized(lang, versions + '#' + versionID(ref.since))}">Emoji ${ref.since}</a> · <a aria-label="${t.year} · ${ref.year}" href="${release.byYear}#${ref.year}">${ref.year} ↗</a>`),
    line(translation, '<span class="emoji-translations">' + links.join('') + '</span>'),
  ].filter(Boolean).join('');
}

function variantCards(row, name, lang, appearance) {
  const dict = DICT[lang];
  const cards = row.images.map((file, i) => {
    const { ext, label, href } = file;
    const title = imageTitle(row.char, name, file);
    const size = assetDetails(file, lang);
    const copy = ext === 'svg' ? dict.copySvg + ' · Figma' : dict.copyPng;
    return `<div class="emoji-design" id="${label.toLowerCase()}">
      <button type="button" class="evar-card${i ? '' : ' active'}" aria-pressed="${!i}" data-src="${href}" data-vendor="${label}" data-ext="${ext}">
        <span class="evar-preview"><img src="${href}" alt="${esc(imageAlt(row.char, name, file, appearance))}" width="56" height="56"></span>
        <span class="evar-label" aria-hidden="true">${label}</span>
      </button>
      <a href="${href}" aria-label="${esc(title + ' · ' + size)}" download><span>${ext.toUpperCase()} ↓<small>${size}</small></span></a>
      <button type="button" class="emoji-copy-art" aria-label="${esc(copy + ' — ' + label)}">${esc(copy)}</button>
    </div>`;
  }).join('');
  return cards + artCredits(row.images);
}

function paletteHtml(row, lang) {
  const [title, help, find] = {
    ru: ['Цвета рисунков в HEX', 'Нажмите на оттенок, чтобы скопировать код. Образцы взяты из PNG и отрисованных SVG.', 'Подобрать эмодзи по цвету'],
    en: ['HEX colors by design', 'Select a swatch to copy its code. Colors are sampled from PNGs and rendered SVGs.', 'Find emoji by color'],
    es: ['Colores HEX por diseño', 'Pulsa un tono para copiar su código. Las muestras proceden de los PNG y de los SVG renderizados.', 'Buscar emojis por color'],
    'pt-br': ['Cores HEX por desenho', 'Toque em uma cor para copiar o código. As amostras vêm dos arquivos PNG e da renderização dos SVGs.', 'Buscar emojis por cor'],
  }[lang];
  const rows = row.images.map(file => {
    const colors = readColors(file).map(hex =>
      `<button type="button" class="emoji-swatch" style="--swatch:${hex}" aria-label="${words(lang).copy} ${hex} · ${file.label}">${hex}</button>`);
    return `<div><dt><a href="#${file.label.toLowerCase()}">${file.label}</a></dt><dd>${colors.join('')}</dd></div>`;
  });
  return `<details class="emoji-palette" id="colors"><summary>${title}</summary><p>${help}</p>
    <dl>${rows.join('')}</dl><a class="emoji-color-link" href="${localized(lang, colorPath)}">${find} →</a></details>`;
}

function appearanceHtml(row, info) {
  if (!info.appearance) return '';
  return '<dl id="appearance">' + row.images.map(({ label }) => {
    const id = label.toLowerCase();
    return `<div><dt><a href="#${id}">${label}</a></dt><dd>${esc(info.appearance[id])}</dd></div>`;
  }).join('') + '</dl>';
}

function usageHtml(info, lang, row, catalog, sequences) {
  const i = LANGS.indexOf(lang);
  const label = ['В переписке','In a message','En un mensaje','Em uma mensagem'][i];
  const alias = ['Другие названия','Also known as','Otros nombres','Outros nomes'][i];
  const shortcode = ['Короткий код','Shortcode','Código corto','Código curto'][i];
  const support = ['Поддержка зависит от приложения.', 'Support varies by app.', 'La compatibilidad depende de la aplicación.', 'O suporte depende do aplicativo.'][i];
  const names = info.aliases.filter(name =>
    !info.shortcuts.includes(name) && name !== row.ref.region && name !== row.ref.regionNames?.[lang]);
  const related = info.note?.related;
  const combinations = sequences.bySymbol.get(row)?.slice(0, 4);
  const pieces = [
    info.sample && `<p id="example"><strong>${label}</strong> <span class="emoji-message">
      <span class="emoji-quote">${esc(info.sample)}</span><button type="button" class="emoji-copy-code" aria-label="${words(lang).copyMessage}">${COPY_ICON}</button>
    </span></p>`,
    combinations && `<p id="sequences"><strong>${words(lang).combos}</strong> ${combinations.map(c =>
      `<a href="${localized(lang, sequencePath + '#' + c.id)}" title="${esc(c.text[lang])}">${esc(c.emoji)}</a>`).join(' · ')}</p>`,
    names.length && `<p><strong>${alias}</strong> ${names.map(esc).join(' · ')}</p>`,
    info.shortcuts.length && `<p id="shortcode"><strong>${shortcode}</strong> ${info.shortcuts.map(s =>
      `<span class="emoji-code"><code>${esc(s)}</code><button type="button" class="emoji-copy-code" aria-label="${words(lang).copy} ${esc(s)}">${COPY_ICON}</button></span>`).join(' ')}
      <small>${support} <a href="${info.shortcodeSource}">emoji-data ↗</a></small></p>`,
    info.technical && `<p id="composition">${linkMentions(info.technical, lang, row, catalog)} <a href="${unicodeStandard}">UTS #51 ↗</a></p>`,
    related && `<p>${esc(related.text)} ${related.links.map(([href, text]) => `<a href="${esc(href)}">${esc(text)}</a>`).join(' · ')}</p>`,
  ].filter(Boolean);
  return pieces.length ? `<div class="emoji-usage">${pieces.join('')}</div>` : '';
}

function relatedHtml(row, info, lang, catalog, index) {
  const w = words(lang);
  const suggestions = new Set([catalog.byChar.get(info.other), ...index.neighbors(row, lang)].filter(Boolean));
  const links = [...suggestions].slice(0, 6).map(other =>
    `<a href="${localized(lang, other.url)}"><img loading="lazy" src="${other.images[0].href}" width="36" height="36" alt="">${esc(pageName(other, lang))}</a>`);
  const memberships = index.memberships.get(row);
  const groups = memberships.slice(0, 5);
  const comparison = memberships.find(group => group.compare);
  if (comparison && !groups.includes(comparison)) groups[groups.length - 1] = comparison;
  if (row.ref.region && !comparison) groups.unshift(index.groups.get('similar-flags').set);
  const variants = [row, ...[...suggestions].slice(0, 6)];
  const vendors = [...new Set(variants.flatMap(entry => entry.images.map(file => file.label)))];
  const compare = ['Сравнить похожие эмодзи', 'Compare similar emoji', 'Comparar emojis similares', 'Comparar emojis parecidos'][LANGS.indexOf(lang)];
  const rows = variants.map(entry => {
    const name = pageName(entry, lang);
    const label = entry === row ? esc(info.name) : `<a href="${localized(lang, entry.url)}">${esc(name)}</a>`;
    const cells = vendors.map(vendor => {
      const file = entry.images.find(image => image.label === vendor);
      if (!file) return '<td>—</td>';
      return `<td><img loading="lazy" decoding="async" src="${file.href}" alt="${esc(imageTitle(entry.char, name, file))}" width="36" height="36"></td>`;
    });
    return `<tr><th scope="row">${label}</th>${cells.join('')}</tr>`;
  });
  return `<section class="emoji-more">
    <h2>${w.related}</h2><div class="emoji-siblings">${links.join('')}</div>
    <details class="emoji-compare" id="compare"><summary>${compare}</summary>
      <table aria-label="${compare}"><thead><tr><th scope="col">${w.emoji}</th>${vendors.map(vendor => `<th scope="col">${vendor}</th>`).join('')}</tr></thead>
        <tbody>${rows.join('')}</tbody></table>
    </details>
    <h2>${w.title}</h2>${collectionLinks(lang, groups, true, index.pairLinks.get(row))}
    ${guide(lang, groups[0].slug, row.cat.slug)}
  </section>`;
}

function emojiPage(row, lang, catalog, index) {
  const { item, char, cat, url, images } = row;
  const info = describe(row, lang);
  const loc = LOCALIZED_EMOJI_LOCALES[lang];
  const en = lang === 'en';
  const locale = LANGS.indexOf(lang);
  const catName = DICT[lang]['sitemapEmoji_' + cat.slug];
  const formats = new Intl.ListFormat(lang).format(images.map(variantFormat));
  const [copy, download] = buildFaqItems(info.name, char, formats, lang);
  const faq = [info.question && { id: 'context', ...info.question }, info.specific,
    { id: 'copy-symbol', ...copy }, { id: 'downloads', ...download }].filter(Boolean);
  const { description } = info;
  const data = {
    figma: item.figma, zipName: row.slug + '.zip', preparing: words(lang).preparing,
    codeCopied: ['Код скопирован', 'Code copied', 'Código copiado', 'Código copiado'][locale],
    copied: DICT[lang].copied,
    feedback: Object.fromEntries(['copiedSvg','copiedPng','copiedEmojiChar','copyError','copyPngError','zipError']
      .map(key => [key, DICT[lang]['toast.' + key]])),
    zipFiles: images.map(file => ({ url: file.href, name: file.file, license: file.source?.license })),
  };
  const vars = {
    LANG_ATTR: loc?.htmlLang ?? lang, LANG_SCRIPT: loc ? localizedRuntime(lang) : '',
    REL: '/', HOME_REL: localized(lang, '/'), DATA_BASE: '/',
    TITLE: esc(info.title), META_DESC: esc(description),
    CANONICAL_URL: BASE_URL + localized(lang, url), HREFLANG_TAGS: localizedHreflang(url),
    OG_TITLE: esc(info.title), OG_DESC: esc(description), OG_IMAGE: BASE_URL + images[0].href,
    IMAGE_META: imageMeta(images[0]),
    OG_LOCALE: loc?.ogLocale ?? (en ? 'en_US' : 'ru_RU'),
    JSON_LD: schema(row, info, lang, catName, faq, description), FEED: feedUrl(lang, cat.slug),
    LABEL_EMOJI_CRUMB: words(lang).emoji,
    LABEL_DOWNLOAD: loc?.download ?? (en ? 'Download & Copy' : 'Скачать и копировать'),
    LABEL_VARIANTS: (images.length > 1
      ? ['Сравнить оформление','Compare designs','Comparar diseños','Comparar versões']
      : ['Изображение эмодзи','Emoji image','Imagen del emoji','Imagem do emoji'])[locale],
    LABEL_SYMBOL: loc?.symbol ?? (en ? 'Symbol' : 'Символ'),
    LABEL_CATEGORY: loc?.category ?? (en ? 'Category' : 'Категория'),
    CATALOG_CTA_TITLE: loc?.catalogTitle(catalog.rows.length) ?? (en ? `${catalog.rows.length} emoji in the catalog` : `${catalog.rows.length} эмодзи в каталоге`),
    CATALOG_CTA_SUB: loc?.catalogSub ?? (en ? 'Apple, Google and Microsoft' : 'Apple, Google и Microsoft'),
    LABEL_OPEN_CATALOG: loc?.openCatalog ?? (en ? 'Open catalog' : 'Открыть каталог'),
    BREADCRUMB_CAT: esc(catName), BREADCRUMB_CAT_SLUG: cat.slug, BREADCRUMB_CURRENT: esc(info.name),
    CATEGORY_NAME: esc(catName), EMOJI_CHAR: esc(char), PREVIEW_SRC: images[0].href,
    TOPIC_NAME: esc(row.topic.title[lang]), TOPIC_URL: localized(lang, row.topic.url),
    PREVIEW_ALT: esc(imageAlt(char, info.name, images[0], info.appearance)), H1: esc(info.heading),
    EMOJI_DESC: linkMentions(info.lead, lang, row, catalog),
    DOWNLOAD_BUTTONS: actions(row, lang), VARIANT_CARDS: variantCards(row, info.name, lang, info.appearance),
    APPEARANCE: appearanceHtml(row, info), PALETTE: paletteHtml(row, lang),
    SKIN_TONES: tonePicker(row, lang, info.name),
    USAGE_TITLE: [`Как использовать ${char}`, `How to use ${char}`, `Cómo usar ${char}`, `Como usar ${char}`][locale],
    INSIGHTS: usageHtml(info, lang, row, catalog, index.sequences), RELATED: relatedHtml(row, info, lang, catalog, index),
    EMOJI_PAGE_DATA: `window.__EMOJI_PAGE__ = ${JSON.stringify(data).replaceAll('<', '\\u003c')};`,
    REFERENCE_ROWS: referenceRows(row, lang, info),
    FAQ_SECTION: buildFaqSection(faq, lang, row, catalog),
  };
  let html = TEMPLATE.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (vars[key] === undefined) throw new Error('Unresolved emoji field ' + key);
    return vars[key];
  });
  if (en) html = enChrome(html, url.slice(1) + 'index.html');
  html = bakeI18n(html, DICT[lang]).replaceAll('i18n-dict-ru.min.js', `i18n-dict-${lang}.min.js`);
  if (loc) html = localizeSiteLinks(html, lang).replace('</head>', '  <link rel="stylesheet" href="/css/localized-links.css">\n</head>');
  return html;
}

module.exports = { emojiPage, schema, variantCards, relatedHtml, buildFaqSection, questionData, linkMentions };

