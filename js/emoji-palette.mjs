// Oklab matrices by Björn Ottosson (public domain).
// https://bottosson.github.io/posts/oklab/
// Use the same sRGB conversion for the static examples and the color picker.
const linear = Array.from({ length: 256 }, (_, byte) => {
  const x = byte / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
});

export function toLab(rgb) {
  const r = linear[rgb >>> 16], g = linear[(rgb >>> 8) & 255], b = linear[rgb & 255];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}

export function distance(a, b) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

// The first swatch covers the largest area. For accent searches consider
// every swatch and break ties in favor of a more prominent color.
const color = hex => toLab(parseInt(hex.slice(1), 16));

export function closest(items, hex, vendor = '', accents = false) {
  const target = color(hex);
  const results = [];
  for (const item of items) {
    let best;
    for (const art of item.images) {
      if (vendor && vendor !== art.vendor) continue;
      const count = accents ? art.colors.length : 1;
      for (let i = 0; i < count; i++) {
        const sample = art.colors[i];
        const diff = distance(target, color(sample));
        if (!best || diff < best.diff || (diff === best.diff && i < best.i)) {
          best = { item, art, sample, diff, i };
        }
      }
    }
    if (best) results.push(best);
  }
  return results.sort((a, b) => a.diff - b.diff || a.i - b.i);
}
