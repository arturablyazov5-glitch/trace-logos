/**
 * blog-sort.js — client-side sort for the blog index grid.
 * Cards already carry data-date / data-views from build-blog.js.
 */
(function() {
  const select = document.getElementById('blog-sort-select');
  const list = document.getElementById('blog-list');
  if (!select || !list) return;

  // Restore the server order (including the local editorial queue) and keep ad slots in place.
  const initial = Array.from(list.children);
  function sortCards(mode) {
    if (mode === 'new') {
      list.replaceChildren(...initial);
      return;
    }
    const cards = initial.filter(el => el.classList.contains('blog-card'));
    cards.sort((a, b) => {
      if (mode === 'popular') {
        return (Number(b.dataset.views) || 0) - (Number(a.dataset.views) || 0);
      }
      const da = a.dataset.date || '';
      const db = b.dataset.date || '';
      return da.localeCompare(db);
    });
    let i = 0;
    list.replaceChildren(...initial.map(el => el.classList.contains('blog-card') ? cards[i++] : el));
  }

  select.addEventListener('change', () => sortCards(select.value));
})();
