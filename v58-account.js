/* Pump: "حسابي" card with data export (member's own rows only) */
(function () {
  if (window.__acDone) return; window.__acDone = 1;
  function T(a, e) { return (typeof LANG !== 'undefined' && LANG === 'en') ? e : a; }
  function $(i) { return document.getElementById(i); }
  function email() { try { var s = pwSess(); return (s && s.em) || ''; } catch (e) { return ''; } }
  function show() {
    var c = $('acctCard'); if (!c) return;
    var on = false; try { on = !!pwSess(); } catch (e) {}
    c.className = on ? 'card' : 'card hide';
    if (on) {
      $('acctMail').textContent = email();
      $('acctH').textContent = T('حسابي', 'My account');
      $('acctP').textContent = T('نزّل نسخة من بياناتك المحفوظة على حسابك: الاشتراك، التمارين والأوزان، التحدي، وطلبات الدفع. من غير صور التحويل.', 'Download a copy of the data saved on your account: subscription, workouts and weights, challenge and payment requests. Receipt images are not included.');
      $('acctBtn').textContent = T('نزّل بياناتي', 'Download my data');
      $('acctDelP').textContent = T('لو عايز تحذف حسابك: الحذف فوري من «الإعدادات» جوه التطبيق (كارت حذف الحساب) — بيمسح حسابك وكل بياناتك على السيرفر على طول، من غير ما تستنى حد. الإيميل تحت للحالات اللي مش قادرة تدخل على حسابها بس (نسيت الباسورد ومش قادر تسترجع الحساب). ومسح بيانات الجهاز زرار منفصل، وبيمسح اللي على موبايلك بس.', 'To delete your account: deletion is instant from Settings inside the app (the delete-account card) — it removes your account and its data on the server straight away. The email below is only for people who cannot sign in at all (lost password and cannot recover the account). Clearing device data is a separate button and only clears what is on your phone.');
      var a = $('acctDel'); a.textContent = T('اطلب حذف حسابي', 'Request account deletion');
      a.href = 'mailto:mohamedelmasry129129@gmail.com?subject=' + encodeURIComponent('طلب حذف حساب بمب') + '&body=' + encodeURIComponent('أرجو حذف حسابي وبياناته.\nإيميل الحساب: ' + email() + '\n(ابعت الرسالة من نفس إيميل الحساب)');
    }
  }
  function rows(tok, path) {
    return fetch(GCFG.url + '/rest/v1/' + path, { headers: pwHeaders(tok) }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
  }
  window.acExport = function (b) {
    var m = $('acctMsg'); m.textContent = T('ثانية…', 'One moment…'); b.disabled = true;
    pwTok().then(function (tok) {
      if (!tok) { m.textContent = T('سجّل دخولك الأول.', 'Sign in first.'); b.disabled = false; return; }
      var uid = ''; try { uid = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub; } catch (e) {}
      /* every request is scoped by the member's own token; the server returns only that member's rows */
      return Promise.all([
        fetch(GCFG.url + '/rest/v1/rpc/get_my_pro_info', { method: 'POST', headers: pwHeaders(tok), body: '{}' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        rows(tok, 'payment_requests?select=id,days,status,created_at,ref&order=created_at.desc'),
        rows(tok, 'checkins?select=*&order=day.desc'),
        rows(tok, 'user_prefs?select=*'),
        rows(tok, 'member_logs?select=*&order=day.desc'),
        rows(tok, 'challenge_entries?select=*&user_id=eq.' + encodeURIComponent(uid))
      ]).then(function (x) {
        var out = { exported_at: new Date().toISOString(), email: email(), subscription: x[0], payment_requests: x[1], checkins: x[2], preferences: x[3], member_logs: x[4], challenge: x[5] };
        var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
        var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pump-my-data.json';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        m.textContent = T('تم تنزيل الملف ✅', 'File downloaded ✅'); b.disabled = false;
      });
    }).catch(function () { m.textContent = T('مشكلة في الاتصال. حاول تاني.', 'Connection problem. Try again.'); b.disabled = false; });
  };
  var v4 = $('v4');
  if (v4 && !$('acctCard')) {
    var d = document.createElement('div'); d.id = 'acctCard'; d.className = 'card hide';
    d.innerHTML = '<h2 id="acctH"></h2><div class="note" dir="ltr" id="acctMail" style="text-align:start"></div><p class="note" id="acctP"></p><button class="btn out" id="acctBtn" onclick="acExport(this)"></button><div id="acctMsg" class="note"></div><p class="note" id="acctDelP" style="margin-top:18px"></p><a class="btn out" id="acctDel" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box"></a>';
    v4.insertBefore(d, v4.firstChild);
  }
  var ot = window.tab;
  if (typeof ot === 'function') window.tab = function () { var r = ot.apply(this, arguments); try { show(); } catch (e) {} return r; };
  show();
})();
