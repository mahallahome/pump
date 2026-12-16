/* v144-redesign.js — واجهة أشد: كارت تمرين النهارده أول حاجة في الرئيسية */
(function () {
  'use strict';
  var CSS = ''
    + '.rd-hero{position:relative;overflow:hidden;padding:16px 16px 14px;border-radius:20px;'
    + 'background:linear-gradient(160deg,rgba(226,178,78,.15),rgba(226,178,78,.03) 46%),#101010;'
    + 'border:1px solid rgba(226,178,78,.34);box-shadow:0 10px 30px rgba(0,0,0,.45)}'
    + '.rd-hero:before{content:"";position:absolute;top:0;left:0;height:3px;width:100%;'
    + 'background:linear-gradient(90deg,#e2b24e,rgba(226,178,78,0))}'
    + '.rd-eyebrow{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#e2b24e}'
    + '.rd-dot{width:7px;height:7px;border-radius:50%;background:#e2b24e;box-shadow:0 0 0 4px rgba(226,178,78,.18)}'
    + '.rd-title{font-size:25px;line-height:1.15;font-weight:800;color:#fff;margin:9px 0 8px}'
    + '.rd-chips{display:flex;flex-wrap:wrap;gap:6px}'
    + '.rd-chip{font-size:11px;padding:5px 10px;border-radius:999px;color:#e8d7ab;'
    + 'background:rgba(226,178,78,.10);border:1px solid rgba(226,178,78,.28)}'
    + '.rd-time{margin:9px 0 0;font-size:12px;color:#8d8d8d}'
    + '.rd-start{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin:14px 0 0;'
    + 'padding:19px 16px;border:0;border-radius:16px;background:linear-gradient(180deg,#f0c25c,#dca93c);'
    + 'color:#141005;font-size:19px;font-weight:900;cursor:pointer;'
    + 'box-shadow:0 10px 24px rgba(226,178,78,.28),0 1px 0 rgba(255,255,255,.35) inset}'
    + '.rd-start:active{transform:translateY(1px)}'
    + '.rd-coach{width:100%;margin:10px 0 0;padding:13px 16px;border-radius:14px;cursor:pointer;'
    + 'background:rgba(255,255,255,.03);border:1px solid rgba(226,178,78,.4);color:#e2b24e;'
    + 'font-size:15px;font-weight:700}'
    + '.rd-strip{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;'
    + 'margin:12px 0 0;padding:10px 12px;border-radius:12px;cursor:pointer;text-align:center;'
    + 'background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}'
    + '.rd-strip div{flex:1;font-size:11px;color:#9a9a9a;line-height:1.35}'
    + '.rd-strip b{display:block;font-size:14px;color:#fff;font-weight:800}'
    + '.rd-strip span.sep{flex:0;width:1px;height:24px;background:rgba(255,255,255,.09)}';

  function style() {
    if (document.getElementById('rdCss')) return;
    var s = document.createElement('style');
    s.id = 'rdCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var SPLIT_AR = { A: 'أبر', B: 'لور', push: 'دفع', pull: 'سحب', legs: 'أرجل', up: 'أبر', low: 'لور' };
  var EX_MG = {
    bench: 'صدر', incdb: 'صدر', dbpress: 'صدر', flyei: 'صدر', incline: 'صدر', mchest: 'صدر',
    row: 'ظهر', dbrow: 'ظهر', dead: 'ظهر', rowi: 'ظهر', csr: 'ظهر', mrow: 'ظهر',
    squat: 'أرجل', goblet: 'أرجل', rdl: 'أرجل', lunge: 'أرجل', dbcalf: 'أرجل', lungeD: 'أرجل',
    ohp: 'كتف', lraise: 'كتف', mlat: 'كتف', fraise: 'كتف',
    curl: 'باي', curli: 'باي', ccurl: 'باي', mcurl: 'باي',
    tri: 'تراي', skull: 'تراي', cpd: 'تراي',
    mcrunch: 'بطن', roll: 'بطن', cabd: 'بطن'
  };

  function L(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  var MG_EN = { 'صدر': 'Chest', 'ظهر': 'Back', 'كتف': 'Shoulders', 'باي': 'Biceps', 'تراي': 'Triceps', 'أرجل': 'Legs', 'بطن': 'Core' };

  function byId(id) {
    var EX = window.EX, EXK = window.EXK;
    if (!EX || !EXK) return null;
    for (var i = 0; i < EX.length; i++) if (EXK[i] === id) return EX[i];
    return null;
  }

  function splitKey() {
    var v7 = document.getElementById('v7');
    var txt = v7 ? (v7.innerText || '') : '';
    var m = txt.match(/يوم\s*\d+\s*:\s*([^\n]{2,12})/);
    if (m) {
      var lab = m[1].trim();
      for (var k in SPLIT_AR) if (SPLIT_AR[k] === lab) return k;
    }
    var today = (function () { try { return String(window.today()); } catch (e) { return ''; } })();
    var keys = Object.keys(SPLIT_AR);
    var idx = 0;
    try { var d = new Date(today + 'T00:00:00'); idx = d.getDay() % 2; } catch (e) {}
    return ['up', 'low'][idx] || 'up';
  }

  function session() {
    var D = window.DAYS;
    if (D) {
      var key = splitKey();
      var ids = D[key] || D.up || null;
      if (ids && ids.length) {
        var names = [], mus = [];
        ids.forEach(function (id) {
          var e = byId(id);
          if (e) names.push(String(e[0]));
          var mg = EX_MG[id];
          if (mg && mus.indexOf(mg) < 0) mus.push(mg);
        });
        var tabMus = '';
        var v7t = document.getElementById('v7');
        if (v7t) {
          var ln = (v7t.innerText || '').split('\n').map(function (x) { return x.trim(); });
          for (var q = 0; q < ln.length; q++) if (/\+/.test(ln[q]) && !/×/.test(ln[q]) && ln[q].length < 60) { tabMus = ln[q]; break; }
        }
        return {
          name: names[0] || '', muscles: mus.slice(0, 4).join(' + '),
          count: ids.length, label: SPLIT_AR[key] || ''
        };
      }
    }
    var v7 = document.getElementById('v7');
    if (!v7) return null;
    var txt = v7.innerText || '';
    var lines = txt.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var count = (txt.match(/شاهد الحركة/g) || []).length;
    var name = '', muscles = '';
    for (var i = 0; i < lines.length; i++) {
      if (/\+/.test(lines[i]) && !/×/.test(lines[i]) && lines[i].length < 60) { muscles = lines[i]; name = lines[i - 1] || ''; break; }
    }
    return { name: name, muscles: muscles, count: count };
  }

  function nums() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.textContent.trim() : ''; };
    var sub = g('dsub'); // الهدف: 2540 سعر · 164 جم بروتين · 8 كوب مياه
    var m = sub.match(/([\d.,]+)\s*سعر.*?([\d.,]+)\s*جم\s*بروتين.*?([\d.,]+)\s*كوب/);
    return {
      c: g('rv_c'), p: g('rv_p'), w: g('rv_w'),
      gc: m ? m[1] : '', gp: m ? m[2] : '', gw: m ? m[3] : ''
    };
  }

  function startSession() {
    var v7 = document.getElementById('v7');
    if (v7) {
      var el = [].slice.call(v7.querySelectorAll('*')).filter(function (e) {
        return e.children.length === 0 && /ابدأ التمرين المباشر/.test(e.textContent || '');
      })[0];
      if (el) { el.click(); return; }
    }
    try { tab(7); } catch (e) {}
  }

  function build() {
    var v1 = document.getElementById('v1');
    if (!v1) return;
    var s = session() || { name: '', muscles: '', count: 0 };
    var n = nums();
    var el = document.getElementById('rdHero');
    if (!el) {
      el = document.createElement('div');
      el.id = 'rdHero';
      el.className = 'card rd-hero';
      el.innerHTML = '<div class="rd-eyebrow"><span class="rd-dot"></span><span id="rdEyebrow"></span></div>'
        + '<div class="rd-title" id="rdName"></div>'
        + '<div class="rd-chips" id="rdChips"></div>'
        + '<p class="rd-time" id="rdTime"></p>'
        + '<button class="rd-start" id="rdStart" type="button"></button>'
        + '<button class="rd-coach" id="rdCoach" type="button"></button>'
        + '<div class="rd-strip" id="rdStrip"></div>';
      el.querySelector('#rdStart').addEventListener('click', startSession);
      el.querySelector('#rdCoach').addEventListener('click', function () { try { pumpAssist(); } catch (e) {} });
      el.querySelector('#rdStrip').addEventListener('click', function () {
        var dash = v1.querySelector('.card.dash') || document.querySelector('#v1 .dash');
        if (dash) { try { dash.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { dash.scrollIntoView(); } }
      });
    }
    var eb = el.querySelector('#rdEyebrow');
    var ebTxt = L('تمرين النهارده', "Today's workout");
    if (eb && eb.textContent !== ebTxt) eb.textContent = ebTxt;
    var sb = el.querySelector('#rdStart');
    var sbHtml = L('ابدأ التمرين', 'Start workout') + ' <span aria-hidden="true">▶</span>';
    if (sb && sb.innerHTML !== sbHtml) sb.innerHTML = sbHtml;
    var cb = el.querySelector('#rdCoach');
    var cbTxt = L('اسأل مساعد التمرين', 'Ask the training assistant');
    if (cb && cb.textContent !== cbTxt) cb.textContent = cbTxt;

    var name = s.name || L('تمرين النهارده', "Today's workout");
    var nm = el.querySelector('#rdName');
    if (nm.textContent !== name) nm.textContent = name;

    var chips = el.querySelector('#rdChips');
    var parts = (s.muscles || '').split('+').map(function (x) { return x.trim(); }).filter(Boolean);
    var chipHtml = parts.map(function (p) { return '<span class="rd-chip">' + L(p, MG_EN[p] || p) + '</span>'; }).join('');
    if (chips.innerHTML !== chipHtml) chips.innerHTML = chipHtml;

    var mins = Math.max(20, (s.count || 4) * 8);
    var timeTxt = (s.count ? L(s.count + ' تمارين', s.count + ' exercises') : '') + (s.count ? ' · ' : '')
      + L('حوالي ' + mins + ' دقيقة', 'about ' + mins + ' min');
    var t = el.querySelector('#rdTime');
    if (t.textContent !== timeTxt) t.textContent = timeTxt;

    var strip = el.querySelector('#rdStrip');
    var stripHtml = '<div><b>' + (n.c || '0') + '</b>' + L('سعرات', 'Calories') + '</div><span class="sep"></span>'
      + '<div><b>' + (n.p || '0') + '</b>' + L('بروتين جم', 'Protein g') + '</div><span class="sep"></span>'
      + '<div><b>' + (n.w || '0') + '</b>' + L('كوب مياه', 'Water cups') + '</div>';
    if (strip.innerHTML !== stripHtml) strip.innerHTML = stripHtml;

    if (v1.firstElementChild !== el) v1.insertBefore(el, v1.firstElementChild);
  }

  function boot() {
    style();
    /* build the workout tab once, silently, so the hero can read today's session */
    setTimeout(function () {
      try { if (window.wkDraw) window.wkDraw(); } catch (e) {}
      try { tab(7); tab(1); } catch (e) {}
      build();
    }, 700);
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      build();
      if (tries > 120) clearInterval(iv);
    }, 500);
    document.addEventListener('click', function () { setTimeout(build, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
