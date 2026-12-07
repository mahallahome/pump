/* v89-recovery-ux.js — two things on top of v79-recover.js:
   1) after a recovery request lands, a WhatsApp button with the request already written
      (support gets the handle and the time in the first message, so nobody waits blind)
   2) a signed-in member can change the password from inside the account, no code at all
   Server side: the WhatsApp button is only a link; the password change uses GoTrue's own
   PUT /auth/v1/user with the member's token, so the password is hashed by GoTrue. */
(function () {
  if (window.__pumpRecUx) return; window.__pumpRecUx = 1;
  var SUPPORT = '201005891879';           /* the support line already printed in the app */
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function sess() { try { return typeof pwSess === 'function' && !!pwSess(); } catch (e) { return false; } }
  function tok() { return (typeof pwTok === 'function') ? pwTok() : Promise.resolve(null); }

  /* ---------------------------------------------------------------- 1) whatsapp -- */
  function waHref() {
    var h = (document.getElementById('rcHandle') || {}).value || '';
    var when = new Date().toLocaleString('en-GB', { hour12: false });
    var txt = T('طلب استرجاع كلمة سر — الحساب: ', 'Password recovery request — account: ') + h
      + T(' — وقت الطلب: ', ' — sent at: ') + when;
    return 'https://wa.me/' + SUPPORT + '?text=' + encodeURIComponent(txt);
  }
  function hookDialog() {
    var box = document.getElementById('rcBox');
    if (!box) return;
    var msg = box.querySelector('#rcMsg');
    if (!msg) return;
    var b = box.querySelector('#rcWa');
    if (!b) {
      b = document.createElement('a');
      b.id = 'rcWa'; b.target = '_blank'; b.rel = 'noopener';
      b.style.cssText = 'display:none;margin-top:10px;text-align:center;text-decoration:none;padding:13px;'
        + 'border-radius:12px;font-weight:800;font-size:15px;background:#25D366;color:#06210f';
      b.textContent = T('كلّم الدعم على واتساب', 'Message support on WhatsApp');
      msg.parentNode.insertBefore(b, msg.nextSibling);
    }
    if (msg.classList.contains('ok') && b.style.display === 'none') {
      b.href = waHref();
      b.style.display = 'block';
    }
    if (!msg.classList.contains('ok') && b.style.display === 'block') b.style.display = 'none';
  }
  setInterval(function () { try { hookDialog(); } catch (e) {} }, 900);

  /* -------------------------------------------------------- 2) change in account -- */
  function api(path, opt) {
    return fetch(GCFG.url + path, opt).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }
  function changePw(box, msg, a, b) {
    if (a.length < 6) { msg(T('كلمة السر الجديدة أقل من 6 حروف.', 'The new password is shorter than 6 characters.'), 'e'); return; }
    if (a !== b) { msg(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    tok().then(function (t) {
      if (!t) { msg(T('سجّل دخولك تاني الأول.', 'Sign in again first.'), 'e'); return; }
      return api('/auth/v1/user', {
        method: 'PUT',
        headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: a })
      }).then(function (x) {
        if (x.ok) msg(T('تم. كلمة السر اتغيرت.', 'Done. Your password is changed.'), 'ok');
        else if ((x.j || {}).msg && /weak|short/i.test(x.j.msg)) msg(T('كلمة السر قصيرة.', 'The password is too short.'), 'e');
        else msg(T('مقدرتش أغيّرها. جرّب تاني بعد شوية.', 'Could not change it. Try again in a bit.'), 'e');
      });
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }
  function build(box) {
    if (box.querySelector('#pcBox')) return;
    var wrap = document.createElement('div');
    wrap.id = 'pcBox';
    wrap.style.cssText = 'margin-top:16px;border-top:1px solid var(--line,rgba(255,255,255,.1));padding-top:12px';
    var open = document.createElement('button');
    open.type = 'button';
    open.textContent = T('تغيير كلمة السر', 'Change the password');
    open.style.cssText = 'width:100%;background:none;border:1px solid var(--line,rgba(255,255,255,.16));color:var(--mute);'
      + 'padding:12px;border-radius:12px;font:inherit;font-weight:700;font-size:14px;cursor:pointer';
    var form = document.createElement('div');
    form.style.display = 'none';
    form.innerHTML = '<p class="m" style="margin:10px 0 4px;font-size:12.5px;color:var(--mute)">'
      + T('من غير كود — انت مسجل دخول خلاص.', 'No code needed — you are signed in already.') + '</p>'
      + '<input id="pc1" type="password" dir="ltr" autocomplete="new-password" placeholder="' + T('كلمة السر الجديدة', 'New password') + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px">'
      + '<input id="pc2" type="password" dir="ltr" autocomplete="new-password" placeholder="' + T('اكتبها تاني', 'Repeat it') + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px">'
      + '<button type="button" id="pcGo" style="width:100%;margin-top:10px;padding:13px;border-radius:12px;border:0;font:inherit;font-weight:800;font-size:15px;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05;cursor:pointer">'
      + T('غيّر كلمة السر', 'Change the password') + '</button>'
      + '<div id="pcMsg" style="min-height:18px;margin-top:8px;font-size:13px;color:var(--mute);line-height:1.7"></div>';
    wrap.appendChild(open); wrap.appendChild(form);
    box.appendChild(wrap);
    open.onclick = function () {
      var on = form.style.display === 'none';
      form.style.display = on ? 'block' : 'none';
      open.style.display = on ? 'none' : 'block';
    };
    form.querySelector('#pcGo').onclick = function () {
      changePw(box, function (t, c) { var m = form.querySelector('#pcMsg'); m.textContent = t; m.style.color = (c === 'ok') ? '#7fd6a3' : (c === 'e' ? '#e0624a' : ''); },
        form.querySelector('#pc1').value || '', form.querySelector('#pc2').value || '');
    };
  }
  setInterval(function () {
    try {
      if (!sess()) return;
      var inp = [].slice.call(document.querySelectorAll('input')).filter(function (i) {
        return i.offsetParent && /اكتب الكود|Enter the code/.test(i.placeholder || '');
      })[0];
      if (!inp) return;
      var box = inp;
      for (var k = 0; k < 7 && box.parentElement; k++) { box = box.parentElement; if ((box.innerText || '').length > 150) break; }
      if (box && (box.innerText || '').length > 150) build(box);
    } catch (e) {}
  }, 1400);
})();
