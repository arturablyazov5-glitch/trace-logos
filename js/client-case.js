// The radio controls keep both variants available without JavaScript.
document.querySelectorAll('.study-compare').forEach(compare => {
  const list = compare.querySelector('.study-tabs');
  const panels = [...compare.querySelector('.study-panels').children];
  const initial = [...list.querySelectorAll('input')].findIndex(input => input.checked);
  const tabs = [...list.children].map((label, index) => {
    const panel = panels[index];
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = panel.id + '-tab';
    tab.textContent = label.textContent;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(index));
    return tab;
  });

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  list.setAttribute('role', 'tablist');
  list.replaceChildren(...tabs);
  select(Math.max(initial, 0));
  list.addEventListener('keydown', event => {
    const i = tabs.indexOf(event.target);
    const n = tabs.length;
    const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs[next].focus();
  });
});
