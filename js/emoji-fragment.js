// Open a cited answer, comparison or skin-tone grid on initial load and
// on same-document navigation. Never close sections the reader opened.
function reveal() {
  const section = document.getElementById(location.hash.slice(1));
  if (section?.matches('main details')) section.open = true;
}

reveal();
window.addEventListener('hashchange', reveal);
