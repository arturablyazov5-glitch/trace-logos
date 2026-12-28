import { z } from 'zod';
import { catalog, matches, variants } from './catalog';
import { inspectSvg } from './graphics';
import { callSupabaseMcp, type SupabaseMcp } from './supabase-mcp';

const id = z.uuid();
const name = z.string().trim().min(1).max(80).regex(/^[^\x00-\x1f]+$/);
const material = z.string().max(256).regex(/^(logos|emoji)\/[a-z\d-]+\/[a-z\d._%-]+:(original|variant-\d+|macos-light|macos-dark)$/i);
const page = z.number().int().min(0).max(10000).optional();
const file = z.object({ name, svg:z.string().min(1).max(524288) });
const webActions = new Map<string,z.ZodType>(Object.entries({
  list:z.object({}), open:z.object({id}), create:z.object({name}), rename:z.object({id,name}),
  add:z.object({id,materials:z.array(material).min(1).max(24)}), remove:z.object({id,material}),
  delete:z.object({id}), invite:z.object({id,name}), accept:z.object({code:id}), revoke:z.object({id,invite:id}),
  activity:z.object({page}), clear:z.object({}), search:z.object({query:name}),
  settings:z.object({key:z.enum(['searches','collections','library','beta']),value:z.boolean()}),
  preview:file,upload:file,files:z.object({page,query:name.optional()}),file:z.object({id}),delete_file:z.object({id}),
  support:z.object({contact:z.string().regex(/^@[a-z\d_]{5,32}$/i),message:z.string().trim().min(1).max(400),confirmed:z.literal(true)}),
}));
type Data = Record<string,unknown>;
type Entry = {material:string};
type Result = Data & {status:string; items?:Entry[]; deliveries?:Entry[]};

export function inspectUpload(source:string) {
  const size = (s:string) => new TextEncoder().encode(s).length;
  const original = size(source);
  if (original>524288 || source.includes('<![CDATA[')) throw Error('Unsupported SVG');
  inspectSvg(source);
  // Preserve whitespace in text-bearing SVGs. Re-validate exactly what will be stored.
  let svg = source.trim().replace(/^<\?xml\s[^?]*\?>\s*/,'').replace(/<!--[\s\S]*?-->/g,'');
  if (!/<(?:\w+:)?(?:text|tspan|title|desc)\b|xml:space/i.test(svg)) svg=svg.replace(/>\s+</g,'><');
  const { colors } = inspectSvg(svg);
  return {svg,original,bytes:size(svg),colors};
}

async function resolve(entry:Entry, agent:boolean) {
  const [id,variant]=entry.material.split(':');
  const asset=(await catalog(id.startsWith('logos/')?'logo':'emoji')).byId.get(id);
  const choice=asset && variants(asset).find(v=>v.id===variant);
  if (!asset || !choice) return {...entry,id,variant,unavailable:true};
  return {...entry,id,variant,name:asset.name,...(!agent && {preview:('svg' in choice && choice.svg)||choice.png})};
}

export async function workspaceCall(db:SupabaseMcp,accountId:string,op:string,data:Data,agent=true):Promise<Data> {
  const rpc=(action:string,args:Data)=>callSupabaseMcp<Result>(db,'workspace',{accountId,op:action,data:args,agent});
  if (!agent) {
    const checked=webActions.get(op)?.safeParse(data);
    if (!checked?.success) return {status:'invalid_arguments'};
    data=checked.data as Data;
  }
  if (op==='preview'||op==='upload') {
    if ((await rpc('tier',{})).tier!=='pro') return {status:'plan_required'};
    let sanitized;
    try { sanitized=inspectUpload(String(data.svg)); } catch { return {status:'invalid_svg'}; }
    if (op==='preview') return {status:'ok',...sanitized};
    return rpc(op,{name:data.name,...sanitized});
  }
  if (op==='search') {
    if ((await rpc('tier',{})).tier==='free') return {status:'plan_required'};
    const catalogs=await Promise.all([catalog('logo'),catalog('emoji')]);
    const items=matches(String(data.query),catalogs,8).flatMap(asset=>variants(asset).map(v=>({
      material:asset.id+':'+v.id,name:asset.name,variant:v.id,preview:('svg' in v && v.svg)||v.png,
    })));
    return {status:'ok',items:items.slice(0,40)};
  }
  if (op==='add') {
    const entries=data.materials as string[];
    if (entries.some(m=>!material.safeParse(m).success)) return {status:'invalid_arguments'};
    for (const m of entries) if ('unavailable' in await resolve({material:m},true)) return {status:'not_found',material:m};
  }
  const result=await rpc(op,data);
  for (const key of ['items','deliveries'] as const) {
    const entries=result[key];
    if (!entries?.length) continue;
    // Warm each catalog once, even for large selections.
    await Promise.all([...new Set(entries.map(e=>e.material.startsWith('logos/')?'logo' as const:'emoji' as const))].map(catalog));
    result[key]=await Promise.all(entries.map(e=>resolve(e,agent)));
  }
  return result;
}

export async function recordSearch(db:SupabaseMcp,accountId:string,queries:string[]) {
  // Check opt-in before transmitting any search text. The write checks again.
  const call=(op:string,data:Data)=>callSupabaseMcp<Data>(db,'workspace',{accountId,op,data});
  if ((await call('history_enabled',{})).enabled===true) await call('record',{queries});
}
