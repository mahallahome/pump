/* v70-trust.js — trust blocks on the About screen: who is behind the app and why it exists,
   plus a reviews section that only ever shows real, hand-added reviews (never invented ones).

   To publish a real review later, add one line to PUMP_REVIEWS below:
     { n: 'اسم صاحب الرأي', t: 'نص الرأي زي ما قاله', d: '2026-12' }
   Nothing is generated, translated or filled in by the app. */
(function () {
  'use strict';
  if (window.__pumpTrust) return; window.__pumpTrust = 1;

  /* real reviews only. Empty = the section says so, plainly. */
  window.PUMP_REVIEWS = window.PUMP_REVIEWS || [];

  var v4 = document.getElementById('v4');
  if (!v4) return;

  var CSS = ''
    + '#tstAbout{border:1px solid var(--line);border-radius:18px;padding:18px 16px;margin-bottom:12px;'
    + 'background:linear-gradient(165deg,color-mix(in srgb,var(--acc) 10%,var(--card)) 0%,var(--card) 60%)}'
    + '#tstAbout h2{margin:0 0 10px;font-size:18px}'
    + '#tstAbout p{margin:0 0 10px;line-height:1.75;color:var(--ink)}'
    + '#tstAbout p:last-child{margin-bottom:0}'
    + '#tstAbout .tst-sig{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--mute);font-weight:700}'
    + '#tstRev{border:1px solid var(--line);border-radius:18px;padding:16px;margin-bottom:12px;background:var(--card)}'
    + '#tstRev h2{margin:0 0 8px;font-size:17px}'
    + '#tstRev .tst-empty{margin:0;color:var(--mute);font-size:13.5px;line-height:1.7}'
    + '#tstRev .tst-i{padding:12px 0;border-top:1px solid var(--line)}'
    + '#tstRev .tst-i:first-of-type{border-top:0;padding-top:2px}'
    + '#tstRev .tst-n{font-weight:800;font-size:14px}'
    + '#tstRev .tst-t{margin:4px 0 0;font-size:14px;line-height:1.7;color:var(--ink)}'
    + '#tstRev .tst-d{font-size:12px;color:var(--mute);margin-top:4px}';

  if (!document.getElementById('tstCss')) {
    var st = document.createElement('style');
    st.id = 'tstCss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var drawnLang = null;

  function render() {
    var EN = false;
    try { EN = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    var lang = EN ? 'en' : 'ar';
    if (drawnLang === lang) return;
    drawnLang = lang;
    function T(ar, en) { return EN ? en : ar; }

    /* ---------- who is behind it, and why ---------- */
    var about = document.getElementById('tstAbout');
    if (!about) {
      about = document.createElement('div');
      about.id = 'tstAbout';
      v4.insertBefore(about, v4.firstChild);
    }
    about.innerHTML = ''
      + '<h2>' + T('من ورا التطبيق', 'Who is behind the app') + '</h2>'
      + '<p>' + T(
        '<b>بمب</b> اتعمل بواسطة <b>محمد المصري</b>، من مصر، لأصحاب الجيم اللي بياكلوا أكل مصري عادي: فول وطعمية وكشري ورز وفراخ، مش وجبات أجنبية مش موجودة هنا.',
        '<b>Pump</b> is built by <b>Mohamed Elmasry</b>, from Egypt, for gym-goers who eat normal Egyptian food: foul, ta\'meya, koshary, rice and chicken, not foreign meals you cannot find here.') + '</p>'
      + '<p>' + T(
        'الفكرة بسيطة: بدل ما تفتح خمس تطبيقات وتطلّع أرقام مش عارف تعمل بيها إيه، التطبيق بيقولك احتياجك بالجرام، ويبني لك خطة أكل من أكل بلدك، وتعدّلها في أي وقت.',
        'The idea is simple: instead of opening five apps and getting numbers you cannot use, the app gives you your needs in grams, builds a food plan from the food you actually eat, and lets you change it whenever you want.') + '</p>'
      + '<p>' + T(
        'وإحنا صريحين في اللي مش بنعمله: مفيش وعود بنتيجة في مدة معيّنة، والأرقام تقديرية. التطبيق مش بديل لدكتور أو أخصائي تغذية، ولو عندك حالة مرضية استشر دكتورك الأول.',
        'And we are straight about what we do not do: no promises of a result in a set time, and the numbers are estimates. The app is not a replacement for a doctor or a dietitian, and if you have a medical condition, ask your doctor first.') + '</p>'
      + '<div class="tst-sig">' + T('محمد المصري · مصر', 'Mohamed Elmasry · Egypt') + '</div>';

    /* ---------- reviews: real ones only ---------- */
    var rev = document.getElementById('tstRev');
    if (!rev) {
      rev = document.createElement('div');
      rev.id = 'tstRev';
      if (about.nextSibling) v4.insertBefore(rev, about.nextSibling);
      else v4.appendChild(rev);
    }
    var rows = (window.PUMP_REVIEWS || []).filter(function (r) { return r && r.t && String(r.t).trim(); });
    var body;
    if (rows.length) {
      body = rows.map(function (r) {
        return '<div class="tst-i">'
          + '<div class="tst-n">' + String(r.n || '').replace(/[<>]/g, '') + '</div>'
          + '<p class="tst-t">' + String(r.t).replace(/[<>]/g, '') + '</p>'
          + (r.d ? '<div class="tst-d">' + String(r.d) + '</div>' : '')
          + '</div>';
      }).join('');
    } else {
      body = '<p class="tst-empty">' + T(
        'لسه مفيش آراء منشورة. القسم ده بيتفتح لما ييجي رأي حقيقي من مستخدم، وبيتنشر زي ما هو — مفيش رأي مكتوب من عندنا.',
        'No reviews published yet. This section opens when a real review comes from a user, and it is published as written — we do not write reviews ourselves.') + '</p>';
    }
    rev.innerHTML = '<h2>' + T('آراء المستخدمين', 'What users say') + '</h2>' + body;
  }

  render();

  /* the language toggle changes LANG after load: redraw when it does */
  try {
    new MutationObserver(function () { render(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
  setInterval(function () { try { render(); } catch (e) {} }, 1500);
})();
