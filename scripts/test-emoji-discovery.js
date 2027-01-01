'use strict';
// Read-only checks against catalog data and isolated template fixtures. No generated pages required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { LANGS, BASE_ORIGIN, loadDict, transformToEn, escHtml, escAttr } = require('./lib/en-transform');
const { emojiCatalog, unicodeList, unicodeData, unicodeStandard, regionSource } = require('./lib/emoji-catalog');
const { artwork } = require('./lib/emoji-art');
const { feedUrl, flatEntry, browserEntry, categoryFeed, feedIndex } = require('./lib/emoji-feeds');
const { collectionIndex, localized, hub, sets, guide, blogCollections, articles } = require('./lib/emoji-collections');
const { validateEditorial, describe } = require('./lib/emoji-insights');
const { emojiPage } = require('./lib/emoji-page');
const { LOCALIZED_EMOJI_LOCALES } = require('./lib/emoji-seo-locales');
const { collectionPage } = require('./lib/emoji-collection-page');
const { decoderPage } = require('./lib/emoji-decoder-page');
const { readColors } = require('./lib/emoji-palette');
const { colorPath, colorFeed } = require('./lib/emoji-references');
const { paletteFeed, glossaryFeed } = require('./lib/emoji-feeds');
const { sequencePath, glossary, anchor } = require('./lib/emoji-sequences');
const { categoryPage, catalogTopics, catalogGrid } = require('./lib/emoji-category-page');
const { localizedMirror, localizedHreflang } = require('./lib/localized-site');
const { localizedLogoItems } = require('./lib/localized-logo-pages');
const { localizeLogoPage } = require('./lib/logo-localization');
const { searchImageRel, logoImages, logoSchema, logoFileLinks, sitemapImages } = require('./lib/catalog-images');

const catalog = emojiCatalog();
const index = collectionIndex(catalog);
const dict = loadDict();
const titles = new Set(), descriptions = new Set();
const meanings = new Set(), examples = new Set(), names = new Set();
const graphemes = new Intl.Segmenter('en', { granularity: 'grapheme' });
const symbols = text => Array.from(graphemes.segment(text), ({ segment }) => segment)
  .filter(symbol => /[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(symbol));
const contextual = new Set(), shortcodes = new Set(), artNotes = new Set();
const questionTexts = new Set(), answerTexts = new Set();
const captionTexts = new Set();
const assets = new Map();
const imageUrls = new Set();
const tones = new Set(), areas = new Set(), regions = new Set();
const summary = feedIndex(index);
const references = { ...require('../emoji/unicode-17.json'), ...require('../emoji/unicode-18.json').overrides };
assert.equal(summary.total, catalog.rows.length);
assert.equal(summary.total, Object.keys(references).length);
assert.equal(summary.categories.length, catalog.categories.size);
assert.equal(summary.collections.length, sets.length);
assert.equal(summary.unicodeStandard, unicodeStandard);
assert.equal(new Set(catalog.rows.map(r => r.item.figma)).size, summary.total);
assert.equal(summary.vendorCounts.apple, catalog.rows.filter(row => row.ref.since !== '18.0').length);
assert.equal(summary.vendorCounts.noto + summary.vendorCounts.microsoft, summary.total);
for (const row of catalog.rows) {
  assert.equal(row.images.filter(file => file.ext === 'svg').length, 1, row.char);
  assert.ok(row.images.some(file => file.ext === 'png'), row.char);
  if (row.ref.region) {
    const vector = row.images.find(file => file.label === 'Noto');
    assert.equal(vector?.source?.license, '/assets/emoji/flags-license.txt', row.char);
  }
}
assert.equal(summary.vendorCounts.google, summary.total);
assert.equal(catalog.byChar.get('🇨🇶').images[0].label, 'Apple');
for (const char of ['🇲🇶', '🇸🇾', '🇬🇫']) {
  const picture = catalog.byChar.get(char).images.find(file => file.label === 'Google');
  assert.equal(picture.source.credit, 'Google Noto Emoji 3D');
  assert.equal(picture.source.license, '/assets/emoji/noto-license.txt');
}
assert.equal(summary.vendorCounts.microsoft, summary.microsoftCount);
const fluent = require('../emoji/fluent.json');
for (const [file, svg] of Object.entries(fluent.variants)) {
  const row = catalog.byFile.get(file);
  assert.equal(row.images.filter(image => image.label === 'Microsoft').length, 1, file);
  assert.equal(row.images.find(image => image.label === 'Microsoft').file, svg, file);
}
assert.equal(catalog.byChar.get('❤️').ref.url, unicodeList + '#2764');
assert.equal(catalog.byChar.get('❤️‍🔥').ref.url, unicodeList + '#2764_fe0f_200d_1f525');
assert.equal(catalog.byChar.get('1️⃣').ref.url, unicodeList + '#0031_fe0f_20e3');
assert.equal(catalog.byChar.get('🫪').ref.since, '17.0');
assert.deepEqual(catalog.byChar.get('🍋‍🟩').parts.map(row => row.char), ['🍋', '🟩']);
assert.equal(catalog.byChar.get('🤝').ref.tones.length, 25);
assert.ok(catalog.byChar.get('🤝').ref.tones.includes('🫱🏻‍🫲🏿'));
assert.ok(catalog.byChar.get('👍').ref.tones.includes('👍🏽'));
assert.equal(catalog.byChar.get('🇺🇳').ref.area, undefined);
assert.equal(catalog.byChar.get('🇧🇷').ref.area.names['pt-br'], 'América do Sul');
assert.equal(catalog.byChar.get('🇬🇧').ref.region, 'GB');
validateEditorial(catalog);
// A new catalog entry must have editorial data before any HTML is written.
assert.throws(() => validateEditorial({
  ...catalog, rows: [...catalog.rows, { char: 'missing', key: 'test/missing' }],
}), /Invalid emoji alias for missing/);
assert.equal(describe(catalog.byChar.get('🚶‍♀️‍➡️'), 'ru').name, 'Женщина идёт вправо');
assert.equal(describe(catalog.byChar.get('🛘'), 'en').name, 'Landslide');
assert.equal(describe(catalog.byChar.get('🫰'), 'ru').name, 'Корейское сердечко пальцами');
assert.equal(describe(catalog.byChar.get('🇷🇺'), 'ru').heading, 'Флаг России');
assert.equal(describe(catalog.byChar.get('🇬🇸'), 'pt-br').title.startsWith('🇬🇸 Bandeira'), true);
for (const lang of LANGS) {
  const flagTitle = describe(catalog.byChar.get('🇬🇸'), lang).title;
  assert.match(flagTitle, /\(GS\).*PNG.*SVG$/);
  assert.ok(Array.from(flagTitle).length <= 67, flagTitle);
}
assert.match(describe(catalog.byChar.get('🧑‍🦯‍➡️'), 'es').lead, /hacia la derecha/);
assert.match(describe(catalog.byChar.get('👩‍🦽‍➡️'), 'pt-br').lead, /para a direita/);
assert.equal(catalog.byChar.get('🇨🇦').topic.id, 'americas');
assert.doesNotMatch(describe(catalog.byChar.get('🤍'), 'ru').description, /белое сердце\. белое сердце/i);
assert.equal(describe(catalog.byChar.get('💫'), 'en').description.split('💫').length, 2);

function checkImages(files) {
  assert.ok(files.length);
  assert.equal(new Set(files.map(img => img.href)).size, files.length);
  const xml = sitemapImages(files);
  for (const [i, image] of files.entries()) {
    assert.match(image.href, /^\/assets\/(?:emoji|logos)\/[^\s<>&#?]+$/);
    assert.ok(xml[i].includes(`<image:loc>${BASE_ORIGIN}${image.href}</image:loc>`));
    const file = path.join(__dirname, '..', decodeURIComponent(image.href));
    const folder = path.dirname(file);
    if (!assets.has(folder)) assets.set(folder, new Set(fs.readdirSync(folder)));
    assert.ok(assets.get(folder).has(path.basename(file)), 'Missing image or case mismatch: ' + image.href);
    imageUrls.add(image.href);
  }
}

for (const row of catalog.rows) {
  const { ref } = row;
  assert.ok(ref.url.startsWith(unicodeList + '#') && /^\d+\.\d+$/.test(ref.since));
  if (ref.area) areas.add(ref.area);
  if (ref.region) {
    assert.ok(!regions.has(ref.region));
    regions.add(ref.region);
    for (const lang of LANGS) assert.ok(ref.regionNames[lang]?.trim());
  }
  if (ref.tones) {
    assert.ok([5, 25].includes(ref.tones.length));
    for (const [position, sequence] of ref.tones.entries()) {
      assert.match(sequence, /\p{Emoji_Modifier}/u);
      assert.ok(!tones.has(sequence) && !catalog.byChar.has(sequence), sequence);
      if (ref.tones.length === 25) {
        const modifiers = sequence.match(/\p{Emoji_Modifier}/gu).map(c => c.codePointAt(0) - 0x1f3fb);
        assert.equal(modifiers[0] * 5 + modifiers.at(-1), position, sequence);
      }
      tones.add(sequence);
    }
  }
  const flat = flatEntry(row);
  assert.equal(flat.url, BASE_ORIGIN + row.url);
  assert.equal(flat.pngUrl, BASE_ORIGIN + row.images[0].href);
  assert.equal(flat.primaryLabel, row.item.file.startsWith('google/') ? 'Google' : 'Apple');
  assert.equal(flat.variants?.length || 0, row.images.length - 1);
  assert.ok(flat.name_en && flat.categorySlug && flat.tags.startsWith(row.char));
  checkImages(row.images);
  for (const { href, ext } of row.images) {
    assert.ok(href.endsWith('_' + row.codes.join('-') + '.' + ext), href);
  }
  for (const lang of LANGS) {
    const info = describe(row, lang);
    for (const [seen, value] of [[names, info.name], [meanings, info.lead], [examples, info.sample]]) {
      const bare = value.replaceAll(row.char, '').trim();
      const clean = seen === names ? bare : bare.replace(/\d+/g, '#').replaceAll(row.ref.regionNames?.[lang] || '\0', '…');
      const key = lang + '/' + clean;
      assert.ok(key.length > lang.length + 1 && !seen.has(key), 'Repeated name, meaning or example: ' + key);
      seen.add(key);
    }
    assert.ok(info.question, 'Missing individual answer: ' + lang + row.url);
    contextual.add(row.char);
    const { q, a } = info.question;
    assert.match(q, /\?$/);
    assert.equal(q.startsWith('¿'), lang === 'es', q);
    assert.notEqual(q, info.specific?.q, 'Repeated comparison: ' + q);
    assert.notEqual(a, info.specific?.a, 'Repeated comparison: ' + a);
    assert.ok(!questionTexts.has(lang + q), 'Duplicate question: ' + q);
    assert.ok(!answerTexts.has(lang + a), 'Duplicate answer: ' + a);
    questionTexts.add(lang + q);
    answerTexts.add(lang + a);
    if (info.appearance) {
      assert.deepEqual(Object.keys(info.appearance), row.images.map(file => file.label.toLowerCase()));
      assert.equal(new Set(Object.values(info.appearance)).size, row.images.length);
      for (const file of row.images) {
        artNotes.add(file.href);
        const caption = info.appearance[file.label.toLowerCase()];
        assert.ok(!captionTexts.has(lang + caption), 'Repeated image caption: ' + caption);
        captionTexts.add(lang + caption);
      }
    }
    for (const code of info.shortcuts) {
      assert.ok(info.aliases.includes(code));
      shortcodes.add(code);
    }
    assert.equal(info.shortcodeSource, info.shortcuts.length ? summary.shortcodeSource : undefined);
    if (row.codes.length > 1) assert.ok(info.technical, 'Missing explanation for ' + row.char);
    if (row.ref.region) {
      assert.ok(info.lead.includes(row.ref.region), lang + ' ' + row.char);
      assert.ok(info.lead.includes(row.char), lang + ' ' + row.char);
    }
    if (row.codes.at(-1) === '20e3') assert.ok(info.technical.includes('U+20E3'));
    for (const time of row.ref.times || []) {
      assert.ok(info.aliases.includes(time) && info.title.includes(time) && info.lead.includes(time), row.url + ' ' + time);
    }
    assert.ok(info.name && info.title.includes(row.char), row.url);
    for (const text of [info.lead, info.technical, info.question?.a, info.specific?.a].filter(Boolean)) {
      // Explanations of the emoji selector can also show the plain text form (☺).
      for (const char of symbols(text)) {
        assert.ok(catalog.byChar.has(char) || char === row.char.replaceAll('\uFE0F', ''),
          'Unknown emoji in ' + lang + row.url + ' ' + char);
      }
    }
    assert.ok(symbols(info.description).includes(row.char) && info.description.includes(info.lead), lang + row.url);
    assert.doesNotMatch(info.description, /<unk>|\uFFFD|\bundefined\b|\{\{/);
    assert.ok(!titles.has(lang + info.title), info.title);
    assert.ok(!descriptions.has(lang + info.description), info.description);
    titles.add(lang + info.title);
    descriptions.add(lang + info.description);
    assert.equal(info.title.includes('SVG'), row.images.some(file => file.ext === 'svg'), info.title);
    assert.ok(info.lead?.trim() && symbols(info.sample).includes(row.char), lang + ' ' + row.url);
    assert.ok(info.labels.length && info.labels.every(label => !label.includes('|') && label.trim()),
      'Missing alternative name for ' + lang + ' ' + row.char);
    if (info.other) {
      const other = catalog.byChar.get(info.other);
      assert.ok(other && index.pairLinks.get(row));
      assert.equal(index.pairLinks.get(row), index.pairLinks.get(other));
      assert.equal(describe(other, lang).other, row.char);
    }
    const related = new Set(index.neighbors(row, lang));
    assert.ok(related.size === 6 && !related.has(row), row.url);
    assert.ok([...related].some(other => other.topic === row.topic), 'Missing topic neighbor: ' + row.url);
    assert.ok(index.memberships.get(row)?.length, row.url);
  }
}
assert.equal(tones.size, 2040, 'Unicode Emoji 18.0 skin tone sequences');
assert.equal(catalog.rows.length + tones.size - 4, 3963); // Exclude four standalone hair components.
assert.equal(summary.versions.releases.reduce((count, row) => count + row.count, 0), catalog.rows.length);
assert.equal(summary.presentation.count, 359);
const emojiArtworkCount = imageUrls.size;
assert.equal(emojiArtworkCount, Object.values(summary.vendorCounts).reduce((a,b) => a + b, 0));
assert.equal(areas.size, 23);
assert.equal(regions.size, 262);
const clockFaces = catalog.rows.filter(row => row.ref.times);
assert.equal(clockFaces.length, 24);
assert.equal(new Set(clockFaces.flatMap(row => row.ref.times)).size, 48);
assert.deepEqual(index.groups.get('clocks').items, clockFaces);
assert.ok(regions.has('GB-ENG') && regions.has('GB-WLS') && regions.has('GB-SCT'));
assert.equal(shortcodes.size, Object.values(require('../emoji/shortcodes.json').codes).flat().length);
assert.equal(index.pairLinks.size, require('../emoji/comparisons.json').length * 2);
for (const row of catalog.rows) {
  if (row.cat.slug === 'smileys' || ['palms', 'fingers', 'hands'].includes(row.topic.id)) {
    for (const { href } of row.images) assert.ok(artNotes.has(href), 'Missing design caption: ' + href);
  }
}
const luggage = describe(catalog.byChar.get('🛅'), 'ru');
const pointing = describe(catalog.byChar.get('🫵'), 'ru');
assert.ok(pointing.terms.includes('Указательный палец на себя') && !pointing.aliases.includes('Указательный палец на себя'));
assert.equal(luggage.name, 'Камера хранения багажа');
assert.ok(luggage.terms.includes('Забытый багаж') && !luggage.aliases.includes('Забытый багаж'));
assert.equal(contextual.size, summary.total);
assert.equal(questionTexts.size, contextual.size * LANGS.length);
assert.equal(answerTexts.size, questionTexts.size);
assert.equal(captionTexts.size, artNotes.size * LANGS.length);

function checkReferences(lang) {
  const { searchFeed } = require('./lib/emoji-feeds');
  const { referencePaths, versions, textStyles, textID, versionID } = require('./lib/emoji-references');
  const { referencePage } = require('./lib/emoji-reference-page');
  const searchable = searchFeed(catalog, lang);
  const { colorPage, examples } = require('./lib/emoji-color-page');
  const colorSections = examples.map(([id]) => colorPath + '#' + id);
  const api = Function(querySource.replace(/^export /gm, '') + '\nreturn { emojiIntent, emojiTopics };')();
  const topic = api.emojiTopics(searchable.topics);
  for (const entry of searchable.topics) {
    for (const term of entry.terms) assert.equal(topic(term, true)?.url, entry.url, term);
    assert.ok([...referencePaths, sequencePath, colorPath, ...colorSections, hub + 'noto/#flags', ...sets.map(set => hub + set.slug + '/')].includes(entry.url));
    assert.ok(catalog.byChar.has(entry.char));
    for (const char of entry.preview || []) assert.ok(catalog.byChar.has(char));
  }
  for (const brand of ['Apple', 'Microsoft', 'Google', 'Android', 'SVG', 'iPhone']) assert.equal(topic(brand), undefined);
  for (const query of ['Что значит 🤍?', 'What does 🤍 mean?', '¿Qué significa 🤍?', 'O que significa 🤍?']) {
    assert.equal(api.emojiIntent(query).subject, '🤍');
  }
  const [, source] = colorPage(catalog, lang, dict[lang], localizedHreflang);
  const html = ['es', 'pt-br'].includes(lang) ? localizedMirror(source, dict[lang], colorPath, lang) : source;
  const [page] = checkPage(html, lang, colorPath);
  const palettes = paletteFeed(catalog, lang);
  const feed = localized(lang, colorFeed);
  assert.ok(html.includes('data-source="' + feed + '"'));
  assert.ok(html.includes('href="' + BASE_ORIGIN + feed + '"'));
  assert.equal(page.hasPart.distribution.contentUrl, summary.colors.feeds[lang]);
  assert.equal(page.mainEntity.numberOfItems, examples.length);
  assert.equal(summary.colors.pages[lang], palettes.url);
  assert.equal(summary.colors.method[lang], palettes.method);
  assert.equal(palettes.items.length, catalog.rows.length);
  const sampleChars = [...html.matchAll(/data-char="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(sampleChars).size, examples.length * 8);
  for (const [id,, ...labels] of examples) {
    const name = labels[LANGS.indexOf(lang)];
    const result = topic(name);
    assert.equal(result?.url, colorPath + '#' + id, name);
    assert.equal(topic(result.terms[0]), undefined, name);
    assert.deepEqual(result.preview, labels.at(-1).split(' ').slice(0, 6));
    assert.ok(html.includes('id="' + id + '"'));
  }
  for (const entry of palettes.items) {
    const row = catalog.byChar.get(entry.emoji);
    assert.equal(entry.url, localized(lang, row.url));
    assert.equal(entry.name, describe(row, lang).name);
    assert.deepEqual(entry.images.map(art => art.colors), row.images.map(readColors));
    if (sampleChars.includes(entry.emoji)) {
      assert.ok(html.includes('href="' + entry.url + '#colors"'), entry.emoji);
    }
  }
  for (const url of referencePaths) {
    const [, original] = referencePage(catalog, lang, dict[lang], localizedHreflang, url);
    const html = ['es', 'pt-br'].includes(lang) ? localizedMirror(original, dict[lang], url, lang) : original;
    const graph = checkPage(html, lang, url);
    const records = url === versions ? catalog.rows : catalog.rows.filter(row => row.ref.styles);
    const listed = new Set([...html.matchAll(/<li [^>]*data-symbol="([^"]+)"/g)].map(m => m[1]));
    assert.equal(listed.size, records.length);
    assert.equal(records.length, url === versions ? 1927 : 359);
    const list = graph.find(node => node['@type'] === 'CollectionPage').mainEntity;
    assert.equal(list.numberOfItems, url === versions ? 18 : 9);
    const links = new Set([...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]));
    const targets = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
    const buttons = new Set([...html.matchAll(/\bdata-char="([^"]+)"/g)].map(m => m[1]));
    for (const row of records) {
      assert.ok(listed.has(row.char));
      assert.ok(links.has(localized(lang, row.url) + (url === textStyles ? '#text-style' : '')));
      if (url === versions) assert.ok(targets.has(versionID(row.ref.since)));
      else {
        const base = String.fromCodePoint(row.char.codePointAt(0));
        assert.ok(targets.has(textID(row)));
        assert.ok(buttons.has(base + '\uFE0E') && buttons.has(base + '\uFE0F'));
        assert.ok(!row.char.includes('\u200d') && row.codes.at(-1) !== '20e3');
      }
    }
  }
}

function checkPage(html, lang, url) {
  const absolute = BASE_ORIGIN + localized(lang, url);
  assert.ok(html.includes(`<html lang="${Intl.getCanonicalLocales(lang)[0]}"`), url);
  assert.ok(html.includes(`rel="canonical" href="${absolute}"`), absolute);
  assert.doesNotMatch(html, /\{\{[>\w]|%7B%7B|\/(?:en|es|pt-br)\/(?:en|es|pt-br|assets)\//i);
  const head = html.split('</head>')[0];
  assert.doesNotMatch(head, /<img\b/);
  assert.equal((head.match(/rel="canonical"/g) || []).length, 1, url);
  assert.equal((head.match(/hreflang="/g) || []).length, LANGS.length + 1, url);
  assert.ok(head.includes('property="og:url" content="' + absolute + '"'), absolute);
  assert.match(head, /property="og:image:alt" content="[^"]+"/);
  assert.match(head, /name="twitter:image:alt" content="[^"]+"/);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ID on ' + absolute);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), 'Broken anchor ' + absolute + '#' + target);
  }
  assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
  for (const code of LANGS) {
    assert.ok(head.includes(`hreflang="${Intl.getCanonicalLocales(code)[0]}" href="${BASE_ORIGIN}${localized(code, url)}"`), url);
  }
  const data = JSON.parse(head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const graph = data['@graph'] || [data];
  assert.equal(graph.find(node => node.url)?.url, absolute);
  for (const node of graph) {
    if (node['@type'] !== 'FAQPage') continue;
    for (const entry of node.mainEntity) {
      assert.equal(entry['@id'], entry.url);
      assert.equal(entry.url.split('#')[0], absolute);
      assert.ok(ids.includes(entry.url.split('#')[1]));
      assert.ok(html.includes('>' + escHtml(entry.name).replaceAll('"', '&quot;') + '</summary>'), entry.name);
    }
  }
  return graph;
}

// Exercise the real grid and mirror transforms without touching the static site.
const catalogSource = fs.readFileSync(path.join(__dirname, '../emoji/index.html'), 'utf8');
const englishCatalog = transformToEn(catalogGrid(catalogSource, 'en', dict.en, catalog), 'emoji/index.html', dict.en);
const querySource = fs.readFileSync(path.join(__dirname, '../js/emoji-query.js'), 'utf8');
const emojiLookup = Function(querySource.replace(/^export /gm, '') + '\nreturn emojiLookup;')();
const decoderSource = fs.readFileSync(path.join(__dirname, '../js/emoji-decoder.js'), 'utf8');
const { emojiSymbols, glossaryLookup, diagnostic } = Function(querySource.replace(/^export /gm, '') + '\n' +
  decoderSource.slice(decoderSource.indexOf('function glossaryLookup'), decoderSource.indexOf('function initDecoder')) +
  '\nreturn { emojiSymbols, glossaryLookup, diagnostic };')();
const checks = { 'U+FFFD': 'replacement', '□': 'shape', '\u200d': 'joiner',
  'U+FE0E': 'textstyle', 'U+FE0F': 'emojistyle', '🇧': 'indicator', '🏾': 'modifier' };
for (const [source, kind] of Object.entries(checks)) assert.equal(diagnostic(source), kind);
for (const s of ['🇧🇷', '♟️', '👍🏾', 'hello □', '🏳️‍🌈']) assert.equal(diagnostic(s), undefined);
const flagSource = fs.readFileSync(path.join(__dirname, '../js/emoji-flags.js'), 'utf8');
const { flagQuery, flagWords, matchFlags } = Function(flagSource.replace(/^export /gm, '') +
  '\nreturn { flagQuery, flagWords, matchFlags };')();
const browserFeed = catalog.rows.map(browserEntry);
let queries = 0;
let labelQueries = 0;
const contextCombos = new Set();
function checkCatalog(lang) {
  const html = lang === 'ru' ? catalogGrid(catalogSource, lang, dict[lang], catalog)
    : lang === 'en' ? englishCatalog
    : localizedMirror(catalogGrid(englishCatalog, lang, dict[lang], catalog), dict[lang], '/emoji/', lang);
  const url = BASE_ORIGIN + localized(lang, '/emoji/');
  assert.ok(html.includes('rel="canonical" href="' + url + '"'));
  assert.ok(html.includes('>' + escHtml(dict[lang].emojiTitle) + '</title>'));
  assert.ok(html.includes('content="' + escAttr(dict[lang].emojiMetaDesc) + '"'));
  assert.ok(html.includes('content="' + escAttr(dict[lang].emojiPreviewAlt) + '"'));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.doesNotMatch(html, /\/(?:en|es|pt-br)\/(?:en|es|pt-br|assets)\//);
  const grid = html.split('<!-- EMOJI_GRID:START -->')[1].split('<!-- EMOJI_GRID:END -->')[0];
  const links = [...grid.matchAll(/<a class="card" href="([^"]*)"([^>]*)>(.*?)<\/a>/g)];
  assert.equal(links.length, catalog.rows.length);
  const lookup = emojiLookup();
  const globalLookup = emojiLookup();
  const searchRecords = require('./lib/emoji-feeds').searchFeed(catalog, lang).emoji;
  const oldNames = ['es', 'pt-br'].includes(lang) ? require('../emoji/names-' + lang + '.json') : {};
  for (const [i, [, href, attrs, body]] of links.entries()) {
    const row = catalog.rows[i];
    const info = describe(row, lang);
    assert.equal(href, localized(lang, row.url));
    assert.ok(body.includes('alt="' + escAttr(row.char + ' ' + info.name + ' — ' + row.images[0].label + ' · PNG') + '"'));
    assert.ok(body.includes('src="' + row.images[0].href));
    const data = Object.fromEntries([...attrs.matchAll(/data-(\w+)="([^"]+)"/g)].map(([, k, v]) => [k, v]));
    assert.equal(data.aliases, escAttr(info.labels.join('|')));
    assert.deepEqual(searchRecords[i].aliases, info.labels);
    lookup.add(row.item, { ...data, aliases: info.labels.join('|') }, info.name);
    const record = browserFeed[i];
    assert.equal(record.url, row.url);
    assert.equal(record.pngUrl, row.images[0].href);
    const name = record[lang] || oldNames[row.item.file] || (lang === 'en' ? record.name_en : record.name);
    assert.equal(name, info.name);
    const combos = info.question?.combinations?.join(' ');
    assert.equal(data.combos, combos);
    const credits = [...new Set(row.images.map(f => f.source?.license).filter(Boolean))];
    assert.deepEqual(data.licenses?.split(' ') || [], credits, row.url);
    assert.ok(Number(data.bytes) >= row.images.reduce((sum, f) => sum + artwork(f).size, 0), row.url);
    assert.equal(data.design, info.design);
    assert.equal(searchRecords[i].design, info.design);
    assert.equal(record.context?.[lang]?.combos, combos);
    if (combos) assert.equal(record.context[lang].question, info.question.q);
    globalLookup.add(record, { ...searchRecords[i], terms: record.tags, combos }, name);
  }
  for (const row of catalog.rows) {
    const info = describe(row, lang);
    for (const label of [info.name, ...info.labels]) {
      const local = lookup.named(label).map(hit => hit.char);
      assert.deepEqual(globalLookup.named(label).map(hit => hit.char), local, lang + ' ' + label);
      assert.ok(local.includes(row.char), lang + ' ' + row.char + ' ' + label);
      labelQueries++;
    }
    for (const q of [info.htmlCode, ...info.shortcuts, info.unicode, row.char, row.ref.region, ...(row.ref.tones || []), ...(row.ref.times || [])].filter(Boolean)) {
      const result = lookup.find(q);
      assert.equal(result?.item, row.item, q + ' in ' + lang);
      assert.equal(result.char, row.ref.tones?.includes(q) ? q : row.char);
      const globalResult = globalLookup.find(q);
      assert.equal(globalResult?.item.url, row.url, q + ' in ' + lang);
      assert.equal(globalResult.char, result.char);
      queries++;
    }
    for (const combo of info.question?.combinations || []) {
      assert.ok(index.sequences.bySequence.has(combo), 'Missing interpretation of ' + combo);
      const { item, char, context } = lookup.find(combo);
      assert.equal(char, combo);
      assert.ok(context);
      const target = catalog.byFile.get(item.file);
      assert.ok(describe(target, lang).question.combinations.includes(combo));
      const global = globalLookup.find(combo.replaceAll('\uFE0F', ''));
      assert.equal(global.item.url, target.url);
      assert.equal(global.char, combo);
      assert.ok(global.context);
      contextCombos.add(lang + '/' + combo);
    }
  }
  assert.equal(lookup.find('🤜🤛').item.tags.split(' ')[0], '🤛');
  const searchTopics = JSON.parse(html.match(/<script id="emoji-search-topics"[^>]*>([\s\S]+?)<\/script>/)[1]);
  for (const topic of searchTopics) {
    if (!topic.members && !topic.format && !topic.vendor) continue;
    const matches = lookup.matches(topic.terms[0], topic);
    const expected = topic.members
      ? topic.url.startsWith(colorPath + '#')
        ? require('../emoji/color-groups.json').find(([id]) => topic.url === colorPath + '#' + id)
          .at(-1).split(' ').map(emoji => catalog.byChar.get(emoji))
        : index.groups.get(topic.url.split('/').at(-2)).items
      : catalog.rows.filter(row => (!topic.regions || row.ref.region) && row.images.some(file =>
        topic.format ? file.ext === topic.format : file.label === topic.vendor));
    assert.deepEqual([...matches.keys()].map(item => item.file), expected.map(row => row.item.file), topic.name);
  }
  for (const search of [lookup, globalLookup]) {
    assert.equal(search.flags.length, catalog.categories.get('flags').length);
    for (const phrase of ['флаг CA', 'flag of CA', 'bandera de CA', 'bandeira do CA', 'CA flag']) {
      assert.equal(search.find(phrase)?.char, '🇨🇦', phrase);
    }
    if (lang === 'pt-br') {
      assert.deepEqual(search.named('cocô').map(hit => hit.char), ['💩']);
      assert.deepEqual(search.named('coco').map(hit => hit.char), ['🥥']);
      assert.equal(search.named('Peru').length, 2);
      assert.equal(search.find('Bandeira do Peru').char, '🇵🇪');
    }
    if (lang === 'en') {
      assert.equal(search.find('flag of the United States')?.char, '🇺🇸');
      assert.equal(search.find('TV')?.char, '🇹🇻');
      assert.equal(search.find('TV emoji')?.char, '📺');
    }
    if (lang === 'ru') assert.equal(search.named('Бабл ти')[0]?.char, '🧋');
    const features = new Set(search.flags.flatMap(f => f.design.split(' ')));
    for (const key of features) {
      const localizedTerm = flagWords([key], lang);
      assert.deepEqual(flagQuery(localizedTerm, true), [key], lang + ' ' + key);
    }
    for (const [phrase, char] of [
      ['флаг с кленовым листом', '🇨🇦'], ['red flag with maple leaf', '🇨🇦'],
      ['bandera con hoja de arce', '🇨🇦'], ['bandeira com folha de bordo', '🇨🇦'],
      ['бело-сине-красный флаг', '🇷🇺'], ['bandeira com tridente', '🇧🇧'],
      ['white flag with a red circle', '🇯🇵'], ['bandera azul con cruz amarilla', '🇸🇪'],
      ['blue white red vertical flag', '🇫🇷'],
    ]) {
      assert.equal(matchFlags(search.flags, flagQuery(phrase))[0]?.char, char, phrase);
    }
    for (const [phrase, char] of [['red flag', '🚩'], ['белый флаг', '🏳️'], ['bandera negra', '🏴']]) {
      assert.equal(flagQuery(phrase), undefined);
      assert.equal(search.find(phrase)?.char, char);
    }
    assert.equal(flagQuery('red white blue'), undefined);
    assert.equal(flagQuery('flag of Canada'), undefined);
    assert.equal(flagQuery('VK flag logo'), undefined);
    assert.equal(flagWords(['red','__proto__'], lang), '');
    for (const query of ['🧑🏽‍💻', '🤝🏽', '🇧🇷', '👩‍👩‍👧‍👦', '3️⃣', '🫱🏼‍🫲🏿', '🇺🇸']) {
      const combo = [query, '🏆', query];
      assert.deepEqual(search.sequence(combo.join(' · ')).map(m => m.char), combo);
      assert.equal(search.matches(combo.join('')).size, 2);
      assert.deepEqual(search.sequence(query), []);
    }
    assert.deepEqual(search.sequence('текст 🏆🎓'), []);
    assert.equal(search.matches('VK logo 👍🏼'), undefined);
    assert.equal(search.matches('👧🏽💻🛡️').size, 3);
    assert.equal(search.matches('🤜🤛').size, 1);
    assert.equal(search.sequence('🥲'.repeat(700)).length, 0);
  }
  assert.equal(lookup.find('🫱🫲').item.tags.split(' ')[0], '🫱');
  assert.equal(lookup.find('🙈🙉🙊').item.tags.split(' ')[0], '🙊');
  assert.equal(lookup.find('🫱🏻‍🫲🏿').context, undefined);
  assert.equal(lookup.find('U+110000'), undefined);
  assert.equal(lookup.find('12:00 am').char, '🕛');
  assert.equal(lookup.find('6:30 p.m.').char, '🕡');
  for (const q of ['24:30', '00:30 pm', '15:00 am', '14:45', '2:15', '24:00', '09:01']) {
    assert.equal(lookup.find(q), undefined, q);
  }
  assert.equal(lookup.find('&#x2764;').char, '❤️');
  assert.equal(lookup.find('&#128512;').char, '😀');
}

for (const lang of LANGS) {
  checkCatalog(lang);
  checkReferences(lang);
  {
    const [url, original] = decoderPage(index, lang, dict[lang], localizedHreflang);
    assert.equal(url, sequencePath);
    const html = ['es', 'pt-br'].includes(lang) ? localizedMirror(original, dict[lang], url, lang) : original;
    const graph = checkPage(html, lang, url);
    const data = glossaryFeed(index, lang);
    for (const kind of Object.values(checks)) assert.ok(html.includes('data-' + kind + '="'));
    assert.ok(html.includes(localized(lang, '/blog/pochemu-ne-otobrazhayutsya-emodzi/')));
    const lookup = glossaryLookup(data);
    for (const item of data.items) {
      for (const char of [item.emoji, ...(item.skinToneSequences || []), item.textStyle].filter(Boolean)) {
        const { text, distinct } = lookup(emojiSymbols(char, true));
        assert.equal(text, char);
        assert.equal(distinct.size, 1);
        assert.equal(distinct.get(char)?.item, item);
        const target = char === item.textStyle ? '#text-style' : char === item.emoji ? '' : '#skin-tones';
        assert.equal(distinct.get(char).anchor, target);
      }
    }
    for (const source of ['🇯 🇵', '🇯 🇨🇦', '🏳︎🏳️', '♥︎♥️', '☀☀️', '🤍🤍']) {
      assert.equal(lookup(emojiSymbols(source, true)).text, source);
    }
    assert.equal(data.language, lang);
    assert.equal(data.items.length, catalog.rows.length);
    assert.equal(data.combinations.length, index.sequences.bySequence.size);
    const list = graph.find(n => n['@type'] === 'CollectionPage').mainEntity;
    assert.equal(list.numberOfItems, data.combinations.length);
    assert.ok(html.includes('href="' + BASE_ORIGIN + localized(lang, glossary) + '"'));
    for (const set of sets) for (const { emoji } of set.combinations || []) {
      assert.ok(index.sequences.bySequence.has(emoji), 'Missing example for ' + emoji);
    }
    for (const [i, combo] of data.combinations.entries()) {
      assert.equal(lookup(emojiSymbols(combo.emoji, true)).match, combo);
      assert.equal(combo.symbols.join(''), combo.emoji);
      assert.ok(combo.symbols.length > 1);
      assert.equal(combo.url, data.url + '#' + anchor(combo.emoji));
      const card = html.split('<li id="' + anchor(combo.emoji) + '">')[1].split('</li>')[0];
      assert.ok(card.includes(escHtml(combo.meaning)));
      assert.equal(combo.url, list.itemListElement[i].url);
      assert.equal(combo.meaning, list.itemListElement[i].description);
      assert.ok(card.includes('data-char="' + combo.emoji + '"'));
      for (const symbol of combo.symbols) assert.ok(card.includes('href="' + localized(lang, catalog.byChar.get(symbol).url) + '"'));
    }
  }
  const entries = new Map();
  for (const set of summary.collections) {
    assert.equal(set.pages[lang], BASE_ORIGIN + localized(lang, hub + set.slug + '/'));
    assert.equal(set.count, index.groups.get(set.slug).items.length);
    assert.equal(set.description[lang], index.groups.get(set.slug).set.lead[lang]);
    if (set.emoji) assert.deepEqual(set.emoji, index.groups.get(set.slug).items.map(row => row.char));
  }
  const marker = '<!-- EMOJI_TOPICS:START --><!-- EMOJI_TOPICS:END -->';
  const directory = catalogTopics(catalogTopics(marker, 'en', dict.en, catalog), lang, dict[lang], catalog);
  const schema = JSON.parse(directory.match(/<script[^>]*>(.*?)<\/script>/)[1]);
  assert.equal(directory.split('class="emoji-overview"').length, 2);
  for (const slug of ['hearts', 'checks', 'arrows', 'emoji-18', 'stars', 'hands']) {
    assert.ok(directory.includes('href="' + localized(lang, hub + slug + '/') + '"'));
  }
  assert.ok(directory.includes(new Intl.NumberFormat(lang).format(tones.size)));
  assert.equal(schema.url, BASE_ORIGIN + localized(lang, '/emoji/'));
  assert.equal(schema.hasPart['@type'], 'DataCatalog');
  assert.equal(schema.hasPart.url, schema.url + '#about-emoji');
  assert.ok(directory.includes('id="about-emoji"') && directory.includes('href="' + BASE_ORIGIN + '/emoji-index.json"'));
  assert.equal(schema.mainEntity.itemListElement.length, catalog.categories.size);
  for (const [slug, sections] of catalog.sections) {
    const [url, source] = categoryPage(slug, index, lang, dict[lang]);
    const html = ['es', 'pt-br'].includes(lang) ? localizedMirror(source, dict[lang], url, lang) : source;
    const graph = checkPage(html, lang, url);
    const data = JSON.parse(JSON.stringify(categoryFeed(index, slug, lang)));
    const directoryEntry = summary.categories.find(c => c.slug === slug);
    assert.equal(directoryEntry.feeds[lang], feedUrl(lang, slug));
    assert.equal(directoryEntry.url, directoryEntry.feeds.ru);
    assert.equal(directoryEntry.pages[lang], data.url);
    assert.equal(data.total, directoryEntry.count);
    assert.equal(data.language, lang);
    assert.equal(data.shortcodeSource, summary.shortcodeSource);
    assert.equal(data.unicodeStandard, unicodeStandard);
    const dataset = graph.find(node => node['@type'] === 'Dataset');
    assert.equal(dataset.url, data.url + '#data');
    assert.equal(dataset.inLanguage, Intl.getCanonicalLocales(lang)[0]);
    assert.equal(dataset.distribution.contentUrl, directoryEntry.feeds[lang]);
    assert.equal(dataset.distribution.encodingFormat, 'application/json');
    assert.deepEqual(dataset.includedInDataCatalog, schema.hasPart);
    assert.ok(html.includes('id="data"') && html.includes(escHtml(dataset.description)));
    assert.ok(html.includes('<a download href="' + dataset.distribution.contentUrl + '"'));
    for (const citation of dataset.citation) assert.ok(html.includes('href="' + citation + '"'));
    assert.equal(data.annotationSource, summary.annotationSource);
    assert.equal((html.match(/class="emoji-cat-meaning"/g) || []).length, data.total);
    assert.equal((html.match(/ data-symbol=/g) || []).length, data.total);
    assert.equal(data.items.length, catalog.categories.get(slug).length);
    assert.equal(data.topics.reduce((n, t) => n + t.count, 0), data.total);
    assert.ok(html.includes('href="' + directoryEntry.feeds[lang] + '"'));
    assert.equal(data.faq.q, graph.find(node => node['@type'] === 'FAQPage').mainEntity[0].name);
    if (slug === 'flags') {
      assert.ok(html.includes(regionSource));
      for (const guide of data.flagGuide) {
        assert.ok(html.includes(escHtml(guide.q)));
        assert.ok(graph.find(node => node['@type'] === 'FAQPage').mainEntity.some(q =>
          q.name === guide.q && q.acceptedAnswer.text === guide.a));
      }
      for (const row of catalog.categories.get('flags')) assert.ok(html.includes('src="' + row.images[0].href + '"'));
      for (const area of areas) {
        assert.ok(area.names[lang]);
        assert.equal(html.split('id="area-' + area.id + '"').length, 2, area.url);
      }
    }
    for (const entry of data.items) {
      entries.set(entry.emoji, entry);
      const row = catalog.byChar.get(entry.emoji);
      const info = describe(row, lang);
      assert.equal(entry.url, BASE_ORIGIN + localized(lang, row.url));
      assert.equal(entry.name, info.name);
      assert.equal(entry.meaning, info.lead);
      assert.equal(entry.example, info.sample);
      assert.equal(entry.htmlCode, info.htmlCode);
      assert.deepEqual(entry.shortcodes || [], info.shortcuts);
      assert.deepEqual(entry.searchTerms || [], info.terms);
      assert.deepEqual(entry.flagFeatures, info.design?.split(' '));
      assert.equal(entry.composition, info.technical);
      assert.equal(entry.anchors.meaning, '#meaning');
      assert.equal(entry.anchors.appearance, info.appearance ? '#appearance' : undefined);
      assert.equal(entry.anchors.designs, '#compare');
      assert.equal(entry.anchors.downloads, '#downloads');
      assert.equal(entry.anchors.copy, '#copy-symbol');
      if (info.specific?.id === 'flag-display') {
        assert.equal(entry.anchors.flagDisplay, '#flag-display');
        assert.deepEqual(entry.flagDisplay, { q: info.specific.q, a: info.specific.a });
      } else {
        assert.equal(entry.anchors.flagDisplay, undefined);
        assert.equal(entry.flagDisplay, undefined);
      }
      assert.equal(entry.anchors.faq, info.question ? '#context' : undefined);
      assert.equal(entry.anchors.composition, info.technical ? '#composition' : undefined);
      assert.equal(entry.anchors.shortcodes, info.shortcuts.length ? '#shortcode' : undefined);
      assert.ok(html.includes('<span class="emoji-cat-meaning">' + escHtml(info.lead) + '</span>'));
      if (info.question) {
        assert.ok(html.includes('class="emoji-cat-question" href="' + localized(lang, row.url) +
          '#context">' + escHtml(info.question.q) + '</a>'), lang + row.url);
      }
      assert.deepEqual(entry.faq, info.question);
      assert.equal(entry.unicode, info.unicode);
      assert.equal(entry.topic, row.topic.id);
      assert.equal(entry.unicodeSource, row.ref.url);
      assert.equal(entry.emojiVersion, row.ref.since);
      assert.equal(entry.emojiYear, row.ref.year);
      assert.ok(entry.versionDetails.source.endsWith('#' + row.ref.year));
      if (row.ref.styles) assert.equal(entry.presentation.text, row.ref.styles.text);
      else assert.ok(!entry.presentation);
      assert.deepEqual(entry.clockTimes, row.ref.times);
      assert.deepEqual(entry.skinToneSequences, row.ref.tones);
      if (row.ref.area) assert.equal(entry.area.url, BASE_ORIGIN + localized(lang, row.ref.area.url));
      if (info.other) {
        assert.equal(entry.comparison.answer, info.specific.a);
        assert.equal(entry.comparison.guide, BASE_ORIGIN + localized(lang, index.pairLinks.get(row)));
      }
      assert.equal(Object.keys(entry.artwork).length, row.images.length);
      for (const file of row.images) {
        const key = file.label.toLowerCase(), art = entry.artwork[key];
        assert.equal(entry[key + 'Url'], BASE_ORIGIN + file.href);
        assert.equal(art.anchor, '#' + key);
        assert.equal(art.description, info.appearance?.[key]);
        assert.deepEqual(art.sampledColors, readColors(file));
        assert.equal(art.mime, file.mime);
        assert.ok(art.bytes > 0);
        if (file.ext === 'png') assert.ok(art.width > 0 && art.height > 0);
        else assert.ok(!art.width && !art.height);
      }
      assert.equal(Object.keys(entry).filter(key => key.endsWith('Url')).length, row.images.length);
    }
    const category = graph.find(node => node['@type'] === 'CollectionPage');
    assert.equal(category.inLanguage, Intl.getCanonicalLocales(lang)[0]);
    assert.ok(category.image.includes('/assets/emoji/'), category.image);
    const list = category.mainEntity;
    assert.equal(list.numberOfItems, catalog.categories.get(slug).length);
    assert.equal(list.itemListElement.length, list.numberOfItems);
    const paths = [...html.matchAll(/class="emoji-cat-card" href="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(paths.map(url => BASE_ORIGIN + url), list.itemListElement.map(item => item.url));
    assert.equal(new Set(paths).size, list.numberOfItems);
    for (const section of sections) {
      assert.ok(html.includes('href="#' + section.id + '"') && html.includes('<h2 id="' + section.id + '">'));
      for (const row of section.items) {
        assert.equal(row.topic.url, url + '#' + section.id);
        assert.ok(paths.includes(localized(lang, row.url)), row.url);
      }
    }
  }
  assert.equal(entries.size, catalog.rows.length);
  const sampleCards = new Set(['🤍', '❤️‍🩹', '🇧🇷', '🇬🇧', '🇷🇴', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🤝', '👍', '🫪', '🧑‍🦯‍➡️', '🍋‍🟩', '🍋', '🕣', '🈵', '🦘', '📟', '🏏', '🦱', '#️⃣', 'Ⓜ️', '💐', '👀']);
  for (const row of catalog.rows) {
    if (contextual.has(row.char) || row.images.some(file => artNotes.has(file.href))) sampleCards.add(row.char);
  }
  for (const char of sampleCards) {
    const row = catalog.byChar.get(char);
    const html = emojiPage(row, lang, catalog, index);
    const graph = checkPage(html, lang, row.url);
    const info = describe(row, lang);
    const page = graph.find(node => node['@type'] === 'WebPage');
    const entry = entries.get(char);
    assert.ok(html.includes('href="' + localized(lang, colorPath) + '"'));
    assert.deepEqual([...html.matchAll(/class="emoji-swatch"[^>]*>(#[0-9A-F]{6})<\/button>/g)].map(m => m[1]),
      row.images.flatMap(readColors), row.url);
    for (const anchor of Object.values(entry.anchors)) {
      assert.equal(html.split(' id="' + anchor.slice(1) + '"').length, 2, char + ' ' + anchor);
    }
    if (info.technical) assert.ok(html.includes('href="' + unicodeStandard + '"'));
    if (info.shortcuts.length) {
      assert.ok(html.includes('href="' + summary.shortcodeSource + '"'));
      assert.ok(page.citation.includes(summary.shortcodeSource));
    }
    assert.ok(html.includes('<code>' + escHtml(info.htmlCode) + '</code>'));
    assert.ok(html.includes('<code>' + escHtml(row.item.figma) + '</code>'));
    assert.equal(page.description, info.description);
    assert.equal(page.mainEntity.description, info.lead);
    assert.equal(page.mainEntity.termCode, info.unicode);
    assert.equal(page.mainEntity.sameAs, row.ref.url);
    assert.ok(page.citation.includes(unicodeData) && html.includes('href="' + row.ref.url + '"'));
    assert.ok(html.includes('href="' + feedUrl(lang, row.cat.slug) + '"'));
    assert.deepEqual([...html.matchAll(/<button [^>]*data-char="([^"]+)"/g)].map(m => m[1]), [char, ...(row.ref.tones || [])]);
    for (const code of LANGS.filter(l => l !== lang)) {
      const language = Intl.getCanonicalLocales(code)[0];
      assert.ok(html.includes('<a lang="' + language + '" hreflang="' + language + '" href="' + BASE_ORIGIN + localized(code, row.url) + '"'));
    }
    for (const part of row.parts || []) assert.ok(html.includes('href="' + localized(lang, part.url) + '"'));
    if (row.ref.area) assert.ok(html.includes('href="' + localized(lang, row.ref.area.url) + '"'));
    if (info.question) {
      const answer = graph.find(node => node['@type'] === 'FAQPage').mainEntity[0];
      assert.equal(answer.name, info.question.q);
      assert.equal(answer.acceptedAnswer.text, info.question.a);
      if (info.question.source) {
        assert.equal(answer.acceptedAnswer.citation, info.question.source.url);
        assert.ok(html.includes('href="' + info.question.source.url + '"'), 'Missing visible source for ' + char);
      }
      assert.deepEqual([...html.matchAll(/data-combination="([^"]+)"/g)].map(m => m[1]), info.question.combinations || []);
    }
    assert.equal(page.relatedLink, BASE_ORIGIN + localized(lang, row.topic.url));
    assert.ok(html.includes('href="' + entry.versionDetails.url.slice(BASE_ORIGIN.length) + '"'));
    if (entry.presentation) {
      assert.ok(html.includes('href="' + entry.presentation.url.slice(BASE_ORIGIN.length) + '"'));
      for (const style of ['emoji', 'text']) assert.ok(html.includes('<code>' + row.ref.styles[style] + '</code>'));
    }
    for (const { source } of row.images) {
      if (source) assert.ok(html.includes('href="' + source.license + '"'), source.license);
    }
    assert.ok(html.includes('href="' + localized(lang, row.topic.url) + '"'), row.topic.url);
    assert.ok(html.includes('class="emoji-quote">' + escHtml(info.sample).replaceAll('"', '&quot;') + '</span><button'), row.url);
    assert.ok(html.includes('class="logo-desc expanded" id="meaning"'), row.url);
    const faq = html.match(/<section class="faq-section"[\s\S]*?<\/section>/)[0];
    if (info.other) {
      const target = localized(lang, catalog.byChar.get(info.other).url);
      assert.ok(faq.includes('href="' + target + '"'), target);
      assert.ok(html.includes('href="' + localized(lang, index.pairLinks.get(row)) + '"'), char);
    } else if (row.ref.region) {
      assert.ok(html.includes('href="' + localized(lang, hub + 'similar-flags/') + '"'), char);
    }
    if (char === '🇧🇷') assert.ok(info.specific.q.includes('BR') && info.specific.a.includes('PNG'));
    if (char === '🇬🇧') assert.ok(faq.includes('href="' + localized(lang, '/emoji/flags/flag-england/') + '"'));
    if (row.images.length === 1) assert.doesNotMatch(html, />Сравнить оформление<|>Compare designs<|>Comparar diseños<|>Comparar versões</);
    const shortcode = info.aliases.find(name => /^:[^:]+:$/.test(name));
    if (shortcode) assert.ok(html.includes('<code>' + shortcode + '</code>'), lang + ' ' + row.url);
    const locale = LOCALIZED_EMOJI_LOCALES[lang];
    if (locale) {
      assert.ok(html.includes('content="' + locale.ogLocale + '"'));
      assert.ok(html.includes(locale.faqTitle));
    }
    assert.equal(html.includes('id="btn-zip"'), row.images.length > 1);
    assert.ok(html.includes('class="emoji-compare"') && html.includes(`href="${localized(lang, hub)}"`));
    const images = graph.filter(node => node['@type'] === 'ImageObject');
    assert.deepEqual(images.map(img => img.contentUrl), row.images.map(img => BASE_ORIGIN + img.href));
    for (const [i, file] of row.images.entries()) {
      assert.ok(html.includes(`href="${file.href}"`));
      const pic = images[i], art = artwork(file);
      if (info.appearance) {
        const caption = info.appearance[file.label.toLowerCase()];
        assert.equal(pic.caption, caption);
        assert.ok(pic.description.endsWith(caption));
        const alt = escAttr(pic.description);
        assert.ok(html.includes('src="' + file.href + '" alt="' + alt + '"'), alt);
        if (i === 0) {
          assert.ok(html.includes('property="og:image:alt" content="' + alt + '"'));
          assert.ok(html.includes('name="twitter:image:alt" content="' + alt + '"'));
        }
        assert.ok(html.includes('<dd>' + escHtml(caption).replaceAll('"', '&quot;') + '</dd>'));
      }
      assert.equal(pic.creditText, file.source?.credit || file.label);
      if (file.label === 'Microsoft') {
        assert.equal(file.source.license, '/assets/emoji/fluent-license.txt');
        assert.equal(file.source.licenseName, 'MIT');
      }
      if (file.source) {
        assert.equal(pic.license, file.source.licenseURL);
        assert.equal(pic.isBasedOn, file.source.url);
      }
      assert.equal(pic.encodingFormat, file.mime);
      assert.equal(pic.contentSize, art.size + ' bytes');
      assert.equal(pic['@id'], entry.url + '#' + file.label.toLowerCase());
      assert.equal(pic.representativeOfPage, i === 0);
      if (file.ext === 'png') {
        assert.ok(art.width > 0 && art.height > 0);
        assert.equal(pic.width.value, art.width);
        assert.equal(pic.height.value, art.height);
        assert.ok(html.includes(art.width + '×' + art.height));
      } else {
        assert.ok(!pic.width && !pic.height);
      }
      if (i === 0) {
        for (const field of ['width', 'height']) {
          assert.ok(html.includes('property="og:image:' + field + '" content="' + art[field] + '"'));
        }
      }
    }
    if (char === '🤍') {
      assert.ok(html.includes(`href="${localized(lang, hub)}hearts/"`));
      assert.ok(html.includes('href="' + localized(lang, sequencePath) + '#' + anchor('🤍🫶') + '"'));
      assert.ok(html.includes(`href="${localized(lang, catalog.byChar.get('❤️').url)}"`));
    }
  }
  const collectionTitles = new Set();
  for (const slug of [null, ...sets.map(set => set.slug)]) {
    const group = slug && index.groups.get(slug);
    const [url, source] = collectionPage(group, index, lang, dict[lang], localizedHreflang);
    const html = ['es', 'pt-br'].includes(lang) ? localizedMirror(source, dict[lang], url, lang) : source;
    const graph = checkPage(html, lang, url);
    const searchTitle = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(searchTitle && !collectionTitles.has(searchTitle), searchTitle);
    if (group?.set.searchTitle) assert.equal(searchTitle, escHtml(group.set.searchTitle[lang]));
    collectionTitles.add(searchTitle);
    const list = graph.find(node => node['@type'] === 'CollectionPage').mainEntity;
    assert.equal(list.numberOfItems, group ? group.items.length : sets.length);
    const parts = graph.find(node => node['@type'] === 'CollectionPage').hasPart || [];
    for (const part of parts) {
      assert.equal(part.url.split('#')[0], BASE_ORIGIN + localized(lang, url));
      assert.ok(html.includes('id="' + part.url.split('#')[1] + '"'));
    }
    if (!slug) {
      assert.ok(html.includes('id="combinations"'));
      for (const set of sets.filter(set => set.combinations)) {
        assert.ok(html.includes('href="' + localized(lang, hub + set.slug + '/#combinations') + '"'));
      }
    }
    if (group?.set.combinations) {
      for (const idea of group.set.combinations) {
        assert.ok(html.includes(escHtml(idea[lang]) + ' <span>' + idea.emoji + '</span>'));
      }
      assert.equal(html.split('data-combo="emoji"').length - 1, group.set.combinations.length);
      assert.equal(html.split('data-combo="message"').length - 1, group.set.combinations.length);
    }
    if (group?.set.faq) {
      const q = group.set.faq[lang], node = parts.find(part => part['@type'] === 'Question');
      assert.equal(node.name, q.q);
      assert.equal(node.acceptedAnswer.text, q.a);
      assert.ok(html.includes(escHtml(q.q) + '</summary>'));
    }
    if (group && !group.set.chars) {
      for (const cat of new Set(group.items.map(row => row.cat.slug))) {
        assert.ok(html.includes('class="emoji-family" id="' + cat + '"'));
        assert.ok(html.includes('href="#' + cat + '"'));
      }
    }
    if (slug === 'hearts') {
      assert.ok(html.includes('class="emoji-tile-example"'));
      assert.ok(html.includes('href="' + localized(lang, hub + 'love/') + '"'));
    }
    if (group?.sections) {
      const pairs = group.sections.flatMap(section => section.pairs);
      assert.equal((html.match(/class="emoji-pair"/g) || []).length, pairs.length);
      assert.equal(pairs.length * 2, group.items.length);
      const pairNodes = parts.filter(part => part['@type'] === 'WebPageElement');
      assert.equal(pairNodes.length, pairs.length);
      for (const [i, { a, b, anchor }] of pairs.entries()) {
        assert.ok(html.includes('id="' + anchor + '"'));
        assert.equal(index.pairLinks.get(a), index.pairLinks.get(b));
        assert.equal(pairNodes[i].url, BASE_ORIGIN + localized(lang, index.pairLinks.get(a)));
        assert.ok(html.includes('href="#' + anchor + '">' + escHtml(pairNodes[i].name) + '</a>'));
        if (slug === 'similar-flags') {
          for (const { ref } of [a, b]) {
            assert.ok(html.includes('href="#' + anchor + '">' + escHtml(ref.regionNames[lang]) + ' <small>' + ref.region + '</small></a>'));
          }
        }
        assert.equal(pairNodes[i].description, describe(b, lang).specific.a);
      }
    }
    if (group?.set.version) {
      assert.ok(html.includes('href="' + unicodeData + '"'));
      const other = slug === 'emoji-17' ? 'emoji-16' : 'emoji-17';
      assert.ok(html.includes('href="' + localized(lang, hub + other + '/') + '"'));
    }
    assert.equal((html.match(/ data-char=/g) || []).length, group?.items.length || 0);
    const targets = new Set([...html.matchAll(/ href="([^"]+)"/g)].map(m => m[1]));
    for (const row of group?.items || []) {
      assert.ok(targets.has(group.variant(row).href));
      assert.ok(targets.has(localized(lang, row.url) + '#' + group.variant(row).label.toLowerCase()));
      if (row.ref.times) assert.ok(html.includes('>' + row.ref.times.join(' · ') + '</strong>'));
    }
  }
  for (const [article, slugs] of articles) {
    const widget = blogCollections(article, lang);
    if (lang !== 'ru') {
      const body = transformToEn(widget, 'blog/' + article + '/index.html', dict[lang]);
      assert.equal(body, widget, 'Preserve localized blog widget links: ' + article + ' ' + lang);
    }
    for (const slug of slugs) {
      assert.ok(index.groups.has(slug));
      assert.ok(guide(lang, slug, null, true).includes(localized(lang, `/blog/${article}/`)));
      assert.ok(blogCollections(article, lang).includes(localized(lang, `${hub}${slug}/`)));
    }
  }
  assert.ok(guide(lang, 'apple', 'flags').includes(localized(lang, '/blog/emodzi-flagi-kak-ustroeny/')));
}

const logos = localizedLogoItems(path.join(__dirname, '..'));
assert.ok(contextCombos.size >= 25 * LANGS.length);
console.log('✓ ' + questionTexts.size + ' localized context answers, ' + contextCombos.size + ' combination searches');
// Exercise the EN → ES/PT-BR schema rewrite with a real multi-file logo.
const [logoUrl, entry] = [...logos].find(([, { item }]) => item.variants?.length && item.name_en);
const images = logoImages(entry.item, searchImageRel(entry.item));
const graph = [
  { '@type': 'WebPage', isPartOf: {} }, { '@type': 'Brand' },
  ...logoSchema(images, entry.item.name_en, 'en', BASE_ORIGIN + '/en' + logoUrl),
];
const fixture = '<script type="application/ld+json">' + JSON.stringify({ '@graph': graph }) +
  '</script>' + logoFileLinks(images, 'en');
for (const code of ['es', 'pt-br']) {
  const locale = { code, htmlLang: Intl.getCanonicalLocales(code)[0], about: {}, download: dict[code].downloadPng };
  const mirror = localizeLogoPage(fixture, entry, logoUrl, locale, dict[code], new Map());
  const [page, brand, ...pictures] = JSON.parse(mirror.match(/<script[^>]*>(.*?)<\/script>/s)[1])['@graph'];
  assert.equal(page.url, BASE_ORIGIN + localized(code, encodeURI(logoUrl)));
  assert.equal(brand.logo['@id'], pictures[0]['@id']);
  assert.equal(pictures.length, images.length);
  assert.deepEqual(page.image.map(img => img['@id']), pictures.map(img => img['@id']));
  assert.ok(pictures.every(img => img['@id'].startsWith(page.url + '#')));
}

let count = 0;
for (const [url, { item }] of logos) {
  const files = logoImages(item, searchImageRel(item));
  checkImages(files);
  const nodes = logoSchema(files, item.name, 'ru', BASE_ORIGIN + url);
  const links = logoFileLinks(files, 'ru');
  assert.equal(nodes.length, files.length);
  for (const [i, file] of files.entries()) {
    assert.equal(nodes[i].contentUrl, BASE_ORIGIN + file.href);
    assert.equal(nodes[i].encodingFormat, file.mime);
    assert.ok(links.includes(`href="${file.href}"`));
  }
  count += files.length;
}
console.log(`✓ ${catalog.rows.length} emoji, ${descriptions.size} descriptions, ${[...catalog.sections.values()].flat().length} sections, ${sets.length} collections, ${LANGS.length} locales, ${logos.size} logos (${count} images)`);
console.log('✓ ' + index.sequences.bySequence.size + ' interpreted combinations, ' + summary.versions.releases.length + ' releases, ' + summary.presentation.count + ' text and emoji pairs');
console.log(`✓ ${summary.categories.length * LANGS.length} localized feeds, ${tones.size} skin tone sequences, ${regions.size} flag codes, ${areas.size} areas`);
console.log(`✓ ${labelQueries} localized names and aliases in both search indexes\n✓ ${queries} exact queries, ${shortcodes.size} shortcodes, ${contextual.size} editorial Q&As, ${index.pairLinks.size / 2} comparisons, ${sets.flatMap(s => s.combinations || []).length} combinations`);
console.log(`✓ ${emojiArtworkCount} emoji files, ${artNotes.size} design captions, ${imageUrls.size - emojiArtworkCount} unique logo files, ${imageUrls.size} local paths checked`);
