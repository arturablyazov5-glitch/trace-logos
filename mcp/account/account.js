import { openWorkspace } from './workspace.js';
import * as ui from './views.js';

const root = document.querySelector('#account');
const app = document.querySelector('#app');
const nav = document.querySelector('#account-nav');
const endpoint = root.dataset.endpoint;
const params = new URLSearchParams(location.search);
const demo = params.get('demo') === '1';
const store = sessionStorage;
const cabinet = new URL('https://trace-logos.ru/mcp/account/');
const localPreview = location.origin === 'http://127.0.0.1:4187';
const b64 = (data) =>
  btoa(String.fromCharCode(...new Uint8Array(data)))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
const savedSessionKey = 'tl-account-session';
function readSavedSession() {
  if (demo) return null;
  try {
    const saved = JSON.parse(localStorage.getItem(savedSessionKey));
    if (typeof saved?.token === 'string' && typeof saved.proof === 'string') return saved;
  } catch { /* Session storage still works if persistent storage is unavailable. */ }
  return null;
}
const savedSession = readSavedSession();
let session = savedSession?.token ?? store.getItem('tl-session');
let proof = savedSession?.proof ?? store.getItem('tl-proof');
let order = params.get('order') || store.getItem('tl-order');
let selected = params.get('plan') || store.getItem('tl-plan');
let state, busy = false, client = 'chatgpt', page = 0, version = 0;
let origin = 'home';
const group = {
  home: 'home',
  collections:'collections',activity:'activity',library:'library',support:'support',
  free: 'plans',
  setup: 'setup',
  plans: 'plans',
  plus: 'plans',
  pro: 'plans',
  profile: 'profile',
  cards: 'home',
  history: 'home',
  unlink: 'home',
  refund: 'home',
};
const route = () => Object.hasOwn(group, location.hash.slice(1)) ? location.hash.slice(1) : 'home';

// Telegram may finish the redirect in a different tab of the same browser.
// Match the Worker's 10-minute OAuth cookie. Never persist the bearer here.
const pendingKey = 'tl-billing-login';
const challenge = async value => b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
function pendingLogin() {
  try {
    const data = JSON.parse(localStorage.getItem(pendingKey));
    if (data?.expires > Date.now()) return data;
    if (data) localStorage.removeItem(pendingKey);
  } catch { /* Same-tab login still works with sessionStorage. */ }
}

async function completeLogin(token) {
  history.replaceState(null, '', location.pathname);
  const pending = pendingLogin();
  // This unverified claim only selects the proof. The Worker verifies the
  // signature, audience, expiration and proof before returning any account data.
  let hash;
  try {
    hash = JSON.parse(atob(token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/'))).proof;
  } catch { return false; }
  if (pending?.proof && await challenge(pending.proof) === hash) {
    proof = pending.proof;
    order = pending.order;
    selected = pending.selected;
    try { localStorage.removeItem(pendingKey); } catch {}
  } else if (!proof || await challenge(proof) !== hash) return false;
  session = token;
  store.setItem('tl-proof', proof);
  store.setItem('tl-session', token);
  try {
    localStorage.setItem(savedSessionKey, JSON.stringify({ token, proof }));
  } catch { /* Keep this tab signed in. */ }
  if (order) store.setItem('tl-order', order);
  else store.removeItem('tl-order');
  return true;
}

function reset() {
  try {
    localStorage.removeItem(savedSessionKey);
    localStorage.removeItem(pendingKey);
  } catch { /* Local storage may be unavailable. */ }
  for (const key of ['tl-proof', 'tl-session', 'tl-order', 'tl-plan']) store.removeItem(key);
  session =
    proof =
    selected =
    order =
    state =
      null;
  history.replaceState(null, '', location.pathname);
}
let expiryTimer;
function scheduleExpiry() {
  clearTimeout(expiryTimer);
  const deadline = Date.parse(state?.pendingUntil);
  if (!state?.pending || !Number.isFinite(deadline)) return;
  const timer = app.querySelector('[data-countdown]');
  const tick = () => {
    const left = deadline - Date.now();
    if (left > 0) {
      if (timer) {
        const seconds = Math.ceil(left / 1000);
        timer.textContent = [Math.floor(seconds / 60), seconds % 60]
          .map(n => String(n).padStart(2, '0')).join(':');
      }
      expiryTimer = setTimeout(tick, timer ? (left % 1000 || 1000) : left);
      return;
    }
    if (order === state.pending) {
      order = null;
      store.removeItem('tl-order');
      const url = new URL(location.href);
      url.searchParams.delete('order');
      history.replaceState(null, '', url);
    }
    state = { ...state, pending: null, pendingUntil: null, checkout: null };
    if (route() !== 'history') render();
    else if (!busy) historyView();
  };
  tick();
}
window.addEventListener('pageshow', scheduleExpiry);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) scheduleExpiry();
});

function show(html, tab) {
  version++;
  nav.hidden = !tab;
  nav.innerHTML = tab ? ui.navigation(state, tab) : '';
  root.classList.toggle('ac-solo', !tab);
  app.innerHTML = html;
  const receiptEmail = app.querySelector('#ac-email');
  if (receiptEmail && state?.receiptEmail) receiptEmail.value = state.receiptEmail;
  scheduleExpiry();
  const h = app.querySelector('h1');
  document.title = (h?.textContent || 'Личный кабинет') + ' · Trace Logos';
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
async function request(op, body = {}) {
  if (demo) throw Error('demo');
  const r = await fetch(endpoint + (op === 'workspace' ? '/billing/workspace' : '/billing'), {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + session, 'Content-Type': 'application/json' },
    body: JSON.stringify({ op, proof, ...body }),
    redirect: 'error',
  });
  if (r.status === 401 || r.status === 403) {
    reset();
    throw Error('expired');
  }
  if (!r.ok) throw Error('unavailable');
  return r.json();
}
function failure(e) {
  if (e.message === 'expired') return show(ui.login('Сессия истекла. Войдите заново'));
  if (!state && !session) return show(ui.login('Не удалось открыть Telegram. Повторите вход.'));
  show(ui.problem(state), state ? group[route()] : null);
}
function move(to, msg = '') {
  history.replaceState(null, '', location.pathname + (demo ? location.search : '') + (to === 'home' ? '' : '#' + to));
  render(msg);
}
async function historyView() {
  show('<p>Загружаем операции…</p>', group.history);
  const ticket = version;
  try {
    const data = demo
      ? { orders: [{ plan: 'plus', state: 'paid', amount: ui.plans.plus.price * 100, created_at: Date.now() - 16 * 86400000 }] }
      : await request('history', { page });
    if (version === ticket) show(ui.operations(data, page, state), group.history);
  } catch (e) {
    if (version === ticket || e.message === 'expired') failure(e);
  }
}
function render(msg = '') {
  if (!state) return show(ui.login(msg));
  const screen = route();
  if (screen !== 'history') page = 0;
  let html;
  switch (screen) {
    case 'activity':
    case 'library':
    case 'collections':
    case 'support': {
      show('<div class="ac-space"><p role="status">Загружаем…</p></div>', screen);
      return openWorkspace(app.firstElementChild, screen, state,
        (action,data) => request('workspace',{action,data}), failure);
    }
    case 'history':
      return historyView();
    case 'cards':
      html = ui.cards(state);
      break;
    case 'setup':
      html = ui.setup(endpoint, client, state);
      break;
    case 'profile':
      html = ui.profile(state);
      break;
    case 'plans':
      html = ui.tariffs(state);
      break;
    case 'free':
    case 'pro':
    case 'plus':
      html = ui.checkout(state, screen);
      break;
    case 'refund':
    case 'unlink':
      html = ui.confirmation(state, screen === 'refund', screen === 'refund' ? 'home' : origin);
      break;
    default:
      html = ui.overview(state);
  }
  show(ui.notice(msg) + html, group[screen]);
}
async function refresh() {
  if (demo) return render();
  state = await request(order ? 'status' : 'view', { id: order });
  const status = state.status;
  const success = order && status === 'paid' && state.id === order && state.active;
  if (order && (success || !state.pending)) {
    order = null;
    store.removeItem('tl-order');
    history.replaceState(null, '', location.pathname);
  }
  if (success || status === 'canceled' || status === 'review') {
    selected = null;
    store.removeItem('tl-plan');
    return show(ui.result(state, status), 'plans');
  }
  if (selected) {
    const plan = selected;
    selected = null;
    store.removeItem('tl-plan');
    if (['plus', 'pro'].includes(plan)) return move(plan);
  }
  if (state.pending || state.refunding) return move('home');
  render();
}
async function action(key, button) {
  if (key === 'login') {
    if (location.origin !== cabinet.origin && !localPreview) {
      if (['plus', 'pro'].includes(selected)) cabinet.searchParams.set('plan', selected);
      if (order) cabinet.searchParams.set('order', order);
      cabinet.hash = 'telegram-login';
      location.assign(cabinet.href);
      return;
    }
    session = null;
    store.removeItem('tl-session');
    try { localStorage.removeItem(savedSessionKey); } catch {}
    proof = b64(crypto.getRandomValues(new Uint8Array(32)));
    store.setItem('tl-proof', proof);
    if (order) store.setItem('tl-order', order);
    if (selected && ['plus', 'pro'].includes(selected)) store.setItem('tl-plan', selected);
    const hash = await challenge(proof);
    try {
      localStorage.setItem(pendingKey, JSON.stringify({
        proof, order, selected, expires: Date.now() + 10 * 60 * 1000,
      }));
    } catch { /* Fall back to the original tab. */ }
    location.assign(endpoint + '/billing/login?proof=' + hash + (localPreview ? '&preview=1' : ''));
    return;
  }
  if (key === 'logout') {
    if (demo) return location.replace(location.pathname);
    reset();
    return render();
  }
  if (key === 'refresh') {
    order = state?.pending || order;
    return refresh();
  }
  if (key === 'prev' || key === 'next') {
    page = Math.max(0, page + (key === 'next' ? 1 : -1));
    return historyView();
  }
  if (key === 'copy') {
    const code = button.previousElementSibling;
    const label = button.innerHTML;
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Скопировано';
      setTimeout(() => {
        button.innerHTML = label;
      }, 1800);
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(code);
      button.textContent = 'Скопируйте текст';
    }
    return;
  }
  if (key === 'unlink') {
    origin = route();
    location.hash = 'unlink';
    return;
  }
  if (key === 'show-offer') {
    return show(ui.checkout(state, route(), true), 'plans');
  }
  if (key === 'accept-offer') {
    const price = state.offerPrice;
    if (demo) {
      state.nextPrice = price;
      state.offerPrice = null;
    } else state = await request('discount', { id: state.id, price });
    return move('cards', state.auto && state.nextPrice === price
      ? 'Скидка 20% применена к ближайшему продлению.'
      : 'Не удалось применить скидку. Проверьте условия продления.');
  }
  if (key === 'stop' || key === 'cancel-plan') {
    if (key === 'cancel-plan') origin = 'plans';
    if (demo) state.auto = false;
    else state = await request('stop', { id: state.id });
    return move(
      origin,
      state.auto ? 'Не удалось отключить автопродление. Повторите попытку.' : 'Автопродление отключено.',
    );
  }
  if (demo) return;
  if (key === 'refund') {
    state = await request('refund', { id: state.id, credit: state.credit });
    return move(
      'home',
      state.refunding
        ? 'Заявка на возврат принята.'
        : state.active
        ? 'Проверьте обновлённую сумму возврата.'
        : 'Возврат подтверждён.',
    );
  }
  if (key === 'pay') {
    if (!app.querySelector('#ac-privacy')?.checked) return;
    const plan = route();
    if (!['plus', 'pro'].includes(plan)) return;
    state = await request('buy', {
      plan,
      price: ui.plans[plan].price * 100,
      email: app.querySelector('input[type=email]').value,
      consent: app.querySelector('#ac-buy')?.hasAttribute('data-recurring') === true,
    });
    if (state.pending) {
      order = state.pending;
      store.setItem('tl-order', order);
    }
    move('home', state.pending ? '' : 'Платёж не создан. Проверьте тариф и попробуйте ещё раз.');
    const resume = app.querySelector('[data-resume]');
    if (resume) location.assign(resume.href);
  }
}
async function run(key, button) {
  if (busy) return;
  busy = true;
  button.disabled = true;
  root.inert = true;
  app.setAttribute('aria-busy', 'true');
  try {
    await action(key, button);
  } catch (e) {
    failure(e);
  } finally {
    busy = false;
    button.disabled = false;
    root.inert = false;
    app.removeAttribute('aria-busy');
  }
}
nav.addEventListener('click', (e) => {
  const link = e.target.closest('.ac-tabbar a');
  if (link && link.hash === location.hash && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
});
root.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (button?.dataset.client) {
    client = button.dataset.client;
    render();
    app.querySelector('[role=tab][aria-selected=true]').focus({ preventScroll: true });
  }
  if (button?.dataset.action) run(button.dataset.action, button);
});
function validatePaymentField(field) {
  const hint = field.form.querySelector('#' + field.id + '-error');
  const message = field.validity.valid ? '' : field.id === 'ac-privacy'
    ? 'Подтвердите согласие, чтобы продолжить оплату'
    : field.validity.valueMissing ? 'Укажите почту для чека' : 'Введите корректный адрес почты';
  hint.textContent = message;
  hint.hidden = !message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
root.addEventListener('input', (e) => {
  const field = e.target;
  if (field.matches('#ac-buy :is(#ac-email,#ac-privacy)[aria-invalid]')) validatePaymentField(field);
});
root.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id !== 'ac-buy') return;
  const invalid = [...form.querySelectorAll('input[required]')].filter(field => !validatePaymentField(field));
  if (invalid.length) return invalid[0].focus();
  run('pay', form.querySelector('button[type=submit]'));
});
window.addEventListener('storage', (event) => {
  if (!demo && event.key === savedSessionKey && !event.newValue && session) {
    reset();
    show(ui.login());
  }
});
window.addEventListener('hashchange', () => {
  if (!busy && state) render();
});

if (!demo) pendingLogin();
if (demo) {
  const selected = params.get('demoPlan');
  const plan = selected === 'free' || selected === 'pro' ? selected : 'plus';
  const free = plan === 'free';
  const { price, limit } = ui.plans[plan];
  const used = free ? 0 : 158;
  const until = new Date(Date.now() + 14 * 86400000).toISOString();
  state = {
    demo: true,
    enabled: true,
    recurring: true,
    offerPrice: free ? null : price * 80,
    credit: Math.round(price * 100 * (limit - used) / limit),
    active: !free,
    auto: !free,
    plan,
    until,
    usage: { planId: plan, remaining: limit - used, used, limit, resetsAt: until },
  };
  render();
} else {
  const startLogin = location.hash === '#telegram-login' && location.origin === cabinet.origin;
  if (startLogin) history.replaceState(null, '', location.pathname + location.search);
  if (location.hash.startsWith('#session=')) {
    if (!await completeLogin(location.hash.slice(9))) {
      history.replaceState(null, '', location.pathname + '#error');
    }
  }
  if (!session || !proof || location.hash === '#error') {
    show(ui.login(location.hash === '#error' ? 'Не удалось завершить вход. Повторите попытку.' : ''));
    if (startLogin) run('login', app.querySelector('[data-action=login]'));
  } else refresh().catch(failure);
}

root.addEventListener('keydown', (event) => {
  const tab = event.target.closest('[role=tab]');
  if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const tabs = [...tab.parentElement.querySelectorAll('[role=tab]')];
  const index = tabs.indexOf(tab);
  const next = event.key === 'Home'
    ? 0
    : event.key === 'End'
    ? tabs.length - 1
    : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].click();
});
