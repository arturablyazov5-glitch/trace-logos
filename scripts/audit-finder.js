#!/usr/bin/env node
// Run after npm run build. Outputs JSON to stdout without changing the catalogue.
const fs = require('node:fs');
const path = require('node:path');
const { finderIndex } = require('./lib/finder-index');

const root = path.resolve(__dirname, '..');
const { logos } = require('../logos.json');
const eligible = logos.filter(l=>!l.comingSoon && l.finder!==false);
const audit = {};
const { $more = {}, $channels = [], ...routes } = finderIndex(logos, audit);
const byFile = new Map(), assets = new Set();
for (const [address, files] of Object.entries(routes)) {
  if (!files) continue;
  if (!byFile.has(files[0])) byFile.set(files[0], []);
  byFile.get(files[0]).push(address);
  for (const file of files) assets.add(file);
}
for (const file of audit.alternatives) assets.add(file);
const missingPages = [...new Set(Object.values($more))].filter(page=>!fs.existsSync(path.join(root,page,'index.html')));
const unresolved = [], products = [];
for (const logo of eligible) {
  const file = (logo.svgUrl || logo.pngUrl || '').replace('https://trace-logos.ru','');
  const keys = byFile.get(file) || [];
  const item = { name:logo.name, url:logo.url, brandUrl:logo.brandUrl };
  if (!keys.length) unresolved.push(item);
  else if (keys.every(k=>k.includes('/'))) products.push({...item,keys});
}
const missingFiles = [...assets].filter(file=>!fs.existsSync(path.join(root,file)));
const validKeys = Object.keys(routes).filter(k=>routes[k]);
const summary = {
  published:logos.filter(l=>!l.comingSoon).length,
  excluded:logos.filter(l=>!l.comingSoon && l.finder===false).length,
  matched:eligible.length-unresolved.length, pathOnly:products.length,
  unresolved:unresolved.length, conflicts:audit.conflicts.length,
  hosts:validKeys.filter(k=>!k.includes('/')).length,
  channelHosts:$channels.length,
  paths:validKeys.filter(k=>k.includes('/')).length,
  alternatives:audit.alternatives.length, linkedPages:new Set(Object.values($more)).size,
  files:assets.size, missingFiles:missingFiles.length
};
console.log(JSON.stringify({summary, conflicts:audit.conflicts.sort(), missingFiles, missingPages, unresolved, products},null,2));
if (missingFiles.length || missingPages.length) process.exitCode = 1;
