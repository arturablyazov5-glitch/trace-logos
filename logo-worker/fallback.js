const endpoint = 'https://wezryybxxwicysnbmhkz.supabase.co/functions/v1/logo-finder';

// The two authenticated operations return only scanned, validated artwork.
export function backupScan(key, send = fetch) {
  if (!key) return;
  async function post(data,signal) {
    const response = await send(endpoint, {
      method:'POST', redirect:'manual', credentials:'omit', signal,
      headers:{'content-type':'application/json','x-finder-key':key,'x-region':'eu-central-1',
        ...(data.asset && {'x-finder-resource':'image'})},
      body:JSON.stringify(data)
    });
    if (!response.ok) {
      console.warn('Backup scan failed', response.status, response.headers.get('x-sb-edge-region'));
      await response.body?.cancel();
      return;
    }
    return response.json();
  }
  const scan = async (url,signal) => {
    const result = await post({url:url.href},signal);
    if (result?.domain && Array.isArray(result.items) && result.items.length) return result;
  };
  scan.image = async (asset,signal) => {
    const result = await post({asset},signal);
    return result?.image;
  };
  return scan;
}

// A slow network path can stall even after HTTP 200. Only race while waiting
// for the initial document, never during normal scanning or browser rendering.
export async function scanWithBackup(url, signal, primary, backup, delay = 2500) {
  const main = new AbortController(), spare = new AbortController();
  const primarySignal = AbortSignal.any([signal,main.signal]);
  const backupSignal = AbortSignal.any([signal,spare.signal]);
  let timer, pending;
  const stop = () => {
    clearTimeout(timer);
    spare.abort();
  };
  const secondary = () => pending ??= Promise.resolve()
    .then(() => backup(url,backupSignal)).catch((e) => {
      if (!backupSignal.aborted) console.warn('Backup scan unavailable',e.name,String(e.message).slice(0,120).replace(/[a-f0-9]{32,}/gi,'[redacted]'));
    });
  const slow = new Promise(resolve => {
    timer = setTimeout(async () => {
      if (backupSignal.aborted) return;
      const result = await secondary();
      if (!result || backupSignal.aborted) return;
      // Do not replace a potentially complete result with just a favicon.
      const kinds = new Set(result.items.map(item => item.kind));
      if ((kinds.has('mark') && kinds.has('full')) || /\.svg$/i.test(url.pathname)) {
        resolve({result,route:'supabase'});
      }
    },delay);
  });
  const normal = (async () => {
    try {
      return {result:await primary(primarySignal,stop),route:'cloudflare'};
    } catch (error) {
      if (error.message === 'timeout' && !backupSignal.aborted) {
        const result = await secondary();
        if (result && !backupSignal.aborted) return {result,route:'supabase'};
      }
      throw error;
    }
  })();
  try { return await Promise.race([normal,slow]); }
  finally { stop(); main.abort(); }
}
