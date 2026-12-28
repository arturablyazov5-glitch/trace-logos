import { base64url } from 'jose';
import { SITE, assetUrl } from './catalog';
import { inspectPng, inspectSvg, loadGraphic } from './graphics';

export const chatgptDownloadPath = '/chatgpt/download';
const lifetimeSeconds = 3600;

function key(secret: string) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

function grant(path: string, expires: number) {
  return new TextEncoder().encode(JSON.stringify(['trace-logos-chatgpt-download-v1', path, expires]));
}

export async function chatgptDownloadLinks(origin: string, secret: string, files: { svg?: string; png?: string }) {
  const signingKey = await key(secret);
  const expires = Math.floor(Date.now() / 1000) + lifetimeSeconds;
  const entries = await Promise.all((['svg', 'png'] as const).map(async format => {
    if (!files[format]) return null;
    const path = new URL(files[format]).pathname;
    const proof = await crypto.subtle.sign('HMAC', signingKey, grant(path, expires));
    const url = new URL(chatgptDownloadPath, origin);
    url.search = new URLSearchParams({ path, expires: String(expires), proof: base64url.encode(new Uint8Array(proof)) }).toString();
    return [format, url.href] as const;
  }));
  return Object.fromEntries(entries.filter(entry => entry !== null));
}

export async function serveChatgptDownload(request: Request, secret: string) {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  const params = new URL(request.url).searchParams;
  const path = params.get('path') ?? '';
  const expires = Number(params.get('expires'));
  const proof = params.get('proof') ?? '';
  const now = Math.floor(Date.now() / 1000);
  const format = /\.svg$/i.test(path) ? 'svg' : 'png';
  const file = path.startsWith('/assets/') && assetUrl(SITE + path, format);
  if (!file || new URL(file).pathname !== path || !Number.isSafeInteger(expires) ||
      expires < now || expires > now + lifetimeSeconds || !/^[\w-]{43}$/.test(proof) ||
      !await crypto.subtle.verify('HMAC', await key(secret), new Uint8Array(base64url.decode(proof)), grant(path, expires))) {
    return new Response('Download link invalid or expired', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  try {
    const bytes = await loadGraphic(file);
    if (format === 'svg') inspectSvg(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    else inspectPng(bytes);
    const filename = path.split('/').pop()!.replace(/[^a-z\d._-]/gi, '_');
    return new Response(bytes, { headers: {
      'Content-Type': format === 'svg' ? 'image/svg+xml' : 'image/png',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Cache-Control': 'private, no-store',
      'Referrer-Policy': 'no-referrer',
    } });
  } catch {
    return new Response('The catalog file is temporarily unavailable', { status: 502 });
  }
}
