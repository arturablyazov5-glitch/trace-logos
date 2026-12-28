import { SaxesParser } from 'saxes';

const MAX_ASSET_BYTES = 192 * 1024;
const SVG_NS = 'http://www.w3.org/2000/svg';
const COLOR_PROPERTIES = new Set(['fill', 'stroke', 'stop-color']);
const PAINT_PROPERTIES = new Set(('fill fill-opacity fill-rule stroke stroke-opacity stroke-width ' +
  'stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity ' +
  'stop-color stop-opacity color clip-path clip-rule mask filter display visibility').split(' '));
const SAFE_TAGS = new Set(('svg g defs symbol use title desc path rect circle ellipse line polyline polygon ' +
  'text tspan textPath linearGradient radialGradient stop pattern clipPath mask marker filter switch ' +
  'feBlend feColorMatrix feComponentTransfer feComposite feFlood feGaussianBlur feMerge feMergeNode ' +
  'feOffset feDropShadow feFuncA feFuncR feFuncG feFuncB feTurbulence feDisplacementMap feMorphology').split(' '));

export async function readBounded(stream: ReadableStream<Uint8Array> | null, max: number) {
  if (!stream) throw new Error('Empty body');
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.length;
      if (length > max) {
        await reader.cancel();
        throw new Error('Body exceeds byte limit');
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return bytes;
}

export function inspectSvg(svg: string) {
  const parser = new SaxesParser({ xmlns: true });
  let root = false;
  let viewBox: number[] | undefined;
  let width: number | undefined;
  let height: number | undefined;
  const colors = new Set<string>();
  const unsafe = () => { throw new Error('SVG failed inline safety validation'); };
  const pixels = (value = '') => /^\d+(?:\.\d+)?(?:px)?$/.test(value.trim()) ? Number.parseFloat(value) : undefined;
  function collectColor(property: string, value: string) {
    if (!COLOR_PROPERTIES.has(property) || colors.size >= 12) return;
    if (/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) {
      const hex = value.toLowerCase();
      colors.add(hex.length === 4 ? '#' + [...hex.slice(1)].map(c => c.repeat(2)).join('') : hex);
    }
  }

  parser.on('doctype', unsafe);
  parser.on('processinginstruction', unsafe);
  parser.on('opentag', tag => {
    if (tag.uri !== SVG_NS || !SAFE_TAGS.has(tag.local)) unsafe();
    if (!root) {
      if (tag.local !== 'svg') unsafe();
      root = true;
      width = pixels(tag.attributes.width?.value);
      height = pixels(tag.attributes.height?.value);
      const dimensions = tag.attributes.viewBox?.value.trim().split(/[\s,]+/).map(Number);
      if (dimensions?.length === 4 && dimensions.every(Number.isFinite) &&
          dimensions[2] > 0 && dimensions[3] > 0) viewBox = dimensions;
    }
    for (const attribute of Object.values(tag.attributes)) {
      const name = attribute.local.toLowerCase();
      const value = attribute.value.trim();
      if (attribute.uri === 'http://www.w3.org/2000/xmlns/') continue;
      if (name.startsWith('on') || name === 'base' || name === 'src' ||
          (attribute.uri && attribute.uri !== 'http://www.w3.org/1999/xlink' &&
            attribute.uri !== 'http://www.w3.org/XML/1998/namespace')) unsafe();
      if (name === 'style') {
        for (const declaration of value.split(';').filter(part => part.trim())) {
          const separator = declaration.indexOf(':');
          const property = declaration.slice(0, separator).trim().toLowerCase();
          if (separator < 1 || !PAINT_PROPERTIES.has(property)) unsafe();
          collectColor(property, declaration.slice(separator + 1).trim());
        }
      }
      if (name === 'href' && !/^#[\w.-]+$/.test(value)) unsafe();
      if (name !== 'id' && name !== 'class') {
        const localReferencesRemoved = value.replace(/url\(\s*['"]?#[\w.-]+['"]?\s*\)/gi, '');
        if (/url\s*\(|@|\\|\/\*|(?:https?|data|javascript):/i.test(localReferencesRemoved)) unsafe();
      }
      collectColor(name, value);
    }
  });
  parser.write(svg).close();
  if (!root) unsafe();
  const aspectRatio = viewBox ? viewBox[2] / viewBox[3] : width && height ? width / height : undefined;
  return { viewBox, width, height, aspectRatio, colors: [...colors] };
}

export async function loadGraphic(url: string) {
  const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error('File temporarily unavailable');
  return readBounded(response.body, MAX_ASSET_BYTES);
}

export function inspectPng(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 33 || view.getUint32(0) !== 0x89504e47 || view.getUint32(4) !== 0x0d0a1a0a ||
      view.getUint32(8) !== 13 || view.getUint32(12) !== 0x49484452) throw new Error('Invalid PNG');
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  if (!width || !height || width > 8192 || height > 8192) throw new Error('Invalid PNG dimensions');
  let hasImageData = false;
  for (let offset = 33; offset + 12 <= bytes.length;) {
    const length = view.getUint32(offset);
    const type = view.getUint32(offset + 4);
    offset += length + 12;
    if (offset > bytes.length) break;
    if (type === 0x49444154 && length > 0) hasImageData = true;
    if (type === 0x49454e44 && length === 0 && hasImageData && offset === bytes.length) {
      return { width, height, aspectRatio: width / height };
    }
  }
  throw new Error('Incomplete PNG');
}
