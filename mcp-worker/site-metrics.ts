import { SITE } from './catalog';
import { readBounded } from './graphics';

export const siteMetricsPath = '/metrics/site';
const eventNames = new Set(['mcp_page_open', 'mcp_setup_copy']);
const clients = new Set(['codex', 'claude', 'cursor', 'gemini', 'chatgpt', 'other']);

export async function collectSiteMetric(request: Request) {
  if (request.headers.get('Origin') !== SITE) return new Response(null, { status: 403 });
  const headers = { 'Access-Control-Allow-Origin': SITE, 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { ...headers, Allow: 'POST' } });
  try {
    const input = JSON.parse(new TextDecoder().decode(await readBounded(request.body, 256)));
    if (!input || !eventNames.has(input.event) ||
        (input.language !== 'ru' && input.language !== 'en') ||
        (input.event === 'mcp_setup_copy' && !clients.has(input.client))) {
      return new Response(null, { status: 400, headers });
    }
    console.log(JSON.stringify({ event: input.event, language: input.language,
      ...(input.event === 'mcp_setup_copy' && { client: input.client }) }));
    return new Response(null, { status: 204, headers });
  } catch {
    return new Response(null, { status: 400, headers });
  }
}
