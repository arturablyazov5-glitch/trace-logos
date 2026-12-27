import { decodeIcon, paint, faviconKit } from './favicon-kit.js';
import { logoKey, rankLogos } from './logo-search.js';

const byId = id => document.getElementById('fv-' + id);
const [empty, invalid, failed, unavailable] = [...byId('strings').children].map(el => el.textContent);
const dialog = byId('dialog'), search = byId('search'), results = byId('results');
const message = byId('message'), hint = message.textContent;
const title = byId('title'), file = byId('file'), download = byId('download');
const pad = byId('pad'), radius = byId('radius'), color = byId('color');
const scene = document.querySelector('.fv-scene');
const stage = document.querySelector('.fv-stage');
const backgrounds = { light: 'none', dark: '#17152d' };
let image, request = 0, theme = 'light', catalog;
const options = key => ({ image, radius: radius.value / 100, pad: pad.value / 100, background: backgrounds[key] });
const site = () => title.value.trim() || 'Nova';

function render() {
  scene.classList.toggle('night', theme === 'dark');
  for (const btn of scene.querySelectorAll('[data-theme]')) {
    btn.setAttribute('aria-pressed', btn.dataset.theme === theme);
  }
  for (const btn of stage.querySelectorAll('[data-color]')) {
    if (btn.dataset.color !== 'none') btn.style.backgroundColor = btn.dataset.color;
    btn.setAttribute('aria-pressed', btn.dataset.color === backgrounds[theme]);
  }
  color.classList.toggle('selected', backgrounds[theme] === color.value);
  for (const input of [pad, radius]) input.nextElementSibling.value = input.value + '%';
  for (const el of scene.querySelectorAll('[data-site]')) el.textContent = site();
  if (!image) return;
  for (const canvas of scene.querySelectorAll('canvas')) {
    paint(canvas, options(canvas.closest('.fv-phone') ? 'light' : theme));
  }
}

async function load(source, name) {
  const current = ++request;
  download.disabled = true;
  message.textContent = '…';
  try {
    let blob = source;
    if (typeof source === 'string') {
      const response = await fetch(source);
      if (!response.ok) throw new Error('Image unavailable');
      blob = await response.blob();
    }
    const decoded = await decodeIcon(blob);
    if (current !== request) return;
    image = decoded;
    title.value = (name || 'Nova').slice(0, 40);
    message.textContent = hint;
    render();
  } catch {
    if (current === request) message.textContent = invalid;
  } finally {
    if (current === request) download.disabled = !image;
  }
}

for (const btn of scene.querySelectorAll('[data-theme]')) {
  btn.onclick = () => { theme = btn.dataset.theme; render(); };
}
for (const btn of stage.querySelectorAll('[data-color]')) {
  btn.onclick = () => { backgrounds[theme] = btn.dataset.color; render(); };
}
color.oninput = () => { backgrounds[theme] = color.value; render(); };
title.oninput = pad.oninput = radius.oninput = render;
byId('upload').onclick = () => file.click();
function upload(blob) {
  if (blob) load(blob, blob.name.replace(/\.[^.]+$/, ''));
}
file.onchange = () => { upload(file.files[0]); file.value = ''; };
stage.ondragover = event => { event.preventDefault(); stage.classList.add('drag'); };
stage.ondragleave = event => { if (!stage.contains(event.relatedTarget)) stage.classList.remove('drag'); };
stage.ondrop = event => {
  event.preventDefault();
  stage.classList.remove('drag');
  upload(event.dataTransfer.files[0]);
};

function showLogos() {
  if (!catalog) return;
  const q = search.value.trim();
  const matches = q ? rankLogos(catalog, q) : catalog;
  results.replaceChildren();
  results.scrollTop = 0;
  if (!matches.length) results.textContent = empty;
  for (const item of matches.slice(0, 40)) {
    const btn = document.createElement('button');
    const img = document.createElement('img');
    img.src = item.svgUrl || item.pngUrl;
    img.loading = 'lazy';
    img.alt = '';
    const name = document.documentElement.lang === 'ru' ? item.name : item.name_en || item.name;
    btn.append(img, name);
    btn.onclick = () => { dialog.close(); load(img.src, name); };
    results.append(btn);
  }
}
byId('browse').onclick = async () => {
  dialog.showModal();
  search.value = '';
  search.focus();
  if (!catalog) {
    results.textContent = '…';
    try {
      const response = await fetch('/logos/search-index.json');
      const { logos } = await response.json();
      catalog = logos.map(item => ({ ...item, key: logoKey(item) })).sort((a,b) => b.key.popularity - a.key.popularity);
    } catch { results.textContent = unavailable; return; }
  }
  showLogos();
};
search.oninput = showLogos;
byId('close').onclick = () => dialog.close();
download.onclick = async () => {
  download.disabled = true;
  stage.inert = true;
  message.textContent = '…';
  try {
    const zip = await faviconKit(options('light'), options('dark'), site());
    const a = document.createElement('a');
    a.download = 'favicons.zip';
    a.href = URL.createObjectURL(zip);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    message.textContent = hint;
  } catch { message.textContent = failed; }
  finally { stage.inert = false; download.disabled = false; download.focus({ preventScroll: true }); }
};

const params = new URLSearchParams(location.hash.slice(1));
const asset = params.get('file');
render();
if (asset && !/[\\?#:]/.test(asset) && !asset.split('/').some(s => !s || s === '..' || s === '.') && /\.(svg|png)$/i.test(asset)) {
  const folder = /\.png$/i.test(asset) ? 'pngs' : 'svgs';
  load('/assets/logos/' + folder + '/' + asset.split('/').map(encodeURIComponent).join('/'), params.get('name'));
} else load('/tools/favicon-generator/spark.svg', 'Nova');
