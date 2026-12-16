/* Read-only suggestions for the current workout. The plan and set history are untouched. */
(function () {
  'use strict';
  // Each row pairs a library slot with its expected drawing and an English label.
  // Curated by the main working muscle AND movement, not a broad section label.
  var choices = {
    press: [[9,'bench','Flat dumbbell press'],[50,'floorpress','Dumbbell floor press'],[58,'mchest','Machine chest press'],[0,'bench','Barbell bench press']],
    incline: [[1,'incline','Incline dumbbell press'],[10,'incline','Incline barbell press'],[57,'incline','Incline Smith press']],
    squat: [[149,'gob','Goblet squat'],[38,'hack','Machine hack squat'],[170,'legpress','Leg press'],[119,'gob','Dumbbell sumo squat']],
    singleLeg: [[44,'lungeD','Walking dumbbell lunge'],[117,'lungeD_fx117','Reverse dumbbell lunge'],[146,'bulg','Bulgarian split squat'],[40,'step','Dumbbell step-up']],
    hinge: [[166,'rdl','Dumbbell Romanian deadlift'],[4,'rdl','Romanian deadlift'],[126,'rdl','Smith Romanian deadlift']],
    dead: [[70,'dead','Dumbbell deadlift'],[65,'dead','Sumo deadlift']],
    row: [[172,'row1','One-arm dumbbell row'],[20,'mrow','Machine row'],[16,'csr','Seated cable row'],[5,'row','Barbell row']],
    pulldown: [[15,'mlat','Wide-grip pulldown'],[77,'mlat','Neutral-grip pulldown'],[73,'cpd','Close-grip pulldown']],
    ohp: [[23,'ohps','Seated dumbbell shoulder press'],[27,'mshp','Machine shoulder press'],[88,'ohp','One-arm dumbbell shoulder press']],
    lateral: [[175,'lat','Dumbbell lateral raise'],[91,'mlat2_fx91','Machine lateral raise'],[162,'clat','Single-arm cable lateral raise']],
    rear: [[176,'rear','Dumbbell rear delt fly'],[90,'cfp','Cable face pull']],
    curl: [[96,'curl','Alternating dumbbell curl'],[30,'curli','Incline dumbbell curl'],[31,'ccurl','Cable curl'],[7,'curl','Dumbbell curl']],
    triceps: [[151,'cpush','Rope pushdown'],[108,'toh','Overhead dumbbell extension'],[144,'kick','Dumbbell kickback'],[8,'skull','Lying dumbbell extension']],
    calves: [[131,'calfd','Standing dumbbell calf raise'],[157,'calfd','Standing machine calf raise'],[158,'calfs','Seated machine calf raise'],[165,'calfs','Seated dumbbell calf raise']],
    abs: [[177,'crunch','Dumbbell crunch'],[45,'cabd_fx45','Cable crunch'],[46,'mcrunch','Machine crunch']],
    twist: [[178,'russ','Dumbbell Russian twist'],[141,'wch_fx141','High-to-low cable woodchop'],[142,'rwch_fx142','Low-to-high cable woodchop']],
    fly: [[171,'flye','Flat dumbbell fly'],[11,'flyei','Incline dumbbell fly'],[59,'pdeck_fx59','Pec deck fly'],[53,'floorfly','Dumbbell floor fly']],
    thrust: [[174,'thrust','Barbell hip thrust'],[128,'thrust_fx128','Dumbbell hip thrust'],[127,'bridge_fx127','Dumbbell glute bridge']]
  };
  var categories = {bench:'press',dbpress:'press',incdb:'incline',fly:'fly',squat:'squat',goblet:'squat',legpress:'squat',bulg:'singleLeg',lunge:'singleLeg',dead:'dead',rdl:'hinge',gmorn:'hinge',row:'row',dbrow:'row',lat:'pulldown',ohp:'ohp',lraise:'lateral',rear:'rear',curl:'curl',tri:'triceps',kick:'triceps',calf:'calves',dbcalf:'calves',crunch:'abs',russ:'twist',thrust:'thrust'};
  var current = {bench:0,dbpress:9,incdb:1,fly:171,squat:2,goblet:149,legpress:170,bulg:146,lunge:44,dead:3,rdl:4,gmorn:147,row:5,dbrow:172,lat:15,ohp:6,lraise:175,rear:176,curl:7,tri:8,kick:144,calf:157,dbcalf:131,crunch:177,russ:178,thrust:174};
  var advanced = new Set([0,4,10,65,126,166]); // no loaded barbell or deadlift variants in beginner suggestions
  function en(){ return window.LANG === 'en' || document.documentElement.lang === 'en'; }
  function t(a,b){return en()?b:a;}
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
  function profile(){try{return (JSON.parse(localStorage.getItem('gymawi')||'{}').p)||{};}catch(e){return {};}}
  function options(id) {
    var p=profile(), lv=p.level;
    try { lv=localStorage.getItem('pump_level')||lv; } catch(e) {}
    var beginner=String(lv)==='1';
    var home=p.place==='home';
    var library=window.EX||[], keys=window.EXK||[], poses=window.ZP||{};
    return (choices[categories[id]]||[]).filter(function (row) {
      var i=row[0], e=library[i], shape=poses[row[1]];
      return i!==current[id]&&e&&keys[i]===row[1]&&shape&&shape.A&&shape.B
        && (!beginner || (!advanced.has(i)&&e[2]!=='b'&&e[2]!=='s'))
        && (!home || e[2]==='d');
    }).slice(0,3);
  }
  function mount(root){
    if (typeof window.anStart === 'function') window.anStart();
    root.querySelectorAll('input[id^="w_"]').forEach(function(input){
      var id=input.id.slice(2), card=input.closest('.card');
      if(!card)return;
      var list=options(id), existing=card.querySelector('.pumpAlt');
      if(list.length<2){if(existing)existing.remove();return;}
      var key=[en(),list.map(function(x){return x[0];}).join(',')].join(':');
      if(existing&&existing.dataset.key===key)return;
      if(existing)existing.remove();
      var details=el('details','pumpAlt'), summary=el('summary','',t('بدّل التمرين','Swap exercise'));
      details.dataset.key=key; details.appendChild(summary);
      var pane=el('div','pumpAltPane'); details.appendChild(pane);
      details.addEventListener('toggle',function(){
        if(!details.open||pane.childElementCount)return;
        pane.appendChild(el('p','note',t('بدائل لنفس العضلة. خطتك وسجلّك زي ما هم.','Alternatives for the same muscle. Your plan and log stay unchanged.')));
        list.forEach(function(row){
          var tile=el('div','pumpAltTile'), name=t(window.EX[row[0]][0],row[2]);
          var svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('viewBox','0 0 140 156');
          svg.setAttribute('aria-hidden','true'); svg.setAttribute('data-i',row[0]);
          try {window.zEx(svg,0.5);} catch(e){return;}
          if(!svg.childElementCount)return;
          tile.append(el('strong','',name),svg); pane.appendChild(tile);
        });
      });
      card.appendChild(details);
    });
  }
  function boot(){
    var root=document.getElementById('wex');if(!root)return;
    var css=el('style','', '.pumpAlt{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}.pumpAlt summary{cursor:pointer;min-height:44px;display:list-item;padding:10px;color:var(--acc);font-weight:800}.pumpAltPane{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px}.pumpAltPane p{grid-column:1/-1;margin:0 0 4px}.pumpAltTile{border:1px solid var(--line);border-radius:10px;background:var(--soft);padding:7px;text-align:center;min-width:0}.pumpAltTile strong{display:block;font-size:11px;overflow-wrap:anywhere}.pumpAltTile svg{display:block;width:100%;max-width:108px;margin:auto}'); document.head.appendChild(css);
    var pending=false;
    function later(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;mount(root);});}
    new MutationObserver(later).observe(root,{childList:true,subtree:true});
    new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
    window.addEventListener('load',function(){setTimeout(later,800);setTimeout(later,2200);});
    document.addEventListener('change',later); later();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
