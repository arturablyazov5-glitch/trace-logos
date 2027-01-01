'use strict';
const { colorSamples } = require('./brand-colors');

// Use the same evidence for the visible answer, JSON-LD and category JSON.
// A file can include gradient stops, masks and several versions of a logo.
function colorFaq(item, lang) {
  const [main, other] = colorSamples(item);
  if (!main) return [];
  const name = lang === 'ru' ? item.name : item.name_en || item.name;
  const list = sample => sample.colors.map(c => c.toUpperCase()).join(', ');
  const colors = list(main);
  const primary = {
    ru: [`Какие HEX-коды есть в SVG логотипа ${name}?`,
      `В файле ${main.file} встречаются ${colors}. Для макета по правилам бренда сверьте оттенки с брендбуком.`],
    en: [`Which HEX colors appear in the ${name} SVG?`,
      `The file ${main.file} contains ${colors}. Check the brand guidelines for the approved palette.`],
    es: [`¿Qué códigos HEX aparecen en el SVG de ${name}?`,
      `El archivo ${main.file} contiene ${colors}. Consulta la guía de la marca para conocer la paleta oficial.`],
    'pt-br': [`Quais códigos HEX aparecem no SVG de ${name}?`,
      `O arquivo ${main.file} contém ${colors}. Consulte o manual da marca para conferir a paleta oficial.`],
  }[lang];
  const rows = [primary];
  if (other) {
    const second = list(other);
    rows.push({
      ru: [`Как различаются цвета в двух SVG-версиях логотипа ${name}?`,
        `В ${main.file} встречаются ${colors}. В ${other.file} — ${second}.`],
      en: [`How do the colors in two ${name} SVG files compare?`,
        `${main.file} contains ${colors}. The other file, ${other.file}, contains ${second}.`],
      es: [`¿En qué se diferencian los colores de los dos SVG de ${name}?`,
        `En ${main.file} aparecen ${colors}. En ${other.file} aparecen ${second}.`],
      'pt-br': [`Como variam as cores entre os dois arquivos SVG de ${name}?`,
        `Em ${main.file} aparecem ${colors}. Em ${other.file} aparecem ${second}.`],
    }[lang]);
  }
  return rows.map(([question, answer]) => ({ question, answer }));
}

module.exports = { colorFaq };
