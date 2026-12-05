/* v41-reminders.js — تنبيهات التمرين والوزن (local scheduled notifications)
   No push server on GitHub Pages: reminders fire via the Notification API
   while the app is open or when it is next opened at/after the scheduled time.
   Prefs in gymawi_remind; fired markers in gymawi_remind_fired. Section v18. */
(function () {
  'use strict';
  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var KEY = 'gymawi_remind', FIRED = 'gymawi_remind_fired';

  function prefs() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function savePrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function fired() {
    try { return JSON.parse(localStorage.getItem(FIRED) || '{}') || {}; } catch (e) { return {}; }
  }
  function markFired(id, stamp) {
    var f = fired(); f[id] = stamp;
    try { localStorage.setItem(FIRED, JSON.stringify(f)); } catch (e) {}
  }

  var DAYS_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعه', 'السبت'];

  function perm() { return ('Notification' in window) ? Notification.permission : 'unsupported'; }

  function askPerm(cb) {
    if (!('Notification' in window)) { cb('unsupported'); return; }
    if (Notification.permission === 'granted') { cb('granted'); return; }
    Notification.requestPermission().then(function (r) { cb(r); });
  }

  function notify(title, body) {
    if (perm() === 'granted') {
      try {
        if (navigator.serviceWorker && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then(function (reg) {
            reg.showNotification(title, { body: body, icon: 'icon-192.png', dir: 'rtl', lang: 'ar' });
          });
          return;
        }
      } catch (e) {}
      try { new Notification(title, { body: body, dir: 'rtl', lang: 'ar' }); return; } catch (e) {}
    }
    /* fallback: in-app toast */
    try { (typeof toast === 'function') ? toast(title + ' — ' + body) : alert(title + '\n' + body); } catch (e) {}
  }

  /* due check: hh:mm today, once a day for workout; weekly (weekday) for weigh-in */
  function trainedToday() {
    try {
      var d = wlLoad(), k = new Date().toISOString().slice(0, 10);
      return !!(d[k] && d[k].length);
    } catch (e) { return false; }
  }
  function weighedThisWeek() {
    try {
      var p = JSON.parse(localStorage.getItem('gymawi_prog') || '{}');
      var w = p.weight || []; if (!w.length) return false;
      var last = new Date(w[w.length - 1].d + 'T12:00:00').getTime();
      return (Date.now() - last) < 7 * 864e5;
    } catch (e) { return false; }
  }

  function check() {
    if (window.__pumpPushOn) return; /* closed-app push covers these */
    var p = prefs(), now = new Date(), hh = now.getHours(), mm = now.getMinutes();
    var today = now.toISOString().slice(0, 10), f = fired();
    function due(t) { var a = (t || '').split(':'); return a.length === 2 && (hh > +a[0] || (hh === +a[0] && mm >= +a[1])); }
    if (p.workout && p.workoutTime && due(p.workoutTime) && f.workout !== today && !trainedToday()) {
      markFired('workout', today);
      notify(L('وقت التمرين يا بطل 💪', 'Workout time, champ 💪'),
        L('لسه ما تمرنتش النهارده. يلا نكسر الدنيا!', 'No workout logged today yet. Let’s go!'));
    }
    if (p.weigh && typeof p.weighDay === 'number' && now.getDay() === p.weighDay &&
        due(p.weighTime || '08:00') && f.weigh !== today && !weighedThisWeek()) {
      markFired('weigh', today);
      notify(L('يوم الوزن ⚖️', 'Weigh-in day ⚖️'),
        L('سجّل وزنك النهارده عشان نتابع تقدمك صح.', 'Log your weight today to keep your progress on track.'));
    }
  }

  window.remSave = function () {
    var p = {
      workout: document.getElementById('remW').checked,
      workoutTime: document.getElementById('remWT').value || '18:00',
      weigh: document.getElementById('remB').checked,
      weighDay: +document.getElementById('remBD').value,
      weighTime: document.getElementById('remBT').value || '08:00'
    };
    function done() {
      savePrefs(p); remDraw();
      var t = document.getElementById('remMsg');
      if (t) t.textContent = L('اتحفظت التنبيهات ✅', 'Reminders saved ✅');
    }
    if ((p.workout || p.weigh) && perm() !== 'granted') askPerm(function () { done(); });
    else done();
  };

  window.remTest = function () {
    askPerm(function (r) {
      if (r === 'granted') notify(L('تنبيه تجريبي 🔔', 'Test notification 🔔'),
        L('كده التنبيهات شغالة. هتوصلك في مواعيدها.', 'Notifications are working. They will arrive on schedule.'));
      else remDraw();
    });
  };

  window.remDraw = function () {
    var box = document.getElementById('rembox');
    if (!box) return;
    var p = prefs(), pm = perm();
    var days = '';
    DAYS_AR.forEach(function (d, i) {
      days += '<option value="' + i + '"' + ((p.weighDay || 5) === i ? ' selected' : '') + '>' + d + '</option>';
    });
    var h = '<div class="card"><h2>' + L('التنبيهات', 'Reminders') + ' 🔔</h2>';
    if (pm === 'unsupported') h += '<p class="mute">' + L('المتصفح ده مش بيدعم التنبيهات.', 'This browser does not support notifications.') + '</p>';
    else if (pm === 'denied') h += '<p class="mute">' + L('التنبيهات متقفولة من إعدادات المتصفح — فعّلها من هناك الأول.', 'Notifications are blocked in browser settings — enable them there first.') + '</p>';
    h += '<label class="row" style="display:flex;align-items:center;gap:10px;margin:10px 0;cursor:pointer">' +
      '<input type="checkbox" id="remW"' + (p.workout ? ' checked' : '') + ' style="width:20px;height:20px">' +
      '<span style="flex:1">' + L('فكرني بالتمرين لو ما تمرنتش', 'Remind me to work out if I haven’t') + '</span>' +
      '<input type="time" id="remWT" value="' + (p.workoutTime || '18:00') + '" style="width:110px"></label>' +
      '<label class="row" style="display:flex;align-items:center;gap:10px;margin:10px 0;cursor:pointer">' +
      '<input type="checkbox" id="remB"' + (p.weigh ? ' checked' : '') + ' style="width:20px;height:20px">' +
      '<span style="flex:1">' + L('فكرني أسجل وزني كل', 'Remind me to log my weight every') + '</span>' +
      '<select id="remBD" style="width:110px">' + days + '</select>' +
      '<input type="time" id="remBT" value="' + (p.weighTime || '08:00') + '" style="width:100px"></label>' +
      '<button class="btn" onclick="remSave()">' + L('احفظ التنبيهات', 'Save reminders') + '</button>' +
      '<button class="btn out" style="margin-top:8px" onclick="remTest()">' + L('جرّب تنبيه دلوقتي', 'Send a test notification') + '</button>' +
      '<p id="remMsg" class="mute" style="margin-top:8px"></p>' +
      '<p class="mute" style="font-size:12px;margin-top:10px">' +
      L('التنبيهات بتشتغل لما التطبيق مفتوح أو أول ما تفتحه بعد المعاد. ثبّت التطبيق على الشاشة الرئيسية عشان توصلك أحسن.',
        'Reminders fire while the app is open, or the next time you open it after their time. Install the app to your home screen for the best experience.') +
      '</p></div>';
    box.innerHTML = h;
  };

  if (typeof tab === 'function') {
    var _tab = tab;
    tab = function (n) {
      _tab(n);
      var v = document.getElementById('v18');
      if (v) v.className = n === 18 ? '' : 'hide';
      var bm = document.getElementById('bm');
      if (n === 18 && bm) bm.className = 'on';
      if (n === 18) remDraw();
    };
  }
  /* periodic + on-load check */
  setInterval(check, 60000);
  if (document.readyState === 'complete') setTimeout(check, 3000);
  else window.addEventListener('load', function () { setTimeout(check, 3000); });
})();
