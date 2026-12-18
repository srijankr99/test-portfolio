// gallery.js: previous / next buttons for a scroll-snap carousel.
// Markup: <div data-gallery><ul class="gallery__track">...</ul><div class="gallery__nav"><button data-gallery-prev>...<button data-gallery-next>...
export function initGallery() {
  document.querySelectorAll('[data-gallery]').forEach((root) => {
    const track = root.querySelector('.gallery__track');
    const prev = root.querySelector('[data-gallery-prev]');
    const next = root.querySelector('[data-gallery-next]');
    if (!track || !prev || !next) return;

    const step = () => {
      const item = track.querySelector('.gallery__item');
      return (item ? item.getBoundingClientRect().width : track.clientWidth * 0.8) + 12;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };

    prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
    next.addEventListener('click', () => track.scrollBy({ left: step() }));
    track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });
    window.addEventListener('resize', update);
    update();
  });
}
