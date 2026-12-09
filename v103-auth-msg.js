/* v103-auth-msg.js - say something when signing in or signing up fails.
   The sign-in form sent the request and showed nothing when it failed: a wrong password or an empty
   field left the button looking dead (verified: 400 from the auth server, no message on screen).
   This watches the auth calls the form already makes and prints one plain line under the buttons.
   It never decides who is right and never reveals whether an email is already registered. */
(function () {
  'use strict';
  if (window.__pumpAuthMsg) return; window.__pumpAuthMsg = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var el = null;

  function show(text, ok) {
    var acct = document.querySelector('.v73acct');
    var h = acct || document.querySelector('.pw');
    if (!h) return;
    if (!el || !el.parentNode) {
      el = document.createElement('div');
      el.id = 'authMsg';
      el.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin:12px 0 0;padding:0 4px;font-size:13px;line-height:1.7;font-weight:600';
      if (acct && acct.parentNode) acct.parentNode.insertBefore(el, acct.nextSibling);
      else h.appendChild(el);
    }
    el.textContent = text;
    el.style.color = ok ? '#7ac77a' : '#e0624a';
  }
  function clear() { if (el) el.textContent = ''; }
  function val(sel) {
    var e = Array.prototype.filter.call(document.querySelectorAll(sel), function (x) { return x.getClientRects().length; })[0];
    return e ? String(e.value || '').trim() : '';
  }

  var of = window.fetch;
  window.fetch = function (u, o) {
    var url = String(u && u.url || u || '');
    var p = of.apply(this, arguments);
    try {
      if (/\/auth\/v1\/token\?grant_type=password/.test(url)) {
        p.then(function (r) {
          if (r.status === 400 || r.status === 401) {
            show(T('كلمة السر غلط، أو مفيش حساب بالبيانات دي. جرّب تاني أو استخدم «نسيت كلمة السر؟».',
              'Wrong password, or no account with those details. Try again or use "Forgot password?".'));
          } else if (r.status === 429) {
            show(T('محاولات كتير في وقت قصير. استنى دقيقة وجرّب تاني.', 'Too many attempts. Wait a minute and try again.'));
          }
        }).catch(function () {
          show(T('الشبكة وقعت. اتأكد من النت وجرّب تاني.', 'The network failed. Check your connection and try again.'));
        });
      } else if (/\/auth\/v1\/signup/.test(url)) {
        p.then(function (r) {
          if (r.status >= 400) {
            show(T('مش قادرين نعمل الحساب بالبيانات دي. لو عندك حساب، استخدم «دخول». أو جرّب إيميل/رقم تاني.',
              'We could not create the account with these details. If you already have one, use "Sign in", or try another email or number.'));
          }
        }).catch(function () {
          show(T('الشبكة وقعت. اتأكد من النت وجرّب تاني.', 'The network failed. Check your connection and try again.'));
        });
      }
    } catch (e) {}
    return p;
  };

  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!b) return;
    var label = (b.textContent || '').trim();
    if (!/^(دخول|حساب جديد|Sign in|Sign In|New account|Create account)$/i.test(label)) return;
    var id = val('.pw input[type=tel]') || val('.pw input[type=email]');
    var pw = val('.pw input[type=password]');
    if (!id) { ev.preventDefault(); ev.stopPropagation(); show(T('اكتب رقم موبايلك أو إيميلك الأول.', 'Enter your phone number or email first.')); return; }
    if (!pw) { ev.preventDefault(); ev.stopPropagation(); show(T('اكتب كلمة السر.', 'Enter your password.')); return; }
    if (pw.length < 6 && !/حساب جديد|New account|Create account/i.test(label)) { ev.preventDefault(); ev.stopPropagation(); show(T('كلمة السر 6 حروف على الأقل.', 'The password is at least 6 characters.')); return; }
    clear();
  }, true);

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('.pw')) clear();
  }, true);
})();
