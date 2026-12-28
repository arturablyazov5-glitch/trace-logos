import { parseDocument } from 'htmlparser2';
import { imageSize } from 'image-size';
import { Buffer } from 'node:buffer';

const names = list => new Map(list.split(' ').map(name => [name.toLowerCase(), name]));
const tags = names('svg g defs path rect circle ellipse line polyline polygon linearGradient radialGradient stop clipPath mask pattern image symbol use title text tspan');
const attrs = names('id viewBox preserveAspectRatio d points x y dx dy x1 y1 x2 y2 cx cy r rx ry fx fy width height transform fill fill-rule fill-opacity stroke stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-width stroke-miterlimit stroke-opacity opacity clip-rule gradientUnits gradientTransform spreadMethod stop-color stop-opacity offset clip-path clipPathUnits mask maskUnits maskContentUnits mask-type patternUnits patternContentUnits patternTransform color display visibility font-size font-weight font-family text-anchor href');
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

// Retain simple exported Illustrator and icon-library paint rules without
// embedding any CSS. Resolve only flat selectors and literal CSS colors.
// The same attribute allowlist below also checks every resolved value.
export function paintRules(styles, colors = new Map()) {
  const rules = new Map();
  for (const style of styles) {
    const css=style.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/\/\*[\s\S]*?\*\//g,'');
    // Ignore nested at-rules. Applying their inner selectors unconditionally
    // would combine the light and dark states of theme-aware SVG icons.
    let depth=0, start=0, open=0;
    for (let i=0;i<css.length;i++) {
      if (css[i]==='{') { if (depth++===0) open=i; }
      if (css[i]!=='}' || depth===0 || --depth!==0) continue;
      const selectors=css.slice(start,open).trim(), body=css.slice(open+1,i);
      start=i+1;
      if (selectors.startsWith('@') || body.includes('{')) continue;
      if (!body || selectors.length > 256 || body.length > 2000 || !/fill|stroke|stop-color|opacity|display|visibility/i.test(body)) continue;
      for (const sel of selectors.split(',')) {
        const selector=sel.trim();
        const name = /^[.#][\w-]+$/.test(selector) || tags.has(selector.toLowerCase()) ? selector : undefined;
        if (!name || rules.size > 2000) continue;
        const resolved = body.replace(/var\((--[\w-]+)\)/g,(expr,key)=>colors.get(key)||expr);
        rules.set(name,[rules.get(name),resolved].filter(Boolean).join(';'));
      }
    }
  }
  return rules;
}

// Rebuild a static SVG from geometry and paint only. No raw tags, CSS, events,
// animation, foreign namespaces or external references reach downloads.
// Validated inline raster images are retained as mixed artwork.
export function vector(svg, symbols = new Map(), rules = new Map(), colors = new Map(), maxSize = 300000) {
  const box = svg.attribs.viewbox?.trim().split(/[\s,]+/).map(Number);
  const [, , width, height] = box?.length === 4 && box.every(Number.isFinite) ? box
    : [0, 0, parseFloat(svg.attribs.width), parseFloat(svg.attribs.height)];
  if (!(width > 0 && height > 0 && width <= 65536 && height <= 65536)) return;
  const styles = [...svg.children,...svg.children.filter(n=>n.name==='defs').flatMap(n=>n.children)]
    .filter(n=>n.name==='style').map(n=>n.children[0]?.data || '');
  if (styles.length) {
    colors = new Map(colors);
    for (const style of styles) for (const match of style.matchAll(/(--[\w-]{1,100})\s*:\s*(#[a-f\d]{3,8})\b/ig)) {
      if (!colors.has(match[1])) colors.set(match[1],match[2]);
    }
    rules = new Map([...rules,...paintRules(styles,colors)]);
  }
  let count = 0, shapes = 0, unresolved = false, mixed = false;
  function render(node, depth, hidden = false, inherited = {}) {
    if (++count > 3000 || depth > 40) throw Error('complex');
    const tag = tags.get(node.name);
    if (!tag) return '';
    hidden ||= /^(defs|mask|clipPath|symbol)$/.test(tag);
    const props = new Map();
    function set(key, value) {
      const attr = attrs.get(key === 'xlink:href' ? 'href' : key);
      if (!attr || !value || /[\\<>\x00-\x08]/.test(value)) return;
      if (value.length > (attr==='d' || tag==='image' && attr==='href' ? maxSize : 200000)) {
        if (attr==='d') throw Error('complex');
        return;
      }
      if ((attr==='fill' || attr==='stroke') && value.startsWith('var(')) {
        const match=value.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(#[\da-f]{3,8}|[a-z]+))?\s*\)$/i);
        const nested=value.match(/^var\(\s*(--[\w-]+)\s*,\s*var\(\s*(--[\w-]+)\s*(?:,\s*(#[\da-f]{3,8}|[a-z]+))?\s*\)\s*\)$/i);
        const paint=match ? colors.get(match[1]) || match[2]
          : nested && (colors.get(nested[1]) || colors.get(nested[2]) || nested[3]);
        if (!paint) { unresolved=true; return; }
        value=paint;
      }
      if (attr === 'display' && !/^(?:none|inline|block|inherit)$/.test(value)) return;
      if (attr === 'visibility' && !/^(?:hidden|visible|collapse|inherit)$/.test(value)) return;
      if (attr === 'stroke-width' && !/^[\d.]+(?:px|%)?$/.test(value)) return;
      if (attr === 'mask-type' && !/^(?:alpha|luminance)$/.test(value)) return;
      if (attr === 'fill-rule' && !/^(?:evenodd|nonzero)$/.test(value)) return;
      if (attr === 'href' && !/^#[\w.:/-]+$/.test(value)) {
        if (tag!=='image') return;
        const embedded=value.match(/^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/]+={0,2})$/i);
        if (!embedded) return;
        try {
          const bytes=Buffer.from(embedded[2],'base64');
          const {type,width,height}=imageSize(bytes);
          if (type!==(embedded[1].toLowerCase()==='jpeg'?'jpg':embedded[1].toLowerCase()) || !(width>0 && height>0) || width*height>16777216) return;
          mixed=true;
        } catch { return; }
      }
      if (['fill','stroke','clip-path','mask','color','stop-color'].includes(attr)
          && !/^(?:url\(\s*#[\w.:-]+\s*\)|#[\da-f]{3,8}|[a-z]+|(?:rgba?|hsla?)\([\d.,%\s/+-]+\))$/i.test(value)) return;
      props.set(attr, value);
    }
    for (const [k,v] of Object.entries(node.attribs)) set(k,v.trim());
    const declared = [rules.get(node.name), ...(node.attribs.class || '').split(/\s+/).slice(0,20).map(c=>rules.get('.'+c)), rules.get('#'+node.attribs.id), node.attribs.style].filter(Boolean);
    for (const pair of declared.join(';').split(';')) {
      const colon = pair.indexOf(':');
      if (colon < 0) continue;
      const k = pair.slice(0,colon).trim(), v = pair.slice(colon+1).trim();
      if (/^(?:fill|fill-opacity|stroke|stroke-width|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-dasharray|stroke-dashoffset|fill-rule|clip-rule|color|opacity|stop-color|stop-opacity|display|visibility|mask-type)$/.test(k)) set(k,v.replace(/\s*!important\s*$/i,'').trim());
    }
    if (depth === 0) {
      props.set('xmlns','http://www.w3.org/2000/svg');
      props.set('viewBox',box?.length === 4 && box.every(Number.isFinite) ? box.join(' ') : '0 0 '+width+' '+height);
      props.set('width',String(width));
      props.set('height',String(height));
    }
    hidden ||= props.get('display')==='none' || props.get('visibility')==='hidden' || props.get('visibility')==='collapse' || parseFloat(props.get('opacity'))===0;
    const paint = {...inherited};
    for (const attr of ['fill','stroke','fill-opacity','stroke-opacity']) {
      if (props.has(attr) && props.get(attr)!=='inherit') paint[attr]=props.get(attr);
    }
    if (tag === 'use') {
      const target = symbols.get(props.get('href')?.slice(1));
      if (target) {
        const x=parseFloat(props.get('x')) || 0, y=parseFloat(props.get('y')) || 0;
        const transform=[props.get('transform'),'translate('+x+' '+y+')'].filter(Boolean).join(' ');
        // Chromium ignores a group directly inside clipPath. Inline only
        // basic geometry through the same attribute allowlist as other shapes.
        if (node.parent?.name==='clippath' && /^(?:rect|path|circle|ellipse|line|polygon|polyline)$/.test(target.name)) {
          const attribs={...target.attribs,transform:[transform,target.attribs.transform].filter(Boolean).join(' ')};
          delete attribs.id;
          if (props.has('clip-rule')) attribs['clip-rule']=props.get('clip-rule');
          return render({...target,attribs},depth+1,true,paint);
        }
        const inner = render(target.name==='symbol' ? {...target,name:'svg'} : target,depth+1,hidden,paint);
        props.delete('href'); props.delete('x'); props.delete('y'); props.delete('width'); props.delete('height'); props.set('transform',transform);
        const group=[...props].map(([key,value])=>' '+key+'="'+escape(value)+'"').join('');
        return '<g'+group+'>'+inner+'</g>';
      }
    }
    if (tag==='image' && !props.get('href')?.startsWith('data:image/')) return '';
    if (!hidden && tag==='image') shapes++;
    const visiblePaint = (value, opacity) => !/^(?:none|transparent)$/i.test(value) && parseFloat(opacity)!==0;
    if (!hidden && /^(path|rect|circle|ellipse|line|polyline|polygon|text)$/.test(tag) &&
        (tag!=='line' && visiblePaint(paint.fill || 'black',paint['fill-opacity']) || visiblePaint(paint.stroke || 'none',paint['stroke-opacity']))) shapes++;
    let out = '<'+tag;
    for (const [k,v] of props) out += ' '+k+'="'+escape(v)+'"';
    out += '>';
    for (const child of node.children) {
      if (child.type === 'text' && ['text','tspan','title'].includes(tag)) out += escape(child.data);
      else if (child.name) out += render(child,depth+1,hidden,paint);
    }
    return out+'</'+tag+'>';
  }
  const data = render(svg,0);
  if (!shapes || unresolved || data.length > maxSize) return;
  // A fill-less outline with no paint after sanitisation needs computed CSS.
  if (/^<svg [^>]*fill="none"/.test(data) && !/ (?:fill|stroke)="(?!none"|transparent")/.test(data)) return;
  if (shapes === 3 && (data.match(/<rect /g)||[]).length === 3 && width/height < 1.5) {
    const bars = node => node.name === 'rect' && parseFloat(node.attribs.width) >= width*.8 && parseFloat(node.attribs.height) <= height*.26;
    if (svg.children.filter(bars).length === 3) return;
  }
  return {format:'svg', width, height, data,...(mixed && {source:'mixed'})};
}

// Vector exporters honor group transforms but may ignore nested viewports.
// Both inputs have already passed vector(). Keep presentation attributes and
// give each part a separate set of IDs for gradients, masks and clip paths.
export function placeVector(image, prefix, x, y, w, h) {
  const opening = image.data.match(/^<svg ([^>]+)>/);
  const [left,top,width,height] = opening[1].match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const scale = Math.min(w/width, h/height);
  const tx = x+(w-scale*width)/2-scale*left, ty = y+(h-scale*height)/2-scale*top;
  const attrs = (' '+opening[1]).replace(/ (?:xmlns|viewBox|preserveAspectRatio|x|y|width|height)="[^"]*"/g,'');
  const body = ('<g'+attrs+'>'+image.data.slice(opening[0].length,-6)+'</g>')
    .replace(/( id="| href="#|url\(\s*#)([\w.:-]+)/g,'$1'+prefix+'-$2');
  return '<g transform="translate('+tx+' '+ty+') scale('+scale+')">'+body+'</g>';
}

// A CSS mask uses the alpha (or explicit luminance) of the original artwork.
// Keep the geometry, holes and opacity in a vector mask over the computed paint.
export function paintMask(image, tint, mode) {
  if (!/^rgba?\([\d., %]+\)$/i.test(tint)) return;
  const raster=['png','jpg','webp'].includes(image.format);
  if (image.format!=='svg' && !raster) return;
  const {width,height}=image;
  const bounds='x="0" y="0" width="'+width+'" height="'+height+'"';
  const art=raster ? '<image '+bounds+' href="data:image/'+(image.format==='jpg'?'jpeg':image.format)+';base64,'+image.data+'"/>'
    : placeVector(image,'shape',0,0,width,height);
  return {...image,format:'svg',...(raster && {source:'mixed'}),data:'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+
    '<defs><mask id="paint-mask" maskUnits="userSpaceOnUse" mask-type="'+(mode==='luminance'?'luminance':'alpha')+'" '+bounds+'>'+art+'</mask></defs>'+
    '<rect '+bounds+' fill="'+tint+'" mask="url(#paint-mask)"/></svg>'};
}

// Adjacent mark and wordmark in a single brand link.
export function combine(mark, word, boxes) {
  if (boxes) {
    const [[x,y,w,h],[wx,wy,ww,wh]]=boxes;
    const left=Math.min(x,wx), top=Math.min(y,wy);
    const width=Math.max(x+w,wx+ww)-left, height=Math.max(y+h,wy+wh)-top;
    const icon=placeVector(mark,'mark',x-left,y-top,w,h);
    const text=placeVector(word,'word',wx-left,wy-top,ww,wh);
    return {format:'svg',width,height,data:'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+icon+text+'</svg>'};
  }
  const height = mark.height;
  // A large viewBox is often the artboard of an animated icon. Normalize
  // it to the adjacent lettering without stretching either part.
  const aspect = word.width / word.height;
  const fraction = aspect > 8 ? .36 : aspect > 4.5 && height > word.height*1.6 ? .54 : mark.width / height > 1.4 ? .46 : 1;
  const textHeight = height * fraction;
  const x = mark.width + height * 0.2, w = aspect * textHeight;
  const width = Math.round((x+w)*100)/100;
  const icon = placeVector(mark,'mark',0,0,mark.width,height);
  const text = placeVector(word,'word',x,(height-textHeight)/2,w,textHeight);
  return {format:'svg', width, height,
    data:'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+icon+text+'</svg>'};
}

// A very wide two-theme SVG can contain two copies side by side.
// Require repeated geometry at the same vertical offset, not just a wide
// aspect ratio. Keep all gradients and masks, crop via the viewBox.
export function themeStrip(image) {
  if (image.format!=='svg' || image.width/image.height < 14 || image.width/image.height>28) return;
  const paths = [...image.data.matchAll(/<path [^>]*?\bd="M([\d.]+)[ ,]([\d.]+)([^"]+)"/g)];
  const first=paths[0];
  if (!first || first[3].length<40) return;
  const match=paths.slice(1).find(p=>Math.abs(+p[2]-first[2])<.1 &&
    Math.abs((p[1]-first[1])/image.width-.5)<.035 &&
    p[3].replace(/[\d. ,\-]+/g,'')===first[3].replace(/[\d. ,\-]+/g,''));
  if (!match) return;
  const offset=Math.round(+match[1]-first[1]), width=image.width-offset;
  if (width>offset || width<image.height) return;
  return [offset,0].map(x=>({...image,width,data:image.data
    .replace(/ viewBox="[^"]+"/,' viewBox="'+x+' 0 '+width+' '+image.height+'"')
    .replace(/ width="[^"]+"/,' width="'+width+'"')}));
}

export function decodeImage(bytes, fragment, viewport = {}, maxSize = 300000) {
  const head = new TextDecoder().decode(bytes.subarray(0,1500));
  if (/^(?:\s|<\?xml[^>]+>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>)*<svg[\s>]/i.test(head)) {
    const doc = parseDocument(new TextDecoder().decode(bytes));
    const root = doc.children.find(n => n.name === 'svg');
    if (!root) return;
    const symbols = new Map();
    let target;
    const stack = [root];
    while (stack.length) {
      const node = stack.pop();
      if (node.attribs?.id) {
        if (tags.has(node.name) && node.name!=='svg') symbols.set(node.attribs.id,node);
        if (node.attribs.id === fragment) target = node;
      }
      for (const child of node.children || []) stack.push(child);
    }
    if (!fragment || target===root) return vector(root,symbols,new Map(),new Map(),maxSize);
    if (target?.name==='view' && target.attribs.viewbox) return vector({...root,attribs:{...root.attribs,viewbox:target.attribs.viewbox}},symbols,new Map(),new Map(),maxSize);
    if (!target || !/^(?:symbol|svg|g|path|rect|circle|ellipse|polygon|polyline)$/.test(target.name)) return;
    // Retain root definitions and style rules when a fragment references them.
    const definitions=root.children.filter(n=>n.name==='style' || n.name==='defs');
    const nestedViewport=target.name==='symbol' || target.name==='svg';
    const dimensions={...Object.fromEntries(Object.entries(viewport).filter(([,v])=>v)),...root.attribs};
    return vector({...root,attribs:nestedViewport ? {...dimensions,...target.attribs} : dimensions,
      children:[...definitions,...(nestedViewport ? target.children : [target])]},symbols,new Map(),new Map(),maxSize);
  }
  const {type, width, height} = imageSize(bytes);
  if (!['png','jpg','webp','ico','gif'].includes(type) || width*height > 16777216) return;
  return {format:type, width, height, data:Buffer.from(bytes).toString('base64')};
}
