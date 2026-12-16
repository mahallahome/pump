/* v47-meals.js — more Egyptian meals for the plan builder. Values per 100 g (cooked/ready). */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // [key,name,cal,protein,carb,fat,unit,unitGrams]
    ['rice_chk','فراخ بالأرز (صينية)',185,13,19,6],
    ['chk_bamia','فراخ بالبامية',120,12,6,5],
    ['tagen_veg','طاجن خضار باللحمة',115,9,8,5],
    ['foul_egg','فول بالبيض',150,10,14,6],
    ['falafel_bk','طعمية مخبوزة',190,9,22,7],
    ['labneh','لبنة',150,8,5,11],
    ['mashed_sw','بطاطا حلوة مهروسة',90,2,21,0.2],
    ['turkey_pastrami','بسطرمة ديك رومي',110,18,2,3],
    ['grilled_calamari','كاليماري مشوي',110,17,3,3],
    ['tuna_salad','سلطة تونة بالخضار',95,13,3,3],
    ['fruit_salad','فروت سلاد',55,0.7,14,0.2],
    ['watermelon','بطيخ',30,0.6,8,0.2],
    ['dates_milk','لبن بالتمر',95,4,15,2],
    ['nuts_mix','مكسرات مشكلة',607,18,21,50]
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['labneh','turkey_pastrami']);
  push('b','C',['foul_egg','falafel_bk','mashed_sw']);
  push('l','P',['rice_chk','chk_bamia','tagen_veg','grilled_calamari']);
  push('l','C',['mashed_sw']);
  push('d','P',['tuna_salad','turkey_pastrami','grilled_calamari']);
  push('d','C',['mashed_sw']);
  push('s','P',['labneh','dates_milk']);
  push('s','C',['fruit_salad','watermelon','nuts_mix']);
})();
