import { getLang, t } from './i18n.js';
import { milestoneKind } from './download-milestone-rules.js';

let dismissCurrent;
let styles;

function loadStyles() {
  if (!styles) styles = new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL('../css/download-milestone.css', import.meta.url).href;
    link.onload = resolve;
    link.onerror = () => { styles = null; link.remove(); reject(new Error('Milestone stylesheet unavailable')); };
    document.head.append(link);
  });
  return styles;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function sprinkle(card) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#b2a1ff', '#ffd373', '#76dbda', '#f39cc5'];
  for (let i = 0; i < 28; i++) {
    const piece = element('i', 'tl-mile-confetti');
    piece.setAttribute('aria-hidden', 'true');
    piece.style.backgroundColor = colors[i % colors.length];
    card.append(piece);
    const x = (Math.random() - .5) * 370;
    const y = 55 + Math.random() * 105;
    piece.animate([
      { transform: 'translate(0,0)', opacity: 0 },
      { transform: 'translate(' + x * .65 + 'px,' + -y + 'px) rotate(110deg)', opacity: 1, offset: .35 },
      { transform: 'translate(' + x + 'px,54px) rotate(300deg)', opacity: 0 },
    ], { duration: 850 + Math.random() * 500, delay: i * 6 }).onfinish = () => piece.remove();
  }
}

export async function showDownloadMilestone(ordinal, brand, anchor, format = 'svg') {
  const kind = milestoneKind(ordinal);
  if (!kind) return false;
  await loadStyles();
  dismissCurrent?.();
  const card = element('section', 'tl-mile tl-mile--' + kind);
  const close = element('button', 'tl-mile-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', t('detailCloseAriaLabel'));
  const message = element('div', 'tl-mile-message');
  message.setAttribute('role', 'status');
  const heading = element('div', 'tl-mile-heading', t('milestone.' + kind));
  const symbol = element('span', 'tl-mile-star', kind === 'sequence' ? '✶' : '✦');
  symbol.setAttribute('aria-hidden', 'true');
  heading.prepend(symbol);
  const number = element('strong', 'tl-mile-number', new Intl.NumberFormat(getLang()).format(ordinal));
  const thanksKey = format === 'embed' ? 'milestone.embed' : format.startsWith('copy-') ? 'milestone.copied' : 'milestone.thanks';
  message.append(heading, number, element('span', 'tl-mile-unit', t('milestone.unit')),
    element('p', 'tl-mile-thanks', t(thanksKey).replace('{brand}', () => brand)));
  card.append(message, close);
  document.body.append(card);
  function place() {
    const pad = 12;
    const box = card.getBoundingClientRect();
    const at = anchor?.isConnected && anchor.getBoundingClientRect();
    const visible = at && at.height && at.bottom > 0 && at.top < innerHeight;
    const left = visible ? at.left + at.width / 2 - box.width / 2 : innerWidth - box.width - 18;
    const above = visible && at.top - box.height - 10;
    const top = visible ? (above >= pad ? above : at.bottom + 10) : 76;
    card.style.left = Math.max(pad, Math.min(left, innerWidth - box.width - pad)) + 'px';
    card.style.top = Math.max(pad, Math.min(top, innerHeight - box.height - pad)) + 'px';
  }
  place();
  if (kind !== 'round') sprinkle(card);
  let timer;
  function dismiss() {
    clearTimeout(timer);
    window.removeEventListener('resize', place);
    document.removeEventListener('scroll', place, true);
    document.removeEventListener('keydown', onKey);
    const restoreFocus = document.activeElement === close;
    card.remove();
    if (restoreFocus && anchor?.isConnected) anchor.focus({ preventScroll: true });
    dismissCurrent = null;
  }
  function onKey(e) { if (e.key === 'Escape') dismiss(); }
  function startTimer() { clearTimeout(timer); timer = setTimeout(dismiss, kind === 'round' ? 8000 : 12000); }
  card.onpointerenter = card.onfocusin = () => clearTimeout(timer);
  card.onpointerleave = card.onfocusout = startTimer;
  close.onclick = dismiss;
  dismissCurrent = dismiss;
  window.addEventListener('resize', place);
  document.addEventListener('scroll', place, true);
  document.addEventListener('keydown', onKey);
  startTimer();
  return true;
}
