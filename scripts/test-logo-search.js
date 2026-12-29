const assert = require('node:assert/strict');
const fs = require('node:fs');
const { itemUrl } = require('./build-api-json');
const { target, marker, buildBlock } = require('./build-figma-search');
const dry = process.argv.includes('--dry-run');
const html = fs.readFileSync(target, 'utf8');
const block = buildBlock();
if (!dry) assert.equal(html.match(marker)?.[0], block, 'Stale Figma search');
const { rankLogos, logoKey } = Function(block + '\nreturn TraceSearch;')();
const withKeys = items => items.map(item => ({ name: item.name, key: logoKey(item), url: item.url }));
const web = withKeys(require('../logos/search-index.json').logos);
const apiItems = require('../logos.json').logos.filter(item => !item.comingSoon);
const gridItems = require('../logos/grid-index.json').flatMap(category => category.items.filter(item => !item.comingSoon));
const route = url => new URL(url, 'https://trace-logos.ru').pathname;
const apiByUrl = new Map(apiItems.map(item => [route(item.url), item]));
const gridByUrl = new Map(gridItems.map(item => [route(itemUrl(item)), item]));
assert.ok(web.length && gridItems.length && apiItems.length, 'Empty catalog');
if (!dry) {
  assert.ok(web.some(i => i.key.popularity > 0), 'Missing popularity');
  for (const [items, byUrl] of [[apiItems, apiByUrl], [gridItems, gridByUrl]]) {
    assert.equal(items.length, web.length);
    assert.equal(byUrl.size, web.length, 'Duplicate catalog URLs');
    for (const entry of web) {
      const item = byUrl.get(entry.url);
      assert.ok(item, `Missing ${entry.url}`);
      assert.deepEqual({ ...logoKey(item), path: '' }, entry.key, entry.name);
    }
  }
}

const cases = {
  vk: 'ВКонтакте', ВК: 'ВКонтакте', 'в контакте': 'ВКонтакте', 'VK Видео': 'VK Видео',
  tg: 'Telegram', 'тг': 'Telegram', 'логотип телега': 'Telegram', 'telegrma': 'Telegram',
  'еудупкфь': 'Telegram', 'zyltrc': 'Яндекс', 'скачать логотип вк svg': 'ВКонтакте',
  'logo de Telegram': 'Telegram', 'logotipo de VK': 'ВКонтакте',
  wb: 'Wildberries', 'вб': 'Wildberries', 'wb банк': 'WB Банк',
  'т банк': 'Т-Банк', 'T‑Bank': 'Т-Банк', 'тбанк': 'Т-Банк', 'Tinkoff Bank': 'Т-Банк',
  'TCS Bank': 'Т-Банк', 'Tinkoff Credit Systems': 'Т-Банк', 'ТКС Банк': 'Т-Банк',
  'Тинькофф Кредитные Системы': 'Т-Банк', 'tcsbank': 'Т-Банк',
  'тинькофф': 'Т-Банк', 'тинькофф инвестиции': 'Т-Инвестиции', 'тинькофф бизнес': 'Т-Бизнес',
  'Сбербанк': 'Сбер', 'СберМаркет': 'Купер', 'СберМегаМаркет': 'Мегамаркет',
  'Яндекс.Деньги': 'ЮMoney', 'yandex money': 'ЮMoney', 'яндекс карты': 'Яндекс Карты',
  'Теле 2': 't2', 'Twitter': 'X (Twitter)', 'твиттер': 'X (Twitter)', 'макс': 'Max',
  'mir pay': 'Мир', 'Альфа-Банк': 'Альфа Банк', 'Google': 'Google',
  'вк ви': 'VK Видео', 'Google Chrome': 'Chrome', 'old roblox': 'Roblox',
  'google bard': 'Gemini', 'сбер пей': 'SberPay', 'гугл': 'Google',
  'figmaa': 'Figma', 'битрикс24': 'Bitrix24', 'exel': 'Microsoft Excel',
};
for (const [q, expected] of Object.entries(cases)) {
  assert.equal(rankLogos(web, q)[0]?.name, expected, q);
}
for (const [q, wrong] of [['гитлаб','GitHub'],['gitlab','GitHub'],['сбис','cbc'],['лср','FK Chelyabinsk'],['почта банк','Точка Банк'],['google pay','Google Play'],['yandex bank','Бери заряд']]) {
  assert.ok(!rankLogos(web, q).some(r => r.name === wrong), q);
}
const fixture = withKeys([
  { name: 'Acme One', popularity: 2 }, { name: 'Acme Two', popularity: 90 },
  { name: 'Acme', popularity: 0 }, { name: 'Example', alt_name: 'ACME', popularity: 99 },
]);
assert.deepEqual(rankLogos(fixture, 'acme').map(r => r.name), ['Acme', 'Example', 'Acme Two', 'Acme One']);
assert.equal(rankLogos(web, '').length, 0);
console.log('PASS: logo ranking, aliases, layout, spelling, popularity and Figma,', web.length, 'logos');

// Compare the compact grid with all underlying files, including PNG originals
// that only expose SVG after the detail panel has fetched the category.
if (!dry) {
  const bundle = require('esbuild').buildSync({
    entryPoints: [require.resolve('../js/filters.js')], bundle: true,
    format: 'cjs', external: ['./utils.js'], write: false,
  });
  const filter = Function('module', 'require', bundle.outputFiles[0].text + '\nreturn module.exports;')({}, () => ({}));
  filter.setFormat('svg');
  for (const item of gridItems) {
    const logo = apiByUrl.get(route(itemUrl(item)));
    const expected = !!logo.svgUrl || !!logo.variants?.some(v => v.svgUrl);
    assert.equal(filter.matchesFormat(item), expected, logo.name);
    const variants = [item, ...(logo.variants || []).map(v => ({ file: v.svgUrl || v.pngUrl }))];
    if (expected) assert.match(variants[filter.initialVariantIndex(variants)].file, /\.svg$/i, logo.name);
  }
  filter.setFormat('png');
  for (const item of gridItems) assert.equal(filter.matchesFormat(item), item.file.endsWith('.png'), item.name);
  filter.setFormat('all');
  assert.ok(gridItems.every(filter.matchesFormat));
}
