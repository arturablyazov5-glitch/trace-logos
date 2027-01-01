import { normalizeHex } from './color-math.js';
import { closest } from './emoji-palette.mjs';
import { showToast } from './utils.js';
import { ASSET_VERSION } from './version.js';

const root = document.querySelector('.color-tool');
const t = root.dataset;
const form = root.querySelector('.color-filter');
const input = document.getElementById('color-hex');
const picker = document.getElementById('color-pick');
const vendor = document.getElementById('color-vendor');
const category = document.getElementById('color-category');
const accents = document.getElementById('color-all');
const matches = document.getElementById('color-matches');
const status = document.getElementById('color-status');
const more = document.getElementById('color-more');
const resultGrid = matches.querySelector('ul');
const error = form.querySelector('.color-error');
const sample = root.querySelector('li.emoji-tile');
const limit = 16;
let pending, results, rendered, generation = 0;

// The 12 initial sets are HTML. Fetch the localized palettes only when the
// visitor asks to match a specific color. No typed value leaves the page.
function palettes() {
  pending ??= fetch(t.source + '?v=' + ASSET_VERSION).then(res => {
    if (!res.ok) throw new Error('Colors unavailable');
    return res.json();
  }).then(data => {
    if (!Array.isArray(data.items) || !data.items.length) throw new Error('Missing palettes');
    return data.items;
  }).catch(reason => {
    pending = null;
    throw reason;
  });
  return pending;
}

function readHex() {
  const valid = normalizeHex(input.value);
  return valid && valid.length === 7 ? valid.toUpperCase() : '';
}

function addResults(focus = false) {
  const batch = document.createDocumentFragment();
  for (const { item, art, sample: hex } of results.slice(rendered, rendered + limit)) {
    const card = sample.cloneNode(true);
    const anchor = card.querySelector('a');
    anchor.href = item.url + '#colors';
    const img = anchor.querySelector('img');
    img.src = art.src;
    img.alt = item.name + ' · ' + art.vendor;
    anchor.querySelector('span').textContent = item.name;
    anchor.querySelector('small').textContent = art.vendor;
    const swatch = card.querySelector('.color-value');
    swatch.style.setProperty('--chip', hex);
    swatch.setAttribute('aria-label', t.copy + ' ' + hex);
    swatch.textContent = hex;
    const copy = card.querySelector('button[data-char]');
    copy.dataset.char = item.emoji;
    copy.textContent = t.symbol + ' ' + item.emoji;
    copy.setAttribute('aria-label', t.symbol + ' ' + item.name);
    batch.append(card);
    rendered++;
  }
  const link = batch.querySelector('a');
  resultGrid.append(batch);
  more.hidden = rendered >= results.length;
  if (focus) link?.focus();
}

async function apply(move = false) {
  const current = ++generation;
  const hex = readHex();
  error.hidden = !!hex;
  input.setAttribute('aria-invalid', String(!hex));
  if (!hex) {
    input.focus();
    return;
  }
  input.value = hex;
  picker.value = hex;
  status.textContent = t.loading;
  form.setAttribute('aria-busy', 'true');
  const which = vendor.value;
  const hash = '#hex-' + hex.slice(1) + (which ? '-' + which.toLowerCase() : '') +
    (accents.checked ? '-all' : '') + (category.value ? '-in-' + category.value : '');
  if (location.hash !== hash) history.replaceState(history.state, '', hash);
  try {
    const items = await palettes();
    if (generation !== current) return;
    const subset = category.value ? items.filter(item => item.category === category.value) : items;
    results = closest(subset, hex, which, accents.checked);
    rendered = 0;
    matches.querySelector('h2 span').textContent = hex;
    resultGrid.replaceChildren();
    addResults();
    status.textContent = results.length ? '' : t.empty;
    matches.hidden = false;
    if (move) form.scrollIntoView({ block: 'start' });
  } catch {
    if (generation !== current) return;
    matches.hidden = true;
    status.textContent = t.error;
  } finally {
    if (generation === current) form.removeAttribute('aria-busy');
  }
}

function restore() {
  const saved = location.hash.match(/^#hex-([a-f0-9]{6})(?:-(apple|google|microsoft|noto))?(-all)?(?:-in-([a-z-]+))?$/i);
  if (!saved) return;
  input.value = '#' + saved[1];
  vendor.value = [...vendor.options].find(option => option.value.toLowerCase() === saved[2]?.toLowerCase())?.value || '';
  category.value = saved[4] || '';
  if (category.selectedIndex < 0) category.value = '';
  accents.checked = !!saved[3];
  apply();
}

// A response for the last submitted HEX must not replace a new edit.
function editing() {
  generation++;
  form.removeAttribute('aria-busy');
  input.removeAttribute('aria-invalid');
  error.hidden = true;
  status.textContent = '';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  apply();
});
picker.addEventListener('input', () => {
  editing();
  input.value = picker.value.toUpperCase();
});
input.addEventListener('input', () => {
  editing();
  const hex = readHex();
  if (hex) picker.value = hex;
});
picker.addEventListener('change', () => apply());
for (const control of [vendor, category, accents]) {
  control.addEventListener('change', () => { if (!matches.hidden || form.hasAttribute('aria-busy')) apply(); });
}

more.addEventListener('click', () => addResults(true));
document.getElementById('color-clear').addEventListener('click', () => {
  editing();
  form.reset();
  matches.hidden = true;
  history.replaceState(history.state, '', location.pathname + location.search);
  input.focus();
});
root.addEventListener('click', async event => {
  const chip = event.target.closest('.color-value');
  if (chip) {
    try {
      await navigator.clipboard.writeText(chip.textContent);
      showToast(t.copied + ' ' + chip.textContent);
    } catch { showToast(document.getElementById('toast').dataset.copyError); }
  }
});
for (const trigger of root.querySelectorAll('button[data-find]')) {
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    input.value = trigger.dataset.find;
    apply(true);
  });
}
form.hidden = false;
root.classList.add('is-live');
window.addEventListener('hashchange', restore);
restore();
