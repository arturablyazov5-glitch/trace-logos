import { initHeroShuffle } from './hero-shuffle.js';
import { getLang } from './i18n.js';

const setup = document.getElementById('connect');
const endpoint = setup.dataset.endpoint;
const language = getLang();
const name = 'trace-logos';
const siteMetrics = endpoint && (language === 'ru' || language === 'en') && location.origin === 'https://trace-logos.ru'
  ? new URL('/metrics/site', endpoint) : null;

function reportSetup(event, client) {
  if (!siteMetrics) return;
  void fetch(siteMetrics, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    keepalive: true,
    body: JSON.stringify({ event, client, language }),
  }).catch(() => {});
}

reportSetup('mcp_page_open');

const guide = 'https://trace-logos.ru/mcp-setup.md';
const claudeGuide = 'https://trace-logos.ru/mcp-setup-claude.md';
const guidePrompt = url => setup.dataset.guidePrompt.replace('{command}', `\`curl -fsSL ${url}\``);
const config = value => JSON.stringify(value, null, 2);

const clients = {
  codex: {
    docs: 'https://developers.openai.com/codex/mcp',
    value: guidePrompt(guide),
  },
  claude: {
    docs: claudeGuide,
    value: guidePrompt(claudeGuide),
  },
  cursor: {
    docs: 'https://cursor.com/docs/mcp',
    value: config({ mcpServers: { [name]: { url: endpoint } } }),
  },
  gemini: {
    docs: 'https://geminicli.com/docs/tools/mcp-server/',
    value: `gemini mcp add --transport http ${name} ${endpoint}`,
  },
  chatgpt: {
    docs: 'https://developers.openai.com/plugins/deploy/connect-chatgpt#add-the-mcp-server',
    value: endpoint ? new URL('/chatgpt', endpoint).href : '',
    copyLabel: setup.dataset.copyAddress,
    hint: setup.dataset.chatgptHint,
  },
  other: {
    docs: guide,
    value: guidePrompt(guide),
  },
};

const clientButtons = [...setup.querySelectorAll('[data-client]')];
const command = document.getElementById('mcp-agent-prompt');
const copy = setup.querySelector('.mcp-composer [data-copy]');
const pending = command.dataset.unavailable ?? command.textContent;
const promptCopyLabel = copy.textContent;
const composerTools = setup.querySelector('.mcp-composer-tools');
const connectionHint = document.createElement('p');
connectionHint.className = 'mcp-connection-hint';
connectionHint.hidden = true;
command.before(connectionHint);

const avatars = [...document.querySelectorAll('.mcp-demo-avatar')];
const demoInputs = document.querySelectorAll('.mcp-demo-composer input');

function updateClient(selectedTab) {
  const { client: id } = selectedTab.dataset;
  const client = clients[id];
  setup.dataset.selectedClient = id;
  const available = id === 'other' || Boolean(endpoint);
  const logo = selectedTab.querySelector('img');
  const label = selectedTab.textContent.trim();
  const demoPlaceholder = id === 'other'
    ? setup.dataset.demoOther
    : setup.dataset.demoClient.replace('{client}', () => label);
  for (const button of clientButtons) {
    button.setAttribute('aria-pressed', String(button === selectedTab));
  }
  document.getElementById('mcp-client-docs').href = client.docs;
  command.textContent = available ? client.value : pending;
  connectionHint.textContent = client.hint ?? '';
  connectionHint.hidden = !available || !client.hint;
  copy.hidden = !available;
  copy.dataset.copyLabel = client.copyLabel ?? promptCopyLabel;
  copy.textContent = copy.dataset.copyLabel;
  composerTools.hidden = id === 'chatgpt';
  copy.classList.remove('is-copied');
  for (const input of demoInputs) {
    input.placeholder = demoPlaceholder;
    input.setAttribute('aria-label', demoPlaceholder);
  }
  for (const avatar of avatars) {
    if (logo) {
      const image = logo.cloneNode();
      image.alt = label;
      avatar.replaceChildren(image);
    } else {
      avatar.textContent = label;
    }
  }
}

const connectCard = setup.querySelector('.mcp-connect-card');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let resizeAnimation;

for (const button of clientButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const from = connectCard.getBoundingClientRect().height;
    resizeAnimation?.cancel();
    updateClient(button);
    const to = connectCard.getBoundingClientRect().height;
    if (!reducedMotion.matches && Math.abs(from - to) > 1) {
      resizeAnimation = connectCard.animate(
        [{ height: `${from}px` }, { height: `${to}px` }],
        { duration: 260, easing: 'cubic-bezier(.2, .75, .25, 1)' },
      );
    }
  });
}
updateClient(clientButtons[0]);

for (const button of document.querySelectorAll('[data-copy]')) {
  button.dataset.copyLabel ||= button.textContent;
  let reset;
  button.addEventListener('click', async () => {
    const source = button.dataset.copy ? document.getElementById(button.dataset.copy) : button.previousElementSibling;
    const copiedClient = button === copy ? setup.dataset.selectedClient : null;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(source.textContent);
      } else {
        const field = document.createElement('textarea');
        field.value = source.textContent;
        field.readOnly = true;
        field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';
        document.body.append(field);
        try {
          field.select();
          field.setSelectionRange(0, field.value.length);
          if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
        } finally {
          field.remove();
        }
      }
      if (copiedClient) reportSetup('mcp_setup_copy', copiedClient);
      button.textContent = button.dataset.copied;
      button.classList.add('is-copied');
      clearTimeout(reset);
      reset = setTimeout(() => {
        button.textContent = button.dataset.copyLabel;
        button.classList.remove('is-copied');
      }, 1800);
    } catch {
      getSelection().selectAllChildren(source);
    }
  });
}

const tabs = [...document.querySelectorAll('[data-scene]')];
const panels = [...document.querySelectorAll('[data-scenario]')];
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    if (tab.getAttribute('aria-selected') === 'true') return;
    for (const button of tabs) {
      button.setAttribute('aria-selected', String(button === tab));
      button.tabIndex = button === tab ? 0 : -1;
    }
    for (const panel of panels) panel.hidden = panel.dataset.scenario !== tab.dataset.scene;
  });
}

document.querySelector('.mcp-scenarios').addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  const target = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length,
    Home: 0, End: tabs.length - 1 }[event.key];
  if (index < 0 || target === undefined) return;
  event.preventDefault();
  tabs[target].click();
  tabs[target].focus();
});

const popularGrid = document.querySelector('[data-popular]');
const popular = JSON.parse(popularGrid.dataset.popular);
const icons = [...popularGrid.querySelectorAll('img')];
if (popular.length > icons.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let visible = false;
  let slot = 0;
  let next = icons.length;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(popularGrid);
  setInterval(async () => {
    if (!visible || document.hidden) return;
    const icon = icons[slot++ % icons.length];
    const [src, name] = popular[next++ % popular.length];
    const image = new Image();
    image.src = src;
    try { await image.decode(); } catch { return; }
    await icon.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(90deg)' }], 170).finished;
    icon.src = src;
    icon.alt = name;
    icon.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0)' }], 170);
  }, 1300);
}

initHeroShuffle();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const format = new Intl.NumberFormat(document.documentElement.lang);
  const counters = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      counters.unobserve(target);
      const final = target.textContent;
      const total = Number(target.dataset.mcpCount);
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 650, 1);
        target.textContent = progress === 1 ? final : format.format(Math.round(total * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  });
  document.querySelectorAll('[data-mcp-count]').forEach(counter => counters.observe(counter));
}
