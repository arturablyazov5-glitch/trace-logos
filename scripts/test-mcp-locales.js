const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { BASE_ORIGIN, DEFAULT, LANGS } = require('./lib/en-transform');
const { mcpPath, sitePageFile } = require('./lib/localized-site');
const copy = require('./lib/mcp-copy');

const ROOT = path.resolve(__dirname, '..');
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urlFor = lang => `${BASE_ORIGIN}${lang === DEFAULT ? '' : `/${lang}`}${mcpPath}`;
const languageTag = lang => Intl.getCanonicalLocales(lang)[0];
const expectedAlternates = Object.fromEntries([...LANGS.map(lang => [languageTag(lang), urlFor(lang)]), ['x-default', urlFor(DEFAULT)]]);

function structure(html) {
  return [...html.matchAll(/<\/?[a-z][\w-]*\b[^>]*>/gi)].map(([tag]) => [
    tag.match(/^<\/?[\w-]+/)[0],
    ...[...tag.matchAll(/\b(?:class|id|role|data-client|data-scene|data-scenario|type|disabled|hidden)(?:="[^"]*")?(?=[\s>])/g)].map(([attribute]) => attribute),
  ]);
}

function translationShape(value) {
  if (Array.isArray(value)) return value.map(translationShape);
  assert.equal(typeof value, 'string', 'Every MCP translation must be text');
  assert.ok(value.trim(), 'An MCP translation is empty');
  return typeof value;
}

assert.deepEqual(Object.keys(copy).sort(), [...LANGS].sort(), 'MCP and site language lists');
const dryRun = process.argv.includes('--dry-run');
let reference;
for (const lang of LANGS) {
  const strings = copy[lang];
  assert.deepEqual(Object.keys(strings).sort(), Object.keys(copy[DEFAULT]).sort(), `${lang}: translation keys`);
  for (const [key, value] of Object.entries(strings)) {
    if (key === 'headingPrefix' && value === '') continue; // Only the Russian headline has a separate first line.
    assert.deepEqual(translationShape(value), translationShape(copy[DEFAULT][key]), `${lang}: translation shape for ${key}`);
  }
  assert.deepEqual(strings.scenarios.map(([id]) => id), copy[DEFAULT].scenarios.map(([id]) => id), `${lang}: scenario order`);
  for (const [key, token] of [['pricingHeading', '{limit}'], ['pricingLimit', '{limit}'], ['guidePrompt', '{command}'], ['demoClient', '{client}'], ['heading', '{logo}'], ['heading', '{emoji}']]) {
    assert.equal(strings[key].split(token).length, 2, `${lang}: ${key} needs one ${token}`);
  }
  if (dryRun) continue;

  const prefix = lang === DEFAULT ? '' : `/${lang}`;
  const html = fs.readFileSync(sitePageFile(mcpPath, prefix.slice(1), ROOT), 'utf8');
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
  assert.ok(main, `${lang}: main landmark`);
  const signature = structure(main);
  if (reference) assert.deepEqual(signature, reference, `${lang}: landing structure and interactive controls`);
  else reference = signature;
  assert.deepEqual([...main.matchAll(/\bdata-client="([^"]+)"/g)].map(([, id]) => id),
    ['codex', 'chatgpt', 'claude', 'cursor', 'gemini', 'other'], `${lang}: setup tabs`);
  assert.equal([...main.matchAll(/class="faq-item"/g)].length, strings.faq.length, `${lang}: FAQ items`);
  assert.ok(html.includes(`<html lang="${languageTag(lang)}"`), `${lang}: HTML language`);
  assert.ok(html.includes(`<link rel="canonical" href="${urlFor(lang)}">`), `${lang}: canonical`);
  assert.ok(html.includes(`<meta property="og:url" content="${urlFor(lang)}">`), `${lang}: share URL`);
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];
  assert.equal(alternates.length, LANGS.length + 1, `${lang}: alternate count`);
  assert.deepEqual(Object.fromEntries(alternates.map(([, code, href]) => [code, href])), expectedAlternates, `${lang}: reciprocal alternatives`);
  for (const target of ['/logos/', '/emoji/', '/logos/social/telegram/', '/emoji/activities/party-popper/']) {
    assert.ok(main.includes(`href="${prefix}${target}"`), `${lang}: link to ${target}`);
  }
  assert.ok(html.includes(`class="mcp-nav-link" href="${prefix}${mcpPath}"`), `${lang}: MCP navigation`);
  const sitemapFile = `sitemap-${lang === DEFAULT ? 'pages' : lang}.xml`;
  assert.ok(sitemap.includes(`<loc>${BASE_ORIGIN}/${sitemapFile}</loc>`), `${lang}: indexed sitemap`);
  const child = fs.readFileSync(path.join(ROOT, sitemapFile), 'utf8');
  assert.equal(child.split(`<loc>${urlFor(lang)}</loc>`).length, 2, `${lang}: sitemap URL occurs once`);
}

console.log(`✓ MCP locales ${LANGS.join(', ')}${dryRun ? ': complete copy' : ': complete copy, matching markup, links and sitemaps'}`);
