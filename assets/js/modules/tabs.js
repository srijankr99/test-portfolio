// tabs.js: accessible tab switcher (click, arrow keys) with a sliding thumb.
// Markup: role="tablist" > role="tab" with aria-controls. The thumb is drawn by CSS from --thumb-x / --thumb-w.
export function initTabs() {
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];

    const place = () => {
      const on = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
      list.style.setProperty('--thumb-x', on.offsetLeft + 'px');
      list.style.setProperty('--thumb-w', on.offsetWidth + 'px');
    };

    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      place();
      // On narrow screens the tab row scrolls sideways: bring the chosen tab into view.
      if (list.scrollWidth > list.clientWidth) {
        const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
        const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        list.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
      }
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); next.focus(); select(next); }
      });
    });

    place();
    window.addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    // switch the slide animation on only after the first placement, so it does not slide in from 0
    requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add('is-ready')));
  });
}
