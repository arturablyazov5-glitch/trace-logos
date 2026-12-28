import {placeVector} from './artwork.js';

// Runs in the disposable browser. Keep only the pixels of the lettering,
// never a screenshot of the header or arbitrary page text.
export function readLettering(cssSlots = new Map()) {
  const clean = s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const host = location.hostname.replace(/^www\./,'');
  const stem = clean(host.split('.')[0]);
  const names = new Set([clean(host), stem]);
  const aliases = new Set();
  for (const meta of document.querySelectorAll('meta[property="og:site_name"],meta[name="application-name"]')) {
    const name=clean(meta.content);
    // Site titles and even site_name can contain a tagline. Never use them
    // to extend a known name. Other scripts need a matching label on the link.
    if (meta.content.length<=36 && !/[|—:]/.test(meta.content) && !name.includes(stem) &&
        document.title.toLowerCase().startsWith(meta.content.toLowerCase())) aliases.add(name);
  }
  let checked=0;
  for (const a of document.querySelectorAll('a[href]')) {
    if (++checked>1200) break;
    const hero = /^#(?:hero|top|home)$/i.test(a.hash) && /logo/i.test(a.dataset.framerName || a.className);
    if (a.origin!==location.origin || !/^\/(?:[a-z]{2}\/?)?$/.test(a.pathname) || (a.hash && !hero) || a.search ||
      a.closest('dialog,footer,[role=menu],button,[class*="partner" i],[class*="customer" i]')) continue;
    const box=a.getBoundingClientRect();
    if (box.width<54 || box.width>490 || box.height<12 || box.height>120 || box.top<(hero ? -80 : 0) || box.top>165 ||
        box.left<0 || box.left>innerWidth*.5 || a.querySelectorAll('*').length>65) continue;
    const media=[...a.querySelectorAll('svg,img,video')].flatMap(el=>{
      const r=el.getBoundingClientRect();
      return r.width>=12 && r.height>=12 && getComputedStyle(el).opacity>.45 && el.checkVisibility?.({checkOpacity:true,checkVisibilityCSS:true})!==false ? [{el,rect:r}] : [];
    });
    for (const [el,slots] of cssSlots) {
      if (a.contains(el)) for (const slot of slots) media.push({el,...slot});
    }
    if (!media.length) continue;
    const {el:image,rect:icon,slot}=media[0];
    if (icon.width/icon.height>1.5 || icon.height/icon.width>1.5 ||
        media.some(other=>Math.abs(other.rect.x-icon.x)>2 || Math.abs(other.rect.y-icon.y)>2 || other.slot!==slot)) continue;
    const mid=icon.top+icon.height/2;
    const walker=document.createTreeWalker(a,NodeFilter.SHOW_TEXT), runs=[];
    let node;
    while ((node=walker.nextNode())) {
      const parent=node.parentElement;
      if (!node.data.trim() || parent.closest('svg,video,small,sub,sup,[hidden],[aria-hidden=true],[class*="tagline" i],[class*="slogan" i],[class*="descriptor" i],[class*="subtitle" i]')) continue;
      const style=getComputedStyle(parent);
      const range=document.createRange();
      range.selectNodeContents(node);
      const rect=range.getBoundingClientRect(), size=parseFloat(style.fontSize);
      if (rect.width<1 || rect.height<1 || +style.opacity<.15 || style.visibility!=='visible') continue;
      if (style.display!=='contents' && parent.checkVisibility?.({checkOpacity:true,checkVisibilityCSS:true})===false) continue;
      if (range.getClientRects().length!==1 || node.data.length>48 || size>72) { runs.length=0; break; }
      if (size<12 || Math.abs(rect.top+rect.height/2-mid)>Math.max(4,size*.4)) continue;
      let text=node.data.trim();
      if (!/^[\p{L}\p{M}\p{N} &.'’+_-]+$/u.test(text)) { runs.length=0; break; }
      if (style.textTransform==='uppercase') text=text.toUpperCase();
      if (style.textTransform==='lowercase') text=text.toLowerCase();
      runs.push({text,style,rect,size});
    }
    const label=clean(runs.map(r=>r.text).join(''));
    if (!runs.length || runs.length>6 || label.length<3 || label.length>36) continue;
    if (!names.has(label) && !(aliases.has(label) && clean(a.getAttribute('aria-label')||'')===label)) continue;
    if (runs.some(r=>Math.abs(r.size/runs[0].size-1)>.14 || r.rect.left<box.left-2 || r.rect.right>box.right+2 ||
        (r.rect.left<icon.right-2 && r.rect.right>icon.left+2))) continue;
    const left=Math.min(icon.left,...runs.map(r=>r.rect.left));
    const right=Math.max(icon.right,...runs.map(r=>r.rect.right));
    const pieces=[];
    for (const {text,style,rect,size} of runs) {
      // Supersample in the site's computed font and spacing, then encode
      // scanline intervals. The worker turns these into closed SVG contours.
      const scale=8, pad=2;
      const w=Math.ceil((rect.width+2*pad)*scale), h=Math.ceil((rect.height+2*pad)*scale);
      if (w*h>1600000) break;
      const canvas=document.createElement('canvas');
      canvas.width=w; canvas.height=h;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      ctx.scale(scale,scale);
      ctx.font=style.fontStyle+' '+style.fontWeight+' '+size+'px '+style.fontFamily;
      ctx.letterSpacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
      const metrics=ctx.measureText(text);
      if (!metrics.width || Math.abs(metrics.width-rect.width)>Math.max(5,rect.width*.12)) break;
      ctx.fillStyle=style.color;
      ctx.fillRect(0,0,1,1);
      const [red,green,blue,alpha]=ctx.getImageData(0,0,1,1).data;
      const fill='rgba('+[red,green,blue,alpha/255].join(',')+')';
      ctx.clearRect(0,0,1,1);
      ctx.fillStyle='#000';
      const baseline=pad+(rect.height+metrics.fontBoundingBoxAscent-metrics.fontBoundingBoxDescent)/2;
      ctx.fillText(text,pad,baseline);
      const pix=ctx.getImageData(0,0,w,h).data;
      const rows=[];
      for(let y=0;y<h;y++) {
        const row=[];
        let filled=false;
        for(let x=0;x<w;x++){
          const on=pix[(y*w+x)*4+3]>=128;
          if (on!==filled) { row.push(x);filled=on; }
        }
        if (filled) row.push(w);
        rows.push(row);
      }
      pieces.push({rows,fill,x:rect.left-left-pad,y:rect.top-box.top-pad});
    }
    if (pieces.length===runs.length) return {
      width:right-left,height:box.height,pieces,tag:slot ? 'css' : image.localName,slot,
      icon:{x:icon.left-left,y:icon.top-box.top,w:icon.width,h:icon.height},
      src:image.currentSrc || image.src || '',
      ref:image.querySelector('use')?.href?.baseVal || '',
      path:image.querySelector('path[d]')?.getAttribute('d')?.trim().slice(0,512) || ''
    };
  }
}

// Outline the exposed edges of each run, sharing adjacent scanlines.
// Simplify at subpixel tolerance to avoid stair steps along curved glyphs.
function outline(rows) {
  const stride=4096, next=new Map();
  // Two outlines can meet at a single pixel corner. Preserve both exits.
  const second=new Map();
  function edge(from,to) {
    if (next.has(from)) second.set(from,to);
    else next.set(from,to);
  }
  let prev=[], count=0;
  if (!Array.isArray(rows) || rows.length>1000) throw Error();
  for (let y=0;y<=rows.length;y++) {
    const row=rows[y]||[];
    if (!Array.isArray(row) || row.length%2 || row.length>340 ||
      row.some((x,i)=>!Number.isInteger(x) || x<0 || x>=stride || (i && x<=row[i-1]))) throw Error();
    if ((count+=row.length)>90000) throw Error();
    const base=y*stride;
    for (let j=0;j<row.length;j+=2) {
      edge(base+stride+row[j],base+row[j]);
      edge(base+row[j+1],base+stride+row[j+1]);
    }
    let i=0,j=0,x=0;
    while (i<prev.length || j<row.length) {
      const end=Math.min(prev[i]??Infinity,row[j]??Infinity);
      if ((i%2)!==(j%2)) {
        if (i%2) edge(base+end,base+x);
        else edge(base+x,base+end);
      }
      if (prev[i]===end) i++;
      if (row[j]===end) j++;
      x=end;
    }
    prev=row;
  }
  let d='', work=0;
  for (const start of next.keys()) {
    let v=start;
    const line=[];
    do {
      line.push([v%stride,Math.floor(v/stride)]);
      const to=next.get(v);
      if (second.has(v)) {
        next.delete(v);
        next.set(v,second.get(v));
        second.delete(v);
      } else next.delete(v);
      if (to===undefined) throw Error();
      v=to;
    } while (v!==start);
    if (line.length<4) continue;
    line.push(line[0]);
    const stack=[[0,line.length-1]];
    d+='M'+line[0].join(' ');
    while(stack.length) {
      const [a,b]=stack.pop();
      const [x,y]=line[a], dx=line[b][0]-x, dy=line[b][1]-y;
      let max=1.2*Math.hypot(dx,dy), split;
      for(let k=a+1;k<b;k++){
        if (++work>2400000) throw Error();
        const dist=dx||dy ? Math.abs((line[k][0]-x)*dy-(line[k][1]-y)*dx) : Math.hypot(line[k][0]-x,line[k][1]-y);
        if (dist>max) {max=dist;split=k;}
      }
      if (split) stack.push([split,b],[a,split]);
      else if (b<line.length-1) d+='L'+line[b].join(' ');
    }
    d+='Z';
  }
  if (!d || d.length>160000) throw Error();
  return d;
}

// Do not attach the first square image on a page to the detected text.
// The file, sprite reference or SVG geometry must belong to this exact slot.
export function letteringMark(layout,marks) {
  if (layout.tag==='css') return marks.find(i=>i.slots?.includes(layout.slot));
  if (layout.tag==='img') return marks.find(i=>i.url && i.url===layout.src);
  if (layout.tag==='video' && /logo|brand|mark/i.test(layout.src)) {
    const versions=marks.filter(i=>i.source==='schema');
    if (versions.length && versions.every(i=>i.data===versions[0].data)) return versions[0];
    return;
  }
  if (layout.tag!=='svg') return;
  return marks.find(i=>{
    if (i.source!=='inline' || i.format!=='svg') return false;
    if (layout.ref) return /^#[\w.:-]+$/.test(layout.ref) && i.data.includes(' id="'+layout.ref.slice(1)+'"');
    return layout.path && i.data.match(/<path\b[^>]*? d="([^"]+)"/)?.[1]?.slice(0,512)===layout.path;
  });
}

export function composeLettering(layout,mark) {
  if (!layout || !mark) return;
  const {width,height,pieces,icon}=layout;
  if (!Array.isArray(pieces) || !pieces.length || pieces.length>6 ||
      ![width,height,icon.x,icon.y,icon.w,icon.h].every(Number.isFinite) ||
      width<54 || width>500 || height<12 || height>120 || width/height<1.5 ||
      icon.w<12 || icon.h<12 || icon.x < -2 || icon.y < -2 || icon.x+icon.w>width+2 || icon.y+icon.h>height+2) return;
  const bounds='x="'+icon.x+'" y="'+icon.y+'" width="'+icon.w+'" height="'+icon.h+'"';
  let art;
  if (mark.format==='svg') {
    art=placeVector(mark,'mark',icon.x,icon.y,icon.w,icon.h);
  } else if (['png','webp','jpg'].includes(mark.format) && mark.data.length<500000) {
    art='<image '+bounds+' href="data:image/'+(mark.format==='jpg'?'jpeg':mark.format)+';base64,'+mark.data+'"/>';
  } else return;
  for (const {rows,x,y,fill} of pieces) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x)>500 || Math.abs(y)>120 ||
        !/^(?:#[a-f0-9]{6}|rgba?\([\d., ]+\))$/i.test(fill)) return;
    art+='<path fill="'+fill+'" fill-rule="evenodd" transform="translate('+x+' '+y+') scale(.125)" d="'+outline(rows)+'"/>';
  }
  const data='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+art+'</svg>';
  return {format:'svg',width,height,data,source:mark.format==='svg' && mark.source!=='mixed'?'outlined':'mixed',score:85};
}
