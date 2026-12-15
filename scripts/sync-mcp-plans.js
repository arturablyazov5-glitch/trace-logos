const { spawnSync } = require('node:child_process');
const plans = require('../mcp/plans.json');

const tiers = ['free', 'plus', 'pro'];
if (Object.keys(plans).length !== tiers.length || tiers.some(tier => {
  const { price, limit, previousPrice } = plans[tier] ?? {};
  return !Number.isSafeInteger(price) || price > 21474836 || (tier === 'free' ? price !== 0 : price <= 0)
    || !Number.isSafeInteger(limit) || limit <= 0 || limit > 2147483647
    || !Number.isSafeInteger(previousPrice) || (previousPrice !== 0 && previousPrice <= price);
})) {
  throw new Error('Invalid tariff catalog in mcp/plans.json');
}

const values = tiers.map(tier => {
  const { price, limit } = plans[tier];
  return `('${tier}', ${price * 100}, ${limit})`;
});
const sql = `insert into public.trace_mcp_plans (plan, price_minor, allowance)
values ${values.join(',\n       ')}
on conflict (plan) do update
set price_minor = excluded.price_minor, allowance = excluded.allowance;`;

const [target, ...extra] = process.argv.slice(2);
if (extra.length || (target && !['--linked', '--local'].includes(target))) {
  throw new Error('Usage: npm run sync:mcp-plans -- [--linked | --local]');
}
if (!target) {
  console.log(sql);
} else {
  const result = spawnSync('supabase', ['db', 'query', target, sql], { stdio: 'inherit' });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
