import { accountRoute } from './billing';
import {
  AuthorizationError, OAuthAuthorizationServer, OAuthResourceServer, authorizationErrorRedirect,
  insufficientScope, type OAuthHelpers,
} from '@cloudflare/workers-oauth-provider';
import { base64url, createRemoteJWKSet, jwtVerify } from 'jose';
import { page } from './consent';
import { telegramConsentPage } from './telegram-consent';
import { readBounded } from './graphics';
import { botWebhook, botWebhookPath, welcome, type BotConfig } from './telegram-bot';
import { metricClient } from '../supabase/functions/_shared/trace-mcp-metrics';
import { metricRecorder, writeMetric, type RecordMetric } from './product-metrics';
import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';
import type { UsageStore } from './usage';

const telegramIssuer = 'https://oauth.telegram.org';
const telegramKeys = createRemoteJWKSet(new URL('/.well-known/jwks.json', telegramIssuer));
const authorizePath = '/oauth/authorize';
const callbackPath = '/oauth/telegram/callback';
const registrationPath = '/oauth/register';
const tokenPath = '/oauth/token';
const metadataPath = '/.well-known/oauth-protected-resource';
const scope = 'mcp:read';

export interface TelegramEnv {
  MCP_AUTH_PROVIDER?: string;
  MCP_RESOURCE?: string;
  MCP_SIGN_IN_LIMIT?: RateLimit;
  MCP_USAGE?: D1Database;
  OAUTH_KV?: KVNamespace;
  TELEGRAM_CLIENT_ID?: string;
  TELEGRAM_CLIENT_SECRET?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_WEBHOOK_SECRET?: string;
  TRACE_MCP_BRIDGE_URL?: string;
  TRACE_MCP_PRODUCT_METRICS?: 'true';
  TRACE_MCP_BRIDGE_SECRET?: string;
}

interface TelegramConfig {
  origin: string;
  callback: string;
  clientId: string;
  clientSecret: string;
  bot?: BotConfig;
  bridge?: SupabaseMcp;
  record?: RecordMetric;
}

export const CHATGPT_MCP_PATH = '/chatgpt';

export type ClientMetric = (metric: Omit<Parameters<RecordMetric>[0], 'client'> & { clientHint?: string }) => void;
type McpHandler = (req: Request, account: { id: string; db: UsageStore; telegramUsername?: string }, metric?: ClientMetric) => Promise<Response>;

const clientCache = new Map<string, string>();
async function oauthClient(oauth: OAuthHelpers, request: { clientId?: string; resource?: string }) {
  if (request.resource && new URL(request.resource).pathname === CHATGPT_MCP_PATH) return 'ChatGPT';
  if (!request.clientId) return 'unknown';
  const cached = clientCache.get(request.clientId);
  if (cached) return cached;
  const name = metricClient((await oauth.lookupClient(request.clientId).catch(() => null))?.clientName);
  if (name !== 'unknown') {
    if (clientCache.size >= 256) clientCache.delete(clientCache.keys().next().value!);
    clientCache.set(request.clientId, name);
  }
  return name;
}

const encoder = new TextEncoder();
const digest = async (value: string) => base64url.encode(new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value))));

function redirect(location: string, headers: Headers) {
  headers.set('Location', location);
  headers.set('Cache-Control', 'no-store');
  headers.set('Referrer-Policy', 'no-referrer');
  return new Response(null, { status: 303, headers });
}

async function telegramAccount(config: TelegramConfig, code: string, verifier: string) {
  const response = await fetch(telegramIssuer + '/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + btoa(config.clientId + ':' + config.clientSecret),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: config.callback,
      client_id: config.clientId,
      code_verifier: verifier,
    }),
    redirect: 'manual',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Telegram token exchange failed');
  const { id_token } = await response.json<{ id_token: string }>();
  const { payload } = await jwtVerify(id_token, telegramKeys, {
    issuer: telegramIssuer,
    audience: config.clientId,
    algorithms: ['RS256', 'ES256', 'EdDSA', 'ES256K'],
    requiredClaims: ['sub', 'iat', 'exp'],
    maxTokenAge: '5m',
    clockTolerance: 30,
  });
  if (!payload.sub || (payload.azp !== undefined && payload.azp !== config.clientId) ||
      (Array.isArray(payload.aud) && payload.aud.length > 1 && payload.azp !== config.clientId)) {
    throw new Error('Invalid Telegram identity');
  }
  return {
    id: 'telegram_' + await digest(telegramIssuer + '\n' + payload.sub),
    telegramId: payload.id,
    telegramName: payload.name,
    telegramUsername: payload.preferred_username,
  };
}

async function authorize(oauth: OAuthHelpers, config: TelegramConfig, request: Request, ctx: ExecutionContext) {
  if (request.method === 'GET') {
    const started = Date.now();
    const auth = await oauth.parseAuthRequest(request);
    if (!auth.codeChallenge || auth.codeChallengeMethod !== 'S256') {
      config.record?.({ client: 'unknown', operation: 'oauth', outcome: 'invalid' });
      return Response.redirect(authorizationErrorRedirect(auth, 'invalid_request'), 303);
    }
    const client = await oauth.describeConsent(auth);
    const callbackOrigin = new URL(auth.redirectUri).origin;
    const { handle, headers } = await oauth.beginConsent(auth);
    config.record?.({ client: auth.resource && new URL(auth.resource).pathname === CHATGPT_MCP_PATH
      ? 'ChatGPT' : metricClient(client.clientName), operation: 'oauth', outcome: 'started', durationMs: Date.now() - started });
    console.log(JSON.stringify({ event: 'oauth_started' }));
    return telegramConsentPage({
      ...client,
      handle,
      headers,
      authorizePath,
      formAction: `'self' ${telegramIssuer} ${callbackOrigin}`,
    });
  }
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  if (request.headers.get('Origin') !== config.origin ||
      !request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) {
    return new Response('Forbidden', { status: 403 });
  }

  const form = new URLSearchParams(new TextDecoder().decode(await readBounded(request.body, 4096)));
  const handle = form.get('handle') ?? '';
  if (form.get('action') === 'deny') {
    const denied = await oauth.denyConsent(request, handle);
    if (config.record && config.bridge) {
      const bridge = config.bridge;
      ctx.waitUntil(oauthClient(oauth, denied.request).then(client => writeMetric(bridge, { client, operation: 'oauth', outcome: 'denied' })));
    }
    return new Response(null, { status: 303, headers: denied.headers });
  }
  if (form.get('action') !== 'allow') return new Response('Bad request', { status: 400 });

  const approved = await oauth.approveConsent(request, handle, { scope: [scope] });
  const verifier = base64url.encode(crypto.getRandomValues(new Uint8Array(32)));
  const { state, headers } = await oauth.beginUpstream(approved.request, {
    data: { verifier }, headers: approved.headers,
  });
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.callback,
    response_type: 'code',
    scope: config.bot || config.bridge ? 'openid profile telegram:bot_access' : 'openid',
    state,
    code_challenge: await digest(verifier),
    code_challenge_method: 'S256',
  });
  return redirect(telegramIssuer + '/auth?' + params, headers);
}

async function callback(oauth: OAuthHelpers, config: TelegramConfig, request: Request, url: URL, db: D1Database, ctx: ExecutionContext) {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  const { request: original, data, headers } = await oauth.finishUpstream<{ verifier: string }>(request);
  const metric = (outcome: string) => {
    if (!config.record || !config.bridge) return;
    const bridge = config.bridge;
    ctx.waitUntil(oauthClient(oauth, original).then(client => writeMetric(bridge, { client, operation: 'oauth', outcome })));
  };
  if (url.searchParams.has('error')) {
    metric('denied');
    return redirect(authorizationErrorRedirect(original, 'access_denied'), headers);
  }
  const code = url.searchParams.get('code');
  if (!code || !data?.verifier) {
    metric('invalid');
    return redirect(authorizationErrorRedirect(original, 'invalid_request'), headers);
  }
  let account;
  try {
    account = await telegramAccount(config, code, data.verifier);
  } catch {
    metric('failed');
    return page('Вход через Telegram не завершён',
      '<p>Попробуйте снова открыть подключение из своего ИИ-агента.</p>', 502, headers);
  }
  const { redirectTo } = await oauth.completeAuthorization({
    request: original, userId: account.id, metadata: {}, scope: original.scope, props: { telegramUsername: account.telegramUsername },
  });
  metric('ok');
  console.log(JSON.stringify({ event: 'oauth_authorized' }));
  if (config.bridge) {
    const profile = { accountId: account.id, telegramId: account.telegramId, name: account.telegramName, username: account.telegramUsername };
    // Release the authorization code only after the account and notification are durable.
    await callSupabaseMcp(config.bridge, 'register-login', { ...profile, eventId: crypto.randomUUID() });
    ctx.waitUntil(Promise.all([
      callSupabaseMcp(config.bridge, 'retry-login-notices', {}),
      callSupabaseMcp(config.bridge, 'login-menu', profile),
    ]).catch(() => console.warn('Telegram post-login delivery deferred')));
  } else if (config.bot) {
    ctx.waitUntil(welcome(config.bot, db, account.id, account.telegramId).catch(() => console.warn('Telegram welcome unavailable')));
  }
  return redirect(redirectTo, headers);
}

export async function telegramMcp(request: Request, env: TelegramEnv, ctx: ExecutionContext, handleMcp: McpHandler) {
  const url = new URL(request.url);
  const { TELEGRAM_CLIENT_ID: clientId, TELEGRAM_CLIENT_SECRET: clientSecret, MCP_USAGE: db } = env;
  if (!clientId || !/^\d+$/.test(clientId) || !clientSecret || !env.OAUTH_KV ||
      !db || !env.MCP_RESOURCE || !env.MCP_SIGN_IN_LIMIT) {
    return new Response('MCP authentication unavailable', { status: 503 });
  }
  const root = new URL(env.MCP_RESOURCE);
  if (url.origin !== root.origin) return new Response('Not found', { status: 404 });

  const bot = env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_WEBHOOK_SECRET
    ? { token: env.TELEGRAM_BOT_TOKEN, webhookSecret: env.TELEGRAM_WEBHOOK_SECRET }
    : undefined;
  const bridge = env.TRACE_MCP_BRIDGE_URL && env.TRACE_MCP_BRIDGE_SECRET
    ? { bridgeUrl: env.TRACE_MCP_BRIDGE_URL, bridgeSecret: env.TRACE_MCP_BRIDGE_SECRET }
    : undefined;
  if (!bridge && (env.TRACE_MCP_BRIDGE_URL || !['localhost', '127.0.0.1', '[::1]'].includes(root.hostname))) return new Response('MCP account service unavailable', { status: 503 });
  const record = bridge && env.TRACE_MCP_PRODUCT_METRICS === 'true' ? metricRecorder(ctx, bridge) : undefined;
  const config = { clientId, clientSecret, origin: root.origin, callback: root.origin + callbackPath, bot, bridge, record };
  const alternate = new URL('/mcp', root).href;
  const chatgpt = new URL(CHATGPT_MCP_PATH, root).href;
  const authorizationServer = new OAuthAuthorizationServer<TelegramEnv>({
    issuer: config.origin,
    resources: [root.href, alternate, chatgpt],
    defaultResource: root.href,
    authorizeEndpoint: authorizePath,
    tokenEndpoint: tokenPath,
    clientRegistrationEndpoint: registrationPath,
    scopesSupported: [scope, 'offline_access'],
  });

  const oauth = authorizationServer.getOAuthApi(env);
  const resourcePaths = ['/', '/mcp', CHATGPT_MCP_PATH];
  const resourcePath = url.pathname === metadataPath ? '/' : url.pathname.replace(metadataPath + '/', '/');
  if (resourcePaths.includes(resourcePath)) {
    const resource = new OAuthResourceServer<TelegramEnv>({
      resourceMetadata: {
        resource: new URL(resourcePath, root).href,
        authorization_servers: [config.origin],
        resource_name: 'Trace Logos MCP',
      },
      requiredScopes: [scope],
      validateToken: cfg => (audience, token) => authorizationServer.validateToken(audience, token, cfg),
      handler: { fetch: (req, _cfg, context) => {
        if (!context.auth.scope.includes(scope)) return insufficientScope(context.auth, [scope]);
        const id = context.auth.userId;
        if (!id) return new Response('Invalid account', { status: 401 });
        let resolved: Promise<string> | undefined;
        const client = resourcePath === CHATGPT_MCP_PATH ? 'ChatGPT' : undefined;
        const metric: ClientMetric | undefined = record && bridge && (({ clientHint, ...event }) => {
          const known = client ?? clientHint;
          if (known) {
            record({ ...event, client: known });
            return;
          }
          resolved ??= oauthClient(oauth, context.auth);
          ctx.waitUntil(resolved.then(name => writeMetric(bridge, { ...event, client: name })));
        });
        const username = (context.props as { telegramUsername?: unknown } | undefined)?.telegramUsername;
        const telegramUsername = typeof username === 'string' && /^[a-z0-9_]{1,32}$/i.test(username) ? username : undefined;
        return handleMcp(req, { id, db: bridge ?? db, telegramUsername }, metric);
      } },
    });
    const response = await resource.fetch(request, env, ctx);
    if (record && request.method === 'POST' && (response.status === 401 || response.status === 403)) {
      record({ client: resourcePath === CHATGPT_MCP_PATH ? 'ChatGPT' : 'unknown', operation: 'access', outcome: 'denied' });
    }
    return response;
  }

  if ([authorizePath, registrationPath, tokenPath, callbackPath].includes(url.pathname)) {
    const { success } = await env.MCP_SIGN_IN_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'local' });
    if (!success) return new Response('Too many requests', { status: 429, headers: { 'Retry-After': '60' } });
  }

  try {
    if (bridge && (['/billing','/billing/login','/billing/workspace'].includes(url.pathname) ||
        (url.pathname === callbackPath && url.searchParams.get('state')?.startsWith('billing_')))) {
      return accountRoute(request,url,bridge,clientId,config.callback,(code,verifier)=>telegramAccount(config,code,verifier),ctx);
    }
    if (url.pathname === authorizePath) return await authorize(oauth, config, request, ctx);
    if (url.pathname === callbackPath) return await callback(oauth, config, request, url, db, ctx);
    if (url.pathname === botWebhookPath && bot) {
      if (bridge) return await fetch(bridge.bridgeUrl + '/webhook', {
        method: request.method, headers: request.headers, body: request.body, redirect: 'manual',
      });
      return await botWebhook(bot, db, request);
    }
    const response = await authorizationServer.fetch(request, env, ctx);
    if (url.pathname === tokenPath && response.status >= 400) {
      record?.({ client: 'unknown', operation: 'oauth', outcome: response.status >= 500 ? 'failed' : 'invalid' });
    }
    return response;
  } catch (error) {
    if (error instanceof AuthorizationError) {
      record?.({ client: 'unknown', operation: 'oauth', outcome: 'invalid' });
      return page('Подключение прервано', '<p>Запустите подключение заново из своего ИИ-агента.</p>', 400);
    }
    record?.({ client: 'unknown', operation: 'oauth', outcome: 'failed' });
    return page('Вход временно недоступен', '<p>Попробуйте чуть позже.</p>', 503);
  }
}
