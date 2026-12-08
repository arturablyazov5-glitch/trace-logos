(() => {
  const PICK_FILES_LABEL = "Selecionar arquivos";
  const SKIP_PHOTO_LABEL = "Esquece a foto.";
  const RESET_LABEL = "Começar de novo";

  const BUTTON_LABELS = Object.freeze({
    'watermark.html': {
      uploadPickBtn: PICK_FILES_LABEL,
      skipBtn: SKIP_PHOTO_LABEL,
      resetBtn: RESET_LABEL,
      downloadBtn: "Baixar",
    },
    'merge-pdf.html': {
      uploadPickBtn: "Selecionar PDF",
      cancelMergeBtn: "Cancelar",
      cancelMergeBtnPending: "Parar...",
      sortNameAz: "Desculpa.",
      sortNameZa: "Eu sou um.",
      sortSizeAsc: "^ tamanho",
      sortSizeDesc: "tamanho",
      downloadBtn: "Juntar e baixar",
      addMoreBtn: "Adicionar um PDF",
      resetBtn: RESET_LABEL,
    },
    'compress-webp.html': {
      uploadPickBtn: PICK_FILES_LABEL,
      skipBtn: SKIP_PHOTO_LABEL,
      resetBtn: RESET_LABEL,
      downloadBtn: "Baixar WebP",
      downloadZipBtn: "Baixar ZIP",
    },
  });

  function getCurrentPageKey() {
    const segments = window.location.pathname.split('/').filter(Boolean);
    const leaf = segments.pop();
    const slug = leaf === 'index.html' ? segments.pop() : leaf;
    return slug && (slug.endsWith('.html') ? slug : `${slug}.html`);
  }

  function getPageButtonLabels() {
    const pageKey = getCurrentPageKey();
    return BUTTON_LABELS[pageKey] || {};
  }

  function getButtonLabel(id, fallback = '') {
    const pageLabels = getPageButtonLabels();
    const value = pageLabels[id];
    return typeof value === 'string' && value ? value : fallback;
  }

  window.APP_BUTTON_LABELS = BUTTON_LABELS;
  window.getPageButtonLabels = getPageButtonLabels;
  window.getButtonLabel = getButtonLabel;
})();
