import './emoji-fragment.js';
import { showToast } from './utils.js';
import { saveEmojiZip } from './emoji-actions.js';

const feedback = document.getElementById('toast').dataset;
document.querySelector('.emoji-selection')?.addEventListener('click', async event => {
  const button = event.target.closest('button[data-char], button[data-zip], button[data-combo]');
  if (!button || button.disabled) return;
  if (button.dataset.char || button.dataset.combo) {
    const text = button.dataset.char || button.closest('li').querySelector(button.dataset.combo === 'emoji' ? 'p span' : 'p').textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast(button.dataset.combo ? feedback.saved : feedback.copied + ' ' + text);
    } catch { showToast(feedback.copyError); }
    return;
  }
  const title = button.textContent;
  button.disabled = true;
  try {
    const files = [...button.closest('[data-set]').querySelectorAll('a[download]')].map(link => ({
      url: link.href, name: decodeURIComponent(link.pathname.split('/').pop()), license: link.dataset.license,
    }));
    button.textContent = button.dataset.wait;
    await saveEmojiZip(files, button.dataset.zip + '.zip', (n, total) => {
      button.textContent = button.dataset.wait + ' ' + n + '/' + total;
    });
  } catch { showToast(feedback.zipError); }
  finally {
    button.textContent = title;
    button.disabled = false;
  }
});
