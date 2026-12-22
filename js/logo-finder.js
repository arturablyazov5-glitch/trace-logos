import { t } from './i18n.js';
import { applyLabels, LABELS, TOASTS } from './labels.js';
import { triggerConfetti } from './svg-utils.js';
import { formatFileSize, showToast } from './utils.js';
import { svgForFigma, downloadAsIco } from './export.js';
import { svgRawCache } from './color.js';
import { catalogRoute, normalize, displayAddress } from './logo-finder-route.js';
import { inspectPixels, distinct, previewKind } from './logo-finder-artwork.js';

const byId = id => document.getElementById('lf-' + id);
const text = key => t('finder.' + key);
const form = byId('form'), field = byId('url'), clear = byId('clear');
const submit = form.querySelector('[type=submit] span'), initialLabel = submit.textContent;
submit.parentNode.dataset.label = initialLabel;
const output = byId('output'), grid = byId('grid'), demo = byId('demo');
const status = byId('status'), message = byId('message'), theme = byId('theme');
const partial = byId('partial');
const cancel = byId('cancel'), errorPanel = byId('error');
const retry = byId('retry'), edit = byId('edit');
cancel.querySelector('span').textContent = text('cancel');
retry.querySelector('span').textContent = text('retry');
edit.textContent = text('edit');
const darkLabel = theme.textContent;
const local = ['127.0.0.1','localhost','[::1]'].includes(location.hostname);
const endpoint = local ? '/api/logo-finder' : 'https://logo-finder.tlgo.workers.dev/';
const feedbackEndpoint = 'https://wezryybxxwicysnbmhkz.supabase.co/functions/v1/suggest';
const types = {svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp',ico:'image/x-icon',gif:'image/gif'};
let active, manualDark;
let urls = [];

function element(tag, label, cls) {
  const el = document.createElement(tag);
  if (label) el.textContent = label;
  if (cls) el.className = cls;
  return el;
}

function preview(image) {
  const canvas = element('canvas');
  canvas.width=canvas.height=128;
  const scale=128/Math.max(image.naturalWidth,image.naturalHeight);
  const w=Math.max(1,Math.round(image.naturalWidth*scale)), h=Math.max(1,Math.round(image.naturalHeight*scale));
  const x=Math.floor((128-w)/2), y=Math.floor((128-h)/2);
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if (!ctx) return {visible:true,dark:false};
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(image,x,y,w,h);
  return {...inspectPixels(ctx.getImageData(x,y,w,h).data,w,h),pixels:ctx.getImageData(0,0,128,128).data};
}

function updateTheme() {
  const dark = !!grid.querySelector('.lf-art.lf-dark');
  theme.setAttribute('aria-pressed',String(dark));
  theme.textContent = dark ? text('light') : darkLabel;
}

let directory;
async function catalog(url, signal, parent, requirePair = false) {
  const exact = url.hostname.replace(/^www\./,'');
  // A cancelled search must not invalidate another search's catalogue.
  directory ??= fetch('/tools/logo-finder/domains.json',{signal:AbortSignal.timeout(5500),cache:'no-cache'})
    .then(r=>{ if (!r.ok) throw Error(); return r.json(); })
    .catch(()=>{ directory = null; return null; });
  const index = await directory;
  if (!index || signal.aborted) return;
  const matched = catalogRoute(index,url,parent);
  const files = matched && index[matched];
  if (!Array.isArray(files) || files.length < (requirePair ? 2 : 1) || signal.aborted) return;
  const timeout = AbortSignal.any([signal,AbortSignal.timeout(4500)]);
  const loaded = await Promise.allSettled(files.map(async (path, position) => {
    const response = await fetch(path,{signal:timeout});
    if (!response.ok) throw Error();
    const blob = await response.blob();
    const src = URL.createObjectURL(blob);
    const img = new Image();
    try {
      img.src = src;
      await img.decode();
      timeout.throwIfAborted();
      const rendered=preview(img);
      if (!rendered.visible) throw Error();
      urls.push(src);
      // finderIndex emits [primary, full]. Only a standalone asset needs
      // classification: a mark can contain a wide word on a square tile.
      const kind = files.length === 2 ? (position === 0 ? 'mark' : 'full') : previewKind({
        kind:img.naturalWidth/img.naturalHeight > 1.4 || /-full(?:_en)?\./.test(path) ? 'full' : 'mark',
        width:img.naturalWidth,height:img.naturalHeight,source:'catalog',...rendered
      });
      return {kind,
        width:img.naturalWidth,height:img.naturalHeight,source:'catalog',blob,catalogHost:matched===exact ? '' : matched,src,...rendered,
        url:new URL(path,'https://trace-logos.ru').href,format:path.split('.').pop()};
    } catch (error) { URL.revokeObjectURL(src); throw error; }
  }));
  const items=loaded.filter(r=>r.status==='fulfilled').map(r=>r.value);
  if (items.length) return {items};
}

async function search(url, signal) {
  try {
    const response = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({url:url.href}), signal, credentials:'omit', referrerPolicy:'no-referrer'});
    const result = await response.json();
    if (!response.ok || !Array.isArray(result.items)) return {error:result.error || 'unavailable'};
    if (!result.items.length && result.error) return {error:result.error,domain:result.domain};
    signal.throwIfAborted();
    if (result.items.length) status.textContent = text('checking');
    const files = await Promise.all(result.items.map(async item => {
      if (!Object.hasOwn(types,item.format)) return;
      const bytes = item.format === 'svg' ? item.data : Uint8Array.from(atob(item.data), c => c.charCodeAt(0));
      const blob = new Blob([bytes], {type:types[item.format]});
      const src = URL.createObjectURL(blob);
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        signal.throwIfAborted();
        const rendered=preview(image);
        // An animated GIF may start with a transparent frame. Preserve its original animation.
        if (!rendered.visible && item.format!=='gif') throw Error();
        urls.push(src);
        return {...item,src,blob,...rendered,kind:previewKind({...item,...rendered})};
      } catch { URL.revokeObjectURL(src); }
    }));
    return {domain:result.domain,parent:result.parent,items:files.filter(Boolean)};
  } catch { return {error:signal.aborted ? 'timeout' : 'unavailable'}; }
}

function download(filename, src) {
  const a = element('a');
  a.href = src;
  a.download = filename;
  return a;
}

async function png(item) {
  if (item.format === 'png') return item.blob;
  const img = new Image();
  img.src = item.src;
  await img.decode();
  const canvas = element('canvas');
  const fit = 2048 / Math.max(item.width,item.height);
  const scale = item.format==='svg' ? fit : Math.min(1,fit);
  canvas.width = Math.max(1,Math.round(item.width*scale));
  canvas.height = Math.max(1,Math.round(item.height*scale));
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise(resolve => canvas.toBlob(resolve));
  if (!blob) throw Error();
  return blob;
}

const exportsInUse = new Set();
function catalogActions(item, name, fallback) {
  const actions = byId('actions').content.firstElementChild.cloneNode(true);
  applyLabels(actions);
  const button = key=>actions.querySelector('[data-action="btn-'+key+'"]');
  const svg = item.format === 'svg';
  const square = item.kind==='mark' && Math.abs(item.width/item.height-1)<.05;
  const icon = square && item.format==='png';
  const figma = 'Finder/'+name;
  const on = (el,fn) => {
    el.onclick = async () => {
      try { await fn(); } catch { showToast(text('failed')); }
    };
  };
  function copied(el,notice) {
    if (!el.isConnected || el.disabled) return;
    const label = el.querySelector('span');
    const original = label.textContent;
    triggerConfetti(el);
    label.textContent = LABELS.copied;
    el.disabled = true;
    fallback.hidden = true;
    showToast(notice);
    setTimeout(()=>{
      label.textContent = original;
      el.disabled = false;
    },2000);
  }
  function copy(el,value,notice) {
    on(el,async()=>{
      try { await navigator.clipboard.writeText(value); }
      catch {
        fallback.value = value;
        fallback.setAttribute('aria-label',el.textContent.trim());
        fallback.hidden = false;
        fallback.select();
        return;
      }
      copied(el,notice);
    });
  }
  const original = button('download');
  original.classList.toggle('hidden',item.format==='png');
  original.querySelector('.btn-size').textContent = formatFileSize(item.blob.size);
  if (!svg) original.querySelector('[data-label]').textContent = text('download')+' '+item.format.toUpperCase();
  on(original,()=>download(name+'.'+item.format,item.src).click());
  button('copy').classList.toggle('hidden',!svg);
  button('copy-png').classList.toggle('hidden',svg);
  const raster = () => item.png ??= png(item);
  if (svg) {
    const copySvg = button('copy');
    copySvg.disabled = true;
    item.blob.text().then(raw=>{
      // Preserve an existing root ID without adding a duplicate XML attribute.
      const source = /^<svg\b[^>]*\sid=/.test(raw) ? raw : svgForFigma(raw,{figma},square);
      copy(copySvg,source,TOASTS.copiedSvg);
      copySvg.disabled = false;
    }).catch(()=>{ copySvg.hidden = true; });
  } else {
    const copyPng = button('copy-png');
    on(copyPng,async()=>{
      await navigator.clipboard.write([new ClipboardItem({'image/png':raster()})]);
      copied(copyPng,TOASTS.copiedPng);
    });
  }
  const pngButton = button('download-png');
  raster().then(blob=>{ pngButton.querySelector('.btn-size').textContent = formatFileSize(blob.size); })
    .catch(()=>{ item.png=null; });
  on(pngButton,async()=>{
    const src = URL.createObjectURL(await raster());
    download(name+'.png',src).click();
    setTimeout(()=>URL.revokeObjectURL(src),30000);
  });

  // Preserve the original for direct downloads. Use a rendered PNG for
  // formats whose encoders cannot represent embedded bitmaps in an SVG.
  async function asset() {
    const vector = svg && item.source!=='mixed';
    if (!vector && item.format!=='png' && !item.rasterSrc) {
      const blob = await raster();
      if (!actions.isConnected) throw Error();
      item.rasterSrc = URL.createObjectURL(blob);
      urls.push(item.rasterSrc);
    }
    const file = (item.rasterSrc || item.src)+'#/'+name+(vector?'.svg':'.png');
    exportsInUse.add(file);
    return {name,figma,file,isSquare:square};
  }
  button('download-ico').classList.toggle('hidden',!icon);
  button('download-icns').classList.toggle('hidden',!icon);
  on(button('download-ico'),async()=>downloadAsIco(await asset()));
  on(button('download-icns'),async()=> (await import('./icns.js')).openIcnsModal(await asset()));
  on(button('download-trigger'),async()=>{
    const {openDownloadModal} = await import('./download-modal.js');
    const logo = await asset();
    return openDownloadModal(logo,logo.file,square,item.dark);
  });
  if (item.url) {
    const link = element('button','','btn btn-secondary');
    link.append(button('copy').querySelector('svg').cloneNode(true),element('span',text('copy')));
    copy(link,item.url,text('copied'));
    actions.append(link);
  }
  return actions;
}

function description(item) {
  const format = item.format.toUpperCase();
  const source = text(item.source) + (item.catalogHost ? ' ('+item.catalogHost+')' : '');
  return [source, format, Math.round(item.width)+' × '+Math.round(item.height)];
}

function card(items, host) {
  const kind = items[0].kind;
  const section = element('article',null,'lf-card');
  const art = element('div',null,'lf-art'), image = element('img');
  const variants = element('nav'), title = element('h3',text(kind)), meta = element('p',null,'lf-meta');
  let actions = element('div');
  const fallback = element('input');
  fallback.readOnly = fallback.hidden = true;
  variants.setAttribute('aria-label',text(kind));
  image.alt = host + ' ' + text(kind);
  art.append(image);
  section.append(art,title,meta,variants,actions,fallback);
  function select(item) {
    image.src = item.src;
    art.classList.toggle('lf-dark',manualDark ?? item.dark);
    if (section.isConnected) updateTheme();
    fallback.hidden = true;
    message.textContent = '';
    meta.replaceChildren(...description(item).map(part=>element('span',part)));
    const next = catalogActions(item,host+'-'+kind,fallback);
    actions.replaceWith(next);
    actions = next;
    [...variants.children].forEach((el,i) => el.setAttribute('aria-pressed',String(items[i] === item)));
  }
  if (items.length > 1) items.forEach(item => {
    const button = element('button'), thumb = element('img');
    thumb.src = item.src;
    thumb.alt = '';
    button.title = description(item).join(', ');
    button.classList.toggle('lf-dark',item.dark);
    button.setAttribute('aria-label',button.title);
    button.append(thumb);
    button.onclick = () => select(item);
    variants.append(button);
  });
  select(items[0]);
  return section;
}

function busy(state) {
  form.setAttribute('aria-busy',String(state));
  submit.textContent = state ? text('searching') : initialLabel;
  submit.parentNode.disabled = state;
  cancel.hidden = !state;
  clear.hidden = state || !field.value;
  demo.classList.toggle('loading',state);
  demo.querySelector('.lf-browser span').textContent = state ? normalize(field.value).hostname : 'aviasales.ru';
  output.setAttribute('aria-busy',String(state));
}

function reset() {
  active?.abort();
  active = null;
  busy(false);
  urls.forEach(url=>URL.revokeObjectURL(url));
  urls = [];
  for (const file of exportsInUse) delete svgRawCache[file];
  exportsInUse.clear();
  grid.replaceChildren();
  manualDark = undefined;
  output.hidden = errorPanel.hidden = true;
  byId('report').onclick = null;
  byId('report').hidden = true;
  byId('report-status').textContent = '';
  demo.hidden = false;
  status.textContent = message.textContent = '';
  status.removeAttribute('data-error');
  status.classList.remove('lf-sr');
  field.removeAttribute('aria-invalid');
}

function showError(code) {
  const known = ['login','empty','limit','size','timeout','blocked','unavailable'];
  if (!known.includes(code)) code = 'unavailable';
  status.textContent = '';
  demo.hidden = true;
  byId('error-title').textContent = text(code);
  byId('reason').textContent = text(code+'Hint');
  retry.hidden = code === 'limit' || code === 'size';
  errorPanel.hidden = false;
  if (errorPanel.getBoundingClientRect().bottom > innerHeight && form.getBoundingClientRect().bottom > 0) {
    errorPanel.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
}

// Record a completed attempt once, even on a catalog hit. Never send the raw
// input, query string, fragment, credentials or long token-like path segments.
function recordSearch(url, result, started) {
  try {
    if (localStorage.getItem('tl_notrack') === '1' || new URLSearchParams(location.search).has('notrack')) return;
    const items = result.items || [];
    const path = url.pathname.split('/').map(segment =>
      /[a-z0-9_-]{32}|@|%40|%3[fF]|%23|[=;]/i.test(segment) ? '_' : segment).join('/');
    const finder = {
      address:(url.origin+path).slice(0,512),
      source:items[0]?.source === 'catalog' ? 'catalog' : 'site',
      result:result.error || (!items.length ? 'empty' : items.every(i=>i.kind === items[0].kind) ? items[0].kind : 'both'),
      duration_ms:Math.round(performance.now()-started)
    };
    const track = local ? '/api/logo-finder/history' : 'https://wezryybxxwicysnbmhkz.supabase.co/functions/v1/track';
    fetch(track,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({finder}),
      keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});
  } catch { /* Analytics must not block downloads. */ }
}

async function run() {
  reset();
  const url = normalize(field.value);
  if (!url) {
    status.dataset.error = '';
    status.textContent = text('invalid');
    field.setAttribute('aria-invalid','true');
    field.focus();
    return;
  }
  field.value = displayAddress(url);
  field.blur();
  const started = performance.now();
  const task = active = new AbortController();
  const signal = AbortSignal.any([task.signal,AbortSignal.timeout(32000)]);
  busy(true);
  let result;
  status.textContent = text('lookup');
  const match = await catalog(url,signal,undefined,true).catch(()=>null);
  if (new Set(match?.items.map(item=>item.kind)).size === 2) result = match;
  if (active !== task) return;
  if (!result) {
    status.textContent = text('loading');
    result = await search(url,signal);
  }
  if (active !== task) return;
  const found=result.items || [];
  const kinds=new Set(found.map(item=>item.kind));
  if (kinds.size<2 && (!result.error || ['timeout','unavailable'].includes(result.error)) && !signal.aborted) {
    status.textContent = text('lookup');
    const destination=result.domain && result.domain.replace(/^www\./,'')!==url.hostname.replace(/^www\./,'') ? new URL('https://'+result.domain+url.pathname) : url;
    const fallback=await catalog(destination,signal,result.parent).catch(()=>null);
    if (fallback) {
      const additions=found.length ? fallback.items.filter(item=>!kinds.has(item.kind) && !item.catalogHost) : fallback.items;
      if (additions.length) result={domain:result.domain,items:[...found,...additions]};
    }
  }
  if (active !== task) return;
  recordSearch(url,result,started);
  active = null;
  busy(false);
  const items = result.items || [];
  if (!items.length) {
    showError(result.error || 'empty');
    return;
  }
  const host = url.hostname.replace(/^www\./,'');
  for (const kind of ['mark','full']) {
    const choices = distinct(items.filter(item => item.kind === kind));
    if (choices.length) grid.append(card(choices,host));
  }
  updateTheme();
  const destination = result.domain?.replace(/^www\./,'');
  byId('domain').textContent = destination && destination !== host ? host+' → '+destination : host;
  const favicon = items.find(i=>i.source==='icon') || items.find(i=>i.kind==='mark');
  if (favicon) {
    const icon = element('img',null,favicon.dark ? 'lf-dark' : '');
    icon.src = favicon.src;
    icon.alt = '';
    byId('domain').prepend(icon);
  }
  output.hidden = false;
  offerReport(url);
  demo.hidden = true;
  const notice = grid.childElementCount === 1 ? text(items[0].kind === 'mark' ? 'markOnly' : 'fullOnly') : '';
  partial.hidden = !notice;
  partial.querySelector('span').textContent = notice;
  status.classList.add('lf-sr');
  status.textContent = notice ? host + '. ' + notice : text('found')+' '+host;
  message.textContent = '';
  if (output.getBoundingClientRect().bottom > innerHeight && form.getBoundingClientRect().bottom > 0) {
    output.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
}

theme.onclick = () => {
  manualDark = theme.getAttribute('aria-pressed') !== 'true';
  for (const art of grid.querySelectorAll('.lf-art')) art.classList.toggle('lf-dark',manualDark);
  updateTheme();
};
function offerReport(url) {
  const button = byId('report');
  const feedback = byId('report-status');
  button.hidden = false;
  button.disabled = false;
  button.textContent = text('report');
  feedback.textContent = '';
  button.onclick = async () => {
    const report = button.onclick;
    button.disabled = true;
    button.textContent = text('reportSending');
    feedback.textContent = '';
    const body = new FormData();
    body.set('brand', url.hostname);
    body.set('url', url.href);
    body.set('comment', 'Поиск по ссылке: парсер некорректно распознал логотип.');
    try {
      const response = await fetch(feedbackEndpoint, {method:'POST', body, signal:AbortSignal.timeout(12000)});
      if (!response.ok || !(await response.json()).ok) throw Error();
      if (button.onclick === report) {
        button.textContent = text('report');
        feedback.textContent = text('reportSent');
      }
    } catch {
      if (button.onclick !== report) return;
      button.disabled = false;
      button.textContent = text('report');
      feedback.textContent = text('reportFailed');
    }
  };
}
field.addEventListener('input',event=>{
  if (event.inputType === 'insertFromPaste') {
    const url = normalize(field.value);
    if (url) field.value = displayAddress(url);
  }
  reset();
});
cancel.onclick = () => { reset(); field.focus(); };
document.addEventListener('keydown', event=>{
  if (active && event.key === 'Escape') cancel.click();
});
retry.onclick = run;
edit.onclick = () => { reset(); field.focus(); field.select(); };
clear.onclick = () => { field.value = ''; reset(); field.focus(); };
form.onsubmit = event => {
  event.preventDefault();
  if (!active) run();
};
for (const button of document.querySelectorAll('.lf-try button')) {
  button.onclick = () => { field.value = button.dataset.domain; run(); };
}

// Only start a lookup for an address explicitly submitted in this tab.
if (location.hash === '#from-catalog') {
  history.replaceState(history.state, '', location.pathname + location.search);
  let address;
  try {
    address = sessionStorage.getItem('tl:finder');
    sessionStorage.removeItem('tl:finder');
  } catch { /* The form still works without storage. */ }
  if (address) {
    field.value = address;
    run();
  }
} else if (location.hash.startsWith('#website=')) {
  field.value = new URLSearchParams(location.hash.slice(1)).get('website');
  history.replaceState(history.state, '', location.pathname + location.search);
  field.focus();
}
