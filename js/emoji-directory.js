import './emoji-fragment.js';
import { flagQuery, flagWords, matchFlags } from './emoji-flags.js';
import { symbolKey, decodeCode, emojiIntent, emojiSymbols, updateSequenceLink } from './emoji-query.js';

// The full glossary and all links are in the HTML. Filter locally without
// transmitting a pasted message, creating query URLs or blocking on a feed.
const colors = /^(бел|черн|красн|син|голуб|желт|зелен|оранжев|бордов|золот|розов|сер|фиолетов|полос|крест|звезд|круг|треугольник)(?:ыи|ии|ая|ое|ие|ые|еи|ои|ого|его|ому|ыми|им|ым|ем|ом|ую|юю|о|а|у|е|ы|и|ами|ов)?$/u;
function words(text) {
  const tokens = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\d]+/gu) || [];
  return tokens.map(word => word.replace(colors, '$1'));
}

function matchEmoji(rows, raw, parts, features) {
  const query = raw.trim();
  if (!query) return rows;
  const symbol = symbolKey(decodeCode(query));
  // Preserve joiners and skin tone modifiers. The requested sequence must
  // actually be present on the card, including for two-person combinations.
  if (/[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u20e3]/u.test(symbol)) {
    const matches = rows.filter(row => row.forms.has(symbol) || row.combos.has(symbol));
    return matches.length || parts.length < 2 ? matches : rows.filter(row => parts.some(part => row.forms.has(part)));
  }
  if (/^[a-z]{2}(?:-[a-z]{3})?$/i.test(query)) {
    const exact = rows.filter(row => row.code === query.toUpperCase());
    if (exact.length) return exact;
  }
  if (/^:[^:]+:$/.test(query)) return rows.filter(row => row.terms.includes(query.toLowerCase()));
  if (features) return matchFlags(rows, features);
  const tokens = words(query);
  const keys = tokens.filter(token => !['фон','фоне','на','с','и','on','with','and','con','y','e','com','de'].includes(token));
  if (!tokens.length) return [];
  return rows.filter(row => (keys.length ? keys : tokens).every(key =>
    row.words.some(word => word.startsWith(key))));
}

function init(directory) {
  const tools = directory.querySelector('.emoji-directory-tools');
  const filter = tools.querySelector('.emoji-filter');
  const input = filter.querySelector('input');
  const finder = tools.querySelector('.emoji-flag-finder');
  const suggestions = tools.querySelector('.emoji-flag-suggestions');
  const lang = document.documentElement.lang;
  const output = filter.querySelector('output');
  const empty = directory.querySelector('.emoji-no-match');
  const sequenceLink = document.querySelector('[data-sequence-link]');
  const entries = directory.querySelector('#emoji-entries');
  // Keep the first results in view on a phone, including with JS disabled.
  const jump = entries.querySelector('.emoji-jump');
  if (jump && matchMedia('(min-width: 760px)').matches) jump.open = true;
  const groups = [...entries.querySelectorAll('.emoji-cat-grid')];
  const sections = [...entries.querySelectorAll('.emoji-cat-section')];
  const rows = [...entries.querySelectorAll('.emoji-cat-item')].map(item => {
    const { symbol, tones, terms, combos: sequences } = item.dataset;
    const forms = new Map([symbol, ...(tones?.split(' ') || [])].map(char => [symbolKey(char), char]));
    const combos = new Map((sequences?.split(' ') || []).map(char => [symbolKey(char), char]));
    const code = item.querySelector('.emoji-cat-code')?.textContent || '';
    const name = item.querySelector('.emoji-cat-name').textContent;
    const meaning = item.querySelector('.emoji-cat-meaning').textContent;
    const question = item.querySelector('.emoji-cat-question')?.textContent;
    const btn = document.createElement('button');
    btn.className = 'emoji-quick-copy';
    btn.type = 'button';
    btn.textContent = tools.dataset.copy;
    btn.setAttribute('aria-label', [tools.dataset.copy, name].join(' '));
    item.append(btn);
    return { item, forms, combos, code, btn, name, region: code, design: item.dataset.design,
      terms: terms.toLowerCase(), words: words([terms, name, meaning, question, code].join(' ')) };
  });

  function apply() {
    const q = emojiIntent(input.value).subject;
    const symbols = emojiSymbols(q);
    updateSequenceLink(sequenceLink, symbols);
    const parts = symbols.map(symbolKey);
    const features = finder && flagQuery(q, true);
    for (const button of finder?.querySelectorAll('[data-feature]') || []) {
      button.setAttribute('aria-pressed', String(!!features?.includes(button.dataset.feature)));
    }
    const matches = new Set(matchEmoji(rows, q, parts, features));
    // Keep geographic groups intact. Surface the closest designs before
    // them, especially when three common colors match dozens of flags.
    if (suggestions) {
      suggestions.replaceChildren();
      suggestions.hidden = !features || matches.size < 2;
      if (!suggestions.hidden) {
        for (const { item, name } of [...matches].slice(0, 3)) {
          const link = document.createElement('a');
          link.href = item.querySelector('.emoji-cat-card').href;
          const image = item.querySelector('img').cloneNode();
          image.alt = '';
          image.width = image.height = 24;
          link.append(image, name);
          suggestions.append(link);
        }
      }
    }
    const key = symbolKey(decodeCode(q));
    for (const row of rows) {
      row.item.hidden = !matches.has(row);
      if (row.combos.size) {
        const combo = row.combos.get(key);
        if (combo !== row.btn.dataset.combo) {
          const card = row.item.querySelector('.emoji-cat-card');
          card.setAttribute('href', card.pathname + (combo ? '#context' : ''));
          if (combo) row.btn.dataset.combo = combo;
          else delete row.btn.dataset.combo;
          row.btn.setAttribute('aria-label', [tools.dataset.copy, combo || row.name].join(' '));
          resetButton(row.btn);
        }
      }
      const glyph = row.item.querySelector('.emoji-cat-glyph');
      if (glyph && row.forms.size > 1) {
        const char = row.forms.get(key) || row.forms.get(parts.find(part => row.forms.has(part))) || row.item.dataset.symbol;
        if (glyph.textContent !== char) {
          glyph.textContent = char;
          resetButton(row.btn);
        }
      }
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('.emoji-cat-item:not([hidden])');
      const heading = group.previousElementSibling;
      if (heading?.matches('h3')) heading.hidden = group.hidden;
    }
    for (const section of sections) section.hidden = !section.querySelector('.emoji-cat-grid:not([hidden])');
    directory.classList.toggle('is-filtered', !!q);
    output.textContent = q ? matches.size + ' / ' + rows.length : '';
    empty.hidden = matches.size > 0;
  }

  const reset = new WeakMap();
  function resetButton(button) {
    clearTimeout(reset.get(button));
    button.textContent = tools.dataset.copy + (button.dataset.combo ? ' ' + button.dataset.combo : '');
    reset.delete(button);
  }
  entries.addEventListener('click', async event => {
    const button = event.target.closest('.emoji-quick-copy');
    if (!button) return;
    const item = button.closest('.emoji-cat-item');
    const text = button.dataset.combo || item.querySelector('.emoji-cat-glyph')?.textContent || item.dataset.symbol;
    clearTimeout(reset.get(button));
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '✓ ' + text;
      output.textContent = tools.dataset.copied + ' ' + text;
    } catch {
      button.textContent = output.textContent = tools.dataset.error;
    }
    reset.set(button, setTimeout(() => resetButton(button), 1400));
  });
  input.addEventListener('input', apply);
  if (finder) {
    const options = finder.querySelector('.emoji-flag-options');
    const clear = options.querySelector('.emoji-flag-clear');
    for (const key of ['red','white','blue','yellow','green','black','orange','lightblue',
      'stripe','horizontal','vertical','diagonal','cross','crescent','star','sun','circle','triangle','bird','leaf']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.feature = key;
      button.textContent = flagWords([key], lang);
      button.setAttribute('aria-controls', 'emoji-entries');
      options.insertBefore(button, clear);
    }
    options.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const keys = new Set(flagQuery(input.value, true));
      const next = button.dataset.feature;
      if (button === clear) keys.clear();
      else if (keys.has(next)) keys.delete(next);
      else keys.add(next);
      input.value = flagWords([...keys], lang);
      apply();
    });
    finder.hidden = false;
  }
  // A link to a topic must still work after an earlier search.
  function revealTopic() {
    if (finder && /^#design-[a-z-]{1,160}$/.test(location.hash)) {
      const value = flagWords(location.hash.slice(8).split('-'), lang);
      if (value) {
        input.value = value;
        apply();
        tools.scrollIntoView({ block: 'start' });
      }
      return;
    }
    if (!input.value || !location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target && entries.contains(target)) {
      input.value = '';
      apply();
      target.scrollIntoView();
    }
  }
  filter.hidden = false;
  window.addEventListener('hashchange', revealTopic);
  window.addEventListener('pageshow', () => { apply(); revealTopic(); });
}

document.querySelectorAll('.emoji-directory').forEach(init);
