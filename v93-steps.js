/* v93-steps.js — step counter card on the home screen (free for everyone).
   A web page has no pedometer API, so steps come from the phone's motion sensor and are counted
   only while the app is open and the screen is on. The card says so, and lets the member add steps
   by hand (from a watch or the phone's health app) so the day still adds up. */
(function () {
  'use strict';
  if (window.__pumpSteps) return; window.__pumpSteps = 1;
  var KEY = 'pump_steps_v1', GOAL = 8000;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function get() { var d = load()[day()]; return d || { s: 0, m: 0 }; }          /* s = sensor, m = manual */
  function put(o) { var d = load(); d[day()] = o; var ks = Object.keys(d).sort(); while (ks.length > 60) delete d[ks.shift()]; save(d); }
  function total() { var o = get(); return (o.s || 0) + (o.m || 0); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---- sensor ---- */
  var on = false, last = 0, g = 9.8, prev = 0, rising = false, pend = 0, flushT = null;
  function onMotion(e) {
    var a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
    var m = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
    g = g * 0.98 + m * 0.02;                       /* slow baseline = gravity */
    var v = m - g, now = Date.now();
    if (v > 1.4 && !rising && now - last > 280) { rising = true; last = now; pend++; sched(); }
    else if (v < 0.3) rising = false;
    prev = v;
  }
  function sched() {
    if (flushT) return;
    flushT = setTimeout(function () {
      flushT = null;
      if (document.hidden) { pend = 0; return; }
      var o = get(); o.s = (o.s || 0) + pend; pend = 0; put(o); draw();
    }, 1500);
  }
  function start() {
    if (on) return Promise.resolve(true);
    function go() { window.addEventListener('devicemotion', onMotion); on = true; try { localStorage.setItem(KEY + '_on', '1'); } catch (e) {} draw(); return true; }
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        return DeviceMotionEvent.requestPermission().then(function (r) { return r === 'granted' ? go() : false; }).catch(function () { return false; });
      }
    } catch (e) {}
    if (typeof window.DeviceMotionEvent === 'undefined') return Promise.resolve(false);
    return Promise.resolve(go());
  }
  function stop() { window.removeEventListener('devicemotion', onMotion); on = false; try { localStorage.removeItem(KEY + '_on'); } catch (e) {} draw(); }
  window.stepsToggle = function () { if (on) stop(); else start().then(function (ok) { if (!ok) { msg = T('جهازك مش بيدّي حساس الحركة للمتصفح. ضيف خطواتك يدوي.', 'Your device does not share its motion sensor. Add steps by hand.'); draw(); } }); };
  window.stepsAdd = function () {
    var el = document.getElementById('stIn'); var n = el ? parseInt(String(el.value).replace(/\D/g, ''), 10) : 0;
    if (!n || n < 1 || n > 60000) { msg = T('اكتب رقم من 1 لـ 60,000.', 'Enter a number from 1 to 60,000.'); draw(); return; }
    var o = get(); o.m = (o.m || 0) + n; put(o); msg = ''; draw();
  };
  window.stepsReset = function () { var o = get(); o.m = 0; o.s = 0; put(o); draw(); };
  var msg = '';

  /* ---- card ---- */
  function kmOf(n) { return (n * 0.00075).toFixed(1); }
  function kcalOf(n) { return Math.round(n * 0.04); }
  function week() {
    var d = load(), out = [], i, t = new Date();
    for (i = 6; i >= 0; i--) {
      var x = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i);
      var k = x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2);
      var o = d[k] || {}; out.push((o.s || 0) + (o.m || 0));
    }
    return out;
  }
  function draw() {
    var h = document.getElementById('stepsCard'); if (!h) return;
    var n = total(), pct = Math.min(100, Math.round(n * 100 / GOAL)), w = week(), mx = Math.max(GOAL, Math.max.apply(null, w));
    var bars = w.map(function (v, i) { return '<i class="' + (i === 6 ? 'td' : '') + '" style="height:' + Math.max(4, Math.round(v * 100 / mx)) + '%"></i>'; }).join('');
    h.innerHTML = '<div class="dh"><b>' + T('خطواتي', 'My steps') + ' 👟</b><span class="note">' + T('الهدف ', 'Goal ') + fmt(GOAL) + '</span></div>'
      + '<div class="stN"><strong>' + fmt(n) + '</strong><span>' + T('خطوة', 'steps') + '</span></div>'
      + '<div class="stBar"><div style="width:' + pct + '%"></div></div>'
      + '<div class="note">' + kmOf(n) + T(' كم تقريبًا · ', ' km approx · ') + kcalOf(n) + T(' سعر تقريبًا', ' kcal approx') + '</div>'
      + '<div class="stWk">' + bars + '</div>'
      + '<div class="stRow"><button class="btn ' + (on ? 'out' : '') + '" onclick="stepsToggle()">' + (on ? T('إيقاف العدّاد', 'Stop counter') : T('ابدأ العدّ بحساس الموبايل', 'Start counting with the phone sensor')) + '</button></div>'
      + '<div class="note">' + (on ? T('بيعدّ وانت فاتح التطبيق والشاشة منوّرة بس.', 'Counts only while the app is open and the screen is on.') : T('العدّ بالحساس شغال والتطبيق مفتوح بس. لو بتستخدم ساعة، ضيف الخطوات هنا.', 'Sensor counting works only while the app is open. Using a watch? Add steps here.')) + '</div>'
      + '<div class="stRow"><input id="stIn" type="number" inputmode="numeric" min="1" max="60000" placeholder="' + T('ضيف خطوات يدوي', 'Add steps by hand') + '"><button class="btn out" onclick="stepsAdd()">' + T('ضيف', 'Add') + '</button></div>'
      + (msg ? '<div class="note" style="color:#f09a9a">' + msg + '</div>' : '');
  }
  function mount() {
    if (document.getElementById('stepsCard')) { draw(); return; }
    var anchor = document.querySelector('#v1 .card.dash') || document.getElementById('ckin');
    if (!anchor || !anchor.parentNode) return;
    var d = document.createElement('div'); d.id = 'stepsCard'; d.className = 'card';
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
    draw();
  }
  if (typeof window.tab === 'function') {
    var _t = window.tab;
    window.tab = function (n) { var r = _t.apply(this, arguments); if (+n === 1) setTimeout(mount, 60); return r; };
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) draw(); });
  function boot() {
    mount();
    try { if (localStorage.getItem(KEY + '_on') === '1' && typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission !== 'function') start(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 400); }); else setTimeout(boot, 400);
  setTimeout(mount, 1500);

  var st = document.createElement('style');
  st.textContent = '#stepsCard .stN{display:flex;align-items:baseline;gap:8px;margin:8px 0 6px}#stepsCard .stN strong{font-size:34px;font-weight:800}'
    + '#stepsCard .stBar{height:10px;border-radius:99px;background:var(--soft);overflow:hidden;margin:4px 0 8px}#stepsCard .stBar div{height:100%;background:linear-gradient(90deg,#c9a455,#f0d38d);border-radius:99px}'
    + '#stepsCard .stWk{display:flex;align-items:flex-end;gap:6px;height:46px;margin:10px 0}#stepsCard .stWk i{flex:1;background:var(--line);border-radius:4px}#stepsCard .stWk i.td{background:#e9c565}'
    + '#stepsCard .stRow{display:grid;grid-template-columns:1fr auto;gap:8px;margin:8px 0}#stepsCard .stRow:first-of-type{grid-template-columns:1fr}'
    + '#stepsCard input{min-height:44px;border-radius:12px;font-size:15px;padding:0 12px}';
  document.head.appendChild(st);
})();
