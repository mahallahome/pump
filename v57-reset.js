/* Pump: forgot password link + new password screen */
(function () {
  var H = location.hash || '', REC = window.__rpRec || null;
  if (!REC && H.indexOf('type=recovery') > -1 && H.indexOf('access_token=') > -1) {
    var o = {}; H.slice(1).split('&').forEach(function (p) { var k = p.split('='); o[k[0]] = decodeURIComponent(k[1] || ''); });
    if (o.access_token) REC = window.__rpRec = o.access_token;
  }
  /* RPLINKERR: a reset link that expired or was already used arrives with an error
     in the address instead of a token. Catch that here, before anything rewrites it. */
  var LINKERR = null;
  try {
    if (!REC) {
      var q = {};
      ((location.search || '').replace(/^\?/, '') + '&' + (location.hash || '').replace(/^#/, '')).split('&').forEach(function (p) {
        if (!p) return; var i = p.indexOf('='); if (i < 0) return;
        q[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' '));
      });
      if (q.error || q.error_code) LINKERR = q.error_code || q.error || 'invalid';
      else if (q.type === 'recovery') LINKERR = 'no_token';
    }
  } catch (e) {}
  function css() {
    if (document.getElementById('rpcss')) return;
    var s = document.createElement('style'); s.id = 'rpcss';
    s.textContent = '.rpov{position:fixed;inset:0;z-index:99999;background:rgba(5,8,18,.72);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(6px)}' +
      '.rpbox{width:100%;max-width:380px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:24px 20px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:center}' +
      '.rpbox h2{margin:0 0 6px;font-size:21px}.rpbox p{margin:0 0 14px;color:var(--mute);font-size:13.5px;line-height:1.7}' +
      '.rpbox input{width:100%;box-sizing:border-box;margin-top:10px;padding:13px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;direction:ltr;text-align:left}' +
      '.rpbox .rpm{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute)}.rpbox .rpm.e{color:#e0624a}.rpbox .rpm.ok{color:var(--acc)}';
    document.head.appendChild(s);
  }
  function T(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function screen() {
    css();
    var d = document.createElement('div'); d.className = 'rpov'; d.id = 'rpov';
    d.innerHTML = '<div class="rpbox" role="dialog" aria-modal="true"><h2>' + T('اختار كلمة سر جديدة', 'Choose a new password') + '</h2><p>' +
      T('اكتب كلمة السر الجديدة لحسابك. بعدها تقدر تدخل بيها على أي موبايل.', 'Enter a new password for your account. You can then sign in with it on any phone.') + '</p>' +
      '<input id="rpa" type="password" autocomplete="new-password" placeholder="' + T('كلمة السر الجديدة (6 حروف على الأقل)', 'New password (6 characters or more)') + '">' +
      '<input id="rpb" type="password" autocomplete="new-password" placeholder="' + T('اكتبها تاني', 'Repeat it') + '">' +
      '<div class="rpm" id="rpm"></div><button class="btn" id="rpgo">' + T('حفظ كلمة السر', 'Save password') + '</button></div>';
    document.body.appendChild(d);
    var m = function (t, c) { var e = document.getElementById('rpm'); e.className = 'rpm ' + (c || ''); e.textContent = t; };
    document.getElementById('rpgo').onclick = function () {
      var a = document.getElementById('rpa').value, b = document.getElementById('rpb').value, btn = this;
      if (a.length < 6) { m(T('كلمة السر 6 حروف على الأقل.', 'Password must be at least 6 characters.'), 'e'); return; }
      if (a !== b) { m(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
      btn.disabled = true; m(T('ثانية…', 'One moment…'));
      fetch(GCFG.url + '/auth/v1/user', { method: 'PUT', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json', Authorization: 'Bearer ' + REC }, body: JSON.stringify({ password: a }) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok) {
            m(T('تم تغيير كلمة السر ✅', 'Password changed ✅'), 'ok');
            try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            setTimeout(function () { var e = document.getElementById('rpov'); if (e) e.remove(); try { if (typeof pwPaint === 'function') pwPaint(); } catch (e2) {} }, 1400);
          } else {
            btn.disabled = false;
            var c = x.j && (x.j.error_code || x.j.code);
            m(c === 'same_password' ? T('اختار كلمة سر مختلفة عن القديمة.', 'Choose a different password from the old one.') : c === 'weak_password' ? T('كلمة السر ضعيفة، جرّب واحدة أطول.', 'That password is too weak, try a longer one.') : T('اللينك انتهت صلاحيته. اطلب لينك جديد من «نسيت كلمة السر».', 'This link has expired. Request a new one from "Forgot password".'), 'e');
          }
        }).catch(function () { btn.disabled = false; m(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); });
    };
  }
  window.rpForgot = function (b) {
    var box = b.closest('.pw'), em = box.querySelector('.pwe').value.trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) { pwMsg(b, T('اكتب إيميلك الأول.', 'Enter your email first.')); return; }
    pwMsg(b, T('ثانية…', 'One moment…'), 1);
    fetch(GCFG.url + '/auth/v1/recover', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em }) })
      .then(function (r) { if (r.ok) pwMsg(b, T('لو الإيميل مسجل، هيوصلك لينك لتغيير كلمة السر. شوف الـ Inbox والـ Spam.', 'If that email has an account, a reset link is on its way. Check your inbox and spam.'), 1); else pwMsg(b, T('استنى شوية وحاول تاني.', 'Please wait a bit and try again.')); })
      .catch(function () { pwMsg(b, T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.')); });
  };
  function wrap() {
    if (typeof pwHTML !== 'function' || pwHTML.__rp) return;
    var o = pwHTML;
    window.pwHTML = function () {
      var h = o.apply(this, arguments), k = 'onclick="pwAuth(this,1)">';
      var i = h.indexOf(k);
      if (i > -1) { var j = h.indexOf('</div>', i); if (j > -1) h = h.slice(0, j + 6) + '<div style="text-align:center;margin-top:6px"><button type="button" class="lnk" onclick="rpForgot(this)">' + T('نسيت كلمة السر؟', 'Forgot password?') + '</button></div>' + h.slice(j + 6); }
      return h;
    };
    window.pwHTML.__rp = 1;
  }
  if (window.__rpDone) return;
  if (typeof pwHTML === 'function') {
    window.__rpDone = 1; wrap();
    try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
    window.addEventListener('load', function () { if (REC) screen(); });
    if (document.readyState === 'complete' && REC) screen();
  }
  /* RPLINKERR: explain a dead link instead of landing on the home screen */
  function deadLink() {
    if (document.getElementById('rpov')) return;
    css();
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    var d = document.createElement('div'); d.className = 'rpov'; d.id = 'rpov';
    d.innerHTML = '<div class="rpbox" role="dialog" aria-modal="true"><h2>' + T('اللينك مش صالح', 'This link is not valid') + '</h2><p>' +
      T('اللينك ده انتهت صلاحيته أو اتفتح قبل كده. كل لينك بيشتغل ساعة واحدة بس، وأول ما تطلب لينك جديد اللي قبله بيوقف.', 'This link has expired or was already used. Each link works for one hour only, and asking for a new one cancels the old one.') + '</p>' +
      '<input id="rpl" type="email" inputmode="email" autocomplete="email" placeholder="' + T('إيميلك', 'Your email') + '">' +
      '<div class="rpm" id="rplm"></div><button class="btn" id="rplgo">' + T('ابعت لي لينك جديد', 'Send me a new link') + '</button>' +
      '<div style="margin-top:10px"><button type="button" class="lnk" id="rplx">' + T('تمام', 'OK') + '</button></div></div>';
    document.body.appendChild(d);
    var m = function (t, c) { var e = document.getElementById('rplm'); e.className = 'rpm ' + (c || ''); e.textContent = t; };
    document.getElementById('rplx').onclick = function () { d.remove(); };
    document.getElementById('rplgo').onclick = function () {
      var em = document.getElementById('rpl').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(em)) { m(T('اكتب إيميلك الأول.', 'Enter your email first.'), 'e'); return; }
      this.disabled = true; m(T('ثانية…', 'One moment…'));
      var btn = this;
      fetch(GCFG.url + '/auth/v1/recover', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em }) })
        .then(function (r) {
          btn.disabled = false;
          m(r.ok ? T('لو الإيميل مسجل، هيوصلك لينك جديد. افتحه على نفس المتصفح ده وشوف السبام كمان.', 'If that email has an account, a new link is on its way. Open it in this same browser, and check spam too.')
                 : T('استنى شوية وحاول تاني.', 'Please wait a bit and try again.'), r.ok ? 'ok' : 'e');
        })
        .catch(function () { btn.disabled = false; m(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); });
    };
  }
  if (LINKERR && !REC) {
    if (document.readyState === 'complete') setTimeout(deadLink, 400);
    else window.addEventListener('load', function () { setTimeout(deadLink, 400); });
  }
})();
