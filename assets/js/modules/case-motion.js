// case-motion.js: scroll motion for case studies (pages with a .story).
//  - Everything in the story rises and fades in once, as it reaches the viewport. Groups (tiles, insights, steps,
//    timeline, flow, swatches, columns) arrive one after another.
//  - Pictures settle from a slight zoom.
//  - Numbers such as +40% count up when they appear.
// Skipped entirely for visitors who prefer reduced motion; the page then simply shows everything.
export function initCaseMotion() {
  const story = document.querySelector('.story');
  if (!story) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const targets = new Set();
  const mark = (el, i = 0) => { if (el && !targets.has(el)) { el.dataset.motion = ''; el.style.setProperty('--i', i); targets.add(el); } };

  // top-level blocks of the story and the case header
  [...story.children].forEach((el) => { if (!el.matches('.tiles, .insights, .stats, .cols, .steps, .timeline, .swatches, .flow-wrap, .phases')) mark(el); });
  document.querySelectorAll('.case-hero > *, .case-meta, .stats--wide').forEach((el, i) => { if (!el.closest('.story')) mark(el, i); });

  // groups arrive one by one
  story.querySelectorAll('.tiles > *, .insights > *, .stats > *, .cols > *, .steps > li, .timeline > li, .phases__list > li, .swatches > *, .flow > li').forEach((el) => {
    const i = [...el.parentElement.children].indexOf(el);
    mark(el, Math.min(i, 7));
  });
  story.querySelectorAll('.stage img').forEach((el) => { el.dataset.motionImg = ''; targets.add(el); });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      e.target.querySelectorAll?.('.stats__value, .tile__value').forEach(countUp);
      if (e.target.matches('.stats__value, .tile__value')) countUp(e.target);
      io.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => io.observe(el));
  document.querySelectorAll('.case .stats__value, .case .tile__value').forEach((el) => { el.dataset.count = ''; });
}

// "+40%", ">75%", "13,678+", "30.57", "3.78K": count the number, keep the sign, the decimals and the suffix.
function countUp(el) {
  if (el.dataset.counted) return;
  const m = /^([+\-<>]?)(\d[\d,]*(?:\.\d+)?)([+%K]?)$/.exec(el.textContent.trim());
  if (!m) return;
  el.dataset.counted = '1';
  const final = el.textContent.trim();
  el.setAttribute('aria-label', final);
  const to = parseFloat(m[2].replace(/,/g, ''));
  const dec = (m[2].split('.')[1] || '').length;
  const fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const start = performance.now(), dur = 1100;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = m[1] + fmt.format(to * ease(t)) + m[3];
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  el.textContent = m[1] + fmt.format(0) + m[3];
  requestAnimationFrame(tick);
}