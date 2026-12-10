/* v104-foods.js: 16 more foods, every number per 100 g copied from USDA FoodData Central (SR Legacy,
   exact description, fdcId in docs/foods-sources-build74.md). No estimates. An item is added only when
   the food table has no entry with the same name, so nothing existing is overwritten. */
(function () {
  'use strict';
  if (window.__pumpFoods3) return; window.__pumpFoods3 = 1;
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  var ADD = [
    { k: 'u169997', n: "كزبرة طازجة", en: "Fresh coriander (cilantro)", c: 23.0, p: 2.13, cb: 3.67, f: 0.52 },
    { k: 'u170416', n: "بقدونس طازج", en: "Fresh parsley", c: 36.0, p: 2.97, cb: 6.33, f: 0.79 },
    { k: 'u172233', n: "شبت طازج", en: "Fresh dill", c: 43.0, p: 3.46, cb: 7.02, f: 1.12 },
    { k: 'u171275', n: "لبن مكثف محلّى", en: "Sweetened condensed milk", c: 321.0, p: 7.91, cb: 54.4, f: 8.7 },
    { k: 'u168820', n: "عسل أسود (مولاس)", en: "Molasses", c: 290.0, p: 0.0, cb: 74.73, f: 0.1 },
    { k: 'u174998', n: "فرنش توست", en: "French toast", c: 229.0, p: 7.7, cb: 25.0, f: 10.8 },
    { k: 'u174346', n: "أرنب مطبوخ", en: "Rabbit, cooked", c: 206.0, p: 30.38, cb: 0.0, f: 8.41 },
    { k: 'u169450', n: "كلاوي مطبوخة", en: "Kidneys, cooked", c: 158.0, p: 27.27, cb: 0.0, f: 4.65 },
    { k: 'u172346', n: "مارجرين", en: "Margarine", c: 717.0, p: 0.16, cb: 0.7, f: 80.71 },
    { k: 'u168556', n: "كاتشب", en: "Ketchup", c: 101.0, p: 1.04, cb: 27.4, f: 0.1 },
    { k: 'u173592', n: "صوص رانش", en: "Ranch dressing", c: 430.0, p: 1.32, cb: 5.9, f: 44.54 },
    { k: 'u171982', n: "كالاماري مقلي", en: "Fried calamari", c: 175.0, p: 17.94, cb: 7.79, f: 7.48 },
    { k: 'u170068', n: "رشاد طازج", en: "Fresh watercress", c: 11.0, p: 2.3, cb: 1.29, f: 0.1 },
    { k: 'u170401', n: "سلق مطبوخ", en: "Swiss chard, cooked", c: 20.0, p: 1.88, cb: 4.13, f: 0.08 },
    { k: 'u168390', n: "هليون مطبوخ", en: "Asparagus, cooked", c: 22.0, p: 2.4, cb: 4.11, f: 0.22 },
    { k: 'u172414', n: "وز مشوي", en: "Roasted goose", c: 238.0, p: 28.97, cb: 0.0, f: 12.67 }
  ];
  /* English display names: the English mode maps Arabic name -> English from this list */
  (window.PUMP_EN_NAMES = window.PUMP_EN_NAMES || []).push(
    "كزبرة طازجة|Fresh coriander (cilantro)",
    "بقدونس طازج|Fresh parsley",
    "شبت طازج|Fresh dill",
    "لبن مكثف محلّى|Sweetened condensed milk",
    "عسل أسود (مولاس)|Molasses",
    "فرنش توست|French toast",
    "أرنب مطبوخ|Rabbit, cooked",
    "كلاوي مطبوخة|Kidneys, cooked",
    "مارجرين|Margarine",
    "كاتشب|Ketchup",
    "صوص رانش|Ranch dressing",
    "كالاماري مقلي|Fried calamari",
    "رشاد طازج|Fresh watercress",
    "سلق مطبوخ|Swiss chard, cooked",
    "هليون مطبوخ|Asparagus, cooked",
    "وز مشوي|Roasted goose"
  );
  /* the language switch reloads the page, so the language is fixed for this page load */
  var EN = false;
  try { EN = localStorage.getItem('gymawi_lang') === 'en'; } catch (e) {}
  function apply() {
    var F = window.F || null;
    if (!F) return false;
    var have = {};
    Object.keys(F).forEach(function (k) { var d = F[k]; if (d && d.n) have[norm(d.n)] = 1; });
    ADD.forEach(function (f) {
      if (have[norm(f.n)] || have[norm(f.en)]) return;
      F['x_' + f.k] = { n: EN ? f.en : f.n, en: f.en, c: f.c, p: f.p, cb: f.cb, f: f.f };
    });
    return true;
  }
  if (!apply()) { var n = 0, iv = setInterval(function () { if (apply() || ++n > 80) clearInterval(iv); }, 250); }
})();
