// contact-form.js: the "leave a short note" form. This is a static site with no server, so submitting opens
// the visitor's email app with the message filled in (mailto:). The address is read from the email card
// on the same page (its data-copy value), so it is only written in one place.

export function initContactForm() {
  const form = document.querySelector('[data-note-form]');
  if (!form) return;
  const to = document.querySelector('.reach-card[data-copy]')?.dataset.copy;
  const status = form.querySelector('.form__status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!to) return;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `Hello from ${name || 'your portfolio'}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (status) status.textContent = 'Opening your email app. If nothing opens, copy the address above.';
  });
}
