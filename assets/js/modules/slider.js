// slider.js: crossfading photo slider with story-style progress bars.
// Each bar fills over the slide time; when it finishes the next photo shows (so the bar and the timing never drift).
// Hover or focus pauses it. Bars jump to a photo; arrows, arrow keys and swipe move. Reduced motion: no autoplay.
// Markup: [data-slider] > ul.photo-slider__track > li.photo-slider__slide, .photo-slider__bars, buttons [data-slider-prev|next].
export function initSlider() {
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const slides = [...root.querySelectorAll('.photo-slider__slide')];
    const bars = root.querySelector('.photo-slider__bars');
    if (slides.length < 2 || !bars) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0;

    const segs = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'photo-slider__seg';
      b.setAttribute('aria-label', `Show photo ${i + 1} of ${slides.length}`);
      const fill = document.createElement('span');
      fill.className = 'photo-slider__fill';
      b.appendChild(fill);
      b.addEventListener('click', () => go(i));
      fill.addEventListener('animationend', () => { if (!reduce && i === index) go(index + 1); });
      bars.appendChild(b);
      return b;
    });

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
      segs.forEach((s, k) => {
        s.classList.remove('is-active');
        s.classList.toggle('is-done', k < index);
        s.setAttribute('aria-current', k === index ? 'true' : 'false');
      });
      void segs[index].offsetWidth;            // restart the fill animation
      segs[index].classList.add('is-active');
    }

    const pause = () => root.classList.add('is-paused');
    const resume = () => root.classList.remove('is-paused');
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', resume);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', resume);
    root.querySelector('[data-slider-prev]')?.addEventListener('click', () => go(index - 1));
    root.querySelector('[data-slider-next]')?.addEventListener('click', () => go(index + 1));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    });

    let x0 = null;
    root.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    });

    go(0);
  });
}
