// copy.js: click a [data-copy="text"] element to copy the text and show a "Copied!" toast.
// Used for the email address in the footer once the owner adds one.
export function initCopy() {
  const buttons = document.querySelectorAll('[data-copy]');
  if (!buttons.length) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = 'Copied!';
  document.body.appendChild(toast);
  let timer;

  buttons.forEach((el) => {
    el.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(el.dataset.copy); } catch (e) { return; }
      toast.classList.add('is-on');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('is-on'), 1600);
    });
  });
}
