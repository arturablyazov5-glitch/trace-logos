import { browserAccount, type AuthConfig } from './auth';
import { readBounded } from './graphics';
import { freeLimit, readUsage } from './usage';

const consentPath = '/oauth/consent';
const accountPath = '/account';
const turnstileOrigin = 'https://challenges.cloudflare.com';

export function esc(value: string) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
}

export function page(title: string, content: string, status = 200, consentHeaders?: Headers, formAction = "'self'") {
  const headers = new Headers(consentHeaders);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  headers.set('Referrer-Policy', 'same-origin');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Content-Security-Policy', `default-src 'none'; script-src ${turnstileOrigin}; frame-src ${turnstileOrigin}; style-src 'unsafe-inline'; form-action ${formAction}; base-uri 'none'; frame-ancestors 'none'`);
  return new Response(`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Trace Logos</title><style>
:root{color-scheme:dark;font:16px/1.5 system-ui;background:#111;color:#fff}body{margin:0;padding:24px;min-height:90vh;display:grid;place-items:center}
main{width:min(100%,416px);box-sizing:border-box;padding:28px;border-radius:20px;background:#1a1a1a}h1{font-size:26px;line-height:1.15;margin:8px 0 16px}
p{margin:0 0 16px;color:#ccc}.brand{font-size:14px;color:#bdafff;font-weight:650}label{display:block;margin-bottom:6px}
input,button{box-sizing:border-box;padding:10px 12px;border:0;border-radius:9px;font:inherit}input{width:100%;margin-bottom:14px;background:#303030;color:#fff}
button{background:#fff;color:#111;cursor:pointer;font-weight:650}button+button{margin-left:8px}a{color:#c6baff}.error{color:#ffb6b6}.signout{margin-top:16px}
</style><main><p class="brand">Trace Logos</p><h1>${esc(title)}</h1>${content}</main></html>`, {
    status,
    headers,
  });
}

function cookieName(config: AuthConfig) {
  return config.resource.protocol === 'https:' ? '__Host-trace_mcp' : 'trace_mcp';
}

function cookie(config: AuthConfig, value: string, age: number) {
  const secure = config.resource.protocol === 'https:' ? '; Secure' : '';
  return `${cookieName(config)}=${value}; Path=/; Max-Age=${age}; HttpOnly; SameSite=Lax${secure}`;
}

function redirect(url: string, session?: string) {
  return new Response(null, { status: 303, headers: {
    Location: url, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
    ...(session && { 'Set-Cookie': session }),
  } });
}

async function supabase(config: AuthConfig, path: string, body?: object, token?: string) {
  return fetch(config.issuer + path, {
    method: body ? 'POST' : 'GET',
    headers: { apikey: config.publicKey, 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
    redirect: 'manual',
    signal: AbortSignal.timeout(8000),
  });
}

function signIn(config: AuthConfig, action: string, email?: string, message?: string) {
  const widget = config.turnstile
    ? `<script src="${turnstileOrigin}/turnstile/v0/api.js" async defer></script><div class="cf-turnstile" data-sitekey="${esc(config.turnstile)}"></div>`
    : '';
  return page('Вход в Trace Logos MCP',
    (message ? `<p class="error" role="alert">${esc(message)}</p>` : '') +
    `<form method="post" action="${esc(action)}">` +
    (email
      ? `<p>Введите код из письма на ${esc(email)}.</p><input type="hidden" name="email" value="${esc(email)}">
<label for="code">Код из письма</label><input id="code" name="code" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{6,8}" required>
<button name="action" value="verify">Войти</button> <a href="${esc(action)}">Сменить почту</a>`
      : `<p>Один аккаунт для всех агентов. Бесплатно доступны ${freeLimit} материалов в месяц.</p>
<label for="email">Почта</label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" required>
${widget}<button name="action" value="send">Получить код</button>`) + '</form>');
}

function clientRedirect(value: unknown) {
  if (typeof value !== 'string') throw new Error('Missing client callback');
  const url = new URL(value);
  const local = url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (!(url.protocol === 'https:' || local) || url.username || url.password) throw new Error('Unsupported client callback');
  return url.href;
}

interface AuthorizationDetails {
  authorization_id?: string;
  redirect_url?: string;
  redirect_uri?: string;
  scope?: string;
  client?: { name?: string; id?: string };
  user?: { id: string };
}

function safeConsent(details: AuthorizationDetails, id: string, account: string) {
  if (details.authorization_id !== id || details.user?.id !== account ||
      typeof details.scope !== 'string' || !details.redirect_uri) return false;
  clientRedirect(details.redirect_uri);
  return details.scope.split(/\s+/).every(scope => ['', 'openid', 'offline_access'].includes(scope));
}

function readCookie(request: Request, config: AuthConfig) {
  const name = cookieName(config) + '=';
  const token = (request.headers.get('Cookie') ?? '').split(';')
    .map(value => value.trim()).find(value => value.startsWith(name))?.slice(name.length);
  return token && /^[a-z\d_.-]+$/i.test(token) ? token : '';
}

export function isAccountPage(path: string) {
  return path === consentPath || path === accountPath;
}

export async function accountPage(config: AuthConfig, request: Request) {
  const url = new URL(request.url);
  if (url.origin !== config.resource.origin) return new Response('Not found', { status: 404 });
  const id = url.searchParams.get('authorization_id');
  const consent = url.pathname === consentPath;
  if (consent && (!id || !/^[a-z\d-]{1,128}$/i.test(id))) {
    return page('Подключение MCP', '<p>Откройте подключение из своего ИИ-агента.</p>', 400);
  }
  const action = url.pathname + (consent ? '?authorization_id=' + encodeURIComponent(id!) : '');
  const token = readCookie(request, config);
  const account = token ? await browserAccount(config, token) : null;

  if (request.method === 'POST') {
    if (request.headers.get('Origin') !== config.resource.origin ||
        !request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) {
      return new Response('Forbidden', { status: 403 });
    }
    const form = new URLSearchParams(new TextDecoder().decode(await readBounded(request.body, 4096)));
    const intent = form.get('action');
    if (intent === 'signout') return redirect(action, cookie(config, '', 0));
    if (intent === 'send' || intent === 'verify') {
      const rateKey = request.headers.get('CF-Connecting-IP') ?? 'local';
      const { success } = await config.signInLimit.limit({ key: rateKey });
      if (!success) return page('Слишком много попыток', '<p>Подождите минуту и попробуйте снова.</p>', 429);
      const email = (form.get('email') ?? '').trim().toLowerCase();
      if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return signIn(config, action, undefined, 'Проверьте адрес почты.');
      if (intent === 'send') {
        const challenge = form.get('cf-turnstile-response');
        if (config.turnstile && !challenge) return signIn(config, action, undefined, 'Пройдите проверку и попробуйте снова.');
        const sent = await supabase(config, '/otp', {
          email, create_user: true,
          ...(challenge && { gotrue_meta_security: { captcha_token: challenge } }),
        });
        return sent.ok ? signIn(config, action, email) : signIn(config, action, undefined, 'Не удалось отправить код. Попробуйте чуть позже.');
      }
      const code = (form.get('code') ?? '').trim();
      if (!/^\d{6,8}$/.test(code)) return signIn(config, action, email, 'Проверьте код из письма.');
      const verified = await supabase(config, '/verify', { email, token: code, type: 'email' });
      if (!verified.ok) return signIn(config, action, email, 'Код неверный или просрочен.');
      const session = await verified.json<{ access_token: string; expires_in: number }>();
      if (!await browserAccount(config, session.access_token)) throw new Error('Invalid browser session');
      return redirect(action, cookie(config, session.access_token, Math.min(3600, session.expires_in)));
    }
    if (!account || !consent || (intent !== 'approve' && intent !== 'deny')) return new Response('Forbidden', { status: 403 });
    if (intent === 'approve') {
      const current = await supabase(config, `/oauth/authorizations/${id}`, undefined, token);
      if (!current.ok || !safeConsent(await current.json<AuthorizationDetails>(), id!, account)) {
        return page('Подключение прервано', '<p>Агент запросил неподдерживаемый доступ. Запустите подключение заново.</p>', 403);
      }
    }
    const result = await supabase(config, `/oauth/authorizations/${id}/consent`, { action: intent }, token);
    if (!result.ok) return page('Подключение прервано', '<p>Запустите подключение заново из агента.</p>', 400);
    return redirect(clientRedirect((await result.json<{ redirect_url: string }>()).redirect_url));
  }

  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  if (!account) return signIn(config, action);
  const usage = await readUsage(config.usage, account);
  const balance = `<p>Осталось <strong>${usage.remaining} из ${usage.limit}</strong> материалов. Обновление лимита <time datetime="${usage.resetsAt}">${new Date(usage.resetsAt).toLocaleDateString('ru-RU', { timeZone: 'UTC' })}</time> (UTC).</p>`;
  const signOut = `<form method="post" class="signout" action="${esc(action)}"><button name="action" value="signout">Выйти</button></form>`;
  if (!consent) return page('Мои материалы', balance + signOut);

  const details = await supabase(config, `/oauth/authorizations/${id}`, undefined, token);
  if (!details.ok) return page('Подключение прервано', '<p>Запустите подключение заново из агента.</p>', 400);
  const data = await details.json<AuthorizationDetails>();
  if (!data.authorization_id && data.redirect_url) return redirect(clientRedirect(data.redirect_url));
  if (data.authorization_id !== id || !data.client) throw new Error('Invalid authorization details');
  if (!safeConsent(data, id!, account)) {
    return page('Подключение прервано', `<p>Агент запросил неподдерживаемый доступ.</p>
<form method="post" action="${esc(action)}"><button name="action" value="deny">Отклонить</button></form>`, 403);
  }
  return page('Подключить MCP', `<p><strong>${esc(data.client.name ?? data.client.id ?? 'ИИ-агент')}</strong> получит доступ к каталогу и сможет расходовать ваш лимит.</p>${balance}
<form method="post" action="${esc(action)}"><button name="action" value="approve">Разрешить</button><button name="action" value="deny">Отклонить</button></form>${signOut}`);
}
