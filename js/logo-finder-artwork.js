// Inspect the actual artwork bounds, without treating transparent padding as ink.
export function inspectPixels(pixels,width,height) {
  let light=0, ink=0, paper=0, shadow=0, varied=false;
  // A solid badge can outweigh a long, thin wordmark by area. For wide
  // artwork give each painted column a vote, ignoring transparent gaps.
  const columns = width > height*2 ? new Float32Array(width) : null;
  const corners=[0,(width-1)*4,(height-1)*width*4,(width*height-1)*4];
  const close=(a,b,tolerance)=>[0,1,2,3].every(c=>Math.abs(pixels[a+c]-pixels[b+c])<=tolerance);
  const background=corners.every(i=>close(i,0,8));
  let left=width, right=-1, top=height, bottom=-1;
  let alphaLeft=width, alphaRight=-1, alphaTop=height, alphaBottom=-1, opaque=0;
  let firstInk=-1, monochrome=true;
  for (let i=0; i<pixels.length; i+=4) {
    const alpha=pixels[i+3];
    if (!varied) {
      for (let c=0; c<4; c++) if (Math.abs(pixels[i+c]-pixels[c])>2) varied=true;
    }
    if (alpha<32) continue;
    ink+=alpha;
    if (alpha>=128) {
      const x=(i/4)%width, y=Math.floor(i/(4*width));
      alphaLeft=Math.min(alphaLeft,x); alphaRight=Math.max(alphaRight,x);
      alphaTop=Math.min(alphaTop,y); alphaBottom=Math.max(alphaBottom,y);
      opaque++;
      if (firstInk<0) firstInk=i;
      else if ([0,1,2].some(c=>Math.abs(pixels[firstInk+c]-pixels[i+c])>10)) monochrome=false;
    }
    if (!background || !close(i,0,12)) {
      const x=(i/4)%width, y=Math.floor(i/(4*width));
      left=Math.min(left,x); right=Math.max(right,x);
      top=Math.min(top,y); bottom=Math.max(bottom,y);
    }
    const bright = .213*pixels[i]+.715*pixels[i+1]+.072*pixels[i+2]>176;
    if (bright) light+=alpha;
    if (columns) {
      if (Math.min(pixels[i],pixels[i+1],pixels[i+2])>225) paper+=alpha;
      if (Math.max(pixels[i],pixels[i+1],pixels[i+2])<65) shadow+=alpha;
    }
    if (columns) columns[(i/4)%width] += bright ? alpha : -alpha;
  }
  const aw=alphaRight-alphaLeft+1, ah=alphaBottom-alphaTop+1;
  let simpleTile=false;
  if (monochrome && opaque>0 && aw/ah>=.75 && aw/ah<=1.33) {
    let mismatch=0;
    for (let y=alphaTop;y<=alphaBottom;y++) for (let x=alphaLeft;x<=alphaRight;x++) {
      const dx=(x-alphaLeft+.5-aw/2)/(aw/2), dy=(y-alphaTop+.5-ah/2)/(ah/2);
      if ((dx*dx+dy*dy<=1)!==(pixels[(y*width+x)*4+3]>=128)) mismatch++;
    }
    simpleTile=opaque/(aw*ah)>.93 || mismatch/(aw*ah)<.035;
  }
  let dark = light>ink*.42;
  if (columns) {
    let votes=0;
    for (const column of columns) {
      votes += Math.sign(column);
    }
    // A dense, bright emblem can cover most of the ink even when the
    // lettering spans more columns. Use area only to break an exact tie.
    if (votes) dark = votes>0;
    // A long coloured flourish can outvote shorter white or black lettering.
    // Prioritize text that would disappear on the checkerboard.
    if (paper>ink*.18 && shadow<ink*.02) dark=true;
    if (shadow>ink*.18 && paper<ink*.02) dark=false;
  }
  return {visible:ink>0 && varied,dark,simpleTile,
    contentRatio:right>=left && bottom>=top ? (right-left+1)/(bottom-top+1) : 0};
}

// A wide signature on a square raster/vector artboard is often a wordmark.
// Declared favicons and explicitly labelled brand marks retain their role.
export function previewKind(item) {
  if (item.kind==='mark' && item.source!=='icon' && item.kindHint!=='mark' &&
      item.width/item.height<=1.4 && item.contentRatio>2.3) return 'full';
  return item.kind;
}

// A small low-pass signature compensates for subpixel rasterization and
// padding differences while keeping the alpha geometry and actual ink colour.
function signature(pixels) {
  const side=Math.sqrt(pixels.length/4);
  if (!Number.isInteger(side)) return;
  let left=side, right=-1, top=side, bottom=-1, ink=0;
  const colour=[0,0,0];
  for (let y=0;y<side;y++) for (let x=0;x<side;x++) {
    const offset=(y*side+x)*4, alpha=pixels[offset+3];
    if (alpha<32) continue;
    left=Math.min(left,x); right=Math.max(right,x); top=Math.min(top,y); bottom=Math.max(bottom,y);
    ink+=alpha;
    for (let c=0;c<3;c++) colour[c]+=pixels[offset+c]*alpha;
  }
  if (!ink) return;
  const w=right-left+1, h=bottom-top+1, cols=48, rows=16;
  const samples=new Float32Array(cols*rows*4);
  for (let y=0;y<rows;y++) for (let x=0;x<cols;x++) {
    const target=(y*cols+x)*4;
    for (const dy of [-.65,0,.65]) for (const dx of [-.65,0,.65]) {
      const sx=Math.max(0,Math.min(side-1,Math.floor(left+(x+.5+dx)*w/cols)));
      const sy=Math.max(0,Math.min(side-1,Math.floor(top+(y+.5+dy)*h/rows)));
      const offset=(sy*side+sx)*4, alpha=pixels[offset+3]/255;
      samples[target+3]+=alpha/9;
      for (let c=0;c<3;c++) samples[target+c]+=pixels[offset+c]*alpha/(255*9);
    }
  }
  return {samples,ratio:w/h,colour:colour.map(c=>c/(ink*255))};
}

function similarSignature(a,b) {
  if (!a || !b || Math.abs(a.ratio/b.ratio-1)>.08 || a.colour.some((c,i)=>Math.abs(c-b.colour[i])>.035)) return false;
  let area=0,difference=0,sa=0,sb=0,saa=0,sbb=0,sab=0;
  const count=a.samples.length/4;
  for (let i=0;i<a.samples.length;i+=4) {
    const x=a.samples[i+3],y=b.samples[i+3];
    area+=Math.max(x,y); difference+=Math.abs(x-y);
    for (let c=0;c<3;c++) difference+=Math.abs(a.samples[i+c]-b.samples[i+c])/3;
    sa+=x; sb+=y; saa+=x*x; sbb+=y*y; sab+=x*y;
  }
  const variance=Math.sqrt((saa-sa*sa/count)*(sbb-sb*sb/count));
  const correlation=variance>0 ? (sab-sa*sb/count)/variance : 0;
  return area>0 && difference/area<.18 && correlation>.985;
}

// Compare canvases of identical dimensions with premultiplied colours. A small
// rasterization or rounding difference must not produce another variant.
export function distinct(items, retained = 0) {
  const signatures=new Map();
  function getSignature(item) {
    if (!signatures.has(item)) signatures.set(item,signature(item.pixels));
    return signatures.get(item);
  }
  function same(a,b) {
    if ((a.format!==b.format && a.source!=='catalog' && b.source!=='catalog') || !a.pixels || a.pixels.length!==b.pixels?.length ||
        Math.abs(a.width*b.height/(a.height*b.width)-1)>.03) return false;
    let difference=0, area=0;
    for (let i=0; i<a.pixels.length; i+=4) {
      const alpha=a.pixels[i+3], beta=b.pixels[i+3];
      area+=Math.max(alpha,beta);
      difference+=Math.abs(alpha-beta);
      for (let c=i;c<i+3;c++) difference+=Math.abs(a.pixels[c]*alpha-b.pixels[c]*beta)/765;
    }
    return area>0 && (difference/area<.045 || similarSignature(getSignature(a),getSignature(b)));
  }
  const unique=[];
  const detailed=items.some(item=>!item.simpleTile && item.visible!==false);
  for (const item of items) {
    // A flat monochrome favicon tile is often a mask/placeholder. Only
    // suppress it when the site supplies a more informative alternative.
    if (item.source==='icon' && item.simpleTile && detailed) continue;
    const index=unique.findIndex(other=>same(item,other));
    if (index<0) unique.push(item);
    else if (index >= retained && unique[index].source!=='catalog' && item.format!=='svg' && item.width>unique[index].width) unique[index]=item;
  }
  return unique;
}
