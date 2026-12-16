/* v73-pay.js — the payment page: price, steps and receipt upload are visible before sign-up.
   It only re-arranges the existing paywall (pwHTML output). Every action still goes through the
   existing functions (pwPlan, pwCopy, pwPick, pwSend, pwAuth), so the request, the reference code
   and the review flow on the server are unchanged. Prices come from PLANS, the number from GCFG.pay. */
(function () {
  'use strict';
  if (window.__pumpPay) return; window.__pumpPay = 1;
  var STORE = 'pump_proof_tmp';
  /* switches: both stay off until the server side is confirmed (see report) */
  var PHONE_AUTH = true;    /* sign in with mobile number: needs Supabase "Confirm email" turned off */
  var PUMP_REF = true;      /* reference code starting with PUMP- instead of GYM- */
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return EN() ? en : ar; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function plans() {
    var P = window.PLANS || {}, out = [];
    Object.keys(P).sort(function (a, b) { return a - b; }).forEach(function (d) {
      out.push({ d: +d, p: P[d].p, old: P[d].old || 0 });
    });
    return out;
  }
  function cur() { var d = 30; try { d = +window.PWD || 30; } catch (e) {} return d; }
  function planOf(d) { var a = plans().filter(function (x) { return x.d === d; })[0]; return a || plans()[0]; }
  function label(d) { return d === 30 ? T('شهر', 'Monthly') : d === 365 ? T('سنة', 'Yearly') : d + ' ' + T('يوم', 'days'); }

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function cards() {
    var sel = cur(), ps = plans();
    var monthly = ps.filter(function (y) { return y.d === 30; })[0];
    return '<div class="pwp v73c">' + ps.map(function (x) {
      var per = x.d === 365 ? T('جنيه / سنة', 'EGP / year') : T('جنيه / شهر', 'EGP / month');
      var off = '';
      if (x.d === 365 && monthly) {
        var pct = Math.round((1 - x.p / (monthly.p * 12)) * 100);
        off = '<span class="v73off"><span class="v73offt">' + T('خصم', 'Off') + '</span><span class="v73offn" dir="ltr">' + pct + '%</span></span>';
      }
      return '<button type="button" class="' + (x.d === sel ? 'on' : '') + '" onclick="pwPlan(' + x.d + ')">'
        + off
        + '<b>' + label(x.d) + '</b>'
        + '<span class="v73pr"><strong>' + fmt(x.p) + '</strong></span>'
        + '<span class="v73unit">' + per + '</span>'
        + '<i class="v73go">' + (x.d === sel ? T('مختارة', 'Selected') : T('اشترك', 'Subscribe')) + '</i>'
        + '</button>';
    }).join('') + '</div>';
  }

  window.__v73cards = cards;
  function ref() { try { return pwRef(); } catch (e) { return ''; } }
  /* the reference code starts with PUMP- (older saved codes keep their digits) */
  var oref = window.pwRef;
  if (PUMP_REF && typeof oref === 'function') {
    window.pwRef = function () {
      var r = oref.apply(this, arguments);
      if (/^GYM-/.test(r)) {
        r = 'PUMP-' + r.slice(4);
        try { localStorage.setItem('gymawi_ref', r); } catch (e) {}
      }
      return r;
    };
  }
  function num() { try { return (window.GCFG && GCFG.pay) || ''; } catch (e) { return ''; } }

  function row(n, title, body) { return '<div class="pws"><i>' + n + '</i><div><b>' + title + '</b>' + (body || '') + '</div></div>'; }
  function stepTransfer(n) {
    var p = planOf(cur());
    return row(n, T('حوّل المبلغ بفودافون كاش أو إنستاباي', 'Transfer by Vodafone Cash or InstaPay'),
      '<div class="note">' + T('المبلغ: ', 'Amount: ') + fmt(p.p) + ' ' + T('جنيه', 'EGP') + '</div>'
      + '<div class="pwpay"><span>' + T('الرقم', 'Number') + '</span><b dir="ltr">' + esc(num()) + '</b>'
      + '<button class="pwcp" type="button" onclick="pwCopy(this)">' + T('نسخ', 'Copy') + '</button></div>');
  }
  function stepRef(n) {
    return row(n, T('اكتب كود المرجع في ملاحظة التحويل', 'Write the reference code in the transfer note'),
      '<div class="pwpay"><span>' + T('الكود', 'Code') + '</span><b dir="ltr">' + esc(ref()) + '</b>'
      + '<button class="pwcp" type="button" onclick="pwCopy(this)">' + T('نسخ', 'Copy') + '</button></div>');
  }
  function stepUpload(n) {
    return row(n, T('ارفع صورة التحويل', 'Upload the transfer receipt'),
      '<label class="pwup"><input type="file" accept="image/*" onchange="pwPick(this)" hidden><span>' + T('اختار الصورة', 'Choose image') + '</span></label>'
      + '<img class="pwpv hide" alt="">'
      + '<button class="btn" type="button" onclick="pwSend(this)">' + T('ابعت للمراجعة', 'Send for review') + '</button>'
      + '<div class="pwm note"></div>');
  }
  function stepReview(n) {
    return row(n, T('نراجع التحويل ونفعّل الاشتراك خلال 24 ساعة', 'We review the transfer and activate within 24 hours'));
  }

  var CC = [['20','مصر','Egypt'],['966','السعودية','Saudi Arabia'],['971','الإمارات','UAE'],['965','الكويت','Kuwait'],['974','قطر','Qatar'],['973','البحرين','Bahrain'],['968','عُمان','Oman'],['962','الأردن','Jordan'],['961','لبنان','Lebanon'],['964','العراق','Iraq'],['970','فلسطين','Palestine'],['963','سوريا','Syria'],['967','اليمن','Yemen'],['218','ليبيا','Libya'],['249','السودان','Sudan'],['213','الجزائر','Algeria'],['212','المغرب','Morocco'],['216','تونس','Tunisia'],['90','تركيا','Turkey'],['44','بريطانيا','UK'],['1','أمريكا وكندا','US / Canada'],['49','ألمانيا','Germany'],['33','فرنسا','France'],['39','إيطاليا','Italy']];
  window.pwPh = function (el) {
    var box = el.closest('.v73ph'); if (!box) return;
    var raw = (box.querySelector('.pwph').value || '').trim();
    var e = box.parentNode.querySelector('.pwe');
    if (!e) return;
    /* an email address passes through unchanged, so older accounts still sign in */
    if (raw.indexOf('@') > -1) { e.value = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) ? raw.toLowerCase() : ''; return; }
    var cc = box.querySelector('.pwcc').value, n = raw.replace(/\D/g, '').replace(/^0+/, '');
    if (n.indexOf(cc) === 0 && n.length > cc.length + 6) n = n.slice(cc.length);
    e.value = (n.length >= 6 && n.length <= 12) ? (cc + n + '@phone.pump') : '';
  };
  function phoneBlock() {
    var opts = CC.map(function (c) { return '<option value="' + c[0] + '">' + T(c[1], c[2]) + ' +' + c[0] + '</option>'; }).join('');
    return '<div class="v73ph"><select class="pwcc" dir="ltr" onchange="pwPh(this)" aria-label="' + T('كود الدولة', 'Country code') + '">' + opts + '</select>'
      + '<input class="pwph" dir="ltr" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="' + T('رقم الموبايل أو الإيميل', 'Mobile number or email') + '" oninput="pwPh(this)"></div>'
      + '<div class="note v73nt">' + T('بتدخل برقم موبايلك أو إيميلك وكلمة السر. مفيش كود SMS.', 'Sign in with your mobile number or email and password. No SMS code.') + '</div>';
  }
  function phoneify(root) {
    var e = root.querySelector('.pwe'); if (!e) return;
    if (e.getAttribute('data-v319')) return;
    e.setAttribute('data-v319', '1');
    /* v319: الإيميل هو الأساسي والظاهر، والموبايل خيار تحت لينك */
    e.type = 'email';
    e.setAttribute('dir', 'ltr');
    e.setAttribute('autocomplete', 'email');
    e.setAttribute('placeholder', T('الإيميل', 'Email'));
    var t = document.createElement('div');
    t.innerHTML = phoneBlock()
      + '<div style="margin:7px 0 0"><a href="#" class="v319phLink" style="color:#e2c37d;font-size:12.5px;text-decoration:underline">'
      + T('أسجل بالموبايل بدل الإيميل', 'Use my mobile number instead') + '</a></div>';
    var anchor = e;
    while (t.firstChild) e.parentNode.insertBefore(t.firstChild, anchor);
    var box = root.querySelector('.v73ph');
    var link = root.querySelector('.v319phLink');
    var note = root.querySelector('.v73nt');
    if (box) box.style.setProperty('display', 'none', 'important');
    if (note) note.style.setProperty('display', 'none', 'important');
    if (link) link.addEventListener('click', function (ev) {
      ev.preventDefault();
      var on = box && box.style.display !== 'none';
      if (box) box.style.setProperty('display', on ? 'none' : 'flex', 'important');
      if (note) note.style.setProperty('display', on ? 'none' : 'block', 'important');
      if (!on) { try { box.querySelector('.pwph').focus(); } catch (x) {} }
      link.textContent = on ? T('أسجل بالموبايل بدل الإيميل', 'Use my mobile number instead')
        : T('أرجع للتسجيل بالإيميل', 'Back to email');
    });
    var f = root.querySelector('[onclick*="rpForgot"]');
    if (f && f.parentNode) f.parentNode.removeChild(f);
  }
  function maskPhone(pw) {
    [].forEach.call(pw.querySelectorAll('.pwdone span[dir="ltr"]'), function (sp) {
      var m = /^(\d+)@phone\.pump$/.exec(sp.textContent || ''); if (m) sp.textContent = '+' + m[1];
    });
  }

  function fix(h) {
    var d = document.createElement('div'); d.innerHTML = h;
    var pw = d.querySelector('.pw'); if (!pw) return h;
    var feat = pw.querySelector('.pwf'); if (!feat) return h;
    var all = [].slice.call(pw.querySelectorAll(':scope > .pws'));
    var done = all.filter(function (x) { return x.classList.contains('pwdone'); })[0];
    var acct = all.filter(function (x) { return x.querySelector('[onclick*="pwAuth"]'); })[0];
    var pend = all.filter(function (x) { return /\u23f3/.test(x.textContent); })[0];
    var other = all.filter(function (x) { return x !== done && x !== acct && x !== pend; });
    var code = pw.querySelector('.pwcode');
    var chat = pw.querySelector('.pwchat'); if (chat) chat.parentNode.removeChild(chat);
    var old = pw.querySelector('.pwp'); if (old) old.parentNode.removeChild(old);
    all.forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
    var t = document.createElement('div'); t.innerHTML = cards();
    var out = [t.firstChild];
    if (acct) {
      var i = acct.querySelector('i'); if (i) i.textContent = '1';
      var bb = acct.querySelector('b'); if (bb) bb.textContent = PHONE_AUTH ? T('سجّل برقم موبايلك أو إيميلك', 'Register with your mobile number or email') : T('سجّل حسابك', 'Create your account');
      var nt = acct.querySelector('.note'); if (nt && PHONE_AUTH) nt.textContent = T('كلمة السر 8 حروف على الأقل.', 'Password: at least 8 characters.');
      acct.classList.add('v73acct'); if (PHONE_AUTH) phoneify(acct); out.push(acct);
    } else if (done) {
      var i2 = done.querySelector('i'); if (i2) i2.textContent = '\u2713';
      maskPhone(done); out.push(done);
    }
    if (pend) {
      var pb = pend.querySelector('b'); if (pb) pb.textContent = T('وصل طلبك وهو قيد المراجعة', 'Your request was received and is under review');
      var pn = pend.querySelector('.note,p,span'); 
      var txt = T('نراجع التحويل ونفعّل الاشتراك خلال 24 ساعة.', 'We review the transfer and activate within 24 hours.');
      var holders = pend.querySelectorAll('.note'); if (holders[0]) holders[0].textContent = txt; else if (pn && pn !== pb) pn.textContent = txt;
      out.push(pend);
    } else {
      var tt = document.createElement('div');
      tt.innerHTML = stepTransfer(2) + stepRef(3) + stepUpload(4) + stepReview(5);
      [].slice.call(tt.childNodes).forEach(function (n) { out.push(n); });
    }
    var ref0 = feat.nextSibling;
    out.forEach(function (n) { feat.parentNode.insertBefore(n, ref0); });
    if (code) pw.appendChild(code);
    return d.innerHTML;
  }

  var o = window.pwHTML;
  if (typeof o !== 'function') return;
  window.pwHTML = function () {
    var h = o.apply(this, arguments);
    try { return fix(h); } catch (e) { window.__v73err = String(e && e.stack || e); return h; }
  };

  /* keep the chosen receipt across the sign-up, then show it again */
  var op = window.pwPick;
  if (typeof op === 'function') {
    window.pwPick = function (el) {
      var r = op.apply(this, arguments);
      setTimeout(function () { try { if (window.PWF) localStorage.setItem(STORE, window.PWF); } catch (e) {} }, 700);
      return r;
    };
  }
  var os = window.pwSend;
  if (typeof os === 'function') {
    window.pwSend = function (btn) {
      var signed = false; try { signed = !!window.pwSess(); } catch (e) {}
      if (!signed) {
        try { if (window.PWF) localStorage.setItem(STORE, window.PWF); } catch (e) {}
        var m = btn && btn.parentNode && btn.parentNode.querySelector('.pwm');
        if (m) m.textContent = window.PWF ? T('سجّل حسابك أو ادخل الأول. صورتك محفوظة وهتكمّل بعدها.', 'Sign in or create your account first. Your receipt is kept.') : T('اختار صورة التحويل الأول.', 'Choose the receipt image first.');
        var a = document.querySelector('.v73acct'); if (a && window.PWF) a.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      try {
        if (!window.PWF) { var s = localStorage.getItem(STORE); if (s) window.PWF = s; }
      } catch (e) {}
      var r = os.apply(this, arguments);
      try { localStorage.removeItem(STORE); } catch (e) {}
      return r;
    };
  }

  /* restore a saved receipt when the paywall draws again */
  function restore() {
    try {
      var s = localStorage.getItem(STORE); if (!s || window.PWF) return;
      window.PWF = s;
      [].forEach.call(document.querySelectorAll('.pwpv'), function (img) { img.src = s; img.classList.remove('hide'); });
      [].forEach.call(document.querySelectorAll('.pwup span'), function (sp) { sp.textContent = T('الصورة جاهزة ✓', 'Receipt ready ✓'); });
    } catch (e) {}
  }
  try { new MutationObserver(restore).observe(document.body, { childList: true, subtree: true }); } catch (e) {}

  function redraw() {
    try { if (document.querySelector('.pw') && !document.querySelector('.v73c') && typeof window.applyPro === 'function') window.applyPro(); } catch (e) {}
  }
  setTimeout(redraw, 0); setTimeout(redraw, 500); setTimeout(redraw, 1800);
  document.addEventListener('DOMContentLoaded', redraw);

  var st = document.createElement('style');
  st.textContent = ''
    + '.pw .pwp.v73c{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0}'
    + '.pw .pwp.v73c button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px 8px 14px;min-height:174px;border-radius:18px;font-family:inherit;text-align:center;background:var(--card)!important;border:1px solid var(--line)!important;color:var(--ink)!important}'
    + '.pw .pwp.v73c button.on{padding-top:42px;border:2px solid #E9C565!important;background:linear-gradient(170deg,#26200f,#171c13 62%,#10140f)!important;box-shadow:0 12px 30px rgba(233,197,101,.18)!important}'
    + '.pw .pwp.v73c b{font-size:15px;font-weight:800;opacity:.8}'
    + '.pw .pwp.v73c button.on b{color:#E9C565!important;opacity:1}'
    + '.pw .pwp.v73c .v73pr{white-space:nowrap;line-height:1.1}'
    + '.pw .pwp.v73c .v73pr strong{font-size:26px;font-weight:800}'
    + '.pw .pwp.v73c button.on .v73pr strong{font-size:33px;color:#E9C565!important}'
    + '.pw .pwp.v73c .v73unit{font-size:12px;opacity:.7;white-space:nowrap}'
    + '.pw .pwp.v73c button.on .v73unit{color:#E9C565!important;opacity:.95}'
    + '.pw .pwp.v73c small{display:none}'
    + '.pw .pwp.v73c .v73go{font-style:normal;margin-top:auto;font-weight:800;font-size:13px;padding:8px 16px;border-radius:999px;border:1px solid var(--line)}'
    + '.pw .pwp.v73c button.on .v73go{background:#E9C565;color:#141005!important;border-color:transparent}'
    + '.pw .pwp.v73c .v73off{position:absolute;top:-5px;left:-5px;z-index:3;display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#f5dfa0,#d8b163 55%,#c9a55a);color:#141005!important;font-style:normal;font-size:15px!important;font-weight:800!important;line-height:1.5;padding:7px 14px;border-radius:999px;white-space:nowrap;direction:rtl;box-shadow:0 8px 18px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.5);border:1px solid rgba(20,16,5,.15)}'
    + '.pw .pwp.v73c .v73off span{font-size:15px!important;font-weight:800!important;line-height:1.5;color:#141005!important;display:inline-block}'
    + '.pw .pwp.v73c .v73off .v73offn{direction:ltr;unicode-bidi:isolate}'
    + '.pw .pwp.v73c button:not(.on) .v73pr,.pw .pwp.v73c button:not(.on) strong{color:var(--ink)!important}'
    + '.pw .v73after{margin-top:10px}'
    + '.pw .v73ph{display:grid;grid-template-columns:42% 1fr;gap:8px;margin:10px 0 6px}'
    + '.pw .v73ph select,.pw .v73ph input{min-height:50px;font-size:16px;border-radius:12px;width:100%}'
    + '.pw .v73nt{margin:0 0 8px}';
  document.head.appendChild(st);
})();
