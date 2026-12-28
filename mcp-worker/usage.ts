import plans from '../mcp/plans.json';

export const freeLimit = plans.free.limit;
export const freePlan = {
  id: 'free', name: 'Free',
};
const dayMs = 24 * 60 * 60 * 1000;

interface Material {
  id: string;
  variant: string;
}

export interface Usage {
  billingChannels?: {web?:string};
  limit: number;
  used: number;
  remaining: number;
  resetsAt: string;
  periodStartedAt?: string;
  freeMonthly?: boolean;
  channelBonus?: { status: 'claimed' } | { status: 'available'; materials: number; url: string };
  planId?: 'free' | 'plus' | 'pro';
}

export type UsageStore = D1Database | SupabaseMcp;

function monthlyBounds(now: number) {
  const date = new Date(now);
  return {
    start: Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1),
    resetsAt: new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1)).toISOString(),
  };
}

function balance(used: number, resetsAt: string): Usage {
  return { limit: freeLimit, used, remaining: Math.max(0, freeLimit - used), resetsAt };
}

const monthlyUse = 'SELECT COUNT(*) AS used FROM mcp_deliveries WHERE account_id = ?1 AND charged_at >= ?2';

export async function readUsage(db: UsageStore, accountId: string): Promise<Usage> {
  if ('bridgeSecret' in db) {
    return (await callSupabaseMcp<{ usage: Usage }>(db, 'quota', { accountId, materials: [] })).usage;
  }
  const { start, resetsAt } = monthlyBounds(Date.now());
  const count = await db.prepare(monthlyUse).bind(accountId, start).first<number>('used');
  if (count === null) throw new Error('Monthly balance unavailable');
  return balance(count, resetsAt);
}

// D1 batches are transactions. Admission, insertion and the returned balance use
// the same snapshot, including when several clients share the account.
export async function deliver(db: UsageStore, accountId: string, materials: Material[]) {
  const ids = [...new Set(materials.map(({ id, variant }) => `${id}:${variant}`))];
  if ('bridgeSecret' in db) {
    return callSupabaseMcp<{ allowed: boolean; usage: Usage }>(db, 'quota', { accountId, materials: ids });
  }
  const now = Date.now();
  const { start, resetsAt } = monthlyBounds(now);
  const keys = JSON.stringify(ids);
  const pending = `SELECT value FROM json_each(?3)
    WHERE NOT EXISTS (
      SELECT 1 FROM mcp_deliveries
      WHERE account_id = ?1 AND material = value AND charged_at > ?4
    )`;
  const [, result] = await db.batch<{ used: number; pending: number }>([
    db.prepare(`WITH pending AS (${pending})
      INSERT INTO mcp_deliveries (account_id, material, charged_at)
      SELECT ?1, value, ?5 FROM pending
      WHERE (SELECT used FROM (${monthlyUse})) + (SELECT COUNT(*) FROM pending) <= ?6`)
      .bind(accountId, start, keys, now - dayMs, now, freeLimit),
    db.prepare(`SELECT used, (SELECT COUNT(*) FROM (${pending})) AS pending FROM (${monthlyUse})`)
      .bind(accountId, start, keys, now - dayMs),
  ]);
  const row = result.results[0];
  if (!row) throw new Error('Updated balance unavailable');
  return { allowed: row.pending === 0, usage: balance(row.used, resetsAt) };
}
import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';

