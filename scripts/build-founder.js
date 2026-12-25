#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const { loadTemplate } = require('./lib/render');
const { renderCatalogStats } = require('./lib/catalog-stats');
const { ORGANIZATION, PERSON, profiles, channels, projectLinks } = require('./lib/site-publisher');

const root = path.resolve(__dirname, '..');
const fullName = 'Мансуров Рафаэль Радионович';
const profile = {
  url: PERSON.url,
  title: 'Рафаэль Мансуров — лэндолог, разработчик сайтов и основатель Trace Logos',
  description: 'Рафаэль Мансуров — лэндолог и основатель Trace Logos. Разрабатываю сайты для бизнеса от интервью до запуска. Мой опыт, примеры работ, условия и контакты.',
};
const caseSlug = 'kak-ya-sozdal-trace-logos';

// The same answers appear in the profile and in its structured data.
const terms = [
  ['Как мы подписываем договор?',
    'Заключаю договор с каждым заказчиком. В нём мы фиксируем объём работ, сроки и порядок оплаты. Договор и акт выполненных работ подписываем электронной подписью.'],
  ['Как платить и получить чек?',
    'Работаю по предоплате. Можем разбить платежи по этапам. На каждый платёж формирую официальный чек в приложении «Мой налог» и передаю его вам.'],
  ['Что будет, если вы нарушите сроки?',
    'Я несу финансовую ответственность за нарушение сроков и выплачиваю неустойку согласно договору и законодательству.'],
  ['Можно ли вернуть предоплату?',
    'Условия возврата зависят от договора, обстоятельств и законодательства. Если вы решите остановить проект, разберём, какие работы я уже выполнил и какая сумма подлежит возврату.'],
  ['Кому принадлежат домен и хостинг?',
    'Оформляю домен и хостинг на вас. На созвоне показываю готовый сайт. Вместе проверяем его, согласовываем результат и подписываем акт. Вы получаете сайт и доступ к серверу.'],
  ['Какие права и файлы я получу после сдачи сайта?',
    'После сдачи проекта передаю вам исключительные права на созданные мной материалы по условиям договора. Для сторонних шрифтов, изображений и других материалов действуют их лицензии. Рабочие файлы Figma и отдельные репозитории в стандартный комплект не входят.'],
  ['Какие правки вы делаете бесплатно?',
    'Свои ошибки при разработке исправляю бесплатно без ограничения по сроку. После первых 1 000–2 000 посетителей анализирую их поведение и при необходимости бесплатно вношу правки по итогам разбора. Дополнительные пожелания и новые функции оплачиваются отдельно.'],
  ['Почему вы перешли с ИП на самозанятость?',
    'Раньше я работал как ИП. Из-за размера обязательных страховых взносов перешёл на самозанятость. Сейчас плачу налог на профессиональный доход. Для проверки статуса на сайте ФНС нужны мой ИНН и дата проверки.'],
];

const questions = [
  ['Что написать вам, чтобы обсудить сайт?',
    'Расскажите, чем занимается ваша компания, кто ваши клиенты и что они должны сделать на сайте. Например, выбрать товар, записаться на приём или запросить расчёт. Если сайт уже есть, пришлите ссылку и расскажите, что хотите изменить.'],
  ['Нужно ли заранее готовить тексты?',
    'Тексты я пишу сам по итогам интервью. Если у вас есть презентация, каталог или переписка с частыми вопросами покупателей, они помогут мне разобраться в продукте.'],
  ['Сколько времени нужно выделить на интервью?',
    'Обычно мы разговариваем 4–5 часов, иногда дольше. Обсуждаем, как люди выбирают ваш продукт, какие вопросы задают перед покупкой и почему могут отказаться.'],
  ['Когда я смогу увидеть структуру и тексты сайта?',
    'До начала дизайна я покажу прототип на созвоне. Вы увидите порядок блоков, заголовки, тексты и кнопки. Вместе проверим, как посетитель пройдёт от первого экрана до заявки.'],
  ['На чём вы делаете сайты?',
    'Дизайн делаю в Figma. Для вёрстки использую Tilda или Taptop. Адаптирую страницы под разные экраны, подключаю формы и интеграции, проверяю отправку заявок.'],
  ['Как вы поймёте, что на сайте нужно что-то изменить?',
    'После первых 1 000–2 000 посетителей смотрю в Яндекс Метрике, где люди останавливаются на пути к заявке. Если посетители открывают форму, но не отправляют её, проверяю поля и подсказки об ошибках.'],
];

function renderQuestions(items) {
  return items.map(([name, text]) =>
    `<details class="faq-item"><summary class="faq-q">${name}</summary><p class="faq-a">${text}</p></details>`
  ).join('\n      ');
}

const ref = id => ({ '@id': id });
function graph() {
  const { url, title, description } = profile;
  const crumbs = [[ORGANIZATION.name, ORGANIZATION.url], [PERSON.name, profile.url]];
  const person = {
    ...PERSON, alternateName: [fullName, PERSON.alternateName], image: profile.url + 'portrait.jpg',
    givenName: 'Рафаэль', familyName: 'Мансуров', additionalName: 'Радионович',
    mainEntityOfPage: ref(profile.url + '#profile'),
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage', ...ref(url + '#profile'), url, name: title, description,
        inLanguage: 'ru', author: ref(person['@id']), mainEntity: ref(person['@id']),
        breadcrumb: ref(url + '#breadcrumbs'), publisher: ref(ORGANIZATION['@id']),
        about: ref(person['@id']), mentions: ref(url + '#service'), hasPart: ref(url + '#faq'),
      },
      person,
      ...channels.map(({ name, url }) => ({
        '@type': 'WebPage', '@id': url, url, name: PERSON.name + ' в ' + name, author: ref(person['@id']),
      })),
      { ...ORGANIZATION, alternateName: 'Trace Logos' },
      {
        '@type': 'Service', ...ref(url + '#service'), url: url + '#process',
        name: 'Разработка сайтов', provider: ref(person['@id']),
      },
      {
        '@type': 'FAQPage', ...ref(url + '#faq'), inLanguage: 'ru',
        mainEntity: [...questions, ...terms].map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
      {
        '@type': 'BreadcrumbList', ...ref(url + '#breadcrumbs'),
        itemListElement: crumbs.map(([name, item], i) => ({
          '@type': 'ListItem', position: i + 1, name, item,
        })),
      },
    ],
  };
}

function linkButtons(links, personal = false) {
  const arrow = loadTemplate(path.join(root, 'templates/partials/founder-arrow.html'));
  return links.map(({ name, url, icon }) => {
    const mark = icon
      ? `<img loading="lazy" class="logo" src="/assets/logos/svgs/${icon}.svg" width="21" height="21" alt="">`
      : `<span class="profile-arrow">${arrow}</span>`;
    return `<a href="${url}"${personal ? ' rel="me"' : ''}>${mark}${name}</a>`;
  }).join('\n      ');
}

function render(content) {
  const directory = new URL(profile.url).pathname.slice(1);
  const rel = '../'.repeat(directory.split('/').length - 1);
  const vars = {
    FULL_NAME: fullName, REL: rel, HOME_REL: rel, TITLE: profile.title, DESCRIPTION: profile.description, URL: profile.url,
    GRAPH: JSON.stringify(graph(), null, 2),
    PROFILES: linkButtons(profiles, true),
    CHANNELS: linkButtons(channels),
    PROJECT_LINKS: linkButtons(projectLinks),
    HISTORY_LINK: content.CASE_STUDY
      ? `<a class="btn" href="/blog/${caseSlug}/">Кейс Trace Logos</a>`
      : '',
    ...content,
  };
  return loadTemplate(path.join(root, 'templates/founder.html'))
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!Object.hasOwn(vars, key)) throw new Error('Unknown founder placeholder ' + key);
      return vars[key];
    });
}

// Only link to the case when it is included in the blog release.
function hasPublishedCase() {
  if (!fs.existsSync(path.join(root, 'blog/posts', caseSlug + '.md'))) return false;
  const index = fs.readFileSync(path.join(root, 'blog/index.html'), 'utf8');
  if (index.includes(`<a class="blog-card" href="${caseSlug}/"`)) return true;
  if (process.argv.includes('--dry-run')) return false;
  throw new Error('Missing blog card for ' + caseSlug);
}

// Only the opt-in local preview gets empty layouts. Published slides are
// individual HTML partials, so their contents and source links work without JS.
function clientMaterials(preview) {
  const partial = file => loadTemplate(path.join(root, 'templates/partials', file));
  const sections = [
    {
      id: 'client-cases', heading: 'Сайты для <em>заказчиков</em>',
      description: 'В каждом кейсе разберу задачу заказчика, покажу решение и расскажу, как мы оценили результат после запуска',
      slides: [],
      previewSlides: () => [
        ['design', 'Выбор упаковки по весу'],
        ['prototype', 'Страница фабрики подарков'],
        ['comparison', 'Сравнение сайтов конкурентов'],
      ].map(([image, title]) => partial('founder-case-slot.html')
        .replace('{{IMAGE}}', image).replace('{{TITLE}}', title)),
    },
    {
      id: 'reviews', heading: 'Почему заказчики хотят <em>работать со мной снова</em>',
      slides: ['founder-reviews.html'],
    },
  ];
  return sections.map(section => {
    const { id, heading, description, slides, previewSlides } = section;
    if (!slides.length && !preview) return '';
    const items = slides.length ? slides.map(partial) : previewSlides();
    const vars = { ID: id, HEADING: heading, INTRO: description ? `<p class="slider-intro">${description}</p>` : '', SLIDES: items.join('\n') };
    return partial('founder-clients.html').replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key]);
  }).join('\n');
}

function renderProfile(hasCase, { preview = false } = {}) {
  return render({
    CLIENT_MATERIALS: clientMaterials(preview),
    FAQ: renderQuestions([...questions, ...terms]),
    CASE_STUDY: hasCase ? loadTemplate(path.join(root, 'templates/partials/founder-case.html'))
      .replace('{{CASE_URL}}', `/blog/${caseSlug}/`) : '',
    CATALOG_STATS: renderCatalogStats('ru', { compact: true }),
  });
}

module.exports = { caseSlug, renderProfile };
if (require.main === module) {
  const html = renderProfile(hasPublishedCase());
  const directory = new URL(profile.url).pathname.slice(1);
  if (!process.argv.includes('--dry-run')) {
    const dir = path.join(root, directory);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
  console.log(`✓ /${directory} · ${profile.title}`);
}
