(function () {
  'use strict';
  var panel = document.getElementById('p251account');
  if (!panel) return;
  function tr(ar,en) { return document.documentElement.lang==='en' || window.LANG==='en' ? en : ar; }
  function signed(){ return typeof window.pwSess==='function' && !!window.pwSess(); }
  function status(msg){var e=panel.querySelector('#p251status');e.hidden=!msg;e.textContent=msg||'';}
  function sync() {
    var active=signed();
    function label(sel,value){var e=panel.querySelector(sel);if(e.textContent!==value)e.textContent=value;}
    label('#p251head',active ? tr('الاشتراك وتفعيل الكود','Subscription and activation code') : tr('حسابك واشتراكك','Your account and subscription'));
    label('#p251sign',tr('سجّل دخول','Sign in'));label('#p251new',tr('اعمل حساب','Create account'));label('#p251code',tr('كود التفعيل','Activation code'));
    panel.querySelector('#p251sign').hidden=active;
    panel.querySelector('#p251new').hidden=active;
    panel.querySelector('#p251code').hidden=!!window.PRO;
    label('#p256out',tr('تسجيل الخروج','Sign out'));
    panel.querySelector('#p256out').hidden=!active;
  }
  window.pumpOpenAccount251=function(){
    tab(6); bMore(1); sync(); status('');
    requestAnimationFrame(function(){panel.scrollIntoView({block:'start',behavior:'instant'});panel.focus({preventScroll:true});});
  };
  function jump(type) {
    var sec=panel.parentElement;
    if(type==='code'){
      var btn=sec.querySelector('.v92lnk');
      if(btn && typeof window.v92Code==='function') window.v92Code(btn);
      var input=sec.querySelector('.v92in');
      if(input){input.scrollIntoView({block:'center',behavior:'instant'});input.focus({preventScroll:true});return;}
    } else {
      var email=sec.querySelector('.pwph, input.pwe:not([type=hidden])');
      var action=sec.querySelector('[onclick="pwAuth(this,'+(type==='new'?1:0)+')"]');
      if(email && action && action.getClientRects().length){
        action.scrollIntoView({block:'center',behavior:'instant'});
        email.focus({preventScroll:true});
        return;
      }
      /* the form can be hidden behind a PRO state left in the browser while there is no
         session: the session is the truth, so drop the cached plan and try once more */
      if(!signed() && !jump.tried){
        jump.tried=1;
        try{ localStorage.removeItem('pump_pro_v'); }catch(e){}
        try{ window.PRO=false; if(typeof applyPro==='function') applyPro(); }catch(e){}
        sync();
        setTimeout(function(){ jump.tried=0; jump(type); },300);
        return;
      }
    }
    status(tr('الخيار ده مش متاح دلوقتي. جرّب تفتح صفحة الاشتراك تاني.', 'This option is unavailable right now. Try opening the subscription screen again.'));
  }
  panel.querySelector('#p251sign').onclick=function(){jump('sign');};
  panel.querySelector('#p251new').onclick=function(){jump('new');};
  panel.querySelector('#p251code').onclick=function(){jump('code');};
  panel.querySelector('#p256out').onclick=function(){if(signed()&&typeof window.pwOut==='function') window.pwOut();sync();};
  sync();
  if(window.MutationObserver){
    var p=panel.parentElement.querySelector('.paywall');
    if(p)new MutationObserver(sync).observe(p,{childList:true});
  }
})();
