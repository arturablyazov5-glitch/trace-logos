'use strict';
// Never connects to a browser. All writes are confined to newly created fixtures.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path=require('node:path'), os=require('node:os');
const {archiveVerified,recheckVerified,pending}=require('./pinterest-local-archive');
const {args}=require('./pinterest-publish');
const base=process.env.PINTEREST_FIXTURE_ROOT || os.tmpdir();
const root=fs.mkdtempSync(path.join(base,'pin-archive-fixture-'));
process.on('exit',()=>fs.rmSync(root,{recursive:true,force:true}));
function fixture() {
  const d=fs.mkdtempSync(path.join(root,'case-'));
  const dir=path.join(d,'batch'), journal=path.join(d,'.publisher');
  fs.mkdirSync(dir);fs.mkdirSync(journal);
  const pin={campaign:'eco-x5-1',title:'X5',link:'https://trace-logos.ru/',image:path.join(dir,'095-eco-x5-1.png')};
  const record={status:'verified',account:'test-only',boardId:'1',pinId:'1234',campaign:pin.campaign,title:pin.title,link:pin.link,
    verified:'2026-12-14T09:02:43Z',started:'2026-12-14T09:02:36Z',dailyDate:'2026-12-14',trashPath:'/old-disk/.Trash/not-used.png'};
  const file=path.join(journal,'record.json'), data=Buffer.from('fixture-asset');
  const save=(p,v)=>fs.writeFileSync(p,JSON.stringify(v));
  fs.writeFileSync(pin.image,data);save(file,record);
  const dest=path.join(journal,'archive','batch','pinterest-1234-095-eco-x5-1.png');
  const live={id:'1234',title:pin.title,link:pin.link,board:{id:'1'}};
  const perform=async(overrides={})=>recheckVerified({record,pin,boardId:'1',account:'test-only',
    lookup:async id=>{assert.equal(id,record.pinId);return live;},
    persist:s=>archiveVerified(pin,file,s,save),now:()=>'2026-12-21T15:00:00Z',...overrides});
  return {pin,record,file,dest,data,save,perform,live};
}
test('legacy EXDEV state is archived on same volume with preserved bytes and identity',async()=>{
  const f=fixture();assert.equal(pending(f.record,f.pin),true);
  const s=fs.statSync(f.pin.image,{bigint:true});
  const result=await f.perform();assert.deepEqual(result,{status:'archived-verified',campaign:'eco-x5-1',pinId:'1234'});
  assert.equal(fs.existsSync(f.pin.image),false);assert.deepEqual(fs.readFileSync(f.dest),f.data);
  const d=fs.statSync(f.dest,{bigint:true});assert.equal(d.dev,s.dev);assert.equal(d.ino,s.ino);
  const persisted=JSON.parse(fs.readFileSync(f.file));
  assert.equal(persisted.verified,'2026-12-14T09:02:43Z');assert.equal(persisted.dailyDate,'2026-12-14');
  assert.equal(persisted.lastCheckedAt,'2026-12-21T15:00:00Z');assert.equal(persisted.publishedAt,undefined);
  assert.equal(pending(persisted,f.pin),false);
});
test('repeating archival preserves same inode and first completion timestamp',async()=>{
  const f=fixture();await f.perform();const stamp=f.record.archivedAt;await f.perform();
  assert.equal(f.record.archivedAt,stamp);assert.deepEqual(fs.readFileSync(f.dest),f.data);
});
test('interruption after making exclusive link: two names, same inode are safely reconciled',async()=>{
  const f=fixture();fs.mkdirSync(path.dirname(f.dest),{recursive:true});fs.linkSync(f.pin.image,f.dest);
  f.record.archivePath=f.dest;await f.perform();assert.equal(fs.existsSync(f.pin.image),false);assert.ok(f.record.archivedAt);
});
test('interruption following move before final state is recognized next time',async()=>{
  const f=fixture();fs.mkdirSync(path.dirname(f.dest),{recursive:true});
  fs.renameSync(f.pin.image,f.dest);f.record.archivePath=f.dest;
  assert.equal(pending(f.record,f.pin),true);await f.perform();assert.ok(f.record.archivedAt);
});
test('collision preserves both originals and does not change on-disk state',async()=>{
  const f=fixture();fs.mkdirSync(path.dirname(f.dest),{recursive:true});fs.writeFileSync(f.dest,'unrelated');
  const before=fs.readFileSync(f.file);await assert.rejects(f.perform(),/collision/);
  assert.deepEqual(fs.readFileSync(f.pin.image),f.data);assert.equal(fs.readFileSync(f.dest,'utf8'),'unrelated');
  assert.deepEqual(fs.readFileSync(f.file),before);
});
test('an unrelated archived file with no source or intent is not claimed',async()=>{
  const f=fixture();fs.mkdirSync(path.dirname(f.dest),{recursive:true});fs.renameSync(f.pin.image,f.dest);
  await assert.rejects(f.perform(),/Untracked/);assert.deepEqual(fs.readFileSync(f.dest),f.data);
});
test('unverified or incorrect account/board cannot even look up a pin',async()=>{
  for (const change of [{status:'attempting'},{account:'other'},{boardId:'22'}]){
    const f=fixture();Object.assign(f.record,change);await assert.rejects(f.perform({lookup:()=>{throw Error('LOOKUP ATTEMPTED');}}),/No matching/);
    assert.deepEqual(fs.readFileSync(f.pin.image),f.data);assert.equal(fs.existsSync(f.dest),false);
  }
});
test('a different ID, title or destination from Pinterest is not archived',async()=>{
  for(const d of [{id:'999'},{title:'other'},{link:'https://example.com'},{board:{id:'2'}}]){
    const f=fixture();await assert.rejects(f.perform({lookup:async()=>({...f.live,...d})}),/no longer matches/);
    assert.deepEqual(fs.readFileSync(f.pin.image),f.data);
  }
});
test('archive-only command cannot be combined with any publish/next flags',()=>{
  assert.equal(args(['--id','eco-x5-1','--archive-verified'])['archive-verified'],true);
  for(const option of ['--publish','--next','--daily','--trash-published','--count','--allow-empty']){
    assert.throws(()=>args(['--archive-verified','--id','eco-x5-1',option,...(option==='--count'?['2']:[])]));
  }
});
test('new publication timestamp is never reset on a later check',async()=>{
  const f=fixture();f.record.publishedAt='2026-12-14T09:02:40Z';await f.perform();
  assert.equal(f.record.publishedAt,'2026-12-14T09:02:40Z');
});
