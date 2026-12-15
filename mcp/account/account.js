'use strict';
const app = document.querySelector('#app'), profile = document.querySelector('#profile');
const params = new URLSearchParams(location.search);
const demo = params.get('demo') === '1';
const api = 'https://mcp.tlgo.workers.dev/billing';
const url = new URL(location.href);
const store = sessionStorage;
const titles = { free: 'Free', plus: 'Plus', pro: 'Pro' };
const fmt = (n) => n.toLocaleString('ru-RU');
const money = (n) => fmt(n / 100) + ' ₽';
const date = (v) =>
  new Date(v).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Moscow',
  });
const b64 = (data) =>
  btoa(String.fromCharCode(...new Uint8Array(data))).replaceAll('/', '_').replaceAll('+', '-').replace(/=/g, '');
const button = (action, label, cls = '') =>
  '<button class="' + cls + '" data-action="' + action + '">' + label + '</button>';
const note = (t) => '<div class="notice">' + t + '</div>';
let session = store.getItem('tl-session'), proof = store.getItem('tl-proof'), state, busy = false;
let order = params.get('order') || store.getItem('tl-order');
let selected = params.get('plan') || store.getItem('tl-plan');
if (!demo && location.hash.startsWith('#session=')) {
  session = location.hash.slice(9);
  store.setItem('tl-session', session);
  history.replaceState(null, '', location.pathname);
}
function loggedOut(msg = '') {
  profile.textContent = '';
  app.innerHTML = (msg ? note(msg) : '') +
    '<section><span class="pill">Trace Logos MCP</span><h1>Личный кабинет</h1><p>Войдите через тот же Telegram, с которым подключили MCP. Здесь можно проверить баланс, выбрать тариф и управлять продлением.</p>' +
    button('login', 'Войти через Telegram') + '</section>';
}
function reset() {
  for (const key of ['tl-proof', 'tl-session', 'tl-order', 'tl-plan']) store.removeItem(key);
  session = null;
  proof = null;
  selected = null;
  order = null;
  history.replaceState(null, '', location.pathname);
}
async function request(op, data = {}) {
  const r = await fetch(api, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + session, 'Content-Type': 'application/json' },
    body: JSON.stringify({ op, proof, ...data }),
    redirect: 'error',
  });
  if ([401, 403].includes(r.status)) {
    reset();
    throw Error('expired');
  }
  if (!r.ok) throw Error('unavailable');
  return r.json();
}
function render(msg = '') {
  const v = state, u = v.usage;
  const title = titles[u.planId];
  profile.textContent = demo
    ? 'Демо · без списаний'
    : (/^\w{1,32}$/.test(v.username || '') ? '@' + v.username : 'Telegram');
  if (!demo) profile.insertAdjacentHTML('beforeend', button('logout', 'Выйти', 'link'));
  let html = (msg ? note(msg) : '') +
    '<h1>Личный кабинет</h1><section class="hero"><span class="pill">Trace Logos MCP · ' + title +
    '</span><strong>' + fmt(u.remaining) + ' из ' + fmt(u.limit) + '</strong><progress value="' + u.remaining +
    '" max="' + u.limit + '"></progress><p>Использовано ' + fmt(u.used) + ' · ' +
    (v.active ? 'Оплачено до ' : 'Обновление ') + date(u.resetsAt) + '</p></section>';
  if (v.active || v.auto) {
    html += '<section><h2>Способ оплаты</h2>';
    if (v.renewing && v.auto) {
      html += '<div class="row"><b>Банковская карта</b>' + button('unlink', 'Отвязать карту', 'danger') +
        '</div><p>Продление в обработке. Отвязка отключит будущие списания.</p>';
    } else if (v.auto) {
      html += '<div class="row"><b>▣　Банковская карта</b>' + button('unlink', 'Отвязать карту', 'danger') +
        '</div><p>Автопродление включено. Следующее списание ' + (u.planId === 'plus' ? 99 : 299) + ' ₽ — ' +
        date(u.resetsAt) + '.</p>';
    } else {html +=
        '<b>Нет привязанных карт</b><p>Автопродление выключено. Новых автоматических списаний не будет. ' +
        (v.active ? 'Тариф ' + title + ' действует до ' + date(u.resetsAt) + '.' : '') + '</p>';}
    html += '</section>';
  }
  if (v.refunding) html += note('Оформляем возврат. До его завершения выдача новых материалов приостановлена.');
  else if (v.pending) {
    html +=
      '<section><h2>Оплата ожидает подтверждения</h2><p>После подтверждения лимит обновится автоматически.</p>' +
      button('refresh', 'Проверить оплату') + '</section>';
    if (v.checkout && /^https:\/\/(?:[a-z0-9-]+\.)*(?:yookassa.ru|yoomoney.ru)\//i.test(v.checkout)) {
      app.innerHTML = html;
      const a = document.createElement('a');
      a.href = v.checkout;
      a.textContent = 'Продолжить оплату в ЮKassa ↗';
      a.className = 'button';
      app.append(a);
      return;
    }
  } else if (!demo && v.enabled && (!v.active || v.plan === 'plus' && !v.auto)) {
    html += '<div class="cards">';
    if (!v.active) {
      html += '<article><h2>Plus · 99 ₽</h2><p>1 000 материалов в месяц</p>' + button('plus', 'Выбрать Plus') +
        '</article>';
    }
    html += '<article><h2>Pro · 299 ₽</h2><p>5 000 материалов в месяц</p>' +
      button('pro', v.active ? 'Перейти на Pro' : 'Выбрать Pro') + '</article></div>';
  } else if (!demo && !v.enabled) html += note('Новые оплаты временно недоступны.');
  else if (v.auto && v.plan === 'plus') {
    html += note('Чтобы перейти на Pro, сначала отключите продление Plus кнопкой «Отвязать карту».');
  }
  if (v.credit && !demo && !v.pending && !v.refunding) {
    html +=
      '<details><summary>Возврат за неиспользованные материалы</summary><p>Стоимость оплаченного месяца умножается на долю неиспользованного лимита тарифа. Бонусные материалы в расчёт не входят. После возврата действует Free.</p>' +
      button('quote', 'Вернуть ' + money(v.credit), 'alt') + '</details>';
  }
  app.innerHTML = html;
}
function confirmCard() {
  app.innerHTML =
    '<section><span class="pill">Способ оплаты</span><h1>Отвязать карту?</h1><p>Мы удалим привязку карты и отключим автопродление. Больше не будем отправлять запросы на списание.</p><p>Тариф ' +
    titles[state.plan] + ' сохранится до ' + date(state.until) + '. Затем включится Free.</p><div class="row">' +
    button('back', 'Оставить карту', 'alt') + button('stop', 'Отвязать карту', 'danger') + '</div></section>';
}
function checkout(plan) {
  selected = plan;
  const price = plan === 'plus' ? 99 : 299;
  app.innerHTML = '<section><span class="pill">ЮKassa · ' + titles[plan] + '</span><h1>' + price +
    ' ₽ за месяц</h1><p>Доступ к ' + (price === 99 ? '1 000' : '5 000') +
    ' материалам с момента подтверждения платежа. Остаток не переносится.</p>' +
    (state.active
      ? note(
        'Спишется 299 ₽ за новый месяц Pro. За остаток Plus вернём до ' + money(state.credit) +
          '. Точная сумма зависит от расхода на момент оплаты.',
      )
      : '') +
    '<input type="email" placeholder="Электронная почта для чека" aria-label="Электронная почта для чека" required maxlength="254" autocomplete="email">' +
    (state.recurring
      ? '<label><input id="auto" type="checkbox">Сохранить карту и ежемесячно списывать ' + price + ' ₽ за ' +
        titles[plan] + '. Отвязать карту можно в любой момент в личном кабинете.</label>'
      : '<p>Разовая оплата без сохранения карты. Чек отправим на указанную почту.</p>') +
    '<small>Возврат за текущий месяц пропорционален неиспользованным материалам. <a href="/terms/" target="_blank" rel="noopener">Условия использования ↗</a></small>' +
    button('pay', 'Перейти к оплате · ' + price + ' ₽') + button('back', 'Назад', 'alt') + '</section>';
}
function thanks() {
  app.innerHTML =
    '<section class="success"><span class="check">✓</span><h1>Спасибо за оплату!</h1><p>Trace Logos ' +
    titles[state.plan] + ' уже работает во всех подключённых ИИ-клиентах. Переподключать MCP не нужно.</p><h2>' +
    fmt(state.usage.remaining) + ' материалов доступно</h2><p>Оплачено до ' + date(state.until) + '. ' +
    (state.auto ? 'Автопродление включено.' : 'Автопродление выключено.') + '</p>' +
    button('back', 'Перейти в кабинет') + '</section>';
}
async function refresh() {
  state = await request(order ? 'status' : 'view', { id: order });
  if (order && state.status === 'paid' && state.id === order && state.active) {
    order = null;
    store.removeItem('tl-order');
    history.replaceState(null, '', location.pathname);
    return thanks();
  }
  const canceled = state.status === 'canceled';
  if (order && !state.pending) {
    order = null;
    store.removeItem('tl-order');
    history.replaceState(null, '', location.pathname);
  }
  if (
    selected && ['plus', 'pro'].includes(selected) && !state.active && !state.pending && state.enabled && !canceled
  ) {
    store.removeItem('tl-plan');
    return checkout(selected);
  }
  render(canceled ? 'Оплата отменена. Можно попробовать ещё раз.' : '');
}
async function action(a) {
  if (a === 'login') {
    proof = b64(crypto.getRandomValues(new Uint8Array(32)));
    store.setItem('tl-proof', proof);
    if (order) store.setItem('tl-order', order);
    if (selected) store.setItem('tl-plan', selected);
    location.assign(
      api + '/login?proof=' + b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(proof))),
    );
    return;
  }
  if (a === 'logout') {
    reset();
    return loggedOut();
  }
  if (a === 'back') {
    selected = null;
    return render();
  }
  if (a === 'unlink') return confirmCard();
  if (a === 'stop') {
    if (demo) state.auto = false;
    else state = await request('stop', { id: state.id });
    return render(
      state.auto ? 'Не удалось отвязать карту. Повторите попытку.' : 'Карта отвязана. Автопродление отключено.',
    );
  }
  if (demo) return;
  if (a === 'refresh') {
    order = state?.pending || order;
    return refresh();
  }
  if (a === 'plus' || a === 'pro') return checkout(a);
  if (a === 'quote') {
    app.innerHTML = '<section><h2>Вернуть ' + money(state.credit) +
      '?</h2><p>Платный доступ прекратится, автопродление отключится. Деньги вернутся на исходный способ оплаты.</p>' +
      button('refund', 'Подтвердить возврат', 'danger') + button('back', 'Отмена', 'alt') + '</section>';
    return;
  }
  if (a === 'refund') {
    state = await request('refund', { id: state.id, credit: state.credit });
    return render(
      state.refunding
        ? 'Заявка на возврат принята.'
        : state.active
        ? 'Проверьте обновлённую сумму возврата.'
        : 'Возврат подтверждён.',
    );
  }
  if (a === 'pay') {
    const email = app.querySelector('input[type=email]');
    if (!email.reportValidity()) return;
    state = await request('buy', {
      plan: selected,
      email: email.value,
      consent: !!document.querySelector('#auto')?.checked,
    });
    selected = null;
    if (state.pending) store.setItem('tl-order', state.pending);
    render(state.pending ? '' : 'Платёж не создан. Проверьте тариф и попробуйте ещё раз.');
    const link = app.querySelector('a.button');
    if (link) location.assign(link.href);
  }
}
function failure(e) {
  if (!session || e.message === 'expired') return loggedOut('Сессия истекла. Войдите заново.');
  app.innerHTML = note('Не удалось проверить статус. Проверьте кабинет перед повторной оплатой.') +
    button('refresh', 'Обновить');
}
document.addEventListener('click', async (e) => {
  const a = e.target.closest('button')?.dataset.action;
  if (!a || busy) return;
  busy = true;
  e.target.disabled = true;
  try {
    await action(a);
  } catch (err) {
    failure(err);
  } finally {
    busy = false;
    e.target.disabled = false;
  }
});
if (demo) {
  const until = new Date(Date.now() + 14 * 86400000).toISOString();
  state = {
    active: true,
    auto: true,
    plan: 'plus',
    until,
    usage: { planId: 'plus', remaining: 842, used: 158, limit: 1000, resetsAt: until },
  };
  render();
} else if (!session || !proof || url.hash === '#error') {
  loggedOut(url.hash === '#error' ? 'Не удалось завершить вход. Повторите попытку.' : '');
} else refresh().catch(failure);
