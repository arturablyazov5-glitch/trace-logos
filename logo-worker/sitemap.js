import {load,publicUrl} from './network.js';

export function pagePriority(link) {
  if (link.search || link.pathname.length > 512) return 0;
  let path;
  try { path = decodeURIComponent(link.pathname); } catch { return 0; }
  if (/partners?|customers?|clients?|products?|blog|reviews?|case-studies|sponsors?|партнер/i.test(path)) return 0;
  const slug = (path.split('/').filter(Boolean).pop() || '').replace(/\.html?$/i,'');
  if (/^(brand|branding|logos?|brand-assets|brand-kit|press-kit|press-brand|media-kit|brand-guidelines|brandbook|брендбук|логотипы?)$/i.test(slug)) return 4;
  if (/^(press|newsroom|media|press-center|пресс-центр)$/i.test(slug)) return 3;
  if (/^(about|about-us|company|o-kompanii|o-nas|о-нас|о-компании)$/i.test(slug)) return 2;
  return /^(contacts?|contact-us|kontakty|контакты)$/i.test(slug) ? 1 : 0;
}

// At most one map from robots, one index child and one destination page.
// A map is a source of hints only. Never follow it to a different origin.
export async function sitemapPage(base, request, signal, visited) {
  function local(raw) {
    const url = publicUrl(raw,base);
    if (url?.origin === base.origin && !url.search && !url.hash) return url;
  }
  async function read(url, robots=false) {
    const confined = (target,options) => {
      if (!local(target.href)) throw Error('unavailable');
      return request(target,options);
    };
    const response = await load(url,confined,signal,robots ? 64000 : 1500000,robots ? 'text/plain' : 'application/xml,text/xml');
    return new TextDecoder().decode(response.bytes);
  }
  const first = new URL('/sitemap.xml',base);
  let xml = await read(first).catch(()=>'');
  if (!/<(?:urlset|sitemapindex)\b/i.test(xml)) {
    const robots = await read(new URL('/robots.txt',base));
    const map = [...robots.matchAll(/^\s*Sitemap:\s*([^\s#]+)/gim)].map(m=>local(m[1])).find(u=>u && u.href!==first.href);
    if (!map) return;
    xml = await read(map);
  }
  for (let depth=0;depth<=1;depth++) {
    const index = /<sitemapindex\b/i.test(xml);
    if (!index && !/<urlset\b/i.test(xml)) return;
    let best, priority=0;
    for (const match of xml.matchAll(/<loc>\s*(?:<!\[CDATA\[)?([^<\s]{1,2048}?)\s*(?:\]\]>)?\s*<\/loc>/gi)) {
      const url = local(match[1]);
      if (!url || visited.has(url.href)) continue;
      const score = index ? (/page|main|general/i.test(url.pathname) ? 2 : 1) : pagePriority(url);
      if (score > priority) { best=url; priority=score; }
      if (priority === (index ? 2 : 4)) break;
    }
    if (!index || !best) return best;
    if (depth===0) xml=await read(best);
  }
}
