'use strict';
const { LANGS } = require('./en-transform');
const { displayName } = require('./emoji-catalog');
const { localized } = require('./emoji-collections');
const usage = { ...require('../../emoji/usage.json'), ...require('../../emoji/usage-18.json') };
const meanings = require('../../emoji/meanings.json');
const notes = require('../../emoji/page-notes.json');
const shortcodes = require('../../emoji/shortcodes.json');
const annotations = require('../../emoji/annotations.json');
const searchTerms = require('../../emoji/search-terms.json');
const contextSources = require('../../emoji/context-sources.json');
const flagDesigns = require('../../emoji/flag-designs.json');

// Editorial comparisons are bidirectional. Keep the two glyphs in the answer
// so readers see which distinction matters even with a different system font.
const comparisons = require('../../emoji/comparisons.json').map(entry =>
  [...entry.pair, ...LANGS.map(lang => entry[lang])]);
const bySymbol = new Map(comparisons.flatMap(pair => pair.slice(0, 2).map(key => [key, pair])));

// Keep complete names and real formats. Shorten the action first on long names.
const localeTools = Object.fromEntries(LANGS.map(lang => [lang, {
  list: new Intl.ListFormat(lang),
  sentences: new Intl.Segmenter(lang, { granularity: 'sentence' }),
}]));

// A component inside a longer sequence (🦰 in 👩‍🦰) is not a standalone
// occurrence of that symbol. Keep the actual character in the snippet.
const graphemes = new Intl.Segmenter('en', { granularity: 'grapheme' });
function mentions(text, char) {
  if (!text.includes(char)) return false;
  for (const { segment } of graphemes.segment(text)) if (segment === char) return true;
  return false;
}

// Offer only adjacent symbols used together in the actual explanation.
// Flags, keycaps and ZWJ sequences count as a single grapheme each.
function contextQuestion(char, lang) {
  const faq = usage[char]?.[lang]?.faq;
  if (!faq) return;
  const combinations = new Set();
  for (const line of [faq.q, faq.a]) {
    let group = [];
    for (const { segment } of graphemes.segment(line + ' ')) {
      if (Object.hasOwn(usage, segment)) group.push(segment);
      else if (group.length) {
        if (group.length > 1) combinations.add(group.join(''));
        group = [];
      }
    }
  }
  const source = contextSources[char];
  if (!source && !combinations.size) return faq;
  return { ...faq, ...(source && { source }), ...(combinations.size && { combinations: [...combinations] }) };
}

function metadata(row, lang, name, lead, flag) {
  const { char, images } = row;
  const i = LANGS.indexOf(lang);
  const { list, sentences } = localeTools[lang];
  const formats = [...new Set(images.map(image => image.ext.toUpperCase()))];
  const files = list.format(formats);
  const heading = flag ? name : [name, name + ' emoji', 'Emoji de ' + name, 'Emoji de ' + name][i];
  const label = flag ? heading + ' (' + flag + ')' : row.ref.times
    ? name + ' (' + row.ref.times.join(', ') + ')' : heading;
  const meaning = ['значение эмодзи', 'meaning', 'significado', 'significado'][i];
  const action = ['скопировать и скачать', 'copy and download', 'copiar y descargar', 'copiar e baixar'][i];
  const shorter = ['скачать', 'download', 'descargar', 'baixar'][i];
  const flagAction = ['скопировать эмодзи и скачать', 'copy emoji and download', 'copiar emoji y descargar', 'copiar emoji e baixar'][i];
  const endings = row.ref.times ? [
    ['эмодзи часов', 'clock emoji', 'emoji de reloj', 'emoji de relógio'][i] + ' · ' + files,
    files,
  ] : flag ? [
    flagAction + ' ' + files,
    shorter + ' ' + files,
    files,
  ] : [
    meaning + ', ' + action + ' ' + formats.join(', '),
    meaning + ', ' + shorter + ' ' + files,
    meaning + ' · ' + files,
    files,
  ];
  const ending = endings.find(text => Array.from(label + ' — ' + text).length <= 64);
  const compact = flag || row.ref.times ? label : name;
  const title = char + ' ' + (ending ? label + ' — ' + ending : compact + (flag ? ' ' : ' — ') + formats.join('/'));

  // The text on the page stays complete. Keep sentence boundaries in the snippet.
  const source = mentions(lead, char) ? lead : char + ' ' + lead;
  const download = [
    'Скопируйте эмодзи или скачайте ' + files + '.',
    'Copy the emoji or download ' + files + '.',
    'Copia el emoji o descárgalo en ' + files + '.',
    'Copie o emoji ou baixe em ' + files + '.',
  ][i];
  const first = sentences.segment(source)[Symbol.iterator]().next().value.segment.trim();
  // A short opening sentence may just identify the flag. Keep the visual
  // distinction or usage detail ahead of a repeated download instruction.
  const candidates = [source + ' ' + download, source, first + ' ' + download];
  const description = candidates.find(text => Array.from(text).length <= 165) || first;
  return { title, heading, description };
}

function pageName(row, lang, official = displayName(row.item, lang)) {
  const heading = notes[localized(lang, row.url)]?.heading || usage[row.char]?.[lang]?.heading;
  if (heading) return heading;
  return row.ref.region
    ? official.replace(/^Flag: (.+)$/, '$1 flag').replace(/^bandeira:/, 'Bandeira:')
    : official;
}

function describe(row, lang) {
  const { item, char, key, codes, url } = row;
  const i = LANGS.indexOf(lang);
  const note = notes[localized(lang, url)];
  const editorial = usage[char]?.[lang];
  const official = displayName(item, lang);
  const flag = row.ref.region;
  const regionalPair = flag?.length === 2;
  const name = pageName(row, lang, official);
  const shortcuts = shortcodes.codes[char] || [];
  // A corrected translation can remain searchable without being presented
  // as a synonym in the definition, image metadata or exported aliases.
  const previous = editorial?.legacyForSearch && name !== official;
  const terms = [...new Set([...(annotations[char]?.[lang] || []),
    ...(searchTerms[char]?.[lang] || []), ...(previous ? [official] : [])])];
  const aliases = [...new Set([flag ? row.ref.regionNames[lang] : !previous && official, editorial?.alias, ...(row.ref.times || []), ...shortcuts].filter(alias =>
    alias && alias.toLowerCase() !== name.toLowerCase()))];
  const lead = note?.lead || editorial?.meaning || meanings[key]?.[lang];
  const { title, heading, description } = metadata(row, lang, name, lead, flag);
  const example = editorial?.example;
  const sample = example && (mentions(example, char) ? example : `${example} ${char}`);
  const pair = bySymbol.get(char);
  const other = pair?.slice(0, 2).find(c => char !== c);
  const unicode = codes.map(c => 'U+' + c.toUpperCase()).join(' ');
  if (flag && !aliases.includes(flag)) aliases.push(flag);
  // Keep the full label for phrase matching. Shortcodes, times and region
  // identifiers have their own exact lookup and are never tokenized as names.
  const labels = aliases.filter(label =>
    label !== flag && !shortcuts.includes(label) && !row.ref.times?.includes(label));
  const parts = row.parts?.map(part => part.char).join(' + ');
  const keycap = codes.at(-1) === '20e3';
  const base = keycap && String.fromCodePoint(parseInt(codes[0], 16));
  const technical = regionalPair ? [
    `В ${char} соединены два региональных индикатора. Если устройство не поддерживает флаги, вместо рисунка могут появиться буквы ${flag}.`,
    `The ${char} flag combines two regional indicators for ${flag}. Devices without flag support may show the letters.`,
    `La bandera ${char} combina dos indicadores regionales de ${flag}. Algunos dispositivos muestran solo las letras.`,
    `A bandeira ${char} combina dois indicadores regionais de ${flag}. Alguns aparelhos mostram apenas as letras.`,
  ] : flag ? [
    `В основе ${char} — чёрный флаг 🏴. Невидимые символы задают код ${flag}. Если приложение их не распознаёт, на экране может остаться только чёрный флаг.`,
    `${char} starts with a black flag 🏴. Invisible tag characters identify ${flag}. An app that does not recognize them may show just the black flag.`,
    `La secuencia ${char} empieza por una bandera negra 🏴. Unos caracteres invisibles identifican el código ${flag}. Si la aplicación los ignora, puede aparecer solo la bandera negra.`,
    `A sequência ${char} começa com uma bandeira preta 🏴. Caracteres invisíveis identificam o código ${flag}. Se o aplicativo os ignorar, pode aparecer apenas a bandeira preta.`,
  ] : keycap ? [
    `Клавиша ${char} состоит из знака «${base}», селектора эмодзи U+FE0F и обрамления U+20E3. Скопируйте все три кода, чтобы сохранить вид клавиши.`,
    `The ${char} keycap combines “${base}”, the emoji selector U+FE0F and the enclosing keycap U+20E3. Copy all three code points to keep the keycap.`,
    `La tecla ${char} combina el signo «${base}», el selector de emoji U+FE0F y el marco de tecla U+20E3. Copia los tres códigos para conservar la tecla.`,
    `A tecla ${char} combina o sinal “${base}”, o seletor de emoji U+FE0F e a moldura de tecla U+20E3. Copie os três códigos para manter a tecla.`,
  ] : parts ? [
    `${char} состоит из ${parts}. Между ними стоит невидимый соединитель U+200D. Без поддержки этой комбинации устройство может показать символы по отдельности.`,
    `${char} combines ${parts} with an invisible joiner (U+200D). Devices that do not support this sequence may show the parts separately.`,
    `${char} combina ${parts} mediante un conector invisible (U+200D). Si el dispositivo no admite esta secuencia, puede mostrar los símbolos por separado.`,
    `${char} combina ${parts} com um caractere de junção invisível (U+200D). Se o aparelho não reconhecer a sequência, os símbolos podem aparecer separados.`,
  ] : codes.includes('fe0f') ? [
    `В ${char} код U+FE0F запрашивает оформление эмодзи. Если его убрать, знак может отобразиться как обычный текст.`,
    `In ${char}, U+FE0F requests emoji presentation. Removing it may turn the symbol into plain text.`,
    `En ${char}, U+FE0F solicita la presentación como emoji. Sin él, el símbolo puede verse como texto.`,
    `Em ${char}, U+FE0F solicita a apresentação como emoji. Sem ele o símbolo pode aparecer como texto.`,
  ] : null;
  const htmlCode = codes.map(c => `&#x${c.toUpperCase()};`).join('');
  const specific = pair ? {
    id: 'difference',
    q: [`Чем ${char} отличается от ${other}?`, `How do ${char} and ${other} differ?`, `¿Qué diferencia hay entre ${char} y ${other}?`, `Qual é a diferença entre ${char} e ${other}?`][i],
    a: pair[i + 2],
  } : regionalPair ? {
    id: 'flag-display',
    q: [
      `Как отправить ${char}, если вместо флага видны буквы ${flag}?`,
      `How can I send ${char} if I only see the letters ${flag}?`,
      `¿Cómo envío ${char} si solo se ven las letras ${flag}?`,
      `Como enviar ${char} se só aparecem as letras ${flag}?`,
    ][i],
    a: [
      'Скачайте флаг в PNG и прикрепите его к сообщению как картинку. Так рисунок сохранится независимо от шрифта получателя.',
      'Download the flag as a PNG and attach it as an image. The design stays the same regardless of the recipient’s font.',
      'Descarga la bandera en PNG y adjúntala como imagen. El diseño se conserva aunque el destinatario use otra fuente.',
      'Baixe a bandeira em PNG e anexe a imagem à mensagem. O desenho fica igual mesmo que a outra pessoa use outra fonte.',
    ][i],
  } : undefined;
  return { name, aliases, labels, terms, title, heading, description, lead, sample, other, specific, note, unicode,
    design: flagDesigns[flag || char],
    htmlCode, shortcuts, shortcodeSource: shortcuts.length ? shortcodes.source : undefined,
    technical: technical?.[i], question: contextQuestion(char, lang), appearance: editorial?.appearance };
}

function validateEditorial(catalog) {
  const keys = new Set(catalog.rows.map(row => row.key));
  if (!keys.size) throw new Error('Empty emoji catalog');
  // Designs describe the artwork on the flags page, including non-regional
  // symbols. The regional code keeps visually identical flags distinct.
  const flags = catalog.categories.get('flags');
  if (Object.keys(flagDesigns).length !== flags.length) throw new Error('Flag design count mismatch');
  for (const { char, ref } of flags) {
    const design = flagDesigns[ref.region || char];
    if (!design || !/^[a-z]+(?: [a-z]+)*$/.test(design) ||
        new Set(design.split(' ')).size !== design.split(' ').length) throw new Error('Invalid flag design for ' + char);
  }
  for (const [key, translations] of Object.entries(meanings)) {
    if (!keys.has(key) || LANGS.some(lang => !translations[lang]?.trim())) throw new Error('Invalid emoji meaning ' + key);
  }
  for (const char of Object.keys(usage)) {
    if (!catalog.byChar.has(char)) throw new Error('Unknown emoji in usage.json: ' + char);
  }
  // Colloquial search terms belong to one locale. They do not replace CLDR
  // translations and never become the page title or an image description.
  for (const [char, byLanguage] of Object.entries(searchTerms)) {
    if (!catalog.byChar.has(char)) throw new Error('Unknown search term target ' + char);
    for (const [lang, words] of Object.entries(byLanguage)) {
      if (!LANGS.includes(lang) || !Array.isArray(words) || !words.length ||
          words.some(word => !/^[\p{L}\p{M}\p{N}]{3,}$/u.test(word)) || new Set(words).size !== words.length) {
        throw new Error('Invalid search terms for ' + char + ' ' + lang);
      }
    }
  }
  for (const [char, source] of Object.entries(contextSources)) {
    if (!source.name?.trim() || !/^https:\/\/[^\s<>"]+$/.test(source.url) ||
        LANGS.some(lang => !usage[char]?.[lang]?.faq)) throw new Error('Invalid FAQ source for ' + char);
  }
  const registered = new Set();
  for (const [char, shortcuts] of Object.entries(shortcodes.codes)) {
    if (!catalog.byChar.has(char) || !shortcuts.length) throw new Error('Invalid shortcode entry for ' + char);
    for (const code of shortcuts) {
      if (!/^:[a-z0-9_+-]+:$/.test(code) || registered.has(code)) throw new Error('Invalid shortcode ' + code);
      registered.add(code);
    }
  }
  // Start with the catalog so a brand new emoji cannot silently lose its copy.
  for (const { char, key, images } of catalog.rows) {
    for (const lang of LANGS) {
      const entry = usage[char]?.[lang];
      const fields = {
        alias: entry?.alias ?? shortcodes.codes[char]?.[0], example: entry?.example,
        meaning: entry?.meaning ?? meanings[key]?.[lang],
        question: entry?.faq?.q, answer: entry?.faq?.a,
      };
      if (entry?.heading !== undefined) fields.heading = entry.heading;
      if (LANGS.some(code => usage[char]?.[code]?.appearance)) {
        const captions = entry?.appearance;
        if (!images.length || Object.keys(captions || {}).length !== images.length) {
          throw new Error('Emoji design mismatch for ' + char + ' ' + lang);
        }
        for (const { label } of images) fields[label] = captions[label.toLowerCase()];
      }
      for (const [field, value] of Object.entries(fields)) {
        if (typeof value !== 'string' || !value.trim() || /<unk>|�|▁|\{\{|\bundefined\b/i.test(value)) {
          throw new Error('Invalid emoji ' + field + ' for ' + char + ' ' + lang + ' (' + key + ')');
        }
      }
    }
  }
  if (bySymbol.size !== 2 * comparisons.length) throw new Error('Emoji comparison pairs must be unique');
  for (const [a, b, ...answers] of comparisons) {
    if (!catalog.byChar.has(a) || !catalog.byChar.has(b) || answers.length !== LANGS.length ||
        answers.some(text => !text?.includes(a) || !text?.includes(b))) throw new Error('Invalid comparison ' + a + b);
  }
}

module.exports = { describe, pageName, contextQuestion, comparisons, validateEditorial };
