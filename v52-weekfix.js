/* v52-weekfix.js — قواعد خطة الأسبوع: حصة رئيسية معقولة، تنويع الطبق الجانبي، ومنع تكرار
   الطبق الرئيسي داخل نفس الأسبوع. بيشتغل بعد ما الخطة تتولد، وبيرسم نفس الشكل بالظبط. */
(function () {
  'use strict';
  if (typeof weekGen !== 'function' || typeof F === 'undefined' || typeof S === 'undefined') return;

  var VEGS = ['خيار', 'طماطم', 'جرجير', 'بروكلي مسلوق', 'خس', 'فلفل رومي', 'كرنب مسلوق', 'باذنجان مشوي', 'كوسة مشوية', 'جزر'];
  var FLOOR = 120, MIN_OK = 100;

  var NAME2KEY = {};
  Object.keys(F).forEach(function (k) { NAME2KEY[F[k].n] = k; });

  function cals(name, g) { var k = NAME2KEY[name]; if (!k) return [0, 0]; return [F[k].c * g / 100, F[k].p * g / 100]; }
  function r5(x) { return Math.round(x / 5) * 5; }

  function parseItem(txt) {
    var m = txt.match(/^(.*?)\s*(\d+)\s*جم\s*$/);
    if (m) return { name: m[1].trim(), g: +m[2] };
    return { name: txt.trim(), g: 0 };
  }

  function pickMain(slot, used) {
    var pool = S[slot] && S[slot].P; if (!pool || !pool.length) return null;
    var tries = 0;
    while (tries++ < 60) {
      var k = pool[Math.floor(Math.random() * pool.length)];
      var n = F[k] && F[k].n;
      if (n && !used[n]) return { name: n, key: k };
    }
    return null;
  }

  function fixWeek() {
    var wk = document.getElementById('wk');
    if (!wk) return;
    var dets = [].slice.call(wk.querySelectorAll('details'));
    if (!dets.length) return;

    var days = [], shopSummary = null, shopUL = null;
    dets.forEach(function (d) {
      var sum = d.querySelector('summary');
      var ul = d.querySelector('ul');
      if (!ul) return;
      if (/مشتريات/.test((sum && sum.textContent) || '')) { shopSummary = sum ? sum.innerHTML : 'قايمة مشتريات الأسبوع'; shopUL = ul; return; }
      var label = ((sum && sum.firstChild && sum.firstChild.textContent) || '').trim();
      var meals = [];
      [].slice.call(ul.children).forEach(function (li) {
        var b = li.querySelector('b');
        var tag = b ? b.textContent.replace(':', '').trim() : '';
        var rest = li.textContent.replace(b ? b.textContent : '', '').trim();
        var items = rest.split('+').map(function (s) { return s.trim(); }).filter(Boolean).map(parseItem);
        meals.push({ tag: tag, items: items });
      });
      days.push({ label: label, meals: meals });
    });
    if (!days.length) return;

    var usedMain = {}, vi = 0, lastVeg = '';
    days.forEach(function (day) {
      day.meals.forEach(function (m) {
        var slot = /فطار/.test(m.tag) ? 'b' : /غدا/.test(m.tag) ? 'l' : /سناك/.test(m.tag) ? 's' : /عشا/.test(m.tag) ? 'd' : '';
        m.items.forEach(function (it, i) {
          if (!it.g) return;
          if (i === 0 && (slot === 'l' || slot === 'd') && it.g < MIN_OK) it.g = FLOOR;
          if (i === 0 && it.name) {
            if (usedMain[it.name]) {
              var alt = pickMain(slot, usedMain);
              if (alt) { it.name = alt.name; if (it.g < MIN_OK) it.g = FLOOR; }
            }
            usedMain[it.name] = 1;
          }
          if (i > 0 && it.name === 'سلطة خضار') {
            var v = VEGS[vi++ % VEGS.length];
            if (v === lastVeg) v = VEGS[vi++ % VEGS.length];
            it.name = v; lastVeg = v;
          }
        });
      });
    });

    var html = '', shop = {};
    days.forEach(function (day) {
      var c = 0, p = 0;
      var lis = day.meals.map(function (m) {
        var parts = m.items.map(function (it) {
          var cp = cals(it.name, it.g); c += cp[0]; p += cp[1];
          shop[it.name] = (shop[it.name] || 0) + it.g;
          return it.name + ' ' + it.g + ' جم';
        });
        return '<li><b>' + m.tag + ':</b> ' + parts.join(' + ') + '</li>';
      }).join('');
      html += '<details class="sub-d"><summary>' + day.label +
        ' <small style="color:var(--mute);font-weight:500">' + Math.round(c) + ' سعر · ' + Math.round(p) + ' ج بروتين</small></summary><ul>' + lis + '</ul></details>';
    });

    var names = Object.keys(shop).sort();
    var shopLis = names.map(function (n) { return '<li>' + n + ': ' + r5(shop[n]) + ' جم</li>'; }).join('');
    html += '<details class="sub-d"><summary>' + (shopSummary || 'قايمة مشتريات الأسبوع') + '</summary><ul>' + shopLis + '</ul></details>';
    wk.innerHTML = html;
  }

  var _weekGen = weekGen;
  weekGen = function () {
    var r = _weekGen.apply(this, arguments);
    try { fixWeek(); } catch (e) { }
    return r;
  };
})();
