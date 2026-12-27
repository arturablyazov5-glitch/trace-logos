// Collection membership is shared by the homepage tiles and collection pages.
const slugOf = logo => String(logo.url || '').replace(/^.*\/logos\//, '').replace(/\/+$/, '');
const norm = value => String(value || '').toLowerCase().replace(/ё/g, 'е');

function hasAsset(logo) {
  const asset = logo?.svgUrl || logo?.pngUrl;
  return Boolean(asset && !asset.includes('placeholder'));
}

function selectCollectionLogos(logos, { logos: selectedSlugs, match = [], exclude = [] }) {
  const excluded = new Set(exclude);

  if (Array.isArray(selectedSlugs)) {
    const bySlug = new Map(logos.map(logo => [slugOf(logo), logo]));
    return [...new Set(selectedSlugs)].filter(slug => !excluded.has(slug)).map(slug => {
      const logo = bySlug.get(slug);
      if (!hasAsset(logo)) throw new Error(`Collection logo not found or unavailable: ${slug}`);
      return logo;
    });
  }

  const seen = new Set();
  const picked = [];
  for (const want of match.map(norm)) {
    for (const logo of logos) {
      if (excluded.has(slugOf(logo)) || seen.has(logo.url)) continue;
      if (!norm(logo.name).includes(want) || !hasAsset(logo)) continue;
      seen.add(logo.url);
      picked.push(logo);
    }
  }
  return picked;
}

module.exports = { selectCollectionLogos };
