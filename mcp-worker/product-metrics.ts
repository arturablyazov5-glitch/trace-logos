import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';
import type { McpMetric } from '../supabase/functions/_shared/trace-mcp-metrics';

export type RecordMetric = (metric: McpMetric) => void;

export async function writeMetric(bridge: SupabaseMcp, metric: McpMetric) {
  try {
    await callSupabaseMcp(bridge, 'metrics', metric);
  } catch {
    console.warn('Trace Logos metric write failed', { operation: metric.operation });
  }
}

export function metricRecorder(ctx: ExecutionContext, bridge: SupabaseMcp): RecordMetric {
  return metric => ctx.waitUntil(writeMetric(bridge, metric));
}

export function toolOutcome(status: unknown) {
  switch (status) {
    case 'ok': case 'accepted': case 'duplicate': return 'ok';
    case 'partial': return 'partial';
    case 'not_found': case 'variant_not_found': return 'no_results';
    case 'quota_exceeded': return 'quota';
    case 'asset_unavailable': case 'embed_unavailable': return 'unavailable';
    case 'invalid_arguments': case 'format_unavailable': case 'colors_unavailable': return 'invalid';
    case 'error': return 'failed';
    default: return 'other';
  }
}
