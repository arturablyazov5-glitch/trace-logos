import { icon } from './icons.js';

export const plans = {
  free: { name: 'Free', price: 0, limit: 200 },
  plus: { name: 'Plus', price: 99, limit: 1000 },
  pro: { name: 'Pro', price: 299, limit: 5000 },
};
const fmt = (n) => Number(n).toLocaleString('ru-RU', { useGrouping: 'always' });
const money = (n) => fmt(n / 100) + ' ₽';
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
export const notice = (text) => text ? `<div class="ac-note" role="status">${text}</div>` : '';
const heading = (title, intro = '') => `<div><h1>${title}</h1>${intro ? `<p>${intro}</p>` : ''}</div>`;
const row = (path, i, title, caption) =>
  `<a class="ac-panel ac-line ac-item" href="#${path}">${badge(i)}
  <span class="ac-grow"><strong>${title}</strong><span>${caption}</span></span>${icon('next')}</a>`;
const help = `<a class="ac-help" href="${support}" target="_blank" rel="noopener">${
  icon('help')
} Написать в поддержку ${icon('external')}</a>`;

export function navigation(v, tab, demo) {
  const links = [['home', 'home', 'Главная'], ['setup', 'plug', 'Подключение'], ['plans', 'plans', 'Тарифы']];
  return `<aside class="ac-panel ac-side">
    <div class="ac-person">${badge('user', 'ac-avatar')}<div><strong>${
    demo ? 'Демо-аккаунт' : name(v)
  }</strong><span>${demo ? 'Без списаний' : 'Личный кабинет'}</span></div></div>
    <nav aria-label="Личный кабинет">${
    links.map(([key, i, title]) =>
      `<a href="#${key}" ${key === tab ? 'aria-current="page"' : ''}>${icon(i)}${title}</a>`
    ).join('')
  }</nav>
    <div class="ac-bottom"><a href="${support}" target="_blank" rel="noopener">${icon('help')}Поддержка${
    icon('external')
  }</a>
      <button type="button" data-action="logout">${icon('logout')}${
    demo ? 'Выйти из демо' : 'Выйти'
  }</button></div>
  </aside>`;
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
    ${help}
  </div>`;
}

function payment(v) {
  const title = v.auto ? 'Банковская карта' : 'Нет привязанных карт';
  const caption = v.auto
    ? (v.renewing ? 'Продление в обработке' : `Автопродление · ${plans[v.plan].price} ₽, ${date(v.until)}`)
    : (v.active ? `Автопродление выключено. Тариф действует до ${date(v.until)}.` : 'Карта не сохранена.');
  return `<section class="ac-panel ac-line">
    ${v.auto ? '<span aria-hidden="true" class="ac-card"></span>' : badge('card')}
    <div class="ac-grow"><h2>${title}</h2><p>${caption}</p></div>
    ${v.auto ? btn('unlink', 'Отвязать карту', 'ac-danger') : ''}
  </section>`;
}
const renewal = (v) =>
  `<div class="ac-line ac-panel">${badge('clock')}<div class="ac-grow"><h2>Автопродление</h2>
  <p>${v.auto ? 'Чтобы отключить продление, отвяжите карту.' : 'Автоматических списаний не будет.'}</p></div>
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
    ${link('plans', (v.active ? 'Мой тариф' : 'Выбрать тариф') + icon('arrow'), 'ac-primary')}</div>
  </section>`;
}
const statusBlock = (i, title, desc, buttons, cls = '') =>
  `<section class="ac-panel ac-form ac-result">
  ${badge(i, cls)}${heading(title, desc)}${buttons}</section>`;
export function problem() {
  return statusBlock(
    'cross',
    'Не удалось загрузить данные',
    'Проверьте соединение и обновите статус перед повторной оплатой.',
    btn('refresh', 'Обновить статус', 'ac-primary') + help,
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
  return `<section class="ac-panel ac-form">${badge('clock')}<div><h2>Ожидаем подтверждения оплаты</h2>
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

export function overview(v) {
  return usage(v) + pending(v) +
    row(
      'cards',
      'card',
      'Способы оплаты',
      v.auto ? 'Карта привязана · Автопродление включено' : 'Нет привязанных карт',
    ) + refundRow(v) +
    row('setup', 'plug', 'Подключение MCP', 'Инструкции для ChatGPT, Codex, Claude и других клиентов') +
    row('history', 'history', 'История операций', 'Платежи и возвраты') + help;
}
export function profile(v) {
  return heading('Профиль', v.demo ? 'Демо-аккаунт' : name(v)) +
    row(
      'cards',
      'card',
      'Способы оплаты',
      v.auto ? 'Карта привязана · Автопродление включено' : 'Нет привязанных карт',
    ) +
    row('history', 'history', 'История операций', 'Платежи и возвраты') + refundRow(v) + help;
}
export function cards(v) {
  return back('home', 'На главную') + heading('Способы оплаты') + renewal(v) + payment(v) + pending(v) +
    refundRow(v) + help;
}
export function confirmation(v, refund, origin) {
  if (refund && !canReturn(v) || !refund && !v.auto) return cards(v);
  return statusBlock(
    refund ? 'history' : 'card',
    refund ? `Вернуть ${money(v.credit)}?` : 'Отвязать карту?',
    refund
      ? `Сумма рассчитана по остатку лимита за текущий месяц. Деньги вернутся на исходный способ оплаты. После возврата включится Free, автопродление отключится.`
      : `Мы удалим привязку карты и отключим автопродление. ${
        v.renewing
          ? 'Текущий платёж уже в обработке.'
          : `Тариф ${plans[v.plan].name} сохранится до ${date(v.until)}.`
      } Новых списаний не будет.`,
    `<div class="ac-actions">${link(origin, refund ? 'Отмена' : 'Оставить карту')}${
      btn(refund ? 'refund' : 'stop', refund ? 'Подтвердить возврат' : 'Отвязать карту', 'ac-danger')
    }</div>`,
  );
}
export function tariffs(v) {
  const disabled = !v.enabled || v.pending || v.refunding;
  return heading('Тарифы', 'Лимит общий для всех подключённых клиентов. Поиск бесплатный') + pending(v) +
    notice(!v.enabled ? 'Новые оплаты временно недоступны.' : '') +
    `<div class="ac-plans">${
      Object.entries(plans).map(([id, p]) => {
        const current = id === v.plan;
        const allowed = !disabled && !current && id !== 'free' &&
          (!v.active || id === 'pro' && v.plan === 'plus');
        return `<section class="ac-panel ac-plan ${
          id === 'pro' ? 'ac-pro' : ''
        }"><div class="ac-plan-title"><h2>${p.name}</h2>${
          current ? '<span class="ac-status is-on">Ваш тариф</span>' : ''
        }</div>
        <strong>${p.price} ₽ <small>/ месяц</small></strong><p>${
          fmt(current ? v.usage.limit : p.limit)
        } материалов</p>
        ${
          allowed
            ? link(id, v.active ? 'Перейти на Pro' : 'Выбрать ' + p.name, 'ac-primary')
            : !current && v.active && (id === 'free' || v.plan === 'pro' && id === 'plus')
            ? link(id, 'Перейти на ' + p.name)
            : ''
        }
      </section>`;
      }).join('')
    }</div>` + help;
}
export function checkout(v, selected) {
  const p = plans[selected];
  if (v.active && selected === 'pro' && v.plan === 'plus' && v.auto) {
    return back('plans', 'К тарифам') +
      statusBlock(
        'card',
        'Переход на Pro',
        'Сначала отвяжите карту в способах оплаты. Оплаченный доступ Plus сохранится.',
        link('cards', 'Способы оплаты', 'ac-primary'),
      );
  }
  if (v.active && (selected === 'free' || v.plan === 'pro' && selected === 'plus')) {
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
    !v.enabled || v.pending || v.refunding || v.active && (v.plan !== 'plus' || v.auto || selected !== 'pro')
  ) return tariffs(v);
  return back('plans', 'К тарифам') + `<form class="ac-panel ac-form" id="ac-buy">
    ${heading('Оплата ' + p.name, fmt(p.limit) + ' материалов на месяц с момента оплаты')}
    ${
    v.active
      ? notice(
        `Спишется ${p.price} ₽ за новый месяц Pro. За остаток Plus вернём до ${
          money(v.credit)
        }. Точная сумма зависит от расхода на момент оплаты.`,
      )
      : ''
  }
    ${v.demo ? notice('В деморежиме оплата недоступна.') : ''}
    <label>Почта для чека<span class="ac-input">${icon('mail')}<input type="email" ${
    v.demo ? 'disabled' : ''
  } placeholder="name@example.com" required maxlength="254" autocomplete="email"></span></label>
    ${
    v.recurring
      ? `<label class="ac-opt"><input id="auto" type="checkbox">Сохранить карту и ежемесячно списывать ${p.price} ₽ за ${p.name}. Отвязать карту можно в разделе «Способы оплаты».</label>`
      : '<p>Разовая оплата без сохранения карты.</p>'
  }
    <small>Сумма возврата зависит от остатка материалов за текущий месяц. <a href="/terms/" target="_blank" rel="noopener">Условия использования</a></small>
    <button class="ac-btn ac-primary" type="submit" ${v.demo ? 'disabled' : ''}>${
    icon('lock')
  }Оплатить ${p.price} ₽ через ЮKassa</button>
  </form>`;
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
      help + link('home', 'В кабинет'),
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
export function operations(data, page) {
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
    }</div>` + help;
}

export function setup(endpoint, client) {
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
  return heading('Подключение MCP', 'Выберите приложение, в котором хотите получать логотипы и эмодзи.') +
    `<section class="ac-panel ac-form"><div class="ac-clients" role="tablist" aria-label="Приложения">${
      Object.entries(clients).map(([id, [label]]) =>
        `<button type="button" class="ac-btn" role="tab" id="ac-tab-${id}" aria-controls="ac-setup-panel" tabindex="${
          id === client ? 0 : -1
        }" aria-selected="${
          id === client
        }" data-client="${id}"><img width="20" height="20" alt="" src="/assets/logos/svgs/${id}.svg">${label}</button>`
      ).join('')
    }</div>
    <div class="ac-setup-panel" id="ac-setup-panel" role="tabpanel" aria-labelledby="ac-tab-${client}"><div><h2>1. Добавьте Trace Logos</h2><p>${instruction}</p></div>
    <div class="ac-code"><code>${value}</code>${btn('copy', icon('copy') + 'Скопировать')}</div>
    ${client === 'chatgpt' ? chatgptExample(value) : ''}
    <div><h2>2. Войдите через Telegram</h2><p>При подключении подтвердите доступ с тем же аккаунтом, что и в кабинете.</p></div>
    <div><h2>3. Проверьте подключение</h2><p>Спросите у ассистента «Сколько материалов осталось в Trace Logos?». Проверка баланса бесплатна.</p></div>
    </div></section>${help}`;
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
