(() => {
  const PICK_FILES_LABEL = "Elegir archivos";
  const SKIP_PHOTO_LABEL = "Saltea la foto.";
  const RESET_LABEL = "Empieza de nuevo.";

  const BUTTON_LABELS = Object.freeze({
    'watermark.html': {
      uploadPickBtn: PICK_FILES_LABEL,
      skipBtn: SKIP_PHOTO_LABEL,
      resetBtn: RESET_LABEL,
      downloadBtn: "Descargar",
    },
    'merge-pdf.html': {
      uploadPickBtn: "Elegir PDF",
      cancelMergeBtn: "Cancelar",
      cancelMergeBtnPending: "Parar...",
      sortNameAz: "Lo siento.",
      sortNameZa: "Soy un.",
      sortSizeAsc: "^ tamaño",
      sortSizeDesc: "tamaño",
      downloadBtn: "Unir y descargar",
      addMoreBtn: "Agregar un PDF",
      resetBtn: RESET_LABEL,
    },
    'compress-webp.html': {
      uploadPickBtn: PICK_FILES_LABEL,
      skipBtn: SKIP_PHOTO_LABEL,
      resetBtn: RESET_LABEL,
      downloadBtn: "Descargar WebP",
      downloadZipBtn: "Descargar ZIP",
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
