const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const root=path.resolve(__dirname, '../..');
process.chdir(root);
const { tmpdir } = require('node:os');
const { pathToFileURL } = require('node:url');
const temp = fs.mkdtempSync(path.join(tmpdir(), 'trace-mcp-test-'));
const bundle = path.join(temp, 'worker.mjs');
(async()=>{
 const build=require(path.join(root,'node_modules/esbuild'));
 await build.build({stdin:{contents:fs.readFileSync('mcp-worker/worker.ts','utf8')+'\nexport {createServer, serveChatgptDownload, recordFirstUse, recordSearch}; export { inspectUpload } from "./workspace";',resolveDir:path.join(root,'mcp-worker'),sourcefile:'worker.ts',loader:'ts'},bundle:true,plugins:[{name:'cloudflare-test-runtime',setup(b){b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'workers',namespace:'test'}));b.onLoad({filter:/.*/,namespace:'test'},()=>({contents:'export class WorkerEntrypoint {}'}));}}],format:'esm',platform:'node',loader:{'.svg':'text','.css':'text','.widget':'text'},outfile:bundle});
 const {default:worker,createServer,serveChatgptDownload,recordFirstUse}=await import(pathToFileURL(bundle).href);
 const {Client}=await import(path.join(root,'mcp-worker/node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js'));
 const {InMemoryTransport}=await import(path.join(root,'mcp-worker/node_modules/@modelcontextprotocol/sdk/dist/esm/inMemory.js'));
 const debit=[], feedback=[], firstUse=[];
 let telegramPng;
 let previousPaid = null;
 let botHintOffered = false;
 const teamRequests = [], personal = [];
 let usageFixture = { limit: 200, remaining: 199, planId: 'free', resetsAt: new Date(Date.now() + 3600000).toISOString(), freeMonthly: true, channelBonus: { status: 'claimed' } };
 const listings={logos: JSON.parse(fs.readFileSync('logos.json')).logos, emoji:JSON.parse(fs.readFileSync('emoji.json')).emoji};
 // The deployed feed still provides some domains as tags without brandUrl.
 delete listings.logos.find(entry => entry.name === 'GitHub').brandUrl;
 // Reverse catalog order with one equally relevant tag. Popularity must
 // sort candidates, without turning a tag into an exact delivery.
 const tie = listings.logos.filter(entry => ['Wildberries', 'Ozon'].includes(entry.name));
 assert.equal(tie.length, 2);
 tie.forEach((entry, index) => {
   entry.tags += ' sharedfixturetag';
   entry.popularity = index ? 95 : 1;
 });
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><path d="M0 0H32V32Z"/></svg>';
 globalThis.fetch=async (target,options)=>{
  const u=new URL(target);
  if(u.hostname==='bridge.test'){
   const data=JSON.parse(options.body);
   if (u.pathname === '/bot-hint') {
     const offer = !botHintOffered;
     botHintOffered = true;
     return Response.json({offer, ...(offer && {channelBonusMaterials:50})});
   }
   if (u.pathname === '/workspace') {
     personal.push(data);
     return Response.json({status:'ok',tier:'pro',enabled:globalThis.optIn===true});
   }
   if (u.pathname === '/team-request') { teamRequests.push(data); return Response.json({status:'accepted',id:'team-fixture'}); }
   if (u.pathname === '/account-contact') {
     assert.deepEqual(data, { accountId: 'authenticated-test' });
     return Response.json({ receiptEmail: 'fixture@example.com' });
   }
   if (u.pathname === '/returning-offer') return Response.json({offer:previousPaid});
   if(u.pathname==='/feedback'){feedback.push(data);return Response.json({status:'accepted',id:'local'});}
     if (u.pathname === '/first-use') { firstUse.push(data.search); return new Response(null, { status: 204 }); }
   if (!data.materials.length) return Response.json({ usage: usageFixture });
   debit.push(data.materials);return Response.json({allowed:!globalThis.exhausted,usage:{limit:200,remaining:199}});
  }
  if(u.pathname==='/logos.json')return Response.json({logos:listings.logos});
  if(u.pathname==='/emoji.json')return Response.json({emoji:listings.emoji});
  if(u.pathname.endsWith('/telegram.png') && telegramPng) return new Response(telegramPng);
  if(u.pathname.startsWith('/assets/emoji/pngs/') && !u.pathname.includes('notion')) return new Response(fs.readFileSync('assets/brand/logo.png'));
  if(u.pathname.includes('notion')||u.pathname.endsWith('.png'))return new Response(null,{status:404});
  if(u.pathname.endsWith('.svg'))return new Response(svg);
  throw Error(u.pathname);
 };
 const {inspectUpload,recordSearch}=await import(pathToFileURL(bundle).href);
 assert.equal(inspectUpload(svg.replace('<path','<!-- note -->   <path')).svg,svg);
 for(const unsafe of ['<script/>','<image href="https://example.com"/>','<path onload="bad"/>','<use href="//other"/>','<animate/>']) {
   assert.throws(()=>inspectUpload(svg.replace('<path',unsafe+'<path')));
 }
 const db={bridgeUrl:'https://bridge.test',bridgeSecret:'fake'};
 await recordSearch(db,'fixture',['private']);
 assert.deepEqual(personal.map(x=>x.op),['history_enabled']);
 assert.ok(!JSON.stringify(personal).includes('private'));
 globalThis.optIn=true;
 await recordSearch(db,'fixture',['requested']);
 assert.deepEqual(personal.at(-1).data.queries,['requested']);
 personal.length=0;
 const server=createServer({id:'authenticated-test',db,telegramUsername:'fixture_user'});
 const [s,c]=InMemoryTransport.createLinkedPair();
 const client=new Client({name:'local-tests',version:'1'});
 await server.connect(s); await client.connect(c);
 const call=async(name,args)=>(await client.callTool({name,arguments:args})).structuredContent;
 assert.deepEqual(await call('get_account_contact', {}), {
   status: 'ok', telegramUsername: '@fixture_user', receiptEmail: 'fixture@example.com',
 });
 assert.equal((await call('get_usage', {})).receiptEmail, undefined);
 const miss=await call('search_assets',{queries:['UnlistedFixture0773'],limit:1});
 assert.equal(miss.telegramBotTip,undefined);
 const search=await call('search_assets',{queries:['Телега','figmaa','😀'],limit:2});
 assert.deepEqual(search.results.map(r=>r.assets[0]?.kind),['logo','logo','emoji']);
 assert.equal(search.results[0].match,'exact');
 assert.equal(search.results[1].match,'candidates');
 assert.ok(search.results.every(r=>!r.assets[0].svg)); assert.equal(debit.length,0);
 const cid='ca16f138-7a79-4297-8767-f1a844f6053c';
 const logo=search.results[0].assets[0].id;
 for(const [name,args] of Object.entries({
   list_collections:{},get_collection:{collectionId:cid},create_collection:{name:'Project'},
   add_to_collection:{collectionId:cid,items:[{id:logo}]}, search_library:{query:'icon'},get_library_svg:{id:cid}
 })) assert.equal((await call(name,args)).status,'ok',name);
 assert.ok(personal.every(x=>x.agent && x.accountId==='authenticated-test'));
 assert.deepEqual(personal[3].data.materials,[logo+':original']);
 assert.equal((await call('add_to_collection',{collectionId:cid,items:[{id:logo,variant:'variant-99999'}]})).status,'not_found');
 assert.equal(personal.length,6); assert.equal(debit.length,0);
 const category=await call('search_assets',{category:'bank',limit:3});
 assert.equal(search.telegramBotTip.channelBonusMaterials,50);
 assert.equal(category.results[0].assets.length,3);assert.ok(category.results[0].availableCount>=3);
 const known = await call('search_assets', { queries: ['github.com', 'Claude', 'Глобус', 'UnlistedFixture0773'], limit: 1 });
 assert.equal(known.telegramBotTip,undefined);
 assert.deepEqual(known.results.map(result => result.match), ['exact', 'exact', 'exact', 'none']);
 const brandQueries = ['MAX', 'MAX messenger', 'мессенджер Макс', 'T Bank', 'Т Банк', 'T‑Bank', 'карта «Мир»', 'Mir card', 'карта мира'];
 const brands = await call('search_assets', { queries: brandQueries, limit: 1 });
 assert.deepEqual(brands.results.map(r => [r.match, r.assets[0]?.id]), [
   ...Array(3).fill(['exact','logos/social/max']), ...Array(3).fill(['exact','logos/bank/tbank']),
   ...Array(2).fill(['exact','logos/pay/mir']), ['exact','emoji/travel/world-map'],
 ]);
 assert.equal(brands.results[6].assets[0].name, 'Мир');
 const shorthand = await call('search_assets', {queries:['вк','TG','wb','Тинькофф Банк','Яндекс.Деньги','Twitter','tele2','СберМаркет'],kind:'logo',limit:1});
 assert.deepEqual(shorthand.results.map(r=>r.assets[0]?.name),['ВКонтакте','Telegram','Wildberries','Т-Банк','ЮMoney','X (Twitter)','t2','Купер']);
 assert.ok(shorthand.results.every(r=>r.match==='exact'));
 const suggestions = await call('search_assets', {queries:['telegrma','гитлаб','лср','сбис'],kind:'logo',limit:1});
 assert.equal(suggestions.results[0].assets[0]?.name,'Telegram');
 assert.equal(suggestions.results[0].match,'candidates');
 const unrelated = ['GitHub', 'FK Chelyabinsk', 'cbc'];
 suggestions.results.slice(1).forEach((r, i) => assert.ok(!r.assets.some(a => a.name === unrelated[i]), r.query));
 const tied = await call('search_assets', { queries: ['sharedfixturetag'], kind: 'logo', limit: 1, deliver: true });
 assert.equal(tied.results[0].match, 'candidates');
 assert.equal(tied.results[0].assets[0].name, tie[1].name);
 assert.equal(debit.length,0);
 const mirNames = ['Mir Pay','Мир Pay','Мир Пэй','Мир Пей','MirPay','МирПэй','МирПей'];
 const mirResults = await call('search_assets', { queries: mirNames, limit: 1 });
 for (const result of mirResults.results) {
   assert.equal(result.match, 'exact', result.query);
   assert.equal(result.assets[0]?.id, 'logos/pay/mir', result.query);
 }
 const wallets = await call('search_assets', { queries: ['ВТБ Pay','Sber Pay'], kind: 'logo', limit: 1 });
 assert.deepEqual(wallets.results.map(r => r.assets[0]?.id), ['logos/pay/vtbpay','logos/pay/sberpay']);
 const [github, claude, globus] = await Promise.all(known.results.slice(0, 3).map(result =>
   call('list_variants', { id: result.assets[0].id })));
 assert.ok(github.variants.some(variant => variant.id !== 'original' && variant.layout === 'horizontal'));
 const embed = github.variants.find(variant => variant.layout === 'horizontal' && variant.embedFormat === 'svg');
 assert.match(embed?.embedUrl, /^https:\/\/trace-logos\.ru\/assets\/logos\/svgs\/.+\.svg$/);
 assert.equal(embed.embedCountsTowardsQuota, false);
 assert.ok(claude.variants.some(variant => variant.colorTreatment === 'white' && variant.formats.includes('svg')));
 assert.ok(globus.variants.some(variant => variant.versionStatus === 'historical'));
 assert.ok(!globus.variants.find(variant => variant.id === 'original').versionStatus);
 const sharedDomain = await call('search_assets', { queries: ['claude.ai'], limit: 3 });
 assert.equal(sharedDomain.results[0].match, 'candidates');
 assert.ok(sharedDomain.results[0].assets.some(asset => asset.name === 'Claude Code'));
 assert.equal(debit.length, 0);
 const exact=await call('search_assets',{queries:['Telegram','Notion'],limit:1,deliver:true});
 assert.equal(exact.results[1].assets[0].deliveryStatus,'asset_unavailable');assert.equal(debit[0].length,1);
 const id=exact.results[1].assets[0].id;
 const failed=await call('get_asset',{id});
 assert.equal(failed.status,'asset_unavailable');assert.equal(debit.length,1);
 const batch=await call('get_assets_batch',{assets:[{id},{id:exact.results[0].assets[0].id}]});
 assert.equal(batch.status,'partial');assert.equal(debit[1].length,1);
 await client.callTool({name:'submit_feedback',arguments:{type:'missing_logo',name:'Example',confirmed:false}});
 assert.equal(feedback.length,0);
 assert.equal((await call('submit_feedback',{type:'missing_logo',name:'Example',confirmed:true})).status,'accepted');
 assert.equal(feedback[0].accountId,'authenticated-test');
 await client.callTool({name:'request_team_plan',arguments:{seats:6,contact:'@example_team',confirmed:false}});
 assert.equal(teamRequests.length,0);
 assert.equal((await call('request_team_plan',{seats:6,contact:'@example_team',confirmed:true})).status,'accepted');
 assert.deepEqual(teamRequests[0],{accountId:'authenticated-test',seats:6,contact:'@example_team',confirmed:true});
 const freeUsage = (await call('get_usage', {})).upgradeOffer;
 assert.deepEqual(freeUsage.plans, ['Plus', 'Pro']);
 assert.equal(freeUsage.available, false);
 const nextReset = usageFixture.resetsAt;
 usageFixture = { ...usageFixture, planId: 'plus', billingChannels: { web: 'https://trace-logos.ru/mcp/account/' } };
 const plusUsage = await call('get_usage', {});
 assert.equal(plusUsage.upgradeOffer, undefined);
 assert.equal(plusUsage.contextualUpgrade.id, 'pro');
 assert.equal(plusUsage.contextualUpgrade.checkoutUrl, 'https://trace-logos.ru/mcp/account/?plan=pro');
 usageFixture.planId = 'free';
 assert.equal((await call('get_usage', {})).contextualUpgrade.id, 'plus');
 previousPaid = {plan:'pro',startsAt:'2026-10-10T00:00:00Z',endedAt:'2026-11-10T00:00:00Z',materials:86};
 const returning = (await call('get_usage', {})).returningOffer;
 assert.equal(returning.materials,86);
 assert.equal(returning.checkoutUrl,'https://trace-logos.ru/mcp/account/?plan=pro');

 usageFixture.planId = 'pro';
 const activePro = await call('get_usage', {});
 assert.equal(activePro.contextualUpgrade, undefined);
 assert.equal(activePro.returningOffer, undefined);
 delete usageFixture.billingChannels;
 assert.equal((await call('get_usage', {})).contextualUpgrade, undefined);
 usageFixture = { ...usageFixture, planId: 'free', resetsAt: new Date(Date.now() + 4 * 86400000).toISOString() };
 assert.equal((await call('get_usage', {})).upgradeOffer, undefined);
 usageFixture = { ...usageFixture, resetsAt: nextReset };
 await client.close();await server.close();
 const chatServer=createServer({id:'authenticated-test',db:{bridgeUrl:'https://bridge.test',bridgeSecret:'fake'}},'https://mcp.tlgo.workers.dev');
 const origin='https://mcp.tlgo.workers.dev';
 const limiter={limit:async()=>({success:true})};
 const env={TRACE_MCP_BRIDGE_URL:'https://bridge.test',TRACE_MCP_BRIDGE_SECRET:'fake',MCP_AUTH_PROVIDER:'telegram',MCP_RESOURCE:origin+'/',MCP_USAGE:{},OAUTH_KV:{},TELEGRAM_CLIENT_ID:'123',TELEGRAM_CLIENT_SECRET:'fixture',MCP_SIGN_IN_LIMIT:limiter,REQUEST_LIMIT:limiter};
 for (const broken of [{...env,MCP_AUTH_PROVIDER:undefined},{...env,TRACE_MCP_BRIDGE_URL:undefined}]) {
  const request=new Request(origin+'/',{method:'POST',body:'{}'});
  assert.equal((await worker.fetch(request,broken,{})).status,503);
 }
 for (const route of ['/','/mcp','/chatgpt']) {
  const request=new Request(origin+route,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  const challenge=await worker.fetch(request,env,{});
  assert.equal(challenge.status,401);
  const metadataUrl=challenge.headers.get('WWW-Authenticate').match(/resource_metadata="([^"]+)"/)[1];
  const metadata=await worker.fetch(new Request(metadataUrl),env,{});
  assert.equal(metadata.status,200);
  assert.equal((await metadata.json()).resource,origin+route);
 }
 const metricUrl=origin+'/metrics/site';
 const sendMetric=(source, body)=>worker.fetch(new Request(metricUrl, {method:'POST',headers:{Origin:source},body}),env,{});
 assert.equal((await sendMetric('https://unrelated.test','{}')).status,403);
 assert.equal((await sendMetric('https://trace-logos.ru',JSON.stringify({event:'mcp_setup_copy',language:'ru',client:'invalid'}))).status,400);
 assert.equal((await sendMetric('https://trace-logos.ru',JSON.stringify({event:'mcp_setup_copy',language:'ru',client:'chatgpt'}))).status,204);
 const [chatS,chatC]=InMemoryTransport.createLinkedPair();
 const chat=new Client({name:'ChatGPT',version:'1'});
 await chatServer.connect(chatS);await chat.connect(chatC);
 const chatTools=(await chat.listTools()).tools;
 const tool=name=>chatTools.find(tool=>tool.name===name);
 assert.ok(!tool('get_asset'));
 assert.ok(!Object.hasOwn(tool('search_assets').inputSchema.properties,'deliver'));
 assert.equal(tool('search_assets').annotations.readOnlyHint,true);
 const galleryTool=tool('get_assets_batch');
 assert.equal(galleryTool.annotations.readOnlyHint,false);
 assert.equal(galleryTool.annotations.destructiveHint,true);
 assert.deepEqual(galleryTool._meta.securitySchemes,[{type:'oauth2',scopes:['mcp:read']}]);
 assert.equal(tool('submit_feedback').annotations.destructiveHint,true);
 const uri=galleryTool._meta.ui.resourceUri;
 assert.equal(uri, 'ui://trace-logos/assets-v3.html');
 const widget=(await chat.readResource({uri})).contents[0];
 assert.equal((await chat.readResource({uri:'ui://trace-logos/assets.html'})).contents[0].text, widget.text);
 assert.equal(galleryTool._meta['openai/outputTemplate'], uri);
 assert.equal((await chat.readResource({uri:'ui://trace-logos/assets-v2.html'})).contents[0].text, widget.text);
 assert.equal(widget.mimeType,'text/html;profile=mcp-app');
 assert.deepEqual(widget._meta.ui.csp.resourceDomains,['https://trace-logos.ru']);
 assert.ok(widget.text.includes('ui/notifications/tool-result'));
 const chatCall=async(name,args)=>(await chat.callTool({name,arguments:args})).structuredContent;
 const balance=await chatCall('get_usage',{});
 assert.ok(!balance.upgradeOffer && !balance.plan.upgrades);
 const catalog = require('../../mcp/plans.json');
 for (const plan of balance.planCatalog) {
  assert.equal(plan.monthlyPriceRub, catalog[plan.id].price);
  assert.equal(plan.materialsPerMonth, catalog[plan.id].limit);
  assert.ok(plan.features.length > 0);
 }
 assert.equal(balance.planCatalog.length, 3);
 assert.ok(balance.planCatalog.find(plan => plan.id === 'plus').features.some(feature => /Private project collections.*logos and emoji/.test(feature)));
 const proFeatures = balance.planCatalog.find(plan => plan.id === 'pro').features;
 assert.ok(proFeatures.some(feature => /Share your project collections.*invited people for viewing only/.test(feature)));
 assert.ok(proFeatures.includes('Personal SVG library'));
 assert.ok(!proFeatures.includes('Private collections'));
 assert.equal(balance.accountManagement.paymentMethods, 'https://trace-logos.ru/mcp/account/#cards');
 assert.match(balance.accountManagement.renewal, /one-time payment/);
 assert.equal(balance.usage.channelBonus.status,'claimed');
 assert.equal(balance.usage.period, 'monthly_anniversary');
 usageFixture = { ...usageFixture, periodStartedAt: '2026-12-11T00:00:00Z', freeMonthly: false };
 const transition = (await chatCall('get_usage', {})).usage;
 assert.equal(transition.resetsAt, usageFixture.resetsAt);
 assert.match(transition.resetRule, /After that reset, the allowance renews on the same day and time each month/);
 const telegramId=exact.results[0].assets[0].id;
 const snapshot=debit.length;
 const emojiId=search.results[2].assets[0].id;
 const svgEmoji=await chatCall('get_assets_batch',{assets:[{id:emojiId,format:'svg'}]});
 assert.equal(svgEmoji.status,'format_unavailable');
 assert.deepEqual(svgEmoji.results[0].available,['png']);
 assert.equal(debit.length,snapshot);
 const unreadable=await chatCall('get_assets_batch',{assets:[{id}]});
 assert.equal(unreadable.status,'asset_unavailable');
 assert.equal(debit.length,snapshot);
 const pngBytes=fs.readFileSync('assets/brand/logo.png');
 telegramPng=pngBytes.subarray(0,33);
 const partialPng=await chatCall('get_assets_batch',{assets:[{id:telegramId,format:'png'}]});
 assert.equal(partialPng.status,'asset_unavailable');
 assert.equal(debit.length,snapshot);
 telegramPng=pngBytes;
 const svgOnly=await chatCall('get_assets_batch',{assets:[{id:telegramId,format:'svg'}]});
 assert.equal(svgOnly.status,'ok');
 assert.deepEqual(Object.keys(svgOnly.results[0].downloads),['svg']);
 assert.equal(debit.length,snapshot+1);
 const gallery=await chatCall('get_assets_batch',{assets:[{id:telegramId}]});
 assert.equal(gallery.results[0].files.svg.includes('telegram'),true);
 const pngOnly = await chatCall('get_assets_batch', { assets: [{ id: telegramId, format: 'png' }] });
 const grid = widgetElement();
 const widgetStatus = widgetElement();
 const sent = [];
 const parent = { postMessage(msg) { sent.push(msg); } };
 let handleMessage;
 vm.runInNewContext(widget.text.match(/<script>([\s\S]*?)<\/script>/)[1], {
   URL,
   document: {
     documentElement: { lang: 'ru' },
     getElementById: id => id === 'assets' ? grid : widgetStatus,
     createElement: widgetElement,
   },
   window: { parent, addEventListener(name, handler) { if (name === 'message') handleMessage = handler; } },
   ResizeObserver: class { observe() {} },
 });
 assert.equal(sent[0].method,'ui/initialize');
 handleMessage({source:parent, data:{jsonrpc:'2.0', id:sent[0].id, result:{hostContext:{locale:'ru'}}}});
 assert.equal(sent[1].method,'ui/notifications/initialized');
 const alternate = { ...svgOnly.results[0], files: { ...svgOnly.results[0].files, id: 'alternate' } };
 handleMessage({source: parent, data: { jsonrpc: '2.0', method: 'ui/notifications/tool-result',
   params: { structuredContent: { status: 'ok', results: [...svgOnly.results, ...pngOnly.results, alternate] } } }});
 assert.equal(grid.children.length, 2);
 assert.deepEqual(grid.children[0].children[2].children.map(link => link.textContent), ['SVG', 'PNG']);
 assert.equal(grid.children[0].children[2].children[1].href, pngOnly.results[0].downloads.png);
 const callsBeforeDownload=debit.length;
 const png=await serveChatgptDownload(new Request(gallery.results[0].downloads.png),'fake');
 assert.equal(png.headers.get('Content-Disposition'),'attachment; filename="telegram.png"');
 assert.equal(gallery.results[0].files.dimensions.svg.width,32);
 assert.equal(gallery.results[0].files.dimensions.png.width,512);
 assert.match(gallery.results[0].files.png,/\/assets\/logos\/search\/telegram\.png$/);
 const download=new URL(gallery.results[0].downloads.svg);
 const attachment=await serveChatgptDownload(new Request(download),'fake');
 assert.equal(attachment.status,200);
 assert.equal(attachment.headers.get('Content-Disposition'),'attachment; filename="telegram.svg"');
 assert.equal(await attachment.text(),svg);
 assert.deepEqual(Buffer.from(await png.arrayBuffer()),pngBytes);
 assert.equal((await serveChatgptDownload(new Request(download),'fake')).status,200);
 assert.equal(debit.length,callsBeforeDownload);
 const originalNow=Date.now;
 try {
  Date.now=()=> (Number(download.searchParams.get('expires'))+1)*1000;
  assert.equal((await serveChatgptDownload(new Request(download),'fake')).status,404);
 } finally {
  Date.now=originalNow;
 }
 download.searchParams.set('path','/assets/logos/svgs/notion.svg');
 assert.equal((await serveChatgptDownload(new Request(download),'fake')).status,404);

 globalThis.exhausted=true;
 const noFiles=await chatCall('get_assets_batch',{assets:[{id:telegramId}]});
 assert.equal(noFiles.status,'quota_exceeded');
 assert.ok(!noFiles.results);
  const savedDate = Date;
  let date = '2026-12-11T23:59:59Z';
  const work = [];
  try {
    globalThis.Date = class extends savedDate { constructor() { super(date); } };
    const track = search => recordFirstUse({ waitUntil: operation => work.push(operation) },
      { bridgeUrl: 'https://bridge.test', bridgeSecret: 'fake' }, 'daily-search', search);
    track(false);
    track(false);
    track(true);
    track(true);
    date = '2026-12-12T00:00:00Z';
    track(true);
    track(true);
    await Promise.all(work);
    assert.deepEqual(firstUse, [false, true, true]);
  } finally { globalThis.Date = savedDate; }
 await chat.close();await chatServer.close();
 console.log('PASS: real-catalog searches, category, unreadable file without charge, partial delivery, consent gate, ChatGPT format selection and signed downloads');
})().catch(err=>{console.error(err);process.exitCode=1;})
  .finally(() => { if (fs.existsSync(bundle)) fs.unlinkSync(bundle); fs.rmdirSync(temp); });

function widgetElement() {
  return {
    children: [],
    append(...children) { this.children.push(...children); },
    replaceChildren() { this.children.length = 0; },
    setAttribute() {},
  };
}
