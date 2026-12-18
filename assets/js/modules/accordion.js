// accordion.js: [data-accordion] rows. A button with aria-controls toggles its panel (data-open) and aria-expanded.
export function initAccordion() {
  document.querySelectorAll('[data-accordion]').forEach((root) => {
    root.querySelectorAll('.exp__row').forEach((btn) => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        panel.dataset.open = String(open);
        panel.toggleAttribute('inert', !open);
      });
      panel.toggleAttribute('inert', btn.getAttribute('aria-expanded') !== 'true');
    });
  });
}
