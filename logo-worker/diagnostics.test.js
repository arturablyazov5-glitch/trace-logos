import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { handle } from './worker.js';

const publicHeaders = {'Access-Control-Allow-Origin':'https://trace-logos.ru','Cache-Control':'no-store'};
const request = (origin='https://trace-logos.ru') => new Request('https://finder.example.org/',{
  method:'POST', headers:{'content-type':'application/json', origin,cookie:'inbound-secret'},
  body:JSON.stringify({url:'https://upstream.example.org/?name=request-secret'})
});
const warning = (reason,status,retry) => {
  const event={event:'finder_upstream_blocked',reason,upstream_status:status};
  if (retry!==undefined) event.retry_after_seconds=retry;
  return JSON.stringify(event);
};

const cases = [
  ['authentication denied',401,{},null,'http_denial'],
  ['forbidden',403,{'X-Private':'upstream-secret'},'upstream-secret','http_denial'],
  ['451',451,{},null,'http_denial'],
  ['rate-limit delta seconds',429,{'Retry-After':'120'},null,'rate_limit',120],
  ['rate-limit date',429,{'Retry-After':'Fri, 01 Jan 2100 00:00:00 GMT'},null,'rate_limit',86400],
  ['rate-limit bounds',429,{'Retry-After':'9999999999999999999'},null,'rate_limit',86400],
  ['invalid Retry-After',429,{'Retry-After':'header-private-content'},null,'rate_limit'],
  ['challenge redirect',302,{Location:'/captcha?token=location-secret'},null,'challenge_redirect'],
  ['challenge HTML',200,{'Content-Type':'text/html'},'<title>Just a moment...</title><p>html-secret</p>','challenge_html'],
];

for (const [label,status,headers,body,reason,retry] of cases) {
  test(label+' is private, sanitized and does not change public behavior',async t=>{
    const log=t.mock.method(console,'warn',()=>{});
    let upstream=0, backup=0, render=0;
    const response=await handle(request(),async (url,options)=>{
      upstream++;
      assert.equal(url.href,'https://upstream.example.org/');
      assert.equal(options.credentials,'omit');
      assert.equal(options.redirect,'manual');
      return new Response(body,{status,headers});
    },publicHeaders,async()=>{render++;},undefined,async()=>{backup++;});
    assert.equal(response.status,502);
    assert.deepEqual(Object.fromEntries(response.headers),{
      'access-control-allow-origin':'https://trace-logos.ru','cache-control':'no-store','content-type':'application/json'
    });
    assert.equal(await response.text(),'{"error":"blocked"}');
    assert.deepEqual([upstream,backup,render],[1,0,0]);
    assert.deepEqual(log.mock.calls.map(call=>call.arguments),[[warning(reason,status,retry)]]);
  });
}

test('invalid input, rejected origins and Finder rate limit emit no upstream event',async t=>{
  const log=t.mock.method(console,'warn',()=>{});
  const env={SEARCH_LIMIT:{limit:async()=>({success:false})}};
  const denied=await worker.fetch(request('https://other.example.org'),env);
  assert.equal(denied.status,403);
  const localLimit=await worker.fetch(request(),env);
  assert.equal(localLimit.status,429);
  assert.equal(await localLimit.text(),'{"error":"limit"}');
  const malformed=await handle(new Request('https://finder.example.org/',{method:'POST', body:'invalid'}),()=>assert.fail());
  assert.equal(malformed.status,400);
  assert.equal(log.mock.callCount(),0);
});
