const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { tmpdir } = require('node:os');

const root = path.resolve(__dirname, '../..');
const serve = process.argv.includes('--serve');
const esbuild = require(path.join(root, 'node_modules/esbuild'));
const { PGlite } = require(process.env.TRACE_REVIEW_PGLITE || '@electric-sql/pglite');
const dir = fs.mkdtempSync(path.join(tmpdir(), 'trace-logos-reviewer-'));
const realFetch = globalThis.fetch;
const SDK = path.join(root, 'mcp-worker/node_modules');
const { Readable } = require('node:stream');
process.chdir(root);

async function bundle(entry, file) {
  await esbuild.build({
    entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', platform: 'node', outfile: path.join(dir, file),
    loader: { '.svg': 'text', '.css': 'text', '.widget': 'text' },
    plugins: [{ name: 'workers-fixture', setup(b) {
      b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: 'workers', namespace: 'fixture' }));
      b.onLoad({ filter: /./, namespace: 'fixture' }, () => ({ contents: 'export class WorkerEntrypoint {}' }));
    } }],
  });
  return import(path.join(dir, file));
}

class FixtureKV {
  rows = new Map();
  async put(key, value, opts) { this.rows.set(key, { value, metadata: opts?.metadata ?? null }); }
  async get(key, options) {
    const row = this.rows.get(key);
    return !row ? null : (typeof options === 'string' ? options : options?.type) === 'json' ? JSON.parse(row.value) : row.value;
  }
  async getWithMetadata(key, options) { return { value: await this.get(key, options), metadata: this.rows.get(key)?.metadata ?? null }; }
  async delete(key) { this.rows.delete(key); }
  async list(options = {}) {
    return { list_complete: true, keys: [...this.rows].filter(([key]) => key.startsWith(options.prefix ?? '')).map(([name, row]) => ({ name, metadata: row.metadata })) };
  }
}

(async () => {
  const db = new PGlite();
  await db.exec('create role anon; create role authenticated; create role service_role;');
  await db.exec("create schema cron; create function cron.schedule(text,text,text) returns bigint language sql as 'select 1::bigint';");
  const migrations = fs.readdirSync('supabase/migrations').filter(name => /^202612(112|1200|1300)/.test(name)).sort();
  for (const file of migrations) {
    await db.exec(fs.readFileSync(path.join('supabase/migrations', file), 'utf8'));
  }
  const value = async (sql, params = []) => (await db.query(sql, params)).rows[0].result;
  const { SignJWT, generateKeyPair, exportJWK } = await import(path.join(SDK, 'jose/dist/webapi/index.js'));
  const keys = await generateKeyPair('RS256', { extractable: true });
  const jwk = { ...await exportJWK(keys.publicKey), alg: 'RS256', kid: 'fixture-only', use: 'sig' };
  const assets = ['github.svg', 'github.png'];
  const files = {
    [assets[0]]: fs.readFileSync('assets/logos/svgs/github.svg'),
    [assets[1]]: fs.readFileSync('assets/logos/search/github.png'),
  };
  const catalog = JSON.parse(fs.readFileSync('logos.json', 'utf8')).logos.filter(item => item.name === 'GitHub');
  const emoji = JSON.parse(fs.readFileSync('emoji.json', 'utf8')).emoji.slice(0, 2);
  const notices = [];
  const metrics = [];
  let providerChallenge, edge, mode = 'ok';
  const clientId = '12345';
  const fixtureChat = '987654321';
  const digest = value => require('node:crypto').createHash('sha256').update(value).digest('base64url');

  globalThis.Deno = {
    env: { get: key => ({
      SUPABASE_URL: 'https://db.test',
      SUPABASE_SERVICE_ROLE_KEY: 'test-only',
      TRACE_MCP_BRIDGE_SECRET: 'test-bridge-secret',
      TRACE_MCP_BOT_TOKEN: 'test-bot-token',
      TRACE_MCP_ADMIN_CHAT_ID: fixtureChat,
      ADMIN_KEY: 'test-admin-key',
    })[key] },
    serve: handler => { edge = handler; },
  };
  await bundle('supabase/functions/trace-mcp/index.ts', 'edge.mjs');
  const { default: worker } = await bundle('mcp-worker/worker.ts', 'worker.mjs');
  // The worker and Edge Function can only reach the fixtures in this process.
  global.fetch = async (input, options) => {
    const req = new Request(input, options);
    const url = new URL(req.url);
    if (url.hostname === 'bridge.test') return edge(req);
    if (url.hostname === 'db.test') {
      const body = await req.json();
      if (url.pathname === '/rest/v1/trace_mcp_telegram_accounts') {
        if (req.method === 'PATCH') return Response.json([]);
        await db.query('insert into trace_mcp_telegram_accounts(chat_id,account_id) values ($1,$2) on conflict do nothing',[body.chat_id,body.account_id]);
        return new Response(null,{status:201});
      }
      if (url.pathname === '/rest/v1/trace_mcp_login_notices') {
        if (req.method === 'POST') {
          await db.query('insert into trace_mcp_login_notices(id,message) values ($1,$2)',[body.id,body.message]);
        } else {
          await db.query("update trace_mcp_login_notices set sent_at=now(),message='' where id=$1",[url.searchParams.get('id').slice(3)]);
        }
        return new Response(null,{status:204});
      }
      if (url.pathname === '/rest/v1/rpc/trace_mcp_claim_login_notices') {
        return Response.json((await db.query('select * from trace_mcp_claim_login_notices()')).rows);
      }
      if (url.pathname === '/rest/v1/rpc/trace_mcp_record_metric') {
        metrics.push(body.p_metric);
        await db.query('select public.trace_mcp_record_metric($1)', [body.p_metric]);
        return new Response(null, { status: 204 });
      }
      const report = /^\/rest\/v1\/rpc\/trace_mcp_(quota|client|demand)_report$/.exec(url.pathname);
      if (report) {
        const { rows } = await db.query('select * from public.trace_mcp_' + report[1] + '_report($1,$2)', [body.p_from, body.p_until]);
        return Response.json(rows);
      }
      if (url.pathname === '/rest/v1/rpc/trace_mcp_use') {
        return Response.json(await value('select trace_mcp_use($1,$2) as result', [body.p_account, body.p_materials]));
      }
      if (url.pathname === '/rest/v1/rpc/trace_mcp_submit_feedback') {
        return Response.json(await value('select trace_mcp_submit_feedback($1,$2) as result', [body.p_account, body.p_request]));
      }
      if (url.pathname === '/rest/v1/trace_mcp_feedback' && req.method === 'PATCH') {
        await db.query('update trace_mcp_feedback set notice_state=$1 where id=$2', [body.notice_state, url.searchParams.get('id').slice(3)]);
        return new Response(null, { status: 204 });
      }
    }
    if (url.hostname === 'api.telegram.org') {
      assert.equal(url.pathname, '/bottest-bot-token/sendMessage');
      const body = await req.json();
      assert.equal(body.chat_id.toString(), fixtureChat);
      if (body.text.includes("Новое подключение")) return Response.json({ok:true,result:{message_id:1}});
      const row = await value("select count(*) as result from trace_mcp_feedback where notice_state='sending'");
      assert.ok(Number(row) > 0);
      notices.push(body);
      if (mode === 'rejected') return Response.json({ ok: false }, { status: 400 });
      return Response.json({ ok: true, result: { message_id: notices.length } });
    }
    if (url.hostname === 'oauth.telegram.org') {
      if (url.pathname === '/.well-known/jwks.json') return Response.json({ keys: [jwk] });
      if (url.pathname === '/token') {
        const form = await req.formData();
        assert.equal(digest(form.get('code_verifier')), providerChallenge);
        const code = form.get('code');
        const id_token = await new SignJWT({ id: code === 'second-fixture' ? 100002 : 100001, name: 'Fixture reviewer' }).setProtectedHeader({ alg: 'RS256', kid: jwk.kid })
          .setIssuer(url.origin).setAudience(code === 'bad-audience' ? 'wrong' : clientId).setSubject(code === 'second-fixture' ? 'fixture-two' : 'fixture-one')
          .setIssuedAt().setExpirationTime('5m').sign(keys.privateKey);
        return Response.json({ id_token });
      }
    }
    if (url.hostname === 'trace-logos.ru') {
      if (url.pathname === '/logos.json') return Response.json({ logos: catalog });
      if (url.pathname === '/emoji.json') return Response.json({ emoji });
      if (files[path.basename(url.pathname)]) return new Response(files[path.basename(url.pathname)]);
    }
    throw new Error('Rejected non-fixture fetch ' + url.origin + url.pathname);
  };

  const rule = { limit: async () => ({ success: true }) };
  let origin;
  const env = {
    MCP_AUTH_PROVIDER: 'telegram', TRACE_MCP_PRODUCT_METRICS: 'true', TELEGRAM_CLIENT_ID: clientId, TELEGRAM_CLIENT_SECRET: 'fixture-only',
    REQUEST_LIMIT: rule, MCP_SIGN_IN_LIMIT: rule, MCP_USAGE: {}, OAUTH_KV: new FixtureKV(),
    TRACE_MCP_BRIDGE_URL: 'https://bridge.test/functions/v1/trace-mcp', TRACE_MCP_BRIDGE_SECRET: 'test-bridge-secret',
  };
  const server = http.createServer(async (req, res) => {
    try {
      const pending = [];
      const request = new Request(origin + req.url, {
        method: req.method, headers: req.headers,
        ...(req.method === 'POST' && { body: Readable.toWeb(req), duplex: 'half' }),
      });
      const response = await worker.fetch(request, env, { waitUntil: promise => pending.push(promise) });
      await Promise.all(pending);
      res.statusCode = response.status;
      for (const [k,v] of response.headers) if (k !== 'set-cookie') res.setHeader(k,v);
      if (response.headers.getSetCookie().length) res.setHeader('Set-Cookie', response.headers.getSetCookie());
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (e) { console.error(e); res.writeHead(500).end('fixture error'); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  env.MCP_RESOURCE = (origin = 'http://127.0.0.1:' + server.address().port) + '/';
  const call = (pathname, options = {}) => realFetch(origin + pathname, { redirect: 'manual', ...options });
  const challengePath = '/.well-known/openai-apps-challenge';
  assert.equal((await call(challengePath)).status, 404);
  env.OPENAI_APPS_CHALLENGE = 'fixture-openai-domain-proof';
  const challenge = await call(challengePath);
  assert.equal(challenge.headers.get('Content-Type'), 'text/plain; charset=utf-8');
  assert.equal(await challenge.text(), env.OPENAI_APPS_CHALLENGE);
  assert.equal(await (await call(challengePath, { method: 'HEAD' })).text(), '');
  assert.equal((await call(challengePath, { method: 'POST' })).status, 405);
  const unknownHost = new Request('https://unrelated.test' + challengePath);
  assert.equal((await worker.fetch(unknownHost, env, { waitUntil() {} })).status, 404);
  delete env.OPENAI_APPS_CHALLENGE;
  const json = (body, extra = {}) => ({ method: 'POST', headers: { 'Content-Type': 'application/json', ...extra }, body: JSON.stringify(body) });
  const form = (data, extra = {}) => ({ method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...extra }, body: new URLSearchParams(data) });
  const verifier = 'reviewer-test-fixture-code-verifier-1234567890';
  const callback = 'http://127.0.0.1:43991/callback';
  const resource = origin + '/chatgpt';
  const registered = await call('/oauth/register', json({ client_name: 'Gemini CLI', token_endpoint_auth_method: 'none',
    grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], redirect_uris: [callback] }));
  assert.equal(registered.status, 201);
  const { client_id: client } = await registered.json();
  async function login(mode = 'good', target = resource) {
    const state = 'state-' + mode + '-' + Math.random().toString(36).slice(2);
    const auth = '/oauth/authorize?' + new URLSearchParams({ response_type: 'code', client_id: client, redirect_uri: callback, state,
      scope: 'mcp:read offline_access', resource: target, code_challenge_method: 'S256', code_challenge: digest(verifier) });
    let rsp = await call(auth);
    assert.equal(rsp.status, 200);
    const handle = (await rsp.text()).match(/name="handle" value="([^"]+)"/)[1];
    let cookies = rsp.headers.getSetCookie().map(s => s.split(';')[0]).join('; ');
    if (mode === 'deny') {
      rsp = await call('/oauth/authorize', form({ handle, action: 'deny' }, { Origin: origin, Cookie: cookies }));
      assert.equal(new URL(rsp.headers.get('location')).searchParams.get('error'), 'access_denied');
      return;
    }
    rsp = await call('/oauth/authorize', form({ handle, action: 'allow' }, { Origin: origin, Cookie: cookies }));
    assert.equal(rsp.status, 303);
    cookies = [cookies, ...rsp.headers.getSetCookie().map(s => s.split(';')[0])].join('; ');
    const upstream = new URL(rsp.headers.get('location'));
    assert.equal(upstream.origin, 'https://oauth.telegram.org');
    providerChallenge = upstream.searchParams.get('code_challenge');
    const info = new URLSearchParams({ state: upstream.searchParams.get('state'), code: mode });
    rsp = await call('/oauth/telegram/callback?' + info, { headers: { Cookie: cookies } });
    if (mode === 'bad-audience') { assert.equal(rsp.status, 502); return; }
    assert.equal(rsp.status, 303);
    const result = new URL(rsp.headers.get('location'));
    assert.equal(result.searchParams.get('state'), state);
    const exchange = await call('/oauth/token', form({ grant_type: 'authorization_code', code: result.searchParams.get('code'),
      client_id: client, redirect_uri: callback, code_verifier: verifier, resource: target }));
    assert.equal(exchange.status, 200);
    return exchange.json();
  }

  const rpc = (token, method, params, endpoint = '/chatgpt') => call(endpoint, json({ jsonrpc: '2.0', id: 1, method, params },
    { Accept: 'application/json, text/event-stream', ...(token && { Authorization: 'Bearer ' + token }) }));
  const tc = async (token, name, args) => (await (await rpc(token, 'tools/call', { name, arguments: args })).json()).result.structuredContent;
  assert.equal((await rpc('', 'tools/list', {})).status, 401);
  await login('deny');
  await login('bad-audience');
  const reviewer = await login();
  assert.ok(reviewer.access_token && reviewer.refresh_token);
  const refresh = await call('/oauth/token', form({
    grant_type: 'refresh_token', client_id: client, refresh_token: reviewer.refresh_token, resource,
  }));
  assert.equal(refresh.status, 200);
  const renewed = await refresh.json();
  assert.ok(renewed.access_token);
  assert.equal((await tc(renewed.access_token, 'get_usage', {})).usage.remaining, 200);
  const second = await login('second-fixture');
  assert.equal((await rpc(reviewer.access_token, 'tools/list', {}, '/mcp')).status, 401);
  const initial = await tc(reviewer.access_token, 'get_usage', {});
  assert.equal(initial.usage.remaining, 200);
  const hit = await tc(reviewer.access_token, 'search_assets', { queries: ['GitHub'], limit: 1 });
  assert.equal(hit.results[0].assets[0].id, 'logos/dev/github');
  const deliver = () => tc(reviewer.access_token, 'get_assets_batch', { assets: [{ id: 'logos/dev/github' }] });
  const delivery = await deliver();
  assert.equal(delivery.usage.remaining, 199);
  assert.equal((await deliver()).usage.remaining, 199);
  for (const format of ['svg','png']) {
    const download = new URL(delivery.results[0].downloads[format]);
    const response = await call(download.pathname + download.search);
    assert.match(response.headers.get('Content-Disposition'), new RegExp('github\\.' + format));
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), files['github.' + format]);
  }
  assert.equal((await tc(second.access_token, 'get_usage', {})).usage.remaining, 200);
  const feedback = { type: 'missing_logo', name: 'Fixture <Brand>', confirmed: true };
  const confirmation = await (await rpc(reviewer.access_token, 'tools/call', { name: 'submit_feedback', arguments: { ...feedback, confirmed: false } })).json();
  assert.ok(confirmation.result?.isError || confirmation.error);
  assert.equal(notices.length, 0);
  const first = await tc(reviewer.access_token, 'submit_feedback', feedback);
  assert.equal(first.status, 'accepted');
  const dup = await tc(reviewer.access_token, 'submit_feedback', feedback);
  assert.equal(dup.status, 'duplicate');
  assert.equal(dup.id, first.id);
  assert.equal(notices.length, 1);
  assert.match(notices[0].text, /Fixture &lt;Brand&gt;/);
  assert.equal(await value('select notice_state as result from trace_mcp_feedback where id=$1', [first.id]), 'sent');
  mode = 'rejected';
  const failure = await tc(reviewer.access_token, 'submit_feedback', { ...feedback, name: 'Fixture rejected notice' });
  assert.equal(failure.status, 'accepted');
  assert.equal(await value('select notice_state as result from trace_mcp_feedback where id=$1', [failure.id]), 'failed');
  mode = 'ok';
  await db.query("update trace_mcp_feedback set notice_attempted_at=now()-interval '2 minutes' where id=$1", [failure.id]);
  const retry = await tc(reviewer.access_token, 'submit_feedback', { ...feedback, name: 'Fixture rejected notice' });
  assert.equal(retry.status, 'duplicate');
  assert.equal(retry.id, failure.id);
  assert.equal(await value('select notice_state as result from trace_mcp_feedback where id=$1', [failure.id]), 'sent');
  assert.equal((await tc(reviewer.access_token, 'get_usage', {})).usage.remaining, 199);
  const noReport = await tc(reviewer.access_token, 'search_assets', { queries: ['Fixture secret text'], limit: 1 });
  assert.equal(noReport.status, 'not_found');
  assert.ok(metrics.every(metric => !JSON.stringify(metric).includes('secret text')));
  const natives = await login('good', origin + '/mcp');
  const nativeUse = await rpc(natives.access_token, 'tools/call', { name: 'get_usage', arguments: {} }, '/mcp');
  assert.equal(nativeUse.status, 200);
  assert.ok(metrics.some(metric => metric.client === 'Gemini CLI' && metric.operation === 'tool'));
  const reported = await rpc(natives.access_token, 'tools/call', { name: 'search_assets',
    arguments: { queries: ['Fixture Public Brand', '🫩'], reportMissing: true, limit: 1 } }, '/mcp');
  assert.equal((await reported.json()).result.structuredContent.status, 'not_found');
  const variant = await tc(reviewer.access_token, 'get_assets_batch', { assets: [{ id: 'logos/dev/github', variant: 'white' }] });
  assert.equal(variant.status, 'variant_not_found');
  assert.ok(metrics.some(metric => metric.client === 'ChatGPT' && metric.operation === 'delivery' && metric.durationMs >= 0));
  const reportUrl = 'https://bridge.test/functions/v1/trace-mcp/report?days=30';
  assert.equal((await edge(new Request(reportUrl))).status, 401);
  const adminReport = await edge(new Request(reportUrl, { headers: { 'x-admin-key': 'test-admin-key' } }));
  assert.equal(adminReport.status, 200);
  const reportBody = await adminReport.json();
  assert.ok(reportBody.quota.some(plan => plan.plan === 'free' && plan.open_periods === 2));
  assert.ok(reportBody.demand.some(item => item.source === 'search' && item.label === 'fixture public brand'));
  assert.ok(reportBody.demand.some(item => item.source === 'search' && item.label === '🫩' && item.kind === 'emoji'));
  assert.ok(reportBody.demand.some(item => item.source === 'search' && item.label === 'logos/dev/github' && item.variant === 'white'));
  assert.ok(reportBody.demand.some(item => item.source === 'feedback' && item.label === 'fixture <brand>'));
  console.log('PASS: aggregate client health, consented demand, no text from ordinary misses, authenticated admin reports');
  console.log('PASS: isolated DCR, consent, PKCE, refresh, Telegram identity, audience rejection, quotas, SVG/PNG, and feedback through the Edge Function and SQL');
  async function close() {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    await db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  if (!serve) {
    await close();
    return;
  }
  const clientConfig = path.join(dir, 'native.json');
  fs.writeFileSync(clientConfig, JSON.stringify({
    mcpServers: { 'trace-logos': { type: 'http', url: origin + '/mcp', headers: { Authorization: 'Bearer ' + natives.access_token } } },
  }), { mode: 0o600 });
  console.log('Local MCP client config: ' + clientConfig);
  process.on('SIGINT', close);
  process.on('SIGTERM', close);
})().catch(error => {
  console.error(error);
  fs.rmSync(dir, { recursive: true, force: true });
  process.exit(1);
});
