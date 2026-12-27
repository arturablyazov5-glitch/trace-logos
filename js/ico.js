// ICO directory followed by PNG-compressed images, largest first.
export const ICO_SIZES = [256, 48, 32, 16];
export async function packIco(pngBlobs) {
  if (pngBlobs.length !== ICO_SIZES.length) throw new Error('Missing ICO frames');
  const pngBuffers = await Promise.all(pngBlobs.map(b => b.arrayBuffer()));

  const headerSize = 6;
  const dirEntrySize = 16;
  const dataStart = headerSize + dirEntrySize * ICO_SIZES.length;

  const offsets = [];
  let pos = dataStart;
  for (const buf of pngBuffers) { offsets.push(pos); pos += buf.byteLength; }

  const icoBuffer = new ArrayBuffer(pos);
  const dv = new DataView(icoBuffer);
  dv.setUint16(0, 0, true);
  dv.setUint16(2, 1, true);
  dv.setUint16(4, ICO_SIZES.length, true);

  for (let i = 0; i < ICO_SIZES.length; i++) {
    const base = headerSize + i * dirEntrySize;
    const sz = ICO_SIZES[i];
    dv.setUint8(base + 0, sz === 256 ? 0 : sz);
    dv.setUint8(base + 1, sz === 256 ? 0 : sz);
    dv.setUint8(base + 2, 0);
    dv.setUint8(base + 3, 0);
    dv.setUint16(base + 4, 1, true);
    dv.setUint16(base + 6, 32, true);
    dv.setUint32(base + 8, pngBuffers[i].byteLength, true);
    dv.setUint32(base + 12, offsets[i], true);
  }

  let dataPos = dataStart;
  const u8 = new Uint8Array(icoBuffer);
  for (const buf of pngBuffers) { u8.set(new Uint8Array(buf), dataPos); dataPos += buf.byteLength; }

  return new Blob([icoBuffer], { type: 'image/x-icon' });
}
