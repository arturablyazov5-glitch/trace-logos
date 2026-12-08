const nameFiles = {
  es: '/emoji/names-es.json',
  'pt-br': '/emoji/names-pt-br.json',
};
const requests = new Map();

export function loadEmojiNames(lang) {
  const file = nameFiles[lang];
  if (!file) return Promise.resolve({});
  if (!requests.has(lang)) {
    requests.set(lang, fetch(file)
      .then(response => response.ok ? response.json() : {})
      .catch(() => ({})));
  }
  return requests.get(lang);
}

export function emojiNameFromFeed(item, names) {
  const file = (item.pngUrl || item.svgUrl || '').split('/assets/emoji/').pop();
  return names[file.replace(/^(?:pngs|svgs)\//, '')] || '';
}
