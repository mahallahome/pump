/* admin-guard.js — payment request guard for the admin panel.
   Two rules, checked for EVERY pending request (not just the first page):
     1. the duration must be one we sell, and the expected price is shown next to it;
     2. the same reference or the same receipt image must not appear twice.
   When a rule fails the approve button for that request is disabled with a clear reason.
   This is a safety net in the panel; the authoritative check belongs on the server. */
(function () {
  if (window.__payGuard) return; window.__payGuard = 1;
  var PRICE = { 30: 199, 365: 1199 };
  var of = window.fetch;
  var refSeen = {}, imgSeen = {}, oldRefs = {}, checked = {};

  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  function norm(v) { return String(v == null ? '' : v).trim().toUpperCase(); }

  function box(id) {
    var el = document.getElementById('pv_' + id);
    if (!el) return null;
    var host = el.parentNode;
    var d = host.querySelector('[data-payguard]');
    if (!d) { d = document.createElement('div'); d.setAttribute('data-payguard', '1'); d.className = 'm'; d.style.cssText = 'margin-top:6px;font-weight:700'; host.insertBefore(d, el); }
    return d;
  }
  function approveButtons(id) {
    var out = [];
    var bs = document.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      var oc = bs[i].getAttribute('onclick') || '';
      if (oc.indexOf("ap('" + id + "'") > -1) out.push(bs[i]);
    }
    return out;
  }

  function apply(id, reasons, price) {
    var d = box(id);
    var btns = approveButtons(id);
    if (reasons.length) {
      if (d) { d.style.color = '#ff6b6b'; d.textContent = '⛔ ' + reasons.join(' · ') + ' — زر الموافقة مقفول'; }
      btns.forEach(function (b) { b.disabled = true; b.style.opacity = '.45'; b.style.pointerEvents = 'none'; b.title = reasons.join(' · '); });
    } else {
      if (d) { d.style.color = '#2fb673'; d.textContent = price ? ('✔ المبلغ المتوقع: ' + price + ' جنيه') : ''; }
      btns.forEach(function (b) { b.disabled = false; b.style.opacity = ''; b.style.pointerEvents = ''; b.title = ''; });
    }
  }

  function guard(rows, base, hd) {
    var list = (rows || []).filter(function (r) { return r && /^[0-9a-f-]{36}$/.test(String(r.id)); });
    // reference duplicates inside this page
    var byRef = {};
    list.forEach(function (r) { var k = norm(r.ref); if (k && k !== '—') (byRef[k] = byRef[k] || []).push(r.id); });
    // references already used by older requests
    of.call(window, base + '/rest/v1/payment_requests?select=ref,status&status=neq.new&limit=1000', { headers: hd })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (old) { (old || []).forEach(function (o) { var k = norm(o.ref); if (k) oldRefs[k] = 1; }); })
      .catch(function () {})
      .then(function () {
        list.forEach(function (r) {
          var reasons = [];
          var days = parseInt(r.days, 10);
          var price = PRICE[days] || null;
          if (!price) reasons.push('مدة غير مسموحة (' + (isNaN(days) ? '؟' : days) + ' يوم)');
          var k = norm(r.ref);
          if (k && k !== '—') {
            if ((byRef[k] || []).length > 1) reasons.push('نفس المرجع في ' + byRef[k].length + ' طلبات');
            if (oldRefs[k]) reasons.push('المرجع ده اتستخدم قبل كده');
          }
          apply(r.id, reasons, price);
          // image fingerprint, every request (not just the first 30)
          var p = String(r.proof_path || '');
          if (!(window.crypto && crypto.subtle) || !/^[0-9a-f-]{36}\/[A-Za-z0-9._-]{1,80}$/.test(p) || checked[p]) return;
          checked[p] = 1;
          of.call(window, base + '/storage/v1/object/proofs/' + p, { headers: hd })
            .then(function (x) { return x.ok ? x.arrayBuffer() : null; })
            .then(function (b) { return b ? crypto.subtle.digest('SHA-256', b) : null; })
            .then(function (d) {
              if (!d) return;
              var h = hex(d);
              (imgSeen[h] = imgSeen[h] || []).push(r.id);
              if (imgSeen[h].length > 1) {
                imgSeen[h].forEach(function (id) {
                  var b2 = approveButtons(id);
                  var dd = box(id);
                  if (dd) { dd.style.color = '#ff6b6b'; dd.textContent = '⛔ نفس صورة التحويل موجودة في ' + imgSeen[h].length + ' طلبات — زر الموافقة مقفول'; }
                  b2.forEach(function (x) { x.disabled = true; x.style.opacity = '.45'; x.style.pointerEvents = 'none'; });
                });
              }
            })
            .catch(function () {});
        });
      });
  }

  window.fetch = function (u, o) {
    var s = String((u && u.url) || u);
    var p = of.apply(this, arguments);
    try {
      var isNew = s.indexOf('/rest/v1/payment_requests?select=id,email,days,ref,proof_path,created_at&status=eq.new') > -1;
      if (isNew && (!o || !o.method || o.method === 'GET')) {
        var base = s.split('/rest/v1/')[0], hd = (o && o.headers) || {};
        return p.then(function (r) {
          try { r.clone().json().then(function (rows) { if (Array.isArray(rows)) setTimeout(function () { guard(rows, base, hd); }, 250); }).catch(function () {}); } catch (e) {}
          return r;
        });
      }
    } catch (e) {}
    return p;
  };
})();
