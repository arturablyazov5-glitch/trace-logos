#!/usr/bin/env node
/**
 * Generates OG preview images (1200×630 PNG) for all logo SEO pages.
 *
 * Output: assets/og/<slug>.png
 * Usage:
 *   node scripts/build-og-images.js            # build all
 *   node scripts/build-og-images.js --dry-run  # list paths without writing
 */

const puppeteer = require('puppeteer');
const fs        = require('fs');
const path      = require('path');

const ROOT    = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'og');
const DRY_RUN = process.argv.includes('--dry-run');
const { logoPreview, prepareMarks } = require('./lib/share-logo');

function slugify(value) {
  return String(value || '').trim().toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9а-яё]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

function seoSlug(item) {
  const parts = (item.figma || '').split('/').map(slugify).filter(Boolean);
  if (parts[0] !== 'icon' || parts.length < 3) return '';
  return parts.slice(1).join('-');
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', 'manifest.json'), 'utf8'));

  const allItems = [];
  for (const cat of manifest.categories) {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'logos', cat.file), 'utf8'));
    for (const item of data.items) {
      if (item.comingSoon || !item.file || item.file === 'placeholder.svg') continue;
      const slug = seoSlug(item);
      if (!slug) continue;
      allItems.push({ item, slug });
    }
  }

  if (DRY_RUN) {
    allItems.forEach(({ slug }) => console.log(`assets/og/${slug}.png`));
    console.log(`\nTotal: ${allItems.length}`);
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });
  const page    = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

  let written = 0, unchanged = 0;

  for (const { item, slug } of allItems) {
    const outPath = path.join(OUT_DIR, `${slug}.png`);
    const html    = logoPreview(item);

    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(prepareMarks);

    const buf = await page.screenshot({ type: 'png' });

    const prev = fs.existsSync(outPath) ? fs.readFileSync(outPath) : null;
    if (prev && prev.equals(buf)) { unchanged++; continue; }

    fs.writeFileSync(outPath, buf);
    written++;
    process.stdout.write(`\r  ${written + unchanged}/${allItems.length} — ${item.name}          `);
  }

  await browser.close();

  console.log(`\n\n✓ Written:   ${written}`);
  console.log(`  Unchanged: ${unchanged}`);
  console.log(`  Total:     ${allItems.length}`);
}

main().catch(err => { console.error(err); process.exit(1); });
