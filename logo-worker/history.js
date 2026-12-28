// Development server only. Keep the local history outside the static site.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { finderEvent } from '../supabase/functions/track/finder.mts';
import { readBytes } from './network.js';
import { Readable } from 'node:stream';

let db;
function open() {
  if (db) return db;
  const dir = new URL('../../.local-preview/finder/',import.meta.url);
  mkdirSync(dir,{recursive:true,mode:0o700});
  db = new DatabaseSync(fileURLToPath(new URL('history.sqlite',dir)));
  db.exec('CREATE TABLE IF NOT EXISTS searches (created_at TEXT, address TEXT, source TEXT, result TEXT, duration_ms INTEGER)');
  return db;
}

export async function history(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json');
  if (!['::1','127.0.0.1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress) ||
      !/^(?:127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(req.headers.host) ||
      req.headers['sec-fetch-site'] !== 'same-origin') return res.writeHead(403).end();
  if (req.method === 'GET' && req.headers['x-local-report'] === 'finder') {
    const rows = open().prepare('SELECT * FROM searches ORDER BY rowid DESC LIMIT 500').all();
    return res.end(JSON.stringify({rows}));
  }
  if (req.method !== 'POST' || req.headers.origin !== 'http://'+req.headers.host ||
      !req.headers['content-type']?.startsWith('application/json')) return res.writeHead(403).end();
  let event;
  try {
    const data = await readBytes(Readable.toWeb(req),2048);
    event = finderEvent(JSON.parse(new TextDecoder().decode(data)).finder);
  } catch { /* malformed event */ }
  if (!event) return res.writeHead(400).end();
  open().prepare('INSERT INTO searches VALUES (?,?,?,?,?)')
    .run(new Date().toISOString(),event.address,event.source,event.result,event.duration_ms);
  res.writeHead(204).end();
}
