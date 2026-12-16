/* v119-progress-cloud.js — صور التقدم والقياسات على السحابة (إضافة بس، ومقفولة على المسجّلين)
   المشكلة: صور التقدم والقياسات في localStorage بس، فأي مسح كاش أو تغيير موبايل يضيّعها.
   الحل: نفس البيانات بتترفع لـSupabase Storage (bucket خاص اسمه progress) + جدول progress_photos،
   وكل صف/ملف مقفول على صاحب الحساب بـRLS. المستخدم يقدر يمسح كل حاجة بزرار واحد (RPC delete_my_progress).
   لو مفيش حساب أو الجدول مش موجود، الكارت مش بيظهر خالص — يعني مفيش أي تغيير في السلوك القديم.
   يحتاج: supabase/migrations/20261211_progress_cloud.sql */
(function () {
  'use strict';
  if (window.__pumpCloudPhotos119) return; window.__pumpCloudPhotos119 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }
  function sess() { try { return (typeof pwSess === 'function') ? pwSess() : null; } catch (e) { return null; } }
  /* pwTok() بترجع Promise في بعض الملفات، فبنجيب التوكن من الجلسة نفسها (متزامن) */
  function tok() { var s = sess(); return (s && s.t) ? s.t : null; }
  function uid(t) {
    try {
      var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var o = JSON.parse(atob(p));
      return o && o.sub;
    } catch (e) { return null; }
  }
  function prog() { try { return JSON.parse(localStorage.getItem('gymawi_prog') || 'null') || {}; } catch (e) { return {}; } }
  function saveProg(d) { try { localStorage.setItem('gymawi_prog', JSON.stringify(d)); } catch (e) {} }
  function say(msg, ok) {
    var m = document.getElementById('pcMsg');
    if (!m) return;
    m.textContent = msg;
    m.style.color = ok ? '' : '#e0624a';
  }
  function hdr(t) {
    return { apikey: (cfg() || {}).anon || '', Authorization: 'Bearer ' + t };
  }

  /* ---------- الصور ---------- */
  function localPhotos() {
    var d = prog();
    var a = Array.isArray(d.photos) ? d.photos : [];
    return a.filter(function (p) { return p && (p.src || p.url); });
  }

  function dataUrlToBlob(du) {
    return fetch(du).then(function (r) { return r.blob(); });
  }

  function upload() {
    var t = tok(), c = cfg(), u = t ? uid(t) : null;
    if (!t || !u || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    var list = localPhotos();
    if (!list.length) { say(T('مفيش صور على الجهاز تترفع.', 'No photos on this device to upload.'), false); return; }
    say(T('بنرفع ' + list.length + ' صورة…', 'Uploading ' + list.length + ' photo(s)…'), true);
    var done = 0, failed = 0;
    var chain = Promise.resolve();
    list.forEach(function (p, i) {
      chain = chain.then(function () {
        var src = p.src || p.url;
        if (!/^data:/.test(src)) { done++; return; }   /* سايبها زي ما هي لو مش dataURL */
        return dataUrlToBlob(src).then(function (blob) {
          var ext = (blob.type || 'image/jpeg').split('/')[1] || 'jpg';
          var name = u + '/' + (p.d || new Date().toISOString().slice(0, 10)) + '-' + (i + 1) + '.' + ext;
          return fetch(c.url + '/storage/v1/object/progress/' + name, {
            method: 'POST',
            headers: Object.assign(hdr(t), { 'Content-Type': blob.type || 'image/jpeg', 'x-upsert': 'true' }),
            body: blob
          }).then(function (r) {
            if (!r.ok) { failed++; return null; }
            return fetch(c.url + '/rest/v1/progress_photos', {
              method: 'POST',
              headers: Object.assign(hdr(t), { 'Content-Type': 'application/json', Prefer: 'return=minimal' }),
              body: JSON.stringify({ taken_at: p.d || new Date().toISOString().slice(0, 10), path: name, note: p.note || null, bytes: blob.size })
            }).then(function (r2) { if (r2.ok) done++; else failed++; });
          });
        });
      }).catch(function () { failed++; });
    });
    chain.then(function () {
      say(T('اترفعت ' + done + ' صورة' + (failed ? '، فشل ' + failed : '') + '.',
             'Uploaded ' + done + (failed ? ', ' + failed + ' failed' : '') + '.'), failed === 0);
    });
  }

  function listCloud() {
    var t = tok(), c = cfg();
    if (!t || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    say(T('بنجيب اللي على السحابة…', 'Checking the cloud…'), true);
    fetch(c.url + '/rest/v1/progress_photos?select=id,taken_at,path,note,bytes&order=taken_at.desc', { headers: hdr(t) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http' + r.status)); })
      .then(function (rows) {
        if (!Array.isArray(rows)) throw new Error('shape');
        var n = rows.length;
        var dates = rows.slice(0, 3).map(function (x) { return x.taken_at; }).join(' · ');
        say(T('على السحابة ' + n + ' صورة' + (n ? ' (آخر: ' + dates + ')' : ''), 'Cloud: ' + n + ' photo(s)' + (n ? ' (latest: ' + dates + ')' : '')), true);
      })
      .catch(function (e) {
        say(T('مش قادر أقرا من السحابة دلوقتي (' + e.message + ').', 'Cannot read the cloud right now (' + e.message + ').'), false);
      });
  }

  function wipe() {
    var t = tok(), c = cfg();
    if (!t || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    if (!confirm(T('هتمسح كل صور التقدم والقياسات من السحابة نهائيًا. متأكد؟', 'This deletes every progress photo and measurement from the cloud. Sure?'))) return;
    say(T('بنمسح…', 'Deleting…'), true);
    fetch(c.url + '/rest/v1/rpc/delete_my_progress', {
      method: 'POST',
      headers: Object.assign(hdr(t), { 'Content-Type': 'application/json' }),
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http' + r.status)); })
      .then(function (j) {
        var n = (j && (j.photos || 0)) || 0;
        say(T('اتمسحت ' + n + ' صورة وكل القياسات من السحابة.', 'Deleted ' + n + ' photo(s) and all measurements from the cloud.'), true);
      })
      .catch(function (e) { say(T('المسح ماحصلش (' + e.message + ').', 'Delete did not go through (' + e.message + ').'), false); });
  }

  /* ---------- القياسات ---------- */
  function pushMeasures() {
    var t = tok(), c = cfg(), u = t ? uid(t) : null;
    if (!t || !u || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    var d = prog();
    var rows = [];
    /* وزن الجسم من سجل الوزن: [['YYYY-MM-DD', 82.6], ...] أو [{d,w}] */
    var w = [];
    try { w = JSON.parse(localStorage.getItem('gymawi_w') || '[]'); } catch (e) { w = []; }
    for (var i = 0; i < w.length && i < 400; i++) {
      var it = w[i];
      if (Array.isArray(it) && it[0]) rows.push({ day: String(it[0]).slice(0, 10), weight: +it[1] || null });
      else if (it && it.d) rows.push({ day: String(it.d).slice(0, 10), weight: +(it.w || 0) || null });
    }
    /* القياسات لو موجودة في gymawi_prog.measures */
    var m = d.measures || d.meas || null;
    if (m && typeof m === 'object') {
      Object.keys(m).forEach(function (k) {
        var v = m[k];
        if (!v || !v.d) return;
        var row = rows.filter(function (r) { return r.day === String(v.d).slice(0, 10); })[0];
        if (!row) { row = { day: String(v.d).slice(0, 10) }; rows.push(row); }
        ['chest', 'waist', 'hips', 'arm', 'thigh', 'weight'].forEach(function (f) {
          if (v[f] != null && !row[f]) row[f] = +v[f] || null;
        });
      });
    }
    if (!rows.length) { say(T('مفيش قياسات على الجهاز تترفع.', 'No measurements on this device to upload.'), false); return; }
    say(T('بنرفع ' + rows.length + ' قياس…', 'Uploading ' + rows.length + ' measurement row(s)…'), true);
    fetch(c.url + '/rest/v1/progress_measures?on_conflict=user_id,day', {
      method: 'POST',
      headers: Object.assign(hdr(t), { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(rows)
    }).then(function (r) {
      if (!r.ok) throw new Error('http' + r.status);
      say(T('اترفعت ' + rows.length + ' قياس.', 'Uploaded ' + rows.length + ' row(s).'), true);
    }).catch(function (e) {
      say(T('الرفع ماحصلش (' + e.message + ').', 'Upload did not go through (' + e.message + ').'), false);
    });
  }

  var CSS = ''
    + '#pcCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:var(--card)!important;border:1px solid rgba(233,197,101,.18)!important}'
    + '#pcCard .pc-h{margin:0 0 4px!important;padding:0!important;border:0!important;font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#pcCard .pc-p{margin:0 0 12px!important;font-size:11.5px!important;line-height:1.75!important;color:#94a09a!important}'
    + '#pcCard .pc-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '#pcCard .pc-row .btn{min-height:44px!important;border-radius:14px!important;font-size:12.5px!important;font-weight:800!important}'
    + '#pcCard .pc-row .btn.full{grid-column:1/-1}'
    + '#pcCard #pcMsg{margin:10px 0 0!important;font-size:11.5px!important;line-height:1.7!important;color:#94a09a!important}'
    + '#pcCard #pcMsg:empty{display:none!important}';

  function css() {
    if (document.getElementById('pc119css')) return;
    var s = document.createElement('style');
    s.id = 'pc119css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    if (document.getElementById('pcCard')) return;
    var t = tok();
    if (!t) return;                       /* زائر: مفيش كارت، ومفيش أي تغيير */
    var acct = document.getElementById('acctCard');
    if (!acct || !acct.parentNode) return;
    css();
    var c = document.createElement('div');
    c.id = 'pcCard'; c.className = 'card';
    c.innerHTML =
      '<h2 class="pc-h">' + T('صور التقدم على السحابة', 'Progress photos in the cloud') + '</h2>'
      + '<p class="pc-p">' + T('صورك وقياساتك بتتخزن على حسابك، فمش بتضيع لو مسحت الكاش أو غيّرت الموبايل. تقدر تمسحها في أي وقت.',
                              'Your photos and measurements are saved to your account, so clearing the cache or changing phones no longer loses them. You can delete them any time.') + '</p>'
      + '<div class="pc-row">'
      + '<button class="btn out" id="pcUp" type="button">' + T('ارفع صوري', 'Upload photos') + '</button>'
      + '<button class="btn out" id="pcList" type="button">' + T('اللي على السحابة', 'In the cloud') + '</button>'
      + '<button class="btn out full" id="pcMeas" type="button">' + T('ارفع القياسات', 'Upload measurements') + '</button>'
      + '<button class="btn out full" id="pcWipe" type="button">' + T('امسح كل حاجة من السحابة', 'Delete everything from the cloud') + '</button>'
      + '</div><div id="pcMsg"></div>';
    acct.parentNode.insertBefore(c, acct.nextSibling);
    var b1 = document.getElementById('pcUp'); if (b1) b1.onclick = upload;
    var b2 = document.getElementById('pcList'); if (b2) b2.onclick = listCloud;
    var b3 = document.getElementById('pcMeas'); if (b3) b3.onclick = pushMeasures;
    var b4 = document.getElementById('pcWipe'); if (b4) b4.onclick = wipe;
  }

  window.PumpPhotos = { upload: upload, list: listCloud, remove: wipe, measures: pushMeasures };
  function boot() { try { build(); } catch (e) {} setTimeout(build, 1500); setTimeout(build, 3500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
