// Only ordinary company sections can inherit the host's brand. An unfamiliar
// path may be a separate service, a hosted project or a direct asset.
const companySection = /^(?:search|prices?|pricing|plans|tariffs?|about(?:-us)?|company|contacts?|careers?|blog|news|press|support|help|faq|docs|developers?|legal|privacy|terms|home|index\.html?)$/;
const locale = /^(?:ru|en|de|es|fr|it|nl|uk|ja|ko|pt|pl|tr|br|zh|[a-z]{2}-[a-z]{2})$/;
const platforms = new Set(['github.com','gitlab.com','github.io','notion.site','wordpress.com','wixsite.com','blogspot.com','vk.com','youtube.com','medium.com','t.me']);

export function catalogRoute(index, url, parent) {
  const exact = url.hostname.replace(/^www\./,'');
  const [prefix,...rest] = exact.split('.');
  const base = !index[exact] && rest.length >= 2 && (locale.test(prefix) || /^(m|mobile)$/.test(prefix))
    ? rest.join('.') : exact;
  const singleBrand = host => index[host] && !platforms.has(host) &&
    !Object.keys(index).some(key => key.endsWith('.'+host) && index[key]?.[0] !== index[host][0]);
  let host = base;
  if (!index[host]) {
    const alias = base.replace(/^(?:developers?|hd|www\d+|amp|web|touch|desktop|beta|static|cdn)\./,'');
    if (alias !== base && singleBrand(alias)) host = alias;
    else if (parent && exact.endsWith('.'+parent) && singleBrand(parent)) host = parent;
    else return;
  }
  const path = url.pathname.toLowerCase().split('/').filter(Boolean);
  if (platforms.has(host) && host !== exact) return;
  if (/\.(?:svg|png|jpe?g|gif|webp|ico|pdf)$/.test(path.at(-1))) return;

  // Prefer the longest whole-segment match. A null entry means conflicting
  // catalogue records, so even a less specific match would be unreliable.
  function product(parts) {
    if (!parts.length) return;
    const address = host+'/'+parts.join('/')+'/';
    let best;
    for (const key of Object.keys(index)) {
      if (key.length > host.length && address.startsWith(key+'/') && (!best || key.length > best.length)) best = key;
    }
    return best;
  }
  let key = product(path);
  if (!key && locale.test(path[0])) {
    path.shift();
    key = product(path);
  }
  if (key) return index[key] ? key : undefined;
  if (!path.length || (!platforms.has(host) && companySection.test(path[0]))) return host;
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
