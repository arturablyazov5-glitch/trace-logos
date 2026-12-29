const fs = require('node:fs');
const path = require('node:path');

function articleEntries(postsDir) {
  const entries = fs.readdirSync(postsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory()
      ? fs.existsSync(path.join(postsDir, entry.name, 'ru.md'))
      : entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => entry.name)
    .sort();
  const names = new Set(entries);
  for (const entry of entries) {
    if (!entry.endsWith('.md') && names.has(entry + '.md')) {
      throw new Error(`Duplicate blog source: ${entry}/ and ${entry}.md in ${postsDir}`);
    }
  }
  return entries;
}

function articleSlug(entry) {
  return path.basename(entry, '.md');
}

function russianSource(entry) {
  return entry.endsWith('.md') ? entry : path.join(entry, 'ru.md');
}

function findArticle(postsDir, slug) {
  if (fs.existsSync(path.join(postsDir, slug, 'ru.md'))) return slug;
  const legacy = slug + '.md';
  if (fs.existsSync(path.join(postsDir, legacy))) return legacy;
}

function parseArticleMarkdown(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon !== -1) meta[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { meta, body: match[2] };
}

module.exports = { articleEntries, articleSlug, russianSource, findArticle, parseArticleMarkdown };
