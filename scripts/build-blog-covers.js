#!/usr/bin/env node
/**
 * Derives assets/og/blog/social/<slug>.png + assets/og/blog/webp/<slug>.webp
 * from assets/og/blog/originals/<slug>/cover/<lang>.<ext> (local only).
 * Exports per-article illustrations to their existing assets/blog/<slug>/ URLs.
 * Copy pre-encoded WebP verbatim. Keep the existing PNG/JPEG resize workflow.
 * A hold removes scheduled Markdown files but leaves private originals in place.
 * Only emit assets for slugs that are still present after the hold.
 */

const fs   = require('fs');
const path = require('path');

const { coverLanguages, blogPostSlugs } = require('./lib/blog-cover');
const ROOT         = path.resolve(__dirname, '..');
const SRC_DIR       = path.join(ROOT, 'assets', 'og', 'blog', 'originals');
const PNG_OUT_DIR   = path.join(ROOT, 'assets', 'og', 'blog', 'social');
const WEBP_OUT_DIR  = path.join(ROOT, 'assets', 'og', 'blog', 'webp');
const INSERT_OUT_DIR = path.join(ROOT, 'assets', 'blog');
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;
const DRY_RUN   = process.argv.includes('--dry-run');
const MAX_WIDTH = 1280; // 16:9 → 1280×720, matches css/blog.css cover boxes

async function buildLanguage(lang, slugs) {
  const source = path.join(SRC_DIR, lang);
  const files = fs.existsSync(source) ? fs.readdirSync(source).filter(file =>
    IMAGE_EXT.test(file) && slugs.has(path.parse(file).name)
  ).map(file => ({ slug: path.parse(file).name, srcPath: path.join(source, file) })) : [];

  for (const slug of slugs) {
    const dir = path.join(SRC_DIR, slug, 'cover');
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (IMAGE_EXT.test(file) && path.parse(file).name === (lang || 'ru')) {
        files.push({ slug, srcPath: path.join(dir, file) });
      }
    }
  }
  if (new Set(files.map(file => file.slug)).size !== files.length) {
    throw new Error(`Multiple cover originals for one post in ${lang || 'ru'}`);
  }
  if (!files.length) return;

  if (DRY_RUN) {
    for (const file of files) {
      const slug = path.join(lang, file.slug);
      console.log(`${path.relative(ROOT, file.srcPath)} → assets/og/blog/social/${slug}.png + assets/og/blog/webp/${slug}.webp`);
    }
    console.log(`\nTotal: ${files.length}`);
    return;
  }

  const sharp = require('sharp');
  fs.mkdirSync(path.join(PNG_OUT_DIR, lang), { recursive: true });
  fs.mkdirSync(path.join(WEBP_OUT_DIR, lang), { recursive: true });

  let written = 0, skipped = 0;

  for (const file of files) {
    const slug = path.join(lang, file.slug);
    const { srcPath } = file;
    const pngPath = path.join(PNG_OUT_DIR, `${slug}.png`);
    const webpPath = path.join(WEBP_OUT_DIR, `${slug}.webp`);

    // A Git checkout may have newer mtimes than the artwork it replaces.
    const isWebp = /\.webp$/i.test(srcPath);
    const upToDate = isWebp
      ? fs.existsSync(pngPath) && fs.existsSync(webpPath)
        && fs.readFileSync(srcPath).equals(fs.readFileSync(webpPath))
      : [pngPath, webpPath].every(p =>
          fs.existsSync(p) && fs.statSync(p).mtimeMs >= fs.statSync(srcPath).mtimeMs
        );
    if (upToDate) { skipped++; continue; }

    const img = sharp(srcPath).resize({ width: MAX_WIDTH, withoutEnlargement: true });
    if (isWebp) {
      await img.png({ palette: true, colours: 256, effort: 2, dither: 0, compressionLevel: 7 }).toFile(pngPath);
      fs.copyFileSync(srcPath, webpPath);
    } else {
      await img.clone().png({ compressionLevel: 9 }).toFile(pngPath);
      await img.clone().webp({ quality: 82 }).toFile(webpPath);
    }

    written++;
    console.log(`  ✓ ${slug}  (.png + .webp)`);
  }

  console.log(`\n✓ Written:  ${written}`);
  console.log(`  Skipped:  ${skipped} (up to date)`);
}

function exportArticleInserts(slugs) {
  for (const slug of slugs) {
    const source = path.join(SRC_DIR, slug, 'inserts');
    if (!fs.existsSync(source)) continue;
    const target = path.join(INSERT_OUT_DIR, slug);
    if (DRY_RUN) {
      console.log(`${path.relative(ROOT, source)} → ${path.relative(ROOT, target)}`);
      continue;
    }
    fs.cpSync(source, target, { recursive: true, preserveTimestamps: true });
  }
}

async function main() {
  const slugs = blogPostSlugs();
  for (const lang of ['', ...coverLanguages]) await buildLanguage(lang, slugs);
  exportArticleInserts(slugs);
}

main().catch(err => { console.error(err); process.exit(1); });
