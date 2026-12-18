// case-index.js: the page rails and the reading progress.
//  - Left: a numbered "On this page" index (case studies ship their own <nav class="case-index">; other pages get one built
//    here from their <section aria-labelledby> blocks, or from data-rail="Label" when a section needs a different name).
//  - Right: a ruler of ticks that fills as you scroll.
//  - Case studies also have a thin progress bar (<div class="case-progress"><span></span></div>).
// All of it is shown only from 1280px up (see case-index.css); the logic is harmless on smaller screens.

const TICKS = 20;

function buildIndex() {
  if (document.querySelector('.case-index')) return;
  const main = document.getElementById('main') || document.querySelector('main');
  if (!main) return;
  const sections = [...main.querySelectorAll('section[aria-labelledby], section[data-rail]')];
  if (sections.length < 2) return;

  const items = sections.map((s, i) => {
    const heading = document.getElementById(s.getAttribute('aria-labelledby') || '');
    let label = s.dataset.rail;
    if (!label && heading) {
      const clone = heading.cloneNode(true);
      clone.querySelectorAll('.muted').forEach((n) => n.remove());
      label = clone.textContent.trim();
    }
    if (!s.id) s.id = `section-${i + 1}`;
    return { id: s.id, label: label || `Section ${i + 1}` };
  });

  const nav = document.createElement('nav');
  nav.className = 'case-index';
  nav.setAttribute('aria-label', 'On this page');
  const ol = document.createElement('ol');
  items.forEach((it, i) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${it.id}`;
    a.append(String(i + 1).padStart(2, '0'));
    const name = document.createElement('span');
    name.className = 'case-index__name';
    name.textContent = it.label;
    a.appendChild(name);
    li.appendChild(a);
    ol.appendChild(li);
  });
  nav.appendChild(ol);
  document.body.appendChild(nav);
}

function buildTicks() {
  const wrap = document.createElement('div');
  wrap.className = 'scroll-ticks';
  wrap.setAttribute('aria-hidden', 'true');
  const ticks = Array.from({ length: TICKS }, () => wrap.appendChild(document.createElement('span')));
  document.body.appendChild(wrap);
  return ticks;
}

export function initCaseIndex() {
  buildIndex();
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
