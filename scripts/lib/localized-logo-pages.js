const fs = require('node:fs');
const path = require('node:path');

const manifest = require('../../logos/manifest.json');

function logoSlug(value) {
  return String(value || '').trim().toLowerCase()
    .replace(/&/g, ' and ').replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '');
}

function localizedLogoItems(root) {
  const items = new Map();
  for (const { file, slug } of manifest.categories) {
    const data = JSON.parse(fs.readFileSync(path.join(root, 'logos', file), 'utf8'));
    for (const item of data.items) {
      if (item.comingSoon || !item.file || item.file === 'placeholder.svg') continue;
      const [kind, ...parts] = (item.figma || '').split('/').map(logoSlug).filter(Boolean);
      if (kind !== 'icon' || parts.length < 2) continue;
      const url = '/logos/' + parts.join('/') + '/';
      items.set(url, { item, category: slug });
    }
  }
  return items;
}

module.exports = { localizedLogoItems };
