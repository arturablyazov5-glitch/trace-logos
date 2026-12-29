const { downloads } = require('../../logos/download-stats.json');
const { views } = require('../../logos/popular-stats.json');

function rankCategoryItems(items) {
  return items.slice().sort((a, b) =>
    Number(Boolean(a.comingSoon)) - Number(Boolean(b.comingSoon))
    || (downloads[b.figma] ?? 0) - (downloads[a.figma] ?? 0)
    || (views[b.figma] ?? 0) - (views[a.figma] ?? 0)
  );
}

module.exports = { rankCategoryItems };
