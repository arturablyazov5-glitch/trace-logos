const { buildSync } = require('../../node_modules/esbuild');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const temp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'tl-account-'));
const file = path.join(temp, 'route.mjs');
buildSync({
  entryPoints: [path.resolve(__dirname, '../billing.ts')],
  platform: 'node',
  bundle: true,
  format: 'esm',
  outfile: file,
});
(async () => {
  const { accountRoute } = await import(file);
  const bridge = { bridgeUrl: 'https://test.invalid', bridgeSecret: 'fake' };
  const site = 'https://trace-logos.ru';
  const api = 'https://example.invalid';
  const callback = api + '/oauth/telegram/callback';
  const proof = 'test-proof';
  const digest = require('node:crypto').createHash('sha256').update(proof).digest('base64url');
  const count = [];
  globalThis.fetch = async (target, init) => {
    assert.equal(new URL(target).origin, bridge.bridgeUrl);
    count.push(JSON.parse(init.body));
    return Response.json({ enabled: true });
  };
  function route(href, params) {
    return accountRoute(new Request(href, params), new URL(href), bridge, '123', callback, async (code) => {
      assert.equal(code, 'test');
      return { id: 'test-user', telegramId: 123, telegramUsername: 'fixture' };
    });
  }
  const auth = await route(api + '/billing/login?proof=' + digest);
  assert.equal(auth.status, 303);
  const cookie = auth.headers.get('Set-Cookie').split(';')[0];
  const state = new URL(auth.headers.get('location')).searchParams.get('state');
  const wrong = await route(callback + '?code=test&state=wrong', { headers: { cookie } });
  assert.match(wrong.headers.get('location'), /#error$/);
  assert.equal(count.length, 0);
  const login = await route(callback + '?code=test&state=' + state, { headers: { cookie } });
  const token = login.headers.get('location').split('#session=')[1];
  assert.ok(token);
  const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url'));
  assert.ok(Math.abs(claims.exp - Date.now() / 1000 - 7 * 86400) < 10);
  const view = (secret, origin, bearer = token) =>
    route(api + '/billing', {
      method: 'POST',
      headers: { Origin: origin, Authorization: 'Bearer ' + bearer, 'Content-Type': 'application/json' },
      body: JSON.stringify({ op: 'view', proof: secret, accountId: 'invalid' }),
    });
  assert.equal((await view('wrong', site)).status, 403);
  assert.equal((await view(proof, 'https://unrelated.invalid')).status, 403);
  const success = await view(proof, site);
  assert.equal((await success.json()).username, 'fixture');
  assert.equal(count.length, 2);
  assert.equal(count[1].accountId, 'test-user');
  const personal = (action,data,secret=proof)=>route(api+'/billing/workspace',{
    method:'POST',headers:{Origin:site,Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({action,data,proof:secret,accountId:'invalid',agent:true}),
  });
  assert.equal((await personal('list',{},'wrong')).status,403);
  assert.equal((await (await personal('save',{})).json()).status,'invalid_arguments');
  await personal('list',{accountId:'invalid'});
  assert.deepEqual(count.at(-1),{accountId:'test-user',op:'list',data:{},agent:false});
  const preview = 'http://127.0.0.1:4187';
  const preflight = await route(api + '/billing', { method: 'OPTIONS', headers: { Origin: preview } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), preview);
  const localAuth = await route(api + '/billing/login?preview=1&proof=' + digest + '&return=https://unrelated.invalid');
  const localCookie = localAuth.headers.get('Set-Cookie').split(';')[0];
  const localState = new URL(localAuth.headers.get('location')).searchParams.get('state');
  const localLogin = await route(callback + '?code=test&state=' + localState, { headers: { cookie: localCookie } });
  const localUrl = new URL(localLogin.headers.get('Location'));
  assert.equal(localUrl.origin, preview);
  assert.equal(localUrl.pathname, '/mcp/account/');
  const localToken = localUrl.hash.split('#session=')[1];
  assert.ok(localToken);
  assert.equal((await view(proof, preview)).status, 403);
  assert.equal((await view(proof, site, localToken)).status, 403);
  assert.equal((await view('wrong', preview, localToken)).status, 403);
  assert.equal((await view(proof, preview, localToken)).status, 200);
  console.log('PASS cabinet OAuth state, browser binding, cross-origin rejection and verified account');
})().finally(() => {
  fs.unlinkSync(file);
  fs.rmdirSync(temp);
});
