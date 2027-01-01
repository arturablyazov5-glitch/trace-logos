#!/usr/bin/env node
/**
 * Generates SEO ecosystem pages for the logo catalog.
 *
 * Each ecosystem gets its own page at /logos/ecosystem/<key>/index.html
 * (e.g. /logos/ecosystem/yandex/, /logos/ecosystem/apple/).
 * The page loads the full catalog JS and auto-filters to that ecosystem.
 *
 * Usage:
 *   node scripts/build-ecosystem-pages.js            # build all
 *   node scripts/build-ecosystem-pages.js --dry-run  # print paths only
 */

const fs   = require('fs');
const path = require('path');
const { writeDirectory } = require('./lib/logo-directory');
const { localizedLogoItems } = require('./lib/localized-logo-pages');
const root = path.resolve(__dirname, '..');
const ecosystems = require('../logos/ecosystems.json');

function main() {
  const groups = new Map(Object.keys(ecosystems).map(slug => [slug, []]));
  for (const { item } of localizedLogoItems(root).values()) {
    for (const key of [].concat(item.ecosystem || [])) {
      if (!groups.has(key)) throw new Error('Undefined ecosystem ' + key);
      groups.get(key).push(item);
    }
  }
  if (process.argv.includes('--dry-run')) return;
  let written = 0;
  for (const [eco, items] of groups) written += writeDirectory({ eco, items });
  console.log('✓ Ecosystem pages updated in four languages: ' + written);
}

main();
