import test from 'node:test';
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {assetLoader, serveImage} from './asset-recovery.js';
import {handle} from './worker.js';
import {backupScan} from './fallback.js';
import {resultCache} from './result-cache.js';

const url = new URL('https://brand.example/logo.svg');
const req = (path='/', refresh=false) => new Request('https://finder.example/',{
  method:'POST', headers:{'content-type':'application/json',cookie:'client-cookie'},
  body:JSON.stringify({url:'https://brand.example'+path,refresh})
});
const svg = (width=150)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="32"><path fill="red" d="M1 1L12 12L4 6Z"/></svg>';
const page = '<header><a href="/"><img class="logo" src="/logo.svg"></a></header><link rel="icon" href="/mark.svg">';
const origin = (u)=>new Response(u.pathname==='/' ? page : svg(u.pathname==='/mark.svg'?32:150));
const file = {score:90,source:'file'};
const signal = new AbortController().signal;

for (const failure of ['network','short-body','truncated','gateway']) {
  test('HTML succeeded, recover the image alone via the private route: '+failure,async()=>{
    const calls = [];
    const backup = backupScan('test',async (endpoint,opts)=>{
      calls.push(JSON.parse(opts.body));
      assert.equal(opts.headers['x-finder-resource'],'image');
      assert.equal(opts.headers.cookie,undefined);
      assert.equal(opts.credentials,'omit');
      return serveImage(new Request(endpoint,opts),async target=>{
        assert.equal(target.href,url.href);
        return new Response(svg());
      },opts.signal);
    });
    const res = await handle(req(),async u=>{
      if (u.href!==url.href) return origin(u);
      if (failure==='network') throw new TypeError('connection reset');
      if (failure==='gateway') return new Response(null,{status:503});
      if (failure==='short-body') return new Response(svg(),{headers:{'content-length':'10000'}});
      return new Response(svg().slice(0,-6));
    },{},undefined,signal,backup);
    assert.equal(res.headers.get('x-finder-route'),'cloudflare+asset');
    const {items} = await res.json();
    assert.deepEqual(new Set(items.map(i=>i.kind)),new Set(['mark','full']));
    assert.match(items.find(i=>i.kind==='full').data,/<\/svg>$/);
    assert.equal(calls.length,1);
    assert.equal(calls[0].asset.url,url.href);
  });
}

test('a stalled HTTP 200 body can lose to an independent asset request',async()=>{
  let aborted = false;
  const loader = assetLoader(async ()=>({format:'svg',data:svg()}),5);
  const primary = async (target,options)=>{
    options.signal.addEventListener('abort',()=>{aborted=true});
    return new Response(new ReadableStream({start(c){c.enqueue(new TextEncoder().encode('<svg>'))}}));
  };
  const response = await loader(url,primary,signal,550000,file,true);
  assert.equal(response.image.data,svg());
  assert.equal(aborted,true);
});

test('one stalled backup cannot erase a slow primary, and a fast primary needs no backup',async()=>{
  let count=0;
  const loader=assetLoader(async()=>{count++;throw Error('offline')},5);
  const slow=await loader(url,async()=>{await wait(20);return origin(url)},signal,550000,file,true);
  const fast=await loader(url,async()=>origin(url),signal,550000,file,true);
  assert.deepEqual(slow.bytes,fast.bytes);
  assert.equal(count,1);
});

test('denied, missing, oversized, signed and cancelled files never trigger a retry',async()=>{
  let count=0;
  const loader=assetLoader(async()=>{count++},2);
  for (const status of [401,403,404,429,451]) {
    await assert.rejects(loader(url,async()=>new Response(null,{status}),signal,550000,file,true));
  }
  await assert.rejects(loader(url,async()=>origin(url),signal,4,file,true),/size/);
  await assert.rejects(loader(new URL('?token=private',url),async()=>{throw Error('timeout')},signal,550000,file,true));
  await assert.rejects(loader(url,async()=>origin(url),AbortSignal.abort(),550000,file,true));
  assert.equal(count,0);
});

test('per-search recovery budget is bounded, no relay of an HTML document or unvalidated content',async()=>{
  let count=0;
  const loader=assetLoader(async()=>{count++});
  for(let i=0;i<6;i++) await assert.rejects(loader(url,async()=>{throw Error('timeout')},signal,550000,file,true));
  assert.equal(count,3);
  for (const target of ['http://127.0.0.1/','https://brand.example/logo.svg?token=private',url.href]) {
    const input = new Request('https://backup.example/',{method:'POST',body:JSON.stringify({asset:{url:target}})});
    const res=await serveImage(input,async()=>new Response('<html>hidden</html>'),signal);
    assert.equal(res.ok,false);
    assert.doesNotMatch(await res.text(),/hidden/);
  }
});

test('only one file per lookup gets a remote range budget',async()=>{
  const grants = [];
  const loader = assetLoader(async input=>{grants.push(input.resume);return {data:svg()};});
  await Promise.all([1,2,3].map(i=>loader(new URL('/brand'+i+'.svg',url),
    async()=>{ throw Error('timeout'); },signal,1700000,file,true)));
  assert.deepEqual(grants,[true,false,false]);
});

test('cache uses the exact normalized path, never shares private paths, and refresh bypasses hits',async()=>{
  const entries = new Map();
  const storage = {
    async match(key){return entries.get(key.url)?.clone()},
    async put(key,value){entries.set(key.url,value)}
  };
  let requests=0;
  const call = (path,refresh=false)=>handle(req(path,refresh),async u=>{
    requests++;
    return origin(u.pathname==='/product' ? new URL('/',u) : u);
  },{'Cache-Control':'no-store'},undefined,signal,undefined,{storage});
  const first = await call('/?token=private');
  const count = requests;
  assert.ok(count>0);
  const hit = await call('/#fragment');
  assert.equal(hit.headers.get('x-finder-route'),'cache');
  assert.equal(hit.headers.get('cache-control'),'no-store');
  assert.deepEqual(await hit.json(),await first.json());
  assert.equal(requests,count);
  assert.equal(entries.size,1);
  assert.match([...entries.values()][0].headers.get('cache-control'),/21600/);
  assert.doesNotMatch([...entries.keys()][0],/brand\.example|private/);
  await call('/',true);
  assert.ok(requests>count);
  await call('/product');
  assert.equal(entries.size,2);
  for(const path of ['/login','/account/card','/invite/code','/reset','/folders/123456789']) {
    assert.equal(await resultCache(storage,req().url,new URL(path,url)),undefined);
  }
});

test('no cached errors, empty results or signed asset URLs, short TTL for partial results',async()=>{
  const entries=[];
  const cache=await resultCache({put:async (_,v)=>entries.push(v)},req().url,url);
  const partial={domain:'brand.example',items:[{kind:'mark',url:url.href}]};
  await cache.save({...partial,error:'timeout'});
  await cache.save({...partial,items:[]});
  await cache.save({...partial,items:[{kind:'mark',url:url.href+'?secret=a'}]});
  assert.equal(entries.length,0);
  await cache.save(partial);
  assert.match(entries[0].headers.get('cache-control'),/max-age=300$/);
  const storage={match:async()=>{throw Error('read')},put:async()=>{throw Error('write')}};
  const res=await handle(req(),async u=>origin(u),{},undefined,signal,undefined,{storage});
  assert.equal((await res.json()).items.length,2);
});

for (const advertised of [true,false]) test('reconstruct a stalled SVG with matching byte ranges, advertised='+advertised,async()=>{
  const text = svg().replace('<path', ' '.repeat(103000)+'<path');
  const bytes = new TextEncoder().encode(text);
  const headers={'content-type':'image/svg+xml','accept-ranges':'bytes','etag':'W/"123"',
    'last-modified':'Tue, 14 Jul 2026 13:42:43 GMT'};
  const parts=[];
  const primary = async (target,options)=>{
    if (!options.headers.Range) return new Response(bytes.slice(0,35000),{
      headers:advertised ? headers : {'content-type':'image/svg+xml'}
    });
    assert.equal(options.headers['If-Range'],advertised || parts.length ? headers['last-modified'] : undefined);
    assert.equal(options.credentials,'omit');
    assert.equal(options.redirect,'manual');
    const [start,want]=options.headers.Range.slice(6).split('-').map(Number);
    const end=Math.min(want,bytes.length-1);
    parts.push(start);
    return new Response(bytes.slice(start,end+1),{status:206,headers:{...headers,
      'content-range':'bytes '+start+'-'+end+'/'+bytes.length}});
  };
  const backup = backupScan('test',async (endpoint,opts)=>{
    assert.equal(JSON.parse(opts.body).asset.resume,true);
    return serveImage(new Request(endpoint,opts),primary,opts.signal);
  });
  const loader = assetLoader(backup.image);
  const result = await loader(url,async()=>{throw Error('timeout')},signal,1700000,file,true);
  assert.match(result.image.data,/<path/);
  assert.deepEqual(parts,[0,14336,28672,43008,57344,71680,86016,100352]);
});

test('failed vector recovery reports only status and transfer progress',async t=>{
  const log = t.mock.method(console,'warn',()=>{});
  const loader = assetLoader(async()=>undefined);
  const request = async()=>new Response('private response',{status:503,headers:{'x-info':'private'}});
  await assert.rejects(loader(url,request,signal,1700000,file,true));
  assert.deepEqual(log.mock.calls.map(c=>JSON.parse(c.arguments[0])),[
    {event:'finder_asset_failed',status:503,remote:true,resumable:false,parts:0,rangeStatus:0,expired:false}
  ]);
});

test('a late 200 can still enable safe resume after the timer fired',async()=>{
  const bytes = new TextEncoder().encode(svg());
  const headers = {'etag':'"v1"','content-type':'image/svg+xml'};
  let resumed = false;
  const loader = assetLoader(undefined,1);
  const request = async (target,options)=>{
    if (!options.headers.Range) {
      await wait(20);
      return new Response(new ReadableStream({start(c){c.enqueue(bytes.slice(0,20))}}),{headers});
    }
    resumed = true;
    return new Response(bytes,{status:206,headers:{...headers,
      'content-range':'bytes 0-'+(bytes.length-1)+'/'+bytes.length}});
  };
  const result = await loader(url,request,AbortSignal.timeout(1000),1700000,file,true);
  assert.ok(resumed);
  assert.match(result.image.data,/<path/);
});

test('refuse changed versions, ignored ranges, misleading offsets and missing bytes',async()=>{
  const {readRanges,rangeHint} = await import('./image-ranges.js');
  const version={key:'etag',value:'"v1"'};
  const bytes=new Uint8Array(100);
  const headers={'etag':'"v1"','content-range':'bytes 0-99/100'};
  for (const [status,extra,size] of [[206,{etag:'"v2"'},100],[200,{},100],[206,{'content-range':'bytes 1-99/100'},100],
    [206,{},99],[206,{'content-encoding':'gzip'},100],[403,{},0]]) {
    await assert.rejects(readRanges(url,async()=>new Response(bytes.slice(0,size),
      {status,headers:{...headers,...extra}}),signal,version));
  }
  assert.equal(rangeHint(new Response(null,{status:403,headers})),undefined);
  assert.equal(rangeHint(new Response(null,{headers:{...headers,'accept-ranges':'bytes'}})),undefined);
  assert.equal(rangeHint(new Response(null,{headers:{'content-type':'image/svg+xml','accept-ranges':'none'}})),undefined);
  await assert.rejects(readRanges(url,async()=>new Response(bytes,
    {status:206,headers:{'content-range':'bytes 0-99/100'}}),signal,{}));
});
