/* v164-coach-merge.js — «مساعد التمرين الذكي» مبقاش مدخل لوحده (زي ما محمد وافق)
   الزر اتشال من قايمة «المزيد»، والاقتراحات بقت بتتفتح من جوّه شات «مساعد التمرين».
   إضافة بس: شاشة v19 نفسها ما اتلمستش، ولسه شغالة بنفس الكود. */
(function () {
  'use strict';
  if (window.__pumpCoachMerge) return; window.__pumpCoachMerge = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '#pxMerge{margin:12px 0 0!important;padding:14px!important}'
    + '#pxMerge .mgH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pxMerge .mgN{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pxMerge button{width:100%;padding:13px;border-radius:13px;border:1px solid rgba(226,178,78,.4);'
    + 'background:rgba(226,178,78,.12);color:#e2b24e;font:inherit;font-weight:900}';

  function css() {
    if (document.getElementById('pxMergeCss')) return;
    var s = document.createElement('style'); s.id = 'pxMergeCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function mount() {
    css();
    var v5 = document.getElementById('v5');
    if (!v5) return;
    if (document.getElementById('pxMerge')) return;
    var d = document.createElement('div');
    d.id = 'pxMerge'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="mgH">' + T('اقتراحات مساعد التمرين', 'Your training assistant suggestions') + '</div>'
      + '<p class="mgN">' + T('اقتراحات الوزن والأيام والديلود بقت هنا، جوّه مساعد التمرين — مش صفحة لوحدها.', 'Weight, day and deload suggestions live here inside your training assistant, not as a separate page.') + '</p>'
      + '<button type="button">' + T('شوف الاقتراحات', 'See the suggestions') + '</button>';
    d.querySelector('button').addEventListener('click', function () {
      try { tab(19); } catch (e) {}
    });
    v5.appendChild(d);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 700);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
