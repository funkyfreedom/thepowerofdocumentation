// Phone menu and the sticky call to action.
document.documentElement.classList.add('js');
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
if (btn && nav) {
  btn.hidden = false;
  const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (ev) => { if (ev.target.closest('a')) set(false); });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
}
// Hide the bar while the contact form itself is on screen.
const bar = document.querySelector('.stickycta'), form = document.getElementById('f');
if (bar && form && 'IntersectionObserver' in window) {
  new IntersectionObserver((es) => { bar.classList.toggle('off', es[0].isIntersecting); }).observe(form);
}
