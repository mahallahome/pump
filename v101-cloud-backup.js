/* v101-cloud-backup.js - one saved copy of the member's training data on their account.
   v99 saves a file; nobody remembers to export. This keeps one row per account in pump_backups
   (see supabase/migrations/20261209_user_cloud_backup.sql) and restores it on any device.
   It writes only the same whitelisted keys v99 writes, checks the payload before touching anything,
   and does nothing at all when the member is not signed in or the table is not there yet. */
(function () {
  'use strict';
  if (window.__pumpCloudBk) return; window.__pumpCloudBk = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var KEYS = ['gymawi', 'gymawi_log', 'gymawi_prog', 'gymawi_gym', 'gymawi_ramadan', 'gymawi_shop', 'gymawi_chl',
    'gymawi_custom', 'gymawi_badges', 'gymawi_smart', 'gymawi_remind', 'gymawi_lw_rest', 'gymawi_rest', 'gymawi_w',
    'gymawi_h', 'gymawi_d', 'gymawi_water', 'cust', 'gymawi_checkin'];
  var MAX = 512 * 1024;
  var AT = 'pump_cloud_bk_at';

  function $(id) { return document.getElementById(id); }
  function say(t, ok) { var m = $('cbMsg'); if (!m) return; m.textContent = t; m.style.color = ok ? '' : '#e0624a'; }
  function cfg() { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; }
  function tok() { try { return (typeof pwTok === 'function') ? pwTok() : null; } catch (e) { return null; } }
  function uid(t) {
    try {
      var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var o = JSON.parse(atob(p));
      return o && o.sub;
    } catch (e) { return null; }
  }
  function collect() {
    var data = {}, n = 0;
    KEYS.forEach(function (k) { var v = null; try { v = localStorage.getItem(k); } catch (e) {} if (typeof v === 'string') { data[k] = v; n++; } });
    return { data: data, n: n };
  }
  function when(ts) {
    if (!ts) return T('لسه مفيش نسخة على السيرفر', 'No copy on the server yet');
    var d = new Date(ts), now = new Date(), mins = Math.round((now - d) / 60000);
    var rel = mins < 1 ? T('دلوقتي', 'just now') : mins < 60 ? T('من ' + mins + ' دقيقة', mins + ' min ago')
      : mins < 1440 ? T('من ' + Math.round(mins / 60) + ' ساعة', Math.round(mins / 60) + ' h ago')
        : T('من ' + Math.round(mins / 1440) + ' يوم', Math.round(mins / 1440) + ' d ago');
    return T('آخر نسخة: ', 'Last copy: ') + rel;
  }
  function paint(at) {
    var l = $('cbAt'); if (!l) return;
    if (at === undefined) { try { at = localStorage.getItem(AT); } catch (e) { at = null; } }
    l.textContent = when(at ? Number(at) : null);
    var r = $('cbRestore'); if (r) r.style.display = at ? '' : 'none';
  }
  function guard() {
    var c = cfg();
    if (!c) { say(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.'), false); return Promise.resolve(null); }
    return Promise.resolve(tok()).then(function (t) {
      if (!t) { say(T('سجّل دخولك الأول عشان النسخة تتحفظ على حسابك.', 'Sign in first so the copy can be saved to your account.'), false); return null; }
      var u = uid(t);
      if (!u) { say(T('جلسة الدخول مش مظبوطة، جرّب تسجل خروج ودخول.', 'Your session looks off. Sign out and in again.'), false); return null; }
      return { c: c, t: t, u: u };
    }, function () {
      say(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.'), false); return null;
    });
  }
  function save() {
    var b = collect();
    if (!b.n) { say(T('مفيش بيانات على الجهاز لسه.', 'There is nothing on this device yet.'), false); return; }
    var text = JSON.stringify(b.data);
    if (text.length > MAX) { say(T('البيانات أكبر من الحد المسموح.', 'The data is over the size limit.'), false); return; }
    say(T('بيتحفظ…', 'Saving…'), true);
    guard().then(function (g) {
      if (!g) return;
      fetch(g.c.url + '/rest/v1/rpc/plan_save', {
        method: 'POST',
        headers: { 'apikey': g.c.anon || '', 'Authorization': 'Bearer ' + g.t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_data: b.data })
      }).then(function (r) {
        if (r.status === 404) { say(T('النسخ على السيرفر مش مفعّل لسه.', 'Server backup is not switched on yet.'), false); return; }
        if (!r.ok) { say(T('مش قادر أحفظ. جرّب تاني.', 'Could not save. Try again.'), false); return; }
        try { localStorage.setItem(AT, String(Date.now())); } catch (e) {}
        paint(); say(T('اتحفظت على حسابك ✓', 'Saved to your account ✓'), true);
      }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), false); });
    });
  }
  function restore() {
    var r = $('cbRestore');
    if (r && r.getAttribute('data-arm') !== '1') {
      r.setAttribute('data-arm', '1'); r.textContent = T('متأكد؟ ده هيستبدل بيانات الجهاز', "Sure? This replaces this device's data");
      setTimeout(function () { if (r) { r.removeAttribute('data-arm'); r.textContent = T('استرجع من السيرفر', 'Restore from the server'); } }, 6000);
      return;
    }
    if (r) { r.removeAttribute('data-arm'); r.textContent = T('استرجع من السيرفر', 'Restore from the server'); }
    say(T('بيجيب النسخة…', 'Fetching…'), true);
    guard().then(function (g) {
      if (!g) return;
      fetch(g.c.url + '/rest/v1/rpc/plan_get', {
        method: 'POST',
        headers: { 'apikey': g.c.anon || '', 'Authorization': 'Bearer ' + g.t, 'Content-Type': 'application/json' },
        body: '{}'
      }).then(function (r2) { return r2.ok ? r2.json() : null; }).then(function (res) {
        if (!res || !res.ok || !res.data) { say(T('مفيش نسخة على حسابك.', 'No copy on your account.'), false); return; }
        var data = res.data, n = 0;
        if (typeof data !== 'object' || !data) { say(T('النسخة مش سليمة.', 'That copy is not valid.'), false); return; }
        var safe = {};
        KEYS.forEach(function (k) { if (typeof data[k] === 'string' && data[k].length < 4 * 1024 * 1024) { safe[k] = data[k]; n++; } });
        if (!n) { say(T('النسخة فاضية.', 'That copy is empty.'), false); return; }
        try { KEYS.forEach(function (k) { if (safe[k] !== undefined) localStorage.setItem(k, safe[k]); }); }
        catch (e) { say(T('مش قادر أكتب على الجهاز.', 'Could not write to this device.'), false); return; }
        say(T('رجعت ✓ بيعيد التحميل…', 'Restored ✓ reloading…'), true);
        setTimeout(function () { location.reload(); }, 700);
      }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), false); });
    });
  }
  function build() {
    var v4 = $('v4'); if (!v4 || $('cbCard')) return;
    var d = document.createElement('details');
    d.className = 'card acc'; d.id = 'cbCard';
    d.innerHTML = '<summary>' + T('نسخة احتياطية على حسابك', 'Backup on your account') + '</summary>' +
      '<p class="note" id="cbAt"></p>' +
      '<p>' + T('بتتحفظ نسخة من سجل التمارين والوزن والقياسات والخطة على حسابك، فلو ضاع الموبايل أو اتغير تقدر ترجعها على أي جهاز. مفيش حاجة بتتبعت لحد تاني.',
        'A copy of your workout log, weight, measurements and plan is saved on your account, so a lost or replaced phone does not mean a lost history. Nothing is sent to anyone else.') + '</p>' +
      '<button class="btn" id="cbSave" style="box-sizing:border-box">' + T('احفظ على حسابي', 'Save to my account') + '</button> ' +
      '<button class="btn out" id="cbRestore" style="display:none;box-sizing:border-box">' + T('استرجع من السيرفر', 'Restore from the server') + '</button>' +
      '<div class="note" id="cbMsg"></div>';
    var anchor = v4.querySelector('details.acc');
    if (anchor && anchor.parentNode === v4) v4.insertBefore(d, anchor); else v4.insertBefore(d, v4.firstChild);
    $('cbSave').addEventListener('click', save);
    $('cbRestore').addEventListener('click', restore);
    paint();
  }
  /* v279: the wizard saves the plan on the phone; a guest who then signs up had nothing on
     the account, so the weekly report on a fresh account looked empty. When the member is
     signed in, has a local plan (p + T) and the account has no copy yet, push it once. */
  var AUTOK = 'pump_cb_auto';
  function autoPush() {
    var g = null;
    try { g = JSON.parse(localStorage.getItem('gymawi') || 'null'); } catch (e) { g = null; }
    if (!g || !g.p || !g.T || !(+g.T.cal > 0)) return;
    try { if (localStorage.getItem(AUTOK) === '1') return; } catch (e) {}
    var s = (typeof pwSess === 'function') ? pwSess() : null;
    if (!s || !s.t) return;
    var c = cfg(); if (!c) return;
    var u = uid(s.t); if (!u) return;
    var b = collect();
    if (!b.n) return;
    if (JSON.stringify(b.data).length > MAX) return;
    try { localStorage.setItem(AUTOK, '1'); } catch (e) {}
    fetch(c.url + '/rest/v1/rpc/plan_get', {
      method: 'POST',
      headers: { apikey: c.anon || '', Authorization: 'Bearer ' + s.t, 'Content-Type': 'application/json' },
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (res) {
      if (res && res.ok && res.data) return;   /* the account already has a copy: never overwrite it */
      return fetch(c.url + '/rest/v1/rpc/plan_save', {
        method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_data: b.data })
      }).then(function (r2) {
        if (!r2.ok) { try { localStorage.removeItem(AUTOK); } catch (e) {} return; }
        try { localStorage.setItem(AT, String(Date.now())); } catch (e) {}
        paint();
      });
    }).catch(function () { try { localStorage.removeItem(AUTOK); } catch (e) {} });
  }

  function boot() {
    build();
    setTimeout(autoPush, 1500);
    var t = null;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(build, 300); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
