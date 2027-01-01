#!/usr/bin/env node
/**
 * Generates public API JSON files from logos/categories/*.json.
 *
 * Output:
 *   logos/<slug>.json   — per-category file (e.g. logos/assistant.json)
 *   logos.json          — flat list of all logos
 *
 * Usage:
 *   node scripts/build-api-json.js            # build all
 *   node scripts/build-api-json.js --dry-run  # print stats without writing
 */

const { finderIndex } = require('./lib/finder-index');
const fs   = require('fs');
const { colorSamples } = require('./lib/brand-colors');
const { rankCategoryItems } = require('./lib/category-popularity');
const path = require('path');
const { resolveCategoryLabels } = require('./lib/labels');

const ROOT = path.resolve(__dirname, '..');
const DRY_RUN  = process.argv.includes('--dry-run');

// Public API URLs are ABSOLUTE. The site lives on GitHub project pages
// (…/trace-logos/), so root-relative "/assets/…" would resolve to the domain
// root (404). Absolute URLs work for every consumer regardless of where the
// JSON is fetched or embedded: the homepage live search, per-category JSON,
// external bots, and build-collections.js (whose rel() strips this exact base).
const BASE_URL = 'https://trace-logos.ru';

// ── Slug helpers (mirrors build-seo-pages.js) ─────────────────────────────────

function slugify(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

function itemUrl(item) {
  const parts = (item.figma || '').split('/').map(slugify).filter(Boolean);
  if (parts[0] !== 'icon' || parts.length < 3) return null;
  return `/logos/${parts.slice(1).join('/')}/`;
}

// ── Logo entry builder ────────────────────────────────────────────────────────

const TYPE_LABELS = { svg: 'SVG', full: 'Full', full_en: 'Full EN', png: 'PNG' };

function assetExt(file) {
  return (file || '').split('.').pop().toLowerCase();
}

// A "-full" file is a wide horizontal logo → gets the checkerboard backing.
// Mirrors isFullFile() in js/main.js so logos.json's `wide` matches site behavior.
function isFullFile(file) {
  return /-full(\.[^.]+)?$/.test(file || '');
}

// item.about carries hand-written inline <a> links (see CLAUDE.md's example on
// Ozon) — fine for HTML rendering, noise for an AI agent reading raw JSON.
// Strip tags, keep the link text, collapse whitespace left behind.
function stripHtml(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// A bounded tie-breaker, computed once for the site, plugin and MCP feeds.
const { downloads } = require('../logos/download-stats.json');
const popularity = item => Math.min(99, Math.round(6 * Math.log2(1 + (downloads[item.figma] || 0)))) || undefined;

function buildEntry(item, catSlug, catName, includeCategorySlug, includeAbout) {
  const url = itemUrl(item);
  if (!url) return null;

  const primaryExt  = assetExt(item.file);
  const primaryIsPng = primaryExt === 'png';

  const svgUrl = primaryIsPng
    ? null
    : `${BASE_URL}/assets/logos/svgs/${item.file}`;

  // pngUrl: primary file if PNG, or first PNG-type variant, otherwise null
  let pngUrl = null;
  if (primaryIsPng) {
    pngUrl = `${BASE_URL}/assets/logos/pngs/${item.file}`;
  } else {
    const pngVariant = (item.variants || []).find(v => assetExt(v.file) === 'png');
    if (pngVariant && !pngVariant.file.startsWith('/assets/emoji/')) {
      pngUrl = pngVariant.file.startsWith('/assets/')
        ? `${BASE_URL}${pngVariant.file}`
        : `${BASE_URL}/assets/logos/pngs/${pngVariant.file}`;
    }
  }

  // formats: svg items can export PNG → ["svg","png"]; png-only items → ["png"]
  const formats = primaryIsPng ? ['png'] : ['svg', 'png'];

  // All variants with full URLs
  const allVariants = (item.variants || [])
    .filter(v => v.file)
    .map(v => {
      const ext = assetExt(v.file);
      const label = v.label ?? TYPE_LABELS[v.type] ?? v.type ?? '';
      const metadata = { label, ...(v.label_en && { labelEn: v.label_en }), ...(v.type && { type: v.type }), ...(v.finder === false && { finder: false }) };
      if (v.finderPath) metadata.finderPath = v.finderPath;
      const wide = v.type === 'full' || v.type === 'full_en' || isFullFile(v.file);
      // Root-relative asset path in source (e.g. emoji variants: "/assets/emoji/pngs/...")
      if (v.file.startsWith('/assets/')) {
        const url = `${BASE_URL}${v.file}`;
        return ext === 'png' ? { ...metadata, pngUrl: url, wide } : { ...metadata, svgUrl: url, wide };
      }
      if (ext === 'png') {
        return { ...metadata, pngUrl: `${BASE_URL}/assets/logos/pngs/${v.file}`, wide };
      }
      return { ...metadata, svgUrl: `${BASE_URL}/assets/logos/svgs/${v.file}`, wide };
    });

  const entry = {
    name:      item.name,
    ...(item.name_en ? { name_en: item.name_en } : {}),
    ...(item.alt_name ? { alt_name: item.alt_name } : {}),
    ...(item.alt_name_en ? { alt_name_en: item.alt_name_en } : {}),
    popularity: popularity(item),
    tags:      item.tags || '',
    url:       `${BASE_URL}${url}`,
    dateAdded: item.dateAdded,
    ...(item.dateModified ? { dateModified: item.dateModified } : {}),
    svgUrl,
    pngUrl,
    ecosystem: item.ecosystem || null,
    formats,
  };

  // Quotable facts for AI agents reading this JSON directly (see CLAUDE.md's
  // llms.txt entry point) — without these fields the only place brand history
  // /colors/context lives is the rendered SEO page HTML, which no agent here
  // is expected to parse. `desc` is always short (~150 chars) so it's cheap
  // enough for the flat logos.json too; `about` (hand-written history, can run
  // long with inline links) is opt-in per call site to keep logos.json's size
  // in check — see the two buildEntry() call sites below.
  if (item.brandUrl) entry.brandUrl = item.brandUrl;
  if (item.desc) entry.desc = item.desc;
  if (item.desc_en) entry.desc_en = item.desc_en;
  if (includeAbout) {
    const samples = colorSamples(item);
    if (samples.length) entry.svgColorSamples = samples.map(({ file, colors }) => ({
      svgUrl: BASE_URL + '/assets/logos/svgs/' + file.split('/').map(encodeURIComponent).join('/'),
      hex: colors.map(hex => hex.toUpperCase()),
    }));
    if (item.about) entry.about = stripHtml(item.about);
    if (item.about_en) entry.about_en = stripHtml(item.about_en);
  }

  if (allVariants.length) entry.variants = allVariants;
  if (item.macos_styles) {
    const ms = {};
    if (item.macos_styles.dark)  ms.dark  = `${BASE_URL}/assets/logos/pngs/${item.macos_styles.dark}`;
    if (item.macos_styles.light) ms.light = `${BASE_URL}/assets/logos/pngs/${item.macos_styles.light}`;
    entry.macos_styles = ms;
  }
  if (item.comingSoon) entry.comingSoon = true;
  if (item.finder === false) entry.finder = false;
  if (includeCategorySlug) {
    entry.categorySlug = catSlug;
    entry.categoryName = catName;
  }

  return entry;
}

// ── Main ──────────────────────────────────────────────────────────────────────

function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));
  const today    = new Date().toISOString().slice(0, 10);

  const allLogos = [];
  const grid = [];
  let totalReady = 0;
  let totalAll   = 0;
  let catWritten = 0;

  for (const cat of manifest.categories) {
    const data  = resolveCategoryLabels(JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', cat.file), 'utf8')), ROOT);
    const items = data.items || [];

    grid.push({
      ...cat,
      items: rankCategoryItems(items).map(item => {
        const { name, name_en, alt_name, alt_name_en, tags, figma, file, thumb, ecosystem, comingSoon, prerendered } = item;
        return { name, name_en, alt_name, alt_name_en, tags, figma, file, thumb, ecosystem, comingSoon, prerendered,
          svgVariant: /\.png$/i.test(file) && item.variants?.some(v => /\.svg$/i.test(v.file)) ? true : undefined,
          popularity: popularity(item) };
      }),
    });
    const catEntries = [];
    let catReady = 0;

    for (const item of items) {
      if (!item.file) continue;
      totalAll++;

      const entry = buildEntry(item, cat.slug, cat.section, false, true);
      if (!entry) continue;

      catEntries.push(entry);
      if (!item.comingSoon) { catReady++; totalReady++; }

      allLogos.push(buildEntry(item, cat.slug, cat.section, true, false));
    }

    const catJson = {
      category: cat.section,
      slug:     cat.slug,
      total:    catReady,
      logos:    catEntries,
    };

    const outPath = path.join(ROOT, 'logos', `${cat.slug}.json`);
    const content = JSON.stringify(catJson, null, 2);

    if (!DRY_RUN) {
      const prev = fs.existsSync(outPath) ? fs.readFileSync(outPath, 'utf8') : '';
      if (prev !== content) {
        fs.writeFileSync(outPath, content, 'utf8');
        catWritten++;
      }
    } else {
      console.log(`logos/${cat.slug}.json  (${catEntries.length} items, ${catReady} ready)`);
    }
  }

  const rootJson = {
    total:                    totalReady,
    totalIncludingComingSoon: totalAll,
    updated:                  today,
    logos:                    allLogos.filter(Boolean),
  };

  const rootContent = JSON.stringify(rootJson, null, 0)
    .replace(/^\{"/, '{\n  "')
    .replace(/"logos":\[/, '"logos":[\n');

  // logos.json is minified (one line per logo) — match existing format
  const rootMinified = JSON.stringify(rootJson);
  const rootPath = path.join(ROOT, 'logos.json');

  if (!DRY_RUN) {
    fs.writeFileSync(path.join(ROOT, 'tools', 'logo-finder', 'domains.json'), JSON.stringify(finderIndex(rootJson.logos)));
    fs.writeFileSync(path.join(ROOT, 'logos', 'grid-index.json'), JSON.stringify(grid));
    const prev = fs.existsSync(rootPath) ? fs.readFileSync(rootPath, 'utf8') : '';
    if (prev !== rootMinified) {
      fs.writeFileSync(rootPath, rootMinified, 'utf8');
    }
    console.log(`✓ logos.json        ${totalReady} ready / ${totalAll} total`);
    console.log(`  logos/<slug>.json  ${catWritten} updated`);
  } else {
    console.log(`\nlogos.json  ${totalReady} ready / ${totalAll} total`);
  }
}

if (require.main === module) main();

module.exports = { itemUrl };
