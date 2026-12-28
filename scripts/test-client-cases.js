#!/usr/bin/env node
// Render source templates in memory. No generated pages, tracking or network required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PERSON } = require('./lib/site-publisher');
const { cases, casePath, renderCase, renderCollection } = require('./lib/client-cases');
const { collection, caseSitemap } = require('./lib/case-schema');
const { renderProfile } = require('./build-founder');
const { blogTool } = require('./lib/blog-tools');

const root = path.resolve(__dirname, '..');
const guide = fs.readFileSync(path.join(root, 'llms.txt'), 'utf8');
const schemas = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .flatMap(match => { const data = JSON.parse(match[1]); return data['@graph'] || data; });

function page(html, url, type) {
  assert.equal((html.match(/<h1\b/g) || []).length, 1, url);
  assert(html.includes(`<link rel="canonical" href="${url}">`), url);
  assert(!html.includes('noindex') && !html.includes('{{'), url);
  assert(guide.includes(`](${url})`), 'Missing llms.txt link for ' + url);
  const nodes = schemas(html);
  const entry = nodes.find(node => node['@type'] === type);
  assert.equal(entry.url, url);
  assert.equal(entry.author['@id'], PERSON['@id']);
  assert.equal(nodes.find(node => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, url);
  return entry;
}

async function test() {
  const profileHtml = await renderProfile(true);
  const profile = page(profileHtml, PERSON.url, 'ProfilePage');
  const parts = new Set(profile.hasPart.map(node => node['@id']));
  const galleryHtml = await renderCollection();
  const gallery = page(galleryHtml, collection.href, 'CollectionPage');
  assert(profileHtml.includes(`href="${collection.pathname}"`));
  assert(parts.has(gallery['@id']));
  assert.equal(gallery.isPartOf['@id'], profile['@id']);
  const list = gallery.mainEntity.itemListElement;
  assert.equal(list.length, cases.length);
  const [covers, ...entries] = caseSitemap(cases);
  assert.equal(covers.url, collection.href);
  assert.deepEqual(covers.images, list.map(row => row.item.image));

  for (const [i, item] of cases.entries()) {
    const href = casePath(item);
    const url = new URL(href, collection).href;
    const html = await renderCase(item);
    const article = page(html, url, 'Article');
    assert(galleryHtml.includes(`href="${href}"`) && profileHtml.includes(`href="${href}"`), href);
    assert(parts.has(article['@id']));
    assert.equal(list[i].item['@id'], article['@id']);
    assert.equal(list[i].position, i + 1);
    assert.deepEqual(article.isPartOf.map(node => node['@id']), [gallery['@id'], profile['@id']]);
    assert.equal(article.about.find(node => node['@type'] === 'WebSite').creator['@id'], PERSON['@id']);
    assert.equal(article.datePublished, item.datePublished ?? undefined);
    assert.equal(article.dateModified, item.dateModified);
    assert.equal(entries[i].url, url);
    assert.equal(entries[i].lastmod, article.dateModified);
    assert.deepEqual(entries[i].images, article.image.map(img => img.contentUrl));
    assert.equal(new Set(entries[i].images).size, entries[i].images.length);
    for (const image of article.image) {
      const file = new URL(image.contentUrl);
      assert(file.origin === collection.origin && fs.existsSync(path.join(root, file.pathname)), file.href);
      assert(image.caption && image.width > 0 && image.height > 0, file.href);
      assert.equal(image.creator['@id'], PERSON['@id']);
      assert(html.includes(`src="${file.pathname.startsWith(href) ? file.pathname.slice(href.length) : file.pathname}"`), file.href);
    }
    if (item.reading) {
      assert(html.includes(`href="${item.reading.href}"`));
      assert(blogTool(item.reading.href.split('/')[2], 'ru').includes(`href="${href}"`));
    }
    for (const source of article.citation || []) {
      const link = new URL(source);
      if (link.origin === collection.origin) assert(fs.existsSync(path.join(root, link.pathname)), source);
    }
  }
  console.log('Profile and collection OK, cases:', cases.length, 'images:', entries.flatMap(row => row.images).length);
}

test().catch(error => { console.error(error); process.exitCode = 1; });
