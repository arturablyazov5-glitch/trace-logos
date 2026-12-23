'use strict';
// Local-only archival for PNGs whose publication was already confirmed.
// The archive belongs to this project volume, not the user's home Trash.
const fs = require('node:fs');
const path = require('node:path');
function stat(p) {
  try { return fs.lstatSync(p,{bigint:true}); }
  catch (e) { if (e.code === 'ENOENT') return null; throw e; }
}
function requirePlainFile(s) {
  if (s && !s.isFile()) throw new Error('Expected regular archive file; both paths preserved');
}
function archiveVerified(pin, recordFile, record, save) {
  if (record.status !== 'verified' || !/^\d+$/.test(String(record.pinId)) ||
      record.campaign !== pin.campaign || record.title !== pin.title || record.link !== pin.link) {
    throw new Error('Verified pin and plan identity required; PNG preserved');
  }
  const folder = path.join(path.dirname(recordFile), 'archive', path.basename(path.dirname(pin.image)));
  const dest = path.join(folder, 'pinterest-' + record.pinId + '-' + path.basename(pin.image));
  // Older versions stored a .Trash destination before a failed rename. It is
  // historical metadata, never a destination selected by this implementation.
  if (record.archivePath && record.archivePath !== dest) throw new Error('Archive target changed; files preserved');
  const src = stat(pin.image);
  let dst = stat(dest);
  requirePlainFile(src); requirePlainFile(dst);
  if (!src && !dst) throw new Error('PNG not found in queue or archive; record preserved');
  if (src) {
    fs.mkdirSync(folder, {recursive:true, mode:0o700});
    if (fs.statSync(folder,{bigint:true}).dev !== src.dev) throw new Error('Archive must be on the same volume; source preserved');
    // Exclusive creation: unlike rename(), link() cannot overwrite an existing
    // file. Unlink only after checking BOTH paths identify the same inode.
    if (dst && (dst.dev !== src.dev || dst.ino !== src.ino)) throw new Error('Archive name collision; both files preserved');
    record.archivePath = dest; save(recordFile, record);
    if (!dst) {
      try { fs.linkSync(pin.image, dest); }
      catch (e) { if (e.code !== 'EEXIST') throw e; }
    }
    const currentSrc = stat(pin.image); dst = stat(dest);
    requirePlainFile(currentSrc); requirePlainFile(dst);
    if (!currentSrc || !dst || currentSrc.dev !== dst.dev || currentSrc.ino !== dst.ino) {
      throw new Error('Archive name collision; both files preserved');
    }
    fs.unlinkSync(pin.image); // Byte-identical saved inode remains in archive.
  } else if (record.archivePath !== dest) {
    throw new Error('Untracked archive candidate; file and state preserved');
  }
  record.archivePath = dest;
  if (!record.archivedAt) record.archivedAt = new Date().toISOString();
  save(recordFile, record);
  return dest;
}
async function recheckVerified({record, pin, boardId, account, lookup, persist, now=()=>new Date().toISOString()}) {
  if (!record || record.status !== 'verified' || !/^\d+$/.test(String(record.pinId)) ||
      record.account !== account || record.boardId !== boardId || record.campaign !== pin.campaign ||
      record.title !== pin.title || record.link !== pin.link) throw new Error('No matching previously verified pin; PNG preserved');
  const live = await lookup(record.pinId);
  if (!live || String(live.id) !== String(record.pinId) || live.board?.id !== boardId ||
      live.title !== pin.title || live.link !== pin.link) throw new Error('Verified pin no longer matches; PNG preserved');
  record.lastCheckedAt = now(); // Never overwrite verified/publishedAt/started/dailyDate.
  await persist(record);
  return {status:'archived-verified', campaign:pin.campaign, pinId:record.pinId};
}
function pending(record, pin) {
  return Boolean(record && record.status === 'verified' &&
    (fs.existsSync(pin.image) || (record.archivePath && !record.archivedAt)));
}
module.exports = {archiveVerified, recheckVerified, pending};
