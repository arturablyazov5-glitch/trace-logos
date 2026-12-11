import { initHeroShuffle } from './hero-shuffle.js';

const setup = document.getElementById('connect');
const endpoint = setup.dataset.endpoint;
const english = document.documentElement.lang === 'en';
const localized = (ru, en) => english ? en : ru;
const name = 'trace-logos';
const guide = 'https://trace-logos.ru/mcp-setup.md';
const setupPrompt = localized(
  `Выполни инструкции из файла: сначала прочитай его командой \`curl -fsSL ${guide}\`.`,
  `Follow the instructions in the file. Read it first with \`curl -fsSL ${guide}\`.`,
);
const claudeGuide = 'https://trace-logos.ru/mcp-setup-claude.md';
const config = value => JSON.stringify(value, null, 2);

const clients = {
  codex: {
    docs: 'https://developers.openai.com/codex/mcp',
    value: setupPrompt,
  },
  claude: {
    docs: claudeGuide,
    value: localized(
      `Выполни инструкции из файла: сначала прочитай его командой \`curl -fsSL ${claudeGuide}\`.`,
      `Follow the instructions in the file. Read it first with \`curl -fsSL ${claudeGuide}\`.`,
    ),
  },
  cursor: {
    docs: 'https://cursor.com/docs/mcp',
    value: config({ mcpServers: { [name]: { url: endpoint } } }),
  },
  gemini: {
    docs: 'https://geminicli.com/docs/tools/mcp-server/',
    value: `gemini mcp add --transport http ${name} ${endpoint}`,
  },
  other: {
    docs: guide,
    value: setupPrompt,
  },
};

const clientButtons = [...setup.querySelectorAll('[data-client]')];
const command = document.getElementById('mcp-agent-prompt');
const copy = setup.querySelector('.mcp-composer [data-copy]');
const pending = command.textContent;
const avatars = [...document.querySelectorAll('.mcp-demo-avatar')];
const demoInputs = document.querySelectorAll('.mcp-demo-composer input');

function updateClient(selectedTab) {
  const { client: id } = selectedTab.dataset;
  const client = clients[id];
  const available = id === 'other' || Boolean(endpoint);
  const logo = selectedTab.querySelector('img');
  const label = selectedTab.textContent.trim();
  const demoPlaceholder = id === 'other'
    ? localized('Сообщение для агента', 'Message your agent')
    : localized(`Сообщение для ${label}`, `Message ${label}`);
  for (const button of clientButtons) {
    button.setAttribute('aria-pressed', String(button === selectedTab));
  }
  document.getElementById('mcp-client-docs').href = client.docs;
  command.textContent = available ? client.value : pending;
  copy.hidden = !available;
  copy.textContent = copy.dataset.copyLabel || copy.textContent;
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
