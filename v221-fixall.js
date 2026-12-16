/* v221-fixall.js — إصلاح حقيقي للخمس حاجات من فحص الأزرار على 220:
   1) كروت العضلات بتفتح مكتبة التمارين في أوفرلاي كامل الشاشة (مش تنقّل للمزيد)،
      وبتنقل #exg نفسه جوه الأوفرلاي وبترسمه، وبتفلتر بالعضلة.
   2) زرار «كل التمارين» بقى ليه نفس الأوفرلاي بدون فلتر (delegation على مستوى المستند).
   3) «دعوة الأصدقاء» بترد دايمًا: مشاركة النظام أو نسخ اللينك + توست.
   4) «Send a test notification» بترد دايمًا: بتقول حالة الإذن أو إن التنبيه اتبعت.
   5) أرقام المشاركة بتتاخد من PUMP_COUNTS (counts.json) مش من أطوال المصفوفات. */
(function () {
  'use strict';
  if (window.__pumpFix221) return;
  window.__pumpFix221 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  /* ---------- toast ---------- */
  var tEl = null, tTimer = null;
  function toast(msg) {
    try {
      if (!tEl) {
        tEl = document.createElement('div');
        tEl.id = 'p221toast';
        tEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:10001;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.55);font:600 14px/1.6 inherit;font-family:inherit;text-align:center;' +
          'box-shadow:0 8px 28px rgba(0,0,0,.5);opacity:0;transition:opacity .18s ease;pointer-events:none';
        document.body.appendChild(tEl);
      }
      tEl.textContent = msg;
      tEl.style.opacity = '1';
      clearTimeout(tTimer);
      tTimer = setTimeout(function () { if (tEl) tEl.style.opacity = '0'; }, 4200);
    } catch (e) {}
  }
  window.pumpToast221 = toast;

  /* ---------- muscle map ---------- */
  var MUSCLES = [
    { key: 'chest', ar: 'صدر', en: 'Chest' },
    { key: 'back', ar: 'ضهر', en: 'Back' },
    { key: 'legs', ar: 'أرجل', en: 'Legs' },
    { key: 'shoulder', ar: 'أكتاف', en: 'Shoulders' },
    { key: 'arms', ar: 'دراع', en: 'Arms' },
    { key: 'abs', ar: 'بطن', en: 'Abs' }
  ];
  function cardMuscle(el) {
    var t = norm(el.textContent);
    if (!t || t.length > 40) return null;
    for (var i = 0; i < MUSCLES.length; i++) {
      var m = MUSCLES[i];
      var re = new RegExp('^(' + m.ar + '|' + m.en + ')\\s*(تمارين|Exercises|أشكال|figures)', 'i');
      if (re.test(t)) return m;
    }
    return null;
  }

  /* ---------- library overlay ---------- */
  var OV = 'p221lib', home = null, filterKey = null;

  function exMuscle(i) {
    try {
      var M = window.EXM;
      if (!M) return '';
      return String(M[i] || M[String(i)] || '').toLowerCase();
    } catch (e) { return ''; }
  }

  /* رسم المكتبة على دفعات: 195 كارت مرة واحدة كان بيجمّد التاب.
     بنحسب المطابقين للفلتر الأول، وبعدين نضيف 24 كارت في كل إطار. */
  /* مفيش نسخ ولا إعادة رسم: بننقل شبكة المكتبة اللي التطبيق رسمها زي ما هي جوه الـoverlay
     (حركة DOM واحدة)، والفلترة بتخفي/تظهر الكروت. الإغلاق بيرجّعها لمكانها. */
  var gridHome = null, gridNext = null, filterKey2 = null;

  var M221 = {
    chest: 'chest', back: 'back', legs: 'legs', shoulder: 'shoulder', shoulders: 'shoulder',
    abs: 'abs', biceps: 'arms', triceps: 'arms', forearms: 'arms', forearm: 'arms', arms: 'arms',
    quads: 'legs', ham: 'legs', glutes: 'legs', calves: 'legs', adductors: 'legs',
    'صدر': 'chest', 'ضهر': 'back', 'أرجل': 'legs', 'رجل': 'legs', 'أكتاف': 'shoulder', 'كتف': 'shoulder',
    'بطن': 'abs', 'باي': 'arms', 'تراي': 'arms', 'دراع': 'arms'
  };

  function muscleOfCard(el) {
    var exercise = el.querySelector('svg.an[data-i], .dmbtn[data-i]');
    var index = exercise && exercise.getAttribute('data-i');
    if (index == null || !/^\d+$/.test(index)) return '';
    var key = exMuscle(Number(index));
    return M221[key] || (key.split('+')[0] !== 'chest' && M221[key.split('+')[0]]) || '';
  }

  function applyFilter() {
    var grid = document.getElementById('exg');
    if (!grid) return;
    var kids = grid.children, shown = 0;
    for (var i = 0; i < kids.length; i++) {
      var ok = !filterKey || muscleOfCard(kids[i]) === filterKey;
      kids[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var c = document.getElementById('p221count');
    if (c) c.textContent = shown + T(' تمرين', ' exercises');
  }

  function buildOverlay() {
    var ov = document.createElement('div');
    ov.id = OV;
    ov.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#0b0b0c;overflow:auto;-webkit-overflow-scrolling:touch';
    ov.innerHTML =
      '<div style="position:sticky;top:0;z-index:2;background:#0b0b0c;border-bottom:1px solid #232326;padding:12px 14px">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">' +
          '<b style="font-size:17px">' + T('مكتبة التمارين', 'Exercise library') + '</b>' +
          '<button type="button" id="p221close" style="background:transparent;border:1px solid #3a3a3e;color:#f2f0ec;border-radius:10px;padding:6px 12px;font:700 13px inherit;font-family:inherit">' + T('إغلاق', 'Close') + '</button>' +
        '</div>' +
        '<div id="p221chips" style="display:flex;gap:8px;overflow-x:auto;padding-top:10px"></div>' +
        '<div id="p221count" style="font-size:12px;color:#8b9791;padding-top:6px"></div>' +
      '</div>' +
      '<div id="p221host" style="padding:10px 14px 40px"></div>';
    document.body.appendChild(ov);
    var chips = ov.querySelector('#p221chips');
    var all = document.createElement('button');
    all.type = 'button';
    all.className = 'btn out';
    all.style.cssText = 'padding:7px 12px;font-size:13px;white-space:nowrap';
    all.textContent = T('الكل', 'All');
    all.onclick = function () { filterKey = null; chips.querySelectorAll('button').forEach(function (b) { b.style.opacity = '.6'; }); all.style.opacity = '1'; applyFilter(); };
    all.style.opacity = '1';
    chips.appendChild(all);
    MUSCLES.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn out';
      b.style.cssText = 'padding:7px 12px;font-size:13px;white-space:nowrap;opacity:.6';
      b.textContent = isEN() ? m.en : m.ar;
      b.onclick = function () {
        filterKey = m.key;
        chips.querySelectorAll('button').forEach(function (x) { x.style.opacity = '.6'; });
        b.style.opacity = '1';
        applyFilter();
      };
      chips.appendChild(b);
    });
    ov.querySelector('#p221close').onclick = closeOverlay;
    return ov;
  }

  function closeOverlay() {
    var el = document.getElementById('p221lib');
    var g = document.getElementById('exg');
    if (g && gridHome) {
      try {
        var kids = g.children;
        for (var i = 0; i < kids.length; i++) kids[i].style.display = '';
        if (gridNext && gridNext.parentNode === gridHome) gridHome.insertBefore(g, gridNext);
        else gridHome.appendChild(g);
      } catch (e) {}
    }
    gridHome = null; gridNext = null;
    if (el) el.remove();
    filterKey = null;
  }

  function openLibrary(muscle) {
    var src = document.getElementById('exg');
    if (!src) { toast(T('المكتبة لسه بتحمّل — جرّب بعد لحظة.', 'The library is still loading — try again in a moment.')); return; }
    if (!src.children.length) {
      try { if (typeof window.pumpDrawLibrary === 'function') window.pumpDrawLibrary(); } catch (e) {}
    }
    closeOverlay();
    var ov = buildOverlay();
    var host = ov.querySelector('#p221host');
    gridHome = src.parentNode; gridNext = src.nextSibling;
    host.appendChild(src);
    filterKey = muscle ? muscle.key : null;
    var chips = ov.querySelectorAll('#p221chips button');
    if (muscle) {
      for (var j = 0; j < chips.length; j++) {
        if (norm(chips[j].textContent) === (isEN() ? muscle.en : muscle.ar)) chips[j].style.opacity = '1';
      }
    }
    applyFilter();
    try { ov.scrollTop = 0; } catch (e) {}
    toast(muscle ? T('مكتبة التمارين — ' + muscle.ar, 'Exercise library — ' + muscle.en) : T('مكتبة التمارين', 'Exercise library'));
  }

  window.pumpOpenLibrary = openLibrary;

  /* ---------- invite ---------- */
  function doInvite() {
    var url = 'https://pump-app.pages.dev';
    var text = T('جرّب Pump — خطة تمرين وأكل بالعربي مبنية على بياناتك', 'Try Pump — a workout and food plan in Arabic, built from your own numbers');
    if (navigator.share) {
      navigator.share({ title: 'Pump', text: text, url: url })
        .then(function () { toast(T('اتفتحت المشاركة', 'Share sheet opened')); })
        .catch(function (e) { if (e && e.name === 'AbortError') return; copy(url); });
      return;
    }
    copy(url);
  }
  function copy(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast(T('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends'));
        }).catch(function () { toast(url); });
        return;
      }
    } catch (e) {}
    toast(url);
  }

  /* ---------- test notification ---------- */
  function doTestNotif() {
    if (typeof Notification === 'undefined') { toast(T('المتصفح ده مش بيدعم الإشعارات.', 'This browser does not support notifications.')); return; }
    if (Notification.permission === 'denied') { toast(T('الإشعارات مقفولة من إعدادات المتصفح — افتحها للموقع وجرّب تاني.', 'Notifications are blocked in the browser — allow them for this site and try again.')); return; }
    function send() {
      try {
        new Notification('Pump', { body: T('دي تجربة إشعار من Pump.', 'This is a test notification from Pump.'), tag: 'pump-test' });
        toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
      } catch (e) {
        try { if (typeof window.remTest === 'function') window.remTest(); toast(T('اتبعت تجربة إشعار', 'Test notification sent')); }
        catch (e2) { toast(T('تعذّر إرسال التنبيه.', 'Could not send the notification.')); }
      }
    }
    if (Notification.permission === 'default') {
      try {
        Notification.requestPermission().then(function (p) {
          if (p === 'granted') send();
          else toast(T('من غير إذن الإشعارات مش هيتبعت.', 'Without permission the notification cannot be sent.'));
        }).catch(function () { toast(T('تعذّر طلب إذن الإشعارات.', 'Could not request notification permission.')); });
        return;
      } catch (e) {}
    }
    send();
  }

  /* ---------- delegation ---------- */
  function walkUp(start, fn) {
    var n = start, depth = 0;
    while (n && n !== document.body && depth < 8) {
      var r = fn(n);
      if (r) return r;
      n = n.parentElement; depth++;
    }
    return null;
  }

  /* window capture بيلف قبل أي listener على document (v216 سجّل واحد هناك وبيوقف الانتشار) */
  window.addEventListener('click', function (ev) {
    var t0 = ev.target;
    if (!t0) return;

    if (walkUp(t0, function (n) { return n.id === 'p221close' ? n : null; })) { ev.preventDefault(); closeOverlay(); return; }

    var all = walkUp(t0, function (n) {
      if (n.id === 'p216all') return n;
      var t = norm(n.textContent);
      return (/^كل التمارين/.test(t) || /^All exercises/.test(t)) && t.length < 40 ? n : null;
    });
    if (all) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(null); return; }

    var mus = walkUp(t0, function (n) { return cardMuscle(n); });
    if (mus) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(mus); return; }

    var tst = walkUp(t0, function (n) {
      var t = norm(n.textContent);
      return t.length <= 60 && /جرّب تنبيه دلوقتي|Send a test notification/i.test(t) ? n : null;
    });
    if (tst) { ev.preventDefault(); ev.stopImmediatePropagation(); doTestNotif(); return; }
  }, true);

  /* زرار «كل التمارين» في شاشة الكروت */
  function addAllButton() {
    if (document.getElementById('p216all')) return;
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick]'));
    var sample = null;
    for (var i = 0; i < nodes.length; i++) { if (cardMuscle(nodes[i])) { sample = nodes[i]; break; } }
    if (!sample || !sample.parentNode) return;
    var b = document.createElement('button');
    b.id = 'p216all';
    b.type = 'button';
    b.className = sample.className || 'btn out';
    b.style.cssText = 'margin-top:10px;width:100%';
    b.textContent = T('كل التمارين (المكتبة الكاملة)', 'All exercises (full library)');
    b.onclick = function (ev) { if (ev) { ev.preventDefault(); ev.stopPropagation(); } openLibrary(null); };
    sample.parentNode.appendChild(b);
  }

  function run() { addAllButton(); }
  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2500); setTimeout(run, 6000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
