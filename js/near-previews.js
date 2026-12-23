const previews = document.querySelectorAll('picture.near-preview img');
function reveal(image) {
  image.parentElement.querySelector('source')?.remove();
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      reveal(entry.target);
    }
  }, { rootMargin: '320px' });
  previews.forEach(image => observer.observe(image));
} else {
  previews.forEach(reveal);
}
