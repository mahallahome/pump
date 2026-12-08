/* v96-mealphoto.js — photo of a meal -> estimate (PRO). Lives inside the quick-log screen (v94).
   The photo is shrunk on the phone, sent to the app's server function, and not stored.
   The server only names the dishes and guesses grams. Calories come from our own food database,
   and the member edits everything before it is logged. */
(function () {
  'use strict';
  if (window.__pumpMP) return; window.__pumpMP = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }
  var NOTE_KEY = 'pump_mp_ok_v1', busy = false, items = [];

  function tok() {
    try { if (typeof pwTok === 'function') return Promise.resolve(pwTok()); } catch (e) {}
    try { var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); if (s && s.t) return Promise.resolve(s.t); } catch (e) {}
    return Promise.resolve(null);
  }
  function box() { return document.getElementById('qaPhoto'); }
  function say(html) { var b = box(); if (b) b.innerHTML = html; }
  function err(m) { say('<div class="qa-e">' + m + '</div>' + btn()); wire(); }

  function btn() {
    return '<button class="qa-add" id="mpGo" type="button" style="width:100%;margin-bottom:6px">📷 ' + T('صوّر أكلتك', 'Photo of your meal') + ' · PRO</button>'
      + '<div class="qa-k" style="margin-bottom:12px">' + T('تقدير تقريبي. الصورة بتتبعت للتحليل ومبتتخزنش.', 'Rough estimate. The photo is sent for analysis and not stored.') + '</div>';
  }

  function shrink(file) {
    /* read through a data: URL — the app's CSP allows img-src data: but not blob: */
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onerror = function () { no(new Error('read')); };
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var m = 800, r = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.round(img.width * r) || 1; c.height = Math.round(img.height * r) || 1;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          var d = c.toDataURL('image/jpeg', 0.7); ok(d.split(',')[1]);
        };
        img.onerror = function () { no(new Error('img')); };
        img.src = String(fr.result);
      };
      fr.readAsDataURL(file);
    });
  }

  function opts(name) {
    var q = window.__qa; if (!q) return [];
    var res = q.search(name) || [];
    return res.slice(0, 6);
  }
  function itemName(it) { return it.o[it.pick] || null; }

  function show(list) {
    var q = window.__qa;
    items = list.map(function (x, i) {
      var ar = x.name_ar || x.name_en || '';
      /* English mode never shows an Arabic name: an entry with no English name is dropped */
      var o = opts(ar).filter(function (r) { return !EN() || r.en; });
      var n = q ? q.norm(ar) : '', pick = -1, exact = false, j;
      for (j = 0; j < o.length; j++) if (q && q.norm(o[j].n) === n) { pick = j; exact = true; break; }
      if (pick < 0) for (j = 0; j < o.length; j++) {
        var rn = q ? q.norm(o[j].n) : '';
        if (rn && rn.length <= n.length + 6 && (rn.indexOf(n) === 0 || n.indexOf(rn) === 0)) { pick = j; break; }
      }
      if (pick < 0) {
        /* still pre-fill the closest dish so the member only has to confirm it, but leave it off */
        var bl = 1e9;
        for (j = 0; j < o.length; j++) {
          var rr = q ? q.norm(o[j].n) : '';
          if (rr.indexOf(n) > -1 && rr.length < bl) { pick = j; bl = rr.length; }
        }
      }
      var nm = EN() ? (x.name_en || ar) : ar;
      if (EN() && nm) nm = nm.charAt(0).toUpperCase() + nm.slice(1).toLowerCase();
      return { n: nm, g: x.grams, o: o, pick: pick, on: i === 0 && exact };
    });
    draw();
  }
  function totals() {
    var c = 0, p = 0;
    items.forEach(function (it) {
      var m = itemName(it);
      if (it.on && m) { c += m.c100 * it.g / 100; p += m.p100 * it.g / 100; }
    });
    return [Math.round(c), Math.round(p * 10) / 10];
  }
  function kcal(it) { var m = itemName(it); return m ? Math.round(m.c100 * it.g / 100) : null; }

  function draw() {
    var t = totals();
    say('<div class="qa-sec" style="margin-top:0">' + T('الأكلة اللي ظهرت في الصورة', 'What showed up in the photo') + '</div>'
      + items.map(function (it, i) {
        return '<div class="qa-i"><div class="qa-n"><label><input type="checkbox" data-i="' + i + '" class="mpC" style="width:auto;min-height:0" ' + (it.on ? 'checked' : '') + (it.pick > -1 ? '' : ' disabled') + '> ' + it.n + '</label></div>'
          + '<div class="qa-r"><input type="number" inputmode="numeric" min="10" max="1500" value="' + it.g + '" data-i="' + i + '" class="mpG"><span class="qa-k">' + T('جرام', 'grams') + '</span><span class="qa-k" id="mpK' + i + '">' + (kcal(it) === null ? '' : kcal(it) + ' ' + T('سعر', 'kcal')) + '</span></div>'
          + '<select class="mpS" data-i="' + i + '" style="width:100%;margin:4px 0 2px;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:13px">'
          + it.o.map(function (r, j) { return '<option value="' + j + '"' + (j === it.pick ? ' selected' : '') + '>' + (EN() ? (r.en || r.n) : r.n) + ' · ' + Math.round(r.c100) + ' ' + T('سعر', 'kcal') + '</option>'; }).join('')
          + '<option value="-1"' + (it.pick > -1 ? '' : ' selected') + '>' + T('مش في قاعدة الأكل — اكتبه بإيدك', 'Not in the food list — enter it by hand') + '</option>'
          + '</select></div>';
      }).join('')
      + '<div class="qa-k" style="margin:4px 0 8px">' + T('الاسم والجرامات تخمين من صورة، والسعرات محسوبة من قاعدة أكلنا (الأرقام في القايمة لكل ١٠٠ جم). الصنف الأول متفعّل بس لأن الطبق الرئيسي غالباً فيه الباقي. صحّح الاسم من القايمة وعدّل الجرامات.', 'The name and grams are guesses from a photo; calories come from our own food list. Only the first item is on, since the main dish often includes the rest. Fix the name from the list and edit grams.') + '</div>'
      + '<button class="qa-add" id="mpAdd" type="button" style="width:100%">' + T('ضيف لليوم', 'Add to today') + ' · <span id="mpT">' + t[0] + '</span> ' + T('سعر', 'kcal') + '</button>'
      + '<button class="qa-x" id="mpAgain" type="button" style="width:100%;margin:8px 0 14px;border-radius:12px;height:44px">' + T('صوّر تاني', 'Retake') + '</button>');
    var b = box();
    b.querySelectorAll('.mpC').forEach(function (e) { e.onchange = function () { items[+e.getAttribute('data-i')].on = e.checked; upd(); }; });
    b.querySelectorAll('.mpG').forEach(function (e) { e.oninput = function () { var i = +e.getAttribute('data-i'); items[i].g = Math.max(0, +e.value || 0); upd(); }; });
    b.querySelectorAll('.mpS').forEach(function (e) {
      e.onchange = function () {
        var i = +e.getAttribute('data-i'), v = +e.value;
        items[i].pick = v;
        var c = b.querySelectorAll('.mpC')[i];
        if (v < 0) { items[i].on = false; if (c) { c.checked = false; c.disabled = true; } }
        else if (c) c.disabled = false;
        upd();
      };
    });
    document.getElementById('mpAdd').onclick = function () {
      var t2 = totals(); if (t2[0] < 10) { window.__qa.toast(T('فعّل صنف الأول', 'Turn on an item first')); return; }
      if (items.some(function (it) { return it.on && (it.g < 10 || it.g > 1500); })) { window.__qa.toast(T('الجرامات من 10 لـ 1500', 'Grams: 10 to 1500')); return; }
      window.__qa.toast(window.__qa.add(t2[0], t2[1]) ? T('اتضافت ✓', 'Added ✓') : T('مش قادر أضيف', 'Could not add'));
      say(btn()); wire();
    };
    document.getElementById('mpAgain').onclick = function () { say(btn()); wire(); };
  }
  function upd() {
    var e = document.getElementById('mpT'); if (e) e.textContent = totals()[0];
    items.forEach(function (it, i) { var k = document.getElementById('mpK' + i); if (k) k.textContent = kcal(it) === null ? '' : kcal(it) + ' ' + T('سعر', 'kcal'); });
  }

  function send(b64) {
    say('<div class="qa-e">' + T('بحلّل الصورة… ممكن ياخد ثواني', 'Analysing the photo… may take a few seconds') + '</div>');
    var cfg = (typeof GCFG !== 'undefined') ? GCFG : null;
    if (!cfg || !cfg.url) { err(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.')); busy = false; return; }
    tok().then(function (t) {
      if (!t) { err(T('سجّل دخولك الأول.', 'Please sign in first.')); busy = false; return; }
      return fetch(cfg.url + '/functions/v1/meal-photo', {
        method: 'POST',
        headers: { 'apikey': cfg.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ img: b64, mime: 'image/jpeg' })
      }).then(function (r) {
        busy = false;
        if (r.status === 401) return err(T('سجّل دخولك الأول.', 'Please sign in first.'));
        if (r.status === 402) return err(T('وصلت للحد اليومي للصور أو الميزة للمشتركين بس.', 'Daily photo limit reached, or this is for subscribers only.'));
        if (r.status === 429) return err(T('الخدمة مشغولة دلوقتي. جرّب كمان شوية. ماتحسبتش عليك.', 'The service is busy. Try again soon. It did not count against you.'));
        if (!r.ok) return err(T('حصلت مشكلة. جرّب تاني.', 'Something went wrong. Try again.'));
        return r.json().then(function (j) {
          if (j.not_food || !j.items || !j.items.length) return err(T('مش شايف أكل في الصورة. جرّب صورة أوضح.', 'No food seen in the photo. Try a clearer one.'));
          show(j.items);
        });
      });
    }).catch(function () { busy = false; err(T('مفيش اتصال. جرّب تاني.', 'No connection. Try again.')); });
  }

  function pick() {
    if (busy) return;
    if (!isPro()) { var o = document.getElementById('qa'); if (o) o.classList.remove('on'); document.body.style.overflow = ''; if (typeof tab === 'function') tab(18); return; }
    var go = function () {
      var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.setAttribute('capture', 'environment');
      f.onchange = function () {
        var file = f.files && f.files[0]; if (!file) return;
        busy = true; say('<div class="qa-e">' + T('بجهّز الصورة…', 'Preparing the photo…') + '</div>');
        shrink(file).then(send).catch(function () { busy = false; err(T('الصورة مش مفهومة. جرّب تاني.', 'Could not read that photo. Try again.')); });
      };
      f.click();
    };
    var ok = false; try { ok = localStorage.getItem(NOTE_KEY) === '1'; } catch (e) {}
    if (ok) { go(); return; }
    var msg = T('الصورة هتتبعت لسيرفر التطبيق وبعدها لخدمة Gemini من جوجل عشان تقدّر الأكلة. مبتتخزنش عندنا. الخدمة مجانية من جوجل، فممكن تستخدم الصور لتحسين منتجاتها. متصوّرش وشّك ولا ورق فيه بياناتك. موافق؟', 'The photo is sent to the app server and then to Google Gemini to estimate the meal. We do not store it. This is Google\'s free service, so Google may use photos to improve its products. Do not photograph your face or papers with your details. OK?');
    if (window.confirm(msg)) { try { localStorage.setItem(NOTE_KEY, '1'); } catch (e) {} go(); }
  }
  function wire() { var g = document.getElementById('mpGo'); if (g) g.onclick = pick; }

  function mount() {
    if (document.getElementById('qaPhoto')) return;
    var qb = document.querySelector('#qa .qa-b'); if (!qb) return;
    var d = document.createElement('div'); d.id = 'qaPhoto'; d.innerHTML = btn();
    qb.insertBefore(d, qb.firstChild); wire();
  }
  var tries = 0, iv = setInterval(function () { mount(); if (document.getElementById('qaPhoto') || ++tries > 40) clearInterval(iv); }, 500);
})();
