import test from 'node:test';
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {backupScan,scanWithBackup} from './fallback.js';
import {handle} from './worker.js';
const url = new URL('https://example.org/');
const signal = new AbortController().signal;
const pair = {domain:url.hostname,items:[{kind:'mark'},{kind:'full'}]};

test('a loaded document stops the timer before a long scan or browser render',async()=>{
  let calls=0;
  const found=await scanWithBackup(url,signal,async (_,loaded)=>{
    loaded(); await wait(15); return pair;
  },async()=>{calls++;return pair;},1);
  assert.equal(calls,0);
  assert.equal(found.route,'cloudflare');
});
test('stalled document returns a complete backup and cancels the stalled connection',async()=>{
  let canceled=false;
  const found=await scanWithBackup(url,signal,s=>new Promise((_,reject)=>{
    s.addEventListener('abort',()=>{canceled=true;reject(Error('timeout'));});
  }),async()=>pair,1);
  assert.equal(found.route,'supabase');
  assert.equal(canceled,true);
  assert.deepEqual(found.result,pair);
});
test('a partial result waits for the primary and is reused only after timeout',async()=>{
  const partial={...pair,items:[pair.items[0]]};
  for (const timeout of [false,true]) {
    let calls=0;
    const found=await scanWithBackup(url,signal,async()=>{
      await wait(15); if (timeout) throw Error('timeout'); return pair;
    },async()=>{calls++;return partial;},1);
    assert.deepEqual(found.result,timeout?partial:pair);
    assert.equal(calls,1);
  }
});
test('a failed backup preserves the original response and failure reason',async()=>{
  const failed=async()=>{throw Error('offline');};
  const found=await scanWithBackup(url,signal,async()=>{await wait(12);return pair;},failed,1);
  assert.equal(found.route,'cloudflare');
  await assert.rejects(scanWithBackup(url,signal,async()=>{throw Error('timeout');},failed),/timeout/);
});
test('no backup for an explicit rejection, login, invalid input or user cancellation',async()=>{
  let calls=0;
  const backup=async()=>{calls++;return pair;};
  for (const message of ['blocked','login','size','unavailable']) {
    await assert.rejects(scanWithBackup(url,signal,async()=>{throw Error(message);},backup),new RegExp(message));
  }
  await assert.rejects(scanWithBackup(url,AbortSignal.abort(),async()=>{throw Error('timeout');},backup),/timeout/);
  const response=await handle(new Request(url,{method:'POST',body:'{}'}),fetch,{},undefined,signal,backup);
  assert.equal(response.status,400);
  assert.equal(calls,0);
});
test('the private route gets only the validated URL without tokens, cookies or referrer',async()=>{
  const req=new Request(url,{method:'POST',headers:{'content-type':'application/json',cookie:'private'},
    body:JSON.stringify({url:'https://example.org/path?secret=1#fragment'})});
  let sent;
  const backup=backupScan('key',async (target,init)=>{
    sent={target,init};return Response.json(pair);
  });
  const res=await handle(req,async()=>new Response(null,{status:504}),{},undefined,signal,backup);
  assert.equal(res.headers.get('x-finder-route'),'supabase');
  assert.equal(new URL(sent.target).hostname,'wezryybxxwicysnbmhkz.supabase.co');
  assert.equal(sent.init.redirect,'manual');
  assert.deepEqual(sent.init.headers,{'content-type':'application/json','x-finder-key':'key','x-region':'eu-central-1'});
  assert.deepEqual(JSON.parse(sent.init.body),{url:'https://example.org/path'});
});
