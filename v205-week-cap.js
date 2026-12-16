/* v205-week-cap.js — weekly calorie cap with a live counter.
   The app already stores each day's calories in DL (date -> [kcal, protein]). This adds a card at
   the top of "سجلي" that sums the current week against a cap the user sets, and shows how much is
   left (or how far over). Nothing is uploaded; the cap lives in localStorage on this device. */
(function () {
  'use strict';
  if (window.__pumpWeekCap205) return; window.__pumpWeekCap205 = 1;

  var CAPKEY = 'pump_week_cap';
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }

  function dayKey(d) {
    var m = d.getMonth() + 1, dd = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (dd < 10 ? '0' + dd : dd);
  }
  function mondayOf(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var wd = (x.getDay() + 6) % 7; // Monday = 0
    x.setDate(x.getDate() - wd);
    return x;
  }
  function weekTotal() {
    var DL = {};
    try { DL = window.DL || {}; } catch (e) {}
    var start = mondayOf(new Date()), total = 0, days = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var v = DL[dayKey(d)];
      if (v && typeof v[0] === 'number' && v[0] > 0) { total += v[0]; days++; }
    }
    return { total: Math.round(total), days: days };
  }
  function cap() { var v = +(localStorage.getItem(CAPKEY) || 0); return isFinite(v) && v > 0 ? Math.round(v) : 0; }

  function build() {
    var box = document.createElement('div');
    box.id = 'wcap205';
    box.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(233,197,101,.30)';
    var h = document.createElement('div');
    h.textContent = T('حد السعرات الأسبوعي', 'Weekly calorie cap');
    h.style.cssText = 'font-weight:800;font-size:14.5px;color:#E9C565;margin-bottom:10px';
    box.appendChild(h);

    var w = weekTotal(), c = cap();
    var line = document.createElement('div');
    line.style.cssText = 'font-size:13.5px;color:#E7E3D6;line-height:1.9';
    var bar = document.createElement('div');
    bar.style.cssText = 'height:8px;border-radius:999px;background:rgba(255,255,255,.10);margin:10px 0 8px;overflow:hidden';
    var fill = document.createElement('div');
    fill.style.cssText = 'height:100%;width:0;border-radius:999px;background:#3ECFB2';
    bar.appendChild(fill);

    if (!c) {
      line.textContent = T('حدد حدك الأسبوعي وأنا أحسبلك الباقي كل يوم. الأسبوع ده: ' + w.total + ' سعر في ' + w.days + ' يوم.',
        'Set your weekly cap and I will track what is left. This week: ' + w.total + ' kcal over ' + w.days + ' day(s).');
    } else {
      var pct = Math.min(100, Math.round(w.total / c * 100));
      fill.style.width = pct + '%';
      if (w.total > c) {
        fill.style.background = '#E96B6B';
        line.innerHTML = '<b style="color:#E96B6B">' + T('تعديت الحد بـ ', 'Over by ') + (w.total - c) + T(' سعر', ' kcal') + '</b><br>'
          + T('استهلكت ', 'Consumed ') + w.total + T(' من ', ' of ') + c + T(' سعر الأسبوع ده.', ' kcal this week.');
      } else {
        fill.style.background = pct > 85 ? '#E9C565' : '#3ECFB2';
        line.innerHTML = '<b style="color:' + (pct > 85 ? '#E9C565' : '#3ECFB2') + '">' + T('فاضل ', 'Left: ') + (c - w.total) + T(' سعر', ' kcal') + '</b><br>'
          + T('استهلكت ', 'Consumed ') + w.total + T(' من ', ' of ') + c + T(' سعر الأسبوع ده.', ' kcal this week.');
      }
    }
    box.appendChild(line);
    box.appendChild(bar);

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:4px';
    var inp = document.createElement('input');
    inp.type = 'number'; inp.min = '0'; inp.step = '500'; inp.inputMode = 'numeric';
    inp.placeholder = T('حدك الأسبوعي', 'Weekly cap');
    inp.value = c || '';
    inp.style.cssText = 'flex:1;min-width:0;padding:9px 11px;border-radius:12px;border:1px solid #2a332d;background:#0d110e;color:#E7E3D6;font-size:13.5px';
    var btn = document.createElement('button');
    btn.textContent = T('احفظ', 'Save');
    btn.style.cssText = 'padding:9px 14px;border-radius:12px;background:#E9C565;color:#141712;font-weight:800;border:0;font-size:13px';
    btn.onclick = function () {
      var v = Math.max(0, Math.round(+inp.value || 0));
      try { localStorage.setItem(CAPKEY, String(v)); } catch (e) {}
      var fresh = build();
      box.replaceWith(fresh);
    };
    row.appendChild(inp); row.appendChild(btn);
    box.appendChild(row);
    return box;
  }

  function ensure() {
    var v3 = document.getElementById('v3');
    if (!v3 || v3.getBoundingClientRect().height < 40) return;
    var old = document.getElementById('wcap205');
    if (old) { var nb = build(); old.replaceWith(nb); return; }
    v3.insertBefore(build(), v3.firstChild);
  }

  function boot() {
    ensure();
    setTimeout(ensure, 1400);
    setTimeout(ensure, 3200);
    try { new MutationObserver(function () { if (!document.getElementById('wcap205')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_WEEKCAP = { set: function (v) { localStorage.setItem(CAPKEY, String(Math.round(+v || 0))); ensure(); }, total: weekTotal };
})();
