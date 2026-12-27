import { catalogPreview } from './catalog-preview.js';
import { ICO_SIZES, packIco } from './ico.js';
import { ensureJSZip } from './vendor-loader.js';

const links = [
  '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 256x256">',
  '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">',
  '<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg">',
  '<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-dark.svg" media="(prefers-color-scheme: dark)">',
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
  '<link rel="manifest" href="/site.webmanifest">',
].join('\n');

// Keep uploaded SVG isolated in an image context, including in the exported files.
// No user markup or external references are inserted into the host document.
export async function decodeIcon(blob) {
  // HTTP responses may append charset parameters to the media type.
  const mime = blob.type.split(';', 1)[0].trim();
  if (!blob.size || blob.size > 5 * 1024 * 1024 ||
      !/^image\/(svg\+xml|png|jpeg|webp)$/.test(mime)) throw new Error('Unsupported file');
  const artwork = await catalogPreview(blob.slice(0, blob.size, mime));
  const src = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(artwork);
  });
  const image = new Image();
  image.src = src;
  await image.decode();
  if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 64000000) {
    throw new Error('Invalid image dimensions');
  }
  return image;
}

function bounds({ image, pad }, size) {
  const scale = size * (1 - 2 * pad) / Math.max(image.naturalWidth, image.naturalHeight);
  const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
  return { x: (size - w) / 2, y: (size - h) / 2, w, h };
}

export function paint(canvas, options) {
  const { image, radius, background } = options;
  const size = canvas.width;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * radius);
  ctx.clip();
  if (background !== 'none') {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, size, size);
  }
  const { x, y, w, h } = bounds(options, size);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image, x, y, w, h);
  ctx.restore();
}

function svg(options) {
  const { x, y, w, h } = bounds(options, 512);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" viewBox="0 0 512 512">
<defs><clipPath id="frame"><rect width="512" height="512" rx="${options.radius * 512}"/></clipPath></defs>
<g clip-path="url(#frame)"><rect width="512" height="512" fill="${options.background}"/>
<image x="${x}" y="${y}" width="${w}" height="${h}" xlink:href="${options.image.src}"/></g></svg>`;
}

async function png(size, options) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  paint(canvas, options);
  return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('PNG'))));
}

export async function faviconKit(light, dark, name) {
  const JSZip = await ensureJSZip();
  const zip = new JSZip();
  const frames = await Promise.all(ICO_SIZES.map(size => png(size, light)));
  zip.file('favicon.ico', await packIco(frames));
  for (const size of [16, 32]) zip.file(`favicon-${size}.png`, frames[ICO_SIZES.indexOf(size)]);
  zip.file('favicon.svg', svg(light));
  zip.file('favicon-dark.svg', svg(dark));
  // A home screen may replace transparency with black. Bake a solid base for iOS.
  const background = light.background === 'none' ? '#ffffff' : light.background;
  zip.file('apple-touch-icon.png', await png(180, { ...light, background, radius: 0 }));
  const icons = [];
  for (const size of [192, 512]) {
    const src = `android-chrome-${size}.png`;
    zip.file(src, await png(size, light));
    icons.push({ src, sizes: size + 'x' + size, type: 'image/png' });
  }
  zip.file('site.webmanifest', JSON.stringify({
    name, short_name: Array.from(name).slice(0, 12).join(''), icons, start_url: '/',
    display: 'standalone', theme_color: background, background_color: background,
  }, null, 2));
  zip.file('head.html', links);
  return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
}
