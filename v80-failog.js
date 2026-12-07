/* v80-failog.js — every payment attempt that fails on the way to the server is logged,
   so /admin can show why people did not complete a payment. Rejections by the admin are
   logged in the database (trigger payment_requests_rejected_log). */
(function () {
  if (window.__pumpFailog) return; window.__pumpFailog = 1;
  var of = window.fetch; if (!of) return;
  function price(d) { return d === 30 ? 199 : d === 365 ? 1199 : null; }
  function log(email, days, amount, reason, detail) {
    try {
      fetch(GCFG.url + '/rest/v1/rpc/log_payment_failure', {
        method: 'POST',
        headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          p_email: email || '', p_days: days || null, p_amount: amount || null,
          p_reason: reason, p_detail: String(detail || '').slice(0, 400)
        })
      }).catch(function () {});
    } catch (e) {}
  }
  window.fetch = function (u, o) {
    var s = String((u && u.url) || u);
    var isPay = s.indexOf('/rest/v1/payment_requests') > -1 && o && String(o.method || '').toUpperCase() === 'POST';
    var p = of.apply(this, arguments);
    if (isPay && p && p.then) {
      var days = null, email = '';
      try { var b = JSON.parse(o.body || '{}'); days = +b.days || null; email = b.email || ''; } catch (e) {}
      p.then(function (r) {
        if (r && r.ok) return;
        try {
          r.clone().text().then(function (t) { log(email, days, price(days), 'send_failed', (r.status || '') + ' ' + t); })
            .catch(function () { log(email, days, price(days), 'send_failed', r.status); });
        } catch (e) { log(email, days, price(days), 'send_failed', ''); }
      }).catch(function (e) { log(email, days, price(days), 'network', String((e && e.message) || e)); });
    }
    return p;
  };
})();
