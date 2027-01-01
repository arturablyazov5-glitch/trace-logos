// Build-time pre-rendered card grid («SSR» for the static site) injected into
// #content of the logo and emoji catalogs and logo category pages.
//
// Why: the live grid is built by main.js, and Yandex renders JS poorly — the
// crawler used to see an empty catalog. This module emits the SAME markup the
// JS grid produces. Each card is a real link. On the full logo catalog
// main.js reuses the visible first section’s anchors and loaded images.
//
// Keep the card markup in sync with buildCard() in js/main.js (classes: card,
// icon-wrap, label, card-path; img: 48×48 lazy, .prerendered for PNG).

const fs   = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');

// Same cache-buster the runtime appends (js/utils.js svgUrl/previewUrl) — the
// static <img> must hit the same cache entry as the live grid, or every asset
// downloads twice.
const ASSET_VERSION = (() => {
  try {
    return fs.readFileSync(path.join(ROOT, 'js', 'version.js'), 'utf8')
      .match(/ASSET_VERSION\s*=\s*'([^']+)'/)[1];
  } catch { return ''; }
})();

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Mirrors js/utils.js svgUrl()/previewUrl(): every PNG or SVG logo uses its
// lightweight WebP preview (build-webp-previews.js) when one exists, falling
// back to the full asset otherwise (e.g. the preview hasn't been built yet).
function imgSrc(file, assetBase, assetSection) {
  const v = ASSET_VERSION ? `?v=${ASSET_VERSION}` : '';
  if (file.startsWith('/')) return `${file}${v}`;
  const ext = file.endsWith('.png') ? 'png' : file.endsWith('.svg') ? 'svg' : null;
  if (assetSection === 'logos' && ext) {
    const webp = file.replace(new RegExp(`\\.${ext}$`), '.webp');
    if (fs.existsSync(path.join(ROOT, 'assets', 'logos', 'previews', webp))) {
      return `${assetBase}assets/logos/previews/${webp}${v}`;
    }
  }
  return `${assetBase}assets/${assetSection}/${ext === 'png' ? 'pngs' : 'svgs'}/${file}${v}`;
}

function card(item, { assetBase, assetSection, hrefFor, lang }) {
  const href = hrefFor(item);
  if (!href) return '';
  const en   = lang === 'en';
  const emoji = assetSection === 'emoji';
  const name = en && !emoji ? (item.name_en || item.name) : item.name;
  const alt = emoji ? item.alt : `${en ? 'Logo' : 'Логотип'} ${name}`;
  const search = emoji ? ['terms','aliases','region','tones','combos','design','bytes','licenses'].filter(key => item[key])
    .map(key => ` data-${key}="${esc(item[key])}"`).join('') : '';
  // Mirrors buildCard() in js/main.js: `thumb` overrides the grid thumbnail
  // only, so a brand with no official square mark still gets a square tile
  // while `file` stays the real (horizontal) primary everywhere else.
  const thumbFile = item.thumb || item.file;
  const png  = thumbFile.endsWith('.png');
  return `<a class="card" href="${href}"${search}>` +
    `<div class="icon-wrap"><img src="${imgSrc(thumbFile, assetBase, assetSection)}" width="48" height="48" loading="lazy" decoding="async"${png ? ' class="prerendered"' : ''} alt="${esc(alt)}" title="${esc(item.figma)}"></div>` +
    `<div class="label">${esc(name)}</div>` +
    `<div class="card-path">${esc(item.figma)}</div>` +
    `</a>`;
}

/**
 * sections: [{ label, heading ('h1'|'h2'), titleAttrs (extra attrs string), titleHref, items }]
 * assetBase: prefix for asset URLs ('../../', '/', '../', …)
 * assetSection: 'logos' | 'emoji'
 * hrefFor:  item → href (or null to skip); caller controls RU//en/relative form
 * lang:     'ru' | 'en' (emoji items already have local names and alt text)
 */
function buildStaticGrid(sections, { assetBase, assetSection = 'logos', hrefFor, lang = 'ru' }) {
  const parts = sections.map(({ label, heading = 'h2', titleAttrs = '', titleHref, titleLinkAttrs = '', items }) => {
    const ready = items.filter(i => !i.comingSoon && i.file && i.file !== 'placeholder.svg');
    const cards = ready.map(i => card(i, { assetBase, assetSection, hrefFor, lang })).filter(Boolean);
    if (!cards.length) return '';
    const title = titleHref
      ? `<a class="section-title-label" href="${esc(titleHref)}"${titleLinkAttrs ? ' ' + titleLinkAttrs : ''}>${esc(label)}</a>`
      : esc(label);
    return `<div class="section">` +
      `<${heading} class="section-title"${titleAttrs ? ' ' + titleAttrs : ''}>${title}</${heading}>` +
      `<div class="grid">${cards.join('')}</div>` +
      `</div>`;
  }).filter(Boolean);
  if (!parts.length) return '';
  return `<div class="ssr-grid">${parts.join('\n')}</div>`;
}

module.exports = { buildStaticGrid };
