(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = document.documentElement.lang !== 'ru';
  var T = EN ? {
    scanning: "Escaneando la selección demo...", found: "Estilos externos y fichas encontradas. Haga clic en una capa.",
    picked: function (n) { return "Capa “" + n + "” se selecciona en el ejemplo."; },
    scenes: { title: ['Hero', "Texto → Dirección / Grande"], surface: ['Content', "Llenar → Superficie / Primaria"], button: ['Actions', "Token → color / acento"] },
    stageLabel: "Ejemplo de capa: "
  } : {
    scanning: "Echa un vistazo a la selección de la demostración...", found: "Estilos y fichas exteriores encontrados. Haga clic en la capa.",
    picked: function (n) { return "En el ejemplo, una capa de “" + n + '».'; },
    scenes: { title: ['Hero', "Texto por Heading/Large"], surface: ['Content', "Superficie de color/Primario"], button: ['Actions', "Token → color / acento"] },
    stageLabel: "Ejemplo de una capa: "
  };
  var demo = document.getElementById('ss-scan-demo');
  var scanButton = demo.querySelector('.ss-scan-action');
  var status = demo.querySelector('.ss-plugin-status');
  var rows = demo.querySelectorAll('.ss-result');
  var filters = demo.querySelectorAll('[data-filter]');
  var scanTimer;
  function scan() {
    clearTimeout(scanTimer);
    scanButton.disabled = true;
    demo.classList.remove('is-scanned');
    demo.classList.add('is-scanning');
    status.textContent = T.scanning;
    scanTimer = setTimeout(function () {
      demo.classList.remove('is-scanning');
      demo.classList.add('is-scanned');
      scanButton.disabled = false;
      status.textContent = T.found;
    }, reduced ? 0 : 1400);
  }
  scanButton.addEventListener('click', scan);
  rows.forEach(function (row) {
    row.setAttribute('aria-pressed', 'false');
    row.addEventListener('click', function () {
      demo.querySelectorAll('[data-node]').forEach(function (node) { node.classList.toggle('is-selected', node.dataset.node === row.dataset.target); });
      rows.forEach(function (item) { item.setAttribute('aria-pressed', String(item === row)); });
      status.textContent = T.picked(row.querySelector('b').textContent);
    });
  });
  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (item) { item.setAttribute('aria-pressed', String(item === filter)); });
      rows.forEach(function (row) { row.hidden = filter.dataset.filter !== 'all' && row.dataset.cat !== filter.dataset.filter; });
    });
  });
  var comparison = document.querySelector('.ss-drag-demo');
  comparison.querySelector('input').addEventListener('input', function () { comparison.style.setProperty('--ss-split', this.value + '%'); });
  var stage = document.querySelector('.ss-layer-stage');
  var scenes = T.scenes;
  function setStage(element, name) {
    element.querySelectorAll('[data-stage]').forEach(function (node) { node.classList.toggle('is-active', node.dataset.stage === name); });
    element.querySelector('.ss-stage-annotation').textContent = scenes[name][1];
    element.querySelector('#ss-stage-path, .ss-stage-path').textContent = scenes[name][0];
  }
  document.querySelectorAll('[data-scene]').forEach(function (scene) {
    var copy = stage.cloneNode(true);
    var path = copy.querySelector('#ss-stage-path');
    path.removeAttribute('id'); path.className = 'ss-stage-path';
    copy.querySelector('.ss-stage-annotation').removeAttribute('aria-live');
    setStage(copy, scene.dataset.scene);
    var mobile = document.createElement('div'); mobile.className = 'ss-mobile-stage'; mobile.setAttribute('aria-label', T.stageLabel + scenes[scene.dataset.scene][1]);
    mobile.appendChild(copy); scene.appendChild(mobile);
  });
  if ('IntersectionObserver' in window) {
    var sceneObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setStage(stage, entry.target.dataset.scene); });
    }, { rootMargin: '-20% 0px -35% 0px', threshold: 0 });
    document.querySelectorAll('[data-scene]').forEach(function (scene) { sceneObserver.observe(scene); });
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (!reduced) entry.target.classList.add('ss-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .1 });
    document.querySelectorAll('.ss h2, .ss-drag-demo, .ss-folder-scene').forEach(function (node) { revealObserver.observe(node); });
    var demoObserver = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) { scan(); demoObserver.disconnect(); }
    }, { threshold: .2 });
    demoObserver.observe(demo);
  } else { scan(); }
})();
