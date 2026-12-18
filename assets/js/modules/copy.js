// copy.js: click a [data-copy="text"] element to copy the text and show a "Copied!" toast.
// Used for the email address in the footer once the owner adds one. Delegated, so it works for any element added later.
export function initCopy() {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = 'Copied!';
  document.body.appendChild(toast);
  let timer;

  document.addEventListener('click', async (e) => {
    const el = e.target.closest('[data-copy]');
    if (!el) return;
    try { await navigator.clipboard.writeText(el.dataset.copy); }
    catch (err) {
      // Fallback for browsers or contexts where the Clipboard API is blocked.
      const ta = document.createElement('textarea');
      ta.value = el.dataset.copy; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove();
      if (!ok) return;
    }
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-on'), 1600);
  });
}
