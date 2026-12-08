(function () {
  'use strict';
  var EN = document.documentElement.lang !== 'ru';
  var T = EN ? {
    layer: "1 camada oculta", paint: "2 entradas de estilo ocultas", none: "Nada escondido encontrado",
    layersDone: "Exemplo: a variante escondida desapareceu. As camadas visíveis permanecem.",
    paintsDone: "Exemplo: o preenchimento e a sombra desactivados desapareceram. A camada em si permanece.",
    hint: "Tente ambos os botões. Em qualquer ordem.",
    clean: function (v) { return "Árvore limpa: " + v + "% da largura do exemplo"; },
    states: ["Cartão selecionado", "Desactivado removido", "Coberto removido"]
  } : {
    layer: "1 camada oculta", paint: "2 Gravações Ocultas de Design", none: "Não encontrado escondido.",
    layersDone: "Exemplo: A versão oculta é removida. As camadas visíveis são deixadas.",
    paintsDone: "Por exemplo, o elenco e a sombra estão desligados. A camada fica.",
    hint: "Tente ambos os botões, em qualquer ordem.",
    clean: function (v) { return "Árvore limpa: " + v + "% de largura do exemplo"; },
    states: ["Cartão selecionado", "Desligado remotamente", "Sobreposto remotamente"]
  };
  var layers = document.getElementById('cl-demo-layers');
  var paints = document.getElementById('cl-demo-paints');
  var count = document.getElementById('cl-demo-count');
  var result = document.getElementById('cl-demo-result');
  function update() {
    var parts = [];
    if (!layers.disabled) parts.push(T.layer);
    if (!paints.disabled) parts.push(T.paint);
    count.textContent = parts.length ? parts.join(', ') : T.none;
  }
  layers.addEventListener('click', function () {
    document.querySelector('[data-demo-layer]').hidden = true;
    layers.disabled = true;
    result.textContent = T.layersDone;
    update();
  });
  paints.addEventListener('click', function () {
    document.querySelectorAll('[data-demo-paint]').forEach(function (el) { el.hidden = true; });
    paints.disabled = true;
    result.textContent = T.paintsDone;
    update();
  });
  document.getElementById('cl-reset').addEventListener('click', function () {
    document.querySelectorAll('[data-demo-layer], [data-demo-paint]').forEach(function (el) { el.hidden = false; });
    layers.disabled = false;
    paints.disabled = false;
    result.textContent = T.hint;
    update();
  });
  var range = document.getElementById('cl-range');
  function compare() {
    var value = Number(range.value);
    document.getElementById('cl-clean-tree').style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)';
    document.getElementById('cl-scrub-line').style.left = value + '%';
    range.setAttribute('aria-valuetext', T.clean(value));
  }
  range.addEventListener('input', compare);
  compare();
  var art = document.getElementById('cl-sticky-art');
  var state = document.getElementById('cl-stack-state');
  var states = T.states;
  document.querySelectorAll('.cl-scroll-step').forEach(function (step) {
    var copy = art.cloneNode(true);
    copy.removeAttribute('id');
    copy.classList.add('cl-mobile-stage');
    copy.setAttribute('data-stage', step.getAttribute('data-stage'));
    var label = copy.querySelector('#cl-stack-state');
    label.removeAttribute('id');
    label.removeAttribute('aria-live');
    label.textContent = states[Number(step.getAttribute('data-stage'))];
    step.appendChild(copy);
  });
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    var stageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var stage = entry.target.getAttribute('data-stage');
          art.setAttribute('data-stage', stage);
          state.textContent = states[Number(stage)];
        }
      });
    }, { rootMargin: '-25% 0px -35% 0px', threshold: 0 });
    document.querySelectorAll('.cl-scroll-step').forEach(function (el) { stageObserver.observe(el); });
    if (!reduced) {
      var reveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('cl-reveal');
            reveal.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.cl-ba-copy, .cl-scroll-heading, .cl-scroll-step, .cl-manifesto h2, .cl-install-copy, .cl-final h2').forEach(function (el) { reveal.observe(el); });
    }
  }
})();
