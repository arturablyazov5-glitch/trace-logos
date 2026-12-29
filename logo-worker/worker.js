import { publicUrl, readBytes } from './network.js';
import { backupScan, scanWithBackup } from './fallback.js';
import { findLogos } from './finder.js';
import { assetLoader, bounded } from './asset-recovery.js';
import { resultCache } from './result-cache.js';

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

export async function handle(request, fetchPublic, headers = {}, render, cancel = request.signal, backup, cache) {
  const reply = (data, status = 200) => Response.json(data, {status, headers});
  let url, refresh;
  try {
    if (!request.headers.get('content-type')?.startsWith('application/json')) throw Error();
    const data = JSON.parse(new TextDecoder().decode(await readBytes(request.body, 4096)));
    url = publicUrl(data.url);
    if (!url) throw Error();
    url.search = '';
    refresh = data.refresh === true;
  } catch { return reply({error:'invalid'}, 400); }
  try {
    // Let optional stages finish with already found artwork before the hard
    // deadline, even when a transport does not honor its abort signal.
    const deadline = AbortSignal.any([cancel, AbortSignal.timeout(21000)]);
    const signal = AbortSignal.any([deadline, AbortSignal.timeout(20000)]);
    const saved = await resultCache(cache?.storage, request.url, url).catch(()=>undefined);
    if (saved && !refresh) {
      const hit = await bounded(saved.read(),AbortSignal.any([signal,AbortSignal.timeout(500)])).catch(()=>undefined);
      if (hit) return Response.json(hit,{headers:{...headers,'X-Finder-Route':'cache'}});
    }
    let recovered = false;
    const loader = assetLoader(backup?.image,1600,()=>{ recovered = true; });
    const primary = (budget, loaded) => findLogos(url, fetchPublic, budget, render, loaded, loader);
    const {result,route} = await bounded(backup ? scanWithBackup(url,signal,primary,backup)
      : primary(signal).then(result=>({result})),deadline);
    if (saved && !signal.aborted) {
      const write = saved.save(result).catch(()=>{});
      if (cache.ctx) cache.ctx.waitUntil(write);
      else await write;
    }
    if (!route) return reply(result);
    return Response.json(result,{headers:{...headers,'X-Finder-Route':recovered ? 'cloudflare+asset' : route}});
  } catch (e) {
    const error = ['size','blocked','timeout','login'].includes(e.message) ? e.message : 'unavailable';
    if (error === 'blocked') reportBlocked(e);
    return reply({error}, error === 'timeout' ? 504 : 502);
  }
}

export default {
  async fetch(request, env, render, ctx) {
    const origin = request.headers.get('Origin');
    if (!['https://trace-logos.ru','https://www.trace-logos.ru'].includes(origin)) return new Response(null, {status:403});
    const headers = {'Access-Control-Allow-Origin':origin, 'Access-Control-Allow-Methods':'POST',
      'Access-Control-Allow-Headers':'Content-Type', 'Cache-Control':'no-store', 'Vary':'Origin'};
    if (request.method === 'OPTIONS') return new Response(null, {headers, status:204});
    if (request.method !== 'POST') return new Response(null, {status:405, headers});
    const {success} = await env.SEARCH_LIMIT.limit({key:request.headers.get('CF-Connecting-IP')});
    if (!success) return Response.json({error:'limit'}, {status:429, headers});
    return handle(request, fetch, headers, render, request.signal, backupScan(env.LOGO_FINDER_KEY),
      {storage:globalThis.caches?.default,ctx});
  }
};
