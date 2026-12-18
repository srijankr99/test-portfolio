// slider.js: crossfading photo slider inside one frame. Auto-advances (unless reduced motion), pauses on hover or focus,
// dots to jump, arrow keys and swipe to move. Markup: [data-slider] > .photo-slider__track > .photo-slider__slide, plus .photo-slider__dots.
export function initSlider() {
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const slides = [...root.querySelectorAll('.photo-slider__slide')];
    const dotsWrap = root.querySelector('.photo-slider__dots');
    if (slides.length < 2 || !dotsWrap) return;

    let index = 0;
    let timer = null;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'photo-slider__dot';
      b.setAttribute('aria-label', `Show photo ${i + 1} of ${slides.length}`);
      b.addEventListener('click', () => { go(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
      dots.forEach((d, k) => d.setAttribute('aria-current', k === index ? 'true' : 'false'));
    }
    function start() { if (!reduce && !timer) timer = setInterval(() => go(index + 1), 4500); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(index + 1); restart(); }
      if (e.key === 'ArrowLeft') { go(index - 1); restart(); }
    });

    let x0 = null;
    root.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    });

    go(0);
    start();
  });
}
