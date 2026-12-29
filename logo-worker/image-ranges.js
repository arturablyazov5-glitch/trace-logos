import { readBytes } from './network.js';

// Only a successful image response may offer an alternate transfer. Never
// replay redirects, credentials or arbitrary headers. A changed representation
// must be discarded in full, even if the new one has exactly the same length.
export function rangeHint(response) {
  const h = response.headers;
  if (response.status !== 200 || (h.has('accept-ranges') && h.get('accept-ranges').toLowerCase() !== 'bytes') ||
      !/^image\/svg\+xml\b/i.test(h.get('content-type') || '')) return;
  // An intermediary may strip Accept-Ranges on the compressed response.
  // Probe from byte zero (RFC 9110 §14.3). No original bytes are reused.
  return validator(h) ?? {};
}

function validator(h) {
  const tag = h.get('etag');
  if (/^"[\x21\x23-\x7e]{1,120}"$/.test(tag || '')) return {key:'etag',value:tag};
  const modified = h.get('last-modified');
  if (modified && new Date(modified).toUTCString() === modified && Number.isFinite(Date.parse(modified))) {
    return {key:'last-modified',value:modified};
  }
}

// Up to eight 14 KiB requests for one logo per lookup. Require an exact
// Content-Range and identity encoding; compressed byte offsets are unrelated.
export async function readRanges(url, request, signal, version) {
  const chunk = 14 * 1024;
  let bytes;
  async function part(start) {
    signal.throwIfAborted();
    const end = Math.min(start+chunk,bytes?.length ?? Infinity)-1;
    const r = await request(url,{
      signal,credentials:'omit',redirect:'manual',
      headers:{Accept:'image/svg+xml','Accept-Encoding':'identity',
        'User-Agent':'Mozilla/5.0 (compatible; TraceLogos/1.0; +https://trace-logos.ru/tools/)',
        Range:'bytes='+start+'-'+end,...(version.value && {'If-Range':version.value})}
    });
    const h = r.headers;
    const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(h.get('content-range') || '');
    const size = Number(range?.[3]);
    if (!start && !version.value) version = validator(h);
    if (r.status !== 206 || !version || h.get(version.key)!==version.value || !size || size>chunk*8 ||
        (bytes && bytes.length!==size) || Number(range[1])!==start || Number(range[2])!==Math.min(end,size-1) ||
        (h.has('content-encoding') && h.get('content-encoding')!=='identity')) {
      void r.body?.cancel().catch(()=>{});
      throw Error('unavailable');
    }
    const length = Math.min(size-start,chunk);
    const data = await readBytes(r.body,length);
    if (data.length !== length) throw Error('timeout');
    bytes ??= new Uint8Array(size);
    bytes.set(data,start);
  }
  await part(0);
  for (let start=chunk;start<bytes.length;start+=chunk*2) {
    const next = start+chunk;
    await Promise.all([part(start),next<bytes.length && part(next)]);
  }
  return bytes;
}
