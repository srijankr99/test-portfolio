// flow-viewer.js: horizontal snap strips of screens (the flow viewer on case studies).
// Markup: <div class="strip-wrap"> <button class="strip__btn strip__btn--prev"> <div class="strip" tabindex="0"> ...figures... </div> <button class="strip__btn strip__btn--next"> <p class="strip__count"> </div>
// The strip scrolls natively (touch, trackpad); the buttons and the arrow keys (when the strip is focused) step by one screenful.
// The tabs above a viewer are handled by tabs.js. Reduced motion: no smooth scrolling.
export function initFlowViewer() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => (reduce.matches ? 'auto' : 'smooth');
  const updaters = [];

  document.querySelectorAll('.strip-wrap').forEach((wrap) => {
    const strip = wrap.querySelector('.strip');
    const prev = wrap.querySelector('.strip__btn--prev');
    const next = wrap.querySelector('.strip__btn--next');
    const count = wrap.querySelector('.strip__count');
    if (!strip) return;
    const items = [...strip.children];

    const step = () => {
      const gap = parseFloat(getComputedStyle(strip).columnGap) || 0;
      return items[0].getBoundingClientRect().width + gap;
    };
    const by = (dir) => {
      const s = step();
      if (!s) return;
      const n = Math.max(1, Math.floor(strip.clientWidth / s));
      strip.scrollBy({ left: dir * n * s, behavior: behavior() });
    };

    const update = () => {
      const s = step();
      if (!strip.clientWidth || s < 20) return; // inside a hidden tab panel: nothing to measure yet
      const max = strip.scrollWidth - strip.clientWidth;
      if (prev) prev.disabled = strip.scrollLeft <= 2;
      if (next) next.disabled = strip.scrollLeft >= max - 2;
      if (count) {
        const first = Math.min(items.length, Math.round(strip.scrollLeft / s) + 1);
        const last = Math.min(items.length, first + Math.max(1, Math.round(strip.clientWidth / s)) - 1);
        count.textContent = first === last ? `Screen ${first} of ${items.length}` : `Screens ${first} to ${last} of ${items.length}`;
      }
    };
    updaters.push(update);

    prev?.addEventListener('click', () => by(-1));
    next?.addEventListener('click', () => by(1));
    strip.addEventListener('scroll', update, { passive: true });
    strip.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); by(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); by(-1); }
      if (e.key === 'Home') { e.preventDefault(); strip.scrollTo({ left: 0, behavior: behavior() }); }
      if (e.key === 'End') { e.preventDefault(); strip.scrollTo({ left: strip.scrollWidth, behavior: behavior() }); }
    });
    wrap.addEventListener('pointerenter', update);
    wrap.addEventListener('focusin', update);
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(strip);
    // images arriving change the strip's width
    strip.querySelectorAll('img').forEach((img) => img.addEventListener('load', update, { once: true }));
    update();
  });

  // A strip in a hidden tab panel has no size until its tab is chosen: measure again after any tab click and on resize.
  const all = () => updaters.forEach((u) => u());
  document.addEventListener('click', (e) => { if (e.target.closest('[role="tab"]')) setTimeout(all, 0); });
  window.addEventListener('resize', all);
}
