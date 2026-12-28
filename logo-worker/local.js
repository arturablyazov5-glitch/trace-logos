// Dev adapter only. Check the DNS answer at socket creation, including on redirects.
import dns from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import { Readable } from 'node:stream';
import { createGunzip, createBrotliDecompress, createInflate } from 'node:zlib';
import ipaddr from 'ipaddr.js';
import { renderPage } from './browser.js';
import { handle } from './worker.js';

export function isPublic(address) {
  const ip = ipaddr.process(address);
  return ip.range() === 'unicast' && (ip.kind() === 'ipv4' || ip.match(ipaddr.parse('2000::'), 3));
}
// Some local VPNs assign synthetic DNS addresses even to .invalid names.
// Enable that narrow range only when the system has this resolver active.
let synthetic;
function syntheticDNS() {
  return synthetic ??= Promise.all(['resolver-check.invalid','example.com'].map(
    host => dns.promises.lookup(host,{family:4}).then(a=>a.address)
  )).then(([probe, site]) => probe !== site && [probe,site].every(ip=>ip.startsWith('240.0.'))).catch(()=>false);
}
function lookup(host, options, done) {
  dns.lookup(host, {all:true, verbatim:false}, async (err, addresses) => {
    const vpn = addresses?.some(a=>a.address.startsWith('240.0.')) && await syntheticDNS();
    if (err || !addresses.length || !addresses.every(a => isPublic(a.address) || (vpn && a.address.startsWith('240.0.')))) {
      return done(Error('unavailable'));
    }
    const first = addresses[0];
    if (options.all) done(null, addresses);
    else done(null, first.address, first.family);
  });
}
export function localFetch(url, {headers, signal}) {
  const client = url.protocol === 'https:' ? https : http;
  return new Promise((resolve, reject) => {
    client.get(url, {headers, signal, lookup, agent:false}, res => {
      const encoding = res.headers['content-encoding'];
      const decoder = {gzip:createGunzip, br:createBrotliDecompress, deflate:createInflate}[encoding];
      const stream = decoder ? res.pipe(decoder()) : res;
      if (decoder) {
        res.on('error', err => stream.destroy(err));
        stream.on('close', () => res.destroy());
      }
      resolve({ok:res.statusCode === 200, status:res.statusCode,
        headers:new Headers(res.headers), body:Readable.toWeb(stream)});
    }).on('error', reject);
  });
}
export async function localRender(...args) {
  const {default: puppeteer} = await import('puppeteer');
  return renderPage(() => puppeteer.launch({
    ...(process.platform === 'darwin' && {channel:'chrome'}),
    headless:true, timeout:4500, pipe:true,
    args:['--proxy-server=http://127.0.0.1:1','--proxy-bypass-list=<-loopback>',
      '--disable-background-networking','--disable-quic','--force-webrtc-ip-handling-policy=disable_non_proxied_udp']
  }), ...args);
}

export async function serve(req, res) {
  if (req.method !== 'POST' || !/^((127\.0\.0\.1|localhost)|\[::1\])(:\d+)?$/.test(req.headers.host)
      || req.headers.origin !== 'http://' + req.headers.host) {
    res.writeHead(403).end(); return;
  }
  const request = new Request(req.headers.origin, {headers:req.headers, method:'POST', body:Readable.toWeb(req), duplex:'half'});
  const controller = new AbortController();
  res.once('close',()=>controller.abort());
  const response = await handle(request, localFetch, {}, localRender, controller.signal);
  res.writeHead(response.status, {'Content-Type':'application/json','Cache-Control':'no-store'});
  res.end(await response.text());
}
