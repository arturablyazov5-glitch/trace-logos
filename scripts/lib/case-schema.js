const { PERSON, ORGANIZATION } = require('./site-publisher');

const profile = new URL(PERSON.url);
const collection = new URL('cases/', profile);
const profileRef = { '@id': PERSON.url + '#profile' };
const collectionRef = { '@id': collection.href + '#collection' };
const authorRef = { '@id': PERSON['@id'] };

const casePath = item => collection.pathname + item.slug + '/';
const absolute = (item, file = '') => new URL(casePath(item) + file, profile).href;
const articleRef = item => ({
  '@type': 'Article', '@id': absolute(item) + '#article', url: absolute(item),
  headline: item.title + ' ' + item.accent, author: authorRef,
});

// The profile, collection, blog and article all point at the same author and work.
function collectionSchema(items, title, description) {
  return {
    '@context': 'https://schema.org', '@type': 'CollectionPage', ...collectionRef,
    url: collection.href, name: title, description, inLanguage: 'ru',
    author: PERSON, publisher: ORGANIZATION, isPartOf: profileRef,
    mainEntity: {
      '@type': 'ItemList', numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem', position: index + 1,
        item: { ...articleRef(item), name: item.client, image: absolute(item, item.cover) },
      })),
    },
  };
}

function caseImages(item) {
  const entries = [{ image: item.cover, alt: item.alt }];
  for (const section of item.sections) {
    for (const view of [section, section.compare]) {
      if (view?.image) entries.push(view);
      if (view?.next) entries.push(view.next);
      if (view?.alternate) entries.push(view.alternate);
    }
    if (section.result) entries.push(section.result);
  }
  return entries.map(({ image, alt }) => ({
    file: image, url: new URL(image, absolute(item)).href, caption: alt,
  }));
}

function caseSitemap(items) {
  return [
    { url: collection.href, images: items.map(item => absolute(item, item.cover)) },
    ...items.map(item => ({
      url: absolute(item), lastmod: item.dateModified,
      images: caseImages(item).map(({ url }) => url),
    })),
  ];
}

function articleSchema(item, sizes) {
  const sources = item.sections.filter(section => section.link).map(s => new URL(s.link.href, profile).href);
  const images = caseImages(item).map(({ file, url, caption }) => ({
    '@type': 'ImageObject', '@id': url + '#image', contentUrl: url, url, caption,
    width: sizes[file].width, height: sizes[file].height,
    creator: authorRef, creditText: 'Снимок экрана — ' + PERSON.name,
  }));
  return {
    '@context': 'https://schema.org', ...articleRef(item), author: PERSON,
    inLanguage: 'ru', description: item.seoDescription,
    datePublished: item.datePublished ?? undefined, dateModified: item.dateModified,
    citation: sources.length ? sources : undefined, image: images,
    publisher: ORGANIZATION, mainEntityOfPage: absolute(item),
    isPartOf: [collectionRef, profileRef],
    about: [
      { '@type': 'WebSite', name: item.client, url: item.site, creator: authorRef },
      { '@type': 'Service', name: item.service, provider: authorRef },
    ],
    mentions: item.skills.map(name => ({ '@type': 'Thing', name })),
  };
}

module.exports = { collection, collectionRef, articleRef, casePath, caseImages, caseSitemap, articleSchema, collectionSchema };
