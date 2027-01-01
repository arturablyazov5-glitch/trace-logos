import { ensureJSZip } from './vendor-loader.js';

async function readFile(url, signal) {
  const res = await fetch(url, { signal, mode: 'same-origin' });
  if (!res.ok) throw new Error('Emoji asset HTTP ' + res.status);
  const data = await res.blob();
  const expected = new URL(url, location.href).pathname.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
  if (!data.size || data.type.split(';')[0] !== expected) throw new Error('Invalid emoji asset');
  return data;
}

export function copyArtwork(url, svg, figma) {
  // Start the clipboard operation within the click event, even on a cold cache.
  if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error('Clipboard unavailable');
  const data = readFile(url).then(async blob => {
    if (!svg) return blob;
    const doc = new DOMParser().parseFromString(await blob.text(), 'image/svg+xml');
    const root = doc.documentElement;
    if (root.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('Invalid vector');
    if (!root.id) root.setAttribute('id', figma);
    return new Blob([new XMLSerializer().serializeToString(root)], { type: 'text/plain' });
  });
  const mime = svg ? 'text/plain' : 'image/png';
  return navigator.clipboard.write([new ClipboardItem({ [mime]: data })]);
}

export async function saveEmojiZip(files, name, onProgress, licenses = files.map(file => file.license)) {
  if (!files.length || new Set(files.map(f => f.name)).size !== files.length) throw new Error('Empty or ambiguous ZIP');
  const Zip = await ensureJSZip();
  const zip = new Zip();
  for (const [url, filename, check] of [
    ['/assets/emoji/noto-license.txt', 'LICENSE-Noto.txt', 'Apache License'],
    ['/assets/emoji/fluent-license.txt', 'LICENSE-Fluent.txt', 'Copyright (c) Microsoft Corporation.'],
    ['/assets/emoji/flags-license.txt', 'LICENSE-Flags.txt', '== Copying =='],
  ]) {
    if (!licenses.includes(url)) continue;
    const license = await fetch(url, { mode: 'same-origin' });
    const note = license.ok && await license.text();
    if (!note || !note.includes(check)) throw new Error('Missing license: ' + filename);
    zip.file(filename, note);
  }
  let next = 0, ready = 0;
  const controller = new AbortController();
  async function worker() {
    while (next < files.length) {
      const file = files[next++];
      zip.file(file.name, await readFile(file.url, controller.signal));
      onProgress?.(++ready, files.length);
    }
  }
  try {
    await Promise.all(Array.from({ length: Math.min(4, files.length) }, worker));
  } finally {
    controller.abort();
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
