(function () {
  'use strict';
  var EN = document.documentElement.lang !== 'ru';
  var T = EN ? {
    running: "A executar a demonstração...", again: "Execute a demonstração novamente", skip: "Demonstração: skipping — ", write: "Demonstração: escrevendo a revisão para Markdown",
    done: "Demo feito: 3 comentários · duplicar, vazio e emoji-somente ignorado",
    head: "Revisão\n\n- **Organização:** Loja de amostras\n", date: 'Date', rating: 'Rating', reactions: 'Reactions',
    copied: "Endereço copiado ⇩",
    labels: ["A lista rola automaticamente", "Duplicados e linhas vazias são filtradas", "Avaliações disponíveis coletadas em Markdown"]
  } : {
    running: "A recolher demos...", again: "Repetir a demonstração", skip: "Demonstração: saltar. ", write: "Demonstração: Gravamos uma avaliação em Markdown",
    done: "Demonstração pronta: 3 avaliações · tomar, vazio e emoji pulou",
    head: "Revisão\n\n- **Organização: **Exemplo da loja\n", date: "Encontro.", rating: "Avaliação.", reactions: "Reações",
    copied: "Endereço copiado ⇩",
    labels: ["A lista rola automaticamente.", "Duplas e linhas vazias são eliminadas", "Avaliações disponíveis coletadas em Markdown"]
  };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var run = document.getElementById('rx-run');
  var feed = document.getElementById('rx-feed');
  var live = document.getElementById('rx-live-md');
  var status = document.getElementById('rx-status');
  var samples = [
    { name: "marina", date: "7 de Agosto", rating: 5, text: "É conveniente pegar um pedido no caminho para casa.", reactions: '👍 2' },
    { name: "Ilya", date: "6 de Agosto", rating: 4, text: "A entrega é rápida, mas a embalagem vale a pena melhorar." },
    { skip: "duplo" },
    { name: "Anna.", date: "5 de Agosto", rating: 5, text: "Respondi à pergunta antes da compra." },
    { skip: "apenas um emoji" },
    { skip: "cobertor" }
  ];
  if (EN) {
    samples = [
      { name: 'Marina', date: "7 de Agosto", rating: 5, text: "É fácil pegar uma ordem no caminho para casa.", reactions: '👍 2' },
      { name: 'Ilya', date: "6 de Agosto", rating: 4, text: "A entrega é rápida, mas a embalagem poderia ser melhor." },
      { skip: 'duplicate' },
      { name: 'Anna', date: "5 de Agosto", rating: 5, text: "Responderam à minha pergunta antes de eu comprar." },
      { skip: "Apenas emoji" },
      { skip: "revisão vazia" }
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
    yandex: { file: 'yandex_reviews.md', note: "Yandex.Maps e Yandex.Negócios: organização, data, avaliação e reações.", text: "Revisão\n\n- **Organização: **Exemplo da loja\n- **Revisão recolhida: ** 1\n- ** Classificação média: ** 5/5\n\nMarina.\n\n- ** Data: ** 7 de Agosto\n- ** Avaliação: ** 5/5\n- **Reacções: ** ?? 2\n\nÉ conveniente pegar um pedido no caminho para casa." },
    avito: { file: 'avito_reviews.md', note: "Resenhas do vendedor: a partir da página de depoimentos ou do cartão de anúncio; a fase de transação e o anúncio são salvos.", text: "Revisão\n\n- **Vendedor: ** Exemplo de vendedor\n- **Revisão recolhida: ** 1\n- ** Classificação média: ** 5/5\n\n#1.\n\n- ** Data: ** 6 de Agosto\n- ** Avaliação: ** 5/5\n**Fase da transação: **A transação ocorreu\n- **Anúncio:** Lâmpada de secretária\n\nFoi enviado no dia da compra." },
    house: { file: 'avito_house_reviews.md', note: "Resenhas sobre a casa e LCD: status de residência, fotos e subseções da revisão são salvas separadamente.", text: "Revisão da casa\n\n- **Object: ** Exemplo de complexo residencial\n- **Revisão recolhida: ** 1\n- ** Classificação média: ** 4/5\n\n#1. Anna.\n\n- Data: 5 de Agosto\n- ** Avaliação:** 4/5\n- Status: ** Mora na casa.\n- **Foto:** 2\n\nNada de carros, nada de carros.\n\n**Desvantagens: **Pequeno estacionamento para hóspedes." },
    ozon: { file: 'ozon_reviews.md', note: "Se Ozon restringir o acesso sem autorização, aparece no arquivo uma nota sobre descarga incompleta.", text: "Revisão\n\n- ** Mercadorias: ** Exemplo de mercadorias\n- **Revistas recolhidas:** 1 de 2\n- ** Classificação média: ** 4/5\n\nO envio está incompleto: Ozon só dá outras revisões aos usuários autorizados.\n\n#1.\n\n- ** Data: ** 06.08.2026\n- ** Avaliação:** 4/5\n- **Foto/vídeo:** 1\n\nA embalagem tem de ser melhorada." },
    telegram: { file: 'telegram_comments.md', note: "Web do Telegram /k/ e /a/: Postar metadados, reações e comentários anexos.", text: "# Comentários sobre o post\n\n- ** Post: ** Exemplo de publicação\n- ** Data do correio: ** 07.08.2026\n- ** Vistas: ** 12\n- ** Transferências: ** 1\n- **Reacções no posto:**2\n- ** Comentários recolhidos: ** 1\n\nMarina.\n\n- ** Data: ** 07.08.2026, 12:00\n- **Reacções:**1\n\nAnexar um documento de exemplo.\n\n- ? Exemplo.pdf (24 KB)" }
  };
  if (EN) sources = {
    yandex: { file: 'yandex_reviews.md', note: "Yandex Mapas e Yandex Negócios: organização, data, classificação e reações.", text: "Revisão\n\n- **Organização:** Loja de amostras\n- **Revisão recolhida:** 1\n- ** Classificação média: ** 5/5\n\n# # 1. Marina\n\n- ** Data: ** 7 de Agosto\n- **Rating:** 5/5\n- **Reacções: ** 2\n\nÉ fácil pegar uma ordem no caminho para casa." },
    avito: { file: 'avito_reviews.md', note: "Resenhas do vendedor: a partir da página de resenhas ou de uma listagem; a etapa de negócio e a listagem são salvas.", text: "Revisão\n\n- **Vendedor:** Vendedor de amostras\n- **Revisão recolhida:** 1\n- ** Classificação média: ** 5/5\n\n# # 1. Ilya\n\n- ** Data: ** 6 de Agosto\n- **Rating:** 5/5\n- ** Fase de negócio:** Promoção concluída\n- **Lista:**Luz de secretária\n\nEnviou no mesmo dia que eu paguei." },
    house: { file: 'avito_house_reviews.md', note: "Avaliações de edifícios e habitação complexos: status de residência, fotos e subseções da revisão são salvas separadamente.", text: "# Resenhas de construção\n\n- **Propriedade:** Complexo de alojamento de amostras\n- **Revisão recolhida:** 1\n- ** Classificação média: ** 4/5\n\n# # 1. Anna\n\n- **Data: ** 5 de Agosto\n- **Rating:** 4/5\n- ** Status:** Vive no edifício\n- **Fotos:** 2\n\n**Courtyard:** Livre de carros.\n\n**Downsides:** Poucos lugares de estacionamento para hóspedes." },
    ozon: { file: 'ozon_reviews.md', note: "Se o Ozon restringir o acesso sem entrar, o arquivo recebe uma nota sobre uma exportação incompleta.", text: "Revisão\n\n- **Produto:**Produto da amostra\n- **Revistas recolhidas:** 1 de 2\n- ** Classificação média: ** 4/5\n\n> Exportação incompleta: Ozon serve os comentários restantes apenas para usuários assinados.\n\n# # 1. Ilya\n\n- ** Data: ** 06.08.2026\n- **Rating:** 4/5\n- **Fotos/vídeos:** 1\n\nA embalagem podia ser melhor." },
    telegram: { file: 'telegram_comments.md', note: "Telegram Web /k/ e /a/: postar metadados, reações e comentar detalhes do anexo.", text: "# Postar comentários\n\n- **Posto:** Publicação da amostra\n- ** Data de publicação: ** 07.08.2026\n- ** Vistas: ** 12\n- **Avante:**1\n- ** Reacções pós: ** 2\n- **Comentários recolhidos: ** 1\n\n# # 1. Marina\n\n- ** Data: ** 07.08.2026, 12:00\n- **Reacções:**1\n\nAnexando um documento de exemplo.\n\n- Amostra.pdf (24 KB)" }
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
