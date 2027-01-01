#!/usr/bin/env node
const path = require('node:path');
const { emojiCatalog } = require('./lib/emoji-catalog');
const { flatEntry, writeFeed } = require('./lib/emoji-feeds');

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const emoji = emojiCatalog().rows.map(flatEntry);
  if (!dryRun) writeFeed(path.resolve(__dirname, '../emoji.json'), { total: emoji.length, emoji });
  console.log((dryRun ? '(dry-run) ' : '✓ ') + 'emoji.json · ' + emoji.length + ' emoji');
}

if (require.main === module) main();
