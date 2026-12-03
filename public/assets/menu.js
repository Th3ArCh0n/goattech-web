const nav = document.querySelector('#nav');
const menu = document.querySelector('#menu');
function closeDetails() {
  nav.querySelectorAll('details[open]').forEach(item => item.removeAttribute('open'));
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  if (!open) closeDetails();
});
nav.querySelectorAll('summary').forEach(summary => summary.addEventListener('click', () => {
  nav.querySelectorAll('details[open]').forEach(item => {
    if (item !== summary.parentElement) item.removeAttribute('open');
  });
}));
document.addEventListener('click', event => {
  if (!event.target.closest('header')) {
    closeDetails();
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const active = nav.querySelector('details[open]');
  if (active) {active.querySelector('summary').focus(); closeDetails();}
  else if (nav.classList.contains('open')) {menu.click(); menu.focus();}
});
