import {readLettering} from './wordmark.js';
import { load, publicUrl } from './network.js';

// Runs in the disposable page. Copy presentation to SVG attributes before the
// static allowlist strips classes and styles. Never export the document itself.
function snapshot(readLettering) {
  const selector = 'svg,img,[class*="logo" i],[id*="logo" i],[data-testid*="logo" i],[data-test-id*="logo" i],[aria-label*="logo" i],[data-framer-name*="logo" i]';
  const region = 'header,nav,[role=banner],[role=navigation],a[href],[class*="header" i],[class*="navbar" i]';
  const candidates = [];
  const parentOf = el => el.parentElement || el.getRootNode()?.host;
  const closest = (el, selector) => {
    for (let p = el; p; p = parentOf(p)) if (p.matches(selector)) return p;
  };
  // Custom headers may put all artwork in an open shadow tree.
  const roots = [document];
  const cssSlots = new Map();
  let left = 6000;
  for (const root of roots) {
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot && roots.length < 24) roots.push(el.shadowRoot);
      if (el.matches(selector) || closest(el,region)) candidates.push(el);
      if (--left <= 0) break;
    }
    if (!left) break;
  }
  function visible(el, rect) {
    const style=getComputedStyle(el);
    if (!rect.width || !rect.height || style.visibility!=='visible' || +style.opacity<.05 || rect.bottom<=0 || rect.right<=0 || rect.left>=innerWidth || rect.top>1400 ||
        el.checkVisibility?.({checkOpacity:true,checkVisibilityCSS:true,contentVisibilityAuto:true})===false) return false;
    for (let p=parentOf(el); p && p!==document.body; p=parentOf(p)) {
      const css=getComputedStyle(p), box=p.getBoundingClientRect();
      if (+css.opacity<.05 || /(hidden|clip|scroll|auto)/.test(css.overflowX) && (rect.right<=box.left || rect.left>=box.right) ||
          /(hidden|clip|scroll|auto)/.test(css.overflowY) && (rect.bottom<=box.top || rect.top>=box.bottom)) return false;
    }
    return true;
  }
  function urlOf(value) {
    // Computed URLs are absolute (including URLs relative to external CSS).
    // Quoted data URLs may contain parentheses and escaped quotes.
    const match=value?.match(/^url\((?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^"'()]+))\)$/);
    return match && (match[1] ?? match[2] ?? match[3]).replace(/\\(["'\\])/g,'$1');
  }
  function maskColor(value) {
    // Modern CSS can compute to oklch(), lab() or color(). Convert the
    // actual flat paint to sRGB, using the browser's own color management.
    if (/^rgba?\([\d., %]+\)$/.test(value)) return value;
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=1;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if (!ctx) return;
    ctx.fillStyle=value;
    ctx.fillRect(0,0,1,1);
    const [r,g,b,a]=ctx.getImageData(0,0,1,1).data;
    return a===255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a/255})`;
  }
  function cssGraphics(el, rect) {
    if (rect.top>165 || rect.left>innerWidth*.65 || !closest(el,region) && !el.matches(selector)) return [];
    const result=[];
    for (const pseudo of [null,'::before','::after']) {
      const css=getComputedStyle(el,pseudo);
      if (css.display==='none' || css.visibility!=='visible' || +css.opacity<.05 ||
          pseudo && ['none','normal'].includes(css.content)) continue;
      const mask=urlOf(css.maskImage) || urlOf(css.webkitMaskImage);
      if (css.maskImage && css.maskImage!=='none' && !mask) continue;
      const src=mask || urlOf(css.backgroundImage) || (pseudo && urlOf(css.content));
      if (!src || src.length>300000) continue;
      // A pseudo-element has its own box; only use it for lettering when
      // its bounds coincide with the host's visible box.
      const width=pseudo ? parseFloat(css.width) : rect.width;
      const height=pseudo ? parseFloat(css.height) : rect.height;
      if (!(width>=12 && width<=500 && height>=12 && height<=120 && width/height>=.55 && width/height<=14)) continue;
      const size=mask ? css.maskSize : css.backgroundSize;
      if (/(?:^|\s)0(?:px|%)(?:$|\s)/.test(size)) continue;
      const tint=mask ? maskColor(css.backgroundColor) : undefined;
      if (mask && (!tint || tint==='transparent' || /^rgba\([^)]*,\s*0\)$/.test(tint) || css.backgroundImage!=='none')) continue;
      let bounds=rect;
      if (pseudo) {
        if (css.transform!=='none' || css.position==='fixed') continue;
        if (css.position==='absolute') {
          // Only infer a positioned pseudo box when its containing block is
          // the host itself. This avoids collecting offscreen decorations.
          if (getComputedStyle(el).position==='static') continue;
          const x=parseFloat(css.left), y=parseFloat(css.top);
          if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
          bounds=new DOMRect(rect.x+x,rect.y+y,width,height);
        } else {
          const x=parseFloat(css.left)||0, y=parseFloat(css.top)||0;
          if (width>rect.width+2 || height>rect.height+2) continue;
          bounds=new DOMRect(rect.x+x,rect.y+y,width,height);
        }
        if (!visible(el,bounds) || bounds.top>165) continue;
        // Static pseudo boxes of a different size can contain uncertain
        // inline offsets; keep the source but omit them from composition.
        if (css.position!=='absolute' && (Math.abs(width-rect.width)>=2 || Math.abs(height-rect.height)>=2)) bounds=null;
      }
      result.push({src,width,height,tint,mode:css.maskMode,rect:bounds});
    }
    return result;
  }
  const container = document.createElement('div');
  const seen = new Map();
  let budget = 1000000;
  function parentCopy(el, depth) {
    if (!el || el === document.body || !depth) return container;
    if (seen.has(el)) return seen.get(el);
    const copy = document.createElement(['A','NAV','HEADER','FOOTER','DIALOG','BUTTON'].includes(el.tagName) ? el.tagName : 'div');
    for (const attr of ['class','id','role','aria-label','data-testid','data-test-id','data-framer-name','data-marker','href','title','aria-expanded','aria-haspopup','data-bs-toggle']) {
      if (el.hasAttribute(attr)) copy.setAttribute(attr,el.getAttribute(attr).slice(0,512));
    }
    parentCopy(parentOf(el),depth-1).append(copy);
    seen.set(el,copy);
    return copy;
  }
  let accepted=0, slot=0;
  for (const el of candidates) {
    if (accepted>=280 || budget<=0) break;
    if (el.parentElement?.closest('svg')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top > 1400 || !visible(el,rect)) continue;
    const graphics = ['svg','img','video'].includes(el.localName) ? [] : cssGraphics(el,rect);
    for (const graphic of graphics) {
      const copy=document.createElement('img');
      copy.setAttribute('src',graphic.src);
      copy.setAttribute('width',String(graphic.width));
      copy.setAttribute('height',String(graphic.height));
      copy.setAttribute('data-lf-css','true');
      copy.setAttribute('data-lf-slot',String(++slot));
      if (graphic.rect) {
        for (const [name,value] of Object.entries({x:graphic.rect.x,y:graphic.rect.y,w:graphic.rect.width,h:graphic.rect.height}))
          copy.setAttribute('data-lf-'+name,String(value));
      }
      if (graphic.tint) {
        copy.setAttribute('data-lf-mask',graphic.tint);
        copy.setAttribute('data-lf-mask-mode',graphic.mode);
      }
      const size=copy.outerHTML.length;
      if (size>budget || accepted>=280) break;
      budget-=size; accepted++;
      parentCopy(el,9).append(copy);
      if (graphic.rect) {
        const entries=cssSlots.get(el) || [];
        entries.push({rect:graphic.rect,slot:String(slot)});
        cssSlots.set(el,entries);
      }
    }
    if (!el.matches('svg,img')) continue;
    let copy;
    if (el.localName === 'svg') {
      if (el.querySelectorAll('*').length > 500) continue;
      copy = el.cloneNode(true);
      const selector = 'g,path,rect,ellipse,circle,line,polygon,polyline,text,stop';
      const original = [el,...el.querySelectorAll(selector)];
      [copy,...copy.querySelectorAll(selector)].forEach((shape,i)=>{
        const style = getComputedStyle(original[i]);
        for (const key of ['fill','stroke','stroke-width','stop-color']) {
          // Resolve inherited CSS variables on wrapper elements as well.
          if (['g','svg'].includes(shape.localName) && !shape.getAttribute(key)?.includes('var(')) continue;
          if (key === 'stop-color' && shape.localName !== 'stop') continue;
          if (key.startsWith('stroke') && style.stroke === 'none') continue;
          const variable = shape.getAttribute(key)?.match(/var\(\s*(--[\w-]+)\s*\)/);
          if (variable && !style.getPropertyValue(variable[1]).trim()) continue;
          const val = style.getPropertyValue(key);
          if (val && !val.includes('url(')) shape.setAttribute(key,val);
        }
      });
    } else {
      const src = el.currentSrc || el.src;
      if (!src) continue;
      copy = document.createElement('img');
      copy.src = src;
      copy.alt = el.alt || el.getAttribute('aria-label') || '';
      copy.className = el.className;
      copy.id = el.id;
      for (const name of ['data-testid','data-test-id','aria-label','title']) {
        if (el.hasAttribute(name)) copy.setAttribute(name,el.getAttribute(name).slice(0,256));
      }
    }
    // Anonymous graphics in a visible header, including custom elements.
    // Infer only one plausible horizontal asset close to the leading edge.
    for (const name of ['data-lf-header','data-lf-css','data-lf-slot','data-lf-mask','data-lf-mask-mode','data-lf-x','data-lf-y','data-lf-w','data-lf-h']) copy.removeAttribute(name);
    for (const [name,value] of Object.entries({x:rect.x,y:rect.y,w:rect.width,h:rect.height})) copy.setAttribute('data-lf-'+name,String(value));
    if (el.localName==='img') {
      copy.setAttribute('width',String(rect.width));
      copy.setAttribute('height',String(rect.height));
    }
    const leading = document.dir === 'rtl' ? innerWidth-rect.right : rect.left;
    if (rect.top>=0 && rect.top<=100 && leading>=0 && leading<innerWidth*.25 &&
        rect.width>=64 && rect.width<=360 && rect.height>=14 && rect.height<=110 &&
        rect.width/rect.height>=1.6 && rect.width/rect.height<=14 &&
        el.closest('header,nav,[role=banner],[role=navigation],a[href="/"]') &&
        !el.closest('button,[role=button]')) copy.setAttribute('data-lf-header','true');
    const size = copy.outerHTML.length;
    if (size > budget) continue;
    budget -= size; accepted++;
    parentCopy(parentOf(el),8).append(copy);
  }
  let layout;
  try { layout=readLettering(cssSlots); } catch { /* Optional lettering. */ }
  return {html:container.innerHTML.slice(0,1200000),layout};
}

// Fulfil the document from the already checked response. Only read bounded
// scripts, fonts and styles through the same public fetch adapter as the static scanner.
export async function renderPage(launch, page, request, signal) {
  signal.throwIfAborted();
  const browser = await launch();
  const close = () => browser.close().catch(()=>{});
  signal.addEventListener('abort', close, {once:true});
  try {
    signal.throwIfAborted();
    const tab = await browser.newPage();
    await tab.setViewport({width:1440,height:900});
    await tab.setBypassServiceWorker(true);
    await tab.setRequestInterception(true);
    let initial = true, remaining = 18, bytes = 6000000;
    tab.on('request', async req => {
      try {
        const url = publicUrl(req.url());
        if (!url || signal.aborted || req.method() !== 'GET') return await req.abort();
        if (initial && req.isNavigationRequest() && url.href === page.url.href) {
          initial = false;
          return await req.respond({status:200, contentType:'text/html; charset=utf-8', body:page.bytes,
            headers:{'content-security-policy':"default-src 'none'; script-src https: http: 'unsafe-inline'; style-src https: http: 'unsafe-inline'; font-src https: http: data:; img-src data:; base-uri 'self'; form-action 'none'; sandbox allow-scripts allow-same-origin"}});
        }
        const type = req.resourceType();
        if (!['stylesheet','script','font'].includes(type) || --remaining < 0 || bytes <= 0 ||
            /analytics|tagmanager|doubleclick|metrika|pixel\.|connect\.facebook/i.test(url.hostname)) return await req.abort();
        const contentType = type === 'script' ? 'application/javascript' : type === 'font' ? 'font/woff2' : 'text/css';
        // A single same-origin SPA entry may consume most of the existing
        // page budget. Keep the smaller cap for third-party scripts.
        const limit = type==='script' && url.origin===page.url.origin ? bytes : Math.min(bytes,1500000);
        const asset = await load(url, request, signal, limit, contentType + ',*/*');
        bytes -= asset.bytes.length;
        if (bytes < 0) return await req.abort();
        await req.respond({status:200, contentType, headers:{'access-control-allow-origin':'*'}, body:asset.bytes});
      } catch { await req.abort().catch(()=>{}); }
    });
    await tab.goto(page.url.href,{waitUntil:'domcontentloaded',timeout:3900}).catch(()=>{});
    await new Promise(resolve=>setTimeout(resolve,550));
    signal.throwIfAborted();
    if (initial || publicUrl(tab.url())?.href!==page.url.href) return null;
    return await tab.evaluate(`(${snapshot.toString()})(${readLettering.toString()})`);
  } finally {
    signal.removeEventListener('abort',close);
    await close();
  }
}
