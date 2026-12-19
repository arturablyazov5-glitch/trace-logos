const key = 'trace-logos:winter';
const labels = {
  ru: ['Снег', 'Выключить снег', 'Включить снег'],
  en: ['Snow', 'Turn off snow', 'Turn on snow'],
  es: ['Nieve', 'Desactivar nieve', 'Activar nieve'],
  'pt-br': ['Neve', 'Desativar neve', 'Ativar neve'],
};

// Each of the six rays bends into a frond or the trunk, including its two side branches.
const snow = [
  [12,12, 12,7, 12,1.5, 9,4, 10.5,5.5, 12,7, 13.5,5.5, 15,4],
  [12,12, 16.33,9.5, 21.09,6.75, 17.43,5.4, 16.88,7.45, 16.33,9.5, 18.38,10.05, 20.43,10.6],
  [12,12, 16.33,14.5, 21.09,17.25, 20.43,13.4, 18.38,13.95, 16.33,14.5, 16.88,16.55, 17.43,18.6],
];
for (const ray of snow.slice()) snow.push(ray.map(n => 24 - n));

const palm = [
  [13,9, 12.5,3, 18,1.8, 13,9, 14,6, 15.6,5.4, 16,3.8, 18,1.8],
  [13,9, 18,3.6, 23,9.5, 13,9, 16,8, 18.2,9, 20,8.2, 23,9.5],
  [13,9, 19.5,9.3, 19.5,16.5, 13,9, 15,10.6, 15.9,13, 17.4,13.5, 19.5,16.5],
  [13,9, 12,16, 7,21.5, 4,22, 8,20.5, 11,21, 14,21, 16.5,22],
  [13,9, 5.2,8, 4,15.7, 13,9, 10,10, 8.7,12.5, 6,13, 4,15.7],
  [13,9, 8,2, 1,8.5, 13,9, 9.5,7, 6.4,8.1, 4,7.5, 1,8.5],
];

function drawIcon(buttons, progress) {
  snow.forEach((ray, i) => {
    const n = ray.map((value, j) => value + (palm[i][j] - value) * progress);
    const d = `M${n.slice(0, 2)}Q${n.slice(2, 6)}M${n.slice(6, 8)}Q${n.slice(8)}`;
    for (const button of buttons) button.firstElementChild.children[i].setAttribute('d', d);
  });
}

export function mountWinterToggle(start) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const [name, turnOff, turnOn] = labels[document.documentElement.lang.toLowerCase()] ?? labels.en;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('./winter-toggle.css', import.meta.url);
  document.head.append(css);

  // The catalog has separate desktop and mobile headers. Some category pages have no language menu.
  const buttons = [];
  for (const header of document.querySelectorAll('.site-header, .center > .topbar, #mobile-header')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'winter-toggle';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', name);
    button.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        ${snow.map(() => '<path/>').join('')}
      </svg>`;
    button.addEventListener('click', () => {
      preference = stop ? 'off' : 'on';
      try { localStorage.setItem(key, preference); } catch { /* Session-only when storage is blocked. */ }
      sync(button);
    });
    header.insertBefore(button, header.querySelector('lang-switcher, .burger-btn'));
    buttons.push(button);
  }

  let progress;
  let frame;
  function morph(to) {
    cancelAnimationFrame(frame);
    if (progress === undefined || motion.matches || progress === to) {
      progress = to;
      drawIcon(buttons, to);
      return;
    }
    const from = progress;
    const began = performance.now();
    function step(now) {
      const t = Math.max(0, Math.min(1, (now - began) / 420));
      progress = from + (to - from) * t * t * (3 - 2 * t);
      drawIcon(buttons, progress);
      if (t < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  let preference;
  let stop;
  let cancelExit;
  try { preference = localStorage.getItem(key); } catch { /* Use the system default. */ }
  function sync(trigger) {
    const enabled = preference === 'on' || (preference !== 'off' && !motion.matches);
    for (const button of buttons) {
      button.setAttribute('aria-checked', String(enabled));
      button.dataset.hint = enabled ? turnOff : turnOn;
    }
    morph(enabled ? 0 : 1);
    if (enabled || motion.matches) {
      cancelExit?.();
      cancelExit = null;
    }
    if (enabled && !stop) stop = start();
    if (!enabled && stop) {
      cancelExit = stop(motion.matches ? null : trigger, () => { cancelExit = null; });
      stop = null;
    }
  }
  motion.addEventListener('change', () => sync());
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    sync();
  });
  sync();
}
