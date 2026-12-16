/* v203-barcode-memory.js — Egyptian products for the barcode screen.
   Two things, no invented data:
   1) every barcode that is found once is remembered on the device, so the next scan is instant and
      works offline (Open Food Facts has thin coverage for Egyptian products);
   2) when a barcode is not found, the user can link it to a food that already exists in the app
      (1,345 dishes/ingredients with real values) and that link is remembered too.
   Nothing is written to the cloud; storage is localStorage on this device only. */
(function () {
  'use strict';
  if (window.__pumpBcMemory203) return; window.__pumpBcMemory203 = 1;

  var KEY = 'pump_bc_map';
  var OFF = /^https:\/\/world\.openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json/;

  function loadMap() {
    try { var m = JSON.parse(localStorage.getItem(KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; }
  }
  function saveMap(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  function norm(v) { return { n: String(v.n || 'منتج'), c: +v.c || 0, p: +v.p || 0, cb: +v.cb || 0, f: +v.f || 0 }; }

  function synthetic(code, v) {
    var body = {
      status: 1,
      code: code,
      product: {
        product_name: v.n, brands: '',
        nutriments: {
          'energy-kcal_100g': v.c, proteins_100g: v.p,
          carbohydrates_100g: v.cb, fat_100g: v.f
        }
      }
    };
    return new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  // 1) serve known barcodes from the device, and remember every barcode that resolves
  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url) || '';
    var m = OFF.exec(url);
    if (!m) return origFetch.apply(this, arguments);
    var code = m[1];
    var map = loadMap();
    if (map[code]) return Promise.resolve(synthetic(code, map[code]));
    return origFetch.apply(this, arguments).then(function (res) {
      try {
        res.clone().json().then(function (j) {
          if (j && j.status === 1 && j.product) {
            var n = j.product.nutriments || {};
            if (n['energy-kcal_100g'] != null) {
              var mm = loadMap();
              mm[code] = norm({
                n: (j.product.product_name || 'منتج') + (j.product.brands ? ' – ' + String(j.product.brands).split(',')[0] : ''),
                c: n['energy-kcal_100g'], p: n.proteins_100g, cb: n.carbohydrates_100g, f: n.fat_100g
              });
              saveMap(mm);
            }
          }
        }).catch(function () {});
      } catch (e) {}
      return res;
    });
  };

  // 2) when a barcode is not found, offer to link it to a food the app already has
  function foods() {
    var F = window.F || {}, out = [];
    for (var k in F) {
      var it = F[k];
      if (!it || !it.n || it.c == null) continue;
      out.push({ k: k, n: it.n, c: it.c, p: it.p || 0, cb: it.cb || 0, f: it.f || 0 });
    }
    return out;
  }

  function openPicker(code) {
    var old = document.getElementById('bcpick'); if (old) old.remove();
    var all = foods();
    var box = document.createElement('div');
    box.id = 'bcpick';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center';
    var panel = document.createElement('div');
    panel.style.cssText = 'width:100%;max-width:520px;max-height:82vh;overflow:auto;background:#111512;border-radius:18px 18px 0 0;padding:14px;border-top:1px solid rgba(233,197,101,.35)';
    var title = document.createElement('div');
    title.textContent = 'اربط الباركود ' + code + ' بأكل من التطبيق';
    title.style.cssText = 'font-weight:800;color:#E9C565;font-size:15px;margin-bottom:8px';
    var inp = document.createElement('input');
    inp.placeholder = 'اكتب اسم الأكل…';
    inp.style.cssText = 'width:100%;padding:10px;border-radius:12px;border:1px solid #2a332d;background:#0d110e;color:#E7E3D6;font-size:14px;margin-bottom:8px';
    var list = document.createElement('div');
    var close = document.createElement('button');
    close.textContent = 'إلغاء';
    close.style.cssText = 'margin-top:10px;width:100%;padding:10px;border-radius:12px;background:#1b221d;color:#cfd6d0;border:1px solid #2a332d;font-size:14px';
    close.onclick = function () { box.remove(); };
    function render(q) {
      list.innerHTML = '';
      var qq = String(q || '').trim();
      var hits = all.filter(function (x) { return !qq || x.n.indexOf(qq) > -1; }).slice(0, 40);
      hits.forEach(function (x) {
        var row = document.createElement('div');
        row.textContent = x.n + ' — ' + Math.round(x.c) + ' سعر/100جم';
        row.style.cssText = 'padding:11px 10px;border-top:1px solid rgba(255,255,255,.06);color:#E7E3D6;font-size:13.5px;cursor:pointer';
        row.onclick = function () {
          var mm = loadMap();
          mm[code] = norm({ n: x.n, c: x.c, p: x.p, cb: x.cb, f: x.f });
          saveMap(mm);
          box.remove();
          try { if (typeof window.bcLook === 'function') window.bcLook(code); } catch (e) {}
        };
        list.appendChild(row);
      });
      if (!hits.length) {
        var none = document.createElement('div');
        none.textContent = 'مفيش نتايج';
        none.style.cssText = 'padding:12px;color:#8b9791;font-size:13px';
        list.appendChild(none);
      }
    }
    inp.oninput = function () { render(inp.value); };
    panel.appendChild(title); panel.appendChild(inp); panel.appendChild(list); panel.appendChild(close);
    box.appendChild(panel); document.body.appendChild(box);
    render('');
    try { inp.focus(); } catch (e) {}
  }

  // the app writes its "not found" text into #bcr; add a link there once it appears
  function watchResult() {
    var el = document.getElementById('bcr');
    if (!el || el.dataset.bcHook) return;
    el.dataset.bcHook = '1';
    var mo = new MutationObserver(function () {
      var t = el.textContent || '';
      if (!/مش موجود في القاعدة/.test(t) || document.getElementById('bcpick')) return;
      var code = (document.getElementById('bc') || {}).value || '';
      code = String(code).replace(/\D/g, '');
      if (code.length < 8) return;
      var btn = document.createElement('button');
      btn.textContent = 'اربطه بأكل من التطبيق';
      btn.style.cssText = 'display:block;margin-top:8px;padding:9px 12px;border-radius:11px;background:#E9C565;color:#141712;font-weight:700;border:0;font-size:13px';
      btn.onclick = function () { openPicker(code); };
      el.appendChild(btn);
    });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
  }

  function boot() { watchResult(); setTimeout(watchResult, 1500); setTimeout(watchResult, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_BC = { map: loadMap, openPicker: openPicker, clear: function () { saveMap({}); }, link: function (code, foodKey) {
    var F = window.F || {}, f = F[foodKey];
    if (!f) return false;
    var mm = loadMap(); mm[code] = norm({ n: f.n, c: f.c, p: f.p, cb: f.cb, f: f.f }); saveMap(mm); return true;
  } };
})();
