(function () {
  'use strict';
  var trigger = document.getElementById('p246invite');
  if (!trigger) return;
  trigger.addEventListener('click', function () {
    var en = (typeof LANG !== 'undefined' && LANG === 'en') || document.documentElement.lang === 'en';
    var words = en ? ['Invite friends','Invitation text','Copy','Share','Done','Link copied','Copy was blocked. Select and copy the text.','Sharing did not open. You can still copy the text.']
                   : ['دعوة الأصدقاء','نص الدعوة','انسخ','مشاركة','تمام','اللينك اتنسخ','النسخ متاح يدويًا: حدد النص وانسخه.','المشاركة ما فتحتش. تقدر تنسخ النص.'];
    var d = document.createElement('dialog');
    d.style.cssText = 'width:min(420px,calc(100% - 32px));box-sizing:border-box;margin:auto;padding:18px;border:1px solid #6f5d38;border-radius:18px;background:#1b1b1e;color:#f2f0ec;';
    d.id = 'p246dialog'; d.dir = en ? 'ltr' : 'rtl';
    var h = document.createElement('h2'); h.id = 'p246title'; h.style.cssText = 'font-size:18px;margin:0 0 12px'; h.textContent = words[0];
    d.setAttribute('aria-labelledby', h.id); d.appendChild(h);
    var ta = document.createElement('textarea'); ta.readOnly = true; ta.rows = 4; ta.dir = d.dir;
    ta.setAttribute('aria-label',words[1]);
    ta.style.cssText = 'box-sizing:border-box;width:100%;resize:none;background:#111;color:#f2f0ec;border:1px solid #555;border-radius:10px;padding:10px;font:inherit';
    ta.value = (en ? 'Try Pump: workouts, food, and your plan in one place.' : 'جرّب بمب: تمرينك وأكلك وخطتك في مكان واحد.') + '\nhttps://pump-app.pages.dev';
    d.appendChild(ta);
    var status = document.createElement('p'); status.id = 'p246status'; status.setAttribute('role','status'); status.style.cssText = 'min-height:24px;margin:6px 0;color:#f0d79a;font-weight:700'; d.appendChild(status);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap'; d.appendChild(row);
    function button(label, action, primary) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.className = primary ? 'btn' : 'btn out'; b.style.cssText = 'flex:1;min-height:42px';
      b.addEventListener('click', action); row.appendChild(b); return b;
    }
    var copy = button(words[2], async function () {
      status.textContent = '';
      try { await navigator.clipboard.writeText(ta.value); status.textContent = words[5]; }
      catch (e) { ta.focus(); ta.select(); status.textContent = words[6]; }
    }, true); copy.id = 'p246copy';
    if (typeof navigator.share === 'function') button(words[3], async function () {
      try { await navigator.share({ title: 'Pump', text: ta.value }); }
      catch (e) { if (e.name !== 'AbortError') status.textContent = words[7]; }
    });
    button(words[4], function () { d.close(); });
    d.addEventListener('close', function () { d.remove(); trigger.focus(); });
    document.body.appendChild(d); d.showModal(); copy.focus();
  });
})();
