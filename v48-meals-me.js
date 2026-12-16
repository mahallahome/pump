/* v48-meals-me.js — Middle East dishes. Values per 100 g (cooked/ready), approximate. */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // Levant
    ['me_kibbeh_bk','كبة مشوية (بالفرن)',205,13,17,10],
    ['me_shakriyeh','شاكرية (لحمة باللبن)',165,11,10,9],
    ['me_labneh_za','لبنة بالزعتر',160,8,5,12],
    ['me_muhammara','محمرة',250,4,14,21],
    // Gulf / Arabian
    ['me_machboos','مجبوس روبيان',150,9,22,3],
    ['me_jareesh','جريش',130,5,22,2.5],
    ['me_saleeg','مرقوق/سليق',145,8,19,4],
    ['me_balaleet','بلاليط',260,5,38,10],
    ['me_thareed','ثريد لحم وخضار',130,8,14,5],
    ['me_samak_hamour','سمك هامور مشوي',120,23,0,3],
    ['me_dates_ajwa','تمر عجوة',280,2.5,72,0.4],
    // Turkey / Iran / Iraq
    ['me_adana','كباب أضنة',245,17,2,19],
    ['me_iskender','اسكندر كباب (خفيف)',185,14,12,9],
    ['me_menemen','مينمن (بيض بالفلفل والطماطم)',105,7,5,6.5],
    ['me_imam_bayildi','إمام بايلدي (باذنجان)',110,2,9,7.5],
    ['me_koobideh','كباب كوبيده',250,18,2,19],
    ['me_tahchin','تاه تشين',190,8,24,7],
    ['me_fesenjan','فسنجان',190,11,12,11],
    ['me_dolma_iraq','دولمة عراقية (خضار مشكلة)',160,6,19,7],
    ['me_masgouf','سمك مسكوف مشوي',150,21,0,7],
    ['me_tashreeb','تشريب باميا',140,9,15,5],
    // Maghreb / misc
    ['me_tagine_ch','طاجن دجاج بالخضار',125,13,7,5],
    // sweets / snacks lighter
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['me_menemen','me_labneh_za']);
  push('b','C',['me_dates_ajwa']);
  push('l','P',['me_kibbeh_bk','me_machboos','me_shakriyeh','me_samak_hamour','me_masgouf','me_adana','me_koobideh','me_fesenjan','me_tagine_ch','me_tashreeb','me_thareed','me_iskender']);
  push('l','C',['me_jareesh','me_saleeg','me_tahchin','me_dolma_iraq','me_imam_bayildi']);
  push('d','P',['me_samak_hamour','me_menemen','me_tagine_ch','me_labneh_za']);
  push('d','C',['me_muhammara']);
  push('s','P',[]);
  push('s','C',['me_dates_ajwa']);
})();
