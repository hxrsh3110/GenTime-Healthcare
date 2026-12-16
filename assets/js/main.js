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

  // ---- Inquiry form: opens WhatsApp with the details pre-filled ----
  // Nothing is sent from the website itself. The visitor must press send in WhatsApp.
  var WA_NUMBER = '919272165726';

  var form = document.getElementById('inquiry-form');
  var status = document.getElementById('form-status');
  if (!form) return;

  function show(html, ok) {
    status.innerHTML = html;
    status.className = 'rounded-md px-4 py-3 text-sm font-semibold ' + (ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800');
  }
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    var digits = (d.phone || '').replace(/\D/g, '');
    if (!d.name || !d.role || !d.product_interest || !d.city_area || !d.phone) {
      show('Please fill in name, role, city or area, product interest and phone number.', false);
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      show('Please enter a valid phone number with at least 10 digits.', false);
      return;
    }
    var text = [
      'Hello Gentime Healthcare,',
      'I would like to inquire about ' + d.product_interest + '.',
      '',
      'Name: ' + d.name,
      'Role: ' + d.role,
      'City / Area: ' + d.city_area,
      'Phone: ' + d.phone,
      'Message: ' + (d.message || '-')
    ].join('\n');
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
    var w = window.open(url, '_blank', 'noopener');
    show('WhatsApp should now be open with your details filled in. Press send there to complete your inquiry. ' +
         'If nothing opened, <a class="underline" href="' + esc(url) + '" target="_blank" rel="noopener">tap here to open WhatsApp</a> ' +
         'or call +91 92721 65726.', !!w);
  });
})();
