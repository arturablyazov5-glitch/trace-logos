import { decodeCode, emojiSymbols, symbolKey } from './emoji-query.js';

function glossaryLookup({ items, combinations }) {
  const symbols = new Map();
  for (const item of items) {
    symbols.set(symbolKey(item.emoji), { item, anchor: '' });
    for (const tone of item.skinToneSequences || []) {
      symbols.set(symbolKey(tone), { item, anchor: '#skin-tones' });
    }
  }
  const entries = new Map(combinations.map(c => [symbolKey(c.emoji), c]));
  return tokens => {
    const distinct = new Map();
    for (const char of tokens) {
      const { item, anchor } = symbols.get(symbolKey(char)) || {};
      distinct.set(char, { item, anchor: item?.textStyle === char ? '#text-style' : anchor });
    }
    // Removing a space between two regional indicators can create a flag
    // that was never in the input. Preserve the boundaries in that case.
    const joined = tokens.join('');
    const segments = emojiSymbols(joined, true);
    const text = tokens.every((token, i) => token === segments[i]) ? joined : tokens.join(' ');
    return { distinct, text, match: entries.get(symbolKey(text)) };
  };
}

const codes = text => Array.from(text, c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');

// Inspect only isolated, known characters. A font's missing-glyph box can
// look like a literal square, but copying preserves the actual code point.
function diagnostic(value) {
  const char = decodeCode(value.trim());
  if ([...char].length !== 1) return;
  if (char === '\ufffd') return 'replacement';
  if (/^[□▯]$/u.test(char)) return 'shape';
  if (char === '\u200d') return 'joiner';
  if (char === '\ufe0e') return 'textstyle';
  if (char === '\ufe0f') return 'emojistyle';
  if (/\p{Regional_Indicator}/u.test(char)) return 'indicator';
  if (/\p{Emoji_Modifier}/u.test(char)) return 'modifier';
}

// The only network request this control makes is for the same static glossary
// in the page language. Pasted prose stays out of URLs, history and storage.
function initDecoder(box) {
  const input = box.querySelector('input');
  const output = box.querySelector('#decode-result');
  const feed = document.querySelector('link[rel="describedby"][type="application/json"]');
  const labels = box.dataset;
  if (!feed || !globalThis.Intl?.Segmenter) return;
  let pending;
  function load() {
    return pending ??= fetch(new URL(feed.href).pathname).then(response => {
      if (!response.ok) throw new Error('Emoji glossary unavailable');
      return response.json();
    }).then(glossaryLookup).catch(error => {
      pending = null;
      throw error;
    });
  }

  function element(tag, value = '') {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  }
  function button(text, char) {
    const button = element('button', text);
    button.type = 'button';
    button.dataset.char = char;
    button.setAttribute('aria-label', text + ' ' + char);
    return button;
  }
  function link(label, url) {
    const a = element('a', label);
    const target = new URL(url);
    a.href = target.pathname + target.hash;
    return a;
  }

  async function decode() {
    const value = input.value;
    const reason = diagnostic(value);
    if (reason) {
      const guide = document.querySelector('[data-display-guide]');
      output.replaceChildren(element('code', codes(decodeCode(value.trim()))), element('p', labels[reason]));
      if (guide) output.append(link(guide.textContent, guide.href));
      return;
    }
    const tokens = emojiSymbols(value, true);
    if (!tokens.length) {
      output.textContent = value.trim() ? labels.empty : '';
      return;
    }
    output.textContent = labels.loading;
    let lookup;
    try { lookup = await load(); }
    catch {
      if (value === input.value) output.textContent = labels.unavailable;
      return;
    }
    if (value !== input.value) return;
    const { distinct, text, match } = lookup(tokens);
    const fragment = document.createDocumentFragment();
    if (tokens.length > 1) {
      const row = element('div');
      row.className = 'sequence-line';
      row.append(element('strong', text), button(labels.comboLabel, text));
      fragment.append(row, element('p', match?.meaning || labels.context));
      if (match) fragment.append(link(labels.copylink + ' →', match.url));
    }
    const list = element('ol');
    // Keep repeated symbols in the original sequence. Explain each exact
    // grapheme once so a row of identical hearts doesn't flood the screen.
    for (const [char, { item, anchor }] of distinct) {
      const li = element('li');
      const line = element('div');
      line.className = 'sequence-line';
      const glyph = item ? link(char + ' ' + item.name, item.url + anchor) : element('strong', char);
      line.append(glyph, button(labels.copy, char));
      li.append(line, element('p', item?.meaning || labels.unknown), element('code', codes(char)));
      list.append(li);
    }
    fragment.append(list);
    output.replaceChildren(fragment);
  }

  function readFragment() {
    const match = location.hash.match(/^#decode-([\da-f]{1,6}(?:-[\da-f]{1,6}){1,1023})$/i);
    if (!match) return;
    const points = match[1].split('-').map(hex => parseInt(hex, 16));
    if (points.some(n => n > 0x10ffff)) return;
    const raw = String.fromCodePoint(...points);
    if (emojiSymbols(raw).join('') !== raw) return;
    input.value = raw;
    decode();
  }
  box.addEventListener('click', event => {
    const control = event.target.closest('[data-try],[data-clear]');
    if (!control) return;
    input.value = control.dataset.try || '';
    input.focus({ preventScroll: true });
    decode();
  });
  input.addEventListener('input', decode);
  box.hidden = false;
  window.addEventListener('hashchange', readFragment);
  readFragment();
}

const decoder = document.querySelector('.emoji-decoder');
if (decoder) initDecoder(decoder);
