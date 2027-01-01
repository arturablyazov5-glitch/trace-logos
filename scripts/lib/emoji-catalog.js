'use strict';
const path = require('node:path');
const { emojiImages } = require('./catalog-images');
const { LANGS } = require('./en-transform');
const manifest = require('../../emoji/manifest.json');
const topics = require('../../emoji/topics.json');
const names = { es: require('../../emoji/names-es.json'), 'pt-br': require('../../emoji/names-pt-br.json') };

const CATEGORIES = {
  'smileys-emotion': { slug: 'smileys',    name: 'Смайлы и эмоции',       nameEn: 'Smileys & Emotion',  icon: '😀' },
  'people-body':     { slug: 'people',     name: 'Люди и жесты',          nameEn: 'People & Body',      icon: '🧑' },
  'animals-nature':  { slug: 'animals',    name: 'Животные и природа',    nameEn: 'Animals & Nature',   icon: '🐶' },
  'food-drink':      { slug: 'food',       name: 'Еда и напитки',         nameEn: 'Food & Drink',       icon: '🍔' },
  'travel-places':   { slug: 'travel',     name: 'Путешествия и места',   nameEn: 'Travel & Places',    icon: '✈️' },
  'activities':      { slug: 'activities', name: 'Активности',            nameEn: 'Activities',         icon: '⚽' },
  'objects':         { slug: 'objects',    name: 'Предметы',              nameEn: 'Objects',            icon: '💡' },
  'symbols':         { slug: 'symbols',    name: 'Символы',               nameEn: 'Symbols',            icon: '✅' },
  'flags':           { slug: 'flags',      name: 'Флаги',                 nameEn: 'Flags',              icon: '🏁' },
};

// "apple/grinning-face_1f600.png" → { slug:"grinning-face", codes:["1f600"] }
function parseFile(file) {
  const base = (file || '').split('/').pop().replace(/\.[^.]+$/, '');
  const us = base.lastIndexOf('_');
  if (us === -1) return { slug: base, codes: [] };
  const slug = base.slice(0, us);
  const codes = base.slice(us + 1).split('-').filter(Boolean);
  return { slug, codes };
}

const supplement = require('../../emoji/' + manifest.supplement);
const fluent = require('../../emoji/' + manifest.fluent);
const microsoftCredit = {
  credit: 'Microsoft Fluent Emoji', url: fluent.source, license: fluent.license,
  licenseName: 'MIT', licenseURL: fluent.source.replace('/tree/', '/blob/') + '/LICENSE',
};
const notoCredit = {
  credit: 'Google Noto Emoji', url: supplement.source, license: supplement.license,
  licenseName: 'Apache 2.0', licenseURL: 'https://www.apache.org/licenses/LICENSE-2.0',
};
const flagPngCredit = {
  ...notoCredit, credit: 'Google Noto Emoji 3D', url: supplement.flags.pngSource,
};
const flagCredit = {
  credit: 'Noto Emoji · Region Flags', url: supplement.flags.source, license: supplement.flags.license,
  licenseName: 'LICENSE', licenseURL: supplement.flags.source.replace('/tree/', '/blob/') + '/LICENSE',
};
const release = require('../../emoji/unicode-18.json');
const unicode = { ...require('../../emoji/unicode-17.json'), ...release.overrides };
const unicodeList = release.list;
const unicodeData = release.source;
const styleBases = new Set(release.styleBases.split(' '));
const unicodeStandard = 'https://www.unicode.org/reports/tr51/';
const regionSource = 'https://www.unicode.org/cldr/charts/48/supplemental/territory_containment_un_m_49.html';
const regions = require('../../emoji/regions.json');
const areaByCode = new Map();
for (const { id, names, codes } of regions.areas) {
  const area = { id, names, url: '/emoji/flags/#area-' + id };
  for (const code of codes.split(' ')) {
    if (areaByCode.has(code)) throw new Error('Duplicate flag area: ' + code);
    areaByCode.set(code, area);
  }
}

// The chart drops FE0F on standalone variation sequences, but retains it in
// keycaps and ZWJ sequences. Never remove this selector from the copied text.
function reference(char, codes) {
  const fact = unicode[char];
  if (!fact?.name || !fact.since) throw new Error('Missing Unicode Emoji record for ' + char);
  const anchor = codes.length === 2 && codes[1] === 'fe0f' ? codes[0] : codes.join('_');
  let region;
  if (/^\p{Regional_Indicator}{2}$/u.test(char)) {
    region = [...char].map(c => String.fromCharCode(c.codePointAt(0) - 0x1f1e6 + 65)).join('');
  } else if (codes[0] === '1f3f4' && codes.at(-1) === 'e007f') {
    // Subdivision flags use invisible tag letters, e.g. gbeng → GB-ENG.
    const tag = codes.slice(1, -1).map(hex => String.fromCharCode(parseInt(hex, 16) - 0xe0000)).join('');
    region = (tag.slice(0, 2) + '-' + tag.slice(2)).toUpperCase();
  }
  const regionNames = regions.names[region];
  const area = region && areaByCode.get(region.split('-')[0]);
  if (region && (!regionNames || (!area && !['EU', 'UN'].includes(region)))) {
    throw new Error('Missing flag reference for ' + region);
  }
  // U+1F550–1F55B start at one o'clock. The same order repeats for
  // half hours at U+1F55C–1F567. Every face denotes two times on a 24h clock.
  const clockIndex = char.codePointAt(0) - 0x1f550;
  const times = clockIndex >= 0 && clockIndex < 24
    ? [0, 12].map(offset => String((clockIndex + 1) % 12 + offset).padStart(2, '0') + (clockIndex < 12 ? ':00' : ':30'))
    : undefined;
  // Only standalone bases in the standardized list accept both selectors.
  // A digit within a keycap or a joiner in a family must stay intact.
  const base = styleBases.has(anchor) && String.fromCodePoint(parseInt(anchor, 16));
  const styles = base ? { text: base + '\uFE0E', emoji: base + '\uFE0F' } : undefined;
  const year = release.years[fact.since];
  if (!year) throw new Error('Missing emoji version date ' + fact.since);
  return { ...fact, year, styles, region, regionNames, area, times, url: unicodeList + '#' + anchor };
}

function englishName(item) {
  const char = item.tags.split(' ')[0];
  const name = unicode[char]?.name;
  if (!name) throw new Error('Missing English emoji name for ' + char);
  return item.name_en || name.charAt(0).toUpperCase() + name.slice(1);
}

function displayName(item, lang) {
  if (lang === 'ru') return item.name;
  if (lang === 'en') return englishName(item);
  const name = names[lang]?.[item.file];
  if (!name?.trim()) throw new Error(`Missing ${lang} name for ${item.file}`);
  return name;
}

// Resolve all URLs before rendering. Related pages must be linkable on a clean checkout.
function emojiCatalog() {
  const rows = [], byChar = new Map(), categories = new Map(), byFile = new Map();
  const seen = new Set();
  for (const { file } of manifest.categories) {
    const cat = CATEGORIES[path.basename(file, '.json')];
    const family = [];
    categories.set(cat.slug, family);
    // Keep the Apple-backed source intact. Google-only additions get the
    // same canonical URLs as the rest of the catalog, including in search.
    const extra = supplement.categories[path.basename(file, '.json')] || [];
    for (const raw of [...require('../../emoji/' + file).items, ...extra]) {
      const google = supplement.variants[raw.file];
      const microsoft = fluent.variants[raw.file];
      const noto = supplement.vectors[raw.file];
      const item = google || microsoft || noto ? { ...raw, variants: [
        ...(google ? [{ label: 'Google', file: google }] : []),
        ...(raw.variants || []),
        ...(microsoft ? [{ label: 'Microsoft', file: microsoft }] : []),
        ...(noto ? [{ label: 'Noto', file: noto }] : []),
      ] } : raw;
      const { slug: base, codes } = parseFile(item.file);
      const char = item.tags.split(/\s+/)[0];
      const slug = seen.has(cat.slug + '/' + base) ? base + '-' + codes.join('-') : base;
      const key = cat.slug + '/' + slug;
      if (!slug || seen.has(key) || byChar.has(char) || byFile.has(item.file) ||
          String.fromCodePoint(...codes.map(token => parseInt(token, 16))) !== char) {
        throw new Error('Invalid or duplicate emoji: ' + item.file);
      }
      seen.add(key);
      const row = { item, char, cat, slug, codes, ref: reference(char, codes), key, url: `/emoji/${key}/`, images: emojiImages(item), position: family.length };
      for (const image of row.images) {
        if (image.label === 'Microsoft') image.source = microsoftCredit;
        if (image.label === 'Noto') image.source = row.ref.region ? flagCredit : notoCredit;
        if (image.label === 'Google') {
          if (row.ref.region && (google || supplement.flags.pngUpdates.includes(image.file))) image.source = flagPngCredit;
          else if (google || extra.includes(raw)) image.source = notoCredit;
        }
      }
      rows.push(row);
      family.push(row);
      byChar.set(char, row);
      byFile.set(item.file, row);
    }
  }
  // A component may use text presentation inside a sequence, while its own
  // catalog page uses FE0F. Resolve the link without changing the source string.
  const componentKey = char => char.replaceAll('\ufe0f', '');
  const components = new Map(rows.map(row => [componentKey(row.char), row]));
  if (components.size !== rows.length) throw new Error('Ambiguous emoji component');
  for (const row of rows) {
    if (!row.char.includes('\u200d')) continue;
    row.parts = row.char.split('\u200d').map(char => {
      const part = components.get(componentKey(char));
      if (!part || part === row) throw new Error('Unknown component of ' + row.char);
      return part;
    });
  }
  // Each anchor belongs to one category page. Keep existing detail routes intact.
  const sections = new Map();
  for (const [slug, entries] of Object.entries(topics)) {
    const anchors = new Set();
    if (!categories.has(slug)) throw new Error('Unknown emoji category: ' + slug);
    sections.set(slug, entries.map(({ id, title, chars }) => {
      if (!/^[a-z0-9-]+$/.test(id) || anchors.has(id) || LANGS.some(lang => !title[lang]?.trim())) {
        throw new Error('Invalid emoji section: ' + slug + '#' + id);
      }
      anchors.add(id);
      const topic = { id, title, url: '/emoji/' + slug + '/#' + id };
      const items = chars.split(' ').map(char => {
        const row = byChar.get(char);
        if (!row || row.topic || row.cat.slug !== slug) throw new Error('Invalid emoji in ' + topic.url + ': ' + char);
        row.topic = topic;
        return row;
      });
      return { ...topic, items };
    }));
  }
  for (const row of rows) if (!row.topic) throw new Error('Missing emoji topic: ' + row.char);
  return { rows, byChar, byFile, categories, sections };
}

const emojiCategoryPaths = Object.values(CATEGORIES).map(({ slug }) => `/emoji/${slug}/`);
module.exports = { unicodeList, unicodeData, unicodeStandard, regionSource, emojiCatalog, displayName, CATEGORIES, englishName, emojiCategoryPaths };

