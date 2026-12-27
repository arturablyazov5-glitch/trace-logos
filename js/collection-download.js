import { ensureJSZip } from './vendor-loader.js';

const button = document.querySelector('[data-zip]');
const status = document.querySelector('.collection-status');
const errors = {
  ru: 'Не удалось скачать все файлы. Попробуйте ещё раз.',
  en: 'Some files could not be downloaded. Please try again.',
  es: 'No se pudieron descargar todos los archivos. Vuelve a intentarlo.',
  'pt-br': 'Não foi possível baixar todos os arquivos. Tente novamente.',
};

button.addEventListener('click', async () => {
  const sources = [...document.querySelectorAll('.collection-grid [data-source]')];
  let done = 0;
  const controller = new AbortController();
  button.disabled = true;
  status.textContent = '0 / ' + sources.length;
  try {
    const Zip = await ensureJSZip();
    const zip = new Zip();
    // Limit parallel transfers on mobile. Prefixes preserve the display order
    // and prevent collisions between identical filenames in different folders.
    for (let start = 0; start < sources.length; start += 5) {
      await Promise.all(sources.slice(start, start + 5).map(async (card, index) => {
        const url = card.dataset.source;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error(url);
        const blob = await response.blob();
        if (!blob.size) throw new Error(url);
        const name = decodeURIComponent(url.split('/').pop()).replace(/[\\/]/g, '-');
        zip.file(String(start + index + 1).padStart(3, '0') + '-' + name, blob);
        status.textContent = ++done + ' / ' + sources.length;
      }));
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(await zip.generateAsync({ type: 'blob' }));
    a.download = button.dataset.zip + '.zip';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    status.textContent = '';
  } catch {
    controller.abort();
    status.textContent = errors[document.documentElement.lang.toLowerCase()] || errors.en;
  } finally { button.disabled = false; }
});
