import * as ui from './views.js';

const root = document.querySelector('#account');
const app = document.querySelector('#app');
const nav = document.querySelector('#account-nav');
const endpoint = root.dataset.endpoint;
const params = new URLSearchParams(location.search);
const demo = params.get('demo') === '1';
const store = sessionStorage;
const b64 = (data) =>
  btoa(String.fromCharCode(...new Uint8Array(data)))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
let session = store.getItem('tl-session'), proof = store.getItem('tl-proof');
let order = params.get('order') || store.getItem('tl-order');
let selected = params.get('plan') || store.getItem('tl-plan');
let state, busy = false, client = 'chatgpt', page = 0, version = 0;
let origin = 'home';
const group = {
  home: 'home',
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

function reset() {
  for (const key of ['tl-proof', 'tl-session', 'tl-order', 'tl-plan']) store.removeItem(key);
  session =
    proof =
    selected =
    order =
    state =
      null;
  history.replaceState(null, '', location.pathname);
}
function show(html, tab) {
  version++;
  nav.hidden = !tab;
  nav.innerHTML = tab ? ui.navigation(state, tab, demo) : '';
  root.classList.toggle('ac-solo', !tab);
  app.innerHTML = html;
  const h = app.querySelector('h1');
  document.title = (h?.textContent || 'Личный кабинет') + ' · Trace Logos';
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
async function request(op, body = {}) {
  if (demo) throw Error('demo');
  const r = await fetch(endpoint + '/billing', {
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
  if (e.message === 'expired') return show(ui.login('Сессия истекла. Войдите заново.'));
  if (!state && !session) return show(ui.login('Не удалось открыть Telegram. Повторите вход.'));
  show(ui.problem(), state ? group[route()] : null);
}
function move(to, msg = '') {
  history.replaceState(null, '', location.pathname + (demo ? '?demo=1' : '') + (to === 'home' ? '' : '#' + to));
  render(msg);
}
async function historyView() {
  show('<p>Загружаем операции…</p>', 'profile');
  const ticket = version;
  try {
    const data = demo
      ? { orders: [{ plan: 'plus', state: 'paid', amount: 9900, created_at: Date.now() - 16 * 86400000 }] }
      : await request('history', { page });
    if (version === ticket) show(ui.operations(data, page), 'profile');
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
    case 'history':
      return historyView();
    case 'cards':
      html = ui.cards(state);
      break;
    case 'setup':
      html = ui.setup(endpoint, client);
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
    proof = b64(crypto.getRandomValues(new Uint8Array(32)));
    store.setItem('tl-proof', proof);
    if (order) store.setItem('tl-order', order);
    if (selected && ['plus', 'pro'].includes(selected)) store.setItem('tl-plan', selected);
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(proof));
    location.assign(endpoint + '/billing/login?proof=' + b64(hash));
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
    const code = app.querySelector('code');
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
  if (key === 'stop') {
    if (demo) state.auto = false;
    else state = await request('stop', { id: state.id });
    return move(
      origin,
      state.auto ? 'Не удалось отвязать карту. Повторите попытку.' : 'Карта отвязана. Автопродление отключено.',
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
    const plan = route();
    if (!['plus', 'pro'].includes(plan)) return;
    state = await request('buy', {
      plan,
      email: app.querySelector('input[type=email]').value,
      consent: !!app.querySelector('#auto')?.checked,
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
root.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (button?.dataset.client) {
    client = button.dataset.client;
    render();
    app.querySelector('[role=tab][aria-selected=true]').focus({ preventScroll: true });
  }
  if (button?.dataset.action) run(button.dataset.action, button);
});
root.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'ac-buy') run('pay', e.target.querySelector('button[type=submit]'));
});
window.addEventListener('hashchange', () => {
  if (!busy && state) render();
});

if (demo) {
  const until = new Date(Date.now() + 14 * 86400000).toISOString();
  state = {
    demo: true,
    enabled: true,
    credit: 8336,
    active: true,
    auto: true,
    plan: 'plus',
    until,
    usage: { planId: 'plus', remaining: 842, used: 158, limit: 1000, resetsAt: until },
  };
  render();
} else {
  if (location.hash.startsWith('#session=')) {
    session = location.hash.slice(9);
    store.setItem('tl-session', session);
    history.replaceState(null, '', location.pathname);
  }
  if (!session || !proof || location.hash === '#error') {
    show(ui.login(location.hash === '#error' ? 'Не удалось завершить вход. Повторите попытку.' : ''));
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
