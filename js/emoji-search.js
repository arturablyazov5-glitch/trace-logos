// Common emoji results in the header and the home page. The full catalog
// uses the same lookup against its static cards, without requesting this feed.
import { emojiIntent, emojiTerm, emojiTopics, emojiLookup, decodeCode, flagSubject, sequenceFragment } from './emoji-query.js';
import { emojiNameFromFeed } from './emoji-names.js';
import { flagQuery, matchFlags } from './emoji-flags.js';
import { rankLogos } from './logo-search.js';
import { getLang, localizeSitePath } from './i18n.js';
import { scoreQuery, tokenizeQuery, stripSearchPunctuation } from './search.js';

export function emojiSearch(records, names, topics) {
  const lang = getLang();
  const lookup = emojiLookup();
  const topicFor = emojiTopics(topics);
  const byName = new Map();
  const items = records.map(record => {
    const { tags = '', region, tones, context, aliases = [] } = record;
    const original = emojiNameFromFeed(record, names);
    const name = record[lang] || original || (lang !== 'ru' && record.name_en) || record.name;
    const url = record.url?.replace(/^https:\/\/trace-logos\.ru(?=\/)/, '') || '/emoji/?q=' + encodeURIComponent(name);
    const item = {
      type: 'emoji', tags, name, char: tags.split(' ', 1)[0], url: localizeSitePath(url),
      question: context?.[lang]?.question,
      key: stripSearchPunctuation(emojiTerm(name)),
      search: emojiTerm([record.name, record.name_en, original, name, tags, ...aliases, record.terms].filter(Boolean).join(' ')),
    };
    for (const label of [name, original, record.name, record.name_en]) {
      if (!label) continue;
      const key = emojiTerm(label);
      // Do not guess between two identically named symbols.
      byName.set(key, byName.has(key) && byName.get(key) !== item ? null : item);
    }
    lookup.add(item, { aliases, region, tones, terms: tags, design: record.design, combos: context?.[lang]?.combos }, name);
    return item;
  });
  function exact(raw) {
    const hit = lookup.find(raw);
    if (!hit) {
      const hits = lookup.sequence(raw);
      if (!hits.length) {
        const { subject, explicit } = emojiIntent(raw);
        const topic = topicFor(raw);
        if (topic) return { type: 'emoji', char: topic.char, name: topic.name, preview: topic.preview, url: localizeSitePath(topic.url) };
        const features = flagQuery(subject);
        if (features) {
          const flags = matchFlags(lookup.flags, features);
          if (flags.length === 1) return flags[0].item;
          if (flags.length) {
            const label = { ru: 'Флаги по цветам и рисунку', en: 'Flags by color and design',
              es: 'Banderas por color y diseño', 'pt-br': 'Bandeiras por cor e desenho' }[lang];
            return { type: 'emoji', name: label, char: flags[0].char, preview: flags.slice(0, 6).map(f => f.char),
              url: localizeSitePath('/emoji/flags/') + '#design-' + features.join('-') };
          }
        }
        if (!subject && explicit) {
          const label = { ru: 'Все эмодзи', en: 'All emoji', es: 'Todos los emojis', 'pt-br': 'Todos os emojis' }[lang];
          return { type: 'emoji', name: label, char: '😀', url: localizeSitePath('/emoji/') };
        }
        if (!explicit) return null;
        const named = lookup.named(subject);
        if (named.length) return named.length === 1 ? named[0].item : null;
        return byName.get(emojiTerm(subject));
      }
      const name = {
        ru: 'Разобрать сочетание эмодзи', en: 'Decode this emoji combination',
        es: 'Descifrar esta combinación de emojis', 'pt-br': 'Decifrar esta combinação de emojis',
      }[lang];
      const url = localizeSitePath('/emoji/combinations/') + sequenceFragment(hits.map(part => part.char));
      return { type: 'emoji', char: hits[0].char, name, url, hits };
    }
    const { item, char } = hit;
    if (hit.context) {
      const question = item.question || item.name;
      const name = question.includes(char) ? question : char + ' · ' + question;
      return { ...item, name, url: item.url + '#context' };
    }
    return item.char === char ? item : { ...item, char, url: item.url + '#skin-tones' };
  }
  function rank(raw, words) {
    const hit = exact(raw);
    if (hit?.hits) {
      const parts = [...new Set(hit.hits.map(part => part.char))];
      return [hit, ...parts.map(exact)];
    }
    if (hit?.preview) return [hit, ...hit.preview.map(exact).filter(Boolean)];
    if (hit) return [hit];
    const { subject } = emojiIntent(raw);
    const preferred = new Set(lookup.named(subject).map(hit => hit.item));
    const keywords = tokenizeQuery(emojiTerm(subject)).words;
    const out = [];
    for (const item of items) {
      const score = preferred.has(item) ? Number.MAX_SAFE_INTEGER : scoreQuery(keywords.length ? keywords : words, item.search, item.key);
      if (score > 0) out.push([score, item]);
    }
    out.sort((a, b) => b[0] - a[0]);
    return out.map(pair => pair[1]);
  }
  // Only a unique name or a complete, localized topic can be opened on
  // Enter. Do not select the first approximate match in the dropdown.
  function destination(raw) {
    const topic = topicFor(raw);
    if (topic) return localizeSitePath(topic.url);
    const hits = lookup.named(raw);
    if (hits.length === 1) return hits[0].item.url;
  }
  return { exact, rank, destination };
}

// A symbol or its literal encoding can be submitted before suggestions
// load. Leave ordinary words and ambiguous two-letter brand names alone.
export function submitEmoji(event, input, loadData, cached) {
  const raw = input.value.trim();
  const { subject, explicit, named } = emojiIntent(raw);
  if (!explicit && !flagQuery(subject) && !flagSubject(subject) && !/^:[a-z0-9_+-]+:$/i.test(raw) &&
      !/[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3]/u.test(decodeCode(raw))) {
    // Never delay an ordinary search or hijack brands, even when the logo
    // feed failed. Navigation must agree with the suggestions already loaded.
    if (!cached?.logos.length || raw.length < 3) return false;
    const url = cached.emoji.destination(raw);
    if (!url || rankLogos(cached.logos, raw).length) return false;
    event.preventDefault();
    location.href = url;
    return true;
  }
  event.preventDefault();
  const path = named ? localizeSitePath('/emoji/') : event.currentTarget.action;
  const fallback = path + '?q=' + encodeURIComponent(named && subject || raw);
  loadData().then(data => data.emoji.exact(raw)?.url).catch(() => null).then(url => {
    if (input.value.trim() === raw) location.href = url || fallback;
  });
  return true;
}
