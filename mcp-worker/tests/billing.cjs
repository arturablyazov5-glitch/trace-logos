const fs = require('node:fs'), assert = require('node:assert/strict');
const { PGlite } = require(process.env.TRACE_REVIEW_PGLITE || '@electric-sql/pglite');
process.chdir(require('node:path').resolve(__dirname, '../..'));
(async () => {
  const db = new PGlite();
  await db.exec(
    "create role anon;create role authenticated;create role service_role;create schema cron;create function cron.schedule(text,text,text) returns bigint language sql as 'select 1::bigint';",
  );
  for (
    const file of fs.readdirSync('supabase/migrations').filter((x) => /^202612(112|1200|1300|1301|150[012])/.test(x))
      .sort()
  ) await db.exec(fs.readFileSync('supabase/migrations/' + file, 'utf8'));
  let account = 'a';
  const val = async (sql, params) => (await db.query('select (' + 'select ' + sql + ') as v', params)).rows[0].v;
  const usage = (materials = []) => val('trace_mcp_use($1,$2)', [account, materials]);
  const bill = (op, data = {}) => val('trace_mcp_bill($1,$2,$3)', [account, op, JSON.stringify(data)]);
  const open = (plan = 'plus', consent = false) =>
    bill('open', { currency: 'RUB', plan, consent, email: 'test@example.com' });
  async function settle(o) {
    await db.query('update trace_mcp_orders set charge=$1 where id=$2', [o.id, o.id]);
    const data = { id: o.id, charge: o.id, amount: o.amount, currency: 'RUB', method: 'mock' };
    assert.equal(await bill('settle', { ...data, amount: 1 }), null);
    assert.equal((await bill('settle', data)).ok, true);
    assert.equal((await bill('settle', data)).duplicate, true);
  }
  await usage();
  const plus = await open('plus', true);
  assert.equal(plus.amount, 9900);
  assert.equal(await open(), null);
  await settle(plus);
  assert.equal((await bill('view')).auto, true);
  await bill('stop', { id: plus.id });
  assert.equal((await bill('view')).auto, false);
  assert.equal(await val('count(method_id)::int from trace_mcp_orders'), 0);
  assert.equal((await usage(['logo', 'logo'])).usage.used, 1);
  assert.equal((await usage(['logo'])).usage.used, 1);
  assert.equal((await bill('view')).credit, 9890);
  const pro = await open('pro');
  assert.equal(pro.amount, 29900);
  await settle(pro);
  assert.equal((await usage()).usage.remaining, 5000);
  assert.equal(await val('refund_amount from trace_mcp_orders where id=$1', [plus.id]), 9890);
  await bill('returned', { id: plus.id, refund: 'first' });
  assert.equal((await usage()).usage.planId, 'pro');
  assert.equal((await bill('view')).auto, false);
  await usage(['second']);
  assert.equal(await bill('refund', { id: pro.id, credit: 29900 }), null);
  assert.equal((await bill('refund', { id: pro.id, credit: 29894 })).state, 'refunding');
  await assert.rejects(usage(['blocked']), /Return pending/);
  await bill('returned', { id: pro.id, refund: 'second' });
  assert.equal((await usage()).usage.planId, 'free');
  account = 'b';
  await usage();
  const sub = await open('plus', true);
  await settle(sub);
  assert.equal(await bill('renew', { id: sub.id }), null);
  await db.exec(
    "update trace_mcp_accounts set paid_from=now()-interval '31 days',paid_until=now()-interval '1 minute' where account_id='b'; update trace_mcp_orders set starts_at=now()-interval '31 days',anchor_at=now()-interval '31 days',ends_at=now()-interval '1 minute' where account_id='b';",
  );
  const renewal = await bill('renew', { id: sub.id });
  assert.equal(renewal.method_id, 'mock');
  assert.equal(await bill('renew', { id: sub.id }), null);
  await bill('stop', { id: sub.id });
  await settle(renewal);
  assert.equal((await bill('view')).auto, false);
  assert.equal(await val('count(method_id)::int from trace_mcp_orders'), 0);
  assert.ok(await bill('remind', { id: renewal.id }));
  assert.equal(await bill('remind', { id: renewal.id }), null);
  for (const consent of [false, true]) {
    account = 'upgrade-' + consent;
    await usage();
    const old = await open('plus', true);
    await settle(old);
    const canceled = await open('pro', consent);
    assert.equal((await bill('view')).auto, true);
    await db.query("update trace_mcp_orders set state='canceled' where id=$1", [canceled.id]);
    assert.equal((await bill('view')).auto, true);
    assert.equal((await bill('view')).plan, 'plus');
    if (consent) await db.query('update trace_mcp_accounts set paid_limit=1 where account_id=$1', [account]);
    await usage(['logo']);
    const upgrade = await open('pro', consent);
    await settle(upgrade);
    const view = await bill('view');
    assert.equal(view.plan, 'pro');
    assert.equal(view.auto, consent);
    const row = (await db.query('select * from trace_mcp_orders where id=$1', [old.id])).rows[0];
    assert.equal(row.auto_renew, false);
    assert.equal(row.method_id, null);
    assert.equal(row.refund_amount, consent ? null : 9890);
    assert.equal(row.state, consent ? 'paid' : 'refunding');
  }
  console.log('PASS payment limits, idempotency, upgrade, refund lock, renewal, unlink and reminder');
  await db.close();
})().catch((e) => {
  console.error(e.message, e.where, e.stack?.slice(0, 420));
  process.exit(1);
});
