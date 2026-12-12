/* Disclaimer gate. Loaded in <head> so the gate shows before the page paints.
   Acceptance lasts for the browser session (sessionStorage). */
(function () {
  var KEY = 'pw-disclaimer-ok';
  var root = document.documentElement;
  var accepted = false;
  try { accepted = sessionStorage.getItem(KEY) === '1'; } catch (e) { accepted = false; }

  root.classList.add(accepted ? 'gate-ok' : 'gate-open');
  if (accepted) return;

  document.addEventListener('DOMContentLoaded', function () {
    var gate = document.getElementById('gate');
    var site = document.getElementById('site');
    var agree = document.getElementById('gate-agree');
    var decline = document.getElementById('gate-decline');
    if (!gate || !site || !agree || !decline) return;

    var dialog = gate.querySelector('[role="dialog"]');
    site.setAttribute('inert', '');
    site.setAttribute('aria-hidden', 'true');
    if (dialog) dialog.focus();

    agree.addEventListener('click', function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* gate will show on the next page */ }
      root.classList.remove('gate-open');
      root.classList.add('gate-ok');
      site.removeAttribute('inert');
      site.removeAttribute('aria-hidden');
      gate.parentNode.removeChild(gate);
      var h1 = document.querySelector('main h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    });

    decline.addEventListener('click', function () {
      if (document.referrer && window.history.length > 1) { window.history.back(); }
      else { window.location.href = 'https://www.google.com/'; }
    });

    gate.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); return; }
      if (e.key !== 'Tab') return;
      var items = gate.querySelectorAll('a[href], button');
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
  });
})();
