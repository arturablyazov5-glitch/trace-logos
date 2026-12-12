const HEADER_TEXT = {
  ru: { loading: 'загрузка...', home: "Trace Logo's, на главную", back: 'Вернуться в каталог', nav: 'Навигация' },
  en: { loading: 'Loading…', home: "Trace Logo's, home", back: 'Back to catalog', nav: 'Navigation' },
  'pt-br': { loading: 'Carregando…', home: "Trace Logo's, início", back: 'Voltar ao catálogo', nav: 'Navegação' },
  es: { loading: 'Cargando…', home: "Trace Logo's, inicio", back: 'Volver al catálogo', nav: 'Navegación' },
};
const documentLang = document.documentElement.lang.toLowerCase();
const _headerLang = Object.hasOwn(HEADER_TEXT, documentLang) ? documentLang : 'ru';
const _siteBase = _headerLang === 'ru' ? '/' : `/${_headerLang}/`;
const _assetsBase = '/';

class SiteHeader extends HTMLElement {
  _countFrame = 0;
  _hasCount = false;
  _onCount = event => this._setCount(event.detail);

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.render(HEADER_TEXT[_headerLang].loading);
    document.addEventListener('logos-count-ready', this._onCount);
    if (typeof window.__logosReadyCount === 'number') {
      this._setCount(window.__logosReadyCount);
    }
  }

  disconnectedCallback() {
    document.removeEventListener('logos-count-ready', this._onCount);
    cancelAnimationFrame(this._countFrame);
  }

  _setCount(count) {
    cancelAnimationFrame(this._countFrame);
    if (this._hasCount) {
      this.shadowRoot.querySelector('.sidebar-header-sub').textContent = this.iconCountText(count);
      return;
    }
    this._hasCount = true;
    this._countUp(count);
  }

  _countUp(target) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.render(this.iconCountText(target));
      return;
    }
    this.render(this.iconCountText(0));
    const sub = this.shadowRoot?.querySelector('.sidebar-header-sub');
    if (!sub) { this.render(this.iconCountText(target)); return; }
    const dur = 900;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      sub.textContent = this.iconCountText(Math.round(eased * target));
      if (p < 1) this._countFrame = requestAnimationFrame(step);
    };
    this._countFrame = requestAnimationFrame(step);
  }

  iconCountText(count) {
    const parts = location.pathname.split('/').filter(Boolean);
    const section = parts.find(part => !Object.hasOwn(HEADER_TEXT, part)) ?? 'logos';
    if (_headerLang === 'pt-br') {
      const noun = { emoji: 'emoji', logos: 'logotipo', icons: 'ícone' }[section] ?? 'logotipo';
      return `${count.toLocaleString('pt-BR')} ${noun}${count === 1 ? '' : 's'}`;
    }
    if (_headerLang === 'es') {
      const noun = { emoji: 'emoji', logos: 'logotipo', icons: 'icono' }[section] ?? 'logotipo';
      return `${count.toLocaleString('es')} ${noun}${count === 1 ? '' : 's'}`;
    }
    if (_headerLang === 'en') {
      if (section === 'emoji') return `${count} emoji`;
      if (section === 'logos') return `${count} logos`;
      return `${count} icons`;
    }
    if (section === 'emoji') return `${count} эмодзи`;
    if (section === 'logos') {
      const mod100 = Math.abs(count) % 100;
      const mod10 = mod100 % 10;
      if (mod100 >= 11 && mod100 <= 14) return `${count} логотипов`;
      if (mod10 === 1) return `${count} логотип`;
      if (mod10 >= 2 && mod10 <= 4) return `${count} логотипа`;
      return `${count} логотипов`;
    }
    const mod100 = Math.abs(count) % 100;
    const mod10 = mod100 % 10;
    if (mod100 >= 11 && mod100 <= 14) return `${count} иконок`;
    if (mod10 === 1) return `${count} иконка`;
    if (mod10 >= 2 && mod10 <= 4) return `${count} иконки`;
    return `${count} иконок`;
  }

  render(subtitle) {
    const variant = this.getAttribute('variant') || 'topbar';
    const isSidebar = variant === 'sidebar';
    const isBrand = variant === 'brand';
    const rootClass = isSidebar ? 'sidebar-header' : 'topbar';
    const backLink = isSidebar ? '' : `<a class="back-link" href="${_siteBase}">← ${HEADER_TEXT[_headerLang].back}</a>`;
    const brand = `
      <a class="brand" href="${_siteBase}" aria-label="${HEADER_TEXT[_headerLang].home}">
        <span class="sidebar-logo">
          <img src="${_assetsBase}assets/brand/logo.svg" alt="" width="32" height="32">
        </span>
        <span class="sidebar-header-text">
          <span class="sidebar-header-row">
            <span class="sidebar-header-name">Trace Logo's</span>
          </span>
          <span class="sidebar-header-sub">${subtitle}</span>
        </span>
      </a>
    `;

    this.shadowRoot.innerHTML = `
      <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :host { display: block; }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          height: 57px;
          padding: 0 18px;
          border-bottom: 1px solid #222;
          background: #161616;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: 10px;
          height: 57px;
          min-height: 57px;
          padding: 0 12px;
          border-bottom: 1px solid #222;
          background: #161616;
          overflow: hidden;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          color: #fff;
          text-decoration: none;
          border-radius: 8px;
          outline: none;
        }

        .sidebar-logo {
          width: 32px;
          height: 32px;
          min-width: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sidebar-logo img { width: 100%; height: 100%; display: block; object-fit: cover; }

        .sidebar-header-text {
          display: flex;
          flex-direction: column;
          gap: 1px;
          min-width: 0;
        }

        .sidebar-header-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .sidebar-header-name {
          font-size: 13px;
          font-weight: 600;
          color: #fff;
          white-space: nowrap;
        }

        .sidebar-header-sub {
          font-size: 11px;
          color: #555;
          white-space: nowrap;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 34px;
          padding: 0 12px;
          border: 1px solid #2a2a2a;
          border-radius: 8px;
          color: #ddd;
          background: #1e1e1e;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          font-size: 13px;
          text-decoration: none;
          white-space: nowrap;
        }

        .back-link:hover {
          border-color: #444;
          color: #fff;
          background: #242424;
        }

        @media (max-width: 820px) {
          .topbar { padding: 0 12px; }
        }
      </style>

      ${isBrand ? brand : `<nav class="${rootClass}" aria-label="${HEADER_TEXT[_headerLang].nav}">${brand}${backLink}</nav>`}
    `;
  }
}

customElements.define('site-header', SiteHeader);
