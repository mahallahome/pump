/* v345-onb-auto.js — بعد أي تسجيل/دخول ناجح من غير خطة، الأونبوردينج بيفتح لوحده.
   v370: عضو قديم عنده خطة على السيرفر كان بيتعامل كأنه جديد — الأونبوردينج كان بيفتح
   بعد ١.٥ و٤ ثواني، والاسترجاع (سجل ٩ ميجا) بياخد أطول من كده، فكان بيلاقي الجهاز فاضي
   ويفتح «وزنك كام؟». دلوقتي: مابنفتحش قبل ما الاسترجاع يخلص، وبنسأل السيرفر نفسه
   (plan_get) لو مفيش خطة محلية — الشرط على وجود الخطة مش على flag جلسة. */
(function () {
  'use strict';
  if (window.__pump345) return; window.__pump345 = 1;
  function hasPlan() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || 'null');
      return !!(g && g.p && g.T && +g.T.cal > 0);
    } catch (e) { return false; }
  }
  function sess() { try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; } }
  function signed() { return !!sess(); }
  function restoreDone() {
    var s = sess();
    if (!s || !s.t) return false;
    try { return !!sessionStorage.getItem('pump_plan_rst_' + String(s.t).slice(-14)); } catch (e) { return false; }
  }
  function serverHasPlan(cb) {
    var s = sess(), c = null;
    try { c = (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { c = null; }
    if (!c || !s || !s.t) { cb(false); return; }
    try {
      fetch(c.url + '/rest/v1/rpc/plan_get', { method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: '{}' }).then(function (r) { return r.json(); }).then(function (j) {
        cb(!!(j && j.ok && j.data && j.data.gymawi));
      }).catch(function () { cb(false); });
    } catch (e) { cb(false); }
  }
  function openWizardNow() {
    try {
      if (!signed() || hasPlan()) return;
      var el = document.getElementById('onb');
      if (el && el.classList.contains('on')) return;
      if (typeof window.pumpOnbStart !== 'function') return;
      window.pumpOnbStart();
    } catch (e) {}
  }
  function attempt(force) {
    if (!signed() || hasPlan()) return;
    if (!force && !restoreDone()) return;          /* الاسترجاع لسه شغال — منستعجلش */
    serverHasPlan(function (has) { if (has || hasPlan()) return; openWizardNow(); });
  }
  function schedule() {
    setTimeout(function () { attempt(false); }, 1500);
    setTimeout(function () { attempt(false); }, 4000);
    setTimeout(function () { attempt(false); }, 8000);
    setTimeout(function () { attempt(false); }, 15000);
    setTimeout(function () { attempt(true); }, 25000);   /* لو الاسترجاع ماحصلش خالص */
  }
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    var url = String((u && u.url) || u || '');
    var p = of.apply(this, arguments);
    try {
      if (/\/functions\/v1\/signup/.test(url) || /\/auth\/v1\/token\?grant_type=password/.test(url)) {
        p.then(function (r) {
          if (!r || !r.ok) return;
          r.clone().json().then(function (j) { if (j && j.access_token) schedule(); }).catch(function () {});
        }).catch(function () {});
      }
    } catch (e) {}
    return p;
  };
  /* لو الصفحة فتحت وجلسة موجودة أصلًا */
  if (signed()) schedule();
})();
