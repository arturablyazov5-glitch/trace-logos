'use strict';
const p = require('node:path');
const { loadTemplate } = require('./render');
const { BASE_ORIGIN: site, escAttr, escHtml } = require('./en-transform');
const { imageMeta } = require('./emoji-art');
const { unicodeData } = require('./emoji-catalog');
const { pageName } = require('./emoji-insights');
const { hub, words, localized } = require('./emoji-collections');
const { sequencePath: path, glossary } = require('./emoji-sequences');
const { renderCollection } = require('./emoji-collection-page');
const extraHead = loadTemplate(p.resolve(__dirname, '../../templates/emoji-decoder-head.html'));

const copy = {
  ru: {
    title: 'Что значит сочетание эмодзи? Расшифровка и примеры',
    heading: 'Что означают эмодзи вместе',
    lead: 'Вставьте эмодзи из сообщения и посмотрите, что значит каждый знак. Сравните сочетания 👉👈, 🤍🫶 и 👁️👄👁️ и скопируйте подходящий вариант.',
    prompt: 'Вставьте эмодзи или сообщение', hint: 'Например, 🥺👉👈', sample: 'Попробовать',
    note: 'Разбор работает в браузере. Можно вставить знак или его код, например U+1F90D.',
    loading: 'Загружаем словарь…', empty: 'Эмодзи не найдены. Попробуйте один из примеров.',
    unavailable: 'Не удалось загрузить словарь. Попробуйте ещё раз или выберите сочетание ниже.',
    unknown: 'Этого знака пока нет в словаре.', context: 'У этого сочетания могут быть разные прочтения. Сверьте значения отдельных знаков с текстом сообщения.',
    about: 'Как читать сочетания', origin: 'Смысл зависит от собеседников и ситуации. Например, 🤜🤛 — два отдельных эмодзи, а 🤝 — один. Названия и состав символов сверены с Unicode. Объяснения и примеры подготовлены редакцией Trace Logos.',
    display: 'Почему вместо эмодзи квадрат или буквы?',
    replacement: 'Это символ замены. По нему нельзя узнать, какой знак был в исходном тексте. Попросите прислать оригинал ещё раз.',
    shape: 'В поле обычный геометрический знак. Если вместо эмодзи на экране квадрат, скопируйте сам знак из сообщения целиком.',
    joiner: 'Этот невидимый знак соединяет части эмодзи. Скопируйте его вместе с соседними символами.',
    textStyle: 'Этот невидимый знак указывает на текстовый вариант. Скопируйте и символ перед ним.',
    emojiStyle: 'Этот невидимый знак запрашивает оформление эмодзи. Скопируйте и символ перед ним.',
    indicator: 'Это один региональный индикатор. Чтобы распознать флаг страны, нужны два соседних индикатора.',
    modifier: 'Это модификатор тона кожи. Для разбора вставьте его вместе с жестом или человеком.',
    copyLink: 'Ссылка на разбор', clear: 'Очистить', jump: 'Выбрать тему', example: 'Пример', more: 'Все значения эмодзи',
  },
  en: {
    title: 'Emoji combo meanings and examples — emoji decoder',
    heading: 'What do these emoji mean together?',
    lead: 'Paste a message to look up each emoji. Find out how people use combos like 👉👈, 🤍🫶 and 👁️👄👁️, and copy one to your chat.',
    prompt: 'Paste emoji or a message', hint: 'Try 🥺👉👈', sample: 'Try an example',
    note: 'Your browser processes the text. You can also paste a code like U+1F90D.',
    loading: 'Loading the glossary…', empty: 'No emoji found. Try one of the examples.',
    unavailable: 'Couldn’t load the glossary. Try again or browse the examples below.',
    unknown: 'This symbol isn’t in the glossary yet.', context: 'This combination can have several readings. Consider what each emoji means in the context of the message.',
    about: 'How to read emoji combos', origin: 'A reading depends on who is talking and the situation. For example, 🤜🤛 is two separate emoji, while 🤝 is one. Unicode documents names and sequences. Trace Logos editors wrote the interpretations and examples.',
    display: 'Why does an emoji look like a box or letters?',
    replacement: 'This is a replacement character. It cannot tell you what the original symbol was. Ask the sender for a fresh copy of the original.',
    shape: 'The input contains a geometric symbol. If an emoji looks like a box, copy the full symbol from the original message.',
    joiner: 'This invisible joiner connects emoji parts. Copy it together with the surrounding characters.',
    textStyle: 'This invisible selector requests a text style. Copy the preceding character too.',
    emojiStyle: 'This invisible selector requests an emoji style. Copy the preceding character too.',
    indicator: 'This is one regional indicator. A country flag needs a pair of adjacent indicators.',
    modifier: 'This is a skin tone modifier. Paste it with the gesture or person it belongs to.',
    copyLink: 'Link to this meaning', clear: 'Clear', jump: 'Choose a topic', example: 'Example', more: 'All emoji meanings',
  },
  es: {
    title: 'Qué significan los emojis juntos — combinaciones y ejemplos',
    heading: '¿Qué significan estos emojis juntos?',
    lead: 'Pega un mensaje para ver qué significa cada emoji. Descubre cómo se usan combinaciones como 👉👈, 🤍🫶 y 👁️👄👁️ y cópialas para tu chat.',
    prompt: 'Pega emojis o un mensaje', hint: 'Por ejemplo, 🥺👉👈', sample: 'Prueba un ejemplo',
    note: 'El texto se analiza en tu navegador. También puedes pegar un código como U+1F90D.',
    loading: 'Cargando el glosario…', empty: 'No se encontraron emojis. Prueba uno de los ejemplos.',
    unavailable: 'No se pudo cargar el glosario. Inténtalo de nuevo o consulta los ejemplos de abajo.',
    unknown: 'Este símbolo aún no figura en el glosario.', context: 'La combinación puede tener varias lecturas. Compara los significados de cada emoji con el texto del mensaje.',
    about: 'Cómo interpretar las combinaciones', origin: 'La interpretación depende de quién habla y de la situación. Por ejemplo, 🤜🤛 son dos emojis distintos y 🤝 es uno solo. Los nombres y las secuencias proceden de Unicode. El equipo de Trace Logos preparó las interpretaciones y los ejemplos.',
    display: '¿Por qué veo un cuadrado o letras en vez del emoji?',
    replacement: 'Es el carácter de sustitución. No permite identificar el símbolo que había antes. Pide que te reenvíen el original.',
    shape: 'Has introducido un símbolo geométrico. Si ves un cuadrado en lugar del emoji, copia el símbolo completo del mensaje original.',
    joiner: 'Este conector invisible une las partes de un emoji. Cópialo junto con los caracteres que lo rodean.',
    textStyle: 'Este selector invisible pide el estilo de texto. Copia también el carácter anterior.',
    emojiStyle: 'Este selector invisible pide el estilo de emoji. Copia también el carácter anterior.',
    indicator: 'Es un indicador regional. Para reconocer la bandera de un país se necesitan dos indicadores seguidos.',
    modifier: 'Es un modificador del tono de piel. Pégalo junto al gesto o a la persona que modifica.',
    copyLink: 'Enlace al significado', clear: 'Borrar', jump: 'Elige un tema', example: 'Ejemplo', more: 'Todos los significados',
  },
  'pt-br': {
    title: 'O que os emojis juntos significam? Combinações e exemplos',
    heading: 'O que esses emojis significam juntos?',
    lead: 'Cole uma mensagem para ver o significado de cada emoji. Entenda como usar combinações como 👉👈, 🤍🫶 e 👁️👄👁️ e copie a que quiser para a conversa.',
    prompt: 'Cole emojis ou uma mensagem', hint: 'Por exemplo, 🥺👉👈', sample: 'Experimente',
    note: 'O navegador analisa o texto. Você também pode colar um código como U+1F90D.',
    loading: 'Carregando o glossário…', empty: 'Nenhum emoji encontrado. Tente um dos exemplos.',
    unavailable: 'Não foi possível carregar o glossário. Tente de novo ou veja os exemplos abaixo.',
    unknown: 'Este símbolo ainda não está no glossário.', context: 'A combinação pode ter várias leituras. Compare o significado de cada emoji com o texto da mensagem.',
    about: 'Como interpretar as combinações', origin: 'A leitura depende de quem conversa e da situação. Por exemplo, 🤜🤛 são dois emojis separados e 🤝 é um só. Os nomes e as sequências vêm do Unicode. A equipe do Trace Logos preparou as interpretações e os exemplos.',
    display: 'Por que vejo um quadrado ou letras no lugar do emoji?',
    replacement: 'Este é o caractere de substituição. Não dá para identificar o símbolo anterior a partir dele. Peça o envio do original outra vez.',
    shape: 'Você inseriu uma forma geométrica. Se aparecer um quadrado no lugar de um emoji, copie o símbolo inteiro da mensagem original.',
    joiner: 'Esse conector invisível une partes de um emoji. Copie os caracteres à volta junto com ele.',
    textStyle: 'Esse seletor invisível pede o estilo de texto. Copie também o caractere anterior.',
    emojiStyle: 'Esse seletor invisível pede o estilo de emoji. Copie também o caractere anterior.',
    indicator: 'Este é um indicador regional. Para reconhecer a bandeira de um país, são necessários dois indicadores seguidos.',
    modifier: 'Este é um modificador de tom de pele. Cole junto com o gesto ou a pessoa a que ele se refere.',
    copyLink: 'Link do significado', clear: 'Limpar', jump: 'Escolha um tema', example: 'Exemplo', more: 'Todos os significados',
  },
};

function decoderPage(index, lang, dictionary, alternates) {
  const { groups, bySequence } = index.sequences;
  const t = words(lang), c = copy[lang];
  const href = url => localized(lang, url);
  const page = site + href(path);
  const crumbs = [["Trace Logo's", '/'], [t.emoji, '/emoji/'], [t.combos, path]];
  const breadcrumbs = crumbs.map(([name, url]) => url === path
    ? `<span class="current" aria-current="page">${escHtml(name)}</span>`
    : `<a href="${href(url)}">${escHtml(name)}</a>`).join('<span class="sep">/</span>');
  const labels = ['loading','empty','unavailable','unknown','context','copyLink',
    'replacement','shape','joiner','textStyle','emojiStyle','indicator','modifier'].map(key =>
    `data-${key.toLowerCase()}="${escAttr(c[key])}"`).join(' ');
  const samples = ['🥺👉👈', '🤍🫶', '👁️👄👁️', '🧑🏽‍💻☕'];
  const tools = `<div class="emoji-decoder" data-copy="${t.copy}" data-combo-label="${t.copyCombo}" ${labels} hidden>
    <label for="decode-input">${c.prompt}</label>
    <div class="decode-line">
      <input id="decode-input" type="text" autocomplete="off" spellcheck="false" maxlength="1024" placeholder="${c.hint}" aria-describedby="decode-note" aria-controls="decode-result">
      <button type="button" class="btn btn-secondary" data-clear>${c.clear}</button>
    </div>
    <small id="decode-note">${c.note}</small>
    <div class="decode-try"><span>${c.sample}</span> ${samples.map(emoji =>
      `<button type="button" data-try="${emoji}">${emoji}</button>`).join('')}</div>
    <div id="decode-result" aria-live="polite" aria-atomic="true"></div>
  </div>`;
  const sections = groups.map(group => {
    const cards = group.entries.map(({ emoji, parts, id, text, phrase, set }) => {
      const links = [...new Set(parts)].map(row => `<a href="${href(row.url)}">${row.char} ${escHtml(pageName(row, lang))}</a>`);
      const example = !phrase ? '' : `<p class="sequence-example"><a href="${href(hub + set.slug + '/#combinations')}">${c.example}</a> · ${escHtml(phrase[lang])} ${emoji}</p>`;
      return `<li id="${id}">
        <div class="sequence-line"><h3><a href="#${id}" title="${c.copyLink}">${emoji}</a></h3>
          <button type="button" data-char="${emoji}" aria-label="${t.copyCombo} ${emoji}">${t.copy}</button></div>
        <p>${escHtml(text[lang])}</p>${example}
        <div class="sequence-links">${links.join(' · ')}</div>
      </li>`;
    });
    return `<section class="sequence-group" id="${group.id}"><h2>${escHtml(group.title[lang])}</h2><ul>${cards.join('')}</ul></section>`;
  });
  const nav = groups.map(g => `<a href="#${g.id}">${escHtml(g.title[lang])}</a>`).join('');
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, url], i) => ({
        '@type': 'ListItem', name, position: i + 1, item: site + href(url),
      })) },
      { '@type': 'CollectionPage', '@id': page, url: page, inLanguage: Intl.getCanonicalLocales(lang)[0],
        name: c.heading, description: c.lead, relatedLink: site + href(hub),
        mainEntity: { '@type': 'ItemList', numberOfItems: bySequence.size,
          itemListElement: [...bySequence.values()].map(({ emoji, id, text }, i) => ({
            '@type': 'ListItem', position: i + 1, name: emoji, description: text[lang], url: page + '#' + id,
          })),
        },
      },
    ],
  };
  const first = index.catalog.byChar.get('🫶');
  const cover = first.images[0];
  return renderCollection({
    REL: '/', HOME_REL: lang === 'ru' ? '/' : '/en/', DATA_BASE: '/',
    TITLE: escHtml(c.title), HEADING: escHtml(c.heading), DESCRIPTION: escAttr(c.lead),
    FEED_URL: site + href(glossary), EXTRA_HEAD: extraHead, ALTERNATES: alternates(path), BREADCRUMBS: breadcrumbs,
    URL: site + localized(lang === 'ru' ? 'ru' : 'en', path),
    IMAGE: site + cover.href, IMAGE_META: imageMeta(cover), IMAGE_ALT: escAttr(pageName(first, lang) + ' — ' + cover.label),
    SCHEMA: JSON.stringify(schema).replaceAll('<', '\\u003c'),
    BODY: tools + `<nav class="emoji-links" aria-label="${c.jump}">${nav}</nav>` + sections.join(''),
    FOOT: `<section class="emoji-more"><h2>${c.about}</h2><p class="category-desc">${escHtml(c.origin)} <a href="${unicodeData}">Unicode Emoji 18.0 ↗</a></p>
      <nav class="emoji-links" aria-label="${t.emoji}"><a href="${href('/emoji/')}">${c.more}</a>
        <a href="${href(hub)}">${t.title}</a>
        <a data-display-guide href="${href('/blog/pochemu-ne-otobrazhayutsya-emodzi/')}">${c.display}</a>
        <a href="${href(glossary)}">JSON</a></nav></section>`,
    FEEDBACK: `data-copied="${escAttr(dictionary['toast.copiedEmojiChar'])}" data-copy-error="${escAttr(dictionary['toast.copyError'])}"`,
  }, path, lang, dictionary);
}

module.exports = { decoderPage };
