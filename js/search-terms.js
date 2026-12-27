const RU_TO_EN = 'йцукенгшщзхъфывапролджэячсмитьбю'.split('').reduce((m, c, i) => {
  m[c] = 'qwertyuiop[]asdfghjkl;\'zxcvbnm,.'.split('')[i]; return m; }, {});
const EN_TO_RU = Object.fromEntries(Object.entries(RU_TO_EN).map(([r, e]) => [e, r]));

export function switchLayout(str) {
  const hasRu = /[а-яё]/i.test(str);
  const map = hasRu ? RU_TO_EN : EN_TO_RU;
  return str.split('').map(c => map[c.toLowerCase()] ?? c).join('');
}

export const STOP_WORDS = new Set(['логотип', 'лого', 'logo', 'logotype', 'логотипы', 'logotipo', 'logotipos']);

// Единая точка правки для символов-разделителей, которые не должны мешать
// совпадению («т-банк»/«тбанк», «1c/»/«1c»). Один источник — используется и
// для запроса (tokenizeQuery), и для строящихся haystack/nameLow в этом
// модуле, home-search.js, header-search.js и main.js — не дублировать regex.
export function stripSearchPunctuation(s) {
  return s.replace(/[-/]/g, '');
}

// q → { words, rawWords }. words — для подсчёта релевантности (без дефисов
// и слэшей, без стоп-слов); rawWords — для highlight() на исходном написании запроса.
export function tokenizeQuery(q) {
  const trimmed = q.trim();
  const searchable = trimmed.replace(/^(?:(?:descargar|descarga)\s+)?(?:(?:el|los)\s+)?(?:logos?|logotipos?|iconos?)\s+de\s+/i, '');
  const words = stripSearchPunctuation(searchable.toLowerCase()).split(/\s+/).filter(w => w && !STOP_WORDS.has(w));
  const rawWords = trimmed.split(/\s+/).filter(Boolean);
  return { words, rawWords };
}

