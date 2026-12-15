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

/* Power tools: one grid, two filters (who you are, what you want to do). The filters stay at the top; ?for=lawyers&use=claims opens the page filtered. */
(function () {
  var bar = document.querySelector('.ptfilter'); if (!bar) return;
  var rows = bar.querySelectorAll('.ptf'), tools = document.querySelectorAll('#tools article.pt'), count = bar.querySelector('.ptcount');
  var none = document.querySelector('.ptnone'), grid = document.querySelector('.ptall');
  bar.hidden = false;
  var state = { for: '', use: '' };
  function row(key) { return bar.querySelector('.ptf[data-key="' + key + '"]'); }
  function has(a, attr, v) { return !v || (' ' + a.getAttribute(attr) + ' ').indexOf(' ' + v + ' ') > -1; }
  function render(fromClick) {
    var shown = 0;
    ['for', 'use'].forEach(function (k) {
      row(k).querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === state[k])); });
    });
    tools.forEach(function (a) { var ok = has(a, 'data-for', state.for) && has(a, 'data-use', state.use); a.hidden = !ok; if (ok) shown++; });
    var fb = row('for').querySelector('[aria-pressed="true"]'), ub = row('use').querySelector('[aria-pressed="true"]');
    var txt = '<b>' + shown + '</b> of ' + tools.length + ' tools';
    if (state.for) txt += ' for ' + fb.textContent.toLowerCase().replace('ngos', 'NGOs');
    if (state.use) txt += ' · ' + ub.textContent + ': ' + ub.getAttribute('data-sub');
    count.innerHTML = txt;
    if (none) none.hidden = shown > 0;
    if (fromClick) {
      var u = new URL(location.href);
      ['for', 'use'].forEach(function (k) {
        var on = row(k).querySelector('[aria-pressed="true"]'), slug = on && on.getAttribute('data-slug');
        if (slug) u.searchParams.set(k, slug); else u.searchParams.delete(k);
      });
      if (window.history && history.replaceState) history.replaceState(null, '', u.pathname + u.search);
      // If the filters are stuck at the top, bring the first matching tool into view under them.
      var top = grid.getBoundingClientRect().top;
      if (top < bar.offsetHeight) window.scrollTo({ top: window.scrollY + top - bar.offsetHeight - 12, behavior: 'auto' });
    }
  }
  rows.forEach(function (r) {
    var k = r.getAttribute('data-key');
    r.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      state[k] = b.getAttribute('data-v'); render(true);
    });
  });
  var reset = document.querySelector('.ptreset');
  if (reset) reset.addEventListener('click', function () { state.for = ''; state.use = ''; render(true); });
  // Start from the address: ?for=lawyers&use=claims, or an old #picture, #text, #claims, #case or #links link.
  var q = new URLSearchParams(location.search);
  ['for', 'use'].forEach(function (k) {
    var want = q.get(k);
    if (want) row(k).querySelectorAll('button').forEach(function (b) { if (b.getAttribute('data-slug') === want) state[k] = b.getAttribute('data-v'); });
  });
  var h = location.hash.slice(1);
  if (row('use').querySelector('[data-v="' + h + '"]') && h) state.use = h;
  render(false);
  if ((state.for || state.use) && !location.hash) {
    var go = function () { var t = document.getElementById('tools'); if (t) t.scrollIntoView(); };
    go(); window.addEventListener('load', go, { once: true });
  }
})();
