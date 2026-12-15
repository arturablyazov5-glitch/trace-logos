const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { CONTENT_OPTS, NBSP, NON_BREAKING_HYPHEN, typografize } = require('../../_shared/typograf-rules');

const cases = [
  ['Вагон номер 5', 'Вагон №~5'],
  ['Вагон номер пять', 'Вагон номер пять'],
  ['Вагон № пять', 'Вагон номер пять'],
  ['Счёт-фактура № 15 496', 'Счёт^фактура №~15496'],
  ['Платёжное поручение №32', 'Платёжное поручение №~32'],
  ['Договор #32', 'Договор №~32'],
  ['№ 00 123/А-9', '№~00123/А-9'],
  ['5-о дня', '5^го дня'],
  ['5-у студенту', '5^му студенту'],
  ['4-ый пункт договора', '4^й пункт договора'],
  ['в 4-ом пункте договора', 'в~4^м пункте договора'],
  ['На протяжении 4-х лет', 'На~протяжении 4~лет'],
  ['23-ые места, 3-я группа', '23^е места, 3^я~группа'],
  ['2200-9604-0000-0000', '2200~9604~0000~0000'],
  ['2200‑9604‑0000‑0000', '2200~9604~0000~0000'],
  ['2200 9604 0000 0000', '2200~9604~0000~0000'],
  ['Номер банковской карты: 2200960400000000', 'Номер банковской карты:~2200~9604~0000~0000'],
  ['2200 9604 0000 0000', '2200~9604~0000~0000'],
  ['32м², 2м3, м2, м3', '32~м², 2~м³, м², м³'],
  ['3.8м2', '3,8~м²'],
  ['(c)', '©'],
  ['(ТМ)', '™'],
  ['«Бренд» TM', '«Бренд» ™'],
  ['+-', '±'],
  ['20 оС', '20~°С'],
  ['Угол 90о', 'Угол 90°'],
  ['Встреча в 12:30', 'Встреча в~12:30'],
  ['Печать на 30x40 мм', 'Печать на~30~×~40~мм'],
  ['номер 8 800 555 35 35', 'номер +7~(800)~555-35-35'],
  ['- 2 варианта', '—~2~варианта'],
  ['кв. 23а.smith@example.com', 'кв.~23а.smith@example.com'],
  ['32кг, 20кВт·ч, 2м/с²', '32~кг, 20~кВт·ч, 2~м/с²'],
  ['3.8', '3,8'],
  ['Temperature 3.8 °C', 'Temperature 3.8~°C'],
  ['x — переменная', 'x~— переменная'],
  ['Вес 3.8 кг, точность 0.123456789 м', 'Вес 3,8~кг, точность 0,123456789~м'],
  ['100%, 20‰, 10₽, €5, 5¥', '100~%, 20~‰, 10~₽, €~5, 5~¥'],
  ['32.17 EUR', '32,17~€'],
  ['Цена 12.30USD', 'Цена 12,30~$'],
  ['Остаток: -3 ₽', 'Остаток: −3~₽'],
  ['Остаток: – 3 ₽', 'Остаток: −3~₽'],
  ['100 - 30 = 70', '100~−~30~=~70'],
  ['100–30 = 70', '100~−~30~=~70'],
  ['+ 3; ± 3; ~~ 3', '+3; ±3; ~~3'],
  ['3*(10/5)=6', '3~×~(10~÷~5)~=~6'],
  ['2+-3=-1', '2~+~−3~=~−1'],
  ['3×10÷5=6', '3~×~10~÷~5~=~6'],
  ['3 * 10 / 5 = 6', '3~×~10~÷~5~=~6'],
  ['3 x 10 / 5 = 6', '3~×~10~÷~5~=~6'],
  ['3 х 10 / 5 = 6', '3~×~10~÷~5~=~6'],
  ['30x40 мм', '30~×~40~мм'],
  ['3+2=5, 6−4=2', '3~+~2~=~5, 6~−~4~=~2'],
  ['Контур x Yankee Sierra', 'Контур × Yankee Sierra'],
  ['Контур х Стенография', 'Контур × Стенография'],
  ['Плащ-палатка, Каменск-Уральский, Тёмно-синий', 'Плащ^палатка, Каменск^Уральский, Тёмно^синий'],
  ['-3—-1 °C', '−3^−1~°C'],
  ['2019-2020; 8-10 человек', '2019^2020; 8^10~человек'],
  ['Рейтинг 5 из 10', 'Рейтинг 5~из~10'],
  ['Москва, ул. Садовая, д. 12 в центре', 'Москва, ул.~Садовая, д.~12~в~центре'],
  ['оф. 202б, кв. 21а', 'оф.~202~Б, кв.~21~А'],
  ['И. И. Иванов, г. Москва', 'И.~И.~Иванов, г.~Москва'],
  ['+7 (953) 837-14-29', '+7~(953)~837-14-29'],
  ['20\r\nкг\n100\r%\u20285\u2029м²', '20\r\nкг\n100\r%\u20285\u2029м²'],
  ['12345 человек', '12~345~человек'],
];

const unchanged = [
  '', 'О', 'x', 'ТМ', 'TM', 'Иванов', 'Проверили текст вчера. Замечаний нет.',
  'x/y', 'f(c)', '(a) (b) (c) Список',
  'оказалось (с) моей стороны', 'Функция x Возвращает число',
  'Rating 3.8', 'Version 3.8', 'OpenAI 3.8',
  'Версия 2.5', 'Сборка v3.8-beta2', 'Версия 2.5.123456', 'Пункт 3.8', 'Дата 14.12',
  'iOS 18.2+ и Apple Intelligence', 'Что нового в Unicode 6.0', 'Набор Emoji 18.0',
  '14.12–16.12', '2026-12-14T08:30:55.900+03:00', '— 5★: 640', '512×512 / 100×100',
  '14.12.2026', '2026-12-14', '14/12/2026', '10:30-12:15', '192.168.10.100', '6.022e-23',
  'ID 2200-9604-0000-0000', 'Серийный номер 000123', 'Артикул АБ-123456',
  'Код #12345678', 'Код M2-123456', 'А12345678', 'AB123456789', '3D', '4K', 'M2',
  'Р/с: 40702810000000000001', 'КПП: 770101001', 'ИНН: 7701234567',
  '2200960400000000', '1+1', '12/24', '1/2', '#123456', '#abc123', '# 4', '#12plus',
  'https://example.com/1?price=12345&discount=10%25#14', 'x3.8+1@example.com',
  'https://example.com/3*10/5=6', 'ftp://example.com/3*10/5=6',
  '👩🏽‍💻 🇷🇺 #️⃣ 1️⃣ 𝑥', '©️ 2026',
  'a\uE100 https://example.com', 'Литерал \uE100, \uE101, \uE7FF',
  '`3*10/5=6` и `0.4 * 3%`', '<span data-v="3*10/5=6">', 'A==B', 'a<=b',
  '🏳️‍🌈👨‍👩‍👧‍👦🧑🏽‍🎨', 'офис открыт до\u00A0вечера', 'Это четвёртый пункт договора.',
];

function expand(value) {
  return value.replaceAll('~~', '\u0000').replaceAll('~', NBSP)
    .replaceAll('\u0000', '~').replaceAll('^', NON_BREAKING_HYPHEN);
}

for (const [input, output] of cases) {
  test(input, () => {
    const expected = expand(output);
    assert.equal(typografize(input.replaceAll('~~', '~')), expected);
    assert.equal(typografize(expected), expected, 'повторный проход');
  });
}

test('контрпримеры остаются посимвольно идентичны', () => {
  for (const input of unchanged) assert.equal(typografize(input), input, input);
});

test('пресет сайта и расширения сохраняет существующие правила', () => {
  assert.equal(typografize('100 % и # 3', CONTENT_OPTS), expand('100% и~#3'));
  assert.equal(typografize('3.8', CONTENT_OPTS), '3.8');
  assert.equal(typografize('Вагон номер 5', CONTENT_OPTS), 'Вагон номер 5');
  assert.equal(typografize('3*10/5=6', CONTENT_OPTS), expand('3*10/5~=~6'));
});

test('варианты пробелов, пунктуации и соседних фрагментов', () => {
  const separators = [' ', NBSP, '\u202F', '\u2009', '\t', '  ', ''];
  const boundaries = [['', ''], ['(', ')'], ['[', ']'], ['«', '»'], ['😀 ', ' 🧑🏽‍🎨']];
  for (let n = 2; n < 18; n++) {
    for (const space of separators) {
      for (const [before, after] of boundaries) {
        const expression = [n, 'x', 10, '/', 5, '=', n * 2].join(space);
        const input = before + expression + after;
        const expected = before + [n, '×', 10, '÷', 5, '=', n * 2].join(NBSP) + after;
        assert.equal(typografize(input), expected, input);
        assert.equal(typografize(expected), expected, expected);

        const domain = 'https://example.com/' + n + '*10/5=20';
        assert.equal(typografize(before + domain + after), before + domain + after);
        const article = 'Артикул AB-' + (100000 + n);
        assert.equal(typografize(before + article + after), before + article + after);
      }
    }
  }
});

test('длинный слой с формулами, числами и Unicode', () => {
  const line = '№ 12 345; 3*10/5=6, 32м³, 👩🏽‍💻\n';
  const expected = expand('№~12345; 3~×~10~÷~5~=~6, 32~м³, 👩🏽‍💻\n');
  const input = line.repeat(Math.floor(50000 / line.length));
  const result = expected.repeat(Math.floor(50000 / line.length));
  assert.equal(typografize(input) === result, true);
  assert.equal(typografize(result) === result, true);
});

test('движок не теряет текст, если кончились токены защиты', () => {
  const input = Array.from({ length: 1900 }, (_, i) => 'https://e.test/' + i + '.').join(' ') + ' 20% \uE100';
  assert.equal(typografize(input) === input, true);
});

test('собранный плагин обрабатывает слой со знаками, стилями и списком', async () => {
  const source = fs.readFileSync(path.join(__dirname, '../code.js'), 'utf8');
  const plugin = new Function('figma', '__html__', source + '\nreturn { processTextNode };')({
    showUI() {}, on() {}, ui: {}, loadFontAsync: async () => {},
  }, '');
  const sourceText = '- 3 ₽\n3*10/5=6\n- Контур x Стенография\n- Артикул AB-123456';
  const output = expand('−3~₽\n3~×~10~÷~5~=~6\nКонтур × Стенография\nАртикул AB-123456');
  const chars = sourceText.split('');
  const styles = chars.map((_, i) => i);
  const listPositions = [];
  const node = {
    type: 'TEXT',
    get characters() { return chars.join(''); },
    getStyledTextSegments: () => [{ fontName: { family: 'Inter', style: 'Regular' } }],
    insertCharacters(start, text, affinity) {
      chars.splice(start, 0, ...text);
      styles.splice(start, 0, ...Array(text.length).fill(styles[start - Number(affinity === 'BEFORE')]));
    },
    deleteCharacters(start, end) {
      chars.splice(start, end - start);
      styles.splice(start, end - start);
    },
    getRangeListOptions: () => ({ type: 'NONE' }),
    setRangeListOptions(start, end, opts) { listPositions.push([start, end, opts.type]); },
  };
  const opts = { nbsp: true, contextualNumbers: true, dashes: true, lists: true, lineWraps: false };
  assert.deepEqual(await plugin.processTextNode(node, opts), { skipped: false, changed: true });
  assert.equal(node.characters, output);
  assert.equal(listPositions.length, 2);
  assert.equal(listPositions[0][0], output.indexOf('Контур'));
  assert.equal(listPositions[1][0], output.indexOf('Артикул'));
  assert.equal(listPositions[0][2], 'UNORDERED');
  const keep = 'Артикул AB-123456';
  assert.deepEqual(styles.slice(output.indexOf(keep)), Array.from({ length: keep.length }, (_, i) => sourceText.indexOf(keep) + i));
  assert.deepEqual(await plugin.processTextNode(node, opts), { skipped: false, changed: false });
});

