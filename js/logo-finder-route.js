// Multi-product domains only inherit their parent on ordinary company pages.
const companySection = /^(?:search|prices?|pricing|plans|tariffs?|about(?:-us)?|company|contacts?|careers?|blog|news|press|support|help|faq|docs|developers?|legal|privacy|terms|home|index\.html?|catalog(?:ue)?|products?|articles?|category|shop|store|cart|orders?)$/;
const locale = /^(?:ru|en|de|es|fr|it|nl|uk|ja|ko|pt|pl|tr|br|zh|[a-z]{2}-[a-z]{2})$/;
const dashboard = /^(?:www\.)?dash(?:board)?\.(?=[^.]+\.)/;
const platforms = new Set(['github.com','gitlab.com','github.io','notion.site','wordpress.com','wixsite.com','blogspot.com','medium.com','sites.google.com','vercel.app','netlify.app','pages.dev']);
const social = new Set(['vk.com','vk.ru','x.com','twitter.com','instagram.com','facebook.com','youtube.com','threads.net','threads.com','ok.ru','tiktok.com','whatsapp.com','api.whatsapp.com','web.whatsapp.com','vk.me']);
const assetPath = /\.(?:svgz?|png|jpe?g|gif|webp|ico|avif|pdf|zip|xml|json|css|js|mp4|webm|woff2?)\/?$/i;

// Keep personal links out of worker requests, analytics and error reports,
// even while the local domain index is unavailable.
export function publicAddress(url, matched) {
  // An inherited dashboard match can fill missing artwork from the public
  // brand site. Never send account paths, even when the index is offline.
  if (dashboard.test(url.hostname) && matched === url.hostname.replace(dashboard,'')) {
    const root = new URL('/',url);
    root.hostname = matched;
    return root;
  }
  const route = matched?.split('/').slice(1).join('/');
  if (matched) return new URL(route ? '/'+route+'/' : '/',url);
  const host = url.hostname.replace(/^(?:www|m|mobile)\./,'');
  if (social.has(host) || ['t.me','telegram.me','wa.me','youtu.be','web.telegram.org'].includes(host)) return new URL('/',url);
  let path;
  try { path = decodeURIComponent(url.pathname); } catch { return new URL('/',url); }
  if (dashboard.test(url.hostname) && !assetPath.test(path)) return new URL('/',url);
  if (/^\/(?:\+|joinchat\/|c\/\d+|invite\/)/i.test(path)) return new URL('/',url);
  if (/^(?:mail|drive|docs|calendar|accounts|inbox|chat)\./i.test(url.hostname) ||
      /\/(?:im|convo|inbox|messages|mail|direct|document|spreadsheets|presentation|folders|account|dashboard|private)(?:\/|$)/i.test(path)) {
    return new URL('/',url);
  }
  if (!assetPath.test(path) && /^\/(?:design|file|board|proto|slides)\/[^/]+/i.test(path)) return new URL('/',url);
  return url;
}

export function catalogRoute(index, url, parent) {
  const exact = url.hostname.replace(/^www\./,'');
  const [prefix,...rest] = exact.split('.');
  const base = !index[exact] && rest.length >= 2 && (locale.test(prefix) || /^(m|mobile)$/.test(prefix))
    ? rest.join('.') : exact;
  const singleBrand = host => index[host] && !platforms.has(host) && !social.has(host) &&
    !Object.keys(index).some(key => key.startsWith(host+'/') || key.endsWith('.'+host) && index[key]?.[0] !== index[host][0]);
  let host = base;
  if (!index[host] && !Object.keys(index).some(key=>key.startsWith(host+'/'))) {
    const alias = dashboard.test(base) ? base.replace(dashboard,'')
      : base.replace(/^(?:developers?|hd|www\d+|amp|web|touch|desktop|beta|static|cdn)\./,'');
    if (alias !== base && singleBrand(alias)) host = alias;
    else if (parent && exact.endsWith('.'+parent) && singleBrand(parent)) host = parent;
    else return;
  }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname).toLowerCase(); } catch { return; }
  const path = pathname.split('/').filter(Boolean);
  if (path.length > 128) return;
  if (platforms.has(host) && host !== exact) return;
  if (assetPath.test(pathname)) return;

  // Prefer the longest whole-segment match. A null entry means conflicting
  // catalogue records, so even a less specific match would be unreliable.
  function product(parts) {
    if (!parts.length) return;
    for (let i=parts.length; i>0; i--) {
      const key = host+'/'+parts.slice(0,i).join('/');
      if (Object.hasOwn(index,key)) return key;
    }
  }
  if (index.$channels?.includes(host)) {
    // Public channel previews add /s/ before the same username.
    if (path[0]==='s') path.shift();
    const channel = product(path);
    if (channel) return index[channel] ? channel : undefined;
    return host;
  }
  // Storefront and title vary by country. Only the numeric app ID is stable.
  if (host==='apps.apple.com') {
    const app = pathname.match(/^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?(id\d+)\/?$/);
    if (app) return product(['app',app[1]]);
  }
  let key = product(path);
  if (!key && !platforms.has(host) && !social.has(host) && locale.test(path[0])) {
    path.shift();
    key = product(path);
  }
  if (key) return index[key] ? key : undefined;
  if (!index[host]) return;
  if (!path.length) return host;
  if (platforms.has(host)) return;
  // The host identifies the network on profile pages as well as posts.
  // Explicit products above take precedence over this default.
  if (social.has(host)) return host;
  if (companySection.test(path[0]) || singleBrand(host)) return host;
}

export function normalize(input) {
  const value = input.trim();
  if (!value || /\s|\\/.test(value) || (/^[a-z][\w+.-]*:/i.test(value) && !/^https?:\/\//i.test(value))) return;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (url.port || url.username || url.password || !/^[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z][a-z\d-]+$/i.test(url.hostname)
        || /\.(local|internal|localhost|test|invalid)$/i.test(url.hostname)) return;
    url.search = url.hash = '';
    return url;
  } catch { return; }
}

export function displayAddress(url) {
  return (url.protocol === 'https:' ? '' : 'http://') + url.host + (url.pathname === '/' ? '' : url.pathname);
}
