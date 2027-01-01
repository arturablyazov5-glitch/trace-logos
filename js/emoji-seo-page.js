import { showToast } from './utils.js';
import { triggerConfetti } from './svg-utils.js';
import { copyArtwork, saveEmojiZip } from './emoji-actions.js';
import './emoji-fragment.js';

// The page already has localized labels. Copy and deep links should be
// usable even while the header's language dictionary is loading.
const page = window.__EMOJI_PAGE__;
const TOASTS = page.feedback;
const preview = document.getElementById('preview-img');
const download = document.getElementById('btn-dl');
const downloadLabel = document.getElementById('btn-dl-lbl');
const choices = [...document.querySelectorAll('#evar-grid .evar-card')];
const zip = document.getElementById('btn-zip');
const colorLink = document.querySelector('.emoji-color-link');
function suggestColor(swatch, accent = false) {
  if (!swatch || !colorLink) return;
  const vendor = swatch.closest('dd').previousElementSibling.querySelector('a').hash.slice(1);
  colorLink.hash = 'hex-' + swatch.textContent.slice(1) + '-' + vendor + (accent ? '-all' : '');
}
suggestColor(document.querySelector('.emoji-swatch'));

function select(button) {
  for (const option of choices) {
    option.classList.toggle('active', option === button);
    option.setAttribute('aria-pressed', String(option === button));
  }
  const { src, vendor, ext } = button.dataset;
  const id = button.parentElement.id;
  suggestColor(document.querySelector('.emoji-palette a[href="#' + id + '"]')?.closest('div').querySelector('.emoji-swatch'));
  preview.src = src;
  preview.alt = button.querySelector('img').alt;
  download.href = src;
  downloadLabel.textContent = vendor + ' ' + ext.toUpperCase();
}

function selectFromHash() {
  const option = choices.find(button => button.parentElement.id === location.hash.slice(1));
  if (option) select(option);
}
selectFromHash();
window.addEventListener('hashchange', selectFromHash);

for (const button of document.querySelectorAll('.emoji-copy-code, .emoji-swatch')) {
  button.addEventListener('click', async () => {
    try {
      const swatch = button.matches('.emoji-swatch');
      await navigator.clipboard.writeText((swatch ? button : button.previousElementSibling).textContent);
      if (swatch) suggestColor(button, true);
      showToast(button.closest('#example, #figma, #text-style') ? page.copied : page.codeCopied);
    } catch { showToast(TOASTS.copyError); }
  });
}

for (const option of choices) {
  option.addEventListener('click', () => select(option));
  const artwork = option.parentElement.querySelector('.emoji-copy-art');
  artwork.addEventListener('click', async () => {
    const svg = option.dataset.ext === 'svg';
    artwork.disabled = true;
    try {
      await copyArtwork(option.dataset.src, svg, page.figma);
      select(option);
      showToast(svg ? TOASTS.copiedSvg : TOASTS.copiedPng);
    } catch { showToast(svg ? TOASTS.copyError : TOASTS.copyPngError); }
    finally { artwork.disabled = false; }
  });
}

for (const copy of document.querySelectorAll('#btn-copy-char, .emoji-tones button[data-char], button[data-combination]')) {
  copy.addEventListener('click', async () => {
    const text = copy.dataset.char || copy.dataset.combination;
    try {
      await navigator.clipboard.writeText(text);
      showToast((copy.dataset.combination ? page.copied : TOASTS.copiedEmojiChar) + ' ' + text);
      triggerConfetti(copy);
    } catch { showToast(TOASTS.copyError); }
  });
}

zip?.addEventListener('click', async () => {
  const label = document.getElementById('btn-zip-label');
  const original = label.textContent;
  zip.disabled = true;
  label.textContent = page.preparing;
  try {
    await saveEmojiZip(page.zipFiles, page.zipName);
  } catch { showToast(TOASTS.zipError); }
  finally {
    zip.disabled = false;
    label.textContent = original;
  }
});
