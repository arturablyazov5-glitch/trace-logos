class SectionNav extends HTMLElement {
  connectedCallback() {
    const base  = this.getAttribute('base') ?? '../';
    const pathLang = location.pathname.split('/').filter(Boolean)[0];
    const lang  = (typeof window.__LANG__ === 'string' ? window.__LANG__ : null)
      || (['en', 'es', 'pt-br'].includes(pathLang) ? pathLang : 'ru');
    const sectionHref = key => {
      if (lang === 'ru') return base + key + '/';
      const pathname = `/${key}/`;
      const prefix = (window.__LOCALIZED_PATHS__ ?? window.__ES_PATHS__)?.includes(pathname) ? lang : 'en';
      return `/${prefix}${pathname}`;
    };
    const current = ['logos', 'icons', 'emoji'].find(k => location.pathname.includes('/' + k)) ?? 'logos';

    const links = [
      { key: 'logos', ru: 'Лого',   en: 'Logos', es: 'Logos', 'pt-br': 'Logotipos',  href: sectionHref('logos') },
      { key: 'icons', ru: 'Иконки', en: 'Icons', es: 'Iconos', 'pt-br': 'Ícones', href: sectionHref('icons') },
      { key: 'emoji', ru: 'Эмодзи', en: 'Emoji', es: 'Emoji', 'pt-br': 'Emojis',  href: sectionHref('emoji') },
    ];

    this.innerHTML = links.map(({ key, href, ...labels }) => {
      const english = (lang === 'es' || lang === 'pt-br') && href.startsWith('/en/');
      const alternate = english ? ' hreflang="en" data-fallback-language="EN"' : '';
      return `<a href="${href}"${key === current ? ' class="active"' : ''}${alternate}>${labels[lang] ?? labels.ru}</a>`;
    }).join('');
  }
}

customElements.define('section-nav', SectionNav);
