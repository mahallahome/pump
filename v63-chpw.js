/* Pump: change password for a signed-in member (inside the account card) */
(function () {
  if (window.__cpDone) return; window.__cpDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  function $(i) { return document.getElementById(i); }
  var CSS = '#cpBox{margin-top:18px;border-top:1px solid var(--line);padding-top:14px}#cpBox h3{margin:0 0 6px;font-size:16px}' +
    '#cpBox input{width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:16px;direction:ltr;text-align:left}' +
    '#cpMsg{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute)}#cpMsg.e{color:#e0624a}#cpMsg.ok{color:var(--acc)}#cpBox .btn{margin-top:10px}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  function msg(t, c) { var m = $('cpMsg'); if (m) { m.textContent = t; m.className = c || ''; } }
  function label() {
    if (!$('cpBox')) return;
    $('cpH').textContent = T('تغيير كلمة السر', 'Change password');
    $('cpA').placeholder = T('كلمة السر الحالية', 'Current password');
    $('cpB').placeholder = T('كلمة السر الجديدة (6 حروف على الأقل)', 'New password (6 characters or more)');
    $('cpC').placeholder = T('اكتب الجديدة تاني', 'Repeat the new password');
    $('cpGo').textContent = T('حفظ', 'Save');
  }
  window.cpSave = function (btn) {
    var a = $('cpA').value, b = $('cpB').value, c = $('cpC').value, em = '';
    try { em = (pwSess() || {}).em || ''; } catch (e) {}
    if (!em) { msg(T('سجّل دخولك الأول.', 'Sign in first.'), 'e'); return; }
    if (!a) { msg(T('اكتب كلمة السر الحالية.', 'Enter your current password.'), 'e'); return; }
    if (b.length < 6) { msg(T('كلمة السر الجديدة أقل من 6 حروف.', 'The new password is shorter than 6 characters.'), 'e'); return; }
    if (b !== c) { msg(T('الكلمتين الجداد مش زي بعض.', 'The two new passwords do not match.'), 'e'); return; }
    if (b === a) { msg(T('اختار كلمة سر مختلفة عن الحالية.', 'Choose a password different from the current one.'), 'e'); return; }
    btn.disabled = true; msg(T('ثانية…', 'One moment…'));
    fetch(GCFG.url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, password: a }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok || !x.j.access_token) { msg(x.ok ? T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.') : T('كلمة السر الحالية غلط.', 'The current password is wrong.'), 'e'); btn.disabled = false; return; }
        return fetch(GCFG.url + '/auth/v1/user', { method: 'PUT', headers: { apikey: GCFG.anon, 'Content-Type': 'application/json', Authorization: 'Bearer ' + x.j.access_token }, body: JSON.stringify({ password: b }) })
          .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (y) {
            btn.disabled = false;
            if (y.ok) { $('cpA').value = ''; $('cpB').value = ''; $('cpC').value = ''; msg(T('تم تغيير كلمة السر ✅', 'Password changed ✅'), 'ok'); return; }
            var code = (y.j && (y.j.error_code || y.j.code)) || '';
            msg(code === 'same_password' ? T('اختار كلمة سر مختلفة عن الحالية.', 'Choose a password different from the current one.') : code === 'weak_password' ? T('كلمة السر ضعيفة، جرّب واحدة أطول.', 'That password is too weak, try a longer one.') : T('مشكلة، متغيّرتش. حاول تاني.', 'Something went wrong, nothing changed. Try again.'), 'e');
          });
      }).catch(function () { msg(T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'), 'e'); btn.disabled = false; });
  };
  function build() {
    var c = $('acctCard'); if (!c || $('cpBox')) return;
    var d = document.createElement('div'); d.id = 'cpBox';
    d.innerHTML = '<h3 id="cpH"></h3><input id="cpA" type="password" autocomplete="current-password"><input id="cpB" type="password" autocomplete="new-password"><input id="cpC" type="password" autocomplete="new-password"><div id="cpMsg" role="status"></div><button class="btn" id="cpGo" type="button" onclick="cpSave(this)"></button>';
    var ref = $('acctMsg'); if (ref && ref.nextSibling) c.insertBefore(d, ref.nextSibling); else c.appendChild(d);
    label();
  }
  var ot = window.tab;
  if (typeof ot === 'function') window.tab = function () { var r = ot.apply(this, arguments); try { build(); label(); } catch (e) {} return r; };
  build();
})();
