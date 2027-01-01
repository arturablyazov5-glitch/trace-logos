'use strict';
const { versions, textStyles, referenceLabels, colorPath } = require('./emoji-references');
const path = require('node:path');
const { loadTemplate } = require('./render');
const { LANGS, bakeI18n, enChrome, escHtml, escAttr, BASE_ORIGIN: site } = require('./en-transform');
const { unicodeData } = require('./emoji-catalog');
const { imageMeta, artCredits } = require('./emoji-art');
const { sequencePath, anchor } = require('./emoji-sequences');
const { describe, pageName } = require('./emoji-insights');
const { questionData, linkMentions } = require('./emoji-page');
const { hub, sets, words, collectionLinks, localized, guide } = require('./emoji-collections');
const source = loadTemplate(path.resolve(__dirname, '../../templates/emoji-collection.html'));

function picture(row, file, lang) {
  return `<img loading="lazy" decoding="async" width="48" height="48" src="${escAttr(file.href)}" alt="${escAttr(pageName(row, lang) + ' — ' + file.label)}">`;
}

function card(row, group, lang) {
  const { copy } = words(lang);
  const file = group.variant(row);
  const info = group.set.chars && describe(row, lang);
  const name = info ? info.name : pageName(row, lang);
  const target = localized(lang, row.url) + '#' + file.label.toLowerCase();
  let example = '';
  if (group.set.compare) {
    if (row.ref.region) example = `<strong>${row.ref.region}</strong>`;
  } else if (row.ref.times) {
    example = `<strong>${row.ref.times.join(' · ')}</strong>`;
  } else if (info && !['iphone','png','svg'].includes(group.set.slug)) {
    if (['hearts','hands','faces','sad','checks'].includes(group.set.slug)) {
      example = `<span class="emoji-tile-meaning">${escHtml(info.lead)}</span>`;
    }
    example += `<span class="emoji-tile-example">${escHtml(group.set.version ? info.lead : info.sample)}</span>`;
  }
  return `<li class="emoji-tile">
    <a class="emoji-open" href="${target}">${picture(row, file, lang)}<span>${escHtml(name)}</span>${example}</a>
    <div class="emoji-tools"><button type="button" data-char="${escAttr(row.char)}" aria-label="${escAttr(copy + ' ' + row.char)}">${copy}</button>
    <a href="${escAttr(file.href)}"${file.source ? ' data-license="' + file.source.license + '"' : ''} aria-label="${escAttr(name + ' · ' + file.label + ' ' + file.ext.toUpperCase())}" download>${file.ext.toUpperCase()} ↓</a></div>
  </li>`;
}

const comparisonLabels = {
  hearts: ['Сердечки и любовь', 'Hearts and love', 'Corazones y amor', 'Corações e amor'],
  faces: ['Смайлики и реакции', 'Faces and reactions', 'Caras y reacciones', 'Carinhas e reações'],
  hands: ['Жесты и взгляды', 'Gestures and eyes', 'Gestos y miradas', 'Gestos e olhares'],
  symbols: ['Знаки и символы', 'Signs and symbols', 'Signos y símbolos', 'Sinais e símbolos'],
  objects: ['Предметы и природа', 'Objects and nature', 'Objetos y naturaleza', 'Objetos e natureza'],
};

function pairTitle(a, b, lang, question) {
  return a.ref.region ? a.ref.regionNames[lang] + ' · ' + b.ref.regionNames[lang] : question;
}

function flagDirectory(pairs, lang) {
  const label = ['Найти флаг по названию или коду', 'Find a flag by name or code', 'Buscar una bandera por nombre o código', 'Encontrar uma bandeira por nome ou código'][LANGS.indexOf(lang)];
  const entries = pairs.flatMap(({ a, b, anchor }) => [a, b].map(({ ref }) =>
    ({ name: ref.regionNames[lang], code: ref.region, anchor })));
  const order = new Intl.Collator(lang);
  entries.sort((a, b) => order.compare(a.name, b.name));
  const links = entries.map(({ name, code, anchor }) =>
    `<a href="#${anchor}">${escHtml(name)} <small>${code}</small></a>`).join('');
  return `<details class="emoji-overview" id="flag-index"><summary>${label}</summary>
    <nav class="emoji-flag-index" aria-label="${label}">${links}</nav></details>`;
}

function comparisons(group, lang) {
  const grouped = group.sections.length > 1;
  const label = id => comparisonLabels[id][LANGS.indexOf(lang)];
  const nav = grouped ? `<nav class="emoji-links" aria-label="${escAttr(group.set.title[lang])}">` +
    group.sections.map(({ id, pairs }) => `<a href="#${id}">${label(id)} (${pairs.length})</a>`).join('') + '</nav>'
    : group.sections[0].id === 'flags' ? flagDirectory(group.sections[0].pairs, lang) : '';
  return nav + group.sections.map(({ id, pairs }) => {
    const heading = grouped ? `<h2 class="emoji-pair-title" id="${id}">${label(id)}</h2>` : '';
    const tag = grouped ? 'h3' : 'h2';
    const tiles = pairs.map(({ a, b, anchor }) => {
      const { other, specific } = describe(a, lang);
      if (other !== b.char) throw new Error('Unmatched comparison: ' + a.char);
      const title = pairTitle(a, b, lang, specific.q);
      return `<section class="emoji-pair" id="${anchor}">
        <${tag}><a href="#${anchor}">${escHtml(title)}</a></${tag}>
        <ul>${card(a, group, lang)}${card(b, group, lang)}</ul>
        <p>${escHtml(specific.a)}</p></section>`;
    }).join('');
    return heading + `<div class="emoji-pairs">${tiles}</div>`;
  }).join('');
}

function section(group, rows, key, heading, lang) {
  const t = words(lang);
  const zip = `<button type="button" class="btn btn-secondary" data-zip="${key}" data-wait="${t.preparing}">${t.download} · ZIP (${rows.length})</button>`;
  const tiles = group.sections ? comparisons(group, lang) :
    `<ul class="emoji-tiles">${rows.map(row => card(row, group, lang)).join('')}</ul>`;
  const attribution = artCredits(rows.map(group.variant));
  const grid = `<div data-set><div class="emoji-pack"><span>${group.vendors.join(" + ")} · ${group.variant(rows[0]).ext.toUpperCase()}</span>${zip}</div>${tiles}${attribution}</div>`;
  return heading ? `<details class="emoji-family" id="${rows[0].cat.slug}"><summary>${escHtml(heading)} <span>${rows.length}</span></summary>${grid}</details>` : grid;
}

function combinationIdeas(set, lang) {
  const t = words(lang);
  const cards = (set ? [set] : sets.filter(s => s.combinations)).flatMap(topic => {
    const topicLink = set ? '' : `<a href="${localized(lang, hub + topic.slug + '/#combinations')}">${escHtml(topic.title[lang])} →</a>`;
    const combos = set ? topic.combinations : topic.combinations.slice(0, 1);
    return combos.map(combo => `<li>${topicLink}
      <p>${escHtml(combo[lang])} <span>${escHtml(combo.emoji)}</span></p>
      <a href="${localized(lang, sequencePath + '#' + anchor(combo.emoji))}">${['Значение', 'Meaning', 'Significado', 'Significado'][LANGS.indexOf(lang)]} →</a>
      <div class="emoji-tools"><button type="button" data-combo="emoji">${t.copyCombo}</button>
      <button type="button" data-combo="message">${t.copyMessage}</button></div>
    </li>`);
  });
  const list = `<ul>${cards.join('')}</ul>`;
  return set
    ? `<details class="emoji-combos" id="combinations"><summary>${t.combos} · ${set.combinations[0].emoji}</summary>${list}</details>`
    : `<section class="emoji-combos" id="combinations"><h2>${t.combos}</h2>${list}</section>`;
}

// English chrome is the input to the standard ES and PT-BR mirror pass.
function collectionPage(group, index, lang, dictionary, alternates) {
  const t = words(lang);
  const set = group?.set;
  const url = set ? hub + set.slug + '/' : hub;
  const href = path => localized(lang, path);
  const title = set?.title[lang] || t.hubTitle;
  const description = set?.lead[lang] || t.lead;
  const crumbs = [["Trace Logo's", '/'], [t.emoji, '/emoji/'], [t.hubTitle, hub]];
  if (set) crumbs.push([title, url]);
  const links = crumbs.map(([name, path], i) => i === crumbs.length - 1
    ? `<span class="current" aria-current="page">${escHtml(name)}</span>`
    : `<a href="${href(path)}">${escHtml(name)}</a>`).join('<span class="sep">/</span>');
  let body;
  if (!set) {
    const decode = ['Разобрать свои эмодзи','Decode your emoji','Descifrar tus emojis','Decifrar seus emojis'][LANGS.indexOf(lang)];
    const ref = referenceLabels(lang);
    body = `<nav class="emoji-links" aria-label="${t.combos}"><a href="#combinations">${t.combos} ↓</a><a href="${href(sequencePath)}">${decode} →</a>
      <a href="${href(versions)}">${ref.timeline}</a><a href="${href(textStyles)}">${ref.symbols}</a><a href="${href(colorPath)}">${ref.colors}</a></nav>
      <ul class="emoji-topics">${sets.map(set => {
      const { items, variant, vendors } = index.groups.get(set.slug);
      const sample = items.slice(0, 3).map(row => picture(row, variant(row), lang)).join('');
      return `<li><a href="${href(hub + set.slug + '/')}"><span aria-hidden="true">${sample}</span><strong>${escHtml(set.title[lang])}</strong><small>${vendors.join(" + ")} · ${variant(items[0]).ext.toUpperCase()} · ${items.length}</small></a></li>`;
    }).join('')}</ul>` + combinationIdeas(null, lang);
  } else if (set.chars) {
    body = (set.combinations ? combinationIdeas(set, lang) : '') + section(group, group.items, set.slug, '', lang);
  } else {
    const categories = Map.groupBy(group.items, row => row.cat.slug);
    const links = [...categories].map(([key]) => `<a href="#${key}">${escHtml(dictionary['sitemapEmoji_' + key])}</a>`).join('');
    body = `<nav class="emoji-links" aria-label="${escAttr(title)}">${links}</nav>` + [...categories].map(([key, rows]) =>
      section(group, rows, set.slug + '-' + key, dictionary['sitemapEmoji_' + key], lang)).join('');
  }
  const items = set ? group.items.map(row => [pageName(row, lang), row.url])
    : sets.map(entry => [entry.title[lang], hub + entry.slug + '/']);
  const list = rows => rows.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: site + href(path),
  }));
  const first = group || index.groups.get(sets[0].slug);
  const image = site + first.variant(first.items[0]).href;
  const page = site + href(url);
  const parts = [];
  const question = set?.faq?.[lang];
  if (question) {
    body = `<details class="emoji-overview" id="context"><summary>${escHtml(question.q)}</summary>
      <p>${linkMentions(question.a, lang, null, index.catalog)}</p></details>` + body;
    parts.push(questionData(page, { id: 'context', ...question }));
  }
  if (set?.combinations || !set) parts.push({
    '@type': 'WebPageElement', name: t.combos, url: page + '#combinations',
  });
  for (const section of group?.sections || []) {
    for (const { a, b, anchor } of section.pairs) {
      const { specific } = describe(a, lang);
      parts.push({ '@type': 'WebPageElement', url: page + '#' + anchor, name: pairTitle(a, b, lang, specific.q), description: specific.a });
    }
  }
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: list(crumbs) },
      { '@type': 'CollectionPage', '@id': page, name: title, description, url: page, image, inLanguage: Intl.getCanonicalLocales(lang)[0],
        ...(parts.length && { hasPart: parts }),
        ...(set?.version ? { citation: unicodeData } : {}),
        mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: list(items) } },
    ],
  };
  const more = set && index.relatedSets(group);
  const action = ['скопировать и скачать', 'copy and paste', 'copiar y pegar', 'copiar e colar'][LANGS.indexOf(lang)];
  const pageTitle = set?.searchTitle?.[lang] || (set?.compare
    ? title + ' — ' + (group.items.length / 2) + ' ' + ['пар', 'pairs', 'pares', 'pares'][LANGS.indexOf(lang)]
    : title + ' — ' + action);
  const vars = {
    REL: '/', HOME_REL: lang === 'ru' ? '/' : '/en/', DATA_BASE: '/',
    TITLE: escHtml(pageTitle),
    DESCRIPTION: escAttr(description), HEADING: escHtml(title), BREADCRUMBS: links, ALTERNATES: alternates(url),
    URL: site + localized(lang === 'ru' ? 'ru' : 'en', url), IMAGE: image,
    IMAGE_ALT: escAttr(pageName(first.items[0], lang) + ' — ' + first.variant(first.items[0]).label),
    IMAGE_META: imageMeta(first.variant(first.items[0])),
    SCHEMA: JSON.stringify(schema).replaceAll('<', '\\u003c'), BODY: body,
    FEEDBACK: `data-copied="${escAttr(dictionary['toast.copiedEmojiChar'])}" data-saved="${escAttr(dictionary.copied)}" data-copy-error="${escAttr(dictionary['toast.copyError'])}" data-zip-error="${escAttr(dictionary['toast.zipError'])}"`,
    FOOT: set ? `<div class="emoji-more">${collectionLinks(lang, more)}${guide(lang, set.slug, null, true)}
      ${['hearts','apple','android','microsoft','noto','iphone','png','svg','stars'].includes(set.slug) ? ` · <a class="emoji-guide" href="${href(colorPath)}">${referenceLabels(lang).colors}</a>` : ''}
      ${set.version ? ` · <a class="emoji-guide" href="${href(versions)}">${referenceLabels(lang).timeline}</a> · <a class="emoji-guide" href="${unicodeData}">Unicode · Emoji ${set.version}</a>` : ''}
      ${['checks','hearts','text','arrows','stars'].includes(set.slug) ? ` · <a class="emoji-guide" href="${href(textStyles)}">${referenceLabels(lang).symbols}</a>` : ''}</div>` : '',
  };
  return renderCollection(vars, url, lang, dictionary);
}

function renderCollection(fields, url, lang, dictionary) {
  const vars = { EXTRA_HEAD: '', FEED_URL: site + '/emoji-index.json', ...fields };
  // Translate the shared navigation before inserting locale-specific links.
  // enChrome resolves even an unexpanded href as a relative URL.
  let html = source.replace(/\{\{(HOME_REL|REL|DATA_BASE|URL|FEED_URL)\}\}/g, (_, key) => vars[key]);
  if (lang !== 'ru') html = enChrome(html, url.slice(1) + 'index.html');
  html = html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in vars)) throw new Error('Unresolved collection field: ' + key);
    return vars[key];
  });
  return [url, bakeI18n(html, dictionary)];
}

module.exports = { collectionPage, renderCollection };
