// The public API keeps its full records. Browser search and the animated hero
// consume only the fields they display.
const fs = require('node:fs');
const path = require('node:path');
const { emojiCatalog } = require('./lib/emoji-catalog');
const { searchFeed } = require('./lib/emoji-feeds');
const { LANGS } = require('./lib/en-transform');
const root = path.join(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const dryRun = process.argv.includes('--dry-run');
function write(file, content) {
  const target = path.join(root, file);
  if (!dryRun && (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== content)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
}
const pool = {};
const emoji = emojiCatalog();
const defaultFeed = searchFeed(emoji, 'ru');
for (const lang of LANGS) {
  const index = lang === 'ru' ? defaultFeed : searchFeed(emoji, lang);
  write((lang === 'ru' ? '' : lang + '/') + 'emoji/search-index.json', JSON.stringify(index));
}
for (const kind of ['logos', 'emoji']) {
  const items = kind === 'emoji' ? defaultFeed.emoji
    : read('logos.json').logos.filter(item => !item.comingSoon)
      .map(({name, name_en, alt_name, alt_name_en, popularity, tags, url, svgUrl, pngUrl}) => ({
        name, name_en, alt_name, alt_name_en, popularity, tags, url: url && new URL(url).pathname,
        svgUrl: svgUrl && new URL(svgUrl).pathname, pngUrl: pngUrl && new URL(pngUrl).pathname,
      }));
  if (kind === 'logos') write(kind + '/search-index.json', JSON.stringify({[kind]: items}));
  const candidates = items.filter(item => item.url && item.pngUrl);
  const names = kind === 'emoji' ? { es: read('emoji/names-es.json'), 'pt-br': read('emoji/names-pt-br.json') } : {};
  const count = Math.min(24, candidates.length);
  pool[kind] = Array.from({length: count}, (_, i) => {
    const {name, name_en, es, 'pt-br': pt, url, pngUrl} = candidates[Math.floor(i * candidates.length / count)];
    const file = pngUrl.split('/pngs/')[1];
    return { name, name_en, es: es || names.es?.[file], 'pt-br': pt || names['pt-br']?.[file], url, pngUrl };
  });
}
const json = JSON.stringify(pool).replace(/</g, '\\u003c');
write('assets/hero-pool.json', json);
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const marker = /(<script type="application\/json" id="hero-pool">)[\s\S]*?(<\/script>)/;
if (!marker.test(home)) throw new Error('Missing hero pool in index.html');
write('index.html', home.replace(marker, (_, start, end) => start + json + end));
