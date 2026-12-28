import { readBounded } from './graphics';
import { SITE, catalogCounts } from './catalog';
import { freePlan, readUsage } from './usage';

const balanceAction = 'trace_mcp_balance';
const catalogAction = 'trace_mcp_catalog';
const homeAction = 'trace_mcp_home';
const plansAction = 'trace_mcp_plans';
const support = { text: 'Поддержка', url: 'https://t.me/mansurov_rafael' };
const connect = {
  text: 'Подключить MCP',
  url: 'https://gist.github.com/arturablyazov5-glitch/b3b51633fc145aa676d248f6cb6bcce0',
};
const home = { text: '‹ В меню', callback_data: homeAction };
export const botWebhookPath = '/telegram/bot/webhook';

export interface BotConfig {
  token: string;
  webhookSecret: string;
}

interface Menu {
  text: string;
  rows: ({ text: string; url: string } | { text: string; callback_data: string })[][];
}

function chatId(value: unknown) {
  if (typeof value === 'string') return /^[1-9]\d{0,15}$/.test(value) ? value : null;
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? String(value) : null;
}

function readAccount(db: D1Database, chat: string) {
  return db.prepare('SELECT account_id FROM mcp_telegram_accounts WHERE chat_id = ?')
    .bind(chat).first<string>('account_id');
}

async function menuFor(db: D1Database, action: string, accountId: string | null): Promise<Menu> {
  const balance = { text: 'Баланс', callback_data: balanceAction };
  if (action === balanceAction && accountId) {
    const { remaining, limit, resetsAt } = await readUsage(db, accountId);
    const date = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Europe/Moscow', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
    }).format(new Date(resetsAt)).replace(', ', ' в ');
    return {
      text: `<b>Баланс · ${freePlan.name}</b>\n\n<b>${remaining} из ${limit}</b> материалов осталось\nОдин лимит на логотипы и эмодзи.\n\nОбновится ${date} по Москве. Квота обновляется первого числа каждого месяца.`,
      rows: [[{ text: 'О тарифах', callback_data: plansAction }], [home]],
    };
  }
  if (action === plansAction && accountId) {
    return {
      text: `<b>Тарифы</b>\n\nВаш тариф — <b>${freePlan.name}</b>.\nPlus и Pro готовятся. Сменить тариф пока нельзя.`,
      rows: [[{ text: '‹ К балансу', callback_data: balanceAction }]],
    };
  }
  if (action === catalogAction) {
    const counts = await catalogCounts().catch(() => null);
    const catalogText = counts
      ? `${counts.logos.toLocaleString('ru-RU')} логотипов · ${counts.emoji.toLocaleString('ru-RU')} эмодзи`
      : 'Выберите раздел каталога.';
    return {
      text: `<b>Каталог Trace Logos</b>\n\n${catalogText}\nПоиск в каталоге не расходует лимит MCP.`,
      rows: [[{ text: 'Логотипы', url: `${SITE}/logos/` }, { text: 'Эмодзи', url: `${SITE}/emoji/` }], [home]],
    };
  }
  return {
    text: accountId
      ? '<b>Trace Logos MCP подключён</b>\n\nПросите своего ИИ-агента найти логотип или эмодзи через Trace Logos.'
      : '<b>Trace Logos</b>\n\nПодключите MCP, чтобы получать логотипы и эмодзи прямо в своём ИИ-агенте.',
    rows: [
      [accountId ? balance : connect, { text: 'Каталог', callback_data: catalogAction }],
      [support],
    ],
  };
}

async function telegram(
  bot: BotConfig,
  method: 'sendMessage' | 'editMessageText' | 'answerCallbackQuery',
  body: object,
) {
  const response = await fetch(`https://api.telegram.org/bot${bot.token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    redirect: 'manual',
    signal: AbortSignal.timeout(8000),
  });
  const result = await response.json<{ ok: boolean; description?: string; result?: { message_id?: number } }>();
  return { ...result, status: response.status };
}

function menuBody(chat: string, menu: Menu) {
  return {
    chat_id: chat, text: menu.text, parse_mode: 'HTML',
    link_preview_options: { is_disabled: true },
    reply_markup: { inline_keyboard: menu.rows },
  };
}

async function sendMenu(bot: BotConfig, db: D1Database, chat: string, menu: Menu, replace?: number) {
  const now = Date.now();
  const claim = await db.prepare(`INSERT INTO mcp_telegram_menus (chat_id, message_id, sending_at) VALUES (?, 0, ?)
    ON CONFLICT (chat_id) DO UPDATE SET message_id = 0, sending_at = excluded.sending_at
    WHERE (mcp_telegram_menus.message_id = 0 AND mcp_telegram_menus.sending_at < ?)
       OR mcp_telegram_menus.message_id = ?`).bind(chat, now, now - 60_000, replace || null).run();
  if (!claim.meta.changes) return null;

  const result = await telegram(bot, 'sendMessage', menuBody(chat, menu));
  const message = result.result?.message_id;
  if (result.ok && message) {
    await db.prepare('UPDATE mcp_telegram_menus SET message_id = ?, sending_at = 0 WHERE chat_id = ? AND sending_at = ?')
      .bind(message, chat, now).run();
  } else if (result.status >= 400 && result.status < 500) {
    await db.prepare('DELETE FROM mcp_telegram_menus WHERE chat_id = ? AND sending_at = ?')
      .bind(chat, now).run();
  }
  return result;
}

async function editMenu(bot: BotConfig, chat: string, message: number, menu: Menu) {
  const result = await telegram(bot, 'editMessageText', { ...menuBody(chat, menu), message_id: message });
  if (result.ok || result.description?.includes('message is not modified')) return 'ok';
  if (result.status === 400 && result.description?.includes('message to edit not found')) return 'missing';
  return 'error';
}

function activeMessage(db: D1Database, chat: string) {
  return db.prepare('SELECT message_id FROM mcp_telegram_menus WHERE chat_id = ?')
    .bind(chat).first<number>('message_id');
}

export async function welcome(bot: BotConfig, db: D1Database, accountId: string, telegramId: unknown) {
  const chat = chatId(telegramId);
  if (!chat) {
    console.warn('Telegram welcome skipped: signed Telegram user ID missing or invalid');
    return;
  }
  await db.prepare(`INSERT INTO mcp_telegram_accounts (chat_id, account_id, welcome_claimed) VALUES (?, ?, 0)
    ON CONFLICT (chat_id) DO UPDATE SET account_id = excluded.account_id`)
    .bind(chat, accountId).run();
  const claim = await db.prepare(`UPDATE mcp_telegram_accounts SET welcome_claimed = 1
    WHERE chat_id = ? AND welcome_claimed = 0`).bind(chat).run();
  if (!claim.meta.changes) return;

  const menu = await menuFor(db, homeAction, accountId);
  const message = await activeMessage(db, chat);
  if (message) {
    const edited = await editMenu(bot, chat, message, menu);
    if (edited === 'ok') return;
    if (edited === 'error') {
      console.warn('Telegram welcome: existing menu could not be updated');
      return;
    }
  }
  const result = await sendMenu(bot, db, chat, menu, message ?? undefined);
  if (!result) return;
  if (!result.ok) console.warn('Telegram rejected welcome', { status: result.status });
  // Keep the account linked even when the user has not allowed messages. /start can then open their menu.
  if (!result.ok && result.status >= 400 && result.status < 500) {
    await db.prepare('UPDATE mcp_telegram_accounts SET welcome_claimed = 0 WHERE chat_id = ? AND account_id = ?')
      .bind(chat, accountId).run();
  }
}

interface TelegramMessage {
  message_id?: number;
  text?: string;
  from?: { id?: number };
  chat?: { id?: number; type?: string };
}

interface TelegramUpdate {
  callback_query?: { id?: string; data?: string; from?: { id?: number }; message?: TelegramMessage };
  message?: TelegramMessage;
}

async function start(bot: BotConfig, db: D1Database, message: TelegramMessage | undefined) {
  const chat = chatId(message?.from?.id);
  if (!chat || message?.chat?.type !== 'private' || chat !== chatId(message.chat.id)
      || !/^\/start(?:@brand_icon_bot)?(?:\s|$)/i.test(message.text ?? '')) {
    return new Response(null, { status: 200 });
  }

  const account = await readAccount(db, chat);
  const menu = await menuFor(db, homeAction, account);
  const current = await activeMessage(db, chat);
  if (current) {
    const edited = await editMenu(bot, chat, current, menu);
    if (edited !== 'missing') return new Response(null, { status: edited === 'ok' ? 200 : 503 });
  }
  const result = await sendMenu(bot, db, chat, menu, current ?? undefined);
  if (result?.ok && account) {
    await db.prepare('UPDATE mcp_telegram_accounts SET welcome_claimed = 1 WHERE chat_id = ?').bind(chat).run();
  }
  return new Response(null, { status: (result?.status ?? 200) >= 500 ? 503 : 200 });
}

export async function botWebhook(bot: BotConfig, db: D1Database, request: Request) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  const encoder = new TextEncoder();
  const supplied = request.headers.get('X-Telegram-Bot-Api-Secret-Token') ?? '';
  if (!supplied) return new Response(null, { status: 403 });
  const [key, incoming] = await Promise.all([bot.webhookSecret, supplied]
    .map(value => crypto.subtle.importKey('raw', encoder.encode(value), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])));
  const proof = encoder.encode(botWebhookPath);
  const signature = await crypto.subtle.sign('HMAC', incoming, proof);
  if (!await crypto.subtle.verify('HMAC', key, signature, proof)) return new Response(null, { status: 403 });

  const update: TelegramUpdate = JSON.parse(new TextDecoder().decode(await readBounded(request.body, 32 * 1024)));
  const callback = update?.callback_query;
  if (!callback) return start(bot, db, update?.message);

  const chat = chatId(callback.from?.id);
  const message = callback.message?.message_id;
  const action = callback.data;
  if (!callback.id || !chat || !message || callback.message?.chat?.type !== 'private'
      || chat !== chatId(callback.message.chat.id)
      || !action || ![homeAction, balanceAction, catalogAction, plansAction].includes(action)) {
    return new Response(null, { status: 200 });
  }

  const current = await activeMessage(db, chat);
  if (current && current !== message) {
    await telegram(bot, 'answerCallbackQuery', { callback_query_id: callback.id, text: 'Откройте актуальное меню командой /start.' });
    return new Response(null, { status: 200 });
  }
  await telegram(bot, 'answerCallbackQuery', { callback_query_id: callback.id });
  const menu = await menuFor(db, action, await readAccount(db, chat));
  const edited = await editMenu(bot, chat, message, menu);
  if (edited === 'ok' && !current) {
    await db.prepare('INSERT OR IGNORE INTO mcp_telegram_menus (chat_id, message_id) VALUES (?, ?)')
      .bind(chat, message).run();
  }
  return new Response(null, { status: edited === 'error' ? 503 : 200 });
}
