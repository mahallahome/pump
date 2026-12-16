/* Stable workout IDs: labels and independently checked illustration bindings. */
(function () {
  'use strict';
  var rows = {
    "bench": ["بنش بريس بالبار", "Barbell Bench Press", 0, "bench"],
    "dbpress": ["ضغط دمبل مسطح", "Dumbbell Bench Press", 172, "x195_2"],
    "incdb": ["ضغط دمبل مائل", "Incline Dumbbell Press", 1, "incline"],
    "squat": ["سكوات بالبار", "Barbell Back Squat", 2, "squat"],
    "goblet": ["جوبلت سكوات", "Goblet Squat", 149, "gob"],
    "dead": ["ديد ليفت", "Barbell Deadlift", 3, "dead"],
    "rdl": ["روماني ديد ليفت", "Romanian Deadlift", 4, "rdl"],
    "row": ["تجديف بالبار", "Barbell Row", 5, "row"],
    "dbrow": ["تجديف دمبل بذراع واحدة", "One-Arm Dumbbell Row", 188, "row1"],
    "ohp": ["ضغط كتف دمبل", "Dumbbell Shoulder Press", 6, "ohp"],
    "curl": ["دمبل كيرل", "Dumbbell Curl", 7, "curl"],
    "tri": ["فرنش بريس نايم بالدمبل", "Lying Dumbbell Triceps Extension", 8, "skull"],
    "lraise": ["رفرفة جانبية بالدمبل", "Dumbbell Lateral Raise", 191, "lat"],
    "lunge": ["لانجز بالدمبل", "Dumbbell Lunge", 189, "lunge"],
    "dbcalf": ["سمانة واقف بالدمبل", "Standing Dumbbell Calf Raise", 131, "calfd"],
    "lat": ["سحب أمامي", "Lat Pulldown", 185, "x195_15"],
    "legpress": ["ليج بريس", "Leg Press", 186, "legpress"],
    "calf": ["سمانة واقف", "Standing Calf Raise"],
    "x195_0": ["بنش بريس مسطح", "Flat Barbell Bench Press", 170, "x195_0"],
    "x195_1": ["بنش بريس مائل", "Incline Barbell Bench Press", 171, "x195_1"],
    "x195_2": ["ضغط دمبل مسطح", "Dumbbell Bench Press", 172, "x195_2"],
    "x195_3": ["ضغط دمبل مائل", "Incline Dumbbell Press", 173, "x195_3"],
    "x195_4": ["فلاي دمبل مائل", "Incline Dumbbell Fly", 174, "x195_4"],
    "x195_5": ["ديد ليفت", "Barbell Deadlift", 175, "x195_5"],
    "x195_6": ["تجديف دمبل بإسناد الصدر على بنش مائل", "Incline Chest-Supported Dumbbell Row", 176, "x195_6"],
    "x195_7": ["تجديف دمبل بالذراعين", "Two-Arm Dumbbell Row", 177, "x195_7"],
    "x195_8": ["ضغط كتف بالبار واقف", "Standing Barbell Shoulder Press", 178, "x195_8"],
    "x195_9": ["ضغط كتف دمبل جالس", "Seated Dumbbell Shoulder Press", 179, "x195_9"],
    "x195_10": ["رفرفة خلفية مائلة", "Bent-Over Rear Delt Fly", 180, "x195_10"],
    "x195_11": ["كيرل بار مستقيم", "Straight-Bar Curl", 181, "x195_11"],
    "x195_12": ["كيرل دمبل واقف", "Standing Dumbbell Curl", 182, "x195_12"],
    "x195_13": ["سكوات خلفي", "Barbell Back Squat", 183, "x195_13"],
    "x195_14": ["سكوات أمامي", "Barbell Front Squat", 184, "x195_14"],
    "x195_15": ["لات بول داون قبضة واسعة", "Wide-Grip Lat Pulldown", 185, "x195_15"],
    "fly": ["فلاي دمبل مسطح", "Flat Dumbbell Fly", 187, "flye"],
    "pullo": ["بلوفر بالدمبل", "Dumbbell Pullover", 143, "pullover"],
    "thrust": ["هيب ثراست بالبار", "Barbell Hip Thrust", 190, "thrust"],
    "gmorn": ["جود مورنينج", "Good Morning", 147, "gm"],
    "bulg": ["بلغاري سبليت سكوات", "Bulgarian Split Squat", 146, "bulg"],
    "rear": ["رفرفة خلفية بالدمبل", "Dumbbell Rear Delt Raise", 192, "rear"],
    "kick": ["كيك باك", "Triceps Kickback", 144, "kick"],
    "crunch": ["كرانش بدمبل", "Dumbbell Crunch", 193, "crunch"],
    "russ": ["روسيان تويست بدمبل", "Dumbbell Russian Twist", 194, "russ"]
  };
  var owns = function(id) { return Object.prototype.hasOwnProperty.call(rows,id); };
  function apply() {
    var defs = window.EXD || {}, map = window.MAPX || {};
    Object.keys(rows).forEach(function(id) {
      var row=rows[id];
      if (defs[id]) defs[id][0] = row[window.LANG === 'en' ? 1 : 0];
      if (row.length > 2 && window.EXK && window.EXK[row[2]] === row[3]) map[id] = row[2];
    });
  }
  window.PUMP_WORKOUT = { rows:rows, owns:owns, apply:apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  setTimeout(apply,1000);
  setTimeout(apply,4200);
})();
