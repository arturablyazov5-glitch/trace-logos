import { workspaceCall } from './workspace';
import { base64url, jwtVerify, SignJWT } from 'jose';
import { readBounded } from './graphics';
import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';

const site = 'https://trace-logos.ru';
const preview = 'http://127.0.0.1:4187';
const accountPath = '/mcp/account/';
const cabinet = site + accountPath;
const allowedOrigin = (origin: unknown) => origin === site || origin === preview;
const headers = {
  'Access-Control-Allow-Origin': site,
  'Access-Control-Allow-Headers': 'authorization,content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};
const enc = new TextEncoder();
const digest = async (s: string) =>
  base64url.encode(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))));
const random = () => base64url.encode(crypto.getRandomValues(new Uint8Array(32)));
const cookie = '__Host-trace-billing';
function move(url: string, value = '') {
  return new Response(null, {
    status: 303,
    headers: {
      ...headers,
      Location: url,
      'Set-Cookie': cookie + '=' + value + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' +
        (value ? 600 : 0),
    },
  });
}
type Profile = { id: string; telegramId: unknown; telegramUsername: unknown; telegramName?: unknown };
export async function accountRoute(
  request: Request,
  url: URL,
  bridge: SupabaseMcp,
  clientId: string,
  callback: string,
  identify: (code: string, verifier: string) => Promise<Profile>,
  ctx?: ExecutionContext,
) {
  const key = enc.encode(await digest('trace-logos/billing/v1:' + bridge.bridgeSecret));
  const origin = request.headers.get('Origin');
  const responseHeaders = {
    ...headers,
    'Access-Control-Allow-Origin': origin === preview ? preview : site,
    Vary: 'Origin',
  };
  const fail = () => new Response(null, { status: 403, headers: responseHeaders });
  let returnOrigin = site;
  try {
    if (url.pathname === '/billing/login' && request.method === 'GET') {
      const proof = url.searchParams.get('proof') || '';
      if (!/^[A-Za-z0-9_-]{43}$/.test(proof)) return fail();
      returnOrigin = url.searchParams.get('preview') === '1' ? preview : site;
      const verifier = random(), state = 'billing_' + random();
      const challenge = await digest(verifier);
      const pending = await new SignJWT({ state, verifier, proof, origin: returnOrigin }).setProtectedHeader({ alg: 'HS256' })
        .setAudience('billing-login').setExpirationTime('10m').sign(key);
      return move(
        'https://oauth.telegram.org/auth?' +
          new URLSearchParams({
            client_id: clientId,
            redirect_uri: callback,
            response_type: 'code',
            scope: 'openid profile telegram:bot_access',
            state,
            code_challenge: challenge,
            code_challenge_method: 'S256',
          }),
        pending,
      );
    }
    if (url.pathname === '/oauth/telegram/callback' && request.method === 'GET') {
      const session = request.headers.get('Cookie')?.split(/;\s*/).find((x) => x.startsWith(cookie + '='))?.slice(
        cookie.length + 1,
      );
      const { payload } = await jwtVerify(session || '', key, {
        algorithms: ['HS256'],
        audience: 'billing-login',
      });
      const code = url.searchParams.get('code');
      if (payload.state !== url.searchParams.get('state') || !code || typeof payload.verifier !== 'string') {
        return move(cabinet + '#error');
      }
      if (payload.origin !== undefined && !allowedOrigin(payload.origin)) return fail();
      returnOrigin = payload.origin === preview ? preview : site;
      const user = await identify(code, payload.verifier);
      const login = await callSupabaseMcp<{ queued: boolean } | undefined>(bridge, 'billing-login', {
        accountId: user.id, telegramId: user.telegramId, name: user.telegramName, username: user.telegramUsername,
      });
      if (login?.queued && ctx) {
        ctx.waitUntil(callSupabaseMcp(bridge, 'retry-login-notices', {}).catch(() =>
          console.warn('Telegram cabinet login notice deferred')));
      }
      const token = await new SignJWT({ proof: payload.proof, username: user.telegramUsername, origin: returnOrigin })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(user.id).setAudience('billing-account').setExpirationTime('7d').sign(key);
      return move(returnOrigin + accountPath + '#session=' + token);
    }
    if (!allowedOrigin(origin)) return fail();
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: responseHeaders });
    if (request.method !== 'POST' || request.headers.get('Content-Type') !== 'application/json') return fail();
    const { payload } = await jwtVerify(request.headers.get('Authorization')?.replace(/^Bearer /, '') || '', key, {
      algorithms: ['HS256'],
      audience: 'billing-account',
    });
    if ((payload.origin ?? site) !== origin) return fail();
    const body = JSON.parse(new TextDecoder().decode(await readBounded(request.body, url.pathname === '/billing/workspace' ? 1_100_000 : 4096)));
    if (!payload.sub || !body.proof || await digest(body.proof) !== payload.proof) return fail();
    if (url.pathname === '/billing/workspace') {
      const result = await workspaceCall(bridge, payload.sub, body.action, body.data, false);
      return Response.json(result, { headers: responseHeaders });
    }
    const { op, id, credit, consent, plan, email, page, price } = body;
    if (!['view', 'history', 'status', 'stop', 'buy', 'refund', 'discount'].includes(op)) return fail();
    const result = await callSupabaseMcp<Record<string, unknown>>(bridge, 'billing', {
      accountId: payload.sub,
      op,
      page,
      id,
      credit,
      consent,
      plan,
      email,
      price,
    });
    return Response.json({ ...result, username: payload.username }, { headers: responseHeaders });
  } catch (e) {
    if (url.pathname === '/oauth/telegram/callback') return move(returnOrigin + accountPath + '#error');
    return new Response(null, { headers: responseHeaders, status: e instanceof Error && e.name.startsWith('J') ? 401 : 503 });
  }
}
