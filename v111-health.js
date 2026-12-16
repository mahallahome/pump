/* v111-health.js — جسر استيراد الخطوات + تنسيق كارت «خطواتي» (إضافة بس)
   الكارت نفسه موجود في v93-steps.js (عدّاد بالحساس + إضافة يدوية + أسبوع). اللي ناقص
   هو باب يدخل منه رقم الخطوات من تطبيق الصحة، عشان لما التطبيق يبقى له غلاف native
   (Capacitor / HealthKit / Health Connect) يقدر يدفع الخطوات من غير ما نلمس منطق v93.

   العقد:
     window.PumpSteps.add(n)   — يضيف n خطوة لليوم (delta من تطبيق الصحة)
     window.PumpSteps.set(n)   — يخلّي إجمالي اليوم n بالظبط (بيحسب الفرق)
     window.PumpSteps.get()    — { total, sensor, manual, goal }
   ولو الغلاف عرّف window.PumpHealth.steps(cb) بنقراها مرة عند الفتح.
   التخزين: نفس مفتاح v93 (pump_steps_v1) بشكل { s: sensor, m: manual }. */
(function () {
  'use strict';
  if (window.__pumpHealth111) return; window.__pumpHealth111 = 1;
  var KEY = 'pump_steps_v1', GOAL = 8000;

  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function cell() { var d = load(), k = day(); return d[k] || { s: 0, m: 0 }; }
  function put(o) { var d = load(); d[day()] = o; save(d); }

  function redraw() {
    try { if (typeof window.tab === 'function') { /* v93 بيرسم على tab(1) */ } } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('pump:steps-changed')); } catch (e) {}
    /* v93 بيرسم عند visibilitychange؛ بنستخدم نفس الطريقة من غير ما نلمسه */
    try {
      var card = document.getElementById('stepsCard');
      if (card) { var ev = document.createEvent('Event'); ev.initEvent('visibilitychange', true, true); document.dispatchEvent(ev); }
    } catch (e) {}
  }

  window.PumpSteps = {
    get: function () { var o = cell(); return { total: (o.s || 0) + (o.m || 0), sensor: o.s || 0, manual: o.m || 0, goal: GOAL }; },
    add: function (n) {
      n = Math.round(+n || 0);
      if (!n) return window.PumpSteps.get();
      var o = cell();
      if (n > 0) { o.m = (o.m || 0) + n; } else { o.m = Math.max(0, (o.m || 0) + n); }
      put(o); redraw(); return window.PumpSteps.get();
    },
    set: function (n) {
      n = Math.max(0, Math.round(+n || 0));
      var o = cell(), cur = (o.s || 0) + (o.m || 0);
      o.m = Math.max(0, (o.m || 0) + (n - cur));
      put(o); redraw(); return window.PumpSteps.get();
    }
  };

  /* استيراد تلقائي لو الغلاف وفّر دالة الصحة */
  function pull() {
    var H = window.PumpHealth;
    if (!H || typeof H.steps !== 'function') return;
    try {
      H.steps(function (n) {
        if (typeof n === 'number' && n >= 0) window.PumpSteps.set(n);
      });
    } catch (e) {}
  }

  /* تنسيق الكارت على نفس لغة التصميم (ذهبي على أسود) — عرض بس */
  var CSS = ''
    + '#stepsCard{padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#stepsCard .dh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px!important;'
    + 'padding:0!important;border:0!important;background:none!important}'
    + '#stepsCard .dh b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important;letter-spacing:0}'
    + '#stepsCard .dh .note{font-size:11px!important;color:#94a09a!important}'
    + '#stepsCard .stN strong{font-size:38px!important;font-weight:900!important;color:#f0d492!important;letter-spacing:-1.4px;'
    + 'line-height:1;font-variant-numeric:tabular-nums}'
    + '#stepsCard .stN span{font-size:12px!important;font-weight:700;color:#94a09a!important}'
    + '#stepsCard .stBar{height:8px!important;background:rgba(255,255,255,.08)!important;margin:10px 0 8px!important}'
    + '#stepsCard .stBar div{background:linear-gradient(90deg,#e9c565,#f0d492)!important}'
    + '#stepsCard .stWk{height:52px!important;gap:7px!important;margin:14px 0 6px!important}'
    + '#stepsCard .stWk i{background:rgba(255,255,255,.07)!important;border-radius:6px!important}'
    + '#stepsCard .stWk i.td{background:linear-gradient(180deg,#f0d492,#e9c565)!important}'
    + '#stepsCard .stRow{gap:8px!important;margin:10px 0 0!important}'
    + '#stepsCard .stRow .btn{min-height:46px!important;border-radius:14px!important;font-size:13.5px!important;font-weight:800!important}'
    + '#stepsCard input{min-height:46px!important;border-radius:14px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:15px!important;font-weight:700!important;text-align:center}'
    + '#stepsCard input:focus{outline:none!important;border-color:rgba(233,197,101,.5)!important}'
    + 'html[data-theme="light"] #stepsCard{background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.22),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #stepsCard .dh b{color:#151d18!important}'
    + 'html[data-theme="light"] #stepsCard .stN strong{color:#7a5713!important}'
    + 'html[data-theme="light"] #stepsCard input{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.12)!important;color:#151d18!important}';

  function css() {
    if (document.getElementById('health111')) return;
    var s = document.createElement('style');
    s.id = 'health111'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function boot() { css(); setTimeout(css, 1500); setTimeout(css, 3500); pull(); setTimeout(pull, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
