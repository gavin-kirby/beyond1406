// Keep the mobile menu usable with a keyboard and on wider screens.
const toggle = document.querySelector('.menu');
const links = document.querySelector('#links');
function setMenu(open) {
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));
