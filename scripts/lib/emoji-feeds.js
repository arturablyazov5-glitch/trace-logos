'use strict';
// Public JSON shares the page routes, text and vendor files with the HTML catalog.
const { LANGS, BASE_ORIGIN: site } = require('./en-transform');
const fs = require('node:fs');
const { CATEGORIES, displayName, englishName, unicodeData, unicodeStandard, regionSource } = require('./emoji-catalog');
const { localized, hub, sets, words } = require('./emoji-collections');
const { glossary, sequencePath } = require('./emoji-sequences');
const { data: release, referenceLabels, textID, versionID, versions, textStyles, timeline, colorPath, colorFeed } = require('./emoji-references');
const { describe, pageName, contextQuestion } = require('./emoji-insights');
const { artwork } = require('./emoji-art');
const { readColors } = require('./emoji-palette');
const copy = require('../../emoji/category-copy.json');
const { codes, source: shortcodeSource } = require('../../emoji/shortcodes.json');
const annotationSource = 'https://github.com/unicode-org/cldr/tree/release-48/common/annotations';

const absolute = (lang, path) => site + localized(lang, path);
const feedUrl = (lang, slug) => absolute(lang, '/emoji/' + slug + '.json');
const links = path => Object.fromEntries(LANGS.map(lang => [lang, absolute(lang, path)]));

// emoji.json is also used by legacy clients. Its categorySlug is a source
// filename (people-body), not the slug of the HTML category (people).
const legacySlugs = new Map(Object.entries(CATEGORIES).map(([source, cat]) => [cat.slug, source]));
function flatEntry(row) {
  const { item, char, cat, url, images: [main, ...extra] } = row;
  return {
    name: item.name, name_en: englishName(item), emoji: char, tags: item.tags,
    url: site + url, categorySlug: legacySlugs.get(cat.slug), categoryName: cat.name,
    ecosystem: null, primaryLabel: main.label,
    variants: extra.length ? extra.map(f => ({
      label: f.label, [f.ext + 'Url']: site + f.href, wide: false,
    })) : undefined,
    svgUrl: main.ext === 'svg' ? site + main.href : null,
    pngUrl: main.ext === 'png' ? site + main.href : null,
  };
}

// The header and home page load the existing ES/PT dictionaries on demand.
// Only send their editorial overrides in the shared index. Keep original
// spellings searchable and never invent a skin tone sequence from a glyph.
function browserEntry(row) {
  const { item, char, ref } = row;
  const entry = {
    name: pageName(row, 'ru'), name_en: pageName(row, 'en'),
    url: row.url, pngUrl: row.images[0].href,
    region: ref.region, tones: ref.tones?.join(' '),
  };
  const tags = [item.tags, ...(codes[char] || [])];
  for (const lang of LANGS) {
    const original = displayName(item, lang);
    const name = pageName(row, lang, original);
    const question = contextQuestion(char, lang);
    if (question?.combinations) {
      entry.context ??= {};
      entry.context[lang] = { question: question.q, combos: question.combinations.join(' ') };
    }
    if (original === name) continue;
    if (lang === 'es' || lang === 'pt-br') entry[lang] = name;
    else if (!item.tags.toLowerCase().includes(original.toLowerCase())) tags.push(original);
  }
  entry.tags = tags.join(' ');
  return entry;
}

// Search phrases come from the localized page. Keep them out of the
// multilingual API and only ship the current language to a browser.
const queries = require('../../emoji/collection-search.json');
const colorGroups = require('../../emoji/color-groups.json');
function searchTopics(lang, forGrid = false) {
  const topics = [...sets, { slug: 'combinations' }];
  const labels = referenceLabels(lang);
  const links = [[versions, 'versions', labels.timeline, '📆'], [textStyles, 'text-symbols', labels.symbols, '♥️'],
    [colorPath, 'colors', labels.colors, '🎨']];
  const colors = colorGroups.map(([id,, ...labels]) => {
    const name = labels[LANGS.indexOf(lang)];
    const members = labels.at(-1);
    const preview = members.split(' ').slice(0, 6);
    const terms = [name.replace(/^Emojis? | (?:эмодзи|emoji)$/i, '')];
    if (lang === 'en' && id === 'gray') terms.push('grey');
    return { name, terms, qualified: true, url: colorPath + '#' + id, char: preview[0], preview,
      ...(forGrid && { members }) };
  });
  return topics.map(({ slug, title, chars, version, vendor }) => {
    const terms = queries[slug]?.[lang]?.split(',');
    if (!terms?.length || terms.some(term => !term.trim())) throw new Error('Empty topic ' + slug + ' ' + lang);
    // The global menu shows a short preview. The catalog searches the entire
    // set, or all available files when a platform or format was requested.
    const filter = !forGrid ? null
      : ['svg', 'png'].includes(slug) ? { format: slug }
      : ['apple', 'android', 'microsoft', 'iphone', 'noto'].includes(slug) ? { vendor }
      : { members: chars };
    return {
      ...filter,
      name: title ? title[lang] : words(lang).combos,
      url: title ? hub + slug + '/' : sequencePath,
      char: chars?.split(' ')[0] || (title ? '😀' : '🧩'),
      preview: chars?.split(' ').slice(0, 6),
      // Generic searches for "Apple", "SVG" or "17" must keep their usual meaning.
      qualified: !!(version || ['apple', 'android', 'microsoft', 'png', 'svg', 'iphone', 'office', 'noto'].includes(slug)) || undefined,
      terms,
    };
  }).concat(links.map(([url, slug, name, char]) => ({ url, name, char, terms: queries[slug][lang].split(',') })), colors, {
    url: hub + 'noto/#flags', char: '🇧🇷',
    name: ['Флаги стран и территорий в SVG', 'Country and territory flags in SVG',
      'Banderas de países y territorios en SVG', 'Bandeiras de países e territórios em SVG'][LANGS.indexOf(lang)],
    ...(forGrid && { vendor: 'Noto', regions: true }),
    terms: queries['flag-svg'][lang].split(','),
  });
}
function searchFeed(catalog, lang) {
  const emoji = catalog.rows.map(row => {
    const entry = browserEntry(row);
    const info = describe(row, lang);
    if (info.design) entry.design = info.design;
    if (info.labels.length) entry.aliases = info.labels;
    const known = new Set([entry.name, entry.name_en, entry.tags, info.name, ...info.labels].join(' ').toLowerCase().split(/[^\p{L}\p{N}]+/u));
    const extra = new Set(info.terms.join(' ').toLowerCase().split(/[^\p{L}\p{N}]+/u));
    entry.terms = [...extra].filter(word => word.length >= 3 && !known.has(word)).join(' ') || undefined;
    if (entry.context) entry.context = entry.context[lang] ? { [lang]: entry.context[lang] } : undefined;
    return entry;
  });
  return { emoji, topics: searchTopics(lang) };
}

function categoryFeed(index, slug, lang) {
  const { catalog } = index;
  const items = catalog.categories.get(slug).map(row => {
    const { char, url, item, ref, images, topic } = row;
    const info = describe(row, lang);
    const entry = {
      emoji: char, name: info.name, url: absolute(lang, url),
      meaning: info.lead, example: info.sample, aliases: info.aliases,
      flagFeatures: info.design?.split(' '),
      searchTerms: info.terms.length ? info.terms : undefined,
      htmlCode: info.htmlCode,
      shortcodes: info.shortcuts.length ? info.shortcuts : undefined,
      anchors: {
        meaning: '#meaning', example: '#example', unicode: '#unicode', htmlCode: '#html', figma: '#figma',
        copy: '#copy-symbol', downloads: '#downloads', designs: '#compare', colors: '#colors',
        ...(ref.styles && { textStyles: '#text-style' }),
        ...(info.shortcuts.length && { shortcodes: '#shortcode' }),
        ...(info.technical && { composition: '#composition' }),
        ...(info.appearance && { appearance: '#appearance' }),
        ...(info.question && { faq: '#context' }),
        ...(info.other && { comparison: '#difference' }),
        ...(info.specific?.id === 'flag-display' && { flagDisplay: '#flag-display' }),
        ...(ref.tones && { skinToneSequences: '#skin-tones' }),
      },
      composition: info.technical,
      faq: info.question,
      topic: topic.id, unicode: info.unicode, emojiVersion: ref.since,
      unicodeName: ref.name, unicodeSource: ref.url, emojiYear: ref.year,
      versionDetails: { url: absolute(lang, versions + '#' + versionID(ref.since)), source: release.byYear + '#' + ref.year },
      presentation: ref.styles && { ...ref.styles, url: absolute(lang, textStyles + '#' + textID(row)), source: release.styles },
      components: row.parts?.map(part => ({ emoji: part.char, url: absolute(lang, part.url) })),
      regionCode: ref.region, regionName: ref.regionNames?.[lang],
      clockTimes: ref.times,
      area: ref.area && { name: ref.area.names[lang], url: absolute(lang, ref.area.url) },
      skinToneSequences: ref.tones, figma: item.figma,
    };
    // Keep the original URL fields for existing clients. Report only
    // intrinsic pixels, so a scalable SVG never acquires an arbitrary size.
    entry.artwork = {};
    for (const file of images) {
      const vendor = file.label.toLowerCase();
      const { size, width, height } = artwork(file);
      entry[vendor + 'Url'] = site + file.href;
      entry.artwork[vendor] = { mime: file.mime, bytes: size, ...(width && { width, height }), anchor: '#' + vendor,
        sampledColors: readColors(file),
        ...(file.source && { source: file.source.url, license: site + file.source.license }),
        ...(info.appearance && { description: info.appearance[vendor] }) };
    }
    if (info.other) {
      entry.comparison = { emoji: info.other, url: absolute(lang, catalog.byChar.get(info.other).url),
        guide: absolute(lang, index.pairLinks.get(row)),
        question: info.specific.q, answer: info.specific.a };
    } else if (info.specific?.id === 'flag-display') {
      entry.flagDisplay = { q: info.specific.q, a: info.specific.a };
    }
    const combos = index.sequences.bySymbol.get(row);
    if (combos) {
      entry.anchors.combinations = '#sequences';
      entry.combinations = combos.map(c => ({
        emoji: c.emoji, url: absolute(lang, sequencePath + '#' + c.id),
      }));
    }
    const groups = index.memberships.get(row).filter(set => set.chars);
    if (groups.length) entry.collections = groups.map(set => set.slug);
    return entry;
  });
  const { cat } = catalog.categories.get(slug)[0];
  return {
    category: lang === 'ru' ? cat.name : copy[slug][lang].heading, slug, language: lang,
    url: absolute(lang, '/emoji/' + slug + '/'), total: items.length,
    faq: copy[slug][lang].faq, unicodeData, unicodeStandard, shortcodeSource, annotationSource,
    ...(slug === 'flags' && { regionSource, flagGuide: [copy.flags[lang].byDesign, copy.flags[lang].bySymbol] }),
    topics: catalog.sections.get(slug).map(t => ({
      id: t.id, name: t.title[lang], url: absolute(lang, t.url), count: t.items.length,
    })), items,
  };
}

// Single-locale lookup for the decoder. Keep previews, platform files and
// the rest of the catalog metadata in the per-category feeds.
function glossaryFeed(index, lang) {
  const { catalog, sequences } = index;
  return {
    language: lang, url: absolute(lang, sequencePath), unicodeData,
    items: catalog.rows.map(row => {
      const { name, lead } = describe(row, lang);
      return { emoji: row.char, name, meaning: lead, url: absolute(lang, row.url),
        textStyle: row.ref.styles?.text, skinToneSequences: row.ref.tones };
    }),
    combinations: [...sequences.bySequence.values()].map(({ emoji, text, id, parts, phrase }) => ({
      emoji, meaning: text[lang], url: absolute(lang, sequencePath + '#' + id),
      symbols: parts.map(p => p.char), example: phrase && phrase[lang] + ' ' + emoji,
    })),
  };
}

function paletteFeed(catalog, lang) {
  return {
    language: lang, url: absolute(lang, colorPath), method: absolute(lang, colorPath + '#method'),
    items: catalog.rows.map(row => ({
      emoji: row.char, name: pageName(row, lang), category: row.cat.slug, url: localized(lang, row.url),
      images: row.images.map(file => ({ vendor: file.label, src: file.href, colors: readColors(file) })),
    })),
  };
}

function feedIndex(index) {
  const { catalog, groups } = index;
  const counts = {};
  for (const row of catalog.rows) {
    for (const { label } of row.images) {
      const key = label.toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  return {
    total: catalog.rows.length, vendors: Object.keys(counts), microsoftCount: counts.microsoft,
    vendorCounts: counts, languages: LANGS, pages: links('/emoji/'), unicodeData,
    emojiVersion: release.version, unicodeLicense: site + release.license,
    versions: { pages: links(versions), source: release.byYear,
      releases: timeline(catalog, 'en').map(({ id, version, year, rows }) =>
        ({ version, year, count: rows.length, anchor: '#' + id })) },
    presentation: { pages: links(textStyles), source: release.styles,
      count: catalog.rows.filter(row => row.ref.styles).length },
    shortcodeSource, unicodeStandard, annotationSource,
    note: 'Choose a category feed by language. Each item links to its canonical page. Meanings and examples are editorial. Unicode sources document names, versions and sequences. Only the listed artwork files are available.',
    combinations: links(hub + '#combinations'),
    glossary: { feeds: links(glossary), pages: links(sequencePath), combinations: index.sequences.bySequence.size },
    colors: { pages: links(colorPath), feeds: links(colorFeed), method: links(colorPath + '#method'),
      note: 'Up to five sRGB samples per design. PNG pixels and SVG renders can vary by version. Use the linked design as the reference.' },
    categories: [...catalog.categories].map(([slug, rows]) => ({
      name: rows[0].cat.name, slug, count: rows.length, url: feedUrl('ru', slug),
      feeds: links('/emoji/' + slug + '.json'), pages: links('/emoji/' + slug + '/'),
    })),
    collections: sets.map(set => ({
      slug: set.slug, title: set.title, description: set.lead, count: groups.get(set.slug).items.length,
      ...(set.chars && { emoji: set.chars.split(' ') }),
      ...(set.combinations && { combinations: set.combinations, combinationAnchor: '#combinations' }),
      ...(set.faq && { faq: set.faq, faqAnchor: '#context' }),
      ...(set.compare && { comparisons: groups.get(set.slug).sections.flatMap(section =>
        section.pairs.map(({ a, b, anchor }) => ({ pair: [a.char, b.char], anchor: '#' + anchor }))) }),
      vendor: set.vendor, vendors: groups.get(set.slug).vendors, pages: links(hub + set.slug + '/'),
    })),
  };
}

// 'updated' belongs to the feed, never to the pages or the sitemap. Leave a
// byte-identical feed alone even when the site is rebuilt on a different day.
function writeFeed(file, payload, dependenciesChanged = false) {
  if (!dependenciesChanged && fs.existsSync(file)) {
    const { updated, ...previous } = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (updated && JSON.stringify(previous) === JSON.stringify(payload)) return;
  }
  const updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(file, JSON.stringify({ ...payload, updated }) + '\n', 'utf8');
}

module.exports = { searchTopics, searchFeed, feedUrl, flatEntry, browserEntry, categoryFeed, glossaryFeed, paletteFeed, feedIndex, writeFeed, annotationSource, shortcodeSource };
