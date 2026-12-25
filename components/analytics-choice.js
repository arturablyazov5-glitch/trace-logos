// The site statistics choice is independent of the existing cookie acknowledgement.
const traceChoice = (() => {
  const key = 'trace_analytics_consent';
  const supported = location.protocol === 'https:' && ['trace-logos.ru','www.trace-logos.ru'].includes(location.hostname);
  const copy = {
    ru: ['Сайт использует куки. Разрешить дополнительную аналитику Trace Logos? Она учитывает посещения, поиск, скачивания и ошибки. Для части визитов сохраняем координаты кликов.', 'Разрешить', 'Без доп. аналитики', 'Настроить аналитику Trace Logos'],
    en: ['This site uses cookies. Allow additional Trace Logos analytics for visits, searches, downloads and errors? We also record click positions for a sample of visits.', 'Allow', 'No extra analytics', 'Trace Logos analytics settings'],
    es: ['Usamos cookies. ¿Permitir análisis adicionales de Trace Logos sobre visitas, búsquedas, descargas y errores? Registramos las posiciones de los clics en algunas visitas.', 'Permitir', 'Sin análisis adicionales', 'Configurar análisis de Trace Logos'],
    'pt-br': ['Usamos cookies. Permitir análises adicionais do Trace Logos sobre visitas, buscas, downloads e erros? Registramos as posições dos cliques em algumas visitas.', 'Permitir', 'Sem análises adicionais', 'Configurar análises do Trace Logos']
  };
  const labels = copy[document.documentElement.lang.toLowerCase()] || copy.ru;
  function load() {
    if (!supported || !['replay','events'].includes(localStorage.getItem(key)) || document.getElementById('trace-counter')) return;
    const script = document.createElement('script');
    script.src = 'https://trace-analytics.tlgo.workers.dev/tracker.js';
    script.id = 'trace-counter';
    script.referrerPolicy = 'no-referrer';
    script.crossOrigin='anonymous';
    script.integrity='sha384-SP7lo0gpp+BCVUBaLFyOZz/YCIfS25lzdiF+EwqCYXBc0K8mGy7SJgBY2ZGxDKMH';
    document.head.appendChild(script);
  }
  function choose(value) {
    if (!supported) return;
    localStorage.setItem(key,value);
    window.dispatchEvent(new Event('trace:analytics-consent'));
    load();
  }
  function setup(open) {
    if (!supported) return;
    if (/\/consent\/?$/.test(location.pathname)) {
      const button = document.createElement('button');
      button.type='button';
      button.id='trace-privacy';
      button.textContent=labels[3];
      button.style.cssText='font:inherit;text-decoration:underline;cursor:pointer;margin:1em 0';
      button.onclick=()=>open(true);
      document.querySelector('main h1, h1')?.after(button);
    }
    window.addEventListener('storage',e=>{ if(e.key===key) load(); });
    load();
  }
  return {labels,choose,setup,enabled:supported && !new URLSearchParams(location.search).has('notrack'), decided:()=>['events','replay','off'].includes(localStorage.getItem(key))};
})();
