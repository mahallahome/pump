/* admin-visitors.js — أرقام الزوار الجديدة في لوحة الأدمن.
   بتقرا من admin_visitor_stats (بصمة مجهولة، مشاهدات، صفحات، بحث من غير نتيجة، نقط خروج)
   وبتستبدل عرض الأرقام القديم. */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v) { return (v == null ? 0 : v).toLocaleString('en-US'); }
  function tile(label, val) {
    return '<div style="flex:1 1 120px;background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:14px;padding:10px 12px">'
      + '<div style="font-size:22px;font-weight:800;color:var(--acc,#E9C565)">' + n(val) + '</div>'
      + '<div style="font-size:12px;opacity:.75">' + esc(label) + '</div></div>';
  }
  function list(title, rows, keyName) {
    if (!rows || !rows.length) return '<div style="margin-top:10px;font-size:12px;opacity:.6">' + esc(title) + ': مفيش بيانات لسه</div>';
    return '<div style="margin-top:12px"><div style="font-size:12px;opacity:.7;margin-bottom:4px">' + esc(title) + '</div>'
      + rows.map(function (r) {
        return '<div style="display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:3px 0;border-bottom:1px dashed var(--line)">'
          + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r[keyName]) + '</span>'
          + '<b>' + n(r.n) + '</b></div>';
      }).join('') + '</div>';
  }
  function dayName(d) {
    try { return new Date(d + 'T12:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }); }
    catch (e) { return d; }
  }
  function render(box, d) {
    var t = (d && d.today) || {};
    var days = (d && d.days) || [];
    var html = '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + tile('زائر فريد النهاردة', t.visitors)
      + tile('مشاهدات النهاردة', t.views)
      + tile('بحث من غير نتيجة', t.search_misses)
      + tile('خروج', t.exits)
      + '</div>';
    if (days.length) {
      html += '<div style="margin-top:12px"><div style="font-size:12px;opacity:.7;margin-bottom:4px">آخر ' + days.length + ' يوم</div>'
        + days.map(function (r) {
          return '<div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;border-bottom:1px dashed var(--line)">'
            + '<span>' + esc(dayName(r.day)) + '</span><span><b>' + n(r.visitors) + '</b> زائر · ' + n(r.views) + ' مشاهدة</span></div>';
        }).join('') + '</div>';
    }
    html += list('أكتر الصفحات', d && d.top_paths, 'path');
    html += list('أكتر بحث من غير نتيجة', (d && d.top_missed_searches) || [], 'q');
    html += list('نقط الخروج', d && d.top_exits, 'path');
    box.innerHTML = html;
  }
  window.hv = function () {
    var box = document.getElementById('hv');
    if (!box) return;
    box.innerHTML = '<div style="font-size:12px;opacity:.6">بيتحمّل…</div>';
    fetch(URL_ + '/rest/v1/rpc/admin_visitor_stats', { method: 'POST', headers: H(), body: JSON.stringify({ p_days: 14 }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.message) { box.innerHTML = '<div style="font-size:12px;opacity:.7">مقدرتش أقرأ الأرقام: ' + esc(d.message) + '</div>'; return; }
        render(box, d);
      })
      .catch(function () { box.innerHTML = '<div style="font-size:12px;opacity:.7">مقدرتش أجيب الأرقام دلوقتي</div>'; });
  };
  window.addEventListener('load', function () {
    setTimeout(function () { try { if (typeof S !== 'undefined' && S && S.t) window.hv(); } catch (e) {} }, 1200);
  });
})();
