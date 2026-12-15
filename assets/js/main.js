(function () {
  'use strict';

  // ---- Mobile menu ----
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    var iOpen = document.getElementById('ico-open');
    var iClose = document.getElementById('ico-close');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      menu.classList.toggle('hidden', open);
      iOpen.classList.toggle('hidden', !open);
      iClose.classList.toggle('hidden', open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.click(); btn.focus(); }
    });
  }

  // ---- Inquiry form ----
  // To use Formspree: set FORM_ENDPOINT to your form URL, e.g. 'https://formspree.io/f/abcdwxyz'.
  // While it is empty, the form opens the visitor's email app (mailto) with the details filled in.
  var FORM_ENDPOINT = '';
  var TO_EMAIL = 'gentimehealthcare@gmail.com';

  var form = document.getElementById('inquiry-form');
  var status = document.getElementById('form-status');
  if (!form) return;

  function show(msg, ok) {
    status.textContent = msg;
    status.className = 'rounded-md px-4 py-3 text-sm font-semibold ' + (ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (d._gotcha) return; // honeypot
    var phoneDigits = (d.phone || '').replace(/\D/g, '');
    if (!d.name || !d.role || !d.product_interest || !d.city_area || !d.phone) {
      show('Please fill in name, role, city or area, product interest and phone number.', false);
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      show('Please enter a valid phone number with at least 10 digits.', false);
      return;
    }
    var subject = 'Inquiry from ' + d.role + ': ' + d.product_interest;
    var lines = [
      'Name: ' + d.name, 'Role: ' + d.role, 'City / Area: ' + d.city_area,
      'Product interest: ' + d.product_interest, 'Phone: ' + d.phone, '', 'Message:', d.message || '(none)'
    ];
    if (FORM_ENDPOINT) {
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(d)
      }).then(function (r) {
        if (r.ok) { form.reset(); show('Thank you. We have received your inquiry and will contact you soon.', true); }
        else { show('The form could not be sent. Please call or WhatsApp +91 92721 65726.', false); }
      }).catch(function () { show('Network error. Please call or WhatsApp +91 92721 65726.', false); });
    } else {
      window.location.href = 'mailto:' + TO_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      show('Your email app should open with the details filled in. Press send there to complete the inquiry.', true);
    }
  });
})();
