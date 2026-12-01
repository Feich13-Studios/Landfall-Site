/* Cookie consent + Google Analytics + Mailchimp, shared by the studio pages.
   Same measurement ID and consent key as the homepage, so one choice covers the whole site. */
(function () {
  var GA_MEASUREMENT_ID = 'G-YW4GQY24EQ';
  var CONSENT_KEY = 'landfall_cookie_consent';
  var MAILCHIMP = 'https://chimpstatic.com/mcjs-connected/js/users/321c56d5183788fe9b9946ff5/0672e0c9b27ea75571ab60e39.js';

  function get() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }

  function loadTracking() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
    var m = document.createElement('script');
    m.async = true; m.src = MAILCHIMP;
    document.head.appendChild(m);
  }

  function showBanner() {
    var css = document.createElement('style');
    css.textContent =
      '.f13-consent{position:fixed;left:0;right:0;bottom:0;z-index:999;background:#0a1420;border-top:1px solid rgba(45,212,192,.18);padding:18px 5vw;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;box-shadow:0 -12px 40px rgba(0,0,0,.5);font-family:Rajdhani,system-ui,sans-serif}' +
      '.f13-consent p{font-size:15px;color:#a9c2ca;max-width:62ch;margin:0;line-height:1.5}' +
      '.f13-consent a{color:#2dd4c0;text-decoration:underline}' +
      '.f13-consent div{display:flex;gap:10px;flex-shrink:0}' +
      '.f13-consent button{font:700 14px Rajdhani,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;padding:11px 20px;border-radius:4px;cursor:pointer;border:1px solid rgba(45,212,192,.18);background:transparent;color:#5a7480}' +
      '.f13-consent button.ok{background:#2dd4c0;color:#04211d;border:none}' +
      '@media(max-width:640px){.f13-consent{flex-direction:column;align-items:stretch;text-align:center}.f13-consent div{justify-content:center}}';
    document.head.appendChild(css);
    var b = document.createElement('div');
    b.className = 'f13-consent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML = '<p>This site uses Google Analytics and Mailchimp tracking to understand visitor traffic and support our email signup. No personal data is collected — see our <a href="/privacy.html">Privacy Policy</a> for details.</p>' +
      '<div><button type="button" data-c="declined">Decline</button><button type="button" class="ok" data-c="accepted">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute('data-c');
      if (!v) return;
      set(v);
      b.remove();
      if (v === 'accepted') loadTracking();
    });
    document.body.appendChild(b);
  }

  var stored = get();
  if (stored === 'accepted') loadTracking();
  else if (stored !== 'declined') {
    if (document.body) showBanner(); else document.addEventListener('DOMContentLoaded', showBanner);
  }
})();
