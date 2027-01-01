// Shared by the header and hero search on the same page, including in bundled builds.
const requests = new Map();
export function loadSearchFeed(kind, lang = 'ru') {
  const key = kind === 'emoji' && lang !== 'ru' ? lang + '/' + kind : kind;
  if (!requests.has(key)) {
    const request = fetch('/' + key + '/search-index.json').then(response => {
      if (!response.ok) throw new Error('Search index unavailable: ' + kind);
      return response.json();
    }).catch(error => {
      requests.delete(key);
      if (key !== kind) return loadSearchFeed(kind);
      throw error;
    });
    requests.set(key, request);
  }
  return requests.get(key);
}
