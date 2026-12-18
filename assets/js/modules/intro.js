// intro.js: the opening of the Home page. The ID card hangs alone on an empty screen with a hint to pull it down.
// Drag it down (or tap it, or press Enter) and the site comes in behind it while the card drops into its place in the hero.
//
// How it works, in short:
//   1. An inline script in <head> adds `intro-on` (and `intro-hold`) to <html> on the first Home visit of a session,
//      so the overlay is in charge before the first paint and the hero is hidden.
//   2. This file builds the overlay: a copy of the card, a lanyard drawn in SVG, a hint and a Skip button.
//   3. On release the hero is revealed (`intro-on` removed), the overlay background fades, and the copy of the card
//      flies to exactly where the real card sits (measured from the real one), then the real card takes over.
// It plays when Home is opened fresh (typed address or a link from elsewhere), not on a refresh and not when clicking around
// inside the site. The replay icon in the nav links to Home with ?intro. Reduced-motion visitors never see it.

const SVG_NS = 'http://www.w3.org/2000/svg';
const THRESHOLD = 100;     // px of pull needed to let go of the card
const MAX_PULL = 260;      // the pull is softened so it never leaves the screen

function el(tag, cls) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  return node;
}

function svg(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  return node;
}

export function initIntro() {
  const root = document.documentElement;
  if (!root.classList.contains('intro-on')) return;

  const hang = document.querySelector('[data-id-card]');
  const realCard = hang && hang.querySelector('.id-card-wrap');
  if (!realCard) { root.classList.remove('intro-on', 'intro-hold'); return; }

  window.scrollTo(0, 0);
  // keep the address clean after a replay (?intro); a refresh then does not play it again
  if (/[?&]intro/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);

  // ---------- build the overlay ----------
  const overlay = el('div', 'intro');
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Welcome. Pull the ID card down to enter the site.');
  const bg = el('div', 'intro__bg');

  const card = el('div', 'intro__card');
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'ID card. Pull it down, or press Enter, to enter the site.');
  const sway = el('div', 'intro__sway');
  sway.appendChild(realCard.cloneNode(true));
  card.appendChild(sway);

  // lanyard: two straps meeting above the clip, drawn from the card's live position every frame
  const lanyard = svg('svg', { class: 'intro__lanyard', 'aria-hidden': 'true' });
  const strapL = svg('path', { fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round' });
  const strapR = svg('path', { fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round' });
  const clip = svg('rect', { fill: 'currentColor' });
  const ring = svg('circle', { fill: 'none', stroke: 'currentColor' });
  lanyard.append(strapL, strapR, clip, ring);

  const hint = el('p', 'intro__hint');
  hint.innerHTML = '<span>Pull it down</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>';

  const skip = el('button', 'intro__skip');
  skip.type = 'button';
  skip.textContent = 'Skip';

  overlay.append(bg, card, lanyard, hint, skip);
  document.body.appendChild(overlay);

  // ---------- geometry ----------
  const STRAP = 152;          // distance from the top of the screen to the top of the card at scale 1 (px)
  let S0 = 1, left0 = 0, top0 = 0, W = 304;
  let pull = 0;
  let opening = false;
  let raf = 0;

  function layout() {
    W = card.offsetWidth;
    const H = card.offsetHeight;
    const vw = window.innerWidth, vh = window.innerHeight;
    S0 = Math.min(1, (vh - 120) / (STRAP + H), (vw * 0.84) / W);
    left0 = (vw - W * S0) / 2;
    top0 = STRAP * S0;
    apply();
  }

  function apply() {
    card.style.transform = `translate(${left0}px, ${top0 + pull}px) scale(${S0})`;
  }

  // keep the lanyard attached to the card, whatever moves it (drag, spring, landing animation, sway)
  function drawLanyard() {
    const r = card.getBoundingClientRect();
    const s = r.width / W || 1;
    const cx = r.left + r.width / 2;
    const ringY = r.top + 2 * s;
    const apexY = ringY - 24 * s;
    const topY = -20;
    strapL.setAttribute('d', `M${cx - 28 * s} ${topY} L${cx} ${apexY}`);
    strapR.setAttribute('d', `M${cx + 28 * s} ${topY} L${cx} ${apexY}`);
    strapL.setAttribute('stroke-width', 5 * s);
    strapR.setAttribute('stroke-width', 5 * s);
    clip.setAttribute('x', cx - 7 * s); clip.setAttribute('y', ringY - 38 * s);
    clip.setAttribute('width', 14 * s); clip.setAttribute('height', 22 * s); clip.setAttribute('rx', 4 * s);
    ring.setAttribute('cx', cx); ring.setAttribute('cy', ringY); ring.setAttribute('r', 12 * s);
    ring.setAttribute('stroke-width', 5 * s);
    raf = requestAnimationFrame(drawLanyard);
  }

  layout();
  card.style.opacity = '1';
  drawLanyard();
  window.addEventListener('resize', () => { if (!opening) layout(); });

  // ---------- pulling ----------
  const soft = (dy) => (dy >= 0 ? MAX_PULL * Math.tanh(dy / MAX_PULL) : dy * 0.15);
  let dragging = false, startY = 0, moved = false;

  card.addEventListener('pointerdown', (e) => {
    if (opening) return;
    dragging = true; moved = false; startY = e.clientY;
    card.setPointerCapture(e.pointerId);
    card.classList.add('is-dragging');
    card.style.transition = 'none';
    hint.classList.add('is-gone');
  });
  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = e.clientY - startY;
    if (Math.abs(dy) > 6) moved = true;
    pull = soft(dy);
    apply();
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('is-dragging');
    if (!moved) { autoPull(); return; }          // a tap: pull it for them
    if (pull >= THRESHOLD) open(true);
    else springBack();
  };
  card.addEventListener('pointerup', release);
  card.addEventListener('pointercancel', release);

  function springBack() {
    card.style.transition = 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)';
    pull = 0;
    apply();
    hint.classList.remove('is-gone');
  }

  function autoPull() {
    if (opening) return;
    opening = true;
    hint.classList.add('is-gone');
    const from = pull, to = 170, dur = 420, t0 = performance.now();
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur);
      pull = from + (to - from) * (1 - Math.pow(1 - k, 3));
      apply();
      if (k < 1) requestAnimationFrame(step); else { opening = false; open(true); }
    })(performance.now());
  }

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); autoPull(); }
  });
  skip.addEventListener('click', () => open(false));
  window.addEventListener('keydown', (e) => {
    if (opening) return;
    if (e.key === 'Escape') open(false);
    else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement !== skip) { e.preventDefault(); autoPull(); }
  });

  // ---------- opening ----------
  function open(land) {
    if (overlay.classList.contains('is-open')) return;
    opening = true;
    overlay.classList.add('is-open');
    hint.classList.add('is-gone');
    skip.classList.add('is-gone');
    card.style.transition = 'none';
    root.classList.add('intro-rise');                  // the hero text comes up from below
    root.classList.remove('intro-on');                 // scrolling is allowed again

    if (!land) {                                         // Skip: no flight, the real card does its normal drop-in
      bg.style.transition = 'opacity 0.5s';
      overlay.style.transition = 'opacity 0.5s';
      overlay.style.opacity = '0';
      setTimeout(() => finish(false), 520);
      return;
    }

    // where the real card sits right now (the real one is hidden but laid out)
    const t = realCard.getBoundingClientRect();
    const sf = t.width / W;
    // Two animations share the work: `transform` does the vertical fall, the bounces and the size, while the separate
    // `translate` property carries the card sideways to the right, a little faster, so it is already over the hero
    // when it starts bouncing.
    const pose = (dy) => `translate(${left0}px, ${t.top + dy}px) scale(${sf})`;
    const dx = t.left - left0;
    card.animate([
      { translate: '0px 0px', offset: 0 },
      { translate: `${dx * 1.07}px 0px`, offset: 0.5 },
      { translate: `${dx * 0.98}px 0px`, offset: 0.75 },
      { translate: `${dx}px 0px`, offset: 1 },
    ], { duration: 1300, easing: 'cubic-bezier(0.25, 0.7, 0.3, 1)', fill: 'forwards' });
    const from = card.style.transform;
    // gravity: a slow start, a hard hit a little below the final spot, then ever smaller rebounds
    const flight = card.animate([
      { transform: from, offset: 0, easing: 'cubic-bezier(0.5, 0, 0.9, 0.55)' },
      { transform: pose(58), offset: 0.38, easing: 'cubic-bezier(0.15, 0.7, 0.35, 1)' },
      { transform: pose(-34), offset: 0.56, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
      { transform: pose(20), offset: 0.7, easing: 'cubic-bezier(0.15, 0.7, 0.35, 1)' },
      { transform: pose(-12), offset: 0.81, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
      { transform: pose(6), offset: 0.9, easing: 'ease-out' },
      { transform: pose(-2), offset: 0.96, easing: 'ease-in-out' },
      { transform: pose(0), offset: 1 },
    ], { duration: 2000, fill: 'forwards' });
    // the card also swings on its strap as it lands
    sway.animate([
      { rotate: '0deg', offset: 0 }, { rotate: '-5deg', offset: 0.4 }, { rotate: '4deg', offset: 0.58 },
      { rotate: '-3deg', offset: 0.72 }, { rotate: '1.8deg', offset: 0.84 }, { rotate: '-0.8deg', offset: 0.93 }, { rotate: '0deg', offset: 1 },
    ], { duration: 2000, easing: 'ease-in-out', fill: 'forwards' });
flight.onfinish = () => finish(true);
  }

  function finish(landed) {
    cancelAnimationFrame(raf);
    document.dispatchEvent(new CustomEvent('intro:done', { detail: { landed } }));
    // (`intro-rise` stays on <html>: removing it would swap the hero text back to its normal animation and replay it)
    root.classList.remove('intro-hold');
    overlay.remove();
  }
}
