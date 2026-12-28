import { publicUrl, readBytes } from './network.js';
import { backupScan, scanWithBackup } from './fallback.js';
import { findLogos } from './finder.js';

// Cloudflare's authenticated live logs only. Do not copy upstream headers,
// URLs, bodies or messages into this record or the public response.
function reportBlocked(error) {
  const reason = error.blockReason;
  if (!['http_denial','rate_limit','challenge_redirect','challenge_html'].includes(reason)) return;
  const event = {event:'finder_upstream_blocked', reason};
  const status = error.challengeStatus ?? error.status;
  if (Number.isInteger(status) && status >= 200 && status <= 599) event.upstream_status = status;
  const retry = error.retryAfterSeconds;
  if (reason==='rate_limit' && Number.isInteger(retry) && retry>=0 && retry<=86400) event.retry_after_seconds=retry;
  console.warn(JSON.stringify(event));
}

export async function handle(request, fetchPublic, headers = {}, render, cancel = request.signal, backup) {
  const reply = (data, status = 200) => Response.json(data, {status, headers});
  let url;
  try {
    if (!request.headers.get('content-type')?.startsWith('application/json')) throw Error();
    const data = JSON.parse(new TextDecoder().decode(await readBytes(request.body, 4096)));
    url = publicUrl(data.url);
    if (!url) throw Error();
    url.search = '';
  } catch { return reply({error:'invalid'}, 400); }
  try {
    const signal = AbortSignal.any([cancel, AbortSignal.timeout(21000)]);
    const primary = (budget, loaded) => findLogos(url, fetchPublic, budget, render, loaded);
    if (!backup) return reply(await primary(signal));
    const {result,route} = await scanWithBackup(url,signal,primary,backup);
    return Response.json(result,{headers:{...headers,'X-Finder-Route':route}});
  } catch (e) {
    const error = ['size','blocked','timeout','login'].includes(e.message) ? e.message : 'unavailable';
    if (error === 'blocked') reportBlocked(e);
    return reply({error}, error === 'timeout' ? 504 : 502);
  }
}

export default {
  async fetch(request, env, render) {
    const origin = request.headers.get('Origin');
    if (!['https://trace-logos.ru','https://www.trace-logos.ru'].includes(origin)) return new Response(null, {status:403});
    const headers = {'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Methods':'POST',
      'Access-Control-Allow-Headers':'Content-Type', 'Cache-Control':'no-store', 'Vary':'Origin'};
    if (request.method === 'OPTIONS') return new Response(null, {headers, status:204});
    if (request.method !== 'POST') return new Response(null, {status:405, headers});
    const {success} = await env.SEARCH_LIMIT.limit({key:request.headers.get('CF-Connecting-IP')});
    if (!success) return Response.json({error:'limit'}, {status:429, headers});
    return handle(request, fetch, headers, render, request.signal, backupScan(env.LOGO_FINDER_KEY));
  }
};
