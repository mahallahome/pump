/* v153-bodyfat.js — كارت «نسبة الدهون» (فجوة من قايمة المقارنة: ElCoach بتسأل على نسبة الدهون)
   تقدير بمعادلة البحرية (Navy) من محيط الوسط والرقبة (والأرداف للستات) + الطول والوزن،
   بيتحفظ تاريخه في الجهاز ويوري آخر قياس والفرق والكتلة اللخمة. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpBF) return; window.__pumpBF = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; }

  function prof() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}') || {};
      return g.p || {};
    } catch (e) { return {}; }
  }
  function hist() {
    try { var a = JSON.parse(localStorage.getItem('pump_bf') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function save(a) { try { localStorage.setItem('pump_bf', JSON.stringify(a.slice(-24))); } catch (e) {} }

  function navy(sex, waist, neck, hip, height) {
    if (!waist || !neck || !height) return null;
    if (sex === 'f') {
      if (!hip) return null;
      var v = 1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height);
      return 495 / v - 450;
    }
    var m = 1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height);
    return 495 / m - 450;
  }

  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  var CSS = ''
    + '#pmpBF{margin:12px 0 0!important;padding:14px!important}'
    + '#pmpBF .bfH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pmpBF .bfNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pmpBF .bfGrid{display:flex;gap:8px;flex-wrap:wrap}'
    + '#pmpBF .bfGrid label{flex:1 1 30%;min-width:88px;font-size:11.5px;color:#9d968a;display:block}'
    + '#pmpBF .bfGrid input{width:100%;margin-top:4px;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font-size:14px;font-weight:700}'
    + '#pmpBF .bfBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;'
    + 'background:#e2b24e;color:#141414}'
    + '#pmpBF .bfOut{margin:12px 0 0;font-size:13px;color:#e8e3d5;line-height:1.8}'
    + '#pmpBF .bfOut b{font-size:20px;color:#e2b24e}'
    + '#pmpBF .bfLast{margin:8px 0 0;font-size:11.5px;color:#8d8d8d}';

  function css() {
    if (document.getElementById('pmpBFCss')) return;
    var s = document.createElement('style'); s.id = 'pmpBFCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function outHtml() {
    var h = hist();
    if (!h.length) return '<p class="bfLast">' + T('لسه مفيش قياس محفوظ.', 'No saved measurement yet.') + '</p>';
    var last = h[h.length - 1], prev = h.length > 1 ? h[h.length - 2] : null;
    var p = prof(), w = num(p.w);
    var lean = w ? (w * (1 - last.bf / 100)) : null;
    var diff = prev ? (last.bf - prev.bf) : null;
    var arrow = diff === null ? '' : (diff < -0.05 ? ' ▼' : diff > 0.05 ? ' ▲' : ' =');
    var col = diff === null ? '#e8e3d5' : (diff < -0.05 ? '#5fd98a' : diff > 0.05 ? '#e2704e' : '#9d968a');
    return '<div class="bfOut">' + T('آخر قياس', 'Last reading') + ': <b>' + last.bf.toFixed(1) + '%</b>'
      + (diff === null ? '' : ' <span style="color:' + col + ';font-weight:800">' + arrow + ' ' + Math.abs(diff).toFixed(1) + '%</span>')
      + (lean ? '<br>' + T('الكتلة اللخمة', 'Lean mass') + ': <b>' + lean.toFixed(1) + '</b> ' + T('كجم', 'kg') + ' · ' + T('دهون', 'Fat') + ': ' + (w - lean).toFixed(1) + ' ' + T('كجم', 'kg') : '')
      + '</div><p class="bfLast">' + T('آخر قياس: ', 'Last saved: ') + last.d + (h.length > 1 ? ' · ' + T(h.length + ' قياس محفوظ', h.length + ' readings saved') : '') + '</p>';
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pmpBF'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="bfH">' + T('نسبة الدهون', 'Body fat %') + '</div>'
      + '<p class="bfNote">' + T('تقدير بمعادلة البحرية (Navy) من محيط الوسط والرقبة. مش قياس دقيق زي الجهاز، بس بيوريك الاتجاه.', 'Estimated with the Navy formula from waist and neck. Not as precise as a machine, but it shows the trend.') + '</p>'
      + '<div class="bfGrid">'
      + '<label>' + T('الوسط (سم)', 'Waist (cm)') + '<input id="bfW" type="number" inputmode="decimal" step="0.5"></label>'
      + '<label>' + T('الرقبة (سم)', 'Neck (cm)') + '<input id="bfN" type="number" inputmode="decimal" step="0.5"></label>'
      + '<label>' + T('الأرداف (سم)', 'Hip (cm)') + '<input id="bfH" type="number" inputmode="decimal" step="0.5"></label>'
      + '</div>'
      + '<button class="bfBtn" type="button" id="bfGo">' + T('احسب واحفظ', 'Calculate and save') + '</button>'
      + '<div id="bfRes">' + outHtml() + '</div>';
    d.querySelector('#bfGo').addEventListener('click', function () {
      var p = prof(), sex = (p.sex === 'f') ? 'f' : 'm', hgt = num(p.h);
      var waist = num(d.querySelector('#bfW').value), neck = num(d.querySelector('#bfN').value), hip = num(d.querySelector('#bfH').value);
      var res = d.querySelector('#bfRes');
      if (!hgt) { res.innerHTML = '<p class="bfLast">' + T('محتاج الطول في بياناتك الأول.', 'Your height is needed first.') + '</p>'; return; }
      var bf = navy(sex, waist, neck, hip, hgt);
      if (bf === null || !isFinite(bf) || bf <= 2 || bf > 70) {
        res.innerHTML = '<p class="bfLast">' + T('الأرقام مش مظبوطة — الوسط لازم يكون أكبر من الرقبة، والطول موجود.', 'Check the numbers: waist must be larger than neck, and your height must be set.') + '</p>';
        return;
      }
      var h = hist(); h.push({ d: todayKey(), bf: Math.round(bf * 10) / 10 });
      save(h);
      res.innerHTML = outHtml();
    });
    return d;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = document.getElementById('pmpRec');
    if (!ref || ref.parentNode !== host) ref = document.querySelector('#v7 #lwbtn');
    var box = document.getElementById('pmpBF');
    if (!box) {
      box = card();
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
