'use strict';
const data = require('../../emoji/unicode-18.json');
const releases = require('../../emoji/releases.json');
const versions = '/emoji/versions/';
const textStyles = '/emoji/text-symbols/';
const colorPath = '/emoji/colors/';
const colorFeed = '/emoji/colors.json';
const colorNames = {
  ru: 'Эмодзи по цвету', en: 'Emoji by color', es: 'Emojis por color', 'pt-br': 'Emojis por cor',
};
const versionID = v => 'v' + v.replace('.', '-');
const textID = row => 'u-' + row.codes[0];
const referencePaths = [versions, textStyles];
const labels = {
  ru: ['Эмодзи по годам', 'Текстовые символы', 'Текст', 'Эмодзи', 'Год в таблице Unicode'],
  en: ['Emoji by year', 'Text symbols', 'Text', 'Emoji', 'Year in the Unicode chart'],
  es: ['Emojis por año', 'Símbolos de texto', 'Texto', 'Emoji', 'Año en la tabla de Unicode'],
  'pt-br': ['Emojis por ano', 'Símbolos de texto', 'Texto', 'Emoji', 'Ano na tabela do Unicode'],
};
function referenceLabels(lang) {
  const [timeline, symbols, text, emoji, year] = labels[lang];
  return { timeline, symbols, text, emoji, year, colors: colorNames[lang] };
}

function timeline(catalog, lang) {
  const grouped = Map.groupBy(catalog.rows, row => row.ref.since);
  if (grouped.size !== Object.keys(releases).length) throw new Error('Emoji releases out of sync');
  return [...grouped].sort(([a],[b]) => Number(b) - Number(a)).map(([version, rows]) => {
    const summary = releases[version]?.[lang];
    if (!summary?.trim() || !data.years[version]) throw new Error('Missing emoji release ' + version + ' ' + lang);
    return { version, year: data.years[version], id: versionID(version), rows, summary };
  });
}
module.exports = { data, versions, textStyles, colorPath, colorFeed, versionID, textID, referencePaths, referenceLabels, timeline };
