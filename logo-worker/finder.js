import {composeLettering,letteringMark} from './wordmark.js';
import { pagePriority, sitemapPage } from './sitemap.js';
import { parseDocument } from 'htmlparser2';
import { getDomain } from 'tldts';
import { Buffer } from 'node:buffer';
import { load, publicUrl } from './network.js';
import { assetLoader, completeImage } from './asset-recovery.js';
import { pageState } from './page-state.js';
import { vector, combine, decodeImage, paintRules, themeStrip, paintMask } from './artwork.js';

const normalized = host => host.replace(/^www\./,'').replace(/^(?:ru|en|de|es|fr|it|nl|uk|ja|ko|pt|pl|tr|br|zh|mobile|m|[a-z]{2}-[a-z]{2})\.(?=[^.]+\.)/,'');
const decode = bytes => new TextDecoder().decode(bytes);
const logo = /logo(?!ut)|wordmark|brand[-_]?mark|logotype|логотип/i;
const exclude = /(?:^|[-_ /])(?:hero|promo|tile|campaign)[-_ /]|partners?|sponsors?|(?:^|[-_ /])(?:integrations|trusted-by|our-work|portfolio|testimonials|vendors|feature-grid|full-card-link|feature-block)(?:$|[-_ /])|payment|clients?|customers?|social[-_]|app[-_]?store|play[-_]?store|google[-_]?play|advert|banner|reviews?|captcha|slider|carousel|avatar|download[-_]app/i;
// Rating widgets often have the same proportions and position as a wordmark.
const ratingBadge = /(?:^|[\s/_.#-])(?:ratings?|star[-_]?score|reviews?[-_]?badge|рейтинг|отзывы)(?:$|[\s/_.:-])|(?:оценка|rated|score)\s*[:–-]?\s*\d|[★⭐]\s*\d/i;
// Concrete non-brand UI roles and stock placeholder filenames.
const decoration = /(?:^|[\s/_.#-])(?:age(?:[-_]?(?:limit|rating|badge))?|checkerboard|skeleton|not[-_]optimized|ar[-_]icon|language[-_]switch(?:er)?|lang[-_]switch(?:er)?|play[-_]button|wordpress[-_]logo|w-logo-blue|(?:ny|new[-_]?year|christmas|holiday|seasonal)[-_](?:logo[-_])?badge)(?:$|[\s/_.#-])/i;
// Advertising disclosures and device mockups can sit inside the header
// and have the same aspect ratio as a wordmark.
const nonBrand = /(?:^|[\s/_.#-])(?:adv?[-_]?(?:mark|label|disclaimer)|реклам(?:а|ный|ная)|(?:laptop|tablet|phone|device|screen)[-_ ](?:with[-_ ])?(?:overlay|mockup)|mockup)(?:$|[\s/_.#-])/i;
const languageIcon = /^(?:lang|language)[-_][a-z]{2}(?:[-_][a-z]{2,4})?\.(?:png|svg|gif|webp)$/i;
const artworkKind = label => {
  if (/(?:logo|brand)[-_ ]?(?:icon|mark|symbol|mini)|(?:mini|short)[-_ ]?logo|logomark|(?:symbol|icon)[-_ ]?only|no[-_]?type/i.test(label)) return 'mark';
  if (/wordmark|(?:full|horizontal|vertical)[-_ ]?logo|logo[-_ ]?(?:full|text|horizontal|vertical)/i.test(label)) return 'full';
};
const hints = node => {
  const a = node.attribs;
  return [a.class,a.id,a.alt,a['aria-label'],a.title,a['data-testid'],a['data-test-id'],a['data-marker'],a['data-framer-name'],a['data-icon-name'],a.itemprop].join(' ');
};

// Zero Block images have no semantic header. Only consider an early,
// left-aligned logo-sized image, not every image on a Tilda page.
function positionedLogo(node, src) {
  if (!/\btn-atom__img\b/.test(node.attribs.class) || !/\.(?:svg|png|webp)(?:[?#]|$)/i.test(src)) return false;
  const box = node.parent?.parent?.attribs;
  if (box?.['data-elem-type'] !== 'image') return false;
  const [x,y,w,h] = ['left','top','width','height'].map(key=>Number(box['data-field-'+key+'-value']));
  return x>=0 && x<=240 && y>=0 && y<=90 && w>=32 && w<=340 && h>=15 && h<=110 &&
    w/h>=.8 && w/h<=14 && (w/h>=1.15 || logo.test(src));
}

// Distinguish a link back to the site from local controls and partner strips.
const uiControl = /(?:^|[-_ /])(?:hamburger|burger|menu[-_]?(?:open|toggle|button|icon)|меню|nav[-_]toggle|basket|search[-_]button|shopping[-_]cart)(?:$|[-_ /])/i;
const homePath = /^\/(?:(?:en|es|fr|de|it|pt|nl|uk|ru|ja|ko|pl|tr|br|zh|ar|sv|no|da|fi|he|cs|hu|id|vi|th|hi)(?:-[a-z]{2})?\/?)?$/i;
const genericLogo = /^(?:logo|logotype|wordmark)(?:[-_.](?:\d+|light|dark|white|black|full|horizontal|vertical|mobile|desktop|[a-f0-9]{6,}))*\.(?:svg|webp|png|jpe?g|gif)$/i;

function context(node, url, src, positioned = false, firstHeader, cssGraphic = false, placement = {}) {
  const path = src.split('?')[0];
  if (/(?:^|[/._ -])(?:lqip|placeholder|spacer|pixel|blurred)(?:$|[/._ -])/i.test(path+' '+node.attribs.class)) return;
  // Some CMSs serve every asset through /thumb/, even the original SVG.
  // Keep rejecting thumbnail filenames/classes and anonymous gallery assets.
  const thumb = /(?:^|[/._ -])thumb(?:nail)?(?:$|[/._ -])/i;
  if (thumb.test(path.split('/').pop()+' '+node.attribs.class)) return;
  const resized = thumb.test(path);
  if (node.attribs.alt?.length > 100 && !logo.test(src)) return;
  let header = false, home = false, footer = false, linked = false, sectionHeader = false, sectionHome = false;
  const title = node.children.find(n=>n.name === 'title')?.children[0]?.data || '';
  const file = src.startsWith('data:') ? '' : src.split('?')[0].split('/').pop().slice(0,200);
  const own = hints(node)+' '+title+' '+file;
  if (ratingBadge.test(own) || decoration.test(own) || nonBrand.test(own)) return;
  const brand = normalized(url.hostname).split('.')[0];
  const named = brand.length > 2 && own.toLowerCase().includes(brand);
  const exact = [title,node.attribs.alt,node.attribs['aria-label']].some(s=>s?.trim().toLowerCase()===brand);
  const stem = brand.split('-')[0];
  const brandFile = stem.length>=3 && file.toLowerCase().includes(stem);
  const credit = node.parent?.children?.some(n=>n.type==='text' &&
    /(?:powered by|hosted by|deployed on|sponsored by|built with|разработано|работает на)\s*$/i.test(n.data.trim()));
  if (credit && !named) return;
  let labels = own, wrappedHome = false;
  for (let p = node.parent, i = 0; p?.attribs && i < 10; p = p.parent, i++) {
    if (p.name === 'svg' || p.name === 'symbol' || p.name === 'template') return;
    if (p.name === 'a') {
      const href = p.attribs.href?.trim();
      if (href && /^[a-z][\w+.-]*:/i.test(href) && !/^https?:/i.test(href)) return;
      const target = publicUrl(href,url);
      const brandLink = logo.test(own+' '+hints(p));
      // CMS link blocks can contain an explicit logo wrapper even when both
      // the anchor and its image have generated, non-descriptive attributes.
      const nestedBrand = node.name === 'img' && !brandLink && logo.test(labels);
      const namedHome = /^\/(?:main|home)\/?$/i.test(target?.pathname);
      wrappedHome = nestedBrand && namedHome;
      const parentHome = positioned && brandLink && target?.pathname==='/' &&
        target.hostname.replace(/^www\./,'')===parentDomain(url) &&
        [...target.searchParams.keys()].every(k=>/^(?:from|utm_\w+)$/i.test(k));
      if (target && !parentHome && normalized(target.hostname) !== normalized(url.hostname)) return;
      linked = !!href;
      // Product headers can link to their own landing page instead of the
      // hostname root. Match the path independently of referral parameters.
      const pathname = value => value.replace(/\/+$/, '');
      sectionHome = !!target && target.origin === url.origin && url.pathname !== '/' &&
        pathname(target.pathname) === pathname(url.pathname) && !href.startsWith('?') &&
        logo.test(hints(p));
      // publicUrl strips hashes, so reject menu actions before comparing paths.
      const topLink = brandLink && /^#(?:hero|top|home)$/i.test(href);
      if (!topLink && href?.includes('#') && !/^(?:#|#\/|\/#|\/#\/)$/.test(href)) return;
      home = parentHome || topLink || (!!target && !target.search && !href.startsWith('#') &&
        (homePath.test(target.pathname) || ((brandLink || nestedBrand) && namedHome)));
    }
    const label = hints(p);
    if (cssGraphic && (p.name==='button' || p.attribs.role==='button' || /(?:^|[-_ /])(?:ads?|affiliate|stars?|home[-_]icon|icon[-_]home|nav[-_]icon|icon[-_]nav)(?:$|[-_ /])/i.test(label))) return;
    if (p.name==='button' && !named && !exact && !logo.test(own)) return;
    if (p.name === 'dialog' || /^(?:dialog|listbox)$/.test(p.attribs.role) ||
        (p.attribs.role==='menu' && !(p.name==='nav' && home && logo.test(own))) ||
        /sub[-_]?menu|mega[-_]?menu|dropdown[-_](?:panel|list|content)|product[-_]?grid/i.test(label)) return;
    if (/(?:^|[-_ /])(?:logos|brands)(?:$|[-_ /])/i.test(label) && !named && !home) {
      // A paired SVG wordmark can live in a footer's plural "logos" block.
      const pair = node.name === 'svg' && i === 0 && p.children.slice(0,8).some(sibling=>
        sibling.name==='svg' && brand.length>2 && hints(sibling).toLowerCase().includes(brand));
      if (!pair) return;
    }
    const exclusionLabel=p===firstHeader && home && logo.test(own+' '+labels) ? label.replace(/banner/ig,'') : label;
    if (exclude.test(exclusionLabel) && !(named && /partner[-_]header/i.test(label))) return;
    if (/(?:^|\s)swiper(?:[-_](?:slide|wrapper|container))?(?:$|\s)/i.test(label)) return;
    if (i < 3 && (nonBrand.test(label) || ratingBadge.test(label) || decoration.test(label) || uiControl.test(label) || p.attribs['aria-expanded'] != null ||
        p.attribs['aria-haspopup'] != null || p.attribs['data-bs-toggle'] != null)) return;
    if (i<6 && /(?:^|[-_ /])(?:tooltip|award|anniversary|sponsors?|partner|advertisement|shop[-_]slide|slide[-_]wrapper|card[-_]highlight|product[-_]card)(?:$|[-_ /])/i.test(label) &&
        !(named && /partner[-_]header/i.test(label))) return;
    if (i < 3) labels += ' '+label;
    // Another <header> can introduce an article, section or product card.
    // Its dimensions alone cannot identify the site logo.
    if (p.name === 'header' && p !== firstHeader) sectionHeader = true;
    header ||= ['header','nav'].includes(p.name) || /(?:^|\s)(?:site[-_]?|main[-_]?|page[-_]?)?header\b|navbar|masthead/i.test(label) || /^(navigation|banner)$/.test(p.attribs.role);
    footer ||= p.name === 'footer';
  }
  if (wrappedHome && (!header || sectionHeader)) home = false;
  if (sectionHome && header && !sectionHeader) home = true;
  if (sectionHeader && !home && !named && !exact && !logo.test(labels)) return;
  if (resized && !(header || home || footer) && !named && !exact) return;
  if (resized && !logo.test(labels) && !named && !exact) return;
  if (footer && !named && !exact && /(?:^|[-_])(?:pay[-_]?logo|logo[-_]?pay)(?:[._-]|$)/i.test(file)) return;
  if (exclude.test(own) || /(?:^|[\s_/-])(?:hamburger|burger|menu|cart|wishlist|search|shopping-bag|chevron|arrow|toggle|close|account)(?:$|[\s_./-])/i.test(own)) return;
  if (!home && !header && !named && !exact && /(?:^|\s)[\w.-]+\s+logo$/i.test(node.attribs['aria-label'] || '') &&
      !/^(?:main|site|company|brand|header|footer)\s+logo$/i.test(node.attribs['aria-label'])) return;
  if (!exact && !brandFile && !home && !/site[-_]?logo|brand[-_]?logo/i.test(labels)) {
    if (src.startsWith('data:') && /(?:^|\s)(?!(?:header|main|nav|footer|site|brand)[-_])[a-z]{3,}[-_]logo\b/i.test(labels)) return;
    if (footer && !header && node.name==='img' && !genericLogo.test(file) && !logo.test(hints(node))) return;
  }
  if (!header && !footer && !named && !exact && home && /[a-z]{3,}[-_]logo[.]/i.test(file) && !brandFile &&
      !/^(?:main|brand|site|company|header|top)[-_]/i.test(file) && !logo.test(hints(node))) return;
  // A named campaign logo linked to another section is not the site logo.
  if (linked && !home && !named && !exact && !brandFile && !genericLogo.test(file) &&
      /[-_]logo[.]/i.test(file) && !logo.test(hints(node))) return;
  if (linked && !home && !named && !exact && !logo.test(own)) return;
  if (cssGraphic) {
    // CSS decoration needs a brand link or explicit branding in the header.
    // Give visible geometry precedence over speculative stylesheet matches.
    if (linked && !home || !home && !(header && (logo.test(labels) || named || exact))) return;
    return 102 + (logo.test(labels) || named || exact ? 10 : 0);
  }
  if (positioned && (!linked || home)) return 100;
  if (node.name==='img' && /(?:^|\s)t\d+__logoimg\b/i.test(node.attribs.class)) return 93;
  if (!home && !named && !exact && /\btn-atom__img\b/.test(node.attribs.class)) return;
  if (!home && !named && !exact && !header && !/site[-_]?logo|brand[-_]?logo/i.test(labels)) {
    if (logo.test(file) && !genericLogo.test(file)) return;
    if (node.name==='img' && !genericLogo.test(file) && !/^(?:logo|логотип)$/i.test(node.attribs.alt || '')) return;
  }
  // An unnamed wide image in the header is a stronger signal than a
  // square glyph. Outside a header require a home link and explicit size.
  placement.wrappedHeaderBrand = wrappedHome && home && header && !sectionHeader;
  const w = parseFloat(node.attribs.width), h = parseFloat(node.attribs.height);
  const wide = w>=60 && w<=500 && h>=12 && h<=140 && w/h>=1.55 && w/h<=14;
  if ((node.name==='img' || node.name==='svg') && (!linked || home) &&
      (header && wide || home && (wide || positioned))) return 82 + (logo.test(own) ? 18 : 0);
  if (node.name==='svg' && home && logo.test(labels) && src.startsWith('#')) return 103;
  if (node.name==='svg' && !home && !exact && !named && !logo.test(own)
      && !logo.test(node.parent?.attribs ? hints(node.parent) : '') && !footer) return;
  if (!logo.test(labels) && !named && !exact && !(home && header && (node.name==='img' || parseFloat(node.attribs.viewbox?.split(/\s+/)[2]) > 50)) && !(home && /homepage|home page|главн/i.test(labels))) return;
  if (!home && !header && !footer && /sessions|event|campaign|promo/i.test(labels)) return;
  if (!home && !header && !footer && !named && !/site[-_]?logo|brand[-_]?logo/i.test(labels)
      && !/(?:^|\s)logo(?:\.svg|\.png|\.webp|\s|$)/i.test(own)) return;
  const score = (logo.test(own) ? 42 : logo.test(labels) ? 34 : 0)
    + (home ? 42 : 0) + (header ? 20 : 0) + (exact ? 45 : named ? 20 : 0) + (footer ? 6 : 0);
  if (score >= 40) return score;
}

function elements(root) {
  const stack = [root], list = [];
  while (stack.length && list.length < 18000) {
    const node = stack.pop();
    if (node.attribs) list.push(node);
    if (node.children) for (let i=node.children.length-1;i>=0;i--) stack.push(node.children[i]);
  }
  return list;
}

function structured(raw, add, pageUrl) {
  if (!raw || raw.length > 150000) return;
  try {
    const json = JSON.parse(raw);
    const items = Array.isArray(json) ? json : [json, ...(Array.isArray(json['@graph']) ? json['@graph'] : [])];
    for (const item of items.slice(0,20)) {
      const entities = [item?.publisher, item?.provider];
      if (/Organization|Corporation|Business|WebSite|Brand|Store|Airline/i.test(item?.['@type'])) entities.unshift(item);
      for (const entity of entities) {
        if (!entity?.logo) continue;
        const identity = typeof entity.url==='string' && publicUrl(entity.url,pageUrl);
        if (identity && normalized(identity.hostname)!==normalized(pageUrl.hostname)) continue;
        const variants = Array.isArray(entity.logo) ? entity.logo.slice(0,3) : [entity.logo];
        for (const image of variants) {
          const ref = image?.['@id'];
          const asset = ref ? items.find(other=>other?.['@id'] === ref && (other.url || other.contentUrl)) || image : image;
          add(asset?.contentUrl || asset?.url || asset, 66, 'schema');
        }
      }
    }
  } catch { /* malformed JSON-LD is common */ }
}

function collect(html, url, rendered) {
  const nodes = elements(parseDocument(html));
  const firstHeader = nodes.find(n => n.name === 'header');
  const base = publicUrl(nodes.find(n => n.name === 'base')?.attribs.href, url) || url;
  const symbols = new Map(nodes.filter(n => n.attribs.id && (n.name==='symbol' || (n.parent?.name==='defs' && /^(path|g|circle|rect|polygon)$/.test(n.name)))).map(n => [n.attribs.id,n]));
  const files = new Map(), inline = [], sheets = [];
  const selectorNodes=new Map();
  for (const node of nodes) {
    const keys=[node.attribs.id && '#'+node.attribs.id,...(node.attribs.class || '').split(/\s+/).filter(Boolean).map(c=>'.'+c)].filter(Boolean);
    for (const key of keys) {
      if (!logo.test(key)) continue;
      const matches=selectorNodes.get(key) || [];
      if (matches.length<8) matches.push(node);
      selectorNodes.set(key,matches);
    }
  }
  let manifest, brandPage, contactPage;
  const isBrandKit = pagePriority(url) === 4 || isBrandHost(url);
  function inspectLink(node) {
    const a = node.attribs;
    const link = publicUrl(a.href,base);
    if (!link || link.href === url.href || link.pathname.length > 512) return;
    if (/\.(svg|png|webp|jpe?g)$/i.test(link.pathname)) {
      const file = link.pathname.split('/').pop();
      const brand = normalized(url.hostname).split('.')[0];
      const label = [a.download, a.title, a['aria-label'], ...node.children.filter(child=>child.type==='text').map(child=>child.data)].join(' ');
      if (exclude.test(file+' '+label) || ratingBadge.test(file+' '+label)) return;
      if (isBrandKit && logo.test(file+' '+label)) {
        add(link.href, /\.svg$/i.test(file) ? 110 : 106, 'brand-kit');
      }
      else if (logo.test(file) && (file.toLowerCase().includes(brand) || /\/(?:press|media)\//i.test(url.pathname))) add(link.href,84,'file');
      return;
    }
    const domain = parentDomainFor(url);
    const linkedBrandHost = domain && isBrandHost(link) && parentDomainFor(link) === domain;
    if (link.search || (link.origin !== url.origin && !linkedBrandHost)) return;
    const priority = isBrandHost(link) && link.pathname==='/' ? 4 : pagePriority(link);
    if (priority === 1 && link.origin === url.origin) contactPage ??= link;
    if (priority > (brandPage?.priority || 0)) brandPage = {url:link,priority};
  }
  const colors = new Map();
  for (const style of nodes.filter(n=>n.name==='style')) {
    for (const m of (style.children[0]?.data || '').matchAll(/(--[\w-]{1,100})\s*:\s*(#[a-f\d]{3,8})\b/ig)) {
      if (!colors.has(m[1])) colors.set(m[1],m[2]);
    }
  }
  const rules = paintRules(nodes.filter(n=>n.name==='style').map(n=>n.children[0]?.data || ''),colors);
  function add(raw, score, source, relative = base, tint, metadata = {}) {
    if (typeof raw !== 'string' || !raw || files.size > 100) return;
    const data = raw.startsWith('data:image/') && raw.length < 300000;
    const src = data ? raw : publicUrl(raw,relative)?.href;
    if (!src) return;
    if (!data && ['file','icon'].includes(source)) {
      const filename=new URL(src).pathname.split('/').pop();
      if (decoration.test(filename) || languageIcon.test(filename) || /^(?:down|up|arrow|en|ru)(?:[-_](?:mobile|desktop))?\.(?:png|svg|gif|webp)$/i.test(filename)) return;
    }
    if (!data && source==='icon' && /\/wp-content\/uploads\/.*\/cropped-/i.test(src) &&
        getDomain(new URL(src).hostname,{allowPrivateDomains:true})!==getDomain(url.hostname,{allowPrivateDomains:true}) &&
        !src.toLowerCase().includes(normalized(url.hostname).split('.')[0])) return;
    if (!data && source==='file' && ratingBadge.test(new URL(src).pathname.split('/').pop())) return;
    if (!data && source==='file' && /\/(?:ru|en|de|es|fr|it|ua|us|uk|cn|zh|ja|kk|kz|ko)\.(?:png|svg|webp)(?:\?|$)/i.test(src) && !/logo/i.test(src)) return;
    if (!data && source==='file' && /(?:^|[/_.-])(?:profile|user[-_]?icon|finder[-_]logo|logo[-_]magazine|magazine[-_]logo|logo[-_]webshop)(?:[/_.-]|$)/i.test(src.split('?')[0])) return;
    if (!data && source==='file' &&
        /(?:^|[/_.-])(?:sprites?|awards?|anniversary|card_\d+_\d+|[0-9]+[-_]?years?(?:logo)?)(?:[/_.-]|$)/i.test(src.split('?')[0]) && !raw.includes('#')) return;
    const fragment = !data && raw.includes('#') ? raw.split('#')[1] : '';
    const key = src+'#'+fragment+(metadata.mask ? '|mask:'+metadata.mask+':'+metadata.mode : '');
    const previous = files.get(key);
    const brandKit = source==='brand-kit' || previous?.brandKit;
    const slots = [...(previous?.slots || []),...(metadata.slot ? [metadata.slot] : [])];
    if ((previous?.score ?? -1) < score) files.set(key,{src,score,source,fragment,tint,brandKit,...metadata,slots});
    else {
      if (brandKit) previous.brandKit = true;
      previous.slots = slots;
    }
    return key;
  }
  function css(text, relative) {
    if (!text) return;
    for (const rule of text.split('}')) {
      const match = rule.slice(-2100).match(/^([^{}]{1,260})\{([^{}]{1,1800})$/);
      if (!match) continue;
      if (!logo.test(match[1]) || ratingBadge.test(match[1]) || exclude.test(match[1]) || uiControl.test(match[1])) continue;
      const src = match[2].match(/(?:background(?:-image)?|mask-image)\s*:[^;]*?url\(\s*["']?([^"')\s]+)/i)?.[1];
      if (!src || exclude.test(src) || uiControl.test(src) || /[-_/]logos?[-_](?:list|grid|wall|row)/i.test(match[1])) continue;
      const selectors=match[1].split(',');
      const credible=selectors.some(selector=>{
        const keys=[...selector.matchAll(/[.#][\w-]+/g)].map(m=>m[0]);
        const branding=keys.filter(key=>logo.test(key));
        const candidates=branding.flatMap(key=>selectorNodes.get(key) || []);
        if (candidates.length) return candidates.some(node=>context(node,url,src,false,firstHeader,true));
        // Generic site/header selectors can belong to a client-rendered shell.
        // A missing product-specific selector is only a speculative CSS asset.
        return branding.some(key=>/^[.#](?:(?:main|site|header|nav|brand)[-_]?)?(?:logo|wordmark)(?:[-_](?:light|dark|white|black|mobile|desktop))?$/i.test(key));
      });
      if (credible) add(src,/header|site-logo/i.test(match[1]) ? 60 : 41,'file',relative,undefined,{cssGuess:url.href});
    }
  }
  // A navigation link can wrap its icon and its wordmark in different elements.
  const pairs = new Map(), filePairs = [], renderedGroups = new Map(), renderedPairs = [];
  function groupOf(node, depth = 3) {
    for (let p = node.parent, i = 0; p?.attribs && i < depth; p = p.parent, i++) {
      if (p.name === 'a') return p;
    }
    return node.parent;
  }
  function rememberRendered(node, asset, cssGraphic) {
    if (!rendered) return;
    const group=groupOf(node,8);
    if (group?.name!=='a') return;
    const box=['x','y','w','h'].map(attr=>Number(node.attribs['data-lf-'+attr]));
    const entries=renderedGroups.get(group) || [];
    entries.push({asset,box,cssGraphic});
    renderedGroups.set(group,entries);
  }
  function responsiveSlot(node, group) {
    for (let p=node; p?.attribs && p!==group; p=p.parent) {
      const slot=hints(p).match(/(?:^|[\s_-])(mobile|desktop|tablet)(?:$|[\s_-])/i)?.[1];
      if (slot) return slot.toLowerCase();
    }
  }
  function compatiblePair(mark, node, group, word) {
    if (!mark?.node || responsiveSlot(mark.node,group)!==responsiveSlot(node,group)) return false;
    return word || mark.node.parent===node.parent;
  }
  let imageIndex = 0, positionedFound = false;
  for (const node of nodes) {
    const a = node.attribs;
    if (node.name === 'a' && a.href && !a.href.startsWith('#')) inspectLink(node);
    if (node.name === 'meta' && /^(?:logo|og:logo|msapplication-tileimage)$/i.test(a.itemprop || a.property || a.name)) {
      add(a.content, /tileimage/i.test(a.name) ? 40 : 64, /tileimage/i.test(a.name) ? 'icon' : 'schema');
    }
    if (node.name === 'link') {
      if (a.itemprop === 'logo') add(a.href,66,'schema');
      const rel = a.rel?.toLowerCase();
      if (/(^|\s)(?:apple-touch-icon(?:-precomposed)?|icon|mask-icon)($|\s)/.test(rel)) {
        const color = colors.get(a.color?.match(/^var\((--[\w-]+)\)$/)?.[1]) || a.color;
        const tint = rel === 'mask-icon' && /^#[\da-f]{3,8}$/i.test(color) ? color : undefined;
        add(a.href, rel === 'mask-icon' ? (tint ? 55 : 12) : /svg/.test(a.type || a.href) ? 49 : rel.includes('apple') ? 42 : 30,'icon',base,tint,{pinned:rel==='mask-icon'});
      }
      if (rel === 'manifest') manifest = publicUrl(a.href,base);
      if (rel === 'stylesheet' && sheets.length < 2) sheets.push(publicUrl(a.href,base));
    }
    if (node.name === 'script' && a.type === 'application/ld+json') structured(node.children[0]?.data,add,url);
    if (node.name === 'style') css(node.children[0]?.data,base);
    if (a.style && logo.test(hints(node)) && context(node,url,'',false,firstHeader)) css('.site-logo{'+a.style+'}',base);
    if (node.name === 'object' && a.data && /\.svg(?:[?#]|$)/i.test(a.data)) {
      const score = context(node,url,a.data,false,firstHeader);
      if (score) add(a.data,score,'file');
    }
    if (!['svg','img','source'].includes(node.name)) continue;
    const use = node.children.find(n => n.name === 'use')?.attribs;
    const ref = use?.href || use?.['xlink:href'] || '';
    const src = node.name === 'svg' ? ref : a['data-src'] || a['data-lazy-src'] || a['data-original'] || a['data-origin-src'] || a.src || a.srcset?.split(/\s/)[0] || '';
    const positioned = !positionedFound && (
      (node.name === 'img' && ++imageIndex <= 6 && positionedLogo(node,src)) ||
      (rendered && a['data-lf-header'] === 'true'));
    const cssGraphic = rendered && a['data-lf-css']==='true';
    const placement = {};
    let score = context(node,url,src,positioned,firstHeader,cssGraphic,placement);
    if (score && positioned) positionedFound = true;
    if (!score) continue;
    if (/(?:[-_.]|\b)(?:white|inverted|negative|light)(?:[-_.]|\b)/i.test(src)) score -= 7;
    const kindHint = artworkKind(hints(node)+' '+(node.parent?.attribs ? hints(node.parent) : '')+' '+src.split('?')[0].split('/').pop());
    if (node.name !== 'svg' || (ref && !ref.startsWith('#'))) {
      const key = src && add(src,score,'file',base,undefined,{
        kindHint, ...placement, ...(node.name==='svg' && {viewport:{viewbox:a.viewbox,width:a.width,height:a.height}}),
        ...(cssGraphic && {slot:a['data-lf-slot'],mask:a['data-lf-mask'],mode:a['data-lf-mask-mode']})
      });
      if (key) rememberRendered(node,key,cssGraphic);
      if (key && node.name==='img' && filePairs.length<5) {
        const group=groupOf(node,cssGraphic ? 8 : 3);
        // Only pair explicitly named icon/text slots within one brand link.
        // Unrelated images and alternate light/dark versions must stay separate.
        if (group.name==='a' && logo.test(hints(group))) {
          const label=hints(node)+' '+hints(node.parent);
          if (/logo[-_ ]?(?:icon|mark|symbol)/i.test(label)) pairs.set(group,{key,node});
          else if (/wordmark|logo[-_ ]?text/i.test(label) && pairs.get(group)?.key && compatiblePair(pairs.get(group),node,group,true)) {
            filePairs.push([pairs.get(group).key,key]);
            pairs.delete(group);
          }
        }
      }
      if (a.srcset && !a.srcset.includes('data:')) add(a.srcset.split(',').pop().trim().split(/\s/)[0],score+1,'file',base,undefined,{kindHint,...placement});
    } else if (inline.length < 12) {
      try {
        const image = vector(node,symbols,rules,colors);
        if (!image) continue;
        const candidate = {...image, score,source:image.source || 'inline',kindHint};
        rememberRendered(node,candidate,false);
        const group = groupOf(node);
        const mark = pairs.get(group);
        const word = /wordmark|logo[-_ ]?text/i.test(hints(node)+' '+(node.parent?.attribs ? hints(node.parent) : ''));
        if (mark?.format && compatiblePair(mark,node,group,word) && mark.data!==image.data && image.width/image.height > 1.6 && (word || (node.parent.attribs && logo.test(hints(node.parent))) || (group.attribs && logo.test(hints(group))))) {
          inline.push({...combine(mark,image), score:score+24,source:mark.source==='mixed' || image.source==='mixed' ? 'mixed' : 'combined'});
          pairs.delete(group);
        } else {
          if (image.width/image.height <= 1.35 || /logo[-_ ]?icon/i.test(hints(node))) pairs.set(group,{...candidate,node});
          inline.push(candidate);
        }
      } catch { /* skip overly complex artwork */ }
    }
  }
  // A verified header file can have another official colour treatment in a
  // footer or modal. Match filename variants within the same asset directory.
  const themeKey = raw => {
    const link=publicUrl(raw,base);
    if (!link || !/\.(?:svg|png|webp|jpe?g)$/i.test(link.pathname)) return;
    link.pathname=link.pathname.replace(/(?:[-_.](?:white|black|color|colour|dark|light|mono|inverted|negative))+(?=\.[^.]+$)/i,'');
    link.search='';
    return link.href;
  };
  const primaryThemes=new Map([...files.values()].filter(f=>f.source==='file' && f.score>=90 && !f.cssGuess).map(f=>[themeKey(f.src),f]));
  for (const node of nodes) {
    if (node.name!=='img') continue;
    const raw=node.attribs['data-src'] || node.attribs.src;
    if (!raw || !/(?:[-_.](?:white|black|color|colour|dark|light|mono|inverted|negative))+(?=\.[^.?#]+(?:[?#]|$))/i.test(raw)) continue;
    const key=themeKey(raw), original=key && primaryThemes.get(key);
    if (original && publicUrl(raw,base)?.href!==original.src) add(raw,original.score-8,'file');
  }
  for (const entries of renderedGroups.values()) {
    if (entries.length!==2 || renderedPairs.length>=5 || !entries.some(e=>e.cssGraphic) || entries.some(e=>!e.box.every(Number.isFinite))) continue;
    const [mark,word]=entries.sort((a,b)=>a.box[0]-b.box[0]);
    const [x,y,w,h]=mark.box, [wx,wy,ww,wh]=word.box;
    if (w/h>=.55 && w/h<=1.5 && ww/wh>1.6 && wx>=x+w-2 && wx-x-w<=h &&
        Math.abs(y+h/2-wy-wh/2)<=Math.max(h,wh)*.25 && mark.asset!==word.asset) {
      renderedPairs.push([mark,word]);
    }
  }
  return {files, inline, filePairs, renderedPairs, manifest, sheets, add, css, brandPage, contactPage};
}

function kindOf(item) {
  if (item.kind==='mark') return 'mark';
  const ratio = item.width/item.height;
  if (item.format !== 'svg' && (item.width < 12 || item.height < 8)) return;
  if (!(ratio >= .55 && ratio <= 14) || item.width < 1 || item.height < 1) return;
  // A declared site icon can have a non-square viewBox. Preserve its original
  // geometry and source label, without turning it into a wordmark.
  if (item.source === 'icon') return ratio <= 2.2 ? 'mark' : undefined;
  // A mobile glyph can inherit the surrounding desktop wordmark class.
  if (item.source==='inline' && item.width<=48 && item.height<=48 && ratio<1.6) return 'mark';
  if (item.kindHint==='full' || item.kindHint==='mark' && ratio<=2.2) return item.kindHint;
  if (item.source === 'schema' && ratio > 1.6 && ratio < 2.1 && item.format !== 'svg') return;
  // A confirmed brand slot can contain a slightly horizontal stacked lockup.
  // Keep square glyphs and explicitly labelled standalone marks as marks.
  const horizontal = ratio > 1.4 || (item.wrappedHeaderBrand && ratio >= 1.25);
  return horizontal && !/no[-_]?type|symbol[-_]?only|icon[-_]?only|logomark/i.test(item.url || '') ? 'full' : 'mark';
}

// A srcset, Shopify resize query or @2x suffix can represent the same
// raster artwork. Retain the largest version, preserving different crops.
function rasterKey(item) {
  if (item.format==='svg' || item.source!=='file' || !item.url) return;
  const url = new URL(item.url);
  for (const key of ['w','h','width','height','dpr']) url.searchParams.delete(key);
  url.pathname=url.pathname.replace(/@[234]x(?=\.[^.]+$)/,'');
  return url.href;
}

function rank(list) {
  const results = [];
  const best = new Map();
  for (const item of list) {
    item.kind = kindOf(item);
    if (!item.kind) continue;
    if (item.kind === 'mark' && item.source === 'icon' && item.format === 'svg') {
      // CSS-only paint or monochrome mask icons can collapse to a solid
      // silhouette after sanitization. Prefer the normal touch icon then.
      const unpainted = !/ (?:fill|stroke)="(?!none"|transparent")/.test(item.data);
      const hasRaster = list.some(i=>i.source==='icon' && i.format==='png' && i.width>=96);
      item.score += hasRaster && (unpainted || item.width<=16) ? -35 : 12;
    }
    if (item.kind === 'mark' && item.source === 'inline' && item.score < 80) item.score -= 12;
    item.score += item.format === 'svg' ? 22 : Math.min(12,item.height/32);
    if (item.format !== 'svg' && item.height < 48) item.score -= 15;
    const key=rasterKey(item);
    if (key) {
      const previous=best.get(key);
      if (!previous || item.width>previous.width) best.set(key,item);
    }
    results.push(item);
  }
  results.sort((a,b) => b.score-a.score);
  const selected = [];
  let budget = 2600000;
  const touchIcon = results.some(i=>i.source==='icon' && !i.pinned && i.width>=96 && i.height>=96);
  for (const item of results) {
    // Shared pinned-tab masks may identify the parent project instead.
    if (item.pinned && touchIcon) continue;
    const larger=best.get(rasterKey(item));
    if (larger && larger!==item && larger.kind===item.kind &&
        Math.abs(larger.width*item.height/(larger.height*item.width)-1)<.025) continue;
    if (item.kind === 'mark' && item.source === 'inline' && item.score < 90
        && results.some(other=>other.source === 'icon' && other.width>=32)) continue;
    if (item.source === 'icon' && item.format !== 'svg' && selected.some(other=>other.kind === 'mark' && other.source === 'file' && other.score>=115)) continue;
    if (selected.some(other => other.data === item.data) || item.data.length > budget) continue;
    if (selected.some(other => other.kind === item.kind && (item.source === 'icon' && other.source === 'icon' && (item.format === other.format || selected.some(i=>i.kind==='mark' && i.source!=='icon'))
        || item.source === 'schema' || item.score < 60 && item.source !== 'icon'))) continue;
    // Keep low-confidence guesses from a partner strip out of a strong match.
    if (['file','inline'].includes(item.source)) {
      if (item.score < 91 && selected.some(other=>other.kind === item.kind && other.score > item.score + 12)) continue;
      if (item.score < 78 && selected.some(other=>other.score >= 100)) continue;
    }
    const sameKind=selected.filter(other=>other.kind===item.kind);
    const maxVariants=item.kind==='full' && item.score>=110 && ['file','inline'].includes(item.source) ? 4 : 3;
    if (sameKind.length >= maxVariants) continue;
    budget -= item.data.length;
    selected.push(item);
  }
  return selected.map(({score,cssGuess,slots,pinned,wrappedHeaderBrand,...result})=>result);
}

async function scan(page, request, signal, {rendered, secondary, failed, allowIcon, loadAsset}) {
  const html = rendered ? page.html : decode(page.bytes);
  if (!rendered && /\.svg$/i.test(page.url.pathname) && /^\s*(?:<\?xml[^>]+>\s*)?<svg[\s>]/i.test(html)) {
    const image = decodeImage(page.bytes);
    return image ? [{...image, score:110, source:'file', url:page.url.href}] : [];
  }
  const {files, inline, filePairs, renderedPairs, manifest, sheets, add, css, brandPage, contactPage} = collect(html,page.url,rendered);
  page.brandPage = brandPage;
  page.contactPage = contactPage;
  const extra = [];
  if (!rendered && !secondary && manifest && files.size < 10) extra.push(load(manifest,request,signal,80000,'application/json').then(res => {
    const icons = JSON.parse(decode(res.bytes)).icons;
    if (Array.isArray(icons)) for (const icon of icons.slice(0,8)) add(icon.src,40,'icon',res.url);
  }));
  if (!secondary && !inline.some(img => img.width > 1.4*img.height) && ![...files.values()].some(f=> f.score >= 75)) {
    for (const sheet of sheets.filter(Boolean)) extra.push(load(sheet,request,signal,650000,'text/css').then(res=>css(decode(res.bytes),res.url)));
  }
  await Promise.allSettled(extra);
  if (!rendered && !secondary && !inline.some(i=>kindOf(i)==='mark') && ![...files.values()].some(f=>f.source==='icon')) add('/favicon.ico',20,'icon',page.url);
  const ordered = [...files.values()].filter(f =>
    !failed.has(f.src) && (!secondary || allowIcon || f.source !== 'icon')
  ).sort((a,b) => b.score-a.score);
  const limit = secondary ? 3 : rendered ? 4 : 7;
  const queue = ordered.slice(0,limit);
  // Header variants must not consume the entire request budget before the
  // declared site icon is considered. Reserve an icon request in the static pass.
  if (!secondary && !rendered && !queue.some(f=>f.source==='icon')) {
    const icon=ordered.find(f=>f.source==='icon');
    if (icon) queue.splice(limit-1,1,icon);
  }
  const loaded = await Promise.allSettled(queue.map(async f => {
    const embedded = f.src.startsWith('data:');
    const largeVector = !embedded && f.score>=60 && /\.svg(?:\?|$)/i.test(f.src);
    const maxVectorSize=largeVector ? 1350000 : 300000;
    let bytes, image, assetUrl = f.src;
    if (embedded) {
      const i = f.src.indexOf(',');
      bytes = f.src.slice(0,i).endsWith(';base64') ? Buffer.from(f.src.slice(i+1),'base64') : Buffer.from(decodeURIComponent(f.src.slice(i+1)));
    } else {
      try {
        const response = await loadAsset(new URL(f.src),request,signal,f.source==='icon' || largeVector ? 1700000 : 550000,f,largeVector);
        bytes = response.bytes;
        image = response.image;
        assetUrl = response.mirror || f.src;
      } catch (error) {
        // A second page often repeats the exact same broken header assets.
        failed.add(f.src);
        if (signal.aborted || error.message === 'timeout') page.assetTimeout = true;
        throw error;
      }
    }
    image ??= decodeImage(bytes, f.fragment, f.viewport, maxVectorSize);
    if (image && f.mask) image=paintMask(image,f.mask,f.mode);
    if (!image) return;
    if (f.tint && image.format === 'svg') {
      for (const attr of ['color','fill']) {
        if (!image.data.split('>')[0].includes(' '+attr+'=')) {
          image.data = image.data.replace(/^<svg /,'<svg '+attr+'="'+f.tint+'" ');
        }
      }
    }
    const source = image.source || (f.source==='brand-kit' ? 'file' : embedded ? 'inline' : f.source);
    return {...image, score:f.score,source,pinned:f.pinned, url:embedded || f.fragment || f.tint || f.mask ? undefined : assetUrl,
      cssGuess:f.cssGuess,slots:f.slots,wrappedHeaderBrand:f.wrappedHeaderBrand,kindHint:f.source==='icon' && image.source==='mixed' ? 'mark' : f.kindHint,
      ...(f.brandKit && {brandKitUrl:page.url.href})};
  }));
  const asset = value => typeof value==='string' ? loaded[queue.indexOf(files.get(value))]?.value : value;
  for (const [left,right] of filePairs) {
    if (renderedPairs.some(([mark,word])=>mark.asset===left && word.asset===right)) continue;
    const mark=asset(left), word=asset(right);
    if (mark?.format!=='svg' || word?.format!=='svg' || mark.width/mark.height>1.75 || mark.width/mark.height<.55 || kindOf(word)!=='full') continue;
    mark.kind='mark';
    inline.push({...combine(mark,word),score:Math.max(mark.score,word.score)+24,source:mark.source==='mixed' || word.source==='mixed' ? 'mixed' : 'combined'});
  }
  for (const [left,right] of renderedPairs) {
    const mark=asset(left.asset), word=asset(right.asset);
    if (mark?.format!=='svg' || word?.format!=='svg' || mark.width/mark.height>1.75 || mark.width/mark.height<.55 || kindOf(word)!=='full') continue;
    mark.kind='mark';
    inline.push({...combine(mark,word,[left.box,right.box]),score:Math.max(mark.score,word.score)+24,source:mark.source==='mixed' || word.source==='mixed' ? 'mixed' : 'combined'});
  }
  return [...inline,...loaded.filter(x=>x.status==='fulfilled' && x.value).flatMap(({value})=>{
    const versions = themeStrip(value);
    return versions ? versions.map(v=>({...v,url:undefined,source:'inline'})) : [value];
  })];
}

// Redirects to a sign-in provider describe the account service, even when
// the provider and the original product share a registrable domain.
function loginRedirect(target, address) {
  if (target.href === address.href) return false;
  return /^(?:(?:sso|login|auth|oauth|passport|signin|accounts?|identity|id)\.)/i.test(target.hostname) ||
    /\/(?:login|sign-?in|passport|oauth2?|auth|authorize|sso)(?:\/|$)/i.test(target.pathname) ||
    /^(?:auth|login|signin)$/i.test(target.searchParams.get('mode'));
}

function parentDomain(url) {
  const parent = parentDomainFor(url);
  return parent && parent !== normalized(url.hostname) ? parent : undefined;
}

const parentDomainFor = url => getDomain(url.hostname,{allowPrivateDomains:true});
const isBrandHost = url => /^(?:brand|branding|press|media|brandbook)\./i.test(url.hostname);

// A static site can move via a zero-delay HTML refresh instead of HTTP 301.
// Only follow one hop on the same origin or the same brand's canonical host.
function refreshTarget(page) {
  const start = decode(page.bytes.subarray(0,16000));
  if (!/http-equiv\s*=\s*['"]?refresh/i.test(start)) return;
  const nodes=elements(parseDocument(start));
  const meta = nodes.find(n=>n.name==='meta' && n.attribs['http-equiv']?.toLowerCase()==='refresh');
  const raw = meta?.attribs.content?.match(/^\s*0\s*;\s*url\s*=\s*['"]?([^'"\s]+)['"]?\s*$/i)?.[1];
  const next=publicUrl(raw,page.url);
  if (!next || next.search || next.href===page.url.href) return;
  if (page.url.protocol==='https:') next.protocol='https:';
  if (next.origin===page.url.origin) return next;
  const canonical=nodes.find(n=>n.name==='link' && n.attribs.rel==='canonical');
  const brand=normalized(page.url.hostname).split('.')[0];
  if (brand.length>=4 && next.hostname.split('.')[0]===brand &&
      publicUrl(canonical?.attribs.href,page.url)?.href===next.href) return next;
}

export async function findLogos(url, request, signal, render, onDocument, loadAsset = assetLoader()) {
  const timeout = ms => AbortSignal.any([signal,AbortSignal.timeout(ms)]);
  const pages = [];
  const failed = new Set();
  let error;
  async function visit(address, secondary = false, allowIcon = false) {
    const time = timeout(secondary ? 4000 : 8500);
    try {
      const fetchPage = secondary ? (target,opts)=>{
        if (target.origin !== address.origin || target.search) throw Error('unavailable');
        return request(target,opts);
      } : request;
      const accept='text/html,application/xhtml+xml,image/svg+xml';
      let page = await load(address,fetchPage,time,4200000,accept,true);
      if (/\.svg$/i.test(page.url.pathname)) completeImage(page.bytes);
      onDocument?.();
      if (loginRedirect(page.url,address)) throw Error('login');
      const state=pageState(decode(page.bytes.subarray(0,100000)));
      if (state) throw state==='blocked'
        ? Object.assign(Error(state),{blockReason:'challenge_html',challengeStatus:page.status})
        : Error(state);
      const moved = !secondary && refreshTarget(page);
      if (moved) {
        page = await load(moved,fetchPage,time,4200000,accept,true);
        const state=pageState(decode(page.bytes.subarray(0,100000)));
        if (state) throw state==='blocked'
          ? Object.assign(Error(state),{blockReason:'challenge_html',challengeStatus:page.status})
          : Error(state);
      }
      if (loginRedirect(page.url,address)) throw Error('login');
      if (secondary && page.url.origin !== address.origin) return [];
      if (pages.some(existing=>existing.url.href===page.url.href)) return [];
      pages.push(page);
      // Leave room for the delayed image request (1.6s) and its independent
      // four-second transport deadline, still within the overall search cap.
      return await scan(page,request,secondary ? time : timeout(6000),{failed,secondary,allowIcon,loadAsset});
    } catch (e) {
      if (!error || e.message === 'blocked') error = time.aborted ? Error('timeout') : e;
      return [];
    }
  }
  const candidates = await visit(url);
  const trusted = i => !render || !i.cssGuess;
  const missing = () => !candidates.some(i => trusted(i) && kindOf(i) === 'full');
  const noMark = () => !candidates.some(i => trusted(i) && kindOf(i) === 'mark');
  const incomplete = () => missing() || noMark();
  // A restricted inner page may still have a public home page. Never retry
  // a challenge, a rate limit, a redirected denial or a blocked root.
  const restrictedPage = url.pathname !== '/' && error?.firstHop && [401,403].includes(error.status);
  const allowHome = restrictedPage || !['blocked','empty'].includes(error?.message);
  if (incomplete() && !signal.aborted && allowHome && !/\.svg$/i.test(url.pathname)) {
    const effective = pages[0]?.url || url;
    const root = new URL('/',effective);
    const domain = getDomain(effective.hostname,{allowPrivateDomains:true});
    const host = normalized(effective.hostname);
    if (!restrictedPage && domain && (host === domain || host.endsWith('.'+domain))) root.hostname = host;
    if (!pages.length && root.href === url.href && host === domain && error?.message !== 'size') {
      root.hostname = 'www.'+host;
    }
    if (root.href !== url.href && !pages.some(p=>p.url.href===root.href)) {
      candidates.push(...await visit(root));
    }
  }
  if (!pages.length) {
    if (error?.message==='empty') return {domain:url.hostname,items:[],error:'empty'};
    const parent=parentDomain(url);
    if (parent && error?.message==='login') return {domain:url.hostname,items:[],parent,error:'login'};
    throw error || Error('unavailable');
  }
  const page = pages[0];
  const brandPage = pages.map(p=>p.brandPage).filter(Boolean).sort((a,b)=>b.priority-a.priority)[0];
  const tasks = [];
  if (incomplete() && !signal.aborted && !/\.svg$/i.test(page.url.pathname)) {
    const needsFull = missing();
    tasks.push((async()=>{
      const visited = new Set(pages.map(p=>p.url.href));
      const oversized = pages.some(p=>p.truncated);
      const contact = oversized && pages.find(p=>p.contactPage)?.contactPage;
      async function supplement(link) {
        if (!link || visited.has(link.href) || signal.aborted) return;
        visited.add(link.href);
        const allowIcon = oversized && noMark() && pagePriority(link) === 1;
        const found = await visit(link,true,allowIcon);
        for (const item of found) {
          if ((item.score >= 60 || (allowIcon && item.source === 'icon')) && (kindOf(item) === 'full' ? missing() || (needsFull && item.brandKitUrl) : noMark())) candidates.push(item);
        }
      }
      // A short contacts page often has the same header as a large landing
      // page. Prefer its actual link and keep the two-page lookup budget.
      await supplement(contact || brandPage?.url);
      if (incomplete() && !signal.aborted) {
        const other = contact && brandPage?.priority > 1 && brandPage.url;
        const mapped = other || await sitemapPage(page.url,request,timeout(3300),visited).catch(()=>undefined);
        const guess = oversized && !contact && !pages.some(p=>pagePriority(p.url) === 1);
        await supplement(mapped || (guess && new URL('/contacts',page.url)));
      }
    })());
  }
  const staticHtml=decode(page.bytes);
  const cssGuess=candidates.some(i=>i.cssGuess===page.url.href);
  const renderHint=/<script[\s>]|(?:fill|stroke)=["']?var\(|<a[^>]{0,400}href=["']\/["']|<header[\s>]|<nav[\s>]|(?:background(?:-image)?|(?:-webkit-)?mask-image)\s*:|rel\s*=\s*["']?stylesheet\b/i.test(staticHtml);
  if (render && !page.truncated && (cssGuess || incomplete() && renderHint) && !signal.aborted) {
    tasks.push((async()=>{
      const budget = timeout(8500);
      // Launch, shutdown and lazy module loads may outlive a browser request.
      // Return the static matches when the render budget expires.
      const expired = new Promise(resolve=>budget.addEventListener('abort',()=>resolve(null),{once:true}));
      const snapshot = await Promise.race([render(page,request,budget),expired]);
      const html = typeof snapshot==='string' ? snapshot : snapshot?.html;
      const layout = snapshot?.layout;
      if (typeof html==='string') {
        const rendered=await scan({url:page.url,html},request,timeout(2500),{failed,rendered:true,loadAsset});
        // Static CSS selectors may describe hidden variants or never match.
        // Once the browser has a snapshot, use its visible CSS slots instead.
        for (let i=candidates.length-1;i>=0;i--) if (candidates[i].cssGuess===page.url.href) candidates.splice(i,1);
        candidates.unshift(...rendered);
      }
      if (layout && (missing() || layout.tag==='css')) {
        try {
          const mark=letteringMark(layout,candidates.filter(i=>kindOf(i)==='mark'));
          const composed=composeLettering(layout,mark);
          if (composed) candidates.push(composed);
        } catch { /* Retain the source icon if lettering cannot be outlined. */ }
      }
    })());
  }
  // An optional brand page or a browser timeout must not erase a good match.
  await Promise.allSettled(tasks);
  if (!candidates.length && signal.aborted) throw Error('timeout');
  const items = rank(candidates);
  if (!items.length && pages.some(p=>p.assetTimeout)) return {domain:page.url.hostname,items,error:'timeout'};
  if (!items.length && pages.some(p=>p.truncated)) {
    const reason = pages.every(p=>p.truncated) ? 'size' : 'empty';
    return {domain:page.url.hostname,items,error:reason};
  }
  return {domain:pages[0].url.hostname,items,...(!items.length && {parent:parentDomain(url)})};
}
