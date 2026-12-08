const _BASE = 'https://trace-logos.ru';

class SidebarContact extends HTMLElement {
  connectedCallback() {
    const lang   = (typeof window.__LANG__ === 'string' ? window.__LANG__ : null)
      || (['en', 'es', 'pt-br'].includes(location.pathname.split('/').filter(Boolean)[0])
        ? location.pathname.split('/').filter(Boolean)[0]
        : 'ru')
      || 'ru';
    const section = ['emoji', 'icons', 'logos'].find(k => location.pathname.includes('/' + k)) ?? 'logos';
    const dataUrl = section === 'emoji' ? `${_BASE}/emoji-index.json` : `${_BASE}/logos-index.json`;
    const dataLabel = section === 'emoji' ? 'emoji-index.json' : 'logos-index.json';
    const supportLabel = ({ en: 'Support', es: 'Soporte', 'pt-br': 'Suporte' })[lang] ?? 'Поддержка';

    this.innerHTML = `
      <div class="sidebar-label">${supportLabel}</div>
      <a class="sidebar-contact-social" href="https://t.me/mansurov_rafael" target="_blank" rel="noopener">
        <span>@mansurov_rafael</span>
        <img src="/assets/logos/svgs/telegram.svg" alt="" aria-hidden="true" width="14" height="14" loading="lazy">
      </a>
      <div class="sidebar-label" style="margin-top:14px">${({ ru: 'Для AI', en: 'For AI', es: 'Para IA', 'pt-br': 'Para IA' })[lang] ?? 'Для AI'}</div>
      <a href="${_BASE}/llms.txt" target="_blank" rel="noopener">llms.txt</a>
      <a href="${dataUrl}" target="_blank" rel="noopener">${dataLabel}</a>
    `;
  }
}

customElements.define('sidebar-contact', SidebarContact);
