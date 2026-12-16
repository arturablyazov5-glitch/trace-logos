import { icon } from './icons.js';

export const plans = JSON.parse(document.getElementById('mcp-plan-data').textContent);
const fmt = (n) => Number(n).toLocaleString('ru-RU', { useGrouping: 'always' });
const money = (n) => (n / 100).toLocaleString('ru-RU', { minimumFractionDigits: n % 100 ? 2 : 0 }) + ' ₽';
const date = (d, clock = false) =>
  new Date(d).toLocaleString('ru-RU', {
    timeZone: 'Europe/Moscow',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(clock && { hour: '2-digit', minute: '2-digit' }),
  }).replace(' г.', '');
const name = (v) => /^\w{1,32}$/.test(v.username || '') ? '@' + v.username : 'Telegram';
const support = 'https://t.me/mansurov_rafael';
const figure = '<img class="ac-art" src="layers.svg" width="320" height="268" alt="">';
const badge = (i, c = '') => `<span class="ac-icon ${c}">${icon(i)}</span>`;
const btn = (key, label, cls = '') =>
  `<button type="button" class="ac-btn ${cls}" data-action="${key}">${label}</button>`;
const link = (to, label, cls = '') => `<a class="ac-btn ${cls}" href="#${to}">${label}</a>`;
const back = (to, title) => link(to, icon('back') + title, 'ac-link');
export const notice = (text, neutral = false) => text ? `<div class="ac-note${neutral ? " ac-neutral" : ""}" role="status">${text}</div>` : '';
const heading = (title, intro = '') => `<div><h1>${title}</h1>${intro ? `<p>${intro}</p>` : ''}</div>`;
const row = (path, i, title, caption) =>
  `<a class="ac-panel ac-line ac-item" href="#${path}">${badge(i)}
  <span class="ac-grow"><strong>${title}</strong><span>${caption}</span></span>${icon('next')}</a>`;
const supportAttrs = v => v?.plan === 'pro' ? 'href="#support"' : `href="${support}" target="_blank" rel="noopener"`;
const help = v => `<a class="ac-help" ${supportAttrs(v)}>${
  icon('help')
} Написать в поддержку ${v?.plan === 'pro' ? '' : icon('external')}</a>`;

const person = v => `<div class="ac-person">${badge('user', 'ac-avatar')}<div><strong>${
  v.demo ? 'Демо-аккаунт' : name(v)
}</strong><span>${v.demo ? 'Без списаний' : 'Личный кабинет'}</span></div></div>`;
const accountActions = v => `<div class="ac-bottom">
  <a ${supportAttrs(v)}>${icon('help')}Поддержка${v.plan === 'pro' ? '' : icon('external')}</a>
  <button type="button" data-action="logout">${icon('logout')}${v.demo ? 'Выйти из демо' : 'Выйти'}</button>
</div>`;

export function navigation(v, tab) {
  const links = [
    ['home', 'home', 'Главная'],
    ['collections', 'folder', 'Коллекции'],
  ];
  if (v.active) links.push(['activity', 'chart', 'Активность']);
  if (v.plan === 'pro') links.push(['library', 'library', 'Мои SVG']);
  links.push(['setup', 'plug', 'Подключение'], ['plans', 'plans', 'Тарифы']);
  const mobile = links.filter(([key]) => key !== 'setup' && key !== 'library');
  const mobileTab = mobile.some(([key]) => key === tab) ? tab : 'profile';
  mobile.push(['profile', 'user', 'Профиль']);
  const menu = (items, current, cls) => `<nav class="${cls}" aria-label="Личный кабинет">${items.map(
    ([key, i, title]) => `<a href="#${key}"${key === current ? ' aria-current="page"' : ''}>${icon(i)}${title}</a>`
  ).join('')}</nav>`;
  return `<aside class="ac-panel ac-side">
    ${person(v)}${menu(links, tab, 'ac-sidebar-links')}${accountActions(v)}
  </aside>${menu(mobile, mobileTab, 'ac-tabbar')}`;
}

export function login(msg = '') {
  return `<div class="ac-login">
    <section class="ac-panel ac-form">
      ${
    heading(
      'Вход в личный кабинет',
      'Используйте тот же аккаунт Telegram, с которым подключили Trace Logos MCP.',
    )
  }
      ${notice(msg)}
      ${
    btn(
      'login',
      '<img src="telegram-plane.svg" width="21" height="21" alt="">Войти через Telegram',
      'ac-primary',
    )
  }
    </section>
    <div class="ac-foot">Впервые здесь? <a href="/mcp/#connect">Как подключить MCP</a></div>
    ${help()}
  </div>`;
}

function payment(v) {
  const title = v.auto ? 'Сохранённый способ оплаты' : 'Нет сохранённых способов оплаты';
  const caption = v.auto
    ? (v.renewing ? 'Продление в обработке' : `Автопродление · ${money(v.nextPrice ?? plans[v.plan].price * 100)}, ${date(v.until)}`)
    : (v.active ? `Автопродление выключено. Тариф действует до ${date(v.until)}.` : 'Способ оплаты не сохранён.');
  return `<section class="ac-panel ac-line">
    ${v.auto ? '<span aria-hidden="true" class="ac-card"></span>' : badge('card')}
    <div class="ac-grow"><h2>${title}</h2><p>${caption}</p></div>
    ${v.auto ? btn('unlink', 'Отключить автопродление', 'ac-danger') : ''}
  </section>`;
}
const renewal = (v) =>
  `<div class="ac-line ac-panel">${badge('clock')}<div class="ac-grow"><h2>Автопродление</h2>
  <p>${v.auto ? 'Оплата списывается сохранённым способом.' : 'Автоматических списаний не будет.'}</p></div>
  <span class="ac-status ${v.auto ? 'is-on' : ''}">${v.auto ? 'Включено' : 'Выключено'}</span></div>`;

function usage(v) {
  const u = v.usage;
  const title = v.active ? 'Оплачено до' : 'Лимит обновится';
  return `<section class="ac-panel ac-balance">
    ${figure}
    <div class="ac-figures">
      <h1 class="ac-tier"><i></i>Trace Logos MCP <b>${plans[v.plan].name}</b></h1>
      <div class="ac-count">${fmt(u.remaining)} <span>из ${fmt(u.limit)}</span></div>
      <progress aria-label="Осталось материалов" value="${Number(u.remaining)}" max="${
    Number(u.limit)
  }"></progress>
      <div class="ac-legends"><span>Осталось материалов</span><span>Использовано ${fmt(u.used)}</span></div>
    </div>
    <div class="ac-line ac-period">${icon('calendar')}<span class="ac-grow">${title} ${
    date(v.active ? v.until : u.resetsAt)
  }</span>
    <a class="mcp-plan-action" href="#plans">${v.active ? 'Мой тариф' : 'Выбрать тариф'}</a></div>
  </section>`;
}
const statusBlock = (i, title, desc, buttons, cls = '') =>
  `<section class="ac-panel ac-form ac-result">
  ${badge(i, cls)}${heading(title, desc)}${buttons}</section>`;
export function problem(v) {
  return statusBlock(
    'cross',
    'Не удалось загрузить данные',
    'Проверьте соединение и обновите статус перед повторной оплатой.',
    btn('refresh', 'Обновить статус', 'ac-primary') + help(v),
    'ac-warn',
  );
}
function pending(v) {
  if (v.refunding) {
    return `<section class="ac-panel ac-line">${badge('clock')}<div class="ac-grow"><h2>Оформляем возврат</h2>
    <p>Выдача новых материалов приостановлена до подтверждения возврата.</p></div>${
      btn('refresh', 'Проверить статус')
    }</section>`;
  }
  if (!v.pending) return '';
  let resume = '';
  try {
    const url = new URL(v.checkout);
    if (url.protocol === 'https:' && /(^|\.)(yookassa\.ru|yoomoney\.ru)$/i.test(url.hostname)) {
      resume = `<a class="ac-btn ac-primary" href="${
        url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
      }" data-resume>Продолжить оплату ${icon('external')}</a>`;
    }
  } catch { /* The provider may still be preparing the payment. */ }
  const timer = Number.isFinite(Date.parse(v.pendingUntil))
    ? '<span role="timer" aria-live="off">На оплату осталось <b data-countdown></b></span>'
    : '';
  return `<section class="ac-panel ac-form"><div class="ac-payment-time">${badge('clock')}${timer}</div><div><h2>Ожидаем подтверждения оплаты</h2>
    <p>Если вы уже оплатили тариф, проверьте статус. Лимит обновится после подтверждения от ЮKassa.</p></div>
    <div class="ac-actions">${resume}${btn('refresh', 'Проверить статус')}</div></section>`;
}
const canReturn = (v) => !v.demo && v.active && v.credit > 0 && !v.pending && !v.refunding && v.enabled;
function refundRow(v) {
  return canReturn(v)
    ? row(
      'refund',
      'history',
      'Возврат средств',
      'За неиспользованные материалы можно вернуть ' + money(v.credit),
    )
    : '';
}

const setupRow = () => row('setup', 'plug', 'Подключение MCP', 'Инструкции для ChatGPT, Codex, Claude и других клиентов');
const libraryRow = v => v.plan === 'pro' ? row('library', 'library', 'Мои SVG', 'Личная библиотека') : '';

export function overview(v) {
  return usage(v) + pending(v) +
    libraryRow(v) +
    row(
      'cards',
      'card',
      'Способы оплаты',
      v.auto ? 'Автопродление включено' : 'Нет сохранённых способов оплаты',
    ) + refundRow(v) +
    setupRow() +
    row('history', 'history', 'История операций', 'Платежи и возвраты') + help(v);
}
export function profile(v) {
  return heading('Профиль') +
    `<div class="ac-panel ac-profile">${person(v)}<span class="ac-status">${plans[v.plan].name}</span></div>` +
    setupRow() + libraryRow(v) +
    row(
      'cards',
      'card',
      'Способы оплаты',
      v.auto ? 'Автопродление включено' : 'Нет сохранённых способов оплаты',
    ) +
    row('history', 'history', 'История операций', 'Платежи и возвраты') + refundRow(v) +
    `<div class="ac-profile-actions">${accountActions(v)}</div>`;
}
export function cards(v) {
  return back('home', 'На главную') + heading('Способы оплаты') + renewal(v) + payment(v) + pending(v) +
    refundRow(v) + help(v);
}
export function confirmation(v, refund, origin) {
  if (refund && !canReturn(v) || !refund && !v.auto) return cards(v);
  return statusBlock(
    refund ? 'history' : 'card',
    refund ? `Вернуть ${money(v.credit)}?` : 'Отключить автопродление?',
    refund
      ? `Сумма рассчитана по остатку лимита за текущий месяц. Деньги вернутся на исходный способ оплаты. После возврата включится Free, автопродление отключится.`
      : `Мы отключим автопродление и удалим сохранённый способ оплаты. ${
        v.renewing
          ? 'Текущий платёж уже в обработке.'
          : `Тариф ${plans[v.plan].name} сохранится до ${date(v.until)}.`
      } Новых списаний не будет.`,
    `<div class="ac-actions">${link(origin, refund ? 'Отмена' : 'Оставить автопродление')}${
      btn(refund ? 'refund' : 'stop', refund ? 'Подтвердить возврат' : 'Отключить автопродление', 'ac-danger')
    }</div>`,
  );
}
export function tariffs(v) {
  const disabled = !v.enabled || v.pending || v.refunding;
  return heading('Тарифы', 'Лимит общий для всех подключённых клиентов. Поиск бесплатный') + pending(v) +
    notice(!v.enabled ? 'Новые оплаты временно недоступны.' : '') +
    `<div class="mcp-pricing"><div class="ac-plans mcp-plans">${
      Object.entries(plans).map(([id, p]) => {
        const current = id === v.plan;
        const allowed = !disabled && !current && id !== 'free' &&
          (!v.active || id === 'pro' && v.plan === 'plus');
        const template = document.getElementById('checkout-' + id);
        if (!template) return '';
        const card = template.content.firstElementChild.cloneNode(true);
        const title = card.querySelector('h3');
        title.classList.add('ac-plan-title');
        if (current) title.insertAdjacentHTML('beforeend', '<span class="ac-status is-on">Ваш тариф</span>');
        const downgrade = !current && v.active && (id === 'free' || v.plan === 'pro' && id === 'plus');
        if (allowed || downgrade) {
          const action = document.createElement('a');
          action.href = '#' + id;
          action.className = 'mcp-plan-action' + (downgrade ? ' ac-downgrade' : '');
          action.textContent = downgrade ? 'Перейти на ' + p.name
            : v.active ? 'Поднять до Pro 🔥' : 'Выбрать ' + p.name;
          card.append(action);
        }
        return card.outerHTML;
      }).join('')
    }</div></div>` + help(v);
}

function cancellation(v, selected, offer) {
  const target = plans[selected];
  const plan = plans[v.plan];
  const expiry = date(v.until);
  const transition = 'После этого включится Free.' + (selected === 'plus' ? ' Plus можно будет подключить отдельно.' : '');
  const actions = (left, right) => `<div class="ac-actions">${left}${right}</div>`;
  const lostTiers = [v.plan, ...(v.plan === 'pro' && selected === 'free' ? ['plus'] : [])];
  const features = lostTiers.flatMap(tier => [
    ...document.getElementById('checkout-' + tier).content.querySelectorAll('.mcp-plan-features li > span:first-child'),
  ].slice(2)).map(label => `<li>${label.outerHTML}</li>`).join('');
  if (offer) {
    const discount = v.auto && v.offerPrice;
    const cancel = v.auto ? btn('cancel-plan', 'Всё равно отменить ' + plan.name) : '';
    const stay = discount ? btn('accept-offer', 'Получить скидку', 'ac-primary')
      : link('plans', v.auto ? 'Оставить ' + plan.name : 'Понятно, к тарифам', 'ac-primary');
    const terms = discount
      ? `Ближайшее списание — ${expiry}. Дальше — ${plan.price} ₽ в месяц.`
      : v.auto ? `Ближайшее продление — ${expiry}.`
      : `${plan.name} действует до ${expiry}. ${transition}`;
    return `<section class="ac-panel ac-form ac-change ac-retain">
      <div class="ac-retain-cover ac-cover-${v.plan}">
        <div>${discount ? '<span class="ac-discount">−20% на следующий месяц</span>' : ''}
          <h1>Останьтесь на ${plan.name}</h1>
          ${discount ? `<div class="ac-renewal-price">${money(v.offerPrice)} <s>${plan.price} ₽</s></div>` : ''}
          <p>${fmt(plan.limit)} материалов в месяц</p>
        </div>${figure}
      </div>
      <div><h2>Что сохранится на ${plan.name}</h2>
        <ul class="mcp-plan-features ac-change-list">${features}</ul>
      </div>
      <div class="ac-plan-transition">${icon('calendar')}<span>${terms}</span></div>
      ${actions(cancel, stay)}
    </section>`;
  }
  const allowance = (tier, current) => `<div class="ac-allowance${current ? ' ac-cover-' + v.plan : ''}">
    <span>${tier.name}</span><b>${fmt(tier.limit)}</b><span>материалов в месяц</span>
  </div>`;
  return `<section class="ac-panel ac-form ac-change">
    ${heading('Уверены, что хотите перейти на ' + target.name + '?')}
    <div class="ac-compare">${allowance(plan, true)}${icon('arrow')}${allowance(target, false)}</div>
    <div><h2>На ${target.name} станут недоступны</h2>
      <ul class="mcp-plan-features ac-change-list ac-plan-losses">${features}</ul>
    </div>
    <div class="ac-plan-transition">${icon('calendar')}<span>${plan.name} действует до ${expiry}. ${transition}</span></div>
    ${actions(btn('show-offer', 'Да, уверен'), link('plans', 'Назад к тарифам', 'ac-primary'))}
  </section>`;
}

export function checkout(v, selected, offer = false) {
  const p = plans[selected];
  if (v.active && (selected === 'free' || v.plan === 'pro' && selected === 'plus')) {
    if (!v.renewing) {
      return back('plans', 'К тарифам') + cancellation(v, selected, offer);
    }
    return back('plans', 'К тарифам') +
      statusBlock(
        'plans',
        'Переход на ' + p.name,
        `Текущий тариф действует до ${date(v.until)}. После его окончания включится Free.${
          selected === 'plus' ? ' Тогда можно подключить Plus.' : ''
        }`,
        v.auto ? link('cards', 'Отключить автопродление', 'ac-primary') : '',
      );
  }
  if (
    !v.enabled || v.pending || v.refunding || v.active && (v.plan !== 'plus' || selected !== 'pro')
  ) return tariffs(v);
  return back('plans', 'К тарифам') + `<div class="ac-checkout"><form class="ac-panel ac-form" id="ac-buy"${v.recurring ? ' data-recurring' : ''} novalidate>
    ${heading('Оплата ' + p.name, fmt(p.limit) + ' материалов на месяц с момента оплаты')}
    ${
    v.active && (v.auto || v.credit > 0)
      ? notice(
        [
          v.auto && 'После оплаты Pro автопродление Plus отключится',
          v.credit > 0 && `За неиспользованные материалы Plus вернём до ${money(v.credit)}`,
        ].filter(Boolean).join('. '),
        true,
      )
      : ''
  }
    ${v.demo ? notice('В деморежиме оплата недоступна.') : ''}
    <div>
      <label>Почта для чека<span class="ac-input">${icon('mail')}<input id="ac-email" type="email" placeholder="name@example.com" required maxlength="254" autocomplete="email" aria-describedby="ac-email-error"></span></label>
      <p class="ac-field-error" id="ac-email-error" hidden></p>
    </div>
    <div><label class="ac-opt ac-privacy">
      <input id="ac-privacy" type="checkbox" required aria-describedby="ac-privacy-error">
      <span>Я согласен(а) на <a href="https://trace-logos.ru/consent/" target="_blank" rel="noopener">обработку персональных данных</a> и принимаю <a href="https://trace-logos.ru/terms/#privacy" target="_blank" rel="noopener">политику конфиденциальности</a></span>
    </label>
    <p class="ac-field-error" id="ac-privacy-error" hidden></p></div>
    <button class="ac-btn ac-primary" type="submit" aria-describedby="ac-payment-terms" ${v.demo ? 'disabled' : ''}>${
    icon('lock')
  }${v.recurring ? `Подписаться за ${p.price} ₽ в месяц` : `Оплатить ${p.price} ₽ через ЮKassa`}</button>
    <small id="ac-payment-terms">${v.recurring
    ? 'Сохраним способ оплаты для автопродления <a href="/terms/" target="_blank" rel="noopener">на этих условиях</a> с возможностью отключения в «Способах оплаты».'
    : '<span>Разовая оплата без сохранения способа оплаты</span><a href="/terms/" target="_blank" rel="noopener">Условия использования</a>'}</small>
  </form>${document.getElementById("checkout-" + selected).innerHTML}</div>`;
}
export function result(v, status) {
  if (status === 'paid') {
    return statusBlock(
      'check',
      'Спасибо за оплату!',
      `Тариф ${plans[v.plan].name} активен до ${
        date(v.until)
      }. Новый лимит уже доступен во всех подключённых клиентах.`,
      `<strong>${fmt(v.usage.remaining)} из ${fmt(v.usage.limit)} материалов</strong>${
        link('home', 'Перейти в кабинет', 'ac-primary')
      }`,
      'ac-good',
    );
  }
  if (status === 'review') {
    return statusBlock(
      'clock',
      'Платёж на проверке',
      'Не оплачивайте тариф повторно. Напишите в поддержку, чтобы уточнить статус.',
      help(v) + link('home', 'В кабинет'),
    );
  }
  return statusBlock(
    'cross',
    'Оплата отменена',
    'Платёж не завершён. Вы можете заново выбрать тариф и повторить оплату.',
    link('plans', 'Повторить оплату', 'ac-primary') + link('home', 'В кабинет'),
    'ac-warn',
  );
}
export function operations(data, page, v) {
  const labels = {
    paid: 'Оплачено',
    pending: 'Ожидает оплаты',
    canceled: 'Отменено',
    refunding: 'Возврат в обработке',
    refunded: 'Возврат подтверждён',
    review: 'На проверке',
  };
  return back('home', 'На главную') +
    heading('История операций', 'Оплата тарифов и возвраты · время московское') +
    (data.orders.length
      ? data.orders.map((o) =>
        `<div class="ac-panel ac-line ac-order">
      ${badge(o.renewal ? 'clock' : 'card')}<div class="ac-grow"><strong>${
          o.renewal ? 'Продление' : 'Оплата'
        } ${plans[o.plan].name}</strong>
      <span>${date(o.created_at, true)} · ${labels[o.state]}</span></div>
      <div><strong>${money(o.amount)}</strong>${
          o.refund_amount ? `<span>Возврат ${money(o.refund_amount)}</span>` : ''
        }</div></div>`
      ).join('')
      : '<div class="ac-panel"><h2>Операций пока нет</h2><p>После первой оплаты здесь появятся сумма и статус платежа.</p></div>') +
    `<div class="ac-actions">${page ? btn('prev', 'Назад') : ''}${
      data.more ? btn('next', 'Далее') : ''
    }</div>` + help(v);
}

export function setup(endpoint, client, v) {
  const clients = {
    chatgpt: [
      'ChatGPT',
      'Откройте «<a href="https://chatgpt.com/#settings/Connectors" target="_blank" rel="noopener noreferrer">Плагины</a>» в ChatGPT, нажмите «+» и выберите добавление MCP-сервера. Укажите адрес сервера и выберите OAuth.',
      endpoint + '/chatgpt',
    ],
    codex: [
      'Codex',
      'Выполните команду в терминале с установленным Codex CLI.',
      `codex mcp add trace-logos --url ${endpoint}`,
    ],
    claude: [
      'Claude Code',
      'Выполните команду в терминале с установленным Claude Code.',
      `claude mcp add --transport http trace-logos ${endpoint}`,
    ],
    cursor: [
      'Cursor',
      'Добавьте конфигурацию сервера в mcp.json в настройках Cursor.',
      JSON.stringify({ mcpServers: { 'trace-logos': { url: endpoint } } }, null, 2),
    ],
    gemini: [
      'Gemini CLI',
      'Выполните команду в терминале с установленным Gemini CLI.',
      `gemini mcp add --transport http trace-logos ${endpoint}`,
    ],
  };
  const [, instruction, value] = clients[client];
  const step = (number, title, text, extra = '') => `<li class="ac-step">
    <span class="ac-step-number" aria-hidden="true">${number}</span>
    <div><h2>${title}</h2><p>${text}</p>${extra}</div>
  </li>`;
  const example = client === 'chatgpt' ? `<details class="ac-setup-guide">
    <summary>${icon('image')}Пример заполнения в ChatGPT${icon('next')}</summary>
    ${chatgptExample(value)}
  </details>` : '';
  const command = `<div class="ac-code"><code>${value}</code>${btn('copy', icon('copy') + 'Скопировать')}</div>`;
  return heading('Подключение MCP', 'Выберите приложение, в котором хотите получать логотипы и эмодзи.') +
    `<section class="ac-panel ac-form ac-setup"><div class="ac-clients" role="tablist" aria-label="Приложения">${
      Object.entries(clients).map(([id, [label]]) =>
        `<button type="button" class="ac-btn" role="tab" id="ac-tab-${id}" aria-controls="ac-setup-panel" tabindex="${
          id === client ? 0 : -1
        }" aria-selected="${
          id === client
        }" data-client="${id}" aria-label="${label}"><img width="20" height="20" alt="" src="/assets/logos/svgs/${id}.svg"><span>${label}</span></button>`
      ).join('')
    }</div>
    <div class="ac-setup-panel" id="ac-setup-panel" role="tabpanel" aria-labelledby="ac-tab-${client}">
      <ol>
        ${step(1, 'Добавьте Trace Logos в ' + clients[client][0], instruction, command + example)}
        ${step(2, 'Войдите через Telegram', 'Подтвердите доступ с тем же аккаунтом, который используете в кабинете.')}
        ${step(3, 'Проверьте подключение', 'Отправьте вопрос ассистенту. Проверка баланса бесплатна.',
          `<div class="ac-code ac-test-prompt"><span>Сколько материалов осталось в Trace Logos?</span>${btn('copy', icon('copy') + 'Скопировать')}</div>`)}
      </ol>
    </div></section>${help(v)}`;
}

function chatgptExample(url) {
  const pointer = step => `<span class="ac-pointer" aria-hidden="true"><b>${step}</b>${icon('arrow')}</span>`;
  return `<figure class="ac-setup-example" aria-label="Пример заполнения формы в ChatGPT">
    <figcaption>Добавить пользовательский сервер MCP<span aria-hidden="true">×</span></figcaption>
    <div>Название<div class="ac-sample-field ac-pointed"><span>Trace Logos</span>${pointer(1)}</div></div>
    <div>Описание (необязательно)<div class="ac-sample-field ac-placeholder">Кратко опишите, что делает приложение</div></div>
    <div><div class="ac-connection">Подключение
      <div class="ac-pointed">${pointer(2)}<div class="ac-switch"><span>URL-адрес сервера</span>Туннель</div></div>
    </div><div class="ac-sample-field ac-url"><span>${url}</span>${pointer(3)}</div></div>
    <div>Аутентификация<div class="ac-sample-field ac-pointed"><span>OAuth</span>${pointer(4)}</div></div>
    <div class="ac-ack"><span aria-hidden="true"></span><div>Я понимаю и хочу продолжить
      <div class="ac-caption">Подключайтесь только к тем серверам MCP, которым доверяете. Ненадёжный сервер может получить доступ к данным, передаваемым через приложение, похитить их или заставить ChatGPT использовать инструменты не по назначению, в том числе изменять или удалять данные.</div>
    </div></div>
    <div class="ac-sample-actions"><div class="ac-pointed">${pointer(5)}<span>Создать как плагин</span></div></div>
  </figure>`;
}
