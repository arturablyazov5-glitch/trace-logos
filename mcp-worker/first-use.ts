import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';

const seen = new Map<string, { searchDay?: string }>();
const maxEntries = 2048;

export function recordFirstUse(ctx: ExecutionContext, db: SupabaseMcp, account: string, search: boolean) {
  const searchDay = search ? new Date().toISOString().slice(0, 10) : undefined;
  const previous = seen.get(account);
  if (previous && (!search || previous.searchDay === searchDay)) return;
  if (!previous && seen.size >= maxEntries) {
    const oldest = seen.keys().next().value;
    if (oldest) seen.delete(oldest);
  }
  const pending = { searchDay };
  seen.set(account, pending);
  ctx.waitUntil(callSupabaseMcp(db, 'first-use', { accountId: account, search }).catch(() => {
    if (seen.get(account) === pending) seen.delete(account);
    console.warn('MCP first-use measurement unavailable');
  }));
}
