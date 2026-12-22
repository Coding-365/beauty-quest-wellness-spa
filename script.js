document.querySelector('.nav-toggle')?.addEventListener('click', (e) => {
  const nav = document.querySelector('.site-nav');
  const open = nav.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', String(open));
});
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const note = document.querySelector('.form-note');
  if (note) note.textContent = 'Demo form — this sample does not send messages yet.';
});
