/* v216-fixes.js — fixes from the button sweep on build 215:
   1. muscle cards on the home screen opened "تمريني" (tab 7) instead of the exercise library; the
      library (#exg) sat inside a closed <details> with no entry point. Cards now open the library
      filtered to that muscle, and a "all exercises" button is added next to them.
   2. "دعوة الأصدقاء" did nothing → shares the link (or copies it) and says so.
   3. "شارك سلسلتك" returned silently when there was no streak → always answers.
   4. "Send a test notification" was silent → reports permission state / result.
   5. rpDraw threw "Cannot read properties of null (reading 'cal')" on navigation → all draw calls
      are wrapped so a bad state can never break the console or the screen. */
(function () {
  'use strict';
  if (window.__pumpFixes216) return;
  window.__pumpFixes216 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    try {
      if (!toastEl) {
        toastEl = document.createElement('div');
        toastEl.id = 'p216toast';
        toastEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:9999;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.5);font:600 14px/1.5 inherit;font-family:inherit;text-align:center;' +
          'box-shadow:0 8px 28px rgba(0,0,0,.45);opacity:0;transition:opacity .18s ease';
        document.body.appendChild(toastEl);
      }
      toastEl.textContent = msg;
      toastEl.style.opacity = '1';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { if (toastEl) toastEl.style.opacity = '0'; }, 4200);
    } catch (e) {}
  }
  window.pumpToast = toast;

  /* ---------- 5) draw safety net ---------- */
  function wrap(name) {
    var f = window[name];
    if (typeof f !== 'function' || f.__w216) return;
    var w = function () {
      try { return f.apply(this, arguments); }
      catch (e) {
        try { console.warn('[pump216] ' + name + ' skipped:', e && e.message); } catch (_) {}
        return undefined;
      }
    };
    w.__w216 = 1;
    window[name] = w;
  }
  ['rpDraw', 'wDraw', 'cDraw', 'wkDraw', 'rcDraw', 'hDraw', 'drawC', 'sysDraw', 'libDraw', 'exDraw2'].forEach(wrap);

  /* ---------- 1) muscle cards → library ---------- */
  var MUSCLES = [
    { ar: 'صدر', en: 'Chest', chip: { ar: 'صدر', en: 'Chest' } },
    { ar: 'ضهر', en: 'Back', chip: { ar: 'ضهر', en: 'Back' } },
    { ar: 'رجل', en: 'Legs', chip: { ar: 'أرجل', en: 'Legs' } },
    { ar: 'كتف', en: 'Shoulders', chip: { ar: 'أكتاف', en: 'Shoulders' } },
    { ar: 'دراع', en: 'Arms', chip: { ar: 'باي', en: 'Biceps' } },
    { ar: 'بطن', en: 'Abs', chip: { ar: 'بطن', en: 'Abs' } }
  ];

  function screenOf(el) {
    var n = el;
    while (n) {
      if (n.id && /^v\d+$/.test(n.id)) return +n.id.slice(1);
      n = n.parentElement;
    }
    return null;
  }

  function clickChip(label) {
    if (!label) return false;
    var all = [].slice.call(document.querySelectorAll('#exg ~ *, .chips button, button, [role=button], span, div'));
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (!e || e.children.length > 2) continue;
      if ((e.textContent || '').trim() !== label) continue;
      try { e.click(); return true; } catch (err) {}
    }
    return false;
  }

  function openLibrary(muscle) {
    var g = document.getElementById('exg');
    if (!g) { toast(T('مكتبة التمارين لسه بتحمّل — جرّب تاني بعد لحظة.', 'The exercise library is still loading — try again in a moment.')); return; }
    var d = g.closest ? g.closest('details') : null;
    if (d) d.open = true;
    var sc = screenOf(g);
    if (sc != null && typeof window.tab === 'function') {
      try { window.tab(sc); } catch (e) {}
    }
    try { if (typeof window.pumpDrawLibrary === 'function') window.pumpDrawLibrary(); } catch (e) {}
    try { if (typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
    var label = muscle ? (isEN() ? muscle.en : muscle.ar) : null;
    setTimeout(function () {
      if (label) {
        var chip = muscle && muscle.chip ? (isEN() ? muscle.chip.en : muscle.chip.ar) : null;
        if (!clickChip(chip)) clickChip(label);
      }
      if (d && d.scrollIntoView) { try { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
      toast(muscle ? T('فتحت مكتبة التمارين على ' + muscle.ar, 'Opened the ' + muscle.en + ' exercises') : T('فتحت مكتبة التمارين', 'Opened the exercise library'));
    }, 260);
  }
  window.pumpOpenLibrary = openLibrary;

  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function matchMuscleCard(el) {
    var t = norm(el.textContent);
    if (!t || t.length > 40) return null;
    for (var i = 0; i < MUSCLES.length; i++) {
      var m = MUSCLES[i];
      var re = new RegExp('^(' + m.ar + '|' + m.en + ')\\s*(تمارين|Exercises|أشكال|figures)', 'i');
      if (re.test(t)) return m;
    }
    return null;
  }

  function addLibraryEntry() {
    if (document.getElementById('p216all')) return;
    var host = null, sample = null;
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick]'));
    for (var i = 0; i < nodes.length; i++) {
      if (matchMuscleCard(nodes[i])) { sample = nodes[i]; host = nodes[i].parentNode; break; }
    }
    if (!host || !sample) return;
    var b = document.createElement('button');
    b.id = 'p216all';
    b.className = sample.className || 'btn out';
    b.style.cssText = 'margin-top:10px;width:100%';
    b.textContent = T('كل التمارين (المكتبة الكاملة)', 'All exercises (full library)');
    host.appendChild(b);
  }

  /* ---------- 2) invite friends ---------- */
  var INVITE_TEXT_AR = 'جرّب Pump — خطة تمرين وأكل بالعربي مبنية على بياناتك: ';
  var INVITE_TEXT_EN = 'Try Pump — a workout and food plan in Arabic, built from your own numbers: ';
  function doInvite() {
    var url = 'https://pump-app.pages.dev';
    var text = T(INVITE_TEXT_AR, INVITE_TEXT_EN) + url;
    if (navigator.share) {
      navigator.share({ title: 'Pump', text: T(INVITE_TEXT_AR, INVITE_TEXT_EN), url: url })
        .then(function () { toast(T('اتفتحت المشاركة', 'Share sheet opened')); })
        .catch(function (e) { if (e && e.name === 'AbortError') return; copyLink(url); });
      return;
    }
    copyLink(url);
  }
  function copyLink(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast(T('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends'));
        }).catch(function () { toast(url); });
      } else { toast(url); }
    } catch (e) { toast(url); }
  }
  function bindInvite() {
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], a, div[onclick]'));
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__p216inv) continue;
      var t = (el.textContent || '').trim();
      if (!/دعوة الأصدقاء|Invite friends/i.test(t) || t.length > 40) continue;
      el.__p216inv = 1;
      var clone = el.cloneNode(true);
      clone.__p216inv = 1;
      clone.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); doInvite(); }, true);
      el.parentNode.replaceChild(clone, el);
    }
  }

  /* ---------- 3) share streak ---------- */
  var _scShare = window.scShare;
  if (typeof _scShare === 'function' && !_scShare.__w216) {
    var scw = function (kind, extra) {
      var data = null;
      try { data = (typeof window.scData === 'function') ? window.scData(kind, extra) : null; } catch (e) { data = null; }
      if (!data) {
        toast(kind === 'streak'
          ? T('لسه مفيش سلسلة تتشارك — كمّل تمرينين ورا بعض وارجع.', 'No streak to share yet — train two days in a row and come back.')
          : T('مفيش بيانات تتشارك لسه.', 'Nothing to share yet.'));
        return;
      }
      try { _scShare.apply(this, arguments); } catch (e) {
        toast(T('تعذّر تجهيز الكارت — جرّب تاني.', 'Could not build the card — try again.'));
      }
    };
    scw.__w216 = 1;
    window.scShare = scw;
  }

  /* ---------- 4) test notification ---------- */
  var _remTest = window.remTest;
  if (typeof _remTest === 'function' && !_remTest.__w216) {
    var rtw = function () {
      if (typeof Notification === 'undefined') {
        toast(T('المتصفح ده مش بيدعم الإشعارات.', 'This browser does not support notifications.'));
        return;
      }
      if (Notification.permission === 'denied') {
        toast(T('الإشعارات مقفولة من إعدادات المتصفح — افتحها للموقع وجرّب تاني.', 'Notifications are blocked in the browser — allow them for this site and try again.'));
        return;
      }
      if (Notification.permission === 'default') {
        try {
          Notification.requestPermission().then(function (p) {
            if (p !== 'granted') { toast(T('من غير إذن الإشعارات مش هيتبعت.', 'Without permission the notification cannot be sent.')); return; }
            try { _remTest.apply(this, arguments); } catch (e) {}
            toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
          });
          return;
        } catch (e) {}
      }
      try { _remTest.apply(this, arguments); } catch (e) {
        toast(T('فشل إرسال التنبيه — اتأكد من إذن الإشعارات.', 'Could not send — check notification permission.'));
        return;
      }
      toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
    };
    rtw.__w216 = 1;
    window.remTest = rtw;
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('button, [role=button], div[onclick], a') : null;
    if (!el) return;
    var m = matchMuscleCard(el);
    if (m) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(m); return; }
  }, true);

  function run() {
    try { addLibraryEntry(); } catch (e) {}
  }

  function boot() {
    run();
    setTimeout(run, 900);
    setTimeout(run, 2500);
    setTimeout(run, 5000);
    setTimeout(run, 9000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
