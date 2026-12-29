// Pure ranking shared with the Figma iframe and the MCP worker.
import { switchLayout, tokenizeQuery } from './search-terms.js';

// Only unambiguous aliases belong here. Ordinary tags can describe multiple
// brands and must never authorize an exact MCP file selection.
const aliases = new Map(Object.entries({
  'ВКонтакте': ['vk', 'вк', 'в контакте'],
  Telegram: ['tg', 'тг', 'телега', 'телеграм', 'телеграмм'],
  Wildberries: ['wb', 'вб', 'вайлдберриз', 'валдберис'],
  WhatsApp: ['wa', 'ватсап', 'вотсап', 'вацап'],
  Instagram: ['инста', 'инстаграм', 'ig'],
  Facebook: ['фейсбук', 'fb'],
  YouTube: ['ютуб', 'ютюб', 'yt'],
  Одноклассники: ['ок', 'ok'],
  'X (Twitter)': ['x', 'twitter', 'твиттер', 'твитер'],
  'Т-Банк': ['тинькофф', 'тиньков', 'тинькоф', 'тинькофф банк', 'tinkoff', 'tinkoff bank', 'tinkov', 'tcs bank', 'tcsbank', 'tinkoff credit systems', 'ткс банк', 'тинькофф кредитные системы'],
  'Т-Инвестиции': ['тинькофф инвестиции', 'tinkoff investments'],
  'Т-Бизнес': ['тинькофф бизнес', 'tinkoff business'],
  'Т-Мобайл': ['тинькофф мобайл', 'tinkoff mobile'],
  'Т-Страхование': ['тинькофф страхование', 'tinkoff insurance'],
  Сбер: ['сбербанк', 'sberbank'],
  t2: ['т2', 'теле2', 'tele2'],
  ЮMoney: ['юмани', 'яндекс.деньги', 'яндекс деньги', 'yandex money', 'yandex.money'],
  Мегамаркет: ['сбермегамаркет', 'sbermegamarket'],
  Купер: ['сбермаркет', 'sbermarket'],
  'Яндекс Маркет': ['беру.ру'],
  'hh.ru': ['hh', 'headhunter', 'хэдхантер'],
  Max: ['макс', 'мессенджер макс', 'макс мессенджер', 'мессенджер max', 'max мессенджер', 'max messenger', 'messenger max'],
  Мир: ['карта мир', 'карты мир', 'платежная система мир', 'mir card', 'mir cards', 'mir payment system',
    'mir pay', 'mirpay', 'мир pay', 'мир пэй', 'мирпэй', 'мир пей', 'мирпей'],
  Google: ['гугл'],
  Chrome: ['google chrome', 'гугл хром'],
  Gemini: ['google gemini', 'google bard', 'bard'],
  Firefox: ['mozilla firefox'],
  Edge: ['microsoft edge'],
  'VK Видео': ['вк видео'],
  'ВК Мессенджер': ['вк мессенджер', 'vk мессенджер'],
  'Яндекс Пэй': ['яндекс пей', 'яндекс pay'],
  SberPay: ['сбер пэй', 'сбер пей', 'сбер pay', 'sber pay'],
  'Яндекс Дзен': ['дзен', 'dzen'],
  Ozon: ['озон'],
  Bitrix24: ['битрикс24', 'битрикс 24'],
  'Microsoft Excel': ['excel', 'эксель'],
  'Альфа Банк': ['альфа банк', 'альфабанк', 'alpha bank'],
  Figma: ['фигма'],
  OpenAI: ['оупенаи', 'опенаи', 'openai.com'],
}));

export function logoAliases(name) {
  return aliases.get(name) || [];
}

function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/ё/g, 'е')
    .replace(/[«»“”"]/g, '').replace(/[-‐‑‒–—/]+/g, ' ').trim().replace(/\s+/g, ' ');
}
const compact = text => text.replace(/[\s._]/g, '');

export function logoKey(item) {
  const names = [item.name, item.name_en].filter(Boolean).map(normalize);
  const other = [item.alt_name, item.alt_name_en, ...logoAliases(item.name)].filter(Boolean).map(normalize);
  const labels = [...new Set([...names, ...other])];
  const tags = normalize(item.tags || '').split(' ').filter(Boolean);
  return {
    names: names.map(compact),
    aliases: other.map(compact),
    labels,
    tagText: ' ' + tags.join(' ') + ' ',
    tokens: [...new Set([...labels.flatMap(label => label.split(' ')), ...tags])],
    path: (item.figma || '').toLowerCase(),
    popularity: Math.max(0, Math.min(99, Number(item.popularity) || 0)),
  };
}

function form(text) {
  return { text, full: compact(text), words: text.split(' ') };
}

export function logoQuery(raw) {
  const text = normalize(raw);
  const { words } = tokenizeQuery(text);
  const main = words.filter(w => !['скачать', 'значок', 'иконка', 'download', 'svg', 'png'].includes(w));
  // Variant hints should not obscure the parent brand (e.g. "old Roblox").
  const base = main.filter(w => !['old', 'старый', 'старое', 'новый', 'белый', 'черный', 'white', 'black'].includes(w));
  const query = (main.length ? main : words).join(' ');
  const alt = switchLayout(query);
  return {
    raw: raw.toLowerCase().trim(),
    direct: form(query),
    base: base.length && base.length < main.length ? compact(base.join(' ')) : '',
    layout: alt === query ? null : form(alt),
  };
}

// A single insertion, deletion, substitution or transposition. Fuzzy matching
// is limited to brand names, never arbitrary tags or short abbreviations.
function typo(a, b) {
  if (a.length < 4 || b.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) return typo(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1)
    || (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2));
}

function relevance(key, q) {
  const { full, words, text } = q;
  if (!full) return 0;
  if (key.names.includes(full)) return 12;
  if (key.aliases.includes(full)) return 11;
  if (key.labels.some(n => n.startsWith(text + ' '))) return 9;
  if (key.names.some(n => n.startsWith(full))) return 8;
  if (key.aliases.some(n => n.startsWith(full))) return 7;
  if (words.length > 1) {
    // Don't join unrelated tags into a brand ("Yandex Power Bank" ≠ "Yandex Bank").
    if (key.tagText.includes(' ' + text + ' ')) return 6;
    if (key.tagText.includes(' ' + text)) return 5;
    if (words.every(w => key.tokens.includes(w)) && words.some(w => key.names.includes(w))) return 5;
    if (key.labels.some(label => words.every(w => label.split(' ').some(t => t.startsWith(w))))) return 5;
    return 0;
  }
  if (key.tokens.includes(text)) return 6;
  if (text.length > 1 && key.tokens.some(t => t.startsWith(text))) return 5;
  if (full.length >= 3 && key.names.some(n => n.includes(full))) return 4;
  if (full.length >= 4 && !full.endsWith('pay') && (key.names.some(n => typo(full, n)) || key.aliases.some(n => typo(full, n)))) return 3;
  if (text.length >= 3 && key.tokens.some(t => t.includes(text))) return 2;
  return 0;
}

export function logoScore(key, query) {
  if (key.path && query.raw === key.path) return 1300;
  const primary = relevance(key, query.direct);
  // A layout correction is weaker than a literal name prefix.
  const corrected = primary >= 8 || !query.layout ? 0 : relevance(key, query.layout);
  // Very short layout swaps must match a name or synonym, not a random tag.
  const alternate = corrected >= 11 ? 7 : corrected >= 7 ? corrected - 3
    : query.direct.full.length >= 4 ? corrected - 2 : 0;
  const variant = query.base && (key.names.includes(query.base) || key.aliases.includes(query.base)) ? 6 : 0;
  const score = Math.max(primary, alternate, variant);
  return score ? score * 100 + key.popularity : 0;
}

export function rankLogos(items, raw, getKey = item => item.key) {
  const query = logoQuery(raw);
  const results = [];
  for (const item of items) {
    const score = logoScore(getKey(item), query);
    if (score) results.push({ item, score });
  }
  return results.sort((a, b) => b.score - a.score).map(result => result.item);
}
