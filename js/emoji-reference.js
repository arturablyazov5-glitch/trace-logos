import { decodeCode, emojiTerm, symbolKey } from './emoji-query.js';

const tools = document.querySelector('.reference-filter');
const input = tools.querySelector('input');
const output = tools.querySelector('output');
const empty = document.querySelector('#reference-results > p');
const nav = document.querySelector('.reference-body nav');
const sections = [...document.querySelectorAll('.reference-group')].map(el => ({
  el, label: emojiTerm(el.querySelector('summary').firstChild.textContent),
  number: el.querySelector('summary span'),
  items: [...el.querySelectorAll('li')].map(row => ({
    row, name: emojiTerm(row.querySelector('a').textContent),
    code: [row.dataset.symbol, ...(row.dataset.tones?.split(' ') || [])].map(symbolKey),
  })),
}));
let searching = false;
function apply() {
  const raw = input.value.trim();
  const word = emojiTerm(raw);
  const symbol = symbolKey(decodeCode(raw));
  if (word && !searching) for (const section of sections) section.wasOpen = section.el.open;
  let visible = 0;
  for (const section of sections) {
    const all = !word || section.label.includes(word);
    let count = 0;
    for (const { row, name, code } of section.items) {
      const match = all || code.includes(symbol) || name.includes(word);
      if (row.hidden !== !match) row.hidden = !match;
      if (match) count++;
    }
    section.number.textContent = count;
    section.el.hidden = !count;
    if (word) section.el.open = count > 0;
    else if (searching) section.el.open = section.wasOpen;
    visible += count;
  }
  searching = !!word;
  nav.hidden = searching;
  empty.hidden = !!visible;
  output.textContent = visible;
}

function reveal() {
  const node = document.getElementById(location.hash.slice(1));
  const section = node?.closest('.reference-group');
  if (!section) return;
  if (searching) { input.value = ''; apply(); }
  section.open = true;
  if (node !== section) node.scrollIntoView({ block: 'center' });
}
input.addEventListener('input', apply);
tools.querySelector('button').addEventListener('click', () => {
  input.value = '';
  apply();
  input.focus();
});
tools.hidden = false;
if (input.value) apply();
window.addEventListener('hashchange', reveal);
reveal();
