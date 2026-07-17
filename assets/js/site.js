/* Catch site — shared behavior: scroll-reveal, meters, mobile nav */
(function () {
  // Set progress-meter widths from data-w (avoids inline styles in markup)
  document.querySelectorAll('.meter > span[data-w]').forEach(function (bar) {
    bar.style.width = bar.getAttribute('data-w') + '%';
  });

  // Scroll reveal / line-draw via IntersectionObserver
  var els = document.querySelectorAll('.reveal, .draw');
  if ('IntersectionObserver' in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Mark current nav link active
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here || (here === 'index.html' && href === '/')) a.classList.add('active');
  });
})();
