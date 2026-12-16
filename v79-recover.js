/* v79-recover.js — "نسيت كلمة السر" without email or SMS.
   The member asks from the sign-in card; the request shows up in /admin; the admin issues a
   6-digit code; the member types the code and a new password. Server side:
   recovery_request / recovery_apply in supabase/migrations/20261207_recovery_and_payment_failures.sql */
(function () {
  if (window.__pumpRecover) return; window.__pumpRecover = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function api(fn, body) {
    return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }

  /* the password itself is changed by the Edge Function (supabase/functions/recovery),
     which calls GoTrue's admin API, so nothing writes auth.users by hand */
  function recover(handle, code, newpass) {
    return fetch(GCFG.url + '/functions/v1/recovery', {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle: handle, code: code, newpass: newpass })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }

  var CSS = ''
    + '#rcLink{display:block;width:100%;margin-top:12px;background:none;border:0;padding:10px;font:inherit;font-size:13.5px;font-weight:700;color:var(--mute);text-decoration:underline;text-underline-offset:4px;cursor:pointer}'
    + '#rcOv{position:fixed;inset:0;z-index:320;background:rgba(3,5,4,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}'
    + '#rcOv.on{display:flex}'
    + '#rcBox{width:100%;max-width:420px;background:var(--card,#0E1411);color:var(--ink,#F4F2E8);border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.5)}'
    + '#rcBox h3{margin:0 0 6px;font-size:19px}#rcBox .rcn{font-size:13px;color:var(--mute);line-height:1.7;margin:0 0 14px}'
    + '#rcBox input{width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px}'
    + '#rcBox input[dir=ltr]{direction:ltr;text-align:left}'
    + '#rcBox .rcb{display:flex;gap:8px;margin-top:14px}#rcBox .rcb button{flex:1;padding:13px;border-radius:12px;border:0;font:inherit;font-weight:800;font-size:15px;cursor:pointer}'
    + '#rcBox .rcgo{background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05}'
    + '#rcBox .rcno{background:transparent;color:var(--mute);border:1px solid var(--line,rgba(255,255,255,.16))!important;font-weight:700}'
    + '#rcMsg{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute);line-height:1.7}#rcMsg.e{color:#e0624a}#rcMsg.ok{color:#7fd6a3}'
    + '#rcStep2{display:none}#rcStep2.on{display:block}';

  var ov, msgEl;
  function msg(t, c) { if (msgEl) { msgEl.textContent = t; msgEl.className = c || ''; } }
  function build() {
    if (ov) return ov;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    ov = document.createElement('div');
    ov.id = 'rcOv';
    ov.innerHTML = '<div id="rcBox" role="dialog" aria-modal="true">'
      + '<h3>' + T('نسيت كلمة السر', 'Forgot your password') + '</h3>'
      + '<p class="rcn">' + T('اكتب رقم موبايلك اللي سجلت بيه. بنجهز كود استرجاع من الدعم، مفيش إيميل ولا SMS.', 'Type the mobile number you signed up with. Support prepares a recovery code for you, no email and no SMS.') + '</p>'
      + '<input id="rcHandle" dir="ltr" type="tel" inputmode="tel" placeholder="' + T('رقم الموبايل أو الإيميل', 'Mobile number or email') + '">'
      + '<div class="rcb"><button class="rcgo" id="rcAsk">' + T('ابعت الطلب', 'Send the request') + '</button>'
      + '<button class="rcno" id="rcClose">' + T('إلغاء', 'Cancel') + '</button></div>'
      + '<div id="rcMsg"></div>'
      + '<div id="rcStep2">'
      + '<p class="rcn" style="margin-top:16px">' + T('عندك الكود؟ اكتبه واختار كلمة سر جديدة.', 'Have the code? Type it and choose a new password.') + '</p>'
      + '<input id="rcCode" dir="ltr" inputmode="numeric" maxlength="6" placeholder="' + T('الكود (6 أرقام)', 'Code (6 digits)') + '">'
      + '<input id="rcPw1" type="password" dir="ltr" placeholder="' + T('كلمة السر الجديدة', 'New password') + '">'
      + '<input id="rcPw2" type="password" dir="ltr" placeholder="' + T('اكتبها تاني', 'Repeat it') + '">'
      + '<div class="rcb"><button class="rcgo" id="rcSave">' + T('غيّر كلمة السر', 'Change the password') + '</button></div>'
      + '</div></div>';
    document.body.appendChild(ov);
    msgEl = ov.querySelector('#rcMsg');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#rcClose').onclick = close;
    ov.querySelector('#rcAsk').onclick = ask;
    ov.querySelector('#rcSave').onclick = save;
    return ov;
  }
  function open() { build(); ov.classList.add('on'); setTimeout(function () { var i = ov.querySelector('#rcHandle'); if (i) i.focus(); }, 60); }
  function close() { if (ov) ov.classList.remove('on'); msg(''); }

  function ask() {
    var h = (ov.querySelector('#rcHandle').value || '').trim();
    if (h.length < 6) { msg(T('اكتب رقم موبايلك كامل.', 'Type your full mobile number.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    api('recovery_request', { p_handle: h }).then(function (x) {
      var j = x.j || {};
      if (j.ok) {
        ov.querySelector('#rcStep2').classList.add('on');
        msg(T('وصل طلبك. الدعم هيبعتلك كود استرجاع على واتساب، وبعدها اكتبه تحت.', 'Your request is in. Support will send you a recovery code on WhatsApp, then type it below.'), 'ok');
      } else if (j.error === 'not_found') {
        msg(T('مفيش حساب بالرقم ده. جرّب الرقم اللي سجلت بيه أو اكتب إيميلك.', 'No account with that number. Try the number you signed up with, or your email.'), 'e');
      } else if (j.error === 'too_many') {
        msg(T('بعته كتير النهاردة. جرّب تاني بكرة أو كلّم الدعم.', 'Too many requests today. Try again tomorrow or contact support.'), 'e');
      } else {
        msg(T('مقدرتش أبعت الطلب. جرّب تاني بعد شوية.', 'Could not send the request. Try again in a bit.'), 'e');
      }
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }

  function save() {
    var h = (ov.querySelector('#rcHandle').value || '').trim();
    var c = (ov.querySelector('#rcCode').value || '').trim();
    var a = ov.querySelector('#rcPw1').value || '', b = ov.querySelector('#rcPw2').value || '';
    if (c.length !== 6) { msg(T('الكود 6 أرقام.', 'The code is 6 digits.'), 'e'); return; }
    if (a.length < 6) { msg(T('كلمة السر الجديدة أقل من 8 حروف.', 'The new password is shorter than 8 characters.'), 'e'); return; }
    if (a !== b) { msg(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    recover(h, c, a).then(function (x) {
      var j = x.j || {};
      if (j.ok) {
        msg(T('تم. سجّل دخولك بكلمة السر الجديدة.', 'Done. Sign in with the new password.'), 'ok');
        setTimeout(close, 2200);
      } else if (j.error === 'bad_code') {
        msg(j.tries_left != null
          ? T('الكود غلط. باقي لك ' + j.tries_left + ' محاولات قبل ما الطلب يتلغي.', 'Wrong code. ' + j.tries_left + ' attempts left before the request is cancelled.')
          : T('الكود غلط أو استخدمته قبل كده.', 'That code is wrong or was already used.'), 'e');
      } else if (j.error === 'too_many_tries') {
        msg(T('الكود اتكتب غلط 5 مرات فالطلب اتلغى. اطلب استرجاع جديد.', 'The code was wrong 5 times, so the request was cancelled. Ask for a new one.'), 'e');
      } else if (j.error === 'expired') {
        msg(T('الكود انتهت صلاحيته (24 ساعة). اطلب واحد جديد.', 'The code expired (24 hours). Ask for a new one.'), 'e');
      } else if (j.error === 'weak') {
        msg(T('كلمة السر قصيرة.', 'The password is too short.'), 'e');
      } else {
        msg(T('مقدرتش أغيّرها. جرّب تاني بعد شوية.', 'Could not change it. Try again in a bit.'), 'e');
      }
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }

  /* the sign-in card is drawn again on every paywall render, so the link is re-added */
  function attach() {
    var acct = document.querySelector('.v73acct');
    if (!acct || acct.querySelector('#rcLink')) return;
    var b = document.createElement('button');
    b.id = 'rcLink'; b.type = 'button';
    b.textContent = T('نسيت كلمة السر؟', 'Forgot your password?');
    var duplicate = acct.querySelector('button[onclick^="rpForgot("]');
    if (duplicate) {
      var holder = duplicate.parentElement;
      if (holder && holder.children.length === 1) holder.remove(); else duplicate.remove();
    }
    b.onclick = function () {
      var handle = acct.querySelector('input.pwph, input.pwe:not([type=hidden])');
      var value = handle && handle.value.trim();
      if (value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && typeof window.rpForgot === 'function') {
        window.rpForgot(b);
      } else open();
    };
    acct.appendChild(b);
  }
  try { new MutationObserver(function () { attach(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(attach, 800); setTimeout(attach, 2500);
})();
