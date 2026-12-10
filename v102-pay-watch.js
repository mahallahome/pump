/* v102-pay-watch.js - the member's payment status outside the paywall, and what happens next.
   After a receipt is uploaded the only place that said "under review" was the paywall itself, so a
   member who closed the app saw nothing, and an approval arrived silently. This keeps one card on the
   home screen and on the account page:
     new       under review, with a cancel button (once the cancel function exists) and, after 24h, a
               way to reach the owner
     approved  active, with the date the paid period runs to
     rejected  rejected, with the reason the admin wrote
   While a request is under review the plan cards are hidden so nobody pays twice. It reads the
   server's own answer (my_payment_status) and never changes money, the price or a decision. */
(function () {
  'use strict';
  if (window.__pumpPayWatch) return; window.__pumpPayWatch = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var SUPPORT = '01005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';
  var st = null, timer = null, flip = null;

  function tok() { try { var s = (typeof pwSess === 'function') ? pwSess() : null; return s && s.t ? s.t : null; } catch (e) { return null; } }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }

  function fmt(ts) {
    try {
      var d = new Date(ts);
      var m = EN() ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        : ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      return d.getDate() + ' ' + m[d.getMonth()] + ' ' + d.getFullYear();
    } catch (e) { return ''; }
  }
  function hours(ts) { try { return (Date.now() - new Date(ts).getTime()) / 3600000; } catch (e) { return 0; } }

  function model(j) {
    if (!j || !j.ok) return null;
    var r = j.request || null;
    if (!r) return null;
    if (r.status === 'approved') {
      return { tone: 'done', icon: '<span style="color:#7ac77a;font-weight:900">✓</span>', id: 'pwCard',
        title: T('اشتراكك شغال', 'Your subscription is active'),
        body: j.pro_until ? T('باقتك شغالة لحد ' + fmt(j.pro_until) + '.', 'Active until ' + fmt(j.pro_until) + '.')
          : T('اشتراكك اتفعّل.', 'Your subscription is active.') };
    }
    if (r.status === 'rejected') {
      return { tone: 'bad', icon: '⚠️', id: 'pwCard',
        title: T('طلب الدفع اترفض', 'Your payment request was rejected'),
        body: (r.note ? T('السبب: ' + r.note + '. ', 'Reason: ' + r.note + '. ') : '') +
          T('افتح صفحة الاشتراك وتقدر ترفع صورة تحويل تانية.', 'Open the subscription page and you can upload another transfer image.') };
    }
    if (r.status !== 'new') return null;
    if (hours(r.created_at) >= 24) {
      return { tone: 'warn', icon: '⏳', id: 'pwCard', cancel: r.id,
        title: T('طلبك لسه قيد المراجعة', 'Your request is still under review'),
        body: T('عدّى أكتر من 24 ساعة على طلبك' + (r.ref ? ' (' + r.ref + ')' : '') + '. كلّمنا على ' + SUPPORT + ' أو ' + MAIL + ' وهنظبطه على طول.',
          'It has been over 24 hours since your request' + (r.ref ? ' (' + r.ref + ')' : '') + '. Contact us on ' + SUPPORT + ' or ' + MAIL + ' and we will sort it out.') };
    }
    return { tone: 'ok', icon: '⏳', id: 'pwCard', cancel: r.id,
      title: T('طلبك قيد المراجعة', 'Your request is under review'),
      body: T('بعتته في ' + fmt(r.created_at) + '. بنفعّل الاشتراك خلال 24 ساعة، ومش محتاج تبعت تاني.',
        'Sent on ' + fmt(r.created_at) + '. We activate within 24 hours, and you do not need to send it again.') };
  }

  /* does cancel_payment_request exist yet? a zero uuid can never match a row, so the probe is inert */
  function probeCancel(c, t) {
    var cached = null, at = 0;
    try { cached = localStorage.getItem('pump_cancel_ok'); at = +(localStorage.getItem('pump_cancel_ok_at') || 0); } catch (e) {}
    if (cached !== null && (Date.now() - at) < 300000) return Promise.resolve(cached === '1');
    return fetch(c.url + '/rest/v1/rpc/cancel_payment_request', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: '00000000-0000-0000-0000-000000000000' })
    }).then(function (r) {
      var ok = r.status !== 404;
      try { localStorage.setItem('pump_cancel_ok', ok ? '1' : '0'); localStorage.setItem('pump_cancel_ok_at', String(Date.now())); } catch (e) {}
      return ok;
    }).catch(function () { return false; });
  }

  function hidePlans(on) {
    try {
      var root = document.documentElement;
      if (on) root.setAttribute('data-pay-pending', '1'); else root.removeAttribute('data-pay-pending');
      if (!document.getElementById('pwPlanCss')) {
        var s = document.createElement('style');
        s.id = 'pwPlanCss';
        s.textContent = 'html[data-pay-pending] .pw .v73c{display:none!important}';
        document.head.appendChild(s);
      }
    } catch (e) {}
  }

  function openPay() {
    var b = Array.prototype.filter.call(document.querySelectorAll('button,a'), function (x) {
      return /ابدأ التجربة|اشترك|Try Pro|Start free trial|Start the trial|Subscribe/.test(x.textContent || '') && x.getClientRects().length;
    });
    if (b.length) { b[0].click(); return; }
    try { tab(9); } catch (e) {}
  }

  function card(m) {
    var c = document.createElement('div');
    c.className = 'card'; c.id = 'pwCard';
    var border = m.tone === 'bad' ? 'rgba(224,98,74,.55)' : m.tone === 'warn' ? 'rgba(233,197,101,.5)'
      : m.tone === 'done' ? 'rgba(122,199,122,.5)' : 'var(--line)';
    c.style.cssText = 'margin:0 0 12px;border:1px solid ' + border + ';';
    /* the cancel button only exists when the server function answers; otherwise a plain contact line */
    var btn = (m.cancel && m.cancelOk) ? '<button class="btn out" type="button" data-act="cancel" style="box-sizing:border-box;margin:8px 0 0;padding:9px 12px;font-size:13px">'
      + T('إلغاء الطلب', 'Cancel the request') + '</button>'
      : (m.cancel ? '<div class="note" style="margin:2px 0 0">' + T('محتاج تلغي أو تعدّل الطلب؟ كلّمنا على ' + SUPPORT + '.', 'Need to cancel or change the request? Contact us on ' + SUPPORT + '.') + '</div>' : '');
    c.innerHTML = '<div style="display:flex;gap:10px;align-items:flex-start">' +
      '<div style="font-size:20px;line-height:1.2">' + m.icon + '</div>' +
      '<div style="flex:1"><div style="font-weight:800;font-size:14.5px;margin-bottom:4px">' + m.title + '</div>' +
      '<div class="note" style="margin:0 0 8px">' + m.body + '</div>' +
      (m.tone === 'done' ? '' : '<button class="btn out" type="button" data-act="open" style="box-sizing:border-box;margin:0;padding:9px 12px;font-size:13px">'
        + T('افتح صفحة الاشتراك', 'Open the subscription page') + '</button>') +
      btn + '<div class="note" id="pwMsg" style="margin:8px 0 0"></div></div></div>';
    c.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'open') openPay();
      if (act === 'cancel') cancel(m.cancel, b);
    });
    return c;
  }

  function say(t, bad) {
    var m = document.getElementById('pwMsg'); if (!m) return;
    m.textContent = t; m.style.color = bad ? '#e0624a' : '';
  }

  function cancel(id, btn) {
    var c = cfg(), t = tok();
    if (!c || !t) return;
    if (btn && btn.getAttribute('data-arm') !== '1') {
      btn.setAttribute('data-arm', '1'); btn.textContent = T('متأكد؟ الإلغاء مش هيرجّع فلوس', 'Sure? Cancelling does not refund');
      setTimeout(function () { if (btn) { btn.removeAttribute('data-arm'); btn.textContent = T('إلغاء الطلب', 'Cancel the request'); } }, 6000);
      return;
    }
    fetch(c.url + '/rest/v1/rpc/cancel_payment_request', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: id })
    }).then(function (r) {
      if (r.status === 404) { say(T('الإلغاء هيتفعّل قريب. كلّمنا على ' + SUPPORT + ' لو محتاج تلغي دلوقتي.', 'Cancelling is not switched on yet. Contact us on ' + SUPPORT + ' if you need it now.'), true); return; }
      return r.json().then(function (j) {
        if (j && j.ok) { say(T('اتلغى ✓', 'Cancelled ✓')); setTimeout(load, 800); }
        else say(T('مش قادر ألغي الطلب ده دلوقتي.', 'Could not cancel this request now.'), true);
      });
    }).catch(function () { say(T('الشبكة وقعت. جرّب تاني.', 'Network failed. Try again.'), true); });
  }

  function place(m) {
    var home = document.getElementById('v1');
    if (home && !home.querySelector('#pwCard')) { var a = card(m); home.insertBefore(a, home.firstChild); }
    var acct = document.getElementById('v4');
    if (acct && !acct.querySelector('#pwCard')) { var b = card(m); acct.insertBefore(b, acct.firstChild); }
  }

  function load() {
    var c = cfg(), t = tok();
    if (!c || !t) { hidePlans(false); return; }
    fetch(c.url + '/rest/v1/rpc/my_payment_status', {
      method: 'POST',
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      st = model(j);
      if (!st) {
        hidePlans(false);
        var gone = document.querySelectorAll('#pwCard');
        for (var gi = 0; gi < gone.length; gi++) gone[gi].parentNode.removeChild(gone[gi]);
        return;
      }
      var ready = (st.cancel ? probeCancel(c, t) : Promise.resolve(false));
      ready.then(function (ok) {
        st.cancelOk = ok;
        hidePlans(!!st.cancel);
        var old = document.getElementById('pwCard');
        var fresh = card(st);
        if (old) old.parentNode.replaceChild(fresh, old);
        place(st);
        if (!timer) timer = setInterval(load, 20000);
        /* the 24 hour promise: flip the card the moment the clock passes it, not up to 20s later */
        if (st.cancel && !flip) {
          var left = 24 * 3600000 - (Date.now() - new Date(j.request.created_at).getTime()) + 1500;
          if (left > 0 && left < 26 * 3600000) flip = setTimeout(function () { flip = null; load(); }, left);
        }
      });
    }).catch(function () {});
  }

  function boot() {
    load();
    try {
      var of = window.fetch;
      window.fetch = function (u, o) {
        var url = String(u && u.url || u || '');
        var p = of.apply(this, arguments);
        if (/\/rest\/v1\/payment_requests/.test(url) && o && String(o.method || '').toUpperCase() === 'POST') {
          p.then(function () { setTimeout(load, 1500); }).catch(function () {});
        }
        return p;
      };
    } catch (e) {}
    try {
      new MutationObserver(function () { if (st) place(st); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(function () { if (st) place(st); }, 3000);
    setTimeout(function () { if (st) place(st); }, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
