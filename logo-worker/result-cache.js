// Public, anonymous Finder results only. Keep the client's response no-store.
// Do not cache signed assets or links to accounts, documents or invitations.
const sensitive = /(?:^|\/)(?:accounts?|admin|auth|billing|dashboard|direct|documents?|drive|files?|inbox|invite|login|mail|messages|oauth|orders?|password|private|profile|reset|settings|signin|sso|token|users?|verify)(?:\/|$)/i;
function cacheable(url) {
  return !url.username && !url.password && !url.search && !url.hash &&
    /^https?:$/.test(url.protocol) && !/^(?:accounts?|auth|dash|dashboard|drive|login|mail|passport)\./i.test(url.hostname) &&
    /^\/[a-z0-9._~/-]{0,255}$/i.test(url.pathname) &&
    !sensitive.test(url.pathname) && !/[\w-]{32}|\d{9}/.test(url.pathname);
}

function staticArtwork(raw) {
  const url = new URL(raw);
  // Versioned favicons (e.g. Next.js) and short numeric asset revisions are
  // public. All other query strings may be signed or user-specific.
  if (/^\?(?:(?:icon|favicon)\.[a-z0-9]{4,24}\.(?:svg|png|ico)|(?:v|ver|version)=\d[\d.]{0,15})$/i.test(url.search)) {
    url.search = '';
  }
  return cacheable(url);
}

export async function resultCache(storage, origin, url) {
  if (!storage || !cacheable(url)) return;
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(url.href));
  const hash = Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
  const key = new Request(new URL('/__logo_finder/v1/'+hash,origin));
  return {
    async read() {
      const hit = await storage.match(key);
      if (!hit?.ok) return;
      const result = await hit.json();
      if (result?.items?.length && !result.error) return result;
    },
    async save(result) {
      if (!result.items?.length || result.error || !result.domain) return;
      if (result.items.some(item=>item.url && !staticArtwork(item.url))) return;
      const kinds = new Set(result.items.map(item=>item.kind));
      const ttl = kinds.has('mark') && kinds.has('full') ? 21600 : 300;
      await storage.put(key,Response.json(result,{headers:{'Cache-Control':'public, max-age='+ttl}}));
    }
  };
}
