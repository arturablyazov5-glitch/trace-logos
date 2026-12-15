const fs = require('node:fs');
const path = require('node:path');
const { loadTemplate } = require('./lib/render');
const { LANGS, DEFAULT, loadDict, enChrome, bakeI18n } = require('./lib/en-transform');
const { mcpPath, localizedHreflang, localizedMirror } = require('./lib/localized-site');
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
const betaBanner = loadTemplate(path.join(ROOT, 'templates/partials/mcp-beta.html')).trim();
const planProviders = loadTemplate(path.join(ROOT, 'templates/partials/mcp-plan-providers.html')).trim();
const logoCount = getLogoReadyCount();
const emojiCount = getEmojiCount();

const logo = (file, label) => [`/assets/logos/svgs/${file}.svg`, label, 'SVG'];
const emoji = (file, label) => [`/assets/emoji/pngs/apple/${file}.png`, label, 'PNG'];
const artwork = {
  integrations: [logo('telegram', 'Telegram'), logo('notion', 'Notion'), logo('google-drive', 'Google Drive')],
  partners: [logo('figma', 'Figma'), logo('github', 'GitHub'), logo('spotify', 'Spotify'), logo('youtube', 'YouTube')],
  payments: [logo('visa', 'Visa'), logo('mastercard', 'Mastercard'), logo('mir', 'Mir')],
  emoji: [emoji('party-popper_1f389', '🎉'), emoji('rocket_1f680', '🚀'), emoji('sparkles_2728', '✨')],
};
const clients = [
  ['codex', logo('codex', 'Codex')], ['chatgpt', logo('chatgpt', 'ChatGPT')],
  ['claude', logo('claude', 'Claude Code')], ['cursor', logo('cursor', 'Cursor')],
  ['gemini', logo('gemini', 'Gemini CLI')],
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

function clientRow() {
  return clients.map(([id, asset]) => {
    const content = `${image(asset, true)}<span>${asset[1]}</span>`;
    return `<button type="button" class="mcp-client" data-client="${id}" aria-controls="mcp-agent-prompt" aria-pressed="false">${content}</button>`;
  }).join('');
}

function pricing(copy) {
  const plans = [
    { name: 'Free', theme: 'free', price: 0, previousPrice: 0 },
    { name: 'Plus', theme: 'plus', price: 99, previousPrice: 299 },
    { name: 'Pro', theme: 'pro', price: 299, previousPrice: 599 },
  ];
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
      ? `<a class="mcp-plan-action" href="#connect">${escape(copy.pricingConnect)}${planProviders}</a>`
      : `<a class="mcp-plan-action" href="/mcp/account/?plan=${theme}">${escape(copy.pricingChoose)} ${name}${planProviders}</a>`;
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

function sampleResult(copy, scenario, lang) {
  const [id, , , , title, detail, action] = scenario;
  const assets = artwork[id];
  const tiles = assets.map(asset => `<li>${image(asset, true)}<span>${escape(assetLabel(asset, lang))}</span>${id === 'integrations' ? `<small>${asset[2]}</small>` : ''}</li>`).join('');
  const head = `<h3>${escape(title)}</h3><p>${escape(detail)}</p>`;
  const list = `<ul class="mcp-result-assets">${tiles}</ul>`;
  if (id === 'payments') {
    const price = new Intl.NumberFormat(lang, { style: 'currency', currency: 'RUB', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(1490);
    return `<div class="mcp-result-inner">${head}${list}<div class="mcp-order"><span>${escape(action)}</span><b>${price}</b></div><span class="mcp-fake-button">${escape(copy.demoPay)} ${price}</span></div>`;
  }
  if (id === 'emoji') return `<div class="mcp-result-inner">${image(assets[0], true)}${head}${list}<span class="mcp-fake-button">${action}</span></div>`;
  return `<div class="mcp-result-inner">${head}${list}</div>`;
}

function assetLabel(asset, lang) {
  return lang === DEFAULT && asset[1] === 'Mir' ? 'Мир' : asset[1];
}

function scenarioPanels(copy, lang) {
  return copy.scenarios.map((scenario, index) => {
    const [id, , request, response] = scenario;
    const files = artwork[id].map(asset => `<li>${image(asset, true)}<span>${escape(assetLabel(asset, lang))}</span><small>${asset[2]}</small></li>`).join('');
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
      <div class="mcp-result mcp-result-${id}">${sampleResult(copy, scenario, lang)}</div>
    </div>`;
  }).join('\n');
}

const logoFeed = new Map(JSON.parse(read('logos.json')).logos.map(item => [item.name, item]));
const popularLogos = JSON.parse(read('logos/_popular.json')).flatMap(item => {
  const entry = logoFeed.get(item.name);
  const src = entry?.svgUrl || entry?.pngUrl;
  return src ? [[new URL(src, BASE).pathname, item.name, item.name_en]] : [];
});

function catalog(copy, lang) {
  const group = (kind, label, count, note, assets, rotation = '') => `<article class="mcp-collection mcp-collection-${kind}">
    <div><h3>${escape(label)}</h3><strong data-mcp-count="${count}">${count.toLocaleString(lang)}</strong><p>${escape(note)}</p><a href="/${kind}/">${escape(copy.catalogAction)}</a></div>
    <div class="mcp-catalog-assets"${rotation}>${assets.map(asset => image(asset)).join('')}</div>
  </article>`;
  const logos = popularLogos.map(([src, ru, en]) => [src, lang === DEFAULT ? ru : en || ru]);
  const rotation = ` data-popular="${escape(JSON.stringify(logos))}"`;
  return `<div class="mcp-collections">${group('logos', copy.logoCount, logoCount, copy.logosNote, logos.slice(0, 6), rotation)}
    ${group('emoji', copy.emojiCount, emojiCount, copy.emojiNote, [...artwork.emoji, emoji('fire_1f525', '🔥')])}</div>`;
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
  const account = loadTemplate(path.join(ROOT, 'templates/mcp-account.html'))
    .replaceAll('{{REL}}', '../../').replaceAll('{{HOME_REL}}', '../../')
    .replaceAll('{{endpoint}}', endpoint ?? '');
  write('mcp/account/index.html', bakeI18n(account, dicts[DEFAULT]));

  const opus = await latestOpus();
  const setup = read('templates/mcp-setup.md').trim();
  write('mcp-setup.md', setup.replaceAll('{{endpoint}}', endpoint ?? '')
    .replaceAll('{{authentication}}', authentication)
    .replaceAll('{{status}}', endpoint ? 'available' : 'pending') + '\n');
  write('mcp-setup-claude.md', read('templates/mcp-setup-claude.md').trim() + '\n');

  for (const lang of LANGS) {
    const copy = locales[lang];
    if (!copy) throw new Error(`Missing MCP translations for ${lang}`);
    const prefix = lang === DEFAULT ? '/' : `/${lang}/`;
    const values = {
      ...Object.fromEntries(Object.entries(copy).filter(([, value]) => typeof value === 'string').map(([key, value]) => [key, escape(value)])),
      REL: '../', HOME_REL: '../', endpoint: endpoint ?? '', authentication, orbit: orbit(), clients: clientRow(),
      heroLibraryHref: '/logos/',
      hreflang: localizedHreflang(mcpPath),
      prompt: `<div class="mcp-composer">
        <p class="mcp-composer-message" id="mcp-agent-prompt">${escape(copy.pending)}</p>
        <div class="mcp-composer-toolbar">
          <div class="mcp-composer-tools" aria-hidden="true">
            <span class="mcp-composer-symbol">+</span><span class="mcp-composer-symbol">@</span>
            <span class="mcp-composer-agent"><img class="mcp-agent-spark" src="/assets/brand/mcp-claude-mark.svg" width="17" height="17" alt="">${escape(opus)}<span class="mcp-agent-chevron"></span></span>
          </div>
          <button class="mcp-button" type="button" data-copy="mcp-agent-prompt" data-copied="${escape(copy.copied)}">${escape(copy.copy)}</button>
        </div>
      </div>`,
      heroHeading: escape(copy.heading).replace(/\{(logo|emoji)\}/g, (_, kind) => {
        const [word, href, src, label] = kind === 'logo'
          ? [copy.headingLogo, '/logos/social/telegram/', '/assets/logos/svgs/telegram.svg', 'Telegram']
          : [copy.headingEmoji, '/emoji/activities/party-popper/', '/assets/emoji/pngs/apple/party-popper_1f389.png', '🎉'];
        return `<span class="mcp-heading-part">${escape(word)} <a class="mcp-heading-icon" href="${href}" aria-label="${label}"><img id="hero-img-${kind}" src="${src}" width="46" height="46" alt=""></a></span>`;
      }),
      tabs: copy.scenarios.map(([id, label], index) => `<button type="button" id="mcp-tab-${id}" data-scene="${id}" role="tab" aria-label="${escape(label)}" aria-controls="mcp-scene-${id}" aria-selected="${!index}" tabindex="${index ? -1 : 0}"><span class="mcp-tab-full">${escape(label)}</span><span class="mcp-tab-short" aria-hidden="true">${escape(copy.scenarioShortLabels[index])}</span></button>`).join(''),
      scenarios: scenarioPanels(copy, lang),
      catalog: catalog(copy, lang),
      plans: pricing(copy),
      faq: copy.faq.map(([question, answer, action]) => `<details class="faq-item">
        <summary class="faq-q">${escape(question)}</summary>
        <p class="faq-a">${escape(answer)}${action ? `<br><a href="${escape(action[1])}">${escape(action[0])}</a>` : ''}</p>
      </details>`).join(''),
    };
    const fillPlaceholders = html => html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!(key in values)) throw new Error(`Unknown MCP placeholder: ${key}`);
      return values[key];
    });
    let page = fillPlaceholders(template);
    if (lang !== DEFAULT) page = enChrome(page, 'mcp/index.html');
    page = lang === DEFAULT || lang === 'en'
      ? bakeI18n(page, dicts[lang])
      : localizedMirror(page, dicts[lang], mcpPath, lang);
    write(`${prefix.slice(1)}mcp/index.html`, page);

    // Other mirrors inherit the banner on the English home and catalog pages.
    if (lang !== DEFAULT && lang !== 'en') continue;
    const banner = bakeI18n(betaBanner.replace('href="/mcp/#connect"', `href="${prefix}mcp/#connect"`), dicts[lang]);
    const catalogFile = `${prefix.slice(1)}logos/index.html`;
    const catalogPage = read(catalogFile);
    const catalogMarker = /<!-- MCP-CATALOG:START -->[\s\S]*?<!-- MCP-CATALOG:END -->/;
    if (!catalogMarker.test(catalogPage)) throw new Error(`Missing MCP banner markers in ${catalogFile}`);
    write(catalogFile, catalogPage.replace(catalogMarker, () => `<!-- MCP-CATALOG:START -->\n${banner}\n<!-- MCP-CATALOG:END -->`));

    const homeFile = `${prefix.slice(1)}index.html`;
    const home = read(homeFile);
    const marker = /<!-- MCP:START -->[\s\S]*?<!-- MCP:END -->/;
    if (!marker.test(home)) throw new Error(`Missing MCP promo markers in ${homeFile}`);
    const heroMarker = /<!-- HERO-ALT-NAV:START -->[\s\S]*?<!-- HERO-ALT-NAV:END -->/;
    if (!heroMarker.test(home)) throw new Error(`Missing hero navigation markers in ${homeFile}`);
    const homeHeroNav = fillPlaceholders(heroAltNav.replace('{{heroLibraryHref}}', `${prefix}logos/`));
    write(homeFile, home
      .replace(heroMarker, () => `<!-- HERO-ALT-NAV:START -->\n${homeHeroNav}\n<!-- HERO-ALT-NAV:END -->`)
      .replace(marker, () => `<!-- MCP:START -->\n${banner}\n<!-- MCP:END -->`));
  }
  console.log(`${dryRun ? '[dry-run] ' : ''}MCP landing, setup guides and beta notice: ${LANGS.join(', ')}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
