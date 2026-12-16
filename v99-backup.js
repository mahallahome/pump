/* v99-backup.js — save / restore your training data as a file.
   The workout log, weight, measurements, plan and settings live on the phone only.
   A lost or reset phone used to mean a lost history. This adds, on the privacy page next to
   "wipe device data": download a backup file, and restore from one. Nothing is sent anywhere.
   Restore writes only a fixed list of keys and checks the file before touching anything. */
(function () {
  'use strict';
  if (window.__pumpBackup) return; window.__pumpBackup = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];
  var PLAIN = {};            /* keys whose value is not JSON */
  var AT = 'pump_bk_at', MAX = 12 * 1024 * 1024;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  function collect() {
    var data = {}, n = 0;
    KEYS.forEach(function (k) { var v = get(k); if (typeof v === 'string') { data[k] = v; n++; } });
    return { app: 'pump', v: 1, at: new Date().toISOString(), data: data, n: n };
  }
  function days(dataStr) {
    try { var o = JSON.parse(dataStr || '{}'); return Object.keys(o).length; } catch (e) { return 0; }
  }

  function say(text, ok) {
    var m = $('bkMsg'); if (!m) return;
    m.textContent = text; m.style.color = ok ? '' : '#e0624a';
  }

  function save() {
    var b = collect();
    if (!b.n) { say(T('مفيش بيانات على الجهاز لسه.', 'There is nothing on this device yet.'), false); return; }
    var name = 'pump-backup-' + stamp(new Date()) + '.json';
    var text = JSON.stringify({ app: b.app, v: b.v, at: b.at, data: b.data });
    var done = function () {
      try { localStorage.setItem(AT, String(Date.now())); } catch (e) {}
      say(T('اتحفظت النسخة: ', 'Backup saved: ') + name, true); paint();
    };
    try {
      var file = new File([text], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        navigator.share({ files: [file], title: 'Pump backup' }).then(done).catch(function (e) {
          if (e && e.name === 'AbortError') return;
          download(text, name, done);
        });
        return;
      }
    } catch (e) {}
    download(text, name, done);
  }
  function download(text, name, done) {
    try {
      var u = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      var a = document.createElement('a'); a.href = u; a.download = name;
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(u); if (a.parentNode) a.parentNode.removeChild(a); }, 4000);
      done();
    } catch (e) { say(T('المتصفح منع التنزيل. جرّب من Chrome أو Safari.', 'The browser blocked the download. Try Chrome or Safari.'), false); }
  }

  function check(obj) {
    if (!obj || obj.app !== 'pump' || obj.v !== 1 || !obj.data || typeof obj.data !== 'object') return null;
    var out = {}, size = 0, cnt = 0;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i], v = obj.data[k];
      if (v == null) continue;
      if (typeof v !== 'string') return null;
      size += v.length; if (size > MAX) return null;
      if (!PLAIN[k]) { try { JSON.parse(v); } catch (e) { return null; } }
      out[k] = v; cnt++;
    }
    return cnt ? { data: out, n: cnt } : null;
  }

  function pick() { var f = $('bkFile'); if (f) { f.value = ''; f.click(); } }
  function onFile(ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f) return;
    if (f.size > MAX) { say(T('الملف كبير زيادة، مش نسخة من Pump.', 'That file is too large to be a Pump backup.'), false); return; }
    var r = new FileReader();
    r.onload = function () {
      var obj = null;
      try { obj = JSON.parse(String(r.result)); } catch (e) {}
      var ck = check(obj);
      if (!ck) { say(T('الملف ده مش نسخة Pump سليمة. ما اتغيّر أي حاجة.', 'This is not a valid Pump backup. Nothing was changed.'), false); return; }
      var d = days(ck.data.gymawi_log);
      var when = ''; try { when = stamp(new Date(obj.at)); } catch (e) {}
      var q = T('هتستبدل بيانات الجهاز ببيانات النسخة', 'This replaces the data on this device with the backup') +
        (when ? ' (' + when + ')' : '') + '.\n' +
        T('أيام تمرين في النسخة: ', 'Workout days in the backup: ') + d + '\n\n' +
        T('كمّل؟', 'Continue?');
      if (!window.confirm(q)) { say(T('اتلغت. ما اتغيّر أي حاجة.', 'Cancelled. Nothing was changed.'), true); return; }
      try {
        Object.keys(ck.data).forEach(function (k) { localStorage.setItem(k, ck.data[k]); });
      } catch (e) { say(T('مفيش مساحة كفاية على الجهاز.', 'Not enough storage on this device.'), false); return; }
      say(T('اتسترجعت النسخة. بيتعاد التحميل…', 'Backup restored. Reloading…'), true);
      setTimeout(function () { location.reload(); }, 900);
    };
    r.onerror = function () { say(T('مقدرتش أقرأ الملف.', 'Could not read that file.'), false); };
    r.readAsText(f);
  }

  function paint() {
    var c = $('bkCard'); if (!c) return;
    var last = parseInt(get(AT) || '0', 10);
    $('bkH').textContent = T('نسخة احتياطية لتمارينك', 'Back up your training');
    $('bkP').textContent = T('سجل التمرين والوزن والخطة محفوظين على موبايلك بس. نزّل نسخة في ملف، ولو غيّرت الموبايل أو اتمسح التطبيق ترجّعها بضغطة.',
      'Your workout log, weight and plan are stored on this phone only. Save a copy as a file, and restore it if you change phones or the app is cleared.');
    $('bkSave').textContent = T('نزّل نسخة', 'Save backup');
    $('bkLoad').textContent = T('استرجع من نسخة', 'Restore backup');
    $('bkLast').textContent = last ? (T('آخر نسخة: ', 'Last backup: ') + stamp(new Date(last))) : T('لسه ما عملتش نسخة.', 'No backup yet.');
  }

  function build() {
    var v4 = $('v4'); if (!v4 || $('bkCard')) return;
    var d = document.createElement('div'); d.id = 'bkCard'; d.className = 'card';
    d.innerHTML = '<h2 id="bkH"></h2><p class="note" id="bkP"></p>' +
      '<div class="note" id="bkLast" style="margin-bottom:8px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" id="bkSave" style="flex:1 1 140px"></button>' +
      '<button type="button" class="btn out" id="bkLoad" style="flex:1 1 140px"></button></div>' +
      '<input type="file" id="bkFile" accept="application/json,.json" style="display:none">' +
      '<div class="note" id="bkMsg" style="margin-top:8px"></div>';
    var ac = $('acctCard');
    if (ac && ac.parentNode === v4 && ac.nextSibling) v4.insertBefore(d, ac.nextSibling);
    else v4.insertBefore(d, v4.firstChild);
    $('bkSave').addEventListener('click', save);
    $('bkLoad').addEventListener('click', pick);
    $('bkFile').addEventListener('change', onFile);
    paint();
  }

  function boot() {
    build();
    var ot = window.tab;
    if (typeof ot === 'function' && !ot.__bk) {
      window.tab = function () { var r = ot.apply(this, arguments); try { build(); paint(); } catch (e) {} return r; };
      window.tab.__bk = 1;
    }
    document.addEventListener('click', function (e) {
      var id = e.target && e.target.id;
      if (id === 'in_lg' || id === 'lgb') setTimeout(paint, 80);
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(function () { build(); paint(); }, 1500);
})();
