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
  const locale = en ? 'en-US' : 'ru-RU';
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
    AS_OF: date + (en ? ' MSK' : ' мск'),
    EXPLANATION: en
      ? 'I count available logos and emoji once, regardless of variants or styles. The total includes all recorded file downloads and SVG or PNG copies as of the time above. One person can perform several actions.'
      : 'Я считаю только доступные логотипы и эмодзи. Разные варианты одного знака или стили одного эмодзи учитываю один раз. В общее число действий входят скачивания файлов и копирования SVG и PNG за всё время до указанного момента. Один человек мог выполнить несколько действий.',
  };
  return loadTemplate(path.join(root, 'templates/partials/catalog-stats.html')).trim()
    .replace('{{STATS_NOTE}}', compact
      ? '<div class="stats-date">Данные на {{AS_OF}}</div>'
      : loadTemplate(path.join(root, 'templates/partials/catalog-stats-method.html')).trim())
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(values, key)) throw new Error('Unknown catalog stats placeholder ' + key);
      return values[key];
    });
}

module.exports = { renderCatalogStats };
