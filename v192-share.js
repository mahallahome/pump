/* v192-share.js — progress card as an image, shareable/downloadable. */
(function () {
  if (window.__pumpShare192) return; window.__pumpShare192 = 1;
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function fmt(n) { return Math.round(n * 10) / 10; }
  function log() {
    var w = window.WL;
    if (!w || !w.length) { try { w = JSON.parse(localStorage.getItem('gymawi_w') || '[]'); } catch (e) { w = []; } }
    return (w || []).filter(function (r) { return r && r[1] > 0; });
  }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function draw() {
    var rows = log(), W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1411'); g.addColorStop(0.55, '#080c0a'); g.addColorStop(1, '#050806');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var rg = c.createRadialGradient(W / 2, -120, 40, W / 2, -120, 780);
    rg.addColorStop(0, 'rgba(233,197,101,.30)'); rg.addColorStop(1, 'rgba(233,197,101,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    c.textAlign = 'right'; c.direction = 'rtl';
    c.fillStyle = '#E9C565'; c.font = '700 40px Tajawal, system-ui, sans-serif'; c.fillText('Pump · بمب', W - 70, 110);
    c.fillStyle = '#8b9791'; c.font = '600 30px Tajawal, system-ui, sans-serif'; c.fillText(T('تقدمي', 'My progress'), W - 70, 165);
    var cur = rows.length ? rows[rows.length - 1][1] : null, first = rows.length ? rows[0][1] : null;
    var days = rows.length ? Math.max(1, Math.round((new Date(rows[rows.length - 1][0]) - new Date(rows[0][0])) / 86400000)) : 0;
    c.textAlign = 'center';
    c.fillStyle = '#F6F2E6'; c.font = '800 190px Tajawal, system-ui, sans-serif'; c.fillText(cur ? String(fmt(cur)) : '—', W / 2, 480);
    c.fillStyle = '#8b9791'; c.font = '700 44px Tajawal, system-ui, sans-serif'; c.fillText(T('كجم', 'kg'), W / 2, 545);
    if (cur && first && rows.length > 1) {
      var d = fmt(cur - first);
      c.fillStyle = d <= 0 ? '#3ECFB2' : '#E0624A'; c.font = '800 56px Tajawal, system-ui, sans-serif';
      var dTxt = d === 0 ? T('زي ما هو', 'no change')
        : (d < 0 ? T(String(Math.abs(d)) + ' كجم أقل', String(Math.abs(d)) + ' kg down')
                 : T(String(d) + ' كجم زيادة', String(d) + ' kg up'));
      c.fillText(dTxt, W / 2, 640);
      c.fillStyle = '#8b9791'; c.font = '600 34px Tajawal, system-ui, sans-serif';
      c.fillText(T('خلال ' + days + ' يوم', 'over ' + days + ' days'), W / 2, 695);
    }
    if (rows.length > 1) {
      var x0 = 120, x1 = W - 120, y0 = 760, y1 = 1000, vals = rows.map(function (r) { return r[1]; });
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals); if (mx === mn) mx = mn + 1;
      c.fillStyle = 'rgba(255,255,255,.06)'; roundRect(c, 90, 720, W - 180, 330, 36); c.fill();
      c.strokeStyle = 'rgba(233,197,101,.9)'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath();
      rows.forEach(function (r, i) {
        var x = x0 + (x1 - x0) * (i / (rows.length - 1)), y = y1 - (y1 - y0) * ((r[1] - mn) / (mx - mn));
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      });
      c.stroke();
    }
    var C = window.PUMP_COUNTS || {};
    var ex = C.ex || (window.EX && window.EX.length) || 0;
    c.textAlign = 'center'; c.fillStyle = '#F6F2E6'; c.font = '800 64px Tajawal, system-ui, sans-serif';
    c.fillText(String(ex) + T(' تمرين', ' exercises'), W / 2, 1160);
    c.fillStyle = '#8b9791'; c.font = '600 34px Tajawal, system-ui, sans-serif';
    var dcount = C.dishes ? (' · ' + C.dishes.toLocaleString('en-US') + T(' طبق', ' dishes')) : '';
    c.fillText(T('خطة أكل وتمرين على مقاسك · كل أسبوع', 'A plan built for you, every week') + dcount, W / 2, 1220);
    c.fillStyle = '#E9C565'; c.font = '700 32px Tajawal, system-ui, sans-serif'; c.fillText('pump-app.pages.dev', W / 2, 1290);
    return cv;
  }
  function openPreview(cv) {
    var old = document.getElementById('sh192'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'sh192';
    o.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(4,7,5,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px';
    var img = document.createElement('img'); img.src = cv.toDataURL('image/png');
    img.style.cssText = 'width:100%;max-width:340px;border-radius:18px;border:1px solid rgba(233,197,101,.35)';
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;width:100%;max-width:340px';
    var dl = document.createElement('a'); dl.textContent = T('نزّل الصورة', 'Download'); dl.download = 'pump-progress.png'; dl.href = img.src;
    dl.style.cssText = 'flex:1;text-align:center;padding:14px;border-radius:14px;font-weight:800;text-decoration:none;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05';
    var cl = document.createElement('button'); cl.textContent = T('إغلاق', 'Close');
    cl.style.cssText = 'flex:1;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#F6F2E6;font-weight:800;font-family:inherit';
    cl.onclick = function () { o.remove(); };
    row.appendChild(dl); row.appendChild(cl); o.appendChild(img); o.appendChild(row); document.body.appendChild(o);
  }
  function share() {
    var cv = draw();
    try {
      if (navigator.canShare && cv.toBlob) {
        cv.toBlob(function (blob) {
          var f = new File([blob], 'pump-progress.png', { type: 'image/png' });
          if (navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: T('تقدمي في بمب', 'My Pump progress') }).catch(function () { openPreview(cv); });
          else openPreview(cv);
        }, 'image/png');
        return;
      }
    } catch (e) {}
    openPreview(cv);
  }
  window.pumpShareProgress = share;
  function ensure() {
    var v3 = document.getElementById('v3'); if (!v3 || v3.getBoundingClientRect().height < 40) return;
    if (v3.querySelector('#sh192btn')) return;
    var b = document.createElement('button'); b.id = 'sh192btn'; b.type = 'button'; b.className = 'btn';
    b.textContent = T('شارك تقدمك كصورة', 'Share your progress');
    b.style.cssText = 'margin:0 0 12px;width:100%';
    b.onclick = share;
    v3.insertBefore(b, v3.firstChild);
  }
  function boot() { ensure(); setTimeout(ensure, 1000); setTimeout(ensure, 2500);
    try { new MutationObserver(function () { if (!document.getElementById('sh192btn')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
