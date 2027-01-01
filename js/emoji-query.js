// Ignore presentation selectors only in lookup keys. The catalog offers
// canonical sequences, while the decoder preserves the pasted characters.
export const symbolKey = text => text.replace(/[\ufe0e\ufe0f]/gu, '');

// Strip only well-defined search phrases at the edges. A mixed message
// or "VK logo 👍🏼" must never be treated as an exact symbol query.
export function emojiIntent(raw) {
  const full = raw.trim();
  if (full.length > 1024) return { subject: full, explicit: false };
  const clean = full.replace(/^[¿¡\s]+|[\s?？]+$/gu, '');
  let subject = clean
    .replace(/^(?:(?:что (?:значит|означа(?:ет|ют))|значени[ея]|смысл|расшифровка)|(?:what (?:does|do|is)|(?:the )?meanings?(?: of)?|how to use)|(?:qu[eé] (?:significa[n]?|quiere decir)|significado(?: de los| del?| d[oa]s?)?|(?:o )?que significam?|qual (?:é )?o significado(?: d[oa]s?)?))\s+/iu, '')
    .replace(/\s+(?:means?|meanings?|значени[ея]|что (?:значит|означает)|significado)$/iu, '');
  // "What does this emoji mean?", "emoji de corazón", "белое сердце эмодзи".
  const marker = /^(?:(?:этот|эти|этого|the|this|an|el|los|este|esse|o|os|do|dos|um)\s+)?(?:эмодзи|эмоджи|смайл(?:ик)?(?:а|ов|ы|и)?|emojis?|emoticon(?:es)?)(?:\s+d[eo])?(?:\s+|$)/iu;
  const suffix = /\s+(?:эмодзи|эмоджи|смайл(?:ик)?|emojis?)$/iu;
  const named = marker.test(subject) || suffix.test(subject);
  const explicit = subject !== clean || named;
  subject = subject.replace(marker, '').replace(suffix, '').trim();
  if (explicit) subject = subject.replace(/^(?:the|el|los|la|o|os)\s+/iu, '');
  return { subject, explicit, named };
}

// Compare accentless and accented input while preserving Cyrillic й and
// selectors in graphemes. This is only for text, never for copying symbols.
export const emojiTerm = value => value.toLowerCase().replace(/ё/g, 'е')
  .normalize('NFD').replace(/([a-z])\p{M}+/gu, '$1').normalize('NFC').replace(/\s+/g, ' ').trim();

export function emojiTopics(topics = []) {
  const terms = new Map();
  for (const topic of topics) {
    for (const name of [topic.name, ...topic.terms]) {
      terms.set(emojiTerm(name), topic);
    }
  }
  return (raw, inCatalog = false) => {
    const { subject, explicit } = emojiIntent(raw);
    const item = terms.get(emojiTerm(subject)) || terms.get(emojiTerm(raw));
    if (item && (!item.qualified || explicit || inCatalog)) return item;
  };
}

// Keep flags, keycaps, two-person skin tones and joined families intact.
// In global search ignore ordinary text queries (including a brand + emoji).
// The dedicated decoder can also extract just the symbols from a message.
let graphemes;
export function emojiSymbols(raw, extract = false) {
  if (!raw || raw.length > 1024 || !globalThis.Intl?.Segmenter) return [];
  const text = decodeCode(extract ? raw.trim() : emojiIntent(raw).subject);
  if (!/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(text)) return [];
  graphemes ??= new Intl.Segmenter('en', { granularity: 'grapheme' });
  const parts = [];
  for (const { segment } of graphemes.segment(text)) {
    if (/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(segment)) parts.push(segment);
    else if (!extract && !/^[\s,·+]+$/u.test(segment)) return [];
  }
  return parts;
}

// Only symbols go into the fragment. Never include pasted prose.
export function sequenceFragment(symbols) {
  const points = Array.from(symbols.join(''), c => c.codePointAt(0).toString(16));
  return '#decode-' + points.join('-');
}

export function updateSequenceLink(link, symbols) {
  if (!link) return;
  const active = symbols.length > 1;
  link.setAttribute('href', link.pathname + (active ? sequenceFragment(symbols) : ''));
  link.classList.toggle('has-sequence', active);
  link.dataset.preview = active ? symbols.slice(0, 3).join('') + (symbols.length > 3 ? '…' : '') : '';
}

export function decodeCode(text) {
  // Clock faces only exist for full and half hours. Do not round a time.
  const time = text.match(/^([01]?\d|2[0-3]):(00|30)(?:\s*([ap])\.?m\.?)?$/i);
  if (time) {
    const hour = Number(time[1]);
    if (time[3] && (hour < 1 || hour > 12)) return text;
    return String.fromCodePoint(0x1f550 + (hour + 11) % 12 + (time[2] === '30' ? 12 : 0));
  }
  if (text.length > 256 || !/^(?:U\+[a-f\d]{1,6}\s*)+$/i.test(text) &&
      !/^(?:&#(?:x[a-f\d]{1,6}|\d{1,7});\s*)+$/i.test(text)) return text;
  const points = [...text.matchAll(/(U\+|&#x?)([a-f\d]+)/ig)]
    .map(([, prefix, value]) => parseInt(value, prefix === '&#' ? 10 : 16));
  return points.every(n => n <= 0x10ffff) ? String.fromCodePoint(...points) : text;
}

export function topicFile(file, topic) {
  if (topic?.format) return file.endsWith('.' + topic.format);
  // Google and Noto share their asset directory. Android previews use the
  // platform PNGs. Standalone Noto vectors are available via the SVG filter.
  if (topic?.vendor === 'Google') return file.startsWith('google/') && file.endsWith('.png');
  if (topic?.vendor === 'Noto') return file.startsWith('google/') && file.endsWith('.svg');
  if (topic?.vendor) return file.startsWith(topic.vendor.toLowerCase() + '/');
  return false;
}

// A flag can be requested by name or by its region code in either order.
// The extracted name is always checked against actual flag entries.
export function flagSubject(query) {
  const place = query.match(/^(?:флаг|flag(?: of(?: the)?)?|bandera(?: del?)?|bandeira(?: d[aoe]s?)?)[\s:]+(.+)$/iu)
    || query.match(/^(.+?)\s+(?:флаг|flag|bandera|bandeira)$/iu);
  return place?.[1].trim();
}

const labelKey = label => label.toLowerCase().normalize('NFC').replace(/[’ʼ]/g, "'")
  .replace(/[\u2010-\u2015-]/g, ' ').replace(/\s+/g, ' ').trim();

export function emojiLookup() {
  const keys = new Map();
  const labels = new Map();
  const files = [];
  const flags = [];
  const flagNames = {
    '🚩': ['красный флаг', 'ред флаг', 'red flag', 'bandera roja', 'bandeira vermelha'],
    '🏳️': ['белый флаг', 'white flag', 'bandera blanca', 'bandeira branca'],
    '🏴': ['черный флаг', 'чёрный флаг', 'black flag', 'bandera negra', 'bandeira preta'],
  };
  // Keep the spelling as well as a folded key. In Portuguese "coco" and
  // "cocô" are different things, even though both fold to the same word.
  function named(subject) {
    const spelling = labelKey(subject);
    const matches = labels.get(emojiTerm(spelling));
    if (!matches) return [];
    const exact = matches.filter(entry => entry.spelling === spelling);
    return [...new Set((exact.length ? exact : matches).map(entry => entry.match))];
  }
  function find(raw) {
    const query = raw.trim();
    const direct = keys.get(symbolKey(decodeCode(query)).toLowerCase());
    if (direct || !query) return direct;
    const { subject, explicit } = emojiIntent(query);
    if (subject !== query) {
      const hit = keys.get(symbolKey(decodeCode(subject)).toLowerCase());
      if (hit) {
        // "TV" is Tuvalu. "TV emoji" can also explicitly name a television.
        const byName = explicit && hit.region && named(subject);
        return byName?.length === 1 ? byName[0] : hit;
      }
    }
    const place = flagSubject(subject);
    if (place) {
      const hit = keys.get(place.toLowerCase());
      if (hit?.region) return hit;
      const regions = named(place).filter(entry => entry.region);
      if (regions.length === 1) return regions[0];
    }
  }
  function sequence(raw) {
    const parts = emojiSymbols(raw);
    if (parts.length < 2) return [];
    const hits = parts.map(find);
    return hits.every(hit => hit && !hit.context) ? hits : [];
  }
  return {
    flags,
    add(item, data, name) {
      const char = item.tags.split(' ', 1)[0];
      const match = { item, char, region: data.region };
      const aliases = Array.isArray(data.aliases) ? data.aliases : data.aliases?.split('|');
      for (const label of [name, ...(aliases || [])]) {
        if (!label) continue;
        const spelling = labelKey(label);
        const key = emojiTerm(spelling);
        if (!labels.has(key)) labels.set(key, []);
        labels.get(key).push({ spelling, match });
      }
      if (data.design) flags.push({ ...match, design: data.design });
      if (flagNames[char]) for (const name of flagNames[char]) keys.set(name, match);
      if (item.file) files.push(match);
      keys.set(symbolKey(char).toLowerCase(), match);
      if (data.region) keys.set(data.region.toLowerCase(), match);
      for (const code of (data.terms || '').match(/:[a-z0-9_+-]+:/g) || []) keys.set(code, match);
      for (const tone of data.tones?.split(' ') || []) keys.set(symbolKey(tone), { item, char: tone });
      for (const combo of data.combos?.split(' ') || []) {
        const key = symbolKey(combo).toLowerCase();
        // Prefer a participant over a passing mention, then the first
        // gesture of a pair. A match for one Unicode sequence always wins.
        const priority = combo.startsWith(char) ? 2 : combo.includes(char) ? 1 : 0;
        const found = keys.get(key);
        if (!found || found.context && found.priority < priority) {
          keys.set(key, { item, char: combo, context: true, priority });
        }
      }
    },
    find, named, sequence,
    matches(raw, topic) {
      const single = find(raw);
      if (single) return new Map([[single.item, single]]);
      if (topic?.members) {
        const members = topic.members.split(' ').map(find).filter(Boolean);
        return new Map(members.map((hit, i) => [hit.item, { ...hit, rank: members.length - i }]));
      }
      if (topic?.format || topic?.vendor) {
        const results = new Map();
        for (const hit of files) {
          if (topic.regions && !hit.region) continue;
          const item = hit.item;
          if (topicFile(item.file, topic) || item.variants?.some(v => topicFile(v.file, topic))) {
            results.set(item, hit);
          }
        }
        return results;
      }
      const hits = sequence(raw);
      if (!hits.length) return;
      const matches = new Map();
      for (const hit of hits) if (!matches.has(hit.item)) matches.set(hit.item, hit);
      return matches;
    },
  };
}
