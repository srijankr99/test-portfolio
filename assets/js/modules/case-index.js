// case-index.js: reading progress bar + side index highlight for case-study pages.
// Needs: <div class="case-progress"><span></span></div> and <nav class="case-index"> with links to section ids.

export function initCaseIndex() {
  const bar = document.querySelector('.case-progress span');
  const links = [...document.querySelectorAll('.case-index a[href^="#"]')];
  if (!bar && !links.length) return;

  // Screen readers get "06 Onboarding", not just "06" (the name is visually a hover label).
  links.forEach((a) => {
    const name = a.querySelector('.case-index__name');
    if (name) a.setAttribute('aria-label', `${a.firstChild.textContent.trim()} ${name.textContent.trim()}`);
  });

  // Progress bar
  if (bar) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--progress', p.toFixed(4));
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Current section: the last section whose top has passed a line 30% down the viewport.
  if (links.length) {
    const sections = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    let current = null;
    const mark = () => {
      const line = window.innerHeight * 0.3;
      let found = null;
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