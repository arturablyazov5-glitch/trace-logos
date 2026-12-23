// Shared by the header and hero search on the same page, including in bundled builds.
const requests = new Map();
export function loadSearchFeed(kind) {
  if (!requests.has(kind)) {
    const request = fetch('/' + kind + '/search-index.json').then(response => {
      if (!response.ok) throw new Error('Search index unavailable: ' + kind);
      return response.json();
    }).catch(error => {
      requests.delete(kind);
      throw error;
    });
    requests.set(kind, request);
  }
  return requests.get(kind);
}
