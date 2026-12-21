(function () {
  'use strict';

  /* ---------- barra superiore: ombra dopo lo scorrimento ---------- */
  var topbar = document.getElementById('topbar');
  var onScroll = function () {
    topbar.classList.toggle('scrolled', window.scrollY > 10);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- menu per schermi stretti ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');

  function closeNav() {
    if (!nav.classList.contains('open')) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Apri il menu');
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
  document.addEventListener('click', function (e) {
    if (!nav.classList.contains('open')) return;
    if (e.target.closest('#mainNav') || e.target.closest('#navToggle')) return;
    closeNav();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 940) closeNav();
  });

  /* ---------- comparsa graduale degli elementi ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        io.unobserve(el);
        window.setTimeout(function () { el.style.transitionDelay = ''; }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    items.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- avviso quando parte un download ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[data-dl]') : null;
    if (!link) return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

    var name = link.getAttribute('data-dl');
    toast.textContent = 'Download avviato: ' + name;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 4500);
  });

  /* ---------- anno nel piè di pagina ---------- */
  var anno = document.getElementById('anno');
  if (anno) anno.textContent = String(new Date().getFullYear());
})();
