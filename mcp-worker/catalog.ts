import { stripSearchPunctuation, switchLayout, tokenizeQuery } from '../js/search-terms.js';
import { logoAliases, logoKey, logoQuery, logoScore } from '../js/logo-search.js';

export const SITE = 'https://trace-logos.ru';

interface Variant {
  label?: string;
  labelEn?: string;
  type?: string;
  wide?: boolean;
  svgUrl?: string | null;
  pngUrl?: string | null;
}

type Kind = 'logo' | 'emoji';

interface Entry extends Variant {
  name: string;
  name_en?: string;
  alt_name?: string;
  alt_name_en?: string;
  tags?: string;
  popularity?: number;
  url: string;
  categorySlug?: string;
  categoryName?: string;
  brandUrl?: string;
  ecosystem?: string;
  comingSoon?: boolean;
  variants?: Variant[];
  macos_styles?: { dark?: string; light?: string };
}

export interface Asset extends Entry {
  id: string;
  kind: Kind;
  nameKeys: string[];
  keywords?: string;
  searchKey?: ReturnType<typeof logoKey>;
  searchMetadata?: string[];
}

const normalize = (value: string) => stripSearchPunctuation(value.normalize('NFKC').toLowerCase()
  .replaceAll('ё', 'е').replace(/[‐‑‒–—]/g, '-').replace(/[«»“”"]/g, '').replace(/\s+/g, ' ')).trim();
function domainOf(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    if (url.protocol === 'https:' && url.hostname.includes('.')) return url.hostname.replace(/^www\./, '');
  } catch { /* No usable domain. */ }
}

const domainTag = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i;

function nameDomains(entry: Entry, kind: Kind) {
  if (kind !== 'logo') return [];
  const official = domainOf(entry.brandUrl);
  const tags = (entry.tags ?? '').split(/\s+/).filter(tag => domainTag.test(tag));
  return [...(official ? [official] : []), ...tags.map(tag => tag.replace(/^www\./i, ''))].map(normalize);
}
function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 5 || b.length < 5) return false;
  if (a.length > b.length) return oneEdit(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function assetNames(entry: Entry) {
  return [entry.name, entry.name_en, entry.alt_name, entry.alt_name_en]
    .filter((name): name is string => Boolean(name));
}

function keywordsOf(asset: Asset) {
  return asset.keywords ??= normalize([...assetNames(asset), asset.tags, asset.ecosystem,
    asset.categoryName, asset.id.split('/').at(-1)].filter(Boolean).join(' '));
}

export function assetUrl(value: string | null | undefined, format: 'svg' | 'png') {
  if (!value) return undefined;
  if (!URL.canParse(value, SITE)) return undefined;
  const url = new URL(value, SITE);
  const pattern = format === 'svg'
    ? /^\/assets\/(?:logos|emoji)\/svgs\/.+\.svg$/i
    : /^\/assets\/(?:logos\/(?:pngs|search)|emoji\/pngs)\/.+\.png$/i;
  if (url.origin === SITE && !url.username && !url.password && !url.search && !url.hash &&
      !/%(?:2f|5c)/i.test(url.pathname) && pattern.test(url.pathname)) return url.href;
}

function files(variant: Variant) {
  const svg = assetUrl(variant.svgUrl, 'svg');
  const generatedPng = svg?.includes('/assets/logos/svgs/')
    ? svg.replace('/svgs/', '/search/').replace(/\.svg$/i, '.png')
    : undefined;
  // The legacy logo feed may put a separate PNG variant next to the original SVG.
  const png = generatedPng ?? assetUrl(variant.pngUrl, 'png');
  return { ...(svg && { svg }), ...(png && { png }) };
}

function explicitColorTreatment(variant: Variant) {
  const label = normalize(variant.labelEn || variant.label || '');
  if (/^(white|белый|белая)$/.test(label)) return 'white';
  if (/^(black|черный|черная)$/.test(label)) return 'black';
  if (/^(monochrome|монохром)$/.test(label)) return 'monochrome';
}

function variantMetadata(variant: Variant) {
  const label = normalize(variant.labelEn || variant.label || '');
  const horizontal = variant.wide === true || variant.type === 'full' || variant.type === 'full_en';
  return {
    ...(horizontal && { layout: 'horizontal' }),
    ...(/^(old|previous|historic|historical)( logo| version)?$|^стар(ый логотип|ая версия)$/.test(label) && { versionStatus: 'historical' }),
    colorTreatment: explicitColorTreatment(variant),
  };
}

export function variants(asset: Asset) {
  const primaryFile = asset.svgUrl || asset.pngUrl || '';
  const primary = { id: 'original', ...files(asset),
    ...(asset.kind === 'logo' && /-full\.(svg|png)$/i.test(primaryFile) && { layout: 'horizontal' }) };
  const additional = (asset.variants ?? []).map((variant, index) => ({
    id: `variant-${index + 1}`, label: variant.label, labelEn: variant.labelEn, type: variant.type, wide: variant.wide,
    ...variantMetadata(variant), ...files(variant),
  }));
  const themes = (['dark', 'light'] as const).flatMap(theme => {
    const png = assetUrl(asset.macos_styles?.[theme], 'png');
    return png ? [{ id: `macos-${theme}`, label: `macOS (${theme})`, theme, png }] : [];
  });
  return [primary, ...additional, ...themes].filter(variant => 'svg' in variant || 'png' in variant);
}

interface Catalog {
  expires: number;
  items: Asset[];
  byId: Map<string, Asset>;
  byName: Map<string, Asset[]>;
}

const cached = new Map<Kind, Catalog>();

export async function catalogCounts() {
  const [logos, emoji] = await Promise.all([catalog('logo'), catalog('emoji')]);
  const categories = (entries: Catalog) => {
    const groups = new Map<string, { slug: string; name: string; count: number }>();
    for (const asset of entries.byId.values()) {
      if (!asset.categorySlug) continue;
      const group = groups.get(asset.categorySlug);
      if (group) group.count++;
      else groups.set(asset.categorySlug, { slug: asset.categorySlug, name: asset.categoryName ?? asset.categorySlug, count: 1 });
    }
    return [...groups.values()];
  };
  return { logos: logos.byId.size, emoji: emoji.byId.size, total: logos.byId.size + emoji.byId.size,
    categories: { logos: categories(logos), emoji: categories(emoji) } };
}

export async function catalog(kind: Kind): Promise<Catalog> {
  const current = cached.get(kind);
  if (current && current.expires > Date.now()) return current;
  const key = kind === 'logo' ? 'logos' : 'emoji';
  try {
    const response = await fetch(`${SITE}/${key}.json`, {
      redirect: 'manual', signal: AbortSignal.timeout(6000),
      cf: { cacheEverything: true, cacheTtlByStatus: { '200': 300, '400-599': 0 } },
    });
    if (!response.ok) throw new Error('Catalog unavailable');
    const data = await response.json<Record<typeof key, Entry[]>>();
    const items: Asset[] = [];
    const byId = new Map<string, Asset>();
    const byName = new Map<string, Asset[]>();
    for (const record of data[key]) {
      let entry = record;
      if (entry.comingSoon || (!entry.svgUrl && !entry.pngUrl)) continue;
      const id = entry.url.slice(SITE.length + 1).replace(/\/$/, '');
      // Older public feeds label the card network's artwork as the wallet.
      if (id === 'logos/pay/mir' && entry.name === 'Мир Pay' && entry.svgUrl === SITE + '/assets/logos/svgs/mir.svg') {
        entry = { ...entry, name: 'Мир', name_en: 'Mir', tags: 'мир карта mir card нспк mironline.ru' };
      }
      const names = assetNames(entry).flatMap(name => [name, name.replace(/[-‐‑‒–—]+/g, ' ')]);
      const asset = {
        ...entry, id, kind,
        nameKeys: [...new Set([...names.map(normalize),
          ...(kind === 'logo' ? logoAliases(entry.name).map(normalize) : []),
          ...nameDomains(entry, kind),
          ...(kind === 'emoji' ? (entry.tags?.match(/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[#*0-9]\uFE0F?\u20E3)\S*/u) ?? []) : []),
        ])],
      };
      items.push(asset);
      if (!byId.has(id)) byId.set(id, asset);
      for (const name of asset.nameKeys) {
        const sameName = byName.get(name);
        if (sameName) sameName.push(asset);
        else byName.set(name, [asset]);
      }
    }
    if (!items.length) throw new Error('Empty catalog');
    const updated = { expires: Date.now() + 300_000, items, byId, byName };
    cached.set(kind, updated);
    return updated;
  } catch {
    if (current && current.expires + 3600_000 > Date.now()) return current;
    throw new Error('Catalog temporarily unavailable');
  }
}

function exactMatches(query: string, catalogs: Catalog[]) {
  const id = query.trim().replace(/\/$/, '');
  const ids = catalogs.flatMap(catalog => catalog.byId.get(id) ?? []);
  if (ids.length) return ids;
  // A dotted brand name (Яндекс.Деньги) may also parse as a hostname.
  // Keep all exact candidates if the two interpretations disagree.
  const key = normalize(query);
  const domain = domainOf(query);
  const keys = new Set([key, ...(domain ? [normalize(domain)] : [])]);
  const named = new Set(catalogs.flatMap(catalog =>
    [...keys].flatMap(name => catalog.byName.get(name) ?? [])));
  if (named.size) return [...named];
  const { words } = tokenizeQuery(key);
  return catalogs.flatMap(catalog => catalog.byName.get(words.join(' ')) ?? []);
}

export function matches(query: string, catalogs: Catalog[], limit: number, category?: string) {
  const withinCategory = (asset: Asset) => !category || asset.categorySlug === category;
  const exact = exactMatches(query, catalogs).filter(withinCategory);
  if (exact.length >= limit) return exact.slice(0, limit);
  const { words }: { words: string[] } = tokenizeQuery(query.toLowerCase().replaceAll('ё', 'е'));
  if (!words.length || words.length > 8) return exact;
  const alternatives = words.map(word => [word, switchLayout(word)]);
  const key = normalize(words.join(' '));
  const walletName = words.length === 2 && /^(pay|пэй|пей)$/.test(words[1]);
  const queryKey = logoQuery(query);
  const ranked: {item: Asset; score: number}[] = [];
  for (const catalog of catalogs) {
    for (const item of catalog.items) {
      if (!withinCategory(item) || exact.includes(item)) continue;
      // Wallet tags also mention supported networks. Match the complete wallet
      // name so "Мир" in VTB Pay's compatibility tags cannot identify it as Mir Pay.
      if (walletName) {
        const terms = [key, words.join('')];
        const fields = [...item.nameKeys, normalize(item.tags ?? '')];
        if (!fields.some(field => terms.some(term => (' ' + field + ' ').includes(' ' + term + ' ')))) continue;
      }
      if (item.kind === 'logo') {
        const score = logoScore(item.searchKey ??= logoKey(item), queryKey);
        if (score) ranked.push({ item, score });
        else {
          // The API also supports looking up a category, slug or ecosystem.
          const metadata = item.searchMetadata ??= normalize([item.categoryName, item.categorySlug, item.ecosystem,
            item.id.split('/').at(-1)].filter(Boolean).join(' ')).split(' ');
          if (alternatives.every(forms => forms.some(w => metadata.includes(w)))) {
            ranked.push({ item, score: 100 + (item.popularity || 0) });
          }
        }
        continue;
      }
      const keywords = keywordsOf(item);
      const includes = alternatives.every(forms => forms.some(word =>
        keywords.includes(word) || Boolean(item.categorySlug?.includes(word))));
      const fuzzy = words.length === 1 && item.nameKeys.some(name => oneEdit(key, name));
      if (!includes && !fuzzy) continue;
      const score = item.nameKeys.some(name => name.startsWith(key)) ? 800
        : item.nameKeys.some(name => name.includes(key)) ? 400 : fuzzy ? 300 : 100;
      ranked.push({ item, score });
    }
  }
  ranked.sort((a, b) => b.score - a.score);
  return [...exact, ...ranked.map(result => result.item)].slice(0, limit);
}

export function uniqueExactMatch(query: string, catalogs: Catalog[], category?: string) {
  const found = exactMatches(query, catalogs).filter(asset => !category || asset.categorySlug === category);
  return found.length === 1 ? found[0] : undefined;
}

export function summary(asset: Asset) {
  return { id: asset.id, kind: asset.kind, name: asset.name, nameEn: asset.name_en,
    page: asset.url, category: asset.categorySlug, categoryName: asset.categoryName, ...files(asset) };
}
