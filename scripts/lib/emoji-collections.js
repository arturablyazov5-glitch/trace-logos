'use strict';
const comparisons = require('../../emoji/comparisons.json');
const { sequencePath, sequenceIndex } = require('./emoji-sequences');
const { referencePaths, referenceLabels, textStyles, versions, colorPath } = require('./emoji-references');
const { LANGS, escHtml, escAttr } = require('./en-transform');

// The cards, guides and feeds must use the same pairs in the same order.
const sets = require('../../emoji/collections.json').map(set => {
  if (!set.compare) return set;
  const chars = set.compare.flatMap(section => comparisons.filter(c => c.group === section).flatMap(c => c.pair));
  return { ...set, chars: chars.join(' ') };
});

const hub = '/emoji/collections/';
const collectionPaths = [hub, sequencePath, colorPath, ...referencePaths, ...sets.map(set => hub + set.slug + '/')];
const localized = (lang, path) => lang === 'ru' ? path : '/' + lang + path;
const comboNames = {
  ru: ['Сочетания эмодзи', 'Скопировать сочетание', 'Скопировать фразу', 'Подборки и сочетания эмодзи'],
  en: ['Emoji combinations', 'Copy emoji combo', 'Copy message', 'Emoji collections and combos'],
  es: ['Combinaciones de emojis', 'Copiar combinación', 'Copiar mensaje', 'Colecciones y combinaciones de emojis'],
  'pt-br': ['Combinações de emojis', 'Copiar combinação', 'Copiar mensagem', 'Coleções e combinações de emojis'],
};
const labels = {
  ru: ['Подборки эмодзи', 'Похожие эмодзи', 'Скопировать', 'Скачать набор', 'Все подборки', 'По теме', 'Скопируйте готовое поздравление, сочетание эмодзи или отдельный символ. Сравните значения, выберите рисунки Apple, Google или Microsoft и скачайте набор.', 'Эмодзи', 'Собираем архив…'],
  en: ['Emoji collections', 'Related emoji', 'Copy', 'Download set', 'All collections', 'Further reading', 'Copy and paste emoji combos, ready-to-send messages or individual symbols. Compare meanings and download designs from Apple, Google or Microsoft.', 'Emoji', 'Preparing ZIP…'],
  es: ['Colecciones de emojis', 'Emojis similares', 'Copiar', 'Descargar colección', 'Todas las colecciones', 'Para saber más', 'Copia combinaciones de emojis, mensajes listos para enviar o símbolos sueltos. Compara significados y descarga diseños de Apple, Google o Microsoft.', 'Emojis', 'Preparando el ZIP…'],
  'pt-br': ['Coleções de emojis', 'Emojis parecidos', 'Copiar', 'Baixar coleção', 'Todas as coleções', 'Leia também', 'Copie combinações de emojis, mensagens prontas ou símbolos avulsos. Compare significados e baixe desenhos da Apple, do Google ou da Microsoft.', 'Emojis', 'Preparando ZIP…'],
};
function words(lang) {
  const [title, related, copy, download, all, read, lead, emoji, preparing] = labels[lang];
  const [combos, copyCombo, copyMessage, hubTitle] = comboNames[lang];
  return { title, related, copy, download, all, read, lead, emoji, preparing, combos, copyCombo, copyMessage, hubTitle };
}

// Only article slugs already published in every language. No generated HTML lookup.
const articles = [
  ['emodzi-flagi-kak-ustroeny', ['similar-flags'], 'Как устроены эмодзи флагов', 'How flag emoji work', 'Cómo funcionan las banderas emoji', 'Como funcionam os emojis de bandeiras'],
  ['pochemu-ne-otobrazhayutsya-emodzi', ['emoji-18','emoji-17','emoji-16'], 'Почему вместо эмодзи виден квадрат', 'Why an emoji appears as a box', 'Por qué aparece un cuadrado en lugar del emoji', 'Por que aparece um quadrado no lugar do emoji'],
  ['znachenie-populyarnyh-emodzi', ['faces','hearts','similar-emoji','love','hands','thanks','sad'], 'Что значат популярные эмодзи', 'Popular emoji meanings', 'Significados de emojis populares', 'Significados dos emojis populares'],
  ['pochemu-emodzi-otobrazhayutsya-po-raznomu', ['apple','android','microsoft','png','svg'], 'Почему один эмодзи выглядит по-разному', 'Why emoji look different across devices', 'Por qué cambia el aspecto de los emojis', 'Por que os emojis mudam de um aparelho para outro'],
  ['simvoly-i-emodzi-dlya-nika', ['stars','text','flowers','music','cats'], 'Символы и эмодзи для ника', 'Symbols and emoji for usernames', 'Símbolos y emojis para apodos', 'Símbolos e emojis para apelidos'],
  ['kak-vstavit-emodzi-s-klaviatury', ['iphone','birthday','winter','weather'], 'Как вставить эмодзи с клавиатуры', 'How to type emoji', 'Cómo insertar emojis con el teclado', 'Como inserir emojis pelo teclado'],
  ['emodzi-v-delovoj-perepiske', ['checks','arrows','money','travel','office','clocks','numbers'], 'Эмодзи в деловой переписке', 'Emoji in work messages', 'Emojis en mensajes de trabajo', 'Emojis em mensagens profissionais'],
  ['emodzi-v-marketinge', ['drinks','sports','halloween'], 'Эмодзи в маркетинге', 'Emoji in marketing', 'Emojis en marketing', 'Emojis no marketing'],
  ['chto-takoe-emodzi-i-otkuda-oni', ['faces','similar-emoji'], 'Что такое эмодзи и откуда они взялись', 'Where emoji come from', 'De dónde vienen los emojis', 'De onde vêm os emojis'],
  ['kak-predlozhit-svoj-emodzi', ['emoji-16'], 'Как предложить эмодзи в Unicode', 'How to propose an emoji to Unicode', 'Cómo proponer un emoji a Unicode', 'Como propor um emoji ao Unicode'],
  ['kak-sdelat-svoi-emodzi-v-telegram', ['png','svg'], 'Как сделать свои эмодзи для Telegram', 'How to make custom emoji for Telegram', 'Cómo crear emojis para Telegram', 'Como criar emojis para o Telegram'],
  ['novye-emodzi-2026', ['emoji-17','emoji-18'], 'Новые эмодзи в 2026 году', 'New emoji in 2026', 'Nuevos emojis en 2026', 'Novos emojis em 2026'],
  ['istoriya-smajlika', ['faces'], 'История смайлика', 'The history of the smiley', 'Historia de la cara sonriente', 'A história do smiley'],
  ['chto-takoe-genmodzi', ['iphone','apple'], 'Как работает Genmoji', 'How Genmoji works', 'Cómo funciona Genmoji', 'Como funciona o Genmoji'],
  ['kaomodzi-i-tekstovye-smajliki', ['text'], 'Каомодзи и текстовые смайлики', 'Kaomoji and text faces', 'Kaomojis y caras de texto', 'Kaomojis e carinhas de texto'],
];

function guide(lang, slug, category, all = false) {
  if (category === 'flags') {
    const text = ['Почему вместо флага видны буквы', 'Why flags sometimes appear as letters', 'Por qué algunas banderas aparecen como letras', 'Por que algumas bandeiras aparecem como letras'];
    return `<a class="emoji-guide" href="${localized(lang, '/blog/emodzi-flagi-kak-ustroeny/')}">${text[LANGS.indexOf(lang)]} →</a>`;
  }
  const rows = articles.filter(([, slugs]) => slugs.includes(slug));
  return (all ? rows : rows.slice(0, 1)).map(row =>
    `<a class="emoji-guide" href="${localized(lang, '/blog/' + row[0] + '/')}">${escHtml(row[2 + LANGS.indexOf(lang)])} →</a>`).join(' · ');
}

function collectionLinks(lang, selection, all = true, comparisonPath, showDecoder = false) {
  const links = selection.map(set => {
    const url = set.compare && comparisonPath ? comparisonPath : hub + set.slug + '/';
    return `<a href="${localized(lang, url)}">${escHtml(set.title[lang])}</a>`;
  });
  if (showDecoder) links.splice(1, 0,
    `<a href="${localized(lang, sequencePath)}" data-sequence-link>${words(lang).combos}</a>`);
  if (all) links.push(`<a class="emoji-all" href="${localized(lang, hub)}">${words(lang).all} →</a>`);
  return `<nav class="emoji-links" aria-label="${escAttr(words(lang).title)}">${links.join('')}</nav>`;
}

function blogCollections(slug, lang) {
  const article = articles.find(([key]) => key === slug);
  if (!article) return '';
  const links = sets.filter(set => article[1].includes(set.slug))
    .map(set => `<a href="${localized(lang, hub + set.slug + '/')}">${escHtml(set.title[lang])}</a>`);
  if (article[1].includes('faces') || article[1].includes('office')) {
    links.push(`<a href="${localized(lang, sequencePath)}">${words(lang).combos}</a>`);
  }
  const { symbols, timeline } = referenceLabels(lang);
  if (article[1].some(id => id.startsWith('emoji-')) || slug === 'chto-takoe-emodzi-i-otkuda-oni') {
    links.push(`<a href="${localized(lang, versions)}">${timeline}</a>`);
  }
  if (article[1].some(id => ['text','iphone','emoji-16','apple'].includes(id))) {
    links.push(`<a href="${localized(lang, textStyles)}">${symbols}</a>`);
  }
  return `<aside class="callout callout-tip blog-body"><span class="callout-head">${words(lang).title}</span>${links.join(' · ')}</aside>`;
}

function collectionIndex(catalog) {
  if (new Set(collectionPaths).size !== collectionPaths.length) throw new Error('Duplicate emoji collection');
  const memberships = new Map(), groups = new Map(), byCategory = new Map(), pairLinks = new Map();
  const symbols = new Intl.Segmenter('en', { granularity: 'grapheme' });
  for (const set of sets) {
    if (!/^[a-z0-9-]+$/.test(set.slug) || LANGS.some(l =>
      !set.title[l]?.trim() || !set.lead[l]?.trim() || set.searchTitle && !set.searchTitle[l]?.trim())) {
      throw new Error('Invalid emoji collection: ' + set.slug);
    }
    const variant = row => row.images.find(file => file.label === set.vendor);
    const items = set.chars ? set.chars.split(' ').map(char => catalog.byChar.get(char))
      : catalog.rows.filter(variant);
    if (!items.length || new Set(items).size !== items.length || items.some(row => !row || !variant(row))) {
      throw new Error(`Missing or duplicate ${set.vendor} emoji in ${set.slug}`);
    }
    if (set.faq && LANGS.some(l => !set.faq[l]?.q?.trim() || !set.faq[l]?.a?.trim())) {
      throw new Error('Missing emoji collection answer: ' + set.slug);
    }
    const combos = new Set();
    for (const combo of set.combinations || []) {
      const parts = Array.from(symbols.segment(combo.emoji), ({ segment }) => catalog.byChar.get(segment));
      if (parts.length < 2 || parts.some(row => !items.includes(row)) || combos.has(combo.emoji) ||
          LANGS.some(lang => !combo[lang]?.trim())) throw new Error('Invalid combination: ' + set.slug + ' ' + combo.emoji);
      combos.add(combo.emoji);
    }
    if (set.version) {
      const release = catalog.rows.filter(row => row.ref.since === set.version);
      if (items.length !== release.length || !items.every(row => release.includes(row))) {
        throw new Error('Emoji version mismatch: ' + set.slug);
      }
    }
    const sections = set.compare?.map(id => {
      const pairs = comparisons.filter(c => c.group === id).map(({ pair }) => {
        const [a, b] = pair.map(char => catalog.byChar.get(char));
        const anchor = a.slug + '-vs-' + b.slug;
        const target = hub + set.slug + '/#' + anchor;
        for (const row of [a, b]) {
          if (pairLinks.has(row)) throw new Error('Duplicate comparison: ' + row.char);
          pairLinks.set(row, target);
        }
        return { a, b, anchor };
      });
      if (!pairs.length) throw new Error('Unknown comparison section: ' + id);
      return { id, pairs };
    });
    const vendors = [...new Set(items.map(item => variant(item).label))];
    groups.set(set.slug, { set, items, variant, sections, vendors });
    for (const row of items) {
      if (!memberships.has(row)) memberships.set(row, []);
      memberships.get(row).push(set);
      if (!byCategory.has(row.cat.slug)) byCategory.set(row.cat.slug, new Map());
      const counts = byCategory.get(row.cat.slug);
      counts.set(set, (counts.get(set) || 0) + 1);
    }
  }
  if (pairLinks.size !== comparisons.length * 2) throw new Error('An emoji comparison has no guide');
  function categorySets(slug) {
    const entries = [...byCategory.get(slug)];
    return entries.sort(([a,x],[b,y]) => Number(!!b.chars) - Number(!!a.chars) || y - x)
      .slice(0, 5).map(([set]) => set);
  }
  // A platform catalog contains almost every emoji. Rank topical overlaps by
  // the share of the combined set so that "Hearts" leads to "Love" first.
  function relatedSets(group) {
    const overlap = new Map();
    for (const row of group.items) {
      for (const set of memberships.get(row)) {
        if (set !== group.set) overlap.set(set, (overlap.get(set) || 0) + 1);
      }
    }
    const scores = [...overlap].map(([set, n]) => {
      const union = group.items.length + groups.get(set.slug).items.length - n;
      return { set, score: n / union };
    });
    // Release lists have no overlap by definition. Link them directly.
    const releases = group.set.version ? sets.filter(set => set.version && set !== group.set) : [];
    // Both vector libraries are useful from the SVG guide even though
    // they cover different characters and their item lists never overlap.
    const vectors = ['svg', 'noto', 'microsoft'];
    const sources = vectors.includes(group.set.slug)
      ? vectors.filter(slug => slug !== group.set.slug).map(slug => groups.get(slug).set) : [];
    return [...new Set([...releases, ...sources, ...scores.sort((a,b) => b.score - a.score).map(entry => entry.set)])].slice(0, 3);
  }
  // The CLDR words stay in the data layer. Rare, shared words carry more
  // weight than broad labels like "face". Themed sets and catalog order break ties.
  const annotations = require('../../emoji/annotations.json');
  const topicItems = new Map([...catalog.sections.values()].flat().map(s => [s.url, s.items]));
  const indices = new Map();
  function neighbors(row, lang) {
    if (!indices.has(lang)) {
      const byWord = new Map();
      for (const candidate of catalog.rows) {
        for (const term of annotations[candidate.char]?.[lang] || []) {
          if (!byWord.has(term)) byWord.set(term, []);
          byWord.get(term).push(candidate);
        }
      }
      indices.set(lang, byWord);
    }
    const byWord = indices.get(lang);
    const scores = new Map();
    function add(candidate, value) {
      if (candidate && candidate !== row) scores.set(candidate, (scores.get(candidate) || 0) + value);
    }
    for (const term of annotations[row.char]?.[lang] || []) {
      const matches = byWord.get(term);
      for (const candidate of matches) {
        if (row.cat === candidate.cat) add(candidate, 2 / Math.sqrt(matches.length));
      }
    }
    const topic = topicItems.get(row.topic.url);
    for (const candidate of topic) {
      add(candidate, 0.9);
      if (row.ref.area && row.ref.area === candidate.ref.area) add(candidate, 4);
    }
    const lists = memberships.get(row).filter(set => set.chars && !set.compare &&
      !['iphone', 'svg', 'png'].includes(set.slug)).map(set => groups.get(set.slug).items);
    lists.push(topic);
    if (topic.length < 7) lists.push(catalog.categories.get(row.cat.slug));
    for (const list of lists) {
      const idx = list.indexOf(row);
      for (let distance = 1; distance <= 6; distance++) {
        const boost = (list.length > 50 ? 0.25 : 0.85) / distance;
        add(list[idx - distance], boost);
        add(list[idx + distance], boost);
      }
    }
    return [...scores].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([candidate]) => candidate);
  }
  return { memberships, groups, categorySets, relatedSets, neighbors, pairLinks, catalog,
    sequences: sequenceIndex(catalog, sets) };
}

module.exports = { hub, sets, collectionPaths, collectionIndex, localized, words, collectionLinks, blogCollections, guide, articles };
