// A press kit often covers many products. Use explicit domain tags first,
// and never let the order of the catalogue decide an ambiguous match.
function finderIndex(entries) {
  const best = new Map();
  const products = [];
  const key = name => (name || '').toLowerCase().replace(/[^a-z0-9а-яё]/g,'');
  const hostOf = raw => {
    try { return new URL(raw).hostname.replace(/^www\./,''); } catch { return ''; }
  };
  const asset = item => {
    const url = item?.svgUrl || item?.pngUrl;
    if (url && /^https:\/\/trace-logos\.ru\/assets\/logos\/.+\.(svg|png)$/.test(url) && !url.endsWith('/placeholder.svg')) {
      return url.slice('https://trace-logos.ru'.length);
    }
  };
  for (const entry of entries) {
    if (entry.comingSoon || entry.finder === false) continue;
    const variants = (entry.variants || []).filter(v => v.finder !== false);
    const full = variants.find(v => v.type === 'full' && !v.finderPath);
    const paths = [...new Set([asset(entry), asset(full)].filter(Boolean))];
    if (!paths.length) continue;
    const tags = entry.tags.toLowerCase().split(/[\s,;]+/);
    const domains = new Set(tags.filter(t=>/^[а-яёa-z0-9-]+(?:\.[а-яёa-z0-9-]+)*\.[а-яёa-z]{2,}$/.test(t))
      .map(t=>hostOf('https://'+t)));
    const brand = hostOf(entry.brandUrl);
    // A product can live inside its parent brand's card. Only use explicitly
    // assigned paths and unambiguous pairs, never infer routes from filenames.
    const pairs = new Map();
    for (const variant of variants) {
      const route = variant.finderPath;
      if (!brand || !route || !/^(?:\/[a-z0-9_-]+)+$/.test(route)) continue;
      const file = asset(variant);
      if (!file) continue;
      if (!pairs.has(route)) pairs.set(route, [new Set(), new Set()]);
      pairs.get(route)[variant.wide ? 1 : 0].add(file);
    }
    for (const [route, [marks, wordmarks]] of pairs) {
      if (marks.size !== 1 || wordmarks.size !== 1) continue;
      const [mark] = marks, [wordmark] = wordmarks;
      if (mark !== wordmark) products.push({host:brand, route, paths:[mark, wordmark]});
    }
    const brandPath = brand ? new URL(entry.brandUrl).pathname : '/';
    const main = brand.replace(/^(?:brand|press|about|branding|media|brands|newsroom|brandcenter|brandbook)\.(?=[^.]+\.)/,'');
    const names = [entry.name,entry.name_en,entry.alt_name,paths[0].split('/').pop().split('.')[0]].map(key);
    // A brand guide or news article isn't a product URL. Only use a path
    // whose last segment identifies the product itself.
    const route = brandPath.toLowerCase().replace(/\/+$/, '');
    const leaf = key(route.split('/').pop());
    if (leaf && /^([/][a-z0-9_-]+)+$/.test(route) &&
        (names.includes(leaf) || names.includes(key(brand.split('.')[0])+leaf))) {
      products.push({host:brand, route, paths});
    }
    function consider(host,score) {
      if (!host || !host.includes('.')) return;
      const prev = best.get(host);
      if (!prev || score > prev.score) best.set(host,{score,paths});
      else if (prev.score === score && prev.paths?.[0] !== paths[0]) prev.paths = null;
    }
    for (const host of new Set([...domains,brand,main])) {
      if (!host) continue;
      const stem = key(host.split('.')[0]);
      const direct = names.includes(stem) || names.includes(key(host));
      const tagged = domains.has(host);
      // A product's official page can live below its parent company's domain.
      // A broad company-name tag does not establish ownership of the root.
      const generalPage = /^\/(?:(?:(?:ru|en|de|es|fr|pt|it|ja|ko|zh|nl|pl|tr|uk|ar|sv|fi|no|da|cs|he|id|vi|th)(?:[-_][a-z]{2})?|about|press|media|brand|branding|brandbook|home|main)(?:\/|$)|index(?:_[a-z]{2})?\.html?$|$)/i.test(brandPath)
        || /\/(?:brand-guidelines|brand-assets|brandbook|design)(?:\/|$)/i.test(brandPath);
      if ((host === brand || host === main) && !direct && !generalPage) continue;
      if (!direct && main.endsWith('.'+host)) continue;
      if (direct) consider(host,tagged ? 100 : 90);
      else if (tagged && host.split('.').length === 3 && names.includes(key(host.split('.')[1])+stem)) consider(host,88);
      else if (tags.includes(stem) && stem.length >= 2) consider(host,tagged ? 85 : 75);
      else if (tagged && (host !== brand || new URL(entry.brandUrl).pathname === '/' || host.split('.').length > 2)) consider(host,70);
      else if (host === brand && !domains.size && new URL(entry.brandUrl).pathname === '/') consider(host,50);
    }
  }
  // The bank and its brand portal have different registered domains.
  if (best.get('sber.ru')?.paths) best.set('sberbank.ru',best.get('sber.ru'));
  // Notion uses both its original domain and its current marketing domain.
  const notion = best.get('notion.com')?.paths ? best.get('notion.com') : best.get('notion.so');
  if (notion?.paths) {
    best.set('notion.com',notion);
    best.set('notion.so',notion);
  }
  const index = Object.fromEntries([...best].filter(([,v])=>v.paths).map(([domain,v])=>[domain,v.paths]));
  // A product can also be reached as a section of its parent's site.
  // Store paths alongside domains so one cached lookup covers both.
  for (const [domain, files] of Object.entries(index)) {
    const [label, ...rest] = domain.split('.');
    const host = rest.join('.');
    if (!index[host] || /^(?:about|brand|branding|press|media|newsroom|www|mobile|m)$/.test(label)) continue;
    products.push({host, route:'/'+label, paths:files});
  }
  for (const {host, route, paths} of products) {
    if (!index[host] || index[host][0] === paths[0]) continue;
    const address = host+route;
    // Keep an ambiguous prefix explicit so it cannot inherit the parent logo.
    if (!Object.hasOwn(index,address)) index[address] = paths;
    else if (index[address]?.[0] !== paths[0]) index[address] = null;
  }
  return index;
}

module.exports = { finderIndex };
