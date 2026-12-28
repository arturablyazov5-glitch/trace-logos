import brand from '../assets/brand/logo.svg';
import codex from '../assets/logos/svgs/codex.svg';
import claude from '../assets/logos/svgs/claude.svg';
import cursor from '../assets/logos/svgs/cursor.svg';
import gemini from '../assets/logos/svgs/gemini.svg';
import chatgpt from '../assets/logos/svgs/chatgpt.svg';
import telegram from '../assets/logos/svgs/telegram.svg';
import { esc } from './consent';
import styles from './telegram-consent.css';
import { freeLimit } from './usage';

const clientIcons = new Map([
  ['codex', codex], ['codex cli', codex], ['openai codex', codex],
  ['claude', claude], ['claude code', claude], ['claude desktop', claude],
  ['cursor', cursor], ['gemini', gemini], ['gemini cli', gemini], ['chatgpt', chatgpt],
]);

interface ConsentView {
  clientName: string;
  clientDomain?: string;
  redirectHost: string;
  redirectIsLoopback: boolean;
  handle: string;
  headers: Headers;
  authorizePath: string;
  formAction: string;
}

function icon(svg: string, size: number) {
  const src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  return `<img src="${src}" width="${size}" height="${size}" alt="">`;
}

export function telegramConsentPage(view: ConsentView) {
  const headers = new Headers(view.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  headers.set('Referrer-Policy', 'same-origin');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Content-Security-Policy', `default-src 'none'; img-src data:; style-src 'unsafe-inline'; form-action ${view.formAction}; base-uri 'none'; frame-ancestors 'none'`);

  const clientName = view.clientName || 'ИИ-агент';
  const clientIcon = clientIcons.get(clientName.toLowerCase().trim().replace(/[-_\s]+/g, ' '));
  const client = `<strong class="client">${clientIcon ? icon(clientIcon, 19) : ''}${esc(clientName)}</strong>`;
  const domain = view.clientDomain ? ` <span class="client-domain">(${esc(view.clientDomain)})</span>` : '';
  const period = 'в&nbsp;месяц';
  const title = 'Подключить Trace Logos MCP';

  return new Response(`<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title}</title>
  <style>${styles}</style>
</head>
<body>
  <main>
    <header class="brand">${icon(brand, 38)}<span>Trace Logo's</span></header>
    <h1>Подключить <span>Trace Logos MCP</span></h1>
    <p class="description">${client}${domain} получит доступ к каталогу и сможет расходовать ваш лимит.</p>

    <div class="quota">
      <strong class="quota-number">${freeLimit}</strong>
      <div>
        <p class="quota-label">материалов бесплатно<span aria-hidden="true">&nbsp;🎁</span></p>
        <p class="quota-caption">Логотипы и эмодзи · ${period}</p>
      </div>
    </div>

    <form method="post" action="${esc(view.authorizePath)}">
      <input type="hidden" name="handle" value="${esc(view.handle)}">
      <button class="allow" type="submit" name="action" value="allow">${icon(telegram, 21)}Войти через Telegram</button>
      <button class="deny" type="submit" name="action" value="deny">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        Отклонить
      </button>
    </form>

    <details>
      <summary>Данные подключения</summary>
      <p>Адрес возврата <b>${esc(view.redirectHost)}</b>.</p>
      ${view.redirectIsLoopback ? '<p>Подтвердите вход, если начали подключение на этом устройстве.</p>' : ''}
    </details>
  </main>
</body>
</html>`, { headers });
}
