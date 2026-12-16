/* v229-barcode-local.js — الباركود بيدوّر الأول في بنك الأصناف اللي جوه التطبيق:
   PUMP_EG_BC (باركود مصري 619/622) و PUMP_WORLD_BC (أصناف مستوردة موجودة في السوق).
   لو مش موجود بيكمّل على Open Food Facts زي الأول، ولو مفيش نت أو المنتج مش موجود،
   الإدخال اليدوي وربط الصنف بطبق موجود بيفضلوا شغالين. مفيش رقم محسوب عندنا: كل القيم من المصدر. */
(function () {
  'use strict';
  if (window.__pumpBcLocal229) return;
  window.__pumpBcLocal229 = 1;

  function bank() {
    var eg = window.PUMP_EG_BC || {}, wd = window.PUMP_WORLD_BC || {}, all = {};
    var k;
    for (k in wd) all[k] = { row: wd[k], src: 'world' };
    for (k in eg) all[k] = { row: eg[k], src: 'eg' };
    return all;
  }
  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }

  function offShape(code, hit) {
    var row = hit.row, name = row[0], brand = row[1];
    return {
      status: 1, status_verbose: 'product found', code: code,
      product: {
        code: code, product_name: name, brands: brand || '',
        nutriments: {
          'energy-kcal_100g': row[2], 'proteins_100g': row[3], 'carbohydrates_100g': row[4], 'fat_100g': row[5],
          'energy-kcal': row[2], proteins: row[3], carbohydrates: row[4], fat: row[5]
        }
      }
    };
  }

  var origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      try {
        var url = (typeof input === 'string') ? input : (input && input.url) || '';
        var m = url.match(/openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json/);
        if (m) {
          var hit = bank()[m[1]];
          if (hit) {
            window.__pumpBcHit229 = hit.src;
            return Promise.resolve(new Response(JSON.stringify(offShape(m[1], hit)), {
              status: 200, headers: { 'Content-Type': 'application/json' }
            }));
          }
          window.__pumpBcHit229 = null;
        }
      } catch (e) {}
      return origFetch.apply(this, arguments);
    };
  }

  /* سطر صغير تحت خانة الباركود يقول الحقيقة عن البنك، مش وعد أكبر من البيانات */
  function note() {
    if (document.getElementById('p229bcn')) return;
    var inp = document.querySelector('input[placeholder*="باركود"], input[placeholder*="barcode"]');
    if (!inp || !inp.parentNode) return;
    var eg = Object.keys(window.PUMP_EG_BC || {}).length, wd = Object.keys(window.PUMP_WORLD_BC || {}).length;
    if (!eg && !wd) return;
    var d = document.createElement('div');
    d.id = 'p229bcn';
    d.style.cssText = 'margin-top:6px;font-size:11.5px;color:#8b9791;line-height:1.7';
    d.textContent = T_('بنك أصناف جوه التطبيق: ' + eg + ' صنف بباركود مصري + ' + wd + ' مستورد. مش موجود؟ اكتبه يدوي واربطه بطبق.',
                       'In-app barcode bank: ' + eg + ' Egyptian-prefixed + ' + wd + ' imported. Not found? Type it and link it to a dish.');
    inp.parentNode.insertBefore(d, inp.nextSibling);
  }
  function boot() { note(); setTimeout(note, 1500); setTimeout(note, 4000); setTimeout(note, 8000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
