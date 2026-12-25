// The legacy per-logo counter also includes embeds. Count only known actions
// on the founder page so adding a new tracking event cannot inflate the total.
const files = new Set(['svg', 'png', 'ico', 'webp', 'pdf', 'eps', 'ai', 'icns', 'zip']);
const clipboard = new Set(['copy-svg', 'copy-png']);

function summarizeLogoExports(rows) {
  let downloads = 0;
  let copies = 0;
  for (const { figma, format, count } of rows) {
    if (!figma?.startsWith('Icon/')) continue;
    const n = Number(count);
    if (!Number.isSafeInteger(n) || n < 0) throw new Error('Invalid export count');
    if (files.has(format)) downloads += n;
    if (clipboard.has(format)) copies += n;
  }
  if (!downloads || !copies) throw new Error('Incomplete export statistics');
  return { downloads, copies };
}

module.exports = { summarizeLogoExports };
