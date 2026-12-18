// craft.js: experiment tiles open a details dialog.
// Markup per tile:  <li><button class="craft-tile" data-craft>...media...</button><template class="craft-detail"><h2>..</h2><p>..</p><ul>..</ul><a>..</a></template></li>
// The template's content is copied into one shared <dialog>.

export function initCraft() {
  const tiles = [...document.querySelectorAll('[data-craft]')];
  if (!tiles.length || typeof HTMLDialogElement === 'undefined') return;

  const dlg = document.createElement('dialog');
  dlg.className = 'craft-dialog';
  dlg.setAttribute('aria-label', 'Experiment details');
  dlg.innerHTML =
    '<div class="craft-dialog__media" aria-hidden="true"></div>' +
    '<div class="craft-dialog__body"></div>' +
    '<button class="craft-dialog__close" type="button" aria-label="Close">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  document.body.appendChild(dlg);

  const media = dlg.querySelector('.craft-dialog__media');
  const body = dlg.querySelector('.craft-dialog__body');

  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const detail = tile.closest('li').querySelector('template.craft-detail');
      const art = tile.querySelector('.craft-tile__media');
      if (!detail) return;
      body.innerHTML = detail.innerHTML;
      media.className = 'craft-dialog__media ' + [...tile.classList].filter((c) => c.startsWith('craft-tile--')).join(' ');
      media.innerHTML = art ? art.innerHTML : '';
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) media.querySelectorAll('video').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
      const h = body.querySelector('h2'); if (h) dlg.setAttribute('aria-label', h.textContent);
      dlg.showModal();
    });
  });

  dlg.querySelector('.craft-dialog__close').addEventListener('click', () => dlg.close());
  // click on the backdrop (the dialog element itself, outside its content) closes
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
