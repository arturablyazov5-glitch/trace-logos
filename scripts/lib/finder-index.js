// A press kit often covers many products. Use explicit domain tags first,
// and never let the order of the catalogue decide an ambiguous match.
// Alternate hosts share the same brand and product routes, never an arbitrary
// registrable domain. A more specific catalogue entry always wins.
const aliases = {
  'sberbank.ru':'sber.ru', 'notion.com':'notion.so', 'vk.ru':'vk.com',
  'threads.com':'threads.net', 'web.telegram.org':'telegram.org',
  'web.whatsapp.com':'whatsapp.com', 'api.whatsapp.com':'whatsapp.com',
  'twitter.com':'x.com', 'gmail.com':'mail.google.com',
};

// A channel URL identifies the messenger unless the catalogue explicitly
// names that channel. These hosts do not share the main site's product paths.
const channels = {
  't.me':'telegram.org', 'telegram.me':'telegram.org',
  'wa.me':'whatsapp.com', 'youtu.be':'youtube.com',
};

// Verified service addresses for ambiguous tags and shared brand kits.
// Keys are catalogue IDs. Missing/unpublished entries cannot add routes.
const addresses = {
  ...require('./finder-addresses.json'),
  'b2b/jira':['atlassian.com/software/jira','jira.com'],
  'dev/atlassian':['atlassian.design'],
  'social/odnoklassniki':['ok.ru'],
  'bank/psb':['psbank.ru'],
  'bank/sber':['brand.sber.ru'],
  'developers/domrf':['xn--d1aqf.xn--p1ai'],
  'education/litrespublisher':['publishers.litres.ru'],
  'game/roblox':['newsroom.roblox.com'],
  'search/yandexneirosearch':['ya.ru/neuro-search'],
  'docs/konturextern':['kontur.ru/extern'],
  'assistant/yandextalk':['inclusion.yandex.ru/talk'],
  'pay/сберчаевые':['sberbank.ru/ru/s_m_business/nbs/sbertips'],
  'market/scott':['scott-sports.com'],
  'travel/pegasusairlines':['flypgs.com'],
  'tech/karcher':['kaercher.com'],
  'car/zil':['amo-zil.ru'],
  'car/mitsubishi':['mitsubishi-motors.com'],
  'game/freefire':['ff.garena.com'],
  'music/vdnh':['vdnh.ru/events'],
  'music/djay':['algoriddim.com/djay-pro'],
  'game/skychildrenoflight':['thatgamecompany.com/sky'],
  'office/googledocs':['docs.google.com/document'],
  'office/googlesheets':['docs.google.com/spreadsheets'],
  'office/googleslides':['docs.google.com/presentation'],
  'office/googleforms':['docs.google.com/forms'],
};

function finderIndex(entries, audit) {
  const best = new Map();
  const products = [];
  const extras = new Map();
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
    // Send only a link for each primary that has additional artwork.
    // Product-specific variants do not belong to the parent brand.
    const page = entry.url?.replace(/^https:\/\/trace-logos\.ru/, '');
    if (/^\/logos\/[^/?#]+\/[^/?#]+\/$/.test(page)) {
      const seen = new Set(paths);
      for (const variant of variants) {
        const file = asset(variant);
        if (!file || variant.finderPath || seen.has(file)) continue;
        seen.add(file);
        const wide = variant.wide || ['full','full_en'].includes(variant.type);
        const primary = wide && paths[1] || paths[0];
        if (!extras.has(paths)) extras.set(paths, {links:{}, files:[]});
        const extra = extras.get(paths);
        extra.links[primary] = page;
        extra.files.push(file);
      }
    }
    const tags = entry.tags.toLowerCase().split(/[\s,;]+/);
    const domains = new Set(tags.filter(t=>/^[а-яёa-z0-9-]+(?:\.[а-яёa-z0-9-]+)*\.[а-яёa-z]{2,}$/.test(t))
      // Exclude file extensions, transliterated TLDs and a shared publisher alias.
      .filter(t=>!/[.](?:js|svg|png|jpg|webp|rf|ру|система|медиа)$/.test(t) && t!=='savage.com')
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
      const [mark] = marks, [wordmark] = wordmarks;
      const complete = marks.size === 1 && wordmarks.size === 1 && mark !== wordmark;
      products.push({host:brand, route, paths:complete ? [mark, wordmark] : null});
    }
    const brandPath = brand ? new URL(entry.brandUrl).pathname : '/';
    const main = brand.replace(/^(?:brand|press|about|branding|media|brands|newsroom|brandcenter|brandbook)\.(?=[^.]+\.)/,'');
    const names = [entry.name,entry.name_en,entry.alt_name,paths[0].split('/').pop().split('.')[0]].map(key);
    // A brand guide or news article isn't a product URL. Only use a path
    // whose last segment identifies the product itself.
    const route = brandPath.toLowerCase().replace(/\/+$/, '');
    const leaf = key(route.split('/').pop());
    if (channels[brand] && /^\/(?:s\/)?[a-z][a-z0-9_]{3,31}$/.test(route)) {
      const handle = route.replace(/^\/s\//,'/');
      for (const [host,service] of Object.entries(channels)) {
        if (service===channels[brand]) products.push({host,route:handle,paths});
      }
    } else if (leaf && /^([/][a-z0-9_-]+)+$/.test(route) &&
        (names.includes(leaf) || names.includes(key(brand.split('.')[0])+leaf))) {
      products.push({host:brand, route, paths});
    }
    function consider(host,score) {
      if (!host || !host.includes('.')) return;
      const prev = best.get(host);
      if (!prev || score > prev.score) best.set(host,{score,paths});
      else if (prev.score === score && prev.paths?.[0] !== paths[0]) prev.paths = null;
    }
    const id = entry.url?.split('/logos/')[1]?.replace(/\/$/,'');
    for (const address of addresses[id] || []) consider(address,110);
    for (const host of new Set([...domains,brand,main])) {
      if (!host || channels[host]) continue;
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
      else if (tagged && host===brand && /^\/(?:about|media|press|brandbook)(?:\/|$)/i.test(brandPath)) consider(host,70);
      else if (tagged && host.split('.').length === 3 && names.includes(key(host.split('.')[1])+stem)) consider(host,88);
      else if (tags.includes(stem) && stem.length >= 2) consider(host,tagged ? 85 : 75);
      else if (tagged && (host !== brand || new URL(entry.brandUrl).pathname === '/' || host.split('.').length > 2)) consider(host,70);
      else if (host === brand && !domains.size && new URL(entry.brandUrl).pathname === '/') consider(host,50);
    }
  }
  const index = Object.fromEntries([...best].filter(([,v])=>v.paths).map(([domain,v])=>[domain,v.paths]));
  // A product can also be reached as a section of its parent's site.
  // Store paths alongside domains so one cached lookup covers both.
  for (const [domain, files] of Object.entries(index)) {
    if (domain.includes('/')) continue;
    const [label, ...rest] = domain.split('.');
    const host = rest.join('.');
    if (!index[host] || /^(?:about|brand|branding|press|media|newsroom|www|mobile|m)$/.test(label)) continue;
    products.push({host, route:'/'+label, paths:files});
  }
  for (const {host, route, paths} of products) {
    if (index[host]?.[0] === paths?.[0]) continue;
    const address = host+route;
    // Keep an ambiguous prefix explicit so it cannot inherit the parent logo.
    if (!Object.hasOwn(index,address)) index[address] = paths;
    else if (index[address]?.[0] !== paths?.[0]) index[address] = null;
  }
  for (const [alias, canonical] of Object.entries(aliases)) {
    if (!index[canonical] || best.has(alias)) continue;
    index[alias] = index[canonical];
    for (const route of Object.keys(index)) {
      if (!route.startsWith(canonical+'/')) continue;
      const alternate = alias+route.slice(canonical.length);
      if (!Object.hasOwn(index,alternate)) index[alternate] = index[route];
    }
  }
  const channelHosts = [];
  for (const [host,service] of Object.entries(channels)) {
    if (!index[service]) continue;
    index[host] = index[service];
    channelHosts.push(host);
  }
  const more = {};
  const alternatives = new Set();
  for (const paths of Object.values(index)) {
    const extra = extras.get(paths);
    if (!extra) continue;
    Object.assign(more,extra.links);
    if (audit) for (const file of extra.files) alternatives.add(file);
  }
  if (audit) {
    audit.alternatives = [...alternatives];
    audit.conflicts = [...best].filter(([,v])=>!v.paths).map(([host])=>host)
      .concat(Object.keys(index).filter(key=>index[key]===null));
  }
  if (channelHosts.length) index.$channels = channelHosts;
  if (Object.keys(more).length) index.$more = more;
  return index;
}

module.exports = { finderIndex };
