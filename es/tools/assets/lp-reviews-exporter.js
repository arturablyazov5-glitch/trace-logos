(function () {
  'use strict';
  var EN = document.documentElement.lang !== 'ru';
  var T = EN ? {
    running: "Corriendo la demo...", again: "↻ Ejecutar demo otra vez", skip: "Demo: saltar — ", write: "Demo: escribir la revisión a Markdown",
    done: "Demo: 3 opiniones · duplicado, vacío y solo emoji saltado",
    head: "# Opiniones\n\n- **Organización:** Tienda de muestras\n", date: 'Date', rating: 'Rating', reactions: 'Reactions',
    copied: "Dirección copiada ✓",
    labels: ["La lista se desplaza automáticamente", "Duplicados y líneas vacías se filtran", "Comentarios disponibles recogidos en Markdown"]
  } : {
    running: "Recolectando demos...", again: "Repita la demo", skip: "Demo: salta. ", write: "Demo: Grabamos una reseña en Markdown",
    done: "Demo listo: 3 opiniones · toma, vacía y emoji saltado",
    head: "#Revisiones\n\n- **Organización: **Ejemplo de la tienda\n", date: "Fecha.", rating: "Evaluación.", reactions: "Reacciones",
    copied: "Dirección copiada ✓",
    labels: ["La lista se desplaza automáticamente.", "Se eliminan dobles y líneas vacías", "Comentarios disponibles recogidos en Markdown"]
  };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var run = document.getElementById('rx-run');
  var feed = document.getElementById('rx-feed');
  var live = document.getElementById('rx-live-md');
  var status = document.getElementById('rx-status');
  var samples = [
    { name: "marina", date: "7 de agosto", rating: 5, text: "Es conveniente recoger una orden en el camino a casa.", reactions: '👍 2' },
    { name: "Ilya", date: "6 de agosto", rating: 4, text: "La entrega es rápida, pero el embalaje vale la pena mejorar." },
    { skip: "doble" },
    { name: "Anna.", date: "5 de agosto", rating: 5, text: "Respondió la pregunta antes de la compra." },
    { skip: "sólo un emoji" },
    { skip: "manta" }
  ];
  if (EN) {
    samples = [
      { name: 'Marina', date: "7 de agosto", rating: 5, text: "Es fácil recoger una orden en el camino a casa.", reactions: '👍 2' },
      { name: 'Ilya', date: "6 de agosto", rating: 4, text: "La entrega es rápida, pero el embalaje podría ser mejor." },
      { skip: 'duplicate' },
      { name: 'Anna', date: "5 de agosto", rating: 5, text: "Respondieron a mi pregunta antes de que yo comprara." },
      { skip: "emoji solamente" },
      { skip: "revisión vacía" }
    ];
  }
  run.addEventListener('click', async function () {
    if (run.disabled) return;
    run.disabled = true;
    run.textContent = T.running;
    document.querySelectorAll('[data-rx-entry]').forEach(function (item) { item.classList.remove('rx-skipped'); });
    feed.scrollTop = 0;
    live.textContent = T.head;
    var kept = 0;
    for (var i = 0; i < samples.length; i++) {
      var row = document.querySelector('[data-rx-entry="' + i + '"]');
      feed.scrollTo({ top: row.offsetTop - feed.offsetTop, behavior: reduced ? 'instant' : 'smooth' });
      if (!reduced) await new Promise(function (resolve) { setTimeout(resolve, 650); });
      var review = samples[i];
      if (review.skip) {
        row.classList.add('rx-skipped');
        status.textContent = T.skip + review.skip;
      } else {
        kept++;
        live.textContent += '\n## ' + kept + '. ' + review.name + '\n\n- **' + T.date + ':** ' + review.date + '\n- **' + T.rating + ':** ' + review.rating + '/5\n' + (review.reactions ? '- **' + T.reactions + ':** ' + review.reactions + '\n' : '') + '\n' + review.text + '\n\n---\n';
        live.scrollTop = live.scrollHeight;
        status.textContent = T.write;
      }
      document.getElementById('rx-progress').style.width = ((i + 1) / samples.length * 100) + '%';
    }
    status.textContent = T.done;
    feed.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    live.scrollTop = 0;
    run.disabled = false;
    run.textContent = T.again;
  });
  var sources = {
    yandex: { file: 'yandex_reviews.md', note: "Yandex.Maps y Yandex.Empresa: organización, fecha, evaluación y reacciones.", text: "#Revisiones\n\n- **Organización: **Ejemplo de la tienda\n**Revisión recogida: ** 1\n- **Clasificación media:** 5/5\n\nMarina.\n\n- **Fecha: * 7 de agosto*\n** Evaluación** 5/5\n- ¿Reacciones?\n\nEs conveniente recoger una orden en el camino a casa." },
    avito: { file: 'avito_reviews.md', note: "Reseñas del vendedor: desde la página testimonial o la tarjeta ad; la etapa de transacción y el anuncio se guardan.", text: "#Revisiones\n\n- **Vendedor: ** Ejemplo de vendedor\n**Revisión recogida: ** 1\n- **Clasificación media:** 5/5\n\n##1.\n\n- **Fecha:** 6 de agosto\n** Evaluación** 5/5\n**Consejo de la transacción: **La transacción ha tenido lugar\n- ** Anuncio: ** Lámpara de escritorio\n\nFue enviado el día de la compra." },
    house: { file: 'avito_house_reviews.md', note: "Opiniones sobre la casa y el LCD: estado de residencia, fotos y subsecciones de la revisión se guardan por separado.", text: "#Revisiones sobre la casa\n\n- **Objeto: ** Ejemplo de complejo residencial\n**Revisión recogida: ** 1\n* Nota media:** 4/5\n\n##1. Anna.\n\n- **Fecha:** 5 de agosto\n** Evaluación** 4/5\n- ** Estado: ** Vive en la casa.\n- **Foto:** 2\n\nSin autos, sin autos.\n\n**Desventajos: **Pequeño aparcamiento para invitados." },
    ozon: { file: 'ozon_reviews.md', note: "Si Ozon restringe el acceso sin autorización, aparece en el archivo una nota sobre descarga incompleta.", text: "#Revisiones\n\n- ** Mercancías: ** Ejemplo de bienes\n- **Revisiones recogidas:** 1 de 2\n* Nota media:** 4/5\n\nLa carga es incompleta: Ozon sólo da otras opiniones a los usuarios autorizados.\n\n##1.\n\n- **Fecha:** 06.08.2026\n** Evaluación** 4/5\n- **Foto/video:** 1\n\nEs necesario mejorar el embalaje." },
    telegram: { file: 'telegram_comments.md', note: "Telegram Web /k/ y /a/: Post metadatos, reacciones y archivos adjuntos de comentarios.", text: "# Comentarios en el post\n\n- **Posto: ** Ejemplo de publicación\n- **Fecha de publicación: ** 07.08.2026\n- ** Vistas:** 12\n- ** Transferencias: ** 1\n- **Reacciones en el puesto** 2\n** Comentarios recogidos: ** 1\n\nMarina.\n\n- **Fecha:** 07.08.2026, 12:00\n*Reacciones*\n\nAdjuntar un documento de ejemplo.\n\n- Ejemplo.pdf (24 KB)" }
  };
  if (EN) sources = {
    yandex: { file: 'yandex_reviews.md', note: "Yandex Maps y Yandex Business: organización, fecha, calificación y reacciones.", text: "# Opiniones\n\n- **Organización:** Tienda de muestras\n- **Revisiones recogidas:** 1\n- **Clasificación media:** 5/5\n\n## 1. Marina\n\n- **Fecha:** 7 de agosto\n- **Cena:** 5/5\n*Reacciones*\n\nEs fácil recoger una orden en el camino a casa." },
    avito: { file: 'avito_reviews.md', note: "Reseñas del vendedor: desde la página de reseñas o un listado; la etapa del trato y el listado se guardan.", text: "# Opiniones\n\n- **Vendedor de muestras\n- **Revisiones recogidas:** 1\n- **Clasificación media:** 5/5\n\n## 1. Ilya\n\n- **Fecha:** 6 de agosto\n- **Cena:** 5/5\n** Etapa de la obra:**\n- **Listing: **Lámpara de escritorio\n\nPagué el mismo día que pagué." },
    house: { file: 'avito_house_reviews.md', note: "Reseñas complejas de construcción y vivienda: estado de residencia, fotos y subsecciones de la revisión se guardan por separado.", text: "# Opiniones de edificios\n\n*Propiedad*: Complejo de viviendas de gran tamaño\n- **Revisiones recogidas:** 1\n* Nota media:** 4/5\n\n## 1. Anna\n\n- **Fecha:** 5 de agosto\n- **Cena:** 4/5\n- **Status:** Vive en el edificio\n- **Fotos:** 2\n\n**Courtyard:** Libre de autos.\n\n**Downsides:** Pocas plazas de aparcamiento para invitados." },
    ozon: { file: 'ozon_reviews.md', note: "Si Ozon restringe el acceso sin firmar, el archivo obtiene una nota sobre una exportación incompleta.", text: "# Opiniones\n\n- **Producto:** Producto de muestra\n- **Revisiones recogidas:** 1 de 2\n* Nota media:** 4/5\n\n√ Exportación incompleta: Ozon sirve a los demás exámenes sólo para los usuarios registrados.\n\n## 1. Ilya\n\n- **Fecha:** 06.08.2026\n- **Cena:** 4/5\n- **Fotos/videos:** 1\n\nEl embalaje podría ser mejor." },
    telegram: { file: 'telegram_comments.md', note: "Telegram Web /k/ y /a/: metadatos post, reacciones y detalles del archivo adjunto de comentarios.", text: "# Public comments\n\n- **Posto:** Publicación de muestra\n- ** Fecha de publicación:** 07.08.2026\n- **Dictamen:** 12\n- **Adelante:**\n- *Reacciones de postes*\n- **Comentarios recogidos**\n\n## 1. Marina\n\n- **Fecha:** 07.08.2026, 12:00\n*Reacciones*\n\nAdjuntar un documento de muestra.\n\n- Sample.pdf (24 KB)" }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-rx-source]'));
  function showSource(tab) {
    var data = sources[tab.dataset.rxSource];
    tabs.forEach(function (item) { var selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
    document.getElementById('rx-source-file').setAttribute('aria-labelledby', tab.id);
    document.getElementById('rx-source-filename').textContent = data.file;
    document.getElementById('rx-source-md').textContent = data.text;
    document.getElementById('rx-source-note').textContent = data.note;
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { showSource(tab); });
    tab.addEventListener('keydown', function (event) {
      var delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 0;
      var next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : delta ? (i + delta + tabs.length) % tabs.length : null;
      if (next === null) return;
      event.preventDefault(); tabs[next].focus(); showSource(tabs[next]);
    });
  });
  document.getElementById('rx-copy').addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText('chrome://extensions');
      var button = document.getElementById('rx-copy');
      button.textContent = T.copied;
      setTimeout(function () { button.textContent = 'chrome://extensions ↗'; }, 2000);
    } catch (error) { document.getElementById('rx-copy').textContent = 'chrome://extensions'; }
  });
  if (!('IntersectionObserver' in window)) return;
  var visual = document.querySelector('.rx-filter-visual');
  var labels = T.labels;
  var steps = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) { var stage = entry.target.dataset.rxStep; visual.dataset.stage = stage; visual.querySelector('.rx-filter-state').textContent = labels[Number(stage)]; } });
  }, { rootMargin: '-30% 0px -40% 0px', threshold: 0 });
  document.querySelectorAll('[data-rx-step]').forEach(function (step) { steps.observe(step); });
  if (reduced) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.remove('rx-pending'); observer.unobserve(entry.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.rx-reveal').forEach(function (section) { if (section.getBoundingClientRect().top > window.innerHeight) { section.classList.add('rx-pending'); observer.observe(section); } });
})();
