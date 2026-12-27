const preview = document.querySelector('.lightbox');
const previewImage = preview.querySelector('.lightbox-image');
const closeButton = preview.querySelector('.lightbox-close');
let lastArtwork;
for (const artwork of document.querySelectorAll('.artwork')) {
  artwork.addEventListener('click', () => {
    lastArtwork = artwork;
    previewImage.src = artwork.dataset.full;
    previewImage.alt = artwork.querySelector('img').alt;
    preview.showModal();
    document.body.classList.add('preview-open');
  });
}
closeButton.addEventListener('click', () => preview.close());
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
preview.addEventListener('close', () => {
  document.body.classList.remove('preview-open');
  previewImage.removeAttribute('src');
  lastArtwork?.focus({ preventScroll: true });
});

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 240;
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener('click', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
}
