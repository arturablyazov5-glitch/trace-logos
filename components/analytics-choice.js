// Every environment presents the same choice. Only the production site can load the counter.
const traceChoice = (() => {
  const key = 'trace_analytics_consent';
  const production = location.protocol === 'https:' && ['trace-logos.ru','www.trace-logos.ru'].includes(location.hostname);
  const copy = {
    ru: {
      text: 'Сайт использует куки. Разрешить дополнительную аналитику Trace Logos? Она учитывает посещения, время просмотра участков страницы, поиск, скачивания и ошибки. Для части визитов сохраняем координаты кликов.',
      btn: 'Разрешить',
      decline: 'Без доп. аналитики',
      settings: 'Настроить аналитику Trace Logos',
      btnAccepted: 'Кайф!',
      more: 'Подробнее',
      moreHref: '/consent/'
    },
    en: {
      text: 'This site uses cookies. Allow additional Trace Logos analytics for visits, time spent on page sections, searches, downloads and errors? We also record click positions for a sample of visits.',
      btn: 'Allow',
      decline: 'No extra analytics',
      settings: 'Trace Logos analytics settings',
      btnAccepted: 'Nice!',
      more: 'Learn more',
      moreHref: '/en/consent/'
    },
    es: {
      text: 'Usamos cookies. ¿Permitir análisis adicionales de Trace Logos sobre visitas, tiempo de visualización de cada sección, búsquedas, descargas y errores? Registramos las posiciones de los clics en algunas visitas.',
      btn: 'Permitir',
      decline: 'Sin análisis adicionales',
      settings: 'Configurar análisis de Trace Logos',
      btnAccepted: 'Listo',
      more: 'Más información',
      moreHref: '/en/consent/'
    },
    'pt-br': {
      text: 'Usamos cookies. Permitir análises adicionais do Trace Logos sobre visitas, tempo em cada seção, buscas, downloads e erros? Registramos as posições dos cliques em algumas visitas.',
      btn: 'Permitir',
      decline: 'Sem análises adicionais',
      settings: 'Configurar análises do Trace Logos',
      btnAccepted: 'Pronto!',
      more: 'Saiba mais',
      moreHref: '/en/consent/'
    },
  };
  const labels = copy[document.documentElement.lang.toLowerCase()] || copy.ru;
  function decision() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function load() {
    if (!production || !['replay','events'].includes(decision()) || document.getElementById('trace-counter')) return;
    if (new URLSearchParams(location.search).has('notrack') || localStorage.getItem('tl_notrack')) return;
    const script = document.createElement('script');
    script.src = 'https://trace-analytics.tlgo.workers.dev/tracker-v4.js';
    script.id = 'trace-counter';
    script.referrerPolicy = 'no-referrer';
    script.crossOrigin='anonymous';
    script.integrity='sha384-PKbh6xEZaGWkdUadyk+EVnCtmVtSbtZJsEfGFRQYqK27YSBtJBnFnUwmkWDtZVEu';
    document.head.appendChild(script);
  }
  function choose(value) {
    try { localStorage.setItem(key, value); } catch { return; }
    window.dispatchEvent(new Event('trace:analytics-consent'));
    load();
  }
  function setup(open) {
    if (/\/consent\/?$/.test(location.pathname)) {
      const button = document.createElement('button');
      button.type='button';
      button.id='trace-privacy';
      button.textContent=labels.settings;
      button.style.cssText='font:inherit;text-decoration:underline;cursor:pointer;margin:1em 0';
      button.onclick=()=>open(true);
      document.querySelector('main h1, h1')?.after(button);
    }
    window.addEventListener('storage',e=>{ if(e.key===key) load(); });
    load();
  }
  return { labels, choose, setup, decided: () => ['events', 'replay', 'off'].includes(decision()) };
})();
