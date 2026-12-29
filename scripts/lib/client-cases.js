const path = require('node:path');
const { findArticle } = require('./blog-sources');
const fs = require('node:fs');
const { PERSON, ORGANIZATION } = require('./site-publisher');
const { collection, casePath, caseImages, articleSchema, collectionSchema } = require('./case-schema');
const { loadTemplate } = require('./render');

const root = path.resolve(__dirname, '../..');
const profile = new URL(PERSON.url);
const cases = require('../../templates/client-cases.json');
const slugs = new Set();
const imageFiles = new Map();
const titles = new Set();
const descriptions = new Set();

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}

function assetPath(item, file) {
  return file.startsWith('/') ? path.join(root, file) : path.join(root, casePath(item), file);
}

for (const item of cases) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || slugs.has(item.slug)) {
    throw new Error('Invalid or duplicate client case slug: ' + item.slug);
  }
  slugs.add(item.slug);
  if (!item.seoTitle?.trim() || !item.seoDescription?.trim() || !item.role?.trim() ||
      titles.has(item.seoTitle) || descriptions.has(item.seoDescription)) {
    throw new Error('Missing credit or missing/duplicate SEO text: ' + item.slug);
  }
  titles.add(item.seoTitle);
  descriptions.add(item.seoDescription);
  if (!validDate(item.dateModified) || (item.datePublished != null &&
      (!validDate(item.datePublished) || item.datePublished > item.dateModified))) {
    throw new Error('Invalid client case dates: ' + item.slug);
  }
  if (item.related && (!item.related.label || item.related.slug === item.slug ||
      !cases.some(other => other.slug === item.related.slug))) {
    throw new Error('Invalid related case: ' + item.slug);
  }
  if (!item.sections.length || (item.site ? new URL(item.site).protocol !== 'https:' :
    !item.exampleButton || !item.sections.some(section => section.compare))) {
    throw new Error('Missing case sections, HTTPS site or interactive example: ' + item.slug);
  }
  if (!item.service || !item.listing?.heading || !item.listing?.excerpt ||
      !item.skills?.length || !item.skills.every(name => PERSON.knowsAbout.includes(name))) {
    throw new Error('Invalid case listing or skills: ' + item.slug);
  }
  if (item.reading) {
    const slug = item.reading.href?.match(/^\/blog\/([a-z0-9-]+)\/$/)?.[1];
    if (!slug || !item.reading.label?.trim() || !item.reading.backlink?.trim() ||
        !findArticle(path.join(root, 'blog/posts'), slug)) {
      throw new Error('Invalid related blog post: ' + item.slug);
    }
  }
  const images = caseImages(item).map(({ file, caption }) => {
    if (!caption?.trim()) throw new Error('Missing alt text: ' + file);
    return file;
  });
  for (const [index, section] of item.sections.entries()) {
    if (section.link && (!section.link.label || !/^(?:https:\/\/|\/(?!\/))/.test(section.link.href))) {
      throw new Error('Invalid section link: ' + item.slug);
    }
    if (!section.image && !section.metric?.value) throw new Error('Missing case visual: ' + item.slug);
    if (section.photo) images.push(section.photo);
    if (section.compare) {
      if (section.alternate || section.compare.alternate) {
        if (!item.sections[index - 1]?.next || !section.alternate || !section.compare.alternate) {
          throw new Error('Missing source or alternate comparison images: ' + item.slug);
        }
      }
      if (section.next || section.compare.next) {
        if (!section.next || !section.compare.next) throw new Error('Incomplete comparison pair: ' + item.slug);
      }
    }
  }
  imageFiles.set(item.slug, images);
  for (const file of item.backdrop ? [...images, item.backdrop] : images) {
    if (!/^(?:\/assets\/blog\/[\w-]+\/)?[\w-]+\.(?:webp|png|jpe?g)$/.test(file) || !fs.existsSync(assetPath(item, file))) {
      throw new Error('Missing client case image: ' + item.slug + '/' + file);
    }
  }
}

// Read the actual dimensions once per asset, including hidden comparison panels.
const dimensions = new Map();
function imageSize(item, file) {
  const absolute = assetPath(item, file);
  if (!dimensions.has(absolute)) {
    const sharp = require('sharp');
    dimensions.set(absolute, sharp(absolute).metadata().then(({ width, height }) => {
      if (!width || !height) throw new Error('Invalid case image: ' + file);
      return { width, height, attributes: `width="${width}" height="${height}"` };
    }));
  }
  return dimensions.get(absolute);
}

function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function template(file, fields) {
  return loadTemplate(path.join(root, 'templates', file + '.html')).replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(fields, key)) throw new Error('Unknown client case placeholder ' + key);
    return fields[key];
  });
}

function common(item, cover) {
  return {
    COVER_SIZE: cover.attributes, AUTHOR: escape(PERSON.name),
    PATH: casePath(item), CLIENT: escape(item.client), COVER: item.cover, ALT: escape(item.alt),
    TITLE: escape(item.title), ACCENT: escape(item.accent), SUMMARY: escape(item.summary),
  };
}

async function renderCaseCard(item) {
  return template('partials/founder-case-slot', common(item, await imageSize(item, item.cover)));
}

function renderSection(section, index, sizes) {
  const image = entry => '<img loading="lazy" src="' + entry.image + '" ' + sizes[entry.image].attributes + ' alt="' + escape(entry.alt) + '">';
  const zoom = entry => '<a href="' + entry.image + '" target="_blank" rel="noopener">' + image(entry) + '</a>';
  const variant = entry => {
    if (section.zoom) return zoom(entry);
    if (entry.alternate) return '<span class="study-linked">' + image(entry) + image(entry.alternate) + '</span>';
    return image(entry) + (entry.next ? image(entry.next) : '');
  };
  const result = section.result;
  const proof = section.metric ? template('partials/client-case-metric', {
    VALUE: escape(section.metric.value), LABEL: escape(section.metric.label), PERIOD: escape(section.metric.period),
  }) : section.compare ? template('partials/client-case-compare', {
    GROUP: 'variant-' + index,
    FIRST: escape(section.label), SECOND: escape(section.compare.label),
    PHOTO: section.photo ? image({ image: section.photo, alt: '' }) : '',
    FIRST_IMAGE: variant(section), SECOND_IMAGE: variant(section.compare),
  }) : section.inset ? '<div class="study-inset">' + image(section) + '</div>' : image(section);
  const figure = result ? '<figure class="study-result">' + zoom(result) + '<figcaption>' + escape(result.caption) + '</figcaption></figure>' : '';
  return template('partials/client-case-section', {
    STEP: 'step-' + (index + 1), FLOW: section.next ? ' study-flow' : section.wide ? ' study-wide' : '', HEADING: escape(section.heading),
    PARAGRAPHS: section.paragraphs.map(p => '<p>' + escape(p) + '</p>').join('\n'),
    LINK: section.link ? `<a class="study-source" href="${escape(section.link.href)}">${escape(section.link.label)}</a>` : '',
    PROOF: proof,
    RESULT: result?.expand ? '<details class="study-report"><summary>' + escape(result.expand) + '</summary>' + figure + '</details>' : figure,
  });
}

function navigation(item) {
  const crumbs = [
    [ORGANIZATION.name, '/'], [PERSON.name, profile.pathname],
    ['Кейсы', collection.pathname],
  ];
  if (item) crumbs.push([item.client, casePath(item)]);
  const breadcrumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, href], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: new URL(href, profile).href,
    })),
  };
  return {
    CRUMBS: crumbs.map(([name, href], i) => i === crumbs.length - 1
      ? `<span class="current" aria-current="page">${escape(name)}</span>`
      : `<a href="${escape(href)}">${escape(name)}</a>`).join('\n'),
    BREADCRUMBS: JSON.stringify(breadcrumbs).replaceAll('<', '\\u003c'),
  };
}

async function renderCase(item) {
  const sizes = Object.fromEntries(await Promise.all(imageFiles.get(item.slug).map(async file =>
    [file, await imageSize(item, file)])));
  const cover = sizes[item.cover];
  const url = new URL(casePath(item), profile);
  const rel = '../'.repeat(url.pathname.split('/').length - 2);
  const example = item.sections.findIndex(section => section.compare) + 1;
  const related = item.related && cases.find(other => other.slug === item.related.slug);
  const graph = articleSchema(item, sizes);
  const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' });
  const time = value => `<time datetime="${value}">${date.format(new Date(value))}</time>`;
  return template('client-case', {
    ...common(item, cover), REL: rel, HOME_REL: rel, PROFILE: profile.pathname, URL: url.href,
    COVER_WIDTH: cover.width, COVER_HEIGHT: cover.height, ROLE: escape(item.role),
    DESCRIPTION: escape(item.seoDescription),
    ...navigation(item),
    DATES: [
      item.datePublished && 'Опубликовано ' + time(item.datePublished),
      item.dateModified !== item.datePublished && 'Обновлено ' + time(item.dateModified),
    ].filter(Boolean).join(' · '),
    READING: item.reading ? `<a href="${escape(item.reading.href)}">${escape(item.reading.label)}</a>` : '',
    RELATED: related ? `<a class="study-related" href="${casePath(related)}">${escape(item.related.label)} <span aria-hidden="true">→</span></a>` : '',
    SITE: item.site ? escape(item.site) : '#step-' + example,
    OPEN: item.site ? ' target="_blank" rel="noopener"' : '',
    ACTION: item.site ? 'Открыть сайт' : escape(item.exampleButton),
    DOMAIN: item.site ? escape(new URL(item.site).hostname) : escape(item.client),
    BACKDROP: item.backdrop ? ' style="--study-backdrop:url(' + casePath(item) + item.backdrop + ')"' : '',
    PAGE_TITLE: escape(item.seoTitle + ' — ' + PERSON.name),
    GRAPH: JSON.stringify(graph).replaceAll('<', '\\u003c'),
    NOTE: item.note ? '<figcaption>' + escape(item.note) + '</figcaption>' : '',
    SECTIONS: item.sections.map((section, index) => renderSection(section, index, sizes)).join('\n'),
    CTA_TITLE: escape(item.cta.heading), CTA_TEXT: escape(item.cta.text), BUTTON: escape(item.cta.button),
    CONTACT: 'https://t.me/mansurov_rafael?text=' + encodeURIComponent(item.cta.message),
  });
}

async function renderCollection() {
  const title = 'Кейсы Рафаэля Мансурова по разработке сайтов';
  const description = 'Интернет-магазин, автошкола, жилая и коммерческая недвижимость и Trace Logos. Как я проектировал каталог, формы записи и интерактивные планы.';
  const cards = await Promise.all(cases.map(async (item, i) => template('partials/case-listing', {
    ...common(item, await imageSize(item, item.cover)),
    LOADING: i ? 'loading="lazy"' : 'fetchpriority="high"',
    HEADING: escape(item.listing.heading), EXCERPT: escape(item.listing.excerpt),
    SERVICE: escape(item.service),
    BACKDROP: item.backdrop ? ' style="--backdrop:url(' + casePath(item) + item.backdrop + ')"' : '',
  })));
  const rel = '../'.repeat(collection.pathname.split('/').length - 2);
  return template('case-collection', {
    ...navigation(), REL: rel, HOME_REL: rel, PROFILE: profile.pathname, URL: collection.href,
    SHARE: new URL('share.png', profile).href, PAGE_TITLE: title, DESCRIPTION: description, CARDS: cards.join('\n'),
    GRAPH: JSON.stringify(collectionSchema(cases, title, description)).replaceAll('<', '\\u003c'),
  });
}

function casesForPost(slug) {
  return cases.filter(item => item.reading?.backlink && item.reading.href === `/blog/${slug}/`)
    .map(item => ({ href: casePath(item), label: escape(item.reading.backlink) }));
}

module.exports = { cases, casePath, renderCaseCard, renderCase, renderCollection, casesForPost };
