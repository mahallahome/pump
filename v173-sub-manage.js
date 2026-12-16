/* v173-sub-manage.js — إدارة الاشتراك: إلغاء، استرجاع، وطلب استرجاع فلوس (طلب محمد)
   كله على نفس نظام التحويل اليدوي: مفيش بوابة دفع ومفيش خصم تلقائي.
   - إلغاء: بيوضّح إن الوصول لـPRO بيفضل لحد آخر الفترة المدفوعة، والبيانات مش بتتمسح،
     والطلب بيتبعت لمحمد على واتساب.
   - استرجاع: الاشتراك مربوط بإيميل الحساب؛ لو غيّر موبايل أو سجّل خروج، يدخل بنفس الحساب
     ويبعت طلب تفعيل تاني من غير ما يدفع.
   - استرجاع فلوس: فورم صغير (تاريخ التحويل، المبلغ، رقم المرجع) وبيتبعت لمحمد على واتساب
     مع إيميل الحساب، وهو اللي بيراجع التحويل.
   مفيش أي بيانات بتتمسح، ومفيش أي حاجة بتتغير في حالة الحساب من غير مراجعة محمد. */
(function () {
  'use strict';
  if (window.__pumpSubManage) return; window.__pumpSubManage = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var WA = '201005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';

  function email() {
    try {
      var keys = ['pump_email', 'gymawi_email', 'pump_acct'];
      for (var i = 0; i < keys.length; i++) {
        var v = localStorage.getItem(keys[i]);
        if (v && String(v).indexOf('@') > 0) return String(v);
      }
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.email) return g.email;
      var el = document.getElementById('acctMail');
      var t = el ? (el.textContent || '').trim() : '';
      if (t && t.indexOf('@') > 0) return t;
    } catch (e) {}
    return '';
  }
  function proOn() {
    try { return window.PRO === true || document.body.classList.contains('pro-on'); } catch (e) { return false; }
  }
  function wa(href) { try { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(href), '_blank'); } catch (e) {} }
  function today() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function planDays() {
    try {
      var k = ['pump_days', 'pump_plan_days'];
      for (var i = 0; i < k.length; i++) { var v = +localStorage.getItem(k[i]); if (v > 0) return v; }
      if (window.PRQ && +window.PRQ.days > 0) return +window.PRQ.days;
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.p && +g.p.days > 0) return +g.p.days;
    } catch (e) {}
    return null;
  }
  function name() {
    try {
      var k = ['pump_name', 'gymawi_name'];
      for (var i = 0; i < k.length; i++) { var v = localStorage.getItem(k[i]); if (v && String(v).trim()) return String(v).trim(); }
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.p && (g.p.name || g.p.nm)) return String(g.p.name || g.p.nm).trim();
      if (g && g.name) return String(g.name).trim();
    } catch (e) {}
    return '';
  }

  /* server-side record so every request is in the admin log next to the WhatsApp message.
     log_payment_failure is the admin-visible log the app already writes payment problems to. */
  function store(reason, rec) {
    var cfg = window.GCFG || {};
    var url = cfg.url || 'https://gipkthnbydelqnfwpjao.supabase.co';
    var key = cfg.anon || '';
    if (!key) return Promise.resolve(false);
    var detail = [
      rec.name ? 'الاسم: ' + rec.name : '',
      'الإيميل: ' + (rec.email || '—'),
      rec.sub_date ? 'تاريخ الاشتراك: ' + rec.sub_date : '',
      rec.amount ? 'المبلغ: ' + rec.amount + ' جنيه' : '',
      rec.ref ? 'مرجع: ' + rec.ref : '',
      'السبب: ' + (rec.why || '—'),
      'الخطة: ' + (rec.days ? rec.days + ' يوم' : 'مش معروفة'),
      'الطلب: ' + rec.at
    ].filter(Boolean).join(' | ').slice(0, 400);
    return fetch(url + '/rest/v1/rpc/log_payment_failure', {
      method: 'POST', keepalive: true,
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_email: rec.email || '', p_days: rec.days || null, p_amount: rec.amount ? +rec.amount : null, p_reason: reason, p_detail: detail })
    }).then(function (r) { return !!r && r.ok; }).catch(function () { return false; });
  }

  var CSS = ''
    + '#pxSub{margin:12px 0 0!important;padding:14px!important}'
    + '#pxSub .sH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pxSub .sN{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.7}'
    + '#pxSub .sBox{border:1px solid rgba(255,255,255,.1);border-radius:13px;padding:12px;margin:0 0 10px}'
    + '#pxSub .sBox b{display:block;font-size:13px;color:#e8e3d5;margin:0 0 5px}'
    + '#pxSub .sBox p{font-size:11.5px;color:#a9a29a;line-height:1.75;margin:0 0 9px}'
    + '#pxSub button{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.18);'
    + 'background:rgba(255,255,255,.06);color:#e8e3d5;font:inherit;font-weight:900;font-size:13px}'
    + '#pxSub button.warn{color:#f0d7a8;border-color:rgba(226,178,78,.45);background:rgba(226,178,78,.10)}'
    + '#pxSub input{width:100%;margin:6px 0 0;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.14);color:#f0ead9;font:inherit;font-size:13px}'
    + '#pxSub .sMsg{font-size:11.5px;color:#cfc8ba;margin:8px 0 0;line-height:1.7}';

  function css() {
    if (document.getElementById('pxSubCss')) return;
    var s = document.createElement('style'); s.id = 'pxSubCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxSub'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    var em = email();
    d.innerHTML = '<div class="sH">' + T('اشتراكي', 'My subscription') + '</div>'
      + '<p class="sN">' + T('الدفع عندنا تحويل يدوي — مفيش خصم تلقائي ولا بوابة دفع. أي طلب هنا بيتسجل في سجل الإدارة وبيوصل لمحمد على واتساب كمان، وهو بيراجعه.',
        'Payment here is a manual transfer — no automatic charge and no payment gateway. Any request here is saved in the admin record and also goes to Mohamed on WhatsApp, and he reviews it.') + '</p>'

      + '<div class="sBox"><b>' + T('١) إلغاء الاشتراك', '1) Cancel the subscription') + '</b>'
      + '<p>' + T('لو ألغيت: الوصول لـPRO بيفضل شغال لحد آخر يوم مدفوع، وبعدها الحساب بيرجع للمجاني. بياناتك (تمرينك وأكلك وسجلك) مش بتتمسح، وتقدر ترجع تشترك في أي وقت.',
        'If you cancel: PRO keeps working until the last paid day, then the account returns to the free plan. Your data (training, food, log) is not deleted, and you can subscribe again any time.') + '</p>'
      + '<button type="button" class="warn" id="sCancel">' + T('اطلب إلغاء الاشتراك', 'Request cancellation') + '</button></div>'

      + '<div class="sBox"><b>' + T('٢) استرجاع الاشتراك', '2) Restore the subscription') + '</b>'
      + '<p>' + T('لو غيّرت موبايل، أو مسحت التطبيق، أو سجّلت خروج: اشتراكك مربوط بإيميل حسابك. ادخل بنفس الإيميل واضغط الزرار، وبنفعّله تاني من غير ما تدفع.',
        'If you changed phone, cleared the app or signed out: your subscription is tied to your account email. Sign in with the same email, tap the button, and we turn it back on without a new payment.') + '</p>'
      + '<button type="button" id="sRestore">' + T('استرجع اشتراكي', 'Restore my subscription') + '</button></div>'

      + '<div class="sBox"><b>' + T('٣) طلب استرجاع فلوس', '3) Refund request') + '</b>'
      + '<p>' + T('اكتب تاريخ التحويل والمبلغ ورقم المرجع، والطلب بيروح لمحمد على واتساب مع إيميل حسابك — هو اللي بيراجع التحويل ويرد عليك.',
        'Enter the transfer date, amount and reference; the request goes to Mohamed on WhatsApp with your account email — he reviews the transfer and replies to you.') + '</p>'
      + '<input id="sName" type="text" value="' + (name() || '') + '" placeholder="' + T('اسمك', 'Your name') + '">'
      + '<input id="sDate" type="text" placeholder="' + T('تاريخ التحويل / بداية الاشتراك (مثال 2026-12-01)', 'Transfer / subscription date (e.g. 2026-12-01)') + '">'
      + '<input id="sAmt" type="number" inputmode="decimal" placeholder="' + T('المبلغ بالجنيه', 'Amount in EGP') + '">'
      + '<input id="sRef" type="text" placeholder="' + T('رقم المرجع / آخر ٤ أرقام', 'Reference / last 4 digits') + '">'
      + '<input id="sWhy" type="text" placeholder="' + T('سبب طلب الاسترجاع', 'Reason for the refund') + '">'
      + '<button type="button" id="sRefund" style="margin-top:8px">' + T('ابعت طلب الاسترجاع', 'Send the refund request') + '</button></div>'
      + '<div class="sMsg" id="sMsg"></div>';

    var msg = function (t) { var m = d.querySelector('#sMsg'); if (m) m.textContent = t; };
    var who = function () { var e2 = email(); return e2 ? e2 : T('(مش مسجل دخول)', '(not signed in)'); };

    d.querySelector('#sCancel').addEventListener('click', function () {
      var txt = 'طلب إلغاء اشتراك بمب.\nالحساب: ' + who() + '\nالتاريخ: ' + today()
        + '\nالاشتراك الحالي: ' + (proOn() ? 'PRO' : T('مش مفعّل', 'not active'))
        + '\nمحتاج تأكيد آخر يوم للاشتراك، والبيانات تفضل زي ما هي.';
      wa(txt);
      try { localStorage.setItem('pump_cancel_request', today()); } catch (e) {}
      store('cancel_request', { name: name(), email: email(), why: 'إلغاء الاشتراك', days: planDays(), at: today() });
      msg(T('اتفتح واتساب برسالة الإلغاء جاهزة — ابعت الرسالة وطلبك بيوصل.', 'WhatsApp opened with the cancellation message ready — send it and your request arrives.'));
    });

    d.querySelector('#sRestore').addEventListener('click', function () {
      var txt = 'طلب استرجاع اشتراك بمب.\nالحساب: ' + who() + '\nالتاريخ: ' + today()
        + '\nمغيرتش موبايلي/مسحت التطبيق/سجلت خروج وعايز فعّل اشتراكي تاني من غير دفع جديد.';
      wa(txt);
      store('restore_request', { name: name(), email: email(), why: 'استرجاع اشتراك على جهاز جديد', days: planDays(), at: today() });
      msg(T('اتفتح واتساب برسالة الاسترجاع — ابعت الرسالة وبنراجع الحساب.', 'WhatsApp opened with the restore message — send it and we check the account.'));
    });

    d.querySelector('#sRefund').addEventListener('click', function () {
      var nm = (d.querySelector('#sName').value || '').trim() || name();
      var dt = (d.querySelector('#sDate').value || '').trim();
      var am = (d.querySelector('#sAmt').value || '').trim();
      var rf = (d.querySelector('#sRef').value || '').trim();
      var wy = (d.querySelector('#sWhy').value || '').trim();
      if (!dt || !am) { msg(T('اكتب تاريخ التحويل والمبلغ الأول.', 'Enter the transfer date and amount first.')); return; }
      if (!wy) { msg(T('اكتب سبب طلب الاسترجاع.', 'Write the reason for the refund.')); return; }
      var rec = { name: nm, email: email(), sub_date: dt, amount: am, ref: rf, why: wy, days: planDays(), at: today() };
      var txt = 'طلب استرجاع فلوس — بمب.\nالاسم: ' + (nm || T('—', '—')) + '\nالحساب: ' + who()
        + '\nتاريخ الاشتراك/التحويل: ' + dt + '\nالمبلغ: ' + am + ' جنيه'
        + (rf ? '\nرقم المرجع: ' + rf : '') + '\nالسبب: ' + wy
        + '\nالخطة: ' + (rec.days ? rec.days + ' يوم' : T('مش معروفة', 'unknown'))
        + '\nتاريخ الطلب: ' + rec.at;
      wa(txt);
      try { localStorage.setItem('pump_refund_request', JSON.stringify(rec)); } catch (e) {}
      msg(T('بنسجل الطلب...', 'Saving the request...'));
      store('refund_request', rec).then(function (ok) {
        msg(ok ? T('الطلب اتسجل في سجل الإدارة، واتفتح واتساب بالتفاصيل — ابعت الرسالة كمان.',
                     'The request is saved in the admin record and WhatsApp opened with the details — send the message too.')
               : T('اتفتح واتساب بالطلب كامل — ابعت الرسالة، ومحمد بيراجعه ويرد عليك.',
                     'WhatsApp opened with the full request — send it, and Mohamed reviews and replies.'));
      });
    });
    return d;
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    if (document.getElementById('pxSub')) return;
    var box = card();
    var sup = document.getElementById('pmpSup');
    v4.insertBefore(box, v4.firstElementChild || null);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 700);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
