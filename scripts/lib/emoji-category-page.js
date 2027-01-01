'use strict';
const path = require('node:path');
const { loadTemplate } = require('./render');
const { BASE_ORIGIN: site, bakeI18n, enChrome, escAttr, escHtml } = require('./en-transform');
const { localizedHreflang } = require('./localized-site');
const { CATEGORIES, displayName, regionSource, unicodeData } = require('./emoji-catalog');
const { buildStaticGrid } = require('./static-grid');
const { searchAction } = require('./catalog-discovery');
const { archiveInfo, imageMeta } = require('./emoji-art');
const { describe, pageName } = require('./emoji-insights');
const { feedUrl, annotationSource, shortcodeSource, searchTopics } = require('./emoji-feeds');
const { collectionLinks, localized, words, sets, hub } = require('./emoji-collections');
const { buildFaqSection, questionData } = require('./emoji-page');
const { variantFormat } = require('./emoji-variants');
const { versions, textStyles, referenceLabels, colorPath } = require('./emoji-references');
const copy = require('../../emoji/category-copy.json');
const template = loadTemplate(path.resolve(__dirname, '../../templates/emoji-category-page.html'));

const dataLabels = {
  ru: ['Справочник эмодзи в JSON', 'Скачать JSON', 'Источники и данные'],
  en: ['Emoji directory in JSON', 'Download JSON', 'Sources and data'],
  es: ['Catálogo de emojis en JSON', 'Descargar JSON', 'Fuentes y datos'],
  'pt-br': ['Catálogo de emojis em JSON', 'Baixar JSON', 'Fontes e dados'],
};

function dataCatalog(lang) {
  const url = site + localized(lang, '/emoji/#about-emoji');
  return { '@type': 'DataCatalog', '@id': url, url, name: dataLabels[lang][0], inLanguage: Intl.getCanonicalLocales(lang)[0] };
}

function categoryData(slug, lang, heading, total, canonical) {
  const [index, download, label] = dataLabels[lang];
  const description = {
    ru: `«${heading}» — ${total} эмодзи. В JSON есть значения, примеры переписки, коды Unicode и HTML, версии Emoji и ссылки на доступные изображения.`,
    en: `The “${heading}” file covers ${total} emoji. The JSON contains meanings, example messages, Unicode and HTML codes, emoji versions and links to available artwork.`,
    es: `El archivo «${heading}» incluye ${total} emojis. El JSON contiene significados, ejemplos de mensajes, códigos Unicode y HTML, versiones de Emoji y enlaces a las imágenes disponibles.`,
    'pt-br': `O arquivo “${heading}” reúne ${total} emojis. O JSON traz significados, exemplos de mensagens, códigos Unicode e HTML, versões dos emojis e links para as imagens disponíveis.`,
  }[lang];
  const sources = [[unicodeData, 'Unicode Emoji 18.0'], [annotationSource, 'CLDR 48'], [shortcodeSource, 'emoji-data']];
  if (slug === 'flags') sources.push([regionSource, 'CLDR · M.49']);
  const feed = feedUrl(lang, slug);
  const url = canonical + '#data';
  return {
    schema: {
      '@type': 'Dataset', '@id': url, name: heading, url, description,
      inLanguage: Intl.getCanonicalLocales(lang)[0],
      creator: { '@type': 'Organization', '@id': site + '/#organization', name: "Trace Logo's", url: site + '/' },
      includedInDataCatalog: dataCatalog(lang),
      citation: sources.map(([source]) => source),
      distribution: { '@type': 'DataDownload', contentUrl: feed, encodingFormat: 'application/json' },
    },
    html: `<details class="emoji-overview" id="data"><summary>${label} · JSON</summary>
      <p>${escHtml(description)}</p>
      <p><a download href="${feed}">${download}</a> · <a href="${site}/emoji-index.json">${index}</a></p>
      <p>${sources.map(([url, name]) => `<a href="${url}">${name}</a>`).join(' · ')}</p></details>`,
  };
}

function catalogSummary(catalog, lang) {
  const n = new Intl.NumberFormat(lang);
  const total = n.format(catalog.rows.length);
  const withTones = catalog.rows.filter(row => row.ref.tones);
  const supported = n.format(withTones.length);
  const variants = n.format(withTones.reduce((sum, row) => sum + row.ref.tones.length, 0));
  const [title, body] = {
    ru: [`${total} эмодзи и ${variants} вариантов оттенка кожи`,
      `Для ${supported} эмодзи можно выбрать оттенок кожи и скопировать символ. PNG и SVG относятся к основным рисункам. Значения и примеры показывают, как люди используют эмодзи в переписке. Коды и версии сверены с`],
    en: [`${total} emoji and ${variants} skin tone variations`,
      `You can choose a skin tone for ${supported} emoji and copy the character. PNGs and SVGs show the base designs. Meanings and examples illustrate usage in messages. Codes and versions come from`],
    es: [`${total} emojis y ${variants} variantes de tono de piel`,
      `En ${supported} emojis puedes elegir un tono de piel y copiar el símbolo. Los PNG y SVG muestran el diseño básico. Los significados y ejemplos ilustran el uso en mensajes. Los códigos y versiones proceden de`],
    'pt-br': [`${total} emojis e ${variants} variações de tom de pele`,
      `Em ${supported} emojis, você pode escolher o tom de pele e copiar o símbolo. Os arquivos PNG e SVG mostram os desenhos básicos. Os significados e exemplos ilustram o uso em mensagens. Os códigos e as versões vêm de`],
  }[lang];
  const similar = sets.find(set => set.slug === 'similar-emoji');
  return `<details class="emoji-overview" id="about-emoji"><summary>${title}</summary>
    <p>${body} <a href="${unicodeData}">Unicode Emoji 18.0</a>.</p>
    <p><a href="${localized(lang, hub + similar.slug + '/')}">${escHtml(similar.title[lang])} →</a> ·
    <a href="${localized(lang, versions)}">${referenceLabels(lang).timeline}</a> ·
    <a href="${localized(lang, textStyles)}">${referenceLabels(lang).symbols}</a> ·
    <a href="${localized(lang, colorPath)}">${referenceLabels(lang).colors}</a> ·
    <a href="${site}/emoji-index.json">${dataLabels[lang][0]}</a></p></details>`;
}

// Replace the directory with the localized version before the category grid.
// The EN catalog is also the source of the ES and PT-BR mirrors.
function catalogTopics(html, lang, dictionary, catalog) {
  const block = /(<!-- EMOJI_TOPICS:START -->)[\s\S]*?(<!-- EMOJI_TOPICS:END -->)/;
  if (!block.test(html)) throw new Error('Emoji collection links placeholder missing');
  html = html.replace(/(<meta [^>]+content=")[^"]*("[^>]+data-i18n-content="(emoji(?:Meta|Og|Twitter)Desc)")/g,
    (_, prefix, tail, key) => prefix + escAttr(dictionary[key]) + tail);
  const url = site + localized(lang, '/emoji/');
  const directory = [...catalog.categories.keys()].map((slug, index) => ({
    '@type': 'ListItem', position: index + 1,
    name: dictionary['sitemapEmoji_' + slug], url: url + slug + '/',
  }));
  const schema = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url,
    url, name: dictionary.emojiIndexH1, description: dictionary.emojiMetaDesc,
    isPartOf: { '@id': site + localized(lang, '/#website') }, potentialAction: searchAction(url),
    image: site + catalog.byChar.get('😀').images.find(file => file.label === 'Google').href,
    inLanguage: Intl.getCanonicalLocales(lang)[0],
    relatedLink: [site + localized(lang, hub), site + localized(lang, '/emoji/combinations/'), site + localized(lang, colorPath)], citation: unicodeData,
    hasPart: dataCatalog(lang),
    mainEntity: { '@type': 'ItemList', numberOfItems: directory.length, itemListElement: directory },
  };
  const ld = '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>';
  // Keep the five featured topics and show only the latest release alongside them.
  const search = '<script id="emoji-search-topics" type="application/json">' +
    JSON.stringify(searchTopics(lang, true)).replaceAll('<', '\\u003c') + '</script>';
  const latest = sets.find(set => set.version);
  const featured = sets.filter(set => !set.version || set === latest).slice(0, 6);
  return html.replace(block, (_, start, end) =>
    start + ld + search + catalogSummary(catalog, lang) + collectionLinks(lang, featured, true, null, true) + end);
}

// Reuse the same label, route and primary artwork across all four catalogs.
// The original names stay searchable after the interactive grid takes over.
function catalogGrid(source, lang, dictionary, catalog) {
  const markers = /(<!-- EMOJI_GRID:START -->)[\s\S]*?(<!-- EMOJI_GRID:END -->)/;
  if (!markers.test(source)) throw new Error('Missing emoji catalog grid');
  const sections = Object.entries(CATEGORIES).map(([key, cat]) => ({
    label: lang === 'ru' ? cat.name : lang === 'en' ? cat.nameEn : dictionary['sitemapEmoji_' + cat.slug],
    titleHref: localized(lang, '/emoji/' + cat.slug + '/'),
    titleAttrs: `data-emoji-category="${key}"`,
    items: catalog.categories.get(cat.slug).map(row => {
      const { item, char, ref } = row;
      const { name, labels, shortcuts, terms: annotations, question, design } = describe(row, lang);
      const known = [name, item.tags, ...labels].join(' ').toLowerCase().split(/\s+/);
      const terms = [...new Set([displayName(item, lang), ...shortcuts, ...annotations])].filter(t =>
        !labels.includes(t) &&
        t !== ref.region && t !== name && !known.includes(t.toLowerCase()));
      return { ...item, name, alt: `${char} ${name} — ${row.images[0].label} · PNG`,
        aliases: labels.join('|'),
        ...archiveInfo(row.images), terms: terms.join(' '), region: ref.region, design, tones: ref.tones?.join(' '),
        combos: question?.combinations?.join(' ') };
    }),
  }));
  const grid = buildStaticGrid(sections, {
    assetBase: '/', assetSection: 'emoji', lang,
    hrefFor: item => localized(lang, catalog.byFile.get(item.file).url),
  });
  if (!grid) throw new Error('Empty emoji catalog grid');
  return catalogTopics(source, lang, dictionary, catalog)
    .replace(markers, (_, start, end) => `${start}\n${grid}\n        ${end}`);
}

const labels = {
  ru: ['эмодзи', 'Перейти к разделу', 'скопировать и скачать', 'эмодзи в каталоге',
    'Как скопировать эмодзи?', 'Откройте карточку, нажмите «Скопировать эмодзи» и вставьте символ в сообщение.',
    'Какие изображения можно скачать?', 'Число в скобках показывает, сколько эмодзи доступно в каждой версии.'],
  en: ['emoji', 'Jump to a section', 'copy and download', 'emoji in the catalog',
    'How do I copy an emoji?', 'Open its page, select “Copy emoji” and paste the character into a message.',
    'Which images can I download?', 'The number in parentheses shows how many emoji are available in each design.'],
  es: ['emojis', 'Ir a una sección', 'copiar y descargar', 'emojis en el catálogo',
    '¿Cómo copio un emoji?', 'Abre la ficha, pulsa «Copiar emoji» y pega el símbolo en un mensaje.',
    '¿Qué imágenes puedo descargar?', 'La cifra entre paréntesis indica cuántos emojis hay en cada versión.'],
  'pt-br': ['emojis', 'Ir para uma seção', 'copiar e baixar', 'emojis no catálogo',
    'Como copiar um emoji?', 'Abra a página, clique em “Copiar emoji” e cole o símbolo na mensagem.',
    'Quais imagens posso baixar?', 'O número entre parênteses indica quantos emojis há em cada versão.'],
};

function directoryTools(slug, lang, dictionary) {
  const [toggle, search, flags, empty] = {
    ru: ['Показать значения', 'Символ, значение или код U+…', 'Страна, код или цвета флага', 'Совпадений нет. Попробуйте другое слово.'],
    en: ['Show meanings', 'Emoji, meaning or U+ code', 'Country, code or flag colors', 'No matches. Try another word.'],
    es: ['Ver significados', 'Emoji, significado o código U+', 'País, código o colores de la bandera', 'No hay resultados. Prueba otra palabra.'],
    'pt-br': ['Ver significados', 'Emoji, significado ou código U+', 'País, código ou cores da bandeira', 'Nenhum resultado. Tente outra palavra.'],
  }[lang];
  const finder = slug !== 'flags' ? '' : `
    <details class="emoji-flag-finder" hidden>
      <summary>${escHtml(copy.flags[lang].finder)}</summary>
      <div class="emoji-flag-options"><button type="button" class="emoji-flag-clear">${escHtml(copy.flags[lang].clear)}</button></div>
    </details>
    <nav class="emoji-flag-suggestions" aria-label="${escAttr(copy.flags[lang].finder)}" hidden></nav>`;
  const hint = slug === 'flags' ? flags : search;
  return `<div class="emoji-directory-tools" data-copy="${escAttr(words(lang).copy)}"
      data-copied="${escAttr(dictionary['toast.copiedEmojiChar'])}" data-error="${escAttr(dictionary['toast.copyError'])}">
    <div class="emoji-filter" hidden>
      <input type="search" aria-label="${hint}" placeholder="${hint}" aria-controls="emoji-entries" autocomplete="off" maxlength="160">
      <output aria-live="polite"></output>
    </div>
    <label><input id="show-meanings" type="checkbox" aria-controls="emoji-entries"> ${toggle}</label>${finder}
  </div>
  <p class="emoji-no-match" role="status" hidden>${empty}</p>`;
}

function categoryPage(slug, index, lang, dictionary) {
  const { catalog } = index;
  const sections = catalog.sections.get(slug);
  const compare = new Intl.Collator(lang).compare;
  const labelFor = row => row.ref.regionNames?.[lang] || pageName(row, lang);
  // Keep the published continent anchors. Each subregion has its own link,
  // and its flags are sorted by the local name rather than the two-letter code.
  const groups = sections.map(section => {
    if (!section.items[0].ref.area) return [{ items: section.items }];
    return [...Map.groupBy(section.items, row => row.ref.area)]
      .map(([area, entries]) => ({ area, items: entries.sort((a,b) => compare(labelFor(a), labelFor(b))) }))
      .sort((a,b) => compare(a.area.names[lang], b.area.names[lang]));
  });
  const items = groups.flatMap(entries => entries.flatMap(group => group.items));
  const { cat } = items[0];
  const { heading, lead, faq: question } = copy[slug][lang];
  const [unit, jump, action, total, copyQ, copyA, downloadQ, downloadA] = labels[lang];
  const name = dictionary['sitemapEmoji_' + slug];
  const url = '/emoji/' + slug + '/';
  const href = path => localized(lang, path);
  const canonical = site + href(url);
  const counts = new Map(), formats = new Set();
  for (const { images } of items) {
    for (const file of images) {
      const key = variantFormat(file);
      counts.set(key, (counts.get(key) || 0) + 1);
      formats.add(file.ext.toUpperCase());
    }
  }
  const versions = new Intl.ListFormat(lang).format([...counts].map(([key, n]) => key + ' (' + n + ')'));
  const faq = [{ id: 'context', ...question },
    ...(slug === 'flags' ? [{ id: 'flag-colors', ...copy.flags[lang].byDesign }, { id: 'flag-symbols', ...copy.flags[lang].bySymbol }] : []),
    { id: 'copy-symbol', q: copyQ, a: copyA },
    { id: 'downloads', q: downloadQ, a: downloadA + ' ' + versions + '.' }];
  const jumpList = sections.map(section =>
    '<a href="#' + section.id + '">' + escHtml(section.title[lang]) + '</a>').join('');
  const blocks = sections.map((section, i) => {
    const entries = groups[i];
    const subnav = entries.length > 1 ? '<nav class="emoji-area-nav" aria-label="' + escAttr(section.title[lang]) + '">' +
      entries.map(({ area }) => '<a href="#area-' + area.id + '">' + escHtml(area.names[lang]) + '</a>').join('') + '</nav>' : '';
    const tiles = entries.map(({ area, items }) => {
      const heading = area ? '<h3 id="area-' + area.id + '">' + escHtml(area.names[lang]) + '</h3>' : '';
      const cards = items.map(row => {
        const label = labelFor(row);
        const info = describe(row, lang);
        const terms = [...new Set([info.name, ...info.aliases, ...info.terms, row.ref.name, row.ref.area?.names[lang]])]
          .filter(term => term && term !== label && term !== row.ref.region).join(' ');
        const tones = row.ref.tones ? ' data-tones="' + row.ref.tones.join(' ') + '"' : '';
        const combos = info.question?.combinations ? ' data-combos="' + escAttr(info.question.combinations.join(' ')) + '"' : '';
        const design = info.design ? ' data-design="' + escAttr(info.design) + '"' : '';
        const context = info.question
          ? `<a class="emoji-cat-question" href="${href(row.url)}#context">${escHtml(info.question.q)}</a>` : '';
        const code = row.ref.region ? '<span class="emoji-cat-code">' + row.ref.region + '</span>' : '';
        // A system font can display two letters instead of the flag itself.
        const art = slug === 'flags'
          ? `<img loading="lazy" decoding="async" width="40" height="40" src="${row.images[0].href}" alt="${escAttr(pageName(row, lang))}">`
          : '<span class="emoji-cat-glyph" aria-hidden="true">' + escHtml(row.char) + '</span>';
        return `<div class="emoji-cat-item" data-symbol="${row.char}" data-terms="${escAttr(terms)}"${tones}${combos}${design}>` +
          '<div class="emoji-cat-content"><a class="emoji-cat-card" href="' + href(row.url) + '">' + art +
          '<span class="emoji-cat-text">' + code + '<span class="emoji-cat-name">' + escHtml(label) + '</span>' +
          '<span class="emoji-cat-meaning">' + escHtml(info.lead) + '</span></span></a>' + context + '</div></div>';
      }).join('\n');
      return heading + '<div class="emoji-cat-grid">' + cards + '</div>';
    }).join('\n');
    return '<section class="emoji-cat-section" aria-labelledby="' + section.id + '">' +
      '<h2 id="' + section.id + '">' + escHtml(section.title[lang]) + '</h2>' + subnav + tiles + '</section>';
  }).join('\n');
  const picture = items.find(row => row.char === cat.icon) || items[0];
  const description = items.length + ' ' + unit + ' · ' + [...formats].join(', ') + '. ' + lead;
  const title = heading + ' — ' + action + ' ' + [...formats].join(', ');
  const dataset = categoryData(slug, lang, heading, items.length, canonical);
  const crumbs = [["Trace Logo's", '/'], [words(lang).emoji, '/emoji/'], [name, url]];
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, path], i) =>
        ({ '@type': 'ListItem', name, item: site + href(path), position: i + 1 })) },
      { '@type': 'CollectionPage', '@id': canonical, name: heading, url: canonical, description,
        hasPart: { '@id': dataset.schema['@id'] },
        inLanguage: Intl.getCanonicalLocales(lang)[0], image: site + picture.images[0].href,
        ...(slug === 'flags' && { citation: regionSource }),
        mainEntity: { '@type': 'ItemList', numberOfItems: items.length,
          itemListElement: items.map((row, i) => ({ '@type': 'ListItem', position: i + 1,
            name: labelFor(row), url: site + href(row.url) })) } },
      dataset.schema,
      { '@type': 'FAQPage', '@id': canonical + '#faq', inLanguage: Intl.getCanonicalLocales(lang)[0],
        mainEntity: faq.map(entry => questionData(canonical, entry)) },
    ],
  };
  const vars = {
    REL: '/', HOME_REL: lang === 'ru' ? '/' : '/en/', DATA_BASE: '/',
    TITLE: escHtml(title), H1: escHtml(heading), LEAD: escHtml(lead),
    META_DESC: escAttr(description), CANONICAL_URL: site + localized(lang === 'ru' ? 'ru' : 'en', url),
    HREFLANG_TAGS: localizedHreflang(url), FEED: feedUrl(lang, slug),
    OG_TITLE: escAttr(title), OG_DESC: escAttr(description), OG_IMAGE: site + picture.images[0].href,
    OG_ALT: escAttr(pageName(picture, lang) + ' — ' + picture.images[0].label),
    IMAGE_META: imageMeta(picture.images[0]),
    JSON_LD: JSON.stringify(schema).replaceAll('<', '\\u003c'),
    BREADCRUMB_EMOJI: words(lang).emoji, CATEGORY_ICON: cat.icon, CATEGORY_NAME: escHtml(name),
    DIRECTORY_TOOLS: directoryTools(slug, lang, dictionary),
    CARDS: `<details class="emoji-jump"><summary>${jump} · ${sections.length}</summary>
      <nav class="emoji-cat-nav" aria-label="${jump}">${jumpList}</nav></details>` + blocks +
      (slug === 'flags' ? '<a class="emoji-guide" href="' + regionSource + '">Unicode CLDR · M.49 ↗</a>' : ''),
    COLLECTIONS: collectionLinks(lang, index.categorySets(slug), true, null, true),
    EMOJI_CAT_CTA_TITLE: catalog.rows.length + ' ' + total,
    EMOJI_CAT_CTA_SUB: escHtml(new Intl.ListFormat(lang).format(['Apple', 'Google', 'Microsoft'])),
    EMOJI_CAT_OPEN: escHtml(dictionary.navAllEmoji), FAQ_SECTION: buildFaqSection(faq, lang, null, catalog),
    DATA_SECTION: dataset.html,
  };
  // Only rewrite the chrome. All content and card URLs are already localized.
  let html = template.replace(/\{\{(HOME_REL|REL|DATA_BASE|CANONICAL_URL|FEED)\}\}/g, (_, key) => vars[key]);
  if (lang !== 'ru') html = enChrome(html, url.slice(1) + 'index.html');
  html = html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (vars[key] === undefined) throw new Error('Unresolved category field: ' + key);
    return vars[key];
  });
  return [url, bakeI18n(html, dictionary)];
}

module.exports = { categoryPage, catalogTopics, catalogGrid };
