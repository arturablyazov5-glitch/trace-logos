(function () {
  'use strict';
  var EN = document.documentElement.lang !== 'ru';
  var T = EN
    ? {
        layers: function (n) { return n + (n === 1 ? " camada" : " camadas") + " selecionado"; },
        deleted: "Camadas selecionadas excluídas na demonstração. \"Reset demo\" restaura o layout.",
        stages: ["Seleccionado e copiado para a área de transferência", "Área de transferência mantida enquanto troca de páginas", "Camadas coladas na página “Sobre”"],
        demo: ' · demo',
        published: "Publicado em Português", allDone: "Todas as páginas de demonstração publicadas", again: "Executar a demonstração novamente ",
        publishing: "Publicando…", publishingPage: function (name) { return "Publicando “" + name + '” · demo'; },
        waiting: 'Waiting',
        copied: "Copiado. Colar o endereço na barra de endereços Chrome.", manual: "Copie o endereço manualmente: chrome://extensions"
      }
    : {
        layers: function (n) { return "Seleccionado. " + n + (n === 1 ? " camada" : n === 0 ? " camadas" : " camada"); },
        deleted: "Camadas selecionadas são removidas na demonstração. \"Retorne a demonstração\" irá restaurar o circuito.",
        stages: ["Selecionado e copiado para buffer", "Buffer salvo durante a transição", "Camadas inseridas na página \"Sobre o Estúdio\""],
        demo: " demo",
        published: "Publicado em Português", allDone: "Todas as páginas de demonstração publicadas", again: "Repetir a demonstração ",
        publishing: "Publicamente...", publishingPage: function (name) { return "Público \"" + name + "demo"; },
        waiting: "À espera.",
        copied: "Copiado. Coloque o endereço na barra de endereços do Chrome.", manual: "Copie o endereço manualmente: chrome://extensions"
      };
  var root = document.querySelector('.th-main');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var layers = Array.from(root.querySelectorAll('[data-layer]'));
  var objects = Array.from(root.querySelectorAll('[data-object]'));
  var count = document.getElementById('th-selected-count');
  var layerStatus = document.getElementById('th-layer-status');
  function selection() {
    var n = layers.filter(function (button) { return button.getAttribute('aria-pressed') === 'true'; }).length;
    count.textContent = n;
    layerStatus.textContent = T.layers(n);
    objects.forEach(function (object) {
      var button = layers.find(function (el) { return el.dataset.layer === object.dataset.object; });
      object.classList.toggle('th-picked', button.getAttribute('aria-pressed') === 'true');
    });
  }
  layers.forEach(function (button) {
    button.addEventListener('click', function () {
      var object = objects.find(function (el) { return el.dataset.object === button.dataset.layer; });
      object.classList.remove('th-deleted');
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      selection();
    });
  });
  document.getElementById('th-delete').addEventListener('click', function () {
    layers.forEach(function (button) {
      if (button.getAttribute('aria-pressed') !== 'true') return;
      objects.find(function (el) { return el.dataset.object === button.dataset.layer; }).classList.add('th-deleted');
      button.setAttribute('aria-pressed', 'false');
    });
    selection();
    layerStatus.textContent = T.deleted;
  });
  document.getElementById('th-restore').addEventListener('click', function () {
    layers.forEach(function (button) { button.setAttribute('aria-pressed', button.dataset.layer === 'content' ? 'false' : 'true'); });
    objects.forEach(function (object) { object.classList.remove('th-deleted'); });
    selection();
  });
  var transfer = root.querySelector('.th-transfer-visual');
  var transferStatus = document.getElementById('th-transfer-status');
  var stage = 0;
  var runningTransfer = false;
  var descriptions = T.stages;
  function setStage(value) {
    stage = value;
    transfer.dataset.transferStage = value;
    document.getElementById('th-transfer-key').textContent = value === 2 ? '⌘ V' : value === 1 ? '→' : '⌘ C';
    transferStatus.textContent = descriptions[value] + T.demo;
  }
  document.getElementById('th-transfer-run').addEventListener('click', function () {
    setStage((stage + 1) % 3);
    runningTransfer = true;
    window.setTimeout(function () { runningTransfer = false; }, 1400);
  });
  if ('IntersectionObserver' in window) {
    var storyObserver = new IntersectionObserver(function (entries) {
      if (runningTransfer || window.innerWidth <= 600) return;
      var beats = Array.from(root.querySelectorAll('.th-story-beat'));
      var nearest = beats.reduce(function (best, beat) {
        var rect = beat.getBoundingClientRect();
        var distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
        return !best || distance < best.distance ? { beat: beat, distance: distance } : best;
      }, null);
      if (nearest) setStage(Number(nearest.beat.dataset.stage));
    }, { rootMargin: '-25% 0px -25% 0px', threshold: [0, 0.2, 0.5] });
    root.querySelectorAll('.th-story-beat').forEach(function (el) { storyObserver.observe(el); });
    if (!reduced.matches) {
      root.classList.add('th-motion');
      var reveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('th-visible'); reveal.unobserve(entry.target); } });
      }, { threshold: 0.06 });
      root.querySelectorAll('[data-reveal]').forEach(function (el) { reveal.observe(el); });
    }
  }
  var publishButton = document.getElementById('th-publish-run');
  var publishPages = Array.from(root.querySelectorAll('[data-publish-page]'));
  var publishing = false;
  var timer;
  function publishStep(index) {
    if (index > 0) {
      var previous = publishPages[index - 1];
      previous.className = 'th-published';
      previous.querySelector('i').textContent = T.published;
    }
    document.getElementById('th-publish-count').textContent = index;
    document.getElementById('th-publish-fill').style.width = (index / 3 * 100) + '%';
    if (index === 3) {
      document.getElementById('th-publish-status').textContent = T.allDone;
      publishing = false;
      publishButton.disabled = false;
      publishButton.firstChild.textContent = T.again;
      return;
    }
    publishPages[index].className = 'th-publishing-now';
    publishPages[index].querySelector('i').textContent = T.publishing;
    document.getElementById('th-publish-status').textContent = T.publishingPage(publishPages[index].querySelector('span').textContent);
    timer = window.setTimeout(function () { publishStep(index + 1); }, reduced.matches ? 0 : 1100);
  }
  publishButton.addEventListener('click', function () {
    if (publishing) return;
    publishing = true;
    publishButton.disabled = true;
    publishPages.forEach(function (page) { page.className = ''; page.querySelector('i').textContent = T.waiting; });
    publishStep(0);
  });
  window.addEventListener('pagehide', function () { window.clearTimeout(timer); });
  document.getElementById('th-chrome-url').addEventListener('click', async function () {
    var status = document.getElementById('th-copy-status');
    try { await navigator.clipboard.writeText('chrome://extensions'); status.textContent = T.copied; }
    catch (error) { status.textContent = T.manual; }
  });
})();
