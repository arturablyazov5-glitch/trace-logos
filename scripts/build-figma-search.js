// The Figma iframe cannot import ES modules from disk. Bundle the same
// pure functions used by the site and worker into its single HTML file.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const target = path.resolve(__dirname, '../tools/figma-plugins/trace-logos/ui.html');
const marker = /^\/\/ LOGO_SEARCH:START$[\s\S]*?^\/\/ LOGO_SEARCH:END$/m;

function buildBlock() {
  const bundle = esbuild.buildSync({
    stdin: {
      contents: "export { logoKey, rankLogos } from './logo-search.js'; export { switchLayout } from './search-terms.js';",
      resolveDir: path.resolve(__dirname, '../js'),
    },
    format: 'iife', globalName: 'TraceSearch', bundle: true, write: false, target: 'es2020', charset: 'utf8',
  });
  return '// LOGO_SEARCH:START\n' + bundle.outputFiles[0].text + '// LOGO_SEARCH:END';
}
if (require.main === module) {
  const html = fs.readFileSync(target, 'utf8');
  if (!marker.test(html)) throw new Error('Missing Figma search markers');
  const next = html.replace(marker, () => buildBlock());
  if (next !== html && !process.argv.includes('--dry-run')) fs.writeFileSync(target, next);
}
module.exports = { target, marker, buildBlock };
