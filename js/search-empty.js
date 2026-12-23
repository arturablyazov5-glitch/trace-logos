import { getLang, t } from './i18n.js';
import { normalize, displayAddress } from './logo-finder-route.js';

const lang = getLang();
const finderPath = (lang === 'ru' ? '' : '/' + lang) + '/tools/logo-finder/';

export function openLogoFinder(url) {
  const address = displayAddress(url);
  try {
    sessionStorage.setItem('tl:finder', address);
  } catch {
    location.assign(finderPath + '#website=' + encodeURIComponent(address));
    return;
  }
  location.assign(finderPath + '#from-catalog');
}

// Both the compact header and the homepage use the same keyboard-selectable action.
export function renderEmptySearch(dropdown, input, close, withLogos = true) {
  const row = document.createElement('div');
  row.className = 'sd-empty';
  row.textContent = t('emptySearchText');
  dropdown.replaceChildren(row);
  if (!withLogos) return;

  const link = document.createElement('a');
  link.className = 'sd-item sd-finder';
  link.setAttribute('role', 'option');
  link.href = finderPath;
  link.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
  link.append(t('footerTool_logo-finder'));
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = normalize(input.value);
    const field = document.getElementById('lf-url');
    if (field) {
      // The header can also be used from the finder page itself.
      event.preventDefault();
      close();
      field.focus();
      if (url) {
        field.value = displayAddress(url);
        field.form.requestSubmit();
      } else {
        field.select();
      }
    } else if (url) {
      event.preventDefault();
      openLogoFinder(url);
    }
  });
  row.append(link);
}
