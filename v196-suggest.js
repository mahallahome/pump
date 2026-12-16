/* v196-suggest.js — suggests the next working weight per exercise from the user's own log
   (localStorage 'gymawi_log'). Read-only: nothing is written. */
(function () {
  if (window.__pumpSuggest196) return; window.__pumpSuggest196 = 1;
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function load() { try { var d = JSON.parse(localStorage.getItem('gymawi_log') || '{}'); return (d && typeof d === 'object') ? d : {}; } catch (e) { return {}; } }
  function days() { return Object.keys(load()).sort(); }
  function lastSets(d) {
    var out = {};
    var keys = Object.keys(d).sort();
    for (var i = 0; i < keys.length; i++) {
      var list = d[keys[i]] || [];
      for (var j = 0; j < list.length; j++) {
        var it = list[j]; if (!it || !it.n || !Array.isArray(it.sets) || !it.sets.length) continue;
        var top = null;
        for (var k = 0; k < it.sets.length; k++) {
          var s = it.sets[k]; if (!s || !s[0]) continue;
          if (!top || s[0] > top[0] || (s[0] === top[0] && s[1] > top[1])) top = s;
        }
        if (top) out[it.n] = { kg: top[0], reps: top[1], date: keys[i] };
      }
    }
    return out;
  }
  function step(kg) { return kg >= 40 ? 2.5 : (kg >= 10 ? 2.5 : 1.25); }
  function build() {
    var d = load(), last = lastSets(d), names = Object.keys(last);
    if (!names.length) return null;
    names.sort(function (a, b) { return last[a].date < last[b].date ? 1 : -1; });
    var box = document.createElement('div');
    box.id = 'sg196';
    box.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(233,197,101,.30)';
    var h = document.createElement('div');
    h.textContent = T('اقتراح المجموعة الجاية', 'Next set suggestion');
    h.style.cssText = 'font-weight:800;font-size:14.5px;color:#E9C565;margin-bottom:10px';
    box.appendChild(h);
    names.slice(0, 6).forEach(function (n) {
      var L = last[n];
      var up = L.reps >= 8;
      var next = up ? Math.round((L.kg + step(L.kg)) * 2) / 2 : L.kg;
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px solid rgba(255,255,255,.07);font-size:13.5px;color:#E7E3D6';
      var a = document.createElement('span'); a.textContent = n; a.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      var b2 = document.createElement('span');
      b2.innerHTML = '<span style="color:#9AA39C">' + L.kg + '×' + L.reps + '</span> → <b style="color:' + (up ? '#3ECFB2' : '#E9C565') + '">'
        + next + T(' كجم', ' kg') + '</b>';
      b2.style.cssText = 'white-space:nowrap;font-variant-numeric:tabular-nums';
      row.appendChild(a); row.appendChild(b2); box.appendChild(row);
    });
    var foot = document.createElement('div');
    foot.textContent = T('من سجل تمرينك: لو كملت 8 عدّات أو أكتر نزوّد وزن، وإلا نثبّت.', 'From your log: +weight when you hit 8+ reps, otherwise keep it.');
    foot.style.cssText = 'margin-top:10px;font-size:11.5px;color:#8b9791;line-height:1.6';
    box.appendChild(foot);
    return box;
  }
  function ensure() {
    var v3 = document.getElementById('v3'); if (!v3 || v3.getBoundingClientRect().height < 40) return;
    if (v3.querySelector('#sg196')) return;
    var box = build(); if (!box) return;
    v3.insertBefore(box, v3.firstChild);
  }
  function boot() { ensure(); setTimeout(ensure, 1200); setTimeout(ensure, 3000);
    try { new MutationObserver(function () { if (!document.getElementById('sg196')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
