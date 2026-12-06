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

/* Form: a small card for each power tool, on hover, focus or tap, so people recall which is which */
(function () {
  var labels = document.querySelectorAll('.chkgrid label.chk');
  if (!labels.length) return;
  var byName = {};
  document.querySelectorAll('article.pt').forEach(function (a) {
    var h = a.querySelector('h4'); if (!h) return;
    var img = a.querySelector('.shot img'), site = a.querySelector('.site'), q = a.querySelector('.q');
    byName[h.textContent.trim()] = { src: img && img.getAttribute('src'), site: site ? site.textContent.trim() : '', q: q ? q.textContent.trim() : '', cls: a.className };
  });
  var tip = document.createElement('div');
  tip.id = 'tooltip-card'; tip.className = 'tcard'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  var cur = null;
  function show(label) {
    var inp = label.querySelector('input'), t = byName[inp.value]; if (!t) return;
    cur = label;
    tip.className = 'tcard ' + t.cls.replace(/\bpt\b/, '');
    tip.innerHTML = '';
    if (t.src) { var im = new Image(); im.src = t.src; im.alt = ''; im.width = 240; im.height = 150; tip.appendChild(im); }
    var s = document.createElement('p'); s.className = 'tsite'; s.textContent = t.site; tip.appendChild(s);
    var b = document.createElement('p'); b.className = 'tname'; b.textContent = inp.value; tip.appendChild(b);
    var d = document.createElement('p'); d.className = 'tq'; d.textContent = t.q; tip.appendChild(d);
    tip.hidden = false;
    var r = label.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(8, r.left + 34), vw - w - 8);
    var top = r.top - h - 8; if (top < 8) top = Math.min(r.bottom + 8, vh - h - 8);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hide() { tip.hidden = true; cur = null; }
  labels.forEach(function (label) {
    var inp = label.querySelector('input'); if (!byName[inp.value]) return;
    inp.setAttribute('aria-describedby', 'tooltip-card');
    label.addEventListener('mouseenter', function () { show(label); });
    label.addEventListener('mouseleave', hide);
    inp.addEventListener('focus', function () { show(label); });
    inp.addEventListener('blur', hide);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', function () { if (cur) hide(); }, { passive: true });
})();
