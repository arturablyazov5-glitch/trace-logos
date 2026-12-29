import { loadImage, publicUrl, readBytes } from './network.js';
import { decodeImage } from './artwork.js';
import { rangeHint, readRanges } from './image-ranges.js';

// The HTML scan and the image races have separate lifetimes. A document
// that arrived instantly can still point to a slow CDN.
export function bounded(task, signal) {
  if (signal.aborted) return Promise.reject(Error('timeout'));
  return new Promise((resolve,reject) => {
    const stop = () => reject(Error('timeout'));
    signal.addEventListener('abort',stop,{once:true});
    task.then(resolve,reject).finally(()=>signal.removeEventListener('abort',stop));
  });
}

function recoverable(error) {
  if (error.status != null) return [500,502,503,504].includes(error.status);
  return !['blocked','size','login','invalid'].includes(error.message);
}

function publicAsset(url) {
  // A cache-busting version is fine. Never relay signed URLs or arbitrary queries.
  return publicUrl(url.href) && (!url.search || /^\?(?:v|ver|version|rev|t)=[\w.-]{1,24}$/i.test(url.search));
}

export function completeImage(bytes) {
  const head = new TextDecoder().decode(bytes.subarray(0,1500));
  if (/<svg[\s>]/i.test(head) && !/<\/svg\s*>/i.test(new TextDecoder().decode(bytes))) throw Error('timeout');
  return bytes;
}

// Never send the caller's headers. Only the authenticated service can request
// a single image, which passes through the same validator as a primary result.
export async function serveImage(request, fetchPublic, signal) {
  const reply = (data,status) => Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
  try {
    const {asset:input} = JSON.parse(new TextDecoder().decode(await readBytes(request.body,4096)));
    const url = publicUrl(input.url);
    if (!url || !publicAsset(url)) return reply({error:'invalid'},400);
    const fragment = typeof input.fragment === 'string' ? input.fragment.slice(0,256) : undefined;
    const viewport = {};
    for (const key of ['width','height']) {
      const n = Number(input.viewport?.[key]);
      if (n > 0 && n <= 16384) viewport[key] = n;
    }
    const max = input.large === true ? 1700000 : 550000;
    const vector = input.vector === true;
    const result = vector && input.resume === true
      ? await assetLoader(undefined,600)(url,fetchPublic,signal,max,{score:90,fragment,viewport},true)
      : await loadImage(url,fetchPublic,signal,max);
    const image = result.image ?? decodeImage(completeImage(result.bytes),fragment,viewport,vector ? 1350000 : 300000);
    return image ? reply({image},200) : reply({error:'empty'},422);
  } catch {
    return reply({error:'unavailable'},502);
  }
}

// One budget per search, shared by the homepage, secondary pages and render.
export function assetLoader(backup, delay = 1600, recovered = ()=>{}) {
  let remaining = 3;
  let canResume = true;
  return async (url, request, signal, max, file, vector) => {
    signal.throwIfAborted();
    const controller = new AbortController();
    const budget = AbortSignal.any([signal,controller.signal]);
    let version, status = 0, parts = 0, rangeStatus = 0, headersReady;
    // A remote image request owns its range budget. Never start parallel
    // reassembly on two networks. A late HTTP 200 must still be usable.
    const hint = !backup && vector && new Promise(resolve=>{ headersReady = resolve; });
    const observe = async (target, options) => {
      const response = await request(target, options);
      status = response.status;
      if (hint && target.href === url.href) {
        version = rangeHint(response);
        headersReady(version);
      }
      return response;
    };
    const ranged = async (target, options) => {
      const response = await request(target, options);
      parts++;
      rangeStatus = response.status;
      return response;
    };
    const primary = loadImage(url,observe,budget,max).then(result=>{
      completeImage(result.bytes);
      return result;
    });
    let timer, pending;
    const eligible = (backup || hint) && publicAsset(url) && (file.score >= 60 || file.source === 'icon');
    const recover = () => {
      if (pending) return pending;
      if (!eligible || budget.aborted || !remaining) return;
      remaining--;
      const attempts = [];
      if (backup) {
        const resume = !!vector && canResume;
        if (resume) canResume = false;
        attempts.push(Promise.resolve().then(()=>backup({
          url:url.href, large:max === 1700000, vector, resume,
          fragment:file.fragment, viewport:file.viewport
        },budget)));
      } else if (hint && canResume) {
        attempts.push(hint.then(async available=>{
          if (!available || !canResume || budget.aborted) return;
          canResume = false;
          const bytes = await readRanges(url,ranged,budget,available);
          return decodeImage(completeImage(bytes),file.fragment,file.viewport,1350000);
        }));
      }
      pending = Promise.any(attempts.map(async task=>{
        const image = await task;
        if (!image?.data) throw Error('empty');
        return image;
      })).catch(()=>undefined);
      return pending;
    };
    const normal = primary.catch(async error=>{
      headersReady?.();
      if (!recoverable(error)) throw error;
      const image = await recover();
      if (!image) throw error;
      return {image};
    });
    const slow = new Promise(resolve=>{
      if (!eligible || !remaining) return;
      timer = setTimeout(async()=>{
        const image = await recover();
        if (image) resolve({image});
      },delay);
    });
    try {
      const result = await bounded(Promise.race([normal,slow]),signal);
      if (result.image) recovered();
      return result;
    } catch (error) {
      // Private diagnostics: no URLs, upstream messages, validators or bodies.
      if (pending && vector) console.warn(JSON.stringify({
        event:'finder_asset_failed', status, remote:!!backup, resumable:!!version, parts, rangeStatus, expired:signal.aborted
      }));
      throw error;
    } finally {
      clearTimeout(timer);
      controller.abort();
      headersReady?.();
    }
  };
}
