/* v219-reminders.js — تذكيرات جوه التطبيق (من غير إشعارات المتصفح).
   كارت في أول شاشة «خطتي» بيقول للمستخدم اللي فاته النهاردة: التمرين، السلسلة، المية، وتسجيل الأكل.
   كل تذكير بيتشال لوحده لما يتحقق. أي إخفاء قديم للكارت يفضل ساري لآخر يومه. */
(function () {
  'use strict';
  if (window.__pumpRem219) return;
  window.__pumpRem219 = 1;

  var OFFKEY = 'pump_rem_off';      // تاريخ اليوم اللي اتقفل فيه الكارت
  var DISKEY = 'pump_rem_hide';     // {key: 'YYYY-MM-DD'} لكل تذكير اتشال لوحده

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function hidden() {
    var d = {};
    try { d = JSON.parse(lsGet(DISKEY) || '{}') || {}; } catch (e) { d = {}; }
    return d;
  }
  function hide(key) {
    var d = hidden();
    d[key] = today();
    lsSet(DISKEY, JSON.stringify(d));
    render();
  }
  function isHidden(key) { return hidden()[key] === today(); }

  function water() {
    try { if (typeof window.hWaterGet === 'function') return +window.hWaterGet() || 0; } catch (e) {}
    try {
      var raw = lsGet('gymawi_water');
      if (raw) { var o = JSON.parse(raw); if (o && o.d === today()) return +o.n || 0; }
    } catch (e) {}
    return 0;
  }
  function ateToday() {
    try {
      var d = (typeof DL !== 'undefined' && DL) ? DL[today()] : null;
      if (d && (+d[0] > 0 || +d[1] > 0)) return true;
    } catch (e) {}
    return false;
  }
  function trainedToday() {
    try {
      var h = (typeof HIST !== 'undefined' && HIST) ? HIST : null;
      if (!h) return false;
      var rows = h[today()];
      return !!(rows && rows.length);
    } catch (e) { return false; }
  }
  function streak() {
    try {
      var h = (typeof HIST !== 'undefined' && HIST) ? HIST : null;
      if (!h) return 0;
      var n = 0, d = new Date();
      for (var i = 0; i < 60; i++) {
        function p(x) { return (x < 10 ? '0' : '') + x; }
        var key = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
        var rows = h[key];
        if (rows && rows.length) n++;
        else if (i > 0) break;
        d.setDate(d.getDate() - 1);
      }
      return n;
    } catch (e) { return 0; }
  }

  function items() {
    var out = [];
    if (!trainedToday()) {
      var s = streak();
      out.push({
        key: 'workout',
        icon: '',
        text: s >= 2
          ? T('سلسلتك ' + s + ' يوم — متكسرش النهاردة. سجّل تمرينك.', 'Your ' + s + '-day streak is on the line — log today\'s workout.')
          : T('لسه مسجّلتش تمرين النهاردة.', 'You have not logged a workout today.'),
        label: T('افتح تمريني', 'Open my training'),
        go: function () { try { if (typeof window.tab === 'function') window.tab(7); } catch (e) {} }
      });
    }
    if (!ateToday()) {
      out.push({
        key: 'food',
        icon: '',
        text: T('مسجّلتش أكل النهاردة — سجّل وجبة عشان أرقامك تتحسب صح.', 'No food logged today — log a meal so your numbers are right.'),
        label: T('سجّل أكل', 'Log food'),
        go: function () { try { if (typeof window.tab === 'function') window.tab(2); } catch (e) {} }
      });
    }
    var w = water();
    if (w < 8) {
      out.push({
        key: 'water',
        icon: '',
        text: T('شربت ' + w + ' من 8 كوب مية النهاردة.', 'Water today: ' + w + ' of 8 cups.'),
        label: T('+ كوب مية', '+ cup of water'),
        go: function () { try { if (typeof window.hWater === 'function') window.hWater(1); } catch (e) {} render(); }
      });
    }
    return out.filter(function (it) { return !isHidden(it.key); });
  }

  var BOX = 'p219rem';
  function host() {
    var v1 = document.getElementById('v1');
    if (v1) return v1;
    var vis = [].slice.call(document.querySelectorAll('[id^="v"]')).filter(function (e) {
      return e.id !== 'v' && /^v\d+$/.test(e.id) && e.offsetParent !== null;
    });
    return vis[0] || null;
  }

  try { window.__pumpRemindDraw = render; } catch (e) {}
  function render() {
    var h = host();
    if (!h) return;
    var box = document.getElementById(BOX);
    var list = items();
    if (lsGet(OFFKEY) === today() || !list.length) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('div');
      box.id = BOX;
      box.className = 'card';
      box.style.cssText = 'margin:10px 0 4px;border:1px solid rgba(233,197,101,.45)';
      h.insertBefore(box, h.firstChild);
    }
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<b style="font-size:15px">' + T('تذكيرات النهاردة', 'Today\'s reminders') + '</b>' + '</div>';
    for (var i = 0; i < list.length; i++) {
      html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-top:1px solid #232326">' +
        '<span style="font-size:14px;line-height:1.6">' + list[i].text + '</span>' +
        '<span style="display:flex;gap:6px;flex:0 0 auto">' +
        '<button type="button" class="btn out" data-p219go="' + i + '" style="padding:8px 12px;font-size:12px">' + list[i].label + '</button>' +
        '<button type="button" data-p219x="' + i + '" aria-label="' + T('إخفاء', 'Dismiss') + '" style="background:transparent;border:0;color:#8b9791;font-size:16px;cursor:pointer">×</button>' +
        '</span></div>';
    }
    box.innerHTML = html;
    [].forEach.call(box.querySelectorAll('[data-p219go]'), function (b) {
      b.onclick = function () {
        var it = list[+b.getAttribute('data-p219go')];
        if (it && it.go) it.go();
        render();
      };
    });
    [].forEach.call(box.querySelectorAll('[data-p219x]'), function (b) {
      b.onclick = function () {
        var it = list[+b.getAttribute('data-p219x')];
        if (it) hide(it.key);
      };
    });
  }

  window.pumpReminders = render;

  function boot() {
    render();
    setTimeout(render, 900);
    setTimeout(render, 2500);
    setTimeout(render, 6000);
    setInterval(render, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
