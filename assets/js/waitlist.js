/* Catch site — waitlist signup.
   Posts an email to a Supabase table `waitlist_signups` (anon insert-only).
   Config values are injected in config.js so this file stays static/committable. */
(function () {
  var cfg = window.CATCH_CONFIG || {};
  var ENDPOINT = cfg.SUPABASE_URL ? cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/waitlist_signups' : null;
  var ANON = cfg.SUPABASE_ANON_KEY || null;

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  document.querySelectorAll('form.wl').forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var btn = form.querySelector('button[type="submit"]');
    var msg = form.parentElement.querySelector('.form-msg') || (function () {
      var m = document.createElement('div'); m.className = 'form-msg'; form.after(m); return m;
    })();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      msg.className = 'form-msg';
      if (!isEmail(email)) { msg.textContent = 'Please enter a valid email.'; msg.classList.add('err'); return; }

      if (!ENDPOINT || !ANON) {
        // Not configured => say so. This used to reply "Thanks! The waitlist
        // opens shortly" and clear the field, which LOOKED like a successful
        // signup while capturing nothing — the visitor walks away believing
        // they're on the list and never hears from us again. Losing a genuinely
        // interested club that way is far worse than admitting a broken form.
        msg.textContent = 'The waitlist isn’t accepting signups yet — please try again soon.';
        msg.classList.add('err');
        return;
      }

      var original = btn.textContent;
      btn.disabled = true; btn.textContent = 'Joining…';

      fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'apikey': ANON,
          'Authorization': 'Bearer ' + ANON,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          email: email,
          source: form.getAttribute('data-source') || 'site',
          referrer: document.referrer || null
        })
      }).then(function (res) {
        if (res.ok || res.status === 201) {
          msg.textContent = "You're on the list — we'll email you the moment Catch launches. 🚣";
          msg.classList.add('ok'); input.value = '';
        } else if (res.status === 409) {
          msg.textContent = "You're already on the list — thanks! 🙌";
          msg.classList.add('ok'); input.value = '';
        } else {
          return res.text().then(function () { throw new Error('bad status ' + res.status); });
        }
      }).catch(function () {
        msg.textContent = 'Something went wrong — please try again in a moment.';
        msg.classList.add('err');
      }).finally(function () {
        btn.disabled = false; btn.textContent = original;
      });
    });
  });
})();
