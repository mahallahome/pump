/* v102-pay-watch.js - show a sent payment request outside the paywall.
   After a member uploads the transfer receipt, the only place that says "under review" was the paywall
   itself. Someone who sent the receipt and closed the app saw nothing at all, and if the review ran past
   24 hours there was no next step. This puts the status on the home screen and on the account page:
   under review, under review for over a day (with the support contact), or rejected (with a way back to
   the reason). It reads the member's own request and never changes money, the price or the review. */
(function () {
  'use strict';
  if (window.__pumpPayWatch) return; window.__pumpPayWatch = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var SUPPORT = '01005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';
  var req = null, done = false;

  function tok() { try { var s = (typeof pwSess === 'function') ? pwSess() : null; return s && s.t ? s.t : null; } catch (e) { return null; } }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }

  function day(ts) {
    try {
      var d = new Date(ts);
      return d.getDate() + ' ' + (EN()
        ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]
        : ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'][d.getMonth()]);
    } catch (e) { return ''; }
  }
  function hours(ts) { try { return (Date.now() - new Date(ts).getTime()) / 3600000; } catch (e) { return 0; } }

  function line() {
    if (!req) return null;
    var h = hours(req.created_at);
    if (req.status === 'rejected') {
      return { tone: 'bad', icon: '⚠️',
        title: T('طلب الدفع اترفض', 'Your payment request was rejected'),
        body: T('افتح صفحة الاشتراك وشوف السبب، وتقدر ترفع صورة تحويل تانية.', 'Open the subscription page to see the reason, and you can upload another transfer image.') };
    }
    if (req.status !== 'new') return null;
    if (h >= 24) {
      return { tone: 'warn', icon: '⏳',
        title: T('طلبك لسه قيد المراجعة', 'Your request is still under review'),
        body: T('عدّى أكتر من 24 ساعة على طلبك' + (req.ref ? ' (' + req.ref + ')' : '') + '. كلّمنا على ' + SUPPORT + ' أو ' + MAIL + ' وهنظبطه على طول.',
          'It has been over 24 hours since your request' + (req.ref ? ' (' + req.ref + ')' : '') + '. Contact us on ' + SUPPORT + ' or ' + MAIL + ' and we will sort it out.') };
    }
    return { tone: 'ok', icon: '⏳',
      title: T('طلبك قيد المراجعة', 'Your request is under review'),
      body: T('بعتته في ' + day(req.created_at) + '. بنفعّل الاشتراك خلال 24 ساعة، ومش محتاج تبعت تاني.', 'Sent on ' + day(req.created_at) + '. We activate within 24 hours, and you do not need to send it again.') };
  }

  function openPay() {
    var b = Array.prototype.filter.call(document.querySelectorAll('button,a'), function (x) {
      return /ابدأ التجربة|اشترك|Try Pro|Start free trial|Start the trial|Subscribe/.test(x.textContent || '') && x.getClientRects().length;
    });
    if (b.length) { b[0].click(); return; }
    try { tab(9); } catch (e) {}
  }

  function card(id) {
    var l = line(); if (!l) return null;
    var c = document.createElement('div');
    c.className = 'card'; c.id = id;
    c.style.cssText = 'margin:0 0 12px;border:1px solid ' + (l.tone === 'bad' ? 'rgba(224,98,74,.55)' : l.tone === 'warn' ? 'rgba(233,197,101,.5)' : 'var(--line)') + ';';
    c.innerHTML = '<div style="display:flex;gap:10px;align-items:flex-start">' +
      '<div style="font-size:20px;line-height:1.2">' + l.icon + '</div>' +
      '<div style="flex:1"><div style="font-weight:800;font-size:14.5px;margin-bottom:4px">' + l.title + '</div>' +
      '<div class="note" style="margin:0 0 8px">' + l.body + '</div>' +
      '<button class="btn out" style="box-sizing:border-box;margin:0;padding:9px 12px;font-size:13px" type="button">' +
      T('افتح صفحة الاشتراك', 'Open the subscription page') + '</button></div></div>';
    var btn = c.querySelector('button');
    if (btn) btn.addEventListener('click', openPay);
    return c;
  }

  function place() {
    if (!req) return;
    var home = document.getElementById('v1');
    if (home && !document.getElementById('pwHome')) { var a = card('pwHome'); if (a) home.insertBefore(a, home.firstChild); }
    var acct = document.getElementById('v4');
    if (acct && !document.getElementById('pwAcct')) { var b = card('pwAcct'); if (b) acct.insertBefore(b, acct.firstChild); }
  }

  function load() {
    var c = cfg(), t = tok();
    if (!c || !t) { return; }
    fetch(c.url + '/rest/v1/payment_requests?select=id,status,ref,created_at,days&order=created_at.desc&limit=1', {
      headers: { 'apikey': c.anon || '', 'Authorization': 'Bearer ' + t }
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
      if (!Array.isArray(rows) || !rows.length) return;
      var x = rows[0];
      if (!x || (x.status !== 'new' && x.status !== 'rejected')) return;
      req = x; done = true; place();
      var n = 0;
      var iv = setInterval(function () { place(); if (++n > 40) clearInterval(iv); }, 1500);
    }).catch(function () {});
  }

  function boot() {
    load();
    try {
      new MutationObserver(function () { if (req) place(); })
        .observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(function () { if (req) place(); }, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
