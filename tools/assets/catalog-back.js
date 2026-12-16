(() => {
  const links = document.querySelectorAll('a[data-tools-back]');
  if (!links.length) {
    const gridSelector = '.tool-directory a[href]';

    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest(gridSelector);
      if (!link || link.target || link.hasAttribute('download')) return;
      const destination = new URL(link.href);
      if (destination.origin !== location.origin ||
          !destination.pathname.startsWith(location.pathname.replace(/index\.html$/, '')) ||
          destination.pathname === location.pathname) return;

      history.replaceState({ ...history.state, toolsCatalogScroll: window.scrollY }, '');
    });

    window.addEventListener('pageshow', event => {
      const wasTraversed = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
      const position = history.state?.toolsCatalogScroll;
      if ((event.persisted || wasTraversed) && Number.isFinite(position)) {
        requestAnimationFrame(() => window.scrollTo({ top: position, behavior: 'instant' }));
      }
    });
    return;
  }

  if (!document.referrer || history.length < 2) return;

  const referrer = new URL(document.referrer);
  const navigation = window.navigation;
  const previous = navigation?.entries()[navigation.currentEntry.index - 1];
  const source = previous ? new URL(previous.url) : referrer;

  for (const link of links) {
    if (source.origin !== location.origin ||
        source.pathname.replace(/index\.html$/, '') !== new URL(link.href).pathname) continue;

    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      history.back();
    });
  }
})();
