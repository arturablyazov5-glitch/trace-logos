const fs = require('node:fs');
const path = require('node:path');

const manifest = require('../../logos/manifest.json');
const ecosystems = require('../../logos/ecosystems.json');
const logoDirectoryPaths = new Set([
  ...manifest.categories.map(cat => '/logos/' + cat.slug + '/'),
  ...Object.keys(ecosystems).map(key => '/logos/ecosystem/' + key + '/'),
]);

function logoSlug(value) {
  return String(value || '').trim().toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '');
}

function logoPath(item) {
  const [kind, ...parts] = (item.figma || '').split('/').map(logoSlug).filter(Boolean);
  return kind === 'icon' && parts.length >= 2 ? '/logos/' + parts.join('/') + '/' : null;
}

function localizedLogoItems(root) {
  const items = new Map();
  for (const { file, slug } of manifest.categories) {
    const data = JSON.parse(fs.readFileSync(path.join(root, 'logos', file), 'utf8'));
    for (const item of data.items) {
      if (item.comingSoon || !item.file || item.file === 'placeholder.svg') continue;
      const url = logoPath(item);
      if (!url) continue;
      items.set(url, { item, category: slug });
    }
  }
  return items;
}

module.exports = { localizedLogoItems, logoPath, logoDirectoryPaths };
