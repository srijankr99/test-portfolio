// id-card.js: drop-in when the About section scrolls into view, hover swing, photo fallback.
// The idle wind-sway is pure CSS (see assets/css/components/id-card.css); this only flips the switches.

export function initIdCard() {
  const hang = document.querySelector('[data-id-card]');
  if (!hang) return;

  // (The photo's fallback chain is handled by image-fallback.js.)

  // 0. Fit: scale the strap + card so they always sit inside the first screen (100svh minus the nav).
  const stage = hang.closest('.id-stage');
  if (stage) {
    const fit = () => {
      stage.style.zoom = 1;
      const room = window.innerHeight - 24;   // the strap starts at the very top of the page
      const cap = Number(stage.dataset.idMax) || Infinity;   // optional height cap in px (About page)
      const scale = Math.min(1, room / stage.scrollHeight, cap / stage.scrollHeight);
      stage.style.zoom = scale.toFixed(3);
      stage.parentElement.style.setProperty('--id-zoom', scale.toFixed(3));
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
  }

  // 1. Drop in once, when the About section is visible.
  const section = hang.closest('.id-stage') || hang;
  const reveal = () => hang.classList.add('is-in');

  // On the first Home visit the intro overlay owns the card: stay put until it hands over. If the card flew in from the
  // overlay it is already in place (no drop-in); if the intro was skipped, drop in as usual.
  if (document.documentElement.classList.contains('intro-hold')) {
    document.addEventListener('intro:done', (e) => {
      if (e.detail && e.detail.landed) hang.classList.add('no-drop');
      reveal();
    }, { once: true });
    return;
  }
  if (!('IntersectionObserver' in window)) { reveal(); return; }

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      reveal();
      io.disconnect();
    }
  }, { threshold: 0.2 });
  io.observe(section);

  // 2. Extra swing on hover / tap (replays only when the previous swing has finished).
  const nudge = hang.querySelector('.id-hang__nudge');
  if (nudge) {
    nudge.addEventListener('pointerenter', () => {
      if (!hang.classList.contains('is-in') || nudge.classList.contains('is-nudged')) return;
      nudge.classList.add('is-nudged');
    });
    nudge.addEventListener('animationend', () => nudge.classList.remove('is-nudged'));
  }
}
