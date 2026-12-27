// Empty HTML blur layers exported by Figma taint the canvas in Chromium.
// Use only the vector layers for preview and raster export. Keep the original
// blob for downloads and clipboard, and never inject the document into the UI.
export async function catalogPreview(blob) {
  if (blob.type.split(';',1)[0] !== 'image/svg+xml') return blob;
  const source = await blob.text();
  if (!/<foreignObject\b/i.test(source)) return blob;
  const doc = new DOMParser().parseFromString(source,'image/svg+xml');
  const layers = [...doc.querySelectorAll('foreignObject')];
  if (!layers.length || layers.some(el=>el.textContent.trim() || el.querySelector('img,svg,canvas'))) return blob;
  for (const layer of layers) layer.remove();
  return new Blob([new XMLSerializer().serializeToString(doc)],{type:blob.type});
}
