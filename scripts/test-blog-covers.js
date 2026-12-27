#!/usr/bin/env node
// Read-only. Run after build-blog-covers.js, before rendering the blog.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { blogPostSlugs, coverLanguages } = require('./lib/blog-cover');

const root = path.resolve(__dirname, '..');
const covers = 'assets/og/blog';

// A translation can reuse the main cover. If either output or a localized
// original exists, require both outputs for that language. Originals are private
// and may be absent from a checkout. Only check posts included in this build.
function localizedSlugs(lang, posts) {
  const slugs = new Set();
  for (const kind of ['originals', 'webp', 'social']) {
    const dir = path.join(root, covers, kind, lang);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      const { name, ext } = path.parse(file);
      if (posts.has(name) && /^\.(webp|png|jpe?g)$/i.test(ext)) slugs.add(name);
    }
  }
  return slugs;
}

async function checkImage(relative, format) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) return `${relative} — файл отсутствует`;
  try {
    const meta = await sharp(file).metadata();
    if (meta.format !== format) return `${relative} — ожидается ${format}, получен ${meta.format}`;
  } catch (error) {
    return `${relative} — не удалось прочитать изображение (${error.message})`;
  }
}

async function main() {
  const posts = blogPostSlugs();
  if (!posts.size) throw new Error('В blog/posts/ нет статей для проверки обложек');
  const errors = [];
  let localized = 0;
  for (const lang of ['', ...coverLanguages]) {
    const slugs = lang ? localizedSlugs(lang, posts) : posts;
    if (lang) localized += slugs.size;
    for (const slug of slugs) {
      const stem = lang ? `${lang}/${slug}` : slug;
      const pair = await Promise.all([
        checkImage(`${covers}/webp/${stem}.webp`, 'webp'),
        checkImage(`${covers}/social/${stem}.png`, 'png'),
      ]);
      errors.push(...pair.filter(Boolean));
    }
  }

  if (errors.length) {
    for (const error of errors) console.error(`✗ ${error}`);
    throw new Error(`Обложки блога: ошибок — ${errors.length}. Проверьте исходники в ${covers}/originals/ и повторите npm run build.`);
  }
  console.log(`✓ Обложки блога: ${posts.size} основных, ${localized} языковых вариантов. Все пары WebP и PNG на месте.`);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
