/* v106-screens.js — امتداد نظام التصميم على باقي شاشات التطبيق.
   نفس التوكنز اللي في v105-ui.js: أسود فحمي + ذهبي واحد، كروت زجاجية، نفس المسافات.
   الشغل هنا شكل بس: مفيش أي تغيير في الـ ids أو الدوال أو المنطق.
   أهم حاجة: شاشة الاشتراك (الـ paywall) اللي بتظهر في ٦ تابات، وشاشات
   سجلي / تمريني / الدكتور / مساعد التمرين / البروفايل / الإعدادات. */
(function () {
  'use strict';
  if (window.__pumpUI106) return;
  window.__pumpUI106 = 1;

  var CSS = `
/* ============ 1. تنظيم الكروت والعناوين في باقي الشاشات ============ */
main section > .card{margin-bottom:14px!important}
main section > .card > h2,main section > .card > .ch{
  display:block!important;margin:0 0 15px!important;padding:0 0 12px!important;
  border-bottom:1px solid var(--p-hair)!important;
  font-family:var(--p-display)!important;font-size:18px!important;font-weight:800!important;
  letter-spacing:-.4px!important;color:var(--ink)!important;line-height:1.35}
main section > .card > h2::after{display:none!important}
/* الشَرطة الذهبية اللي فوق كل عنوان: نفس الطول والنعومة في كل الشاشات */
#v5 .card h2::before,#v6 .card h2::before,#v7 .card h2::before,#v8 .card h2::before,
#v9 .card h2::before,#v10 .card h2::before,#v2 .card h2::before,#v3 .card h2::before,
main section > .card > h2::before{
  content:""!important;display:block!important;width:30px!important;height:3px!important;
  border-radius:99px!important;margin:0 0 11px!important;
  background:linear-gradient(90deg,var(--p-gold),rgba(233,197,101,0))!important;
  box-shadow:0 0 14px rgba(233,197,101,.35)!important}
main section .card .sub,main section .card > p.note:first-child{margin-top:-4px!important}

/* ============ 2. صفوف الحقول والأزرار ============ */
.card .row{display:flex!important;gap:9px!important;align-items:stretch!important;margin-top:11px!important}
.card .row > input,.card .row > select,.card .row > textarea{
  flex:1 1 auto!important;min-width:0!important;margin-top:0!important;width:auto!important}
.card .row > .btn,.card .row > button{
  flex:0 0 auto!important;margin-top:0!important;align-self:stretch!important;
  min-height:48px!important;padding-inline:22px!important;font-size:14.5px!important;border-radius:14px!important}
.card .grid{gap:10px!important}
.card .chips{gap:7px!important;margin-top:2px!important}

/* ============ 3. الأكورديون ============ */
.acc{overflow:hidden!important}
.acc > summary{padding:15px 16px!important;margin:0!important;list-style:none!important;
  display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;
  cursor:pointer;font-family:var(--p-display)!important;font-size:14.5px!important;font-weight:800!important;
  color:var(--ink)!important;line-height:1.5}
.acc > summary::-webkit-details-marker{display:none!important}
.acc > summary::marker{content:""}
.acc[open] > summary{border-bottom:1px solid var(--p-hair)!important}
.acc > *:not(summary){padding-inline:16px!important}
.acc > *:not(summary):last-child{padding-bottom:16px!important}

/* ============ 4. شاشة الاشتراك (paywall) ============ */
.paywall{border:0!important;background:none!important;box-shadow:none!important;
  padding:0!important;margin:0 0 16px!important;overflow:visible!important}
.paywall::before{display:none!important}
.pw{position:relative;
  background:radial-gradient(120% 62% at 50% -12%,rgba(233,197,101,.17),rgba(233,197,101,0) 62%),
    linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important;
  border:1px solid rgba(233,197,101,.22)!important;border-radius:26px!important;
  padding:26px 17px 20px!important;
  box-shadow:0 44px 84px -52px rgba(0,0,0,1),0 1px 0 rgba(255,255,255,.05) inset!important}
.pwh{text-align:center!important;margin:0 0 18px!important}
.pwh .pwb{display:inline-flex!important;align-items:center!important;gap:6px!important;
  background:linear-gradient(180deg,rgba(233,197,101,.26),rgba(233,197,101,.09))!important;
  border:1px solid rgba(233,197,101,.44)!important;color:var(--p-gold-hi)!important;
  border-radius:999px!important;font-size:9.5px!important;font-weight:800!important;
  letter-spacing:.24em!important;padding:5px 13px 5px 15px!important;margin:0 0 13px!important}
.pwh h2{display:block!important;border:0!important;padding:0!important;margin:0!important;
  font-family:var(--p-display)!important;font-size:35px!important;font-weight:800!important;
  letter-spacing:-1.5px!important;line-height:1!important;color:var(--ink)!important}
.pwh h2::before,.pwh h2::after{display:none!important}
.pwh p{margin:9px 0 0!important;font-size:12.5px!important;font-weight:600!important;
  color:var(--mute)!important;line-height:1.7!important}
.pw > .note{display:block!important;margin:0 0 12px!important;padding:11px 13px!important;
  background:rgba(233,197,101,.10)!important;border:1px solid rgba(233,197,101,.24)!important;
  border-radius:14px!important;font-size:12px!important;font-weight:700!important;
  color:var(--p-gold-hi)!important;text-align:center!important;line-height:1.6}
#v92st:empty{display:none!important}
.v92code{text-align:center!important;margin:0 0 16px!important}
.v92lnk{background:none!important;border:0!important;color:var(--mute)!important;
  font-size:11.5px!important;font-weight:800!important;padding:0 0 2px!important;
  border-bottom:1px dashed rgba(148,160,154,.45)!important;line-height:1.7!important}
ul.pwf{display:block!important;list-style:none!important;margin:0 0 18px!important;padding:0!important;
  border:1px solid var(--p-hair)!important;border-radius:18px!important;
  background:rgba(255,255,255,.022)!important;overflow:hidden!important}
ul.pwf li{display:flex!important;align-items:flex-start!important;gap:10px!important;
  padding:11px 14px!important;border:0!important;border-top:1px solid var(--p-hair)!important;
  font-size:13px!important;font-weight:600!important;line-height:1.65!important;
  color:var(--ink)!important;float:none!important;width:auto!important;margin:0!important}
ul.pwf li:first-child{border-top:0!important}
ul.pwf li::before{content:"✓"!important;flex:0 0 auto!important;display:flex!important;
  align-items:center!important;justify-content:center!important;width:20px!important;height:20px!important;
  margin-top:1px!important;border-radius:50%!important;background:rgba(233,197,101,.13)!important;
  border:1px solid rgba(233,197,101,.42)!important;color:var(--p-gold)!important;
  font-size:10.5px!important;font-weight:800!important;line-height:1!important}

/* --- كروت الأسعار --- */
.pwp{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;
  margin:0 0 18px!important;padding:0!important;direction:rtl}
html[dir=ltr] .pwp{direction:ltr}
.pwp > button{position:relative!important;display:flex!important;flex-direction:column!important;
  align-items:center!important;gap:1px!important;padding:18px 10px 11px!important;
  border-radius:18px!important;background:rgba(255,255,255,.032)!important;
  border:1px solid var(--p-hair2)!important;box-shadow:none!important;text-align:center!important;
  transition:border-color .2s,background .2s}
.pwp > button b{font-family:var(--p-display)!important;font-size:12px!important;font-weight:800!important;
  color:var(--mute)!important;letter-spacing:.04em!important;display:block!important}
.pwp > button .v73pr{display:block!important;margin:3px 0 0!important}
.pwp > button .v73pr strong{font-family:var(--p-display)!important;font-size:27px!important;
  font-weight:800!important;letter-spacing:-1.1px!important;color:var(--ink)!important;
  font-variant-numeric:tabular-nums}
.pwp > button .v73unit{display:block!important;font-size:10px!important;font-weight:700!important;
  color:var(--mute)!important;margin-top:1px!important}
.pwp > button .v73go{display:block!important;width:100%!important;margin-top:12px!important;
  border-radius:12px!important;font-size:12px!important;font-weight:800!important;font-style:normal!important;
  padding:9px 0!important;background:rgba(255,255,255,.06)!important;color:var(--ink)!important;
  border:1px solid var(--p-hair2)!important}
.pwp > button.on{background:radial-gradient(130% 92% at 50% -22%,rgba(233,197,101,.26),rgba(233,197,101,.03) 62%),rgba(255,255,255,.04)!important;
  border-color:rgba(233,197,101,.60)!important;
  box-shadow:0 0 0 1px rgba(233,197,101,.26) inset,0 26px 54px -36px rgba(233,197,101,.9)!important}
.pwp > button.on b{color:var(--p-gold-hi)!important}
.pwp > button.on .v73go{background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;
  color:#191207!important;border:0!important;box-shadow:0 14px 26px -16px rgba(233,197,101,.85)!important}
.v73off{position:absolute!important;top:-9px!important;inset-inline-end:11px!important;
  display:inline-flex!important;align-items:center!important;gap:4px!important;
  background:linear-gradient(180deg,#f8e8ba,#e0bb72)!important;color:#1b1405!important;
  border-radius:999px!important;padding:3px 9px!important;font-size:9.5px!important;
  font-weight:800!important;box-shadow:0 8px 18px -10px rgba(233,197,101,.9)!important}
.v73off .v73offt{font-size:9px!important;font-weight:700!important;opacity:.85}
.v73off .v73offn{font-size:10.5px!important;font-weight:800!important}

/* --- خطوات الدفع --- */
.pws{display:flex!important;align-items:flex-start!important;gap:11px!important;
  padding:14px 0 0!important;margin-top:14px!important;border-top:1px solid var(--p-hair)!important}
.pws > i{flex:0 0 auto!important;width:24px!important;height:24px!important;border-radius:50%!important;
  display:flex!important;align-items:center!important;justify-content:center!important;
  background:rgba(233,197,101,.12)!important;border:1px solid rgba(233,197,101,.42)!important;
  color:var(--p-gold)!important;font-size:11.5px!important;font-weight:800!important;
  font-style:normal!important;margin-top:1px!important;line-height:1!important}
.pws > div{flex:1 1 auto!important;min-width:0!important}
.pws b{display:block!important;font-family:var(--p-display)!important;font-size:13.5px!important;
  font-weight:800!important;color:var(--ink)!important;line-height:1.55!important}
.pws .note{font-size:11.5px!important;margin-top:3px!important}
.pwpay{display:flex!important;align-items:center!important;gap:9px!important;margin-top:10px!important;
  padding:9px 11px!important;background:rgba(255,255,255,.04)!important;
  border:1px solid var(--p-hair)!important;border-radius:13px!important}
.pwpay span{font-size:11px!important;font-weight:700!important;color:var(--mute)!important;flex:0 0 auto}
.pwpay b{flex:1 1 auto!important;font-family:var(--p-body)!important;font-size:13.5px!important;
  font-weight:800!important;color:var(--p-gold-hi)!important;letter-spacing:.08em!important;
  font-variant-numeric:tabular-nums!important;text-align:start!important}
.pwcp{flex:0 0 auto!important;background:rgba(233,197,101,.14)!important;
  border:1px solid rgba(233,197,101,.34)!important;color:var(--p-gold-hi)!important;
  border-radius:10px!important;font-size:11px!important;font-weight:800!important;padding:6px 11px!important}
.pwup{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;
  margin-top:10px!important;padding:17px 12px!important;
  border:1.5px dashed rgba(233,197,101,.34)!important;border-radius:15px!important;
  background:rgba(233,197,101,.05)!important;color:var(--p-gold-hi)!important;
  font-size:12.5px!important;font-weight:800!important;text-align:center!important;line-height:1.5}
.pwup img{max-width:100%!important;border-radius:12px!important;display:block}

/* --- حقول التسجيل جوه الاشتراك --- */
.v73ph{display:flex!important;gap:8px!important;align-items:stretch!important;margin-top:10px!important}
.v73ph .pwcc{flex:0 0 auto!important;width:116px!important;margin-top:0!important;
  font-size:12px!important;padding:12px 9px!important;font-weight:700!important}
.v73ph .pwph{flex:1 1 auto!important;min-width:0!important;margin-top:0!important;
  font-size:12.5px!important;padding:12px 11px!important;font-weight:600!important}
.eyew{display:flex!important;gap:8px!important;align-items:stretch!important;margin-top:9px!important}
.eyew .pwk{flex:1 1 auto!important;min-width:0!important;margin-top:0!important;font-size:13.5px!important}
.eyew .eye{flex:0 0 auto!important;width:46px!important;border-radius:13px!important;
  background:rgba(255,255,255,.05)!important;border:1px solid var(--p-hair2)!important;
  color:var(--mute)!important;display:flex!important;align-items:center!important;justify-content:center!important}
.pws .row{display:flex!important;gap:9px!important;margin-top:11px!important}
.pws .row .btn{flex:1 1 0!important;margin-top:0!important;font-size:14px!important;padding:13px 8px!important}
.pws .pwm{margin-top:8px!important;text-align:center!important}


/* ============ 4b. سجلي / تمريني / تقدمي: عناوين وإحصائيات ============ */
main section > .card > h2{text-align:start!important}
#v9 .stats,#v7 .stats,#v10 .stats{display:grid!important;grid-template-columns:repeat(3,1fr)!important;
  gap:8px!important;margin-top:12px!important}
#v9 .stats > div,#v7 .stats > div,#v10 .stats > div{
  background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important;
  border-radius:16px!important;padding:13px 6px!important;text-align:center!important}
#v9 .stats b,#v7 .stats b,#v10 .stats b{display:block!important;font-size:22px!important;line-height:1!important}
#v9 .stats span,#v7 .stats span,#v10 .stats span{display:block!important;margin-top:5px!important;
  font-size:10.5px!important;font-weight:700!important;color:var(--mute)!important;line-height:1.35!important}
html[data-theme="light"] #v9 .stats > div,html[data-theme="light"] #v7 .stats > div,
html[data-theme="light"] #v10 .stats > div{background:rgba(24,34,28,.04)!important}


/* ============ 4c. محاذاة النص لبداية السطر في كل بلوكات الاشتراك ============ */
.pw li{text-align:start!important;gap:13px!important}
ul.pwf li::before{flex:0 0 20px!important;margin-inline-start:0!important;margin-inline-end:0!important}
.pws > div,.pws b,.pws .note,.pwpay,.pwpay b{text-align:start!important}
.paywall input:not([type="file"]):not([type="hidden"]),.paywall select,.paywall textarea{text-align:start!important}
.v73ph .pwph,.eyew .pwk{height:46px!important;padding-block:0!important}
/* حقول السطر الواحد جوه الكروت: ارتفاع واحد ثابت بدل ما تتمدد */
main section .card .row > input:not([type="file"]):not([type="hidden"]):not([type="checkbox"]){
  height:48px!important;padding-block:0!important;min-height:48px!important}
main section .card .row > select{height:48px!important;min-height:48px!important;padding-block:0!important}


/* ============ 6. سجلي: الحالة الفاضية + ملء الشاشة ============ */
#wlbox{min-height:calc(100vh - 235px)!important;display:flex!important;flex-direction:column!important}
#wlbox > .card{flex:0 0 auto}
#wlbox > .note:last-child{margin-top:auto!important;padding:14px 0 4px!important;font-size:11.5px!important}
#wlbox.wl-empty > .note:last-child{display:none!important}
.wlz{margin-bottom:6px!important}
.wlz{margin:12px 0 0!important;padding:20px 16px 18px!important;text-align:center!important;
  border:1px dashed rgba(233,197,101,.30)!important;border-radius:22px!important;
  background:radial-gradient(120% 80% at 50% -12%,rgba(233,197,101,.13),rgba(233,197,101,0) 62%)!important}
.wlz-i{display:flex!important;align-items:center!important;justify-content:center!important;
  width:60px!important;height:60px!important;margin:0 auto 13px!important;border-radius:50%!important;
  background:radial-gradient(circle at 34% 28%,rgba(233,197,101,.30),rgba(233,197,101,.05) 72%)!important;
  border:1px solid rgba(233,197,101,.40)!important;
  box-shadow:0 20px 44px -24px rgba(233,197,101,.95)!important}
.wlz-i::before{content:""!important;width:32px!important;height:32px!important;
  background:no-repeat center/32px 32px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e9c565' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M4 9v6M7.5 6.5v11M16.5 6.5v11M20 9v6M7.5 12h9'/%3E%3C/svg%3E")!important}
.wlz b{display:block!important;font-family:var(--p-display)!important;font-size:17px!important;
  font-weight:800!important;letter-spacing:-.4px!important;color:var(--ink)!important;margin:0 0 7px!important}
.wlz-s{display:block!important;font-size:12.5px!important;font-weight:600!important;
  line-height:1.75!important;color:var(--mute)!important;max-width:26ch!important;margin:0 auto!important}

/* ============ 7. تمريني: كروت التمارين ============ */
#v7 .grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin-top:12px!important}
#v7 .card.has-an{padding:14px 14px 16px!important}
#v7 .meal-h{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;
  gap:10px!important;margin:0 0 10px!important}
#v7 .meal-h h2{font-size:15.5px!important;margin:0!important;line-height:1.4!important;
  border:0!important;padding:0!important;display:block!important}
#v7 .meal-h h2::before{display:none!important}
#v7 .meal-h .mt{display:block!important;margin-top:4px!important;font-size:10.5px!important;
  font-weight:600!important;color:var(--mute)!important;letter-spacing:0!important}
#v7 .meal-h small{flex:0 0 auto!important;font-size:11px!important;font-weight:800!important;
  color:var(--p-gold-hi)!important;background:rgba(233,197,101,.12)!important;
  border:1px solid rgba(233,197,101,.28)!important;border-radius:999px!important;padding:3px 10px!important;
  white-space:nowrap!important}
#v7 svg.an{width:104px!important;height:118px!important;opacity:.96!important}
#v7 #lwbtn .btn{margin-top:0!important}
#v7 #wex > .card{margin-bottom:12px!important}
html[data-theme="light"] .wlz{background:radial-gradient(120% 80% at 50% -12%,rgba(233,197,101,.26),rgba(233,197,101,0) 62%)!important;
  border-color:rgba(163,120,32,.32)!important}
html[data-theme="light"] .wlz-i{background:radial-gradient(circle at 34% 28%,rgba(233,197,101,.34),rgba(233,197,101,.06) 72%)!important;
  border-color:rgba(163,120,32,.35)!important}


/* ============ 8. الإعدادات والبروفايل: نصوص وأقسام ============ */
main section .card .acc p,main section .card > p{font-size:12.5px!important;line-height:1.85!important;
  color:var(--mute)!important;margin:10px 0 0!important}
main section .card .acc h3{font-family:var(--p-display)!important;font-size:13.5px!important;
  font-weight:800!important;color:var(--ink)!important;margin:16px 0 0!important;letter-spacing:-.2px}
main section .card .acc p b,main section .card .acc p strong{color:var(--ink)!important}
#cbox > div,#cbox > .card{margin-bottom:12px!important}
#cbox .btn{margin-top:10px!important}
#pform input,#pform select{height:48px!important;padding-block:0!important}
#pform .grid{gap:10px!important}
#pform summary{padding:0!important}
#pform[open] summary{margin-bottom:12px!important}


/* ============ 9. مساحة أسفل كل الشاشات = ارتفاع الشريط السفلي ============ */
main{padding-bottom:calc(178px + env(safe-area-inset-bottom,0px))!important}
main section{padding-bottom:10px!important}
main .foot{margin-bottom:6px!important}
#wlbox{min-height:calc(100vh - 330px)!important}
#wlbox.wl-empty{min-height:auto!important}
.wlz{margin-bottom:0!important}
#bsheet{padding-bottom:calc(18px + env(safe-area-inset-bottom,0px))!important}


/* ============ 10. أداء: بلوكات بره الشاشة ما تتّرسمش غير لما تقرب ============ */
#wex > .card{content-visibility:auto!important;contain-intrinsic-size:auto 280px}
main .foot{content-visibility:auto!important;contain-intrinsic-size:auto 150px}
#cout > .card,#v2 .card.acc{content-visibility:auto!important;contain-intrinsic-size:auto 180px}


/* ============ 11. البروفايل (بياناتك) ============ */
#pform .pform-h{display:flex!important;align-items:center!important;gap:9px!important;
  padding:0!important;list-style:none!important;cursor:pointer!important}
#pform .pform-h::-webkit-details-marker{display:none!important}
#pform .pform-t{font-family:var(--p-display)!important;font-size:15.5px!important;
  font-weight:800!important;color:var(--ink)!important;letter-spacing:-.2px}
#pform .pform-s{font-size:11px!important;font-weight:600!important;color:var(--mute)!important;
  margin-inline-start:auto!important}
#pform .pform-chev{width:18px!important;height:18px!important;color:var(--mute)!important;
  flex:0 0 auto!important;transition:transform .2s}
#pform[open] .pform-chev{transform:rotate(180deg)}
#pform .grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;margin-top:2px!important}
#pform label{font-size:11px!important;font-weight:800!important;color:var(--mute)!important;
  letter-spacing:.2px!important}
#pform input,#pform select{width:100%!important;font-size:14px!important;font-weight:700!important}
#pform > label{margin-top:12px!important}
#pform .btn{margin-top:16px!important}

/* ============ 12. قائمة «المزيد» ============ */
#bsheet{display:flex!important;flex-direction:column!important;gap:7px!important;
  padding:14px 14px calc(96px + env(safe-area-inset-bottom,0px))!important;
  max-height:78vh!important;overflow-y:auto!important}
#bsheet button{display:flex!important;align-items:center!important;justify-content:space-between!important;
  gap:10px!important;width:100%!important;text-align:start!important;
  background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important;
  border-radius:15px!important;padding:14px 15px!important;
  font-family:var(--p-body)!important;font-size:13.5px!important;font-weight:700!important;
  color:var(--ink)!important;box-shadow:none!important;transition:background .16s,border-color .16s}
#bsheet button:active{background:rgba(233,197,101,.12)!important;border-color:rgba(233,197,101,.34)!important}
#bsheet button::after{content:""!important;flex:0 0 auto!important;width:7px!important;height:7px!important;
  border-inline-start:1.8px solid rgba(148,160,154,.85)!important;
  border-block-start:1.8px solid rgba(148,160,154,.85)!important;
  transform:rotate(135deg)!important;margin-inline-start:4px!important}
html[dir=ltr] #bsheet button::after{transform:rotate(-45deg)!important}
html[data-theme="light"] #bsheet button{background:rgba(24,34,28,.035)!important;
  border-color:rgba(24,34,28,.10)!important}

/* ============ 13. تمريني: صف التمرين (وزن/عدات) ============ */
#wex .card .row{gap:8px!important}
#wex .card .row label{flex:1 1 0!important;min-width:0!important;margin:0!important}
#wex .card .row input{width:100%!important;text-align:center!important;font-size:15px!important;
  font-weight:800!important;font-variant-numeric:tabular-nums}
#wex .card .note{font-size:11.5px!important}


/* ============ 14. رسمات التمارين: خلفية فحمي بدل الكحلي ============ */
svg.an,svg.lz{background:linear-gradient(160deg,#18231d,#0a0f0c)!important;
  border:1px solid var(--p-hair)!important;border-radius:16px!important}
html[data-theme="light"] svg.an,html[data-theme="light"] svg.lz{
  background:linear-gradient(160deg,#f5f2e9,#fff)!important;border-color:rgba(24,34,28,.08)!important}


/* ============ 15. بوكس الحساب (الإعدادات) ============ */
#acctCard{padding:18px 16px 20px!important}
#acctCard > h2{border:0!important;padding:0!important;margin:0 0 2px!important;font-size:17px!important}
#acctCard #acctMail{display:inline-block!important;margin:10px 0 0!important;padding:7px 11px!important;
  font-family:var(--p-body)!important;font-size:12.5px!important;font-weight:700!important;
  letter-spacing:.01em!important;color:var(--p-gold-hi)!important;
  background:rgba(233,197,101,.09)!important;border:1px solid rgba(233,197,101,.22)!important;
  border-radius:11px!important}
#acctCard #acctP{margin-top:12px!important}
#acctCard #acctBtn{margin-top:14px!important}
#cpBox{display:flex!important;flex-direction:column!important;gap:9px!important;
  margin-top:18px!important;padding-top:16px!important;border-top:1px solid var(--p-hair)!important}
#cpBox #cpH{margin:0 0 3px!important;font-family:var(--p-display)!important;font-size:13.5px!important;
  font-weight:800!important;color:var(--ink)!important;letter-spacing:-.2px!important}
#cpBox input{margin-top:0!important;width:100%!important}
#cpBox .btn{margin-top:3px!important}
#cpBox #cpGo{background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;
  color:#191207!important;border:0!important;font-weight:800!important;
  box-shadow:0 16px 30px -18px rgba(233,197,101,.7)!important}
#acctCard .btn.out{background:rgba(255,255,255,.045)!important}
#cpBox #cpMsg:empty{display:none!important}
#acctCard #acctMsg:empty{display:none!important}
#acctDelP{margin-top:20px!important;padding-top:15px!important;border-top:1px solid var(--p-hair)!important}
#acctCard #acctDel{margin-top:12px!important;border-color:rgba(255,120,110,.30)!important;
  color:#ffa39a!important;background:rgba(255,90,80,.07)!important;font-weight:800!important}
#acctCard #acctDel:active{background:rgba(255,90,80,.14)!important}
html[data-theme="light"] #acctCard #acctDel{color:#b3261e!important;border-color:rgba(179,38,30,.30)!important;
  background:rgba(179,38,30,.06)!important}
html[data-theme="light"] #acctCard #acctMail{background:rgba(233,197,101,.24)!important;
  border-color:rgba(163,120,32,.30)!important;color:#5d430c!important}


/* القائمة لازم تفضل مقفولة وهي .hide — الـid كان بيغلب .hide */
#bsheet.hide,#bsheet[hidden],#bsheet[aria-hidden="true"]{display:none!important}

/* ============ 5. الوضع الفاتح ============ */
html[data-theme="light"] .pw{background:radial-gradient(120% 62% at 50% -12%,rgba(233,197,101,.30),rgba(233,197,101,0) 62%),linear-gradient(180deg,#fff,#fbf9f3)!important;
  border-color:rgba(163,120,32,.28)!important}
html[data-theme="light"] .pw > .note{background:rgba(233,197,101,.24)!important;
  border-color:rgba(163,120,32,.30)!important;color:#5d430c!important}
html[data-theme="light"] ul.pwf{background:rgba(24,34,28,.025)!important}
html[data-theme="light"] ul.pwf li::before{background:rgba(233,197,101,.34)!important;
  border-color:rgba(163,120,32,.38)!important;color:#7a5713!important}
html[data-theme="light"] .pwp > button{background:rgba(24,34,28,.03)!important;border-color:rgba(24,34,28,.12)!important}
html[data-theme="light"] .pwp > button.on{background:radial-gradient(130% 92% at 50% -22%,rgba(233,197,101,.34),rgba(233,197,101,.06) 62%),#fff!important;
  border-color:rgba(163,120,32,.55)!important}
html[data-theme="light"] .pws > i{background:rgba(233,197,101,.30)!important;
  border-color:rgba(163,120,32,.35)!important;color:#5d430c!important}
html[data-theme="light"] .pwpay{background:rgba(24,34,28,.04)!important}
html[data-theme="light"] .pwpay b{color:#5d430c!important}
html[data-theme="light"] .pwcp{background:rgba(233,197,101,.30)!important;color:#5d430c!important;
  border-color:rgba(163,120,32,.34)!important}
html[data-theme="light"] .pwup{background:rgba(233,197,101,.16)!important;color:#7a5713!important;
  border-color:rgba(163,120,32,.40)!important}
html[data-theme="light"] main section > .card > h2::before{background:linear-gradient(180deg,#e6c37a,#b8902f)!important}
`;

  function mount() {
    var el = document.getElementById('ui106');
    if (!el) {
      el = document.createElement('style');
      el.id = 'ui106';
    }
    el.textContent = CSS;
    if (document.head.lastElementChild !== el) document.head.appendChild(el);
  }


  /* حالة فاضية في «سجل تماريني» — عنصر شكلي بس، مفيش أي لمس للمنطق أو البيانات */
  function emptyState() {
    var box = document.getElementById('wlbox');
    if (!box) return;
    var stats = box.querySelectorAll('.stats b');
    var zero = stats.length > 0;
    for (var i = 0; i < stats.length; i++) {
      if ((stats[i].textContent || '').trim() !== '0') { zero = false; break; }
    }
    box.classList.toggle('wl-empty', zero);
    var old = box.querySelector('.wlz');
    if (!zero) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (old) return;
    var d = document.createElement('div');
    d.className = 'wlz';
    d.innerHTML = '<span class="wlz-i"></span><b>\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u062a\u0645\u0631\u064a\u0646 \u0645\u0633\u062c\u0651\u0644</b>' +
      '<span class="wlz-s">\u0623\u0648\u0644 \u062a\u0645\u0631\u064a\u0646 \u0628\u064a\u0641\u062a\u062d \u0627\u0644\u0633\u062c\u0644 \u0648\u0627\u0644\u062a\u0642\u062f\u0645. \u0627\u0628\u062f\u0623 \u0645\u0646 \u0641\u0648\u0642.</span>';
    var last = box.lastElementChild;
    if (last && last !== d && last.classList && last.classList.contains('note')) box.insertBefore(d, last);
    else box.appendChild(d);
  }
  function watchEmpty() {
    emptyState();
    var box = document.getElementById('wlbox');
    if (!box || box.__wlzWatched) return;
    box.__wlzWatched = 1;
    try {
      new MutationObserver(function () { emptyState(); })
        .observe(box, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }
  watchEmpty();
  window.addEventListener('load', function () { setTimeout(watchEmpty, 300); });
  setTimeout(watchEmpty, 1200);
  setTimeout(watchEmpty, 3000);


  /* صور تحت الشاشة تتحمّل بالتدريج */
  function lazyImgs() {
    var imgs = document.querySelectorAll('img:not([loading])');
    for (var i = 0; i < imgs.length; i++) {
      var el = imgs[i];
      if (el.id === 'in_img') continue;
      if (el.closest && el.closest('header.hero')) continue;
      el.setAttribute('loading', 'lazy');
      el.setAttribute('decoding', 'async');
    }
  }
  lazyImgs();
  window.addEventListener('load', function () { setTimeout(lazyImgs, 600); });
  setTimeout(lazyImgs, 2000);
  setTimeout(lazyImgs, 4000);



  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('load', mount);
  setTimeout(mount, 400);
  setTimeout(mount, 1500);
  setTimeout(mount, 3000);
})();
