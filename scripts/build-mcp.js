const fs = require('node:fs');
const path = require('node:path');
const { loadTemplate } = require('./lib/render');
const { loadDict, enChrome, bakeI18n, hreflangBlock } = require('./lib/en-transform');
const { getLogoReadyCount, getEmojiCount } = require('./lib/counts');
const locales = require('./lib/mcp-copy');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://trace-logos.ru';
const dryRun = process.argv.includes('--dry-run');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const { endpoint, authentication = 'none' } = JSON.parse(read('mcp/config.json'));
if (endpoint && !/^https:\/\/[a-z\d.-]+(?:\/(?:mcp)?)?$/i.test(endpoint)) {
  throw new Error('mcp/config.json must use an HTTPS endpoint at / or /mcp');
}
if (!['none', 'oauth'].includes(authentication)) throw new Error('Invalid MCP authentication mode');
const template = loadTemplate(path.join(ROOT, 'templates/mcp-page.html'));
const heroAltNav = loadTemplate(path.join(ROOT, 'templates/partials/hero-alt-nav.html')).trim();
const dicts = loadDict();
const logoCount = getLogoReadyCount();
const emojiCount = getEmojiCount();

const logo = (file, label) => [`/assets/logos/svgs/${file}.svg`, label, 'SVG'];
const emoji = (file, label) => [`/assets/emoji/pngs/apple/${file}.png`, label, 'PNG'];
const artwork = {
  integrations: [logo('telegram', 'Telegram'), logo('notion', 'Notion'), logo('google-drive', 'Google Drive')],
  partners: [logo('figma', 'Figma'), logo('github', 'GitHub'), logo('spotify', 'Spotify'), logo('youtube', 'YouTube')],
  payments: [logo('visa', 'Visa'), logo('mastercard', 'Mastercard'), logo('mir', 'Мир')],
  emoji: [emoji('party-popper_1f389', '🎉'), emoji('rocket_1f680', '🚀'), emoji('sparkles_2728', '✨')],
};
const clients = [
  ['codex', logo('codex', 'Codex')], ['claude', logo('claude', 'Claude Code')],
  ['cursor', logo('cursor', 'Cursor')], ['gemini', logo('gemini', 'Gemini CLI')],
];
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function write(file, value) {
  if (dryRun) return;
  const output = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, value);
}

function image([url, label], decorative = false) {
  return `<img src="${url}" alt="${decorative ? '' : escape(label)}" width="64" height="64" decoding="async">`;
}

function clientRow(interactive) {
  return clients.map(([id, asset]) => {
    const content = `${image(asset, true)}<span>${asset[1]}</span>`;
    return interactive ? `<button type="button" class="mcp-client" data-client="${id}" aria-controls="mcp-agent-prompt" aria-pressed="false">${content}</button>`
      : `<span class="mcp-client">${content}</span>`;
  }).join('');
}

function pricing(copy) {
  const plans = [
    { name: 'Free', theme: 'free', price: 0, previousPrice: 0 },
    { name: 'Plus', theme: 'plus', price: 99, previousPrice: 299 },
    { name: 'Pro', theme: 'pro', price: 299, previousPrice: 599 },
  ];
  const providerIcons = clients.slice(0, 3).map(([, asset]) => image(asset, true)).join('');
  const lockIcon = '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  const cards = plans.map(({ name, theme, price, previousPrice }, tier) => {
    const features = [copy.pricingLimits[tier]];
    if (tier > 0) features.push(copy.pricingIncludes[tier - 1]);
    features.push(...copy.pricingFeatures[tier]);
    const items = features.map((feature, index) => {
      const [label, details] = Array.isArray(feature) ? feature : [feature];
      const id = `mcp-plan-tip-${theme}-${index}`;
      const help = details ? `<span class="mcp-plan-help"><button type="button" aria-label="${escape(label)}" aria-describedby="${id}">?</button><span id="${id}" role="tooltip">${escape(details)}</span></span>` : '';
      return `<li><span>${escape(label)}</span>${help}</li>`;
    }).join('');
    const action = tier === 0
      ? `<a class="mcp-plan-action" href="#connect">${escape(copy.pricingConnect)}<span class="mcp-plan-providers" aria-hidden="true">${providerIcons}</span></a>`
      : `<button class="mcp-plan-action" type="button" disabled>${lockIcon}${escape(copy.pricingSoon)}</button>`;
    return `<article class="mcp-plan mcp-plan-${theme}">
      <h3>${name}</h3>
      <p class="mcp-plan-price">${previousPrice ? `<s><span data-mcp-count="${previousPrice}" style="min-width:${String(previousPrice).length}ch">${previousPrice}</span> ₽</s>` : ''}<strong><span data-mcp-count="${price}" style="min-width:${String(price).length}ch">${price}</span> ₽</strong><span>${escape(copy.pricingPeriod)}</span></p>
      <p class="mcp-plan-description">${escape(copy.pricingDescriptions[tier])}</p>
      <ul class="mcp-plan-features">${items}</ul>
      ${action}
    </article>`;
  }).join('');
  return `<div class="mcp-plans">${cards}</div>`;
}

function orbit() {
  const tiles = [artwork.integrations[0], artwork.partners[0], logo('vk', 'VK'), artwork.partners[2],
    logo('google', 'Google'), artwork.integrations[1], artwork.partners[3], artwork.partners[1], logo('yandex', 'Yandex'), logo('ozon', 'Ozon'), logo('sber', 'Sber'), logo('wildberries', 'Wildberries'),
    logo('apple', 'Apple'), logo('microsoft', 'Microsoft'), logo('discord', 'Discord'), logo('netflix', 'Netflix'),
    logo('canva', 'Canva'), logo('chatgpt', 'ChatGPT'), logo('reddit', 'Reddit'), logo('whatsapp', 'WhatsApp')];
  return `<div class="mcp-orbit" aria-hidden="true">${tiles.map(asset => `<span>${image(asset, true)}</span>`).join('')}</div>`;
}

function sampleResult(copy, scenario) {
  const [id, , , , title, detail, action] = scenario;
  const assets = artwork[id];
  const tiles = assets.map(asset => `<li>${image(asset, true)}<span>${escape(asset[1])}</span>${id === 'integrations' ? `<small>${asset[2]}</small>` : ''}</li>`).join('');
  const head = `<h3>${escape(title)}</h3><p>${escape(detail)}</p>`;
  const list = `<ul class="mcp-result-assets">${tiles}</ul>`;
  if (id === 'payments') return `<div class="mcp-result-inner">${head}${list}<div class="mcp-order"><span>${action}</span><b>1 490 ₽</b></div><span class="mcp-fake-button">${copy.demoPay} 1 490 ₽</span></div>`;
  if (id === 'emoji') return `<div class="mcp-result-inner">${image(assets[0], true)}${head}${list}<span class="mcp-fake-button">${action}</span></div>`;
  return `<div class="mcp-result-inner">${head}${list}</div>`;
}

function scenarioPanels(copy) {
  return copy.scenarios.map((scenario, index) => {
    const [id, , request, response] = scenario;
    const files = artwork[id].map(asset => `<li>${image(asset, true)}<span>${escape(asset[1])}</span><small>${asset[2]}</small></li>`).join('');
    return `<div class="mcp-showcase" id="mcp-scene-${id}" data-scenario="${id}" role="tabpanel" aria-labelledby="mcp-tab-${id}"${index ? ' hidden' : ''}>
      <div class="mcp-transcript">
        <p class="mcp-user-request" aria-label="${copy.requestLabel}: ${escape(request)}"><span>${escape(request)}</span></p>
        <div class="mcp-agent-message">
          <span class="mcp-demo-avatar"><img src="/assets/logos/svgs/codex.svg" width="26" height="26" alt=""></span>
          <p class="mcp-agent-response">${escape(response)}</p>
        </div>
        <details class="mcp-file-list">
          <summary><span class="mcp-source-icons" aria-hidden="true"><img src="/assets/brand/logo.svg" width="19" height="19" alt=""></span>${copy.files}<span class="mcp-source-count">${artwork[id].length}</span></summary>
          <ul>${files}</ul>
        </details>
        <div class="mcp-demo-composer">
          <input type="text" placeholder="${escape(copy.demoPlaceholder)}" aria-label="${escape(copy.demoPlaceholder)}" disabled>
          <button type="button" class="mcp-demo-send" aria-label="${escape(copy.demoSend)}" disabled>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-7 7 7-7 7 7"/></svg>
          </button>
        </div>
      </div>
      <div class="mcp-result mcp-result-${id}">${sampleResult(copy, scenario)}</div>
    </div>`;
  }).join('\n');
}

const logoFeed = new Map(JSON.parse(read('logos.json')).logos.map(item => [item.name, item]));
const popularLogos = JSON.parse(read('logos/_popular.json')).flatMap(item => {
  const entry = logoFeed.get(item.name);
  const src = entry?.svgUrl || entry?.pngUrl;
  return src ? [[new URL(src, BASE).pathname, item.name, item.name_en]] : [];
});

function catalog(copy, prefix, lang) {
  const group = (kind, label, count, note, assets, rotation = '') => `<article class="mcp-collection mcp-collection-${kind}">
    <div><h3>${label}</h3><strong data-mcp-count="${count}">${count.toLocaleString(lang)}</strong><p>${note}</p><a href="${prefix}${kind}/">${copy.catalogAction}</a></div>
    <div class="mcp-catalog-assets"${rotation}>${assets.map(asset => image(asset)).join('')}</div>
  </article>`;
  const logos = popularLogos.map(([src, ru, en]) => [src, lang === 'en' ? en || ru : ru]);
  const rotation = ` data-popular="${escape(JSON.stringify(logos))}"`;
  return `<div class="mcp-collections">${group('logos', copy.logoCount, logoCount, copy.logosNote, logos.slice(0, 6), rotation)}
    ${group('emoji', copy.emojiCount, emojiCount, copy.emojiNote, [...artwork.emoji, emoji('fire_1f525', '🔥')])}</div>`;
}

function promo(copy, prefix) {
  const tiles = artwork.integrations.map(asset => `<li>${image(asset, true)}<span>${escape(asset[1])}</span><small>${asset[2]}</small></li>`).join('');
  return `<section class="section mcp-promo" aria-labelledby="home-mcp">
    <div class="mcp-promo-copy">
      <h2 id="home-mcp">${escape(copy.promoHeading)}</h2>
      <p>${escape(copy.promoText)}</p>
      <a class="mcp-button" href="${prefix}mcp/">${escape(copy.connectAction)} <span aria-hidden="true">→</span></a>
      <div class="mcp-clients">${clientRow(false)}</div>
    </div>
    <div class="mcp-promo-stage">
      <div class="mcp-promo-example">
        <p class="mcp-promo-request">${escape(copy.promoRequest)}</p>
        <figure class="mcp-promo-result">
          <figcaption><img src="/assets/brand/logo.svg" alt="" width="24" height="24"> ${escape(copy.files)}</figcaption>
          <ul>${tiles}</ul>
        </figure>
      </div>
    </div>
  </section>`;
}

async function latestOpus() {
  const fallback = 'Opus 5.5';
  if (dryRun) return fallback;
  try {
    const response = await fetch('https://www.anthropic.com/claude/opus', { signal: AbortSignal.timeout(4500) });
    if (response.ok) {
      const match = (await response.text()).match(/<h1\b[^>]*>\s*Claude (Opus \d+(?:\.\d+)+)\s*<\/h1>/i);
      if (match) return match[1];
    }
  } catch {
    // The local build also works offline.
  }
  console.warn('Claude Opus page unavailable or unrecognized, using the last verified label.');
  return fallback;
}

async function main() {
  const opus = await latestOpus();
  const setup = read('templates/mcp-setup.md').trim();
  write('mcp-setup.md', setup.replaceAll('{{endpoint}}', endpoint ?? '')
    .replaceAll('{{authentication}}', authentication)
    .replaceAll('{{status}}', endpoint ? 'available' : 'pending') + '\n');
  write('mcp-setup-claude.md', read('templates/mcp-setup-claude.md').trim() + '\n');

  for (const [lang, copy] of Object.entries(locales)) {
    const prefix = lang === 'en' ? '/en/' : '/';
    const values = {
      ...Object.fromEntries(Object.entries(copy).filter(([, value]) => typeof value === 'string').map(([key, value]) => [key, escape(value)])),
      REL: '../', HOME_REL: '../', endpoint: endpoint ?? '', authentication, orbit: orbit(), clients: clientRow(true),
      heroLibraryHref: `${prefix}logos/`,
      hreflang: hreflangBlock(`${BASE}/mcp/`, `${BASE}/en/mcp/`),
      prompt: `<div class="mcp-composer">
        <p class="mcp-composer-message" id="mcp-agent-prompt">${escape(copy.pending)}</p>
        <div class="mcp-composer-toolbar">
          <div class="mcp-composer-tools" aria-hidden="true">
            <span class="mcp-composer-symbol">+</span><span class="mcp-composer-symbol">@</span>
            <span class="mcp-composer-agent"><img class="mcp-agent-spark" src="/assets/brand/mcp-claude-mark.svg" width="17" height="17" alt="">${escape(opus)}<span class="mcp-agent-chevron"></span></span>
          </div>
          <button class="mcp-button" type="button" data-copy="mcp-agent-prompt" data-copied="${copy.copied}">${copy.copy}</button>
        </div>
      </div>`,
      heroHeading: escape(copy.heading).replace(/(Логотипы|Logos)|(эмодзи|emoji)/g, (word, logos) => {
        const [kind, href, src, label] = logos
          ? ['logo', `${prefix}logos/social/telegram/`, '/assets/logos/svgs/telegram.svg', 'Telegram']
          : ['emoji', `${prefix}emoji/activities/party-popper/`, '/assets/emoji/pngs/apple/party-popper_1f389.png', '🎉'];
        return `<span class="mcp-heading-part">${word} <a class="mcp-heading-icon" href="${href}" aria-label="${label}"><img id="hero-img-${kind}" src="${src}" width="46" height="46" alt=""></a></span>`;
      }),
      tabs: copy.scenarios.map(([id, label], index) => `<button type="button" id="mcp-tab-${id}" data-scene="${id}" role="tab" aria-controls="mcp-scene-${id}" aria-selected="${!index}" tabindex="${index ? -1 : 0}">${label}</button>`).join(''),
      scenarios: scenarioPanels(copy),
      catalog: catalog(copy, prefix, lang),
      plans: pricing(copy),
      faq: copy.faq.map(([question, answer], index) => `<details class="faq-item">
        <summary class="faq-q">${escape(question)}</summary>
        <p class="faq-a">${escape(answer)}${index === 3 ? ` <a href="${prefix}terms/">${copy.terms}</a>` : ''}</p>
      </details>`).join(''),
    };
    const fillPlaceholders = html => html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!(key in values)) throw new Error(`Unknown MCP placeholder: ${key}`);
      return values[key];
    });
    let page = bakeI18n(fillPlaceholders(template), dicts[lang]);
    if (lang === 'en') page = enChrome(page, 'mcp/index.html');
    write(`${prefix.slice(1)}mcp/index.html`, page);

    const homeFile = `${prefix.slice(1)}index.html`;
    const home = read(homeFile);
    const marker = /<!-- MCP:START -->[\s\S]*?<!-- MCP:END -->/;
    if (!marker.test(home)) throw new Error(`Missing MCP promo markers in ${homeFile}`);
    const heroMarker = /<!-- HERO-ALT-NAV:START -->[\s\S]*?<!-- HERO-ALT-NAV:END -->/;
    if (!heroMarker.test(home)) throw new Error(`Missing hero navigation markers in ${homeFile}`);
    const homeHeroNav = fillPlaceholders(heroAltNav);
    write(homeFile, home
      .replace(heroMarker, () => `<!-- HERO-ALT-NAV:START -->\n${homeHeroNav}\n<!-- HERO-ALT-NAV:END -->`)
      .replace(marker, () => `<!-- MCP:START -->\n${promo(copy, prefix)}\n<!-- MCP:END -->`));
  }
  console.log(`${dryRun ? '[dry-run] ' : ''}MCP landing, setup guide and homepage promo: RU + EN`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
