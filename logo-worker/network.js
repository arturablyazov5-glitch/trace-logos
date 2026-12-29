export function publicUrl(raw, base) {
  if (typeof raw !== 'string' || !raw.trim() || raw.length > 2048) return null;
  let url;
  try { url = new URL(raw, base); } catch { return null; }
  const host = url.hostname.replace(/\.$/, '');
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port ||
      !/^(?:[a-z\d][a-z\d-]*\.)+[a-z][a-z\d-]+$/i.test(host) ||
      /(?:^|\.)(?:localhost|local|internal|lan|home|invalid|test|onion|arpa|workers\.dev)$/.test(host)) return null;
  url.hash = '';
  return url;
}

export async function readBytes(stream, max, prefix = false) {
  if (!stream) throw Error('empty');
  const reader = stream.getReader();
  const chunks = [];
  let length = 0, truncated = false;
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    if (length + value.length > max) {
      void reader.cancel().catch(() => {});
      if (!prefix) throw Error('size');
      chunks.push(value.subarray(0,max-length));
      length=max;
      truncated=true;
      break;
    }
    length += value.length;
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return prefix ? {bytes,truncated} : bytes;
}

function retryAfterSeconds(value) {
  const max = 86400;
  if (!value || value.length > 64) return;
  if (/^[0-9]+$/.test(value)) return Math.min(Number(value), max);
  // Accept only a canonical HTTP date, not the permissive Date.parse grammar.
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || date.toUTCString() !== value) return;
  return Math.min(Math.max(0, Math.ceil((date.getTime() - Date.now()) / 1000)), max);
}

// Never forward request headers, cookies, or credentials to a submitted address.
export async function load(url, request, signal, max, accept, pagePrefix = false) {
  for (let hop = 0; hop <= 4 && url; hop++) {
    const response = await request(url, {
      signal, redirect: 'manual', credentials: 'omit',
      headers: {Accept: accept, 'User-Agent': 'Mozilla/5.0 (compatible; TraceLogos/1.0; +https://trace-logos.ru/tools/)'}
    });
    if (response.ok) {
      if (pagePrefix && /(?:text\/html|application\/xhtml\+xml)/i.test(response.headers.get('content-type') || '')) {
        return {url,status:response.status,...await readBytes(response.body,max,true)};
      }
      const bytes = await readBytes(response.body,max);
      // Some transports close cleanly with only part of the advertised body.
      // Content-Length describes compressed bytes when an encoding is present.
      const length = response.headers.get('content-length');
      if (length && !response.headers.get('content-encoding') && bytes.length < Number(length)) throw Error('timeout');
      return {url,status:response.status,bytes};
    }
    void response.body?.cancel().catch(() => {});
    if ([401,403,429,451].includes(response.status)) {
      const status = response.status;
      const failure = Object.assign(Error('blocked'),{status, firstHop:hop===0, blockReason:status===429 ? 'rate_limit' : 'http_denial'});
      if (status===429) failure.retryAfterSeconds=retryAfterSeconds(response.headers.get('retry-after'));
      throw failure;
    }
    if ([408,504].includes(response.status)) throw Error('timeout');
    if (![301,302,303,307,308].includes(response.status)) {
      throw Object.assign(Error('unavailable'),{status:response.status});
    }
    url = publicUrl(response.headers.get('location'), url);
    if (url && /\/(?:showcaptcha|captcha|challenge-platform|browser-verification|verify-human)(?:\/|$)/i.test(url.pathname)) {
      throw Object.assign(Error('blocked'),{blockReason:'challenge_redirect',challengeStatus:response.status});
    }
  }
  throw Object.assign(Error('unavailable'),{status:0});
}

// Tilda's own tilda-fallback-advanced script serves the same static files
// from static3 when its main CDN stalls. Reserve time in the existing budget.
export async function loadImage(url, request, signal, max) {
  const accept = 'image/svg+xml,image/*';
  if (!/^static\.tildacdn\.(com|ru|info|net)$/.test(url.hostname) ||
      url.protocol !== 'https:' || url.search || !/^\/til[a-z0-9-]+\//i.test(url.pathname)) {
    return load(url,request,signal,max,accept);
  }
  const first = AbortSignal.any([signal, AbortSignal.timeout(1600)]);
  try {
    return await load(url,request,first,max,accept);
  } catch (error) {
    if (signal.aborted || ['size','blocked'].includes(error.message)) throw error;
    const mirror = new URL(url);
    mirror.hostname = 'static3.tildacdn.com';
    const result = await load(mirror,request,signal,max,accept);
    return {...result, mirror:mirror.href};
  }
}
