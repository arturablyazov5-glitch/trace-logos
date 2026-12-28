const fs = require('node:fs');
const path = require('node:path');
const { getLogoReadyCount, getEmojiCount } = require('./counts');
const { loadTemplate } = require('./render');

const root = path.resolve(__dirname, '../..');

// Use the timestamp from the export, including when a cached snapshot is reused.
function renderCatalogStats(lang, { compact = false } = {}) {
  const { actions } = JSON.parse(fs.readFileSync(path.join(root, 'logos/download-stats.json'), 'utf8'));
  const { downloads, copies, measuredAt } = actions || {};
  if (![downloads, copies].every(n => Number.isSafeInteger(n) && n > 0) || !Date.parse(measuredAt)) {
    throw new Error('Missing download/copy snapshot in logos/download-stats.json');
  }
  const total = downloads + copies;
  const logos = getLogoReadyCount();
  const en = lang === 'en';
  const locale = { en: 'en-US', es: 'es-ES', 'pt-br': 'pt-BR' }[lang] || 'ru-RU';
  const display = n => n.toLocaleString(locale);
  const plural = new Intl.PluralRules('ru');
  const noun = { one: 'логотип', few: 'логотипа', many: 'логотипов' };
  const date = new Date(measuredAt).toLocaleString(locale, {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
    hourCycle: 'h23', timeZone: 'Europe/Moscow',
  });
  const values = {
    HEADING: en ? 'in numbers' : 'в цифрах',
    LOGOS: display(logos),
    LOGO_LABEL: en ? 'logos in the catalog' : noun[plural.select(logos)] + ' в каталоге',
    EMOJI: display(getEmojiCount()),
    EMOJI_LABEL: en ? 'emoji' : 'эмодзи',
    TOTAL: display(total),
    ACTION_LABEL: en ? 'logo downloads and copies'
      : (plural.select(total) === 'few' ? 'раза' : 'раз') + ' скачали или скопировали логотип',
    DOWNLOADS: display(downloads), COPIES: display(copies), PERCENT: (100 * downloads / total).toFixed(2),
    FILE_LABEL: en ? 'File downloads' : 'Скачали файлы',
    COPY_LABEL: en ? 'SVG or PNG copies' : 'Скопировали SVG или PNG',
    METHOD: en ? 'How I count' : 'Как я считаю',
    AS_OF: date + (locale === 'ru-RU' ? ' мск' : ' MSK'),
    EXPLANATION: en
      ? 'I count available logos and emoji once, regardless of variants or styles. The total includes all recorded file downloads and SVG or PNG copies as of the time above. One person can perform several actions.'
      : 'Я считаю только доступные логотипы и эмодзи. Разные варианты одного знака или стили одного эмодзи учитываю один раз. В общее число действий входят скачивания файлов и копирования SVG и PNG за всё время до указанного момента. Один человек мог выполнить несколько действий.',
  };
  if (lang === 'es') Object.assign(values, {
    HEADING: 'en cifras',
    LOGO_LABEL: 'logotipos en el catálogo',
    EMOJI_LABEL: 'emojis',
    ACTION_LABEL: 'descargas y copias de logotipos',
    FILE_LABEL: 'Descargas de archivos',
    COPY_LABEL: 'Copias en SVG o PNG',
    METHOD: 'Cómo calculo las cifras',
    EXPLANATION: 'Cuento una sola vez cada logotipo y emoji disponible, aunque tenga varias versiones o estilos. El total incluye todas las descargas de archivos y las copias en SVG o PNG registradas hasta la fecha y hora indicadas. Una misma persona puede realizar varias acciones.',
  });
  if (lang === 'pt-br') Object.assign(values, {
    HEADING: 'em números',
    LOGO_LABEL: 'logotipos no catálogo',
    EMOJI_LABEL: 'emojis',
    ACTION_LABEL: 'downloads e cópias de logotipos',
    FILE_LABEL: 'Downloads de arquivos',
    COPY_LABEL: 'Cópias em SVG ou PNG',
    METHOD: 'Como faço a contagem',
    EXPLANATION: 'Conto cada logotipo e emoji disponível uma única vez, mesmo que tenha várias versões ou estilos. O total inclui todos os downloads de arquivos e as cópias em SVG ou PNG registrados até a data e a hora indicadas. Uma pessoa pode realizar várias ações.',
  });
  const asOfLabel = { en: 'As of', es: 'Datos del', 'pt-br': 'Dados de' }[lang] || 'Данные на';
  return loadTemplate(path.join(root, 'templates/partials/catalog-stats.html')).trim()
    .replace('{{STATS_NOTE}}', compact
      ? `<div class="stats-date">${asOfLabel} {{AS_OF}}</div>`
      : loadTemplate(path.join(root, 'templates/partials/catalog-stats-method.html')).trim())
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(values, key)) throw new Error('Unknown catalog stats placeholder ' + key);
      return values[key];
    });
}

module.exports = { renderCatalogStats };
