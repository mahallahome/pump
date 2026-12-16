/* v146-account-delete.js — حذف الحساب والبيانات من داخل التطبيق (بند 6 في قايمة محمد)
   بيضيف كارت في الإعدادات (#v4) فيه: شرح واضح لللي هيتشال، تأكيد بكلمة، وبعدين:
   1) لو فيه حساب مسجّل: بينادي delete_my_account على السحابة لو موجود، وأي حتة بينادي
      delete_my_progress (اللي موجود فعلًا) فبيتمسح اللي على السحابة.
   2) بيمسح كل بيانات التطبيق من على الجهاز.
   3) بيخرج من الحساب ويرجّع التطبيق لأول شاشة.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpDel) return; window.__pumpDel = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '#rdDel{margin-top:12px!important}'
    + '#rdDel .rdDelBody{padding:2px 2px 0}'
    + '#rdDel .rdDelWarn{font-size:12.5px;line-height:1.75;color:#c9b9a0;margin:6px 0 10px}'
    + '#rdDel ul{margin:8px 0 10px;padding-inline-start:18px;font-size:12.5px;line-height:1.85;color:#b9b3a6}'
    + '#rdDel li{margin:2px 0}'
    + '#rdDel .rdDelIn{width:100%;margin:8px 0 10px;padding:12px 12px;border-radius:12px;'
    + 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);color:#f2efe7;font:inherit;font-size:14px;text-align:center}'
    + '#rdDel .rdDelGo{width:100%;padding:14px;border-radius:14px;border:1px solid rgba(214,88,74,.5);'
    + 'background:rgba(214,88,74,.14);color:#ff9d8f;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdDel .rdDelGo[disabled]{opacity:.42;cursor:not-allowed}'
    + '#rdDel .rdDelGo:active:not([disabled]){transform:translateY(1px)}'
    + '#rdDel .rdDelOut{font-size:12.5px;line-height:1.8;margin:10px 0 2px;color:#e2b24e;min-height:1px}';

  function css() {
    if (document.getElementById('rdDelCss')) return;
    var s = document.createElement('style');
    s.id = 'rdDelCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var WORD = { ar: 'حذف', en: 'delete' };
  function word() { return EN() ? WORD.en : WORD.ar; }

  function card() {
    var d = document.createElement('details');
    d.id = 'rdDel';
    d.className = 'card acc';
    d.innerHTML = '<summary>' + T('حذف حسابي وبياناتي', 'Delete my account and data') + '</summary>'
      + '<div class="rdDelBody">'
      + '<p class="rdDelWarn">' + T('الحذف نهائي ومفيش رجوع منه. اللي هيتشال:', 'This is permanent and cannot be undone. It removes:') + '</p>'
      + '<ul>'
      + '<li>' + T('كل بياناتك على الجهاز: التمرين، الأكل، الوزن، الخطط، الصور.', 'Everything on this device: workouts, food, weight, plans, photos.') + '</li>'
      + '<li>' + T('اللي على السحابة من صور وقياسات تقدّم، لو كنت مسجّل حساب.', 'Your cloud progress photos and measurements, if you are signed in.') + '</li>'
      + '<li>' + T('تسجيل الدخول نفسه، وهترجع لأول شاشة في التطبيق.', 'The sign-in itself; the app goes back to its first screen.') + '</li>'
      + '</ul>'
      + '<p class="rdDelWarn">' + T('لو عندك اشتراك مدفوع شغّال، الحذف مش بيلغيه — الاشتراك محتاج كلام معانا الأول.', 'If you have an active paid subscription, deleting does not cancel it. That needs a message to us first.') + '</p>'
      + '<p class="rdDelWarn">' + T('اكتب كلمة «' + word() + '» عشان تأكد إنك قاصد.', 'Type "' + word() + '" to confirm.') + '</p>'
      + '<input class="rdDelIn" id="rdDelIn" type="text" autocomplete="off" placeholder="' + word() + '">'
      + '<button class="rdDelGo" id="rdDelGo" type="button" disabled>' + T('احذف كل حاجة نهائيًا', 'Delete everything permanently') + '</button>'
      + '<p class="rdDelOut" id="rdDelOut"></p>'
      + '</div>';
    return d;
  }

  function keys() {
    var out = [], me = '';
    try { me = (window.__pump352 && window.__pump352.uid) || ''; } catch (e) {}
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        /* v352: البيانات بقت تحت اسم صاحبها — حساب تاني على نفس الجهاز مايتمسحش */
        var at = k.indexOf('@u:');
        if (at > -1 && (!me || k.slice(at) !== '@u:' + me)) continue;
        if (/^gymawi/.test(k) || /^pump_/.test(k) || k === 'cust' || /^pump-/.test(k)) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  function cloudWipe(tok, cfg) {
    if (!tok || !cfg) return Promise.resolve('no-session');
    var hdr = { apikey: cfg.anon, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' };
    var call = function (fn) {
      return fetch(cfg.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: hdr, body: '{}' })
        .then(function (r) { return r.ok ? r.json().catch(function () { return {}; }) : Promise.reject(new Error('http' + r.status)); });
    };
    /* v262: الحذف بقى على السيرفر: دالة account-delete بتاخد توكن صاحب الحساب
       وبتمسح المستخدم نفسه من Authentication. لو فشلت منقولش إن الحساب اتمسح. */
    return fetch(cfg.url + '/functions/v1/account-delete', { method: 'POST', headers: hdr, body: '{}' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.ok && j && j.ok) return 'account';
          return Promise.reject(new Error((j && j.error) || ('http' + r.status)));
        });
      })
      .catch(function () {
        return call('delete_my_progress').then(function () { return 'progress'; });
      });
  }

  function run() {
    var out = document.getElementById('rdDelOut');
    var go = document.getElementById('rdDelGo');
    if (!out || !go) return;
    go.disabled = true;
    out.textContent = T('بنمسح…', 'Deleting…');
    /* v352: مفيش إعادة تحميل من طبقة التخزين أثناء الحذف، والسجل بيتمسح من IDB */
    try { if (window.__pump352 && window.__pump352.hold) window.__pump352.hold(); } catch (e) {}
    var tok = null, cfg = null;
    try { var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); tok = s && s.t; } catch (e) {}
    try { cfg = window.GCFG || null; } catch (e) {}
    cloudWipe(tok, cfg)
      .catch(function () { return 'failed'; })
      .then(function (res) {
        var n = keys().length;
        try { keys().forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
        try { if (window.__pump352 && window.__pump352.wipe) window.__pump352.wipe(); } catch (e) {}
        try { sessionStorage.clear(); } catch (e) {}
        try { if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) {}
        var msg = res === 'failed'
          ? T('اتمسح اللي على الجهاز (' + n + ' حاجة). السحابة ماردّتش دلوقتي — جرّب تاني وانت على نت.', 'Device data cleared (' + n + ' items). The cloud did not answer — try again online.')
          : T('تم. اتمسح كل حاجة على الجهاز' + (res === 'no-session' ? '.' : ' وعلى السحابة.') + ' هنرجّعك لأول شاشة.', 'Done. Everything on the device' + (res === 'no-session' ? '.' : ' and in the cloud') + ' is gone. Taking you back to the first screen.');
        out.textContent = msg;
        setTimeout(function () { location.reload(); }, 1600);
      });
  }

  function wire(d) {
    var inp = d.querySelector('#rdDelIn');
    var go = d.querySelector('#rdDelGo');
    if (!inp || !go) return;
    inp.addEventListener('input', function () {
      var ok = inp.value.trim().toLowerCase() === word().toLowerCase();
      go.disabled = !ok;
    });
    go.addEventListener('click', run);
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    if (document.getElementById('rdDel')) return;
    var d = card();
    v4.appendChild(d);
    wire(d);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
