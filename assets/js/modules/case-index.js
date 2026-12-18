// case-index.js: the page rails and the reading progress.
//  - Left: case studies ship their own numbered <nav class="case-index"> (the current section gets a dot).
//  - Right: a ruler of ticks that fills as you scroll.
//  - Case studies also have a thin progress bar (<div class="case-progress"><span></span></div>).
// All of it is shown only from 1280px up (see case-index.css); the logic is harmless on smaller screens.

const TICKS = 20;

function buildTicks() {
  const wrap = document.createElement('div');
  wrap.className = 'scroll-ticks';
  wrap.setAttribute('aria-hidden', 'true');
  const ticks = Array.from({ length: TICKS }, () => wrap.appendChild(document.createElement('span')));
  document.body.appendChild(wrap);
  return ticks;
}

export function initCaseIndex() {
  const ticks = buildTicks();
  const bar = document.querySelector('.case-progress span');
  const links = [...document.querySelectorAll('.case-index a[href^="#"]')];

  // Screen readers get "06 Onboarding", not just "06" when the name is a separate span.
  links.forEach((a) => {
    const name = a.querySelector('.case-index__name');
    if (name) a.setAttribute('aria-label', `${a.firstChild.textContent.trim()} ${name.textContent.trim()}`);
  });

  // Progress: bar width, tick fill
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty('--progress', p.toFixed(4));
    const at = Math.round(p * (TICKS - 1));
    ticks.forEach((t, i) => {
      t.classList.toggle('is-on', i < at);
      t.classList.toggle('is-current', i === at);
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();

  // Current section: the last section whose top has passed a line 35% down the viewport.
  if (links.length) {
    const sections = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    let current = null;
    const mark = () => {
      const line = window.innerHeight * 0.35;
      let found = sections[0] || null;
      for (const s of sections) { if (s.getBoundingClientRect().top <= line) found = s; }
      if (found === current) return;
      current = found;
      links.forEach((a) => {
        if (current && a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    let t = false;
    window.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { mark(); t = false; }); } }, { passive: true });
    window.addEventListener('resize', mark);
    mark();
  }
}
