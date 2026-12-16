/* v227-barcode-local.js — أول ما تدوس «دوّر» على باركود، بندوّر الأول في قاعدة الأصناف المصرية
   اللي جوه التطبيق (159 صنف حقيقي من Open Food Facts). لو مش موجود، بنكمّل عادي على الإنترنت،
   ولو مفيش نت أو المنتج مش موجود، الإدخال اليدوي وربط الصنف بطبق موجود بيفضلوا شغالين زي ما هم. */
(function () {
  'use strict';
  if (window.__pumpBcLocal227) return;
  window.__pumpBcLocal227 = 1;

  var MAP = window.PUMP_EG_BC || {};
  var origFetch = window.fetch;

  function offShape(code, row) {
    var name = row[0], brand = row[1];
    return {
      status: 1,
      status_verbose: 'product found',
      code: code,
      product: {
        code: code,
        product_name: name,
        brands: brand || '',
        nutriments: {
          'energy-kcal_100g': row[2],
          'proteins_100g': row[3],
          'carbohydrates_100g': row[4],
          'fat_100g': row[5],
          'energy-kcal': row[2],
          proteins: row[3],
          carbohydrates: row[4],
          fat: row[5]
        }
      }
    };
  }

  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      try {
        var url = (typeof input === 'string') ? input : (input && input.url) || '';
        var m = url.match(/openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json/);
        if (m) {
          var code = m[1];
          var row = MAP[code];
          if (row) {
            var body = JSON.stringify(offShape(code, row));
            return Promise.resolve(new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } }));
          }
        }
      } catch (e) {}
      return origFetch.apply(this, arguments);
    };
  }

  /* عدّاد صغير يبان في الكونسول للسؤال «كام صنف محلي» */
  window.PUMP_EG_BC_COUNT = Object.keys(MAP).length;
})();
