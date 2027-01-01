import { getLang, isEnglishFallback, localizeSitePath } from './i18n.js';

const seoPageExistsCache = new Map();

let _urlMapPromise = null;
function loadUrlMap() {
  if (!_urlMapPromise) {
    const base = repoBase().replace(/\/(?:en|es|pt-br)$/, '');
    _urlMapPromise = fetch(base + '/emoji/_url-map.json')
      .then(r => r.ok ? r.json() : {})
      .catch(() => ({}));
  }
  return _urlMapPromise;
}

export function slugifyPathPart(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

function repoBase() {
  const m = location.pathname.match(/^(.*?)\/(?:logos|icons|emoji)\//);
  return m ? m[1] : '';
}

export function seoPageUrlForItem(item) {
  const parts = (item.figma || '').split('/').map(part => slugifyPathPart(part)).filter(Boolean);
  if (parts[0] !== 'icon' || parts.length < 3) return '';
  const path = `/logos/${parts.slice(1).join('/')}/`;
  return ['es', 'pt-br'].includes(getLang()) ? localizeSitePath(path) : repoBase() + path;
}

async function seoPageExists(url) {
  if (!url) return false;
  if (!seoPageExistsCache.has(url)) {
    const p = fetch(url, { method: 'HEAD' })
      .then(r => r.ok)
      .catch(() => { seoPageExistsCache.delete(url); return false; });
    seoPageExistsCache.set(url, p);
  }
  return seoPageExistsCache.get(url);
}

export async function updateSeoPageLink(item, activeCardRef) {
  const pageLinkEl = document.getElementById('detail-page-link');
  const btnPageLink = document.getElementById('btn-page-link');

  if (!pageLinkEl || !btnPageLink) return;
  pageLinkEl.classList.add('hidden');
  btnPageLink.removeAttribute('hreflang');
  delete btnPageLink.dataset.fallbackLanguage;

  const figmaParts = (item.figma || '').split('/').map(slugifyPathPart).filter(Boolean);
  if (figmaParts[0] === 'emoji') {
    if (item.emojiHref && activeCardRef?.() === item) {
      btnPageLink.href = item.emojiHref;
      pageLinkEl.classList.remove('hidden');
      return;
    }
    const map = await loadUrlMap();
    const relUrl = map[item.file];
    if (!relUrl || activeCardRef?.() !== item) return;
    btnPageLink.href = ['es', 'pt-br'].includes(getLang()) ? localizeSitePath(relUrl) : repoBase() + relUrl;
    if (isEnglishFallback(btnPageLink.getAttribute('href'))) {
      btnPageLink.hreflang = 'en';
      btnPageLink.dataset.fallbackLanguage = 'EN';
    }
    pageLinkEl.classList.remove('hidden');
    return;
  }

  const pageUrl = seoPageUrlForItem(item);
  if (!pageUrl) return;

  const exists = (['es', 'pt-br'].includes(getLang()) && pageUrl.startsWith(`/${getLang()}/`)) || await seoPageExists(pageUrl);
  if (activeCardRef?.() !== item || !exists) return;

  btnPageLink.href = pageUrl;
  if (isEnglishFallback(pageUrl)) {
    btnPageLink.hreflang = 'en';
    btnPageLink.dataset.fallbackLanguage = 'EN';
  }
  pageLinkEl.classList.remove('hidden');
}
