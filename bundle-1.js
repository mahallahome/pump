(function () {
  var of = window.fetch;
  if (!of) {
    return;
  }
  var base = location.origin + location.pathname.replace(/[^\/]*$/, "");
  window.fetch = function (u, o) {
    try {
      var s = String(u && u.url || u);
      if (/\/auth\/v1\/(signup|recover|resend|magiclink|otp)/.test(s) && !/[?&]redirect_to=/.test(s)) {
        s += (s.indexOf("?") < 0 ? "?" : "&") + "redirect_to=" + encodeURIComponent(base);
        if (u && u.url) {
          u = new Request(s, u);
        } else {
          u = s;
        }
      }
    } catch (e) {}
    return of.call(this, u, o);
  };
})();
;
(function () {
  // Tempo pill only makes sense while an exercise accordion is really open.
  function shown(d) {
    if (!d.getClientRects().length) {
      return false;
    }
    for (var p = d.parentElement && d.parentElement.closest("details"); p; p = p.parentElement && p.parentElement.closest("details")) {
      if (!p.open) {
        return false;
      }
    }
    return true;
  }
  function sync() {
    var any = false;
    var l = document.querySelectorAll("details[open]");
    for (var i = 0; i < l.length; i++) {
      if (shown(l[i])) {
        any = true;
        break;
      }
    }
    document.body.classList.toggle("no-tempo", !any);
  }
  document.addEventListener("toggle", sync, true);
  document.addEventListener("click", function () {
    setTimeout(sync, 60);
  }, true);
  setInterval(sync, 500);
  sync();
})();
;
var F = {
  chicken: {
    n: "صدور فراخ مشوية",
    c: 165,
    p: 31,
    cb: 0,
    f: 3.6
  },
  beef: {
    n: "لحمة مشوية قليلة الدهن",
    c: 230,
    p: 27,
    cb: 0,
    f: 14
  },
  fish: {
    n: "سمك بلطي مشوي",
    c: 128,
    p: 26,
    cb: 0,
    f: 2.7
  },
  tuna: {
    n: "تونة (مصفّاة)",
    c: 116,
    p: 26,
    cb: 0,
    f: 1
  },
  egg: {
    n: "بيض مسلوق",
    c: 143,
    p: 12.6,
    cb: 0.7,
    f: 9.5,
    u: "بيضة",
    ug: 50
  },
  qareesh: {
    n: "جبنة قريش",
    c: 98,
    p: 11,
    cb: 3.4,
    f: 4.3
  },
  yogurt: {
    n: "زبادي يوناني قليل الدسم",
    c: 73,
    p: 10,
    cb: 4,
    f: 2
  },
  whey: {
    n: "واي بروتين (بودرة)",
    c: 400,
    p: 80,
    cb: 8,
    f: 6,
    u: "سكوب",
    ug: 30
  },
  rice: {
    n: "رز أبيض مطبوخ",
    c: 130,
    p: 2.7,
    cb: 28,
    f: 0.3
  },
  pasta: {
    n: "مكرونة مطبوخة",
    c: 158,
    p: 5.8,
    cb: 31,
    f: 0.9
  },
  potato: {
    n: "بطاطس مسلوقة",
    c: 87,
    p: 1.9,
    cb: 20,
    f: 0.1
  },
  sweetpotato: {
    n: "بطاطا مشوية",
    c: 90,
    p: 2,
    cb: 21,
    f: 0.2
  },
  bread: {
    n: "عيش بلدي",
    c: 250,
    p: 9,
    cb: 50,
    f: 1.5,
    u: "رغيف صغير",
    ug: 80
  },
  oats: {
    n: "شوفان (خام)",
    c: 389,
    p: 17,
    cb: 66,
    f: 7
  },
  foul: {
    n: "فول مدمس",
    c: 110,
    p: 7,
    cb: 19,
    f: 0.5
  },
  banana: {
    n: "موز",
    c: 89,
    p: 1.1,
    cb: 23,
    f: 0.3,
    u: "موزة",
    ug: 120
  },
  dates: {
    n: "تمر",
    c: 282,
    p: 2.5,
    cb: 75,
    f: 0.4,
    u: "تمرة",
    ug: 8
  },
  pb: {
    n: "زبدة فول سوداني",
    c: 588,
    p: 25,
    cb: 20,
    f: 50
  },
  salad: {
    n: "سلطة خضار",
    c: 25,
    p: 1,
    cb: 5,
    f: 0.2
  },
  oil: {
    n: "زيت زيتون",
    c: 884,
    p: 0,
    cb: 0,
    f: 100
  }
};
function add(_0x5341f5, _0x3854c2, _0x37e114, _0x5198de, _0x106831, _0x5051f9, _0x43918f, _0x54dcdc) {
  F[_0x5341f5] = {
    n: _0x3854c2,
    c: _0x37e114,
    p: _0x5198de,
    cb: _0x106831,
    f: _0x5051f9,
    u: _0x43918f,
    ug: _0x54dcdc
  };
}
function nz(_0x4f13c8) {
  return _0x4f13c8.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
}
function filt() {
  var _0x347dd8 = nz($("cs").value.trim());
  var _0x501c6e = "";
  Object.keys(F).forEach(function (_0x70ba90) {
    if (!_0x347dd8 || nz(F[_0x70ba90].n).indexOf(_0x347dd8) > -1) {
      _0x501c6e += "<option value=\"" + _0x70ba90 + "\">" + F[_0x70ba90].n + "</option>";
    }
  });
  $("cf").innerHTML = _0x501c6e || "<option value=\"\">مفيش نتيجة</option>";
  $("cf").selectedIndex = 0;
}
add("kebda", "كبدة مشوية", 175, 27, 4, 5);
add("shrimp", "جمبري مطبوخ", 99, 24, 0, 0.3);
add("turkey", "ديك رومي مشوي", 135, 30, 0, 1);
add("kofta", "كفتة مشوية", 250, 19, 3, 18);
add("kebab", "كباب مشوي", 240, 22, 0, 17);
add("hamam", "حمام مشوي", 213, 18, 0, 15);
add("sardine", "سردين معلب", 208, 25, 0, 11);
add("bouri", "بوري مشوي", 150, 25, 0, 5);
add("seabass", "قاروص مشوي", 124, 24, 0, 2.6);
add("squid", "سبيط مسلوق", 92, 16, 3, 1.4);
add("thigh", "فخاذ فراخ مشوية", 215, 26, 0, 12);
add("friedchicken", "فراخ مقلية (بانيه)", 250, 20, 8, 15);
add("friedfish", "سمك مقلي", 230, 20, 8, 13);
add("alexliver", "كبدة إسكندراني", 190, 22, 3, 9);
add("sausage", "سجق", 330, 14, 3, 29);
add("luncheon", "لانشون", 150, 10, 3, 11);
add("burger", "برجر لحم", 260, 16, 4, 20);
add("hawawshi", "حواوشي", 280, 13, 26, 14, "رغيف", 200);
add("shawarma", "شاورما فراخ", 200, 20, 4, 11);
add("eggwhite", "بياض بيض", 52, 11, 0.7, 0.2, "بياضة", 33);
add("omelet", "عجة بيض", 154, 11, 1, 12);
add("whitecheese", "جبنة بيضاء قليلة الدسم", 160, 18, 3, 8);
add("romi", "جبنة رومي", 390, 26, 1, 31);
add("mozz", "جبنة موتزاريلا", 280, 22, 2, 22);
add("triangle", "جبنة مثلثات", 250, 10, 8, 20, "مثلث", 18);
add("milk", "لبن كامل", 61, 3.2, 4.8, 3.3, "كوباية", 240);
add("milkskim", "لبن خالي الدسم", 35, 3.4, 5, 0.1, "كوباية", 240);
add("rayeb", "لبن رايب", 61, 3.3, 4.7, 3.3, "كوباية", 240);
add("zabadi", "زبادي عادي", 61, 3.5, 4.7, 3.3, "علبة", 105);
add("powdermilk", "لبن بودرة", 496, 26, 38, 27);
add("casein", "كازين بروتين", 360, 75, 8, 3, "سكوب", 30);
add("bar", "بروتين بار", 380, 30, 35, 12, "بار", 60);
add("tofu", "توفو", 76, 8, 1.9, 4.8);
add("hummus", "حمص مسلوق", 164, 9, 27, 2.6);
add("hummusdip", "حمص الشام", 230, 8, 14, 17);
add("adas", "عدس مسلوق", 116, 9, 20, 0.4);
add("lobia", "لوبيا مسلوقة", 116, 8, 21, 0.5);
add("fasolia", "فاصوليا بيضاء", 127, 8.7, 23, 0.5);
add("tameya", "طعمية مقلية", 330, 13, 32, 17, "قرص", 40);
add("tahini", "طحينة", 595, 17, 21, 54);
add("peanut", "فول سوداني", 567, 26, 16, 49);
add("almond", "لوز", 579, 21, 22, 50);
add("walnut", "عين جمل", 654, 15, 14, 65);
add("cashew", "كاجو", 553, 18, 30, 44);
add("pistachio", "فستق", 560, 20, 28, 45);
add("hazel", "بندق", 628, 15, 17, 61);
add("seeds", "لب أبيض", 584, 21, 20, 51);
add("fino", "عيش فينو", 270, 8, 54, 2, "رغيف", 70);
add("shami", "عيش شامي", 270, 9, 55, 1, "رغيف", 70);
add("toast", "توست أبيض", 265, 9, 49, 3, "شريحة", 28);
add("toastbrown", "توست أسمر", 250, 10, 43, 4, "شريحة", 28);
add("mshaltet", "فطير مشلتت", 430, 8, 42, 26);
add("cornflakes", "كورن فليكس", 357, 7, 84, 0.4);
add("granola", "جرانولا", 471, 10, 64, 20);
add("basmati", "رز بسمتي مطبوخ", 121, 3.5, 25, 0.4);
add("vermi", "رز بالشعرية", 150, 3, 29, 2.2);
add("koshari", "كشري", 165, 5, 30, 3, "طبق", 350);
add("bechamel", "مكرونة بشاميل", 200, 8, 18, 10, "طبق", 300);
add("redpasta", "مكرونة ريد صوص", 140, 5, 26, 2);
add("fries", "بطاطس مقلية", 312, 3.4, 41, 15);
add("molokhia", "ملوخية", 55, 4, 6, 2, "طبق", 250);
add("okra", "بامية بالصلصة", 60, 2, 9, 2);
add("peas", "بسلة بالجزر", 75, 4, 11, 2);
add("greenbeans", "فاصوليا خضراء بالصلصة", 60, 2.5, 8, 2.5);
add("grapeleaf", "محشي ورق عنب", 160, 3, 22, 7, "ورقة", 25);
add("cabbage", "محشي كرنب", 150, 3, 21, 6, "ورقة", 40);
add("mahshikosa", "محشي كوسة", 130, 3, 19, 5, "حبة", 60);
add("mahshipepper", "محشي فلفل", 140, 3, 20, 5, "حبة", 100);
add("moussaka", "مسقعة", 90, 2, 8, 6);
add("lentilsoup", "شوربة عدس", 60, 3.5, 10, 1, "طبق", 250);
add("vegsoup", "شوربة خضار", 25, 1, 5, 0.5, "طبق", 250);
add("pizza", "بيتزا", 266, 11, 33, 10, "شريحة", 110);
add("cucumber", "خيار", 15, 0.7, 3.6, 0.1);
add("tomato", "طماطم", 18, 0.9, 3.9, 0.2);
add("arugula", "جرجير", 25, 2.6, 3.7, 0.7);
add("broccoli", "بروكلي مسلوق", 35, 2.4, 7, 0.4);
add("zucchini", "كوسة مطبوخة", 20, 1, 4, 0.2);
add("carrot", "جزر", 41, 0.9, 10, 0.2);
add("spinach", "سبانخ مطبوخة", 23, 3, 3.6, 0.3);
add("cauliflower", "قرنبيط", 25, 2, 5, 0.3);
add("lettuce", "خس", 15, 1.4, 2.9, 0.2);
add("eggplant", "باذنجان مشوي", 35, 0.8, 9, 0.2);
add("pepper", "فلفل رومي", 31, 1, 6, 0.3);
add("onion", "بصل", 40, 1.1, 9, 0.1);
add("apple", "تفاح", 52, 0.3, 14, 0.2, "تفاحة", 180);
add("orange", "برتقال", 47, 0.9, 12, 0.1, "برتقالة", 150);
add("mango", "مانجو", 60, 0.8, 15, 0.4, "حبة", 200);
add("grapes", "عنب", 69, 0.7, 18, 0.2);
add("watermelon", "بطيخ", 30, 0.6, 8, 0.2);
add("melon", "شمام", 34, 0.8, 8, 0.2);
add("strawberry", "فراولة", 32, 0.7, 8, 0.3);
add("guava", "جوافة", 68, 2.6, 14, 1, "حبة", 100);
add("pomegranate", "رمان", 83, 1.7, 19, 1.2);
add("fig", "تين طازج", 74, 0.8, 19, 0.3, "حبة", 50);
add("peach", "خوخ", 39, 0.9, 10, 0.3, "حبة", 150);
add("pear", "كمثرى", 57, 0.4, 15, 0.1, "حبة", 170);
add("pineapple", "أناناس", 50, 0.5, 13, 0.1);
add("mandarin", "يوسفي", 53, 0.8, 13, 0.3, "حبة", 80);
add("kiwi", "كيوي", 61, 1.1, 15, 0.5, "حبة", 70);
add("apricot", "مشمش", 48, 1.4, 11, 0.4, "حبة", 35);
add("avocado", "أفوكادو", 160, 2, 9, 15);
add("honey", "عسل نحل", 304, 0.3, 82, 0, "معلقة", 21);
add("sugar", "سكر", 387, 0, 100, 0, "معلقة", 4);
add("halawa", "حلاوة طحينية", 520, 12, 55, 29);
add("basbousa", "بسبوسة", 350, 5, 50, 15, "قطعة", 70);
add("kunafa", "كنافة", 400, 6, 45, 22, "قطعة", 100);
add("umali", "أم علي", 280, 6, 30, 15, "طبق", 200);
add("rizbelaban", "رز بلبن", 130, 3.5, 22, 3, "طبق", 200);
add("muhalabia", "مهلبية", 120, 3, 20, 3, "طبق", 150);
add("baklava", "بقلاوة", 430, 6, 45, 26, "قطعة", 40);
add("darkchoc", "شيكولاتة داكنة", 546, 5, 60, 31);
add("milkchoc", "شيكولاتة بلبن", 535, 8, 59, 30);
add("biscuit", "بسكويت", 480, 7, 68, 20);
add("chips", "شيبسي", 536, 6.5, 53, 34, "كيس", 25);
add("cola", "مشروب غازي", 42, 0, 10.6, 0, "علبة", 330);
add("sugarcane", "عصير قصب", 70, 0.2, 17, 0.1, "كوباية", 250);
add("oj", "عصير برتقال", 45, 0.7, 10, 0.2, "كوباية", 250);
add("butter", "زبدة", 717, 0.9, 0.1, 81);
add("ghee", "سمنة", 892, 0, 0, 99);
add("mayo", "مايونيز", 680, 1, 0.6, 75);
add("qeshta", "قشطة", 340, 2, 3, 36);
add("chickenliver", "كبدة فراخ", 167, 25, 1, 6.5);
add("gizzard", "قوانص فراخ", 154, 30, 0, 3);
add("kawareeh", "كوارع مسلوقة", 215, 23, 0, 13);
add("basterma", "بسطرمة", 220, 30, 1, 10);
add("fesikh", "فسيخ", 200, 24, 0, 11);
add("renga", "رنجة مدخنة", 217, 25, 0, 12);
add("crab", "كابوريا مطبوخة", 97, 19, 0, 1.5);
add("salmon", "سلمون مشوي", 208, 22, 0, 13);
add("lamb", "ضاني مشوي", 270, 25, 0, 19);
add("shakshuka", "شكشوكة", 100, 6, 5, 6);
add("friedegg", "بيض مقلي", 196, 13.6, 0.8, 15, "بيضة", 50);
add("foultahini", "فول بالطحينة", 150, 8, 16, 7);
add("foulzeit", "فول بزيت وليمون", 135, 7, 18, 4);
add("basara", "بصارة", 90, 6, 12, 2);
add("termos", "ترمس", 119, 16, 10, 3);
add("mumbar", "ممبار محشي", 180, 6, 15, 11, "قطعة", 40);
add("fatta", "فتة بالرز واللحمة", 200, 12, 22, 8, "طبق", 300);
add("rokak", "رقاق باللحمة", 230, 12, 22, 10);
add("sayadia", "سمك صيادية", 160, 13, 19, 4);
add("ricemoamar", "رز معمر", 180, 4, 25, 7);
add("taginokra", "طاجن بامية باللحمة", 110, 8, 7, 6);
add("potatochicken", "صينية بطاطس بالفراخ", 150, 11, 12, 7);
add("feta", "جبنة فيتا", 264, 14, 4, 21);
add("mish", "جبنة مش", 160, 10, 4, 11);
add("olive", "زيتون", 115, 0.8, 6, 11);
add("pickles", "مخلل", 12, 0.5, 2, 0.1);
add("tahinisalad", "سلطة طحينة", 150, 4, 8, 12);
add("babaghanouj", "بابا غنوج", 100, 2, 8, 7);
add("foulsand", "ساندوتش فول", 250, 9, 35, 8, "ساندوتش", 200);
add("tameyasand", "ساندوتش طعمية", 280, 9, 33, 12, "ساندوتش", 150);
add("kebdasand", "ساندوتش كبدة", 230, 14, 22, 9, "ساندوتش", 200);
add("cornboiled", "ذرة مسلوقة", 96, 3.4, 21, 1.5);
add("freek", "فريك مطبوخ", 120, 4, 22, 1);
add("burghul", "برغل مطبوخ", 83, 3, 19, 0.2);
add("mashedpotato", "بطاطس مهروسة", 100, 2, 16, 4);
add("bakedpotato", "بطاطس بالفرن", 93, 2.5, 21, 0.1);
add("shamsi", "عيش شمسي", 250, 8, 50, 1.5, "رغيف", 80);
add("rusk", "بقسماط", 400, 12, 72, 7);
add("wholewheat", "مكرونة قمح كامل مطبوخة", 124, 5, 25, 0.5);
add("radish", "فجل", 16, 0.7, 3.4, 0.1);
add("turnip", "لفت", 28, 0.9, 6, 0.1);
add("beet", "بنجر", 43, 1.6, 10, 0.2);
add("taro", "قلقاس مسلوق", 112, 1.5, 26, 0.2);
add("artichoke", "خرشوف", 47, 3.3, 11, 0.2);
add("garlic", "ثوم", 149, 6, 33, 0.5);
add("cabbageraw", "كرنب", 25, 1.3, 6, 0.1);
add("squash", "قرع عسلي", 26, 1, 6.5, 0.1);
add("datefresh", "بلح طازج", 142, 1.5, 38, 0.2);
add("raisins", "زبيب", 299, 3, 79, 0.5);
add("prunes", "قراصيا", 240, 2.2, 64, 0.4);
add("driedfig", "تين مجفف", 249, 3.3, 64, 0.9);
add("driedapricot", "قمر الدين", 241, 3.4, 63, 0.5);
add("coconut", "جوز هند", 354, 3.3, 15, 33);
add("berries", "توت", 43, 1.4, 10, 0.5);
add("lemon", "ليمون", 29, 1.1, 9, 0.3);
add("cherry", "كرز", 50, 1, 12, 0.3);
add("grapefruit", "جريب فروت", 42, 0.8, 11, 0.1);
add("prickly", "تين شوكي", 41, 0.7, 10, 0.5);
add("plum", "برقوق", 46, 0.7, 11, 0.3);
add("khoshaf", "خشاف", 140, 2, 33, 0.5, "طبق", 200);
add("kahk", "كحك", 450, 6, 60, 21, "قطعة", 30);
add("maamoul", "معمول", 420, 5, 60, 18, "قطعة", 35);
add("qatayef", "قطايف", 350, 6, 45, 16, "قطعة", 50);
add("zalabia", "زلابية", 400, 5, 60, 16);
add("lokmat", "لقمة القاضي", 380, 4, 55, 16);
add("cake", "كيك", 350, 5, 50, 15, "قطعة", 70);
add("icecream", "آيس كريم", 207, 3.5, 24, 11, "كوب", 100);
add("donut", "دونات", 420, 5, 50, 22, "حبة", 60);
add("malban", "ملبن", 330, 0.5, 80, 0.3);
add("tea", "شاي بلبن وسكر", 45, 1, 8, 1, "كوباية", 200);
add("turkcoffee", "قهوة تركي بسكر", 20, 0.3, 4, 0.1, "فنجان", 60);
add("nescafe", "نسكافيه بلبن", 50, 1.5, 8, 1.5, "كوب", 200);
add("sahlab", "سحلب", 100, 3, 17, 2.5, "كوب", 250);
add("karkade", "كركديه بسكر", 30, 0, 7.5, 0, "كوب", 250);
add("sobia", "سوبيا", 60, 0.5, 14, 0.5, "كوب", 250);
add("lemonjuice", "عصير ليمون بسكر", 40, 0.1, 10, 0, "كوب", 250);
add("mangojuice", "عصير مانجو", 60, 0.5, 15, 0.1, "كوب", 250);
add("guavajuice", "عصير جوافة", 55, 1, 13, 0.2, "كوب", 250);
add("strawjuice", "عصير فراولة", 45, 0.7, 11, 0.2, "كوب", 250);
add("quinoa", "كينوا مطبوخة", 120, 4.4, 21, 1.9);
add("chia", "بذور شيا", 486, 17, 42, 31, "معلقة", 12);
add("flax", "بذور كتان", 534, 18, 29, 42);
add("pumpkinseeds", "بذور قرع", 559, 30, 11, 49);
add("adasasfar", "عدس أصفر مطبوخ", 105, 8, 18, 0.4);
add("mujaddara", "مجدرة (عدس وأرز)", 150, 6, 26, 2.5, "طبق", 300);
add("yellowrice", "رز أصفر", 150, 3, 30, 2.5);
add("kabsa", "كبسة دجاج", 170, 11, 20, 5, "طبق", 400);
add("mandi", "مندي لحم", 190, 14, 22, 6, "طبق", 400);
add("maqluba", "مقلوبة", 160, 8, 20, 5, "طبق", 400);
add("mansaf", "منسف", 190, 11, 21, 7, "طبق", 400);
add("mussakhan", "مسخن", 220, 13, 22, 9, "قطعة", 250);
add("shish", "شيش طاووق", 165, 25, 2, 6);
add("lahmbaajeen", "لحم بعجين", 250, 10, 30, 10, "قطعة", 120);
add("tabbouleh", "تبولة", 80, 2, 8, 5);
add("fattoush", "فتوش", 90, 2, 9, 5);
add("labneh", "لبنة", 160, 6, 4, 13);
add("zaatarman", "مناقيش زعتر", 270, 8, 38, 10, "قطعة", 120);
add("kibbeh", "كبة مقلية", 260, 12, 18, 16, "حبة", 60);
add("samosa", "سمبوسة", 300, 6, 28, 18, "حبة", 50);
add("harira", "حريرة (شوربة)", 70, 4, 9, 2, "طبق", 250);
add("couscous", "كسكس مطبوخ", 112, 3.8, 23, 0.2);
add("tagine", "طاجن لحم بالخضار", 130, 10, 8, 7);
add("hareesa", "هريس (قمح ولحمة)", 140, 9, 16, 4);
add("carbonara", "مكرونة كاربونارا", 190, 8, 22, 8, "طبق", 300);
add("chickencurry", "دجاج كاري", 150, 12, 6, 9);
add("friedrice", "رز مقلي بالخضار", 163, 5, 25, 5);
add("sushi", "سوشي (رول سلمون)", 140, 5, 28, 1, "قطعة", 30);
add("burrito", "بوريتو", 200, 9, 26, 7, "حبة", 250);
add("grilledsand", "ساندوتش فراخ مشوي", 190, 16, 20, 5, "ساندوتش", 250);
add("greeksalad", "سلطة يونانية", 100, 3, 5, 8);
add("oatsboiled", "شوفان مطبوخ", 71, 2.5, 12, 1.5);
add("edamame", "إدامامي", 121, 12, 9, 5);
add("skyr", "سكير (زبادي عالي البروتين)", 63, 11, 4, 0.2);
add("kefir", "كفير", 60, 3.3, 4.7, 3.3);
add("soymilk", "حليب صويا", 45, 3.3, 3, 1.8);
add("almondmilk", "حليب لوز", 15, 0.6, 0.3, 1.2);
add("kale", "كيل", 35, 2.9, 4.4, 1.5);
add("mushroom", "عيش غراب", 22, 3.1, 3.3, 0.3);
add("cod", "سمك قد", 82, 18, 0, 0.7);
add("energy", "مشروب طاقة", 45, 0, 11, 0, "علبة", 250);
var S = {
  b: {
    n: "الفطار",
    P: ["egg", "qareesh", "yogurt", "omelet", "whitecheese", "eggwhite", "casein"],
    C: ["bread", "oats", "foul", "tameya", "fino", "toastbrown", "cornflakes", "shamsi", "foultahini"],
    X: [["salad", 100]]
  },
  l: {
    n: "الغدا",
    P: ["chicken", "beef", "fish", "kebda", "shrimp", "turkey", "kofta", "bouri", "seabass", "hamam", "thigh", "kebab"],
    C: ["rice", "pasta", "potato", "koshari", "basmati", "adas", "vermi", "lobia", "molokhia", "freek", "burghul", "bakedpotato", "wholewheat"],
    X: [["salad", 150], ["oil", 5]]
  },
  d: {
    n: "العشا",
    P: ["tuna", "qareesh", "egg", "chicken", "sardine", "whitecheese", "turkey", "shrimp"],
    C: ["bread", "sweetpotato", "potato", "fino", "toastbrown", "hummus", "fasolia"],
    X: [["salad", 150]]
  },
  s: {
    n: "سناك",
    P: ["yogurt", "whey", "qareesh", "bar", "casein"],
    C: ["banana", "dates", "bread", "apple", "orange", "mango", "guava", "grapes"],
    X: []
  }
};
var LAY = {
  3: [["b", 0.3], ["l", 0.4], ["d", 0.3]],
  4: [["b", 0.25], ["l", 0.35], ["s", 0.15], ["d", 0.25]],
  5: [["b", 0.25], ["s", 0.1], ["l", 0.3], ["s", 0.1], ["d", 0.25]]
};
var T = null;
var plan = [];
function $(_0x2e94c7) {
  return document.getElementById(_0x2e94c7);
}
function r5(_0x1d4df2) {
  return Math.round(_0x1d4df2 / 5) * 5;
}
function clamp(_0x3e5131, _0x2999f2, _0x4dcfe6) {
  return Math.max(_0x2999f2, Math.min(_0x4dcfe6, _0x3e5131));
}
function pick(_0x4eb1ab) {
  return _0x4eb1ab[Math.floor(Math.random() * _0x4eb1ab.length)];
}
function build() {
  var _0x4e82fe = $("sex").value;
  var _0x4d5c40 = +$("age").value;
  var _0x14d05d = +$("w").value;
  var _0x1ed7bf = +$("h").value;
  var _0x262c3f = +$("act").value;
  var _0x14c0db = $("goal").value;
  var _0x54188a = +$("n").value;
  if (!(_0x4d5c40 > 0) || !(_0x14d05d > 0) || !(_0x1ed7bf > 0)) {
    $("out").innerHTML = "<div class=\"card\">دخّل السن والوزن والطول بشكل صحيح.</div>";
    return;
  }
  /* v282: a plan is only built on numbers a human could actually have. Before this the
     wizard saved whatever was typed (25 kg / 80 cm) and a plan was computed from it. */
  var _rngBad = [];
  if (!(_0x14d05d >= 35 && _0x14d05d <= 250)) _rngBad.push('الوزن بين ٣٥ و٢٥٠ كيلو');
  if (!(_0x1ed7bf >= 120 && _0x1ed7bf <= 230)) _rngBad.push('الطول بين ١٢٠ و٢٣٠ سم');
  if (!(_0x4d5c40 >= 13 && _0x4d5c40 <= 90)) _rngBad.push('السن بين ١٣ و٩٠ سنة');
  if (_rngBad.length) {
    var _rngMsg = 'الأرقام دي مش منطقية: ' + _rngBad.join('، ') + '. عدّلها وجرّب تاني.';
    $("out").innerHTML = '<div class="card" style="border-color:#e0624a">' + _rngMsg + '</div>';
    try { if (typeof toast === 'function') toast(_rngMsg); } catch (e) {}
    /* the zero-state card rewrites #out, so the line also sits right above the plan form */
    try {
      var _pm = document.getElementById('pRangeMsg');
      if (!_pm) {
        _pm = document.createElement('div');
        _pm.id = 'pRangeMsg';
        _pm.style.cssText = 'position:fixed;left:12px;right:12px;bottom:16px;z-index:9999;background:#2b1216;border:1px solid #e0624a;color:#ffd9d2;padding:12px 14px;border-radius:12px;font:600 14px/1.5 system-ui,-apple-system,Segoe UI,Arial;direction:rtl;box-shadow:0 6px 24px rgba(0,0,0,.35)';
        document.body.appendChild(_pm);
      }
      _pm.textContent = _rngMsg;
      clearTimeout(window.__pRangeT);
      window.__pRangeT = setTimeout(function () {
        var q = document.getElementById('pRangeMsg');
        if (q && q.parentNode) q.parentNode.removeChild(q);
      }, 9000);
    } catch (e) {}
    try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
    return;
  }
  var _0x36e58a = _0x14d05d * 10 + _0x1ed7bf * 6.25 - _0x4d5c40 * 5 + (_0x4e82fe === "m" ? 5 : -161);
  var _0x51039c = _0x36e58a * _0x262c3f;
  var _0x51924b = _0x14c0db === "cut" ? _0x51039c - 450 : _0x14c0db === "bulk" ? _0x51039c + 350 : _0x51039c;
  var _floor190 = Math.max(_0x36e58a * 0.9, _0x4e82fe === "m" ? 1500 : 1200);
  var _raw190 = _0x51924b;
  _0x51924b = Math.max(_0x51924b, _floor190);
  var _0x38898f = _0x14c0db === "cut" ? 2.2 : _0x14c0db === "bulk" ? 2 : 1.8;
  var _0x41c874 = _0x38898f * (function () {/* v165: البروتين على الوزن المستهدف مش الكلي — اللي BMI بتاعه فوق 30 بيحسب على 27.5، وأي حد بيتحسب على وزنه الفعلي زي ما هو */var _bmi = _0x14d05d / Math.pow(_0x1ed7bf / 100, 2);var _rw = _0x14d05d;if (_bmi > 30) _rw = Math.min(_0x14d05d, 27.5 * Math.pow(_0x1ed7bf / 100, 2));return Math.max(_rw, _0x14d05d * 0.6);})();
  var _0x732cd7 = _0x51924b * 0.25 / 9;
  var _0x368ae2 = (_0x51924b - _0x41c874 * 4 - _0x732cd7 * 9) / 4;
  T = {
    cal: Math.round(_0x51924b / 10) * 10,
    pro: Math.round(_0x41c874),
    fat: Math.round(_0x732cd7),
    carb: Math.max(0, Math.round(_0x368ae2)),
    n: _0x54188a
  };
  try { var _pm2 = document.getElementById('pRangeMsg'); if (_pm2) _pm2.parentNode.removeChild(_pm2); } catch (e) {}
  T.floorHit = _raw190 < _floor190;
  T.aggr = _0x51039c > 0 && (_0x51039c - _0x51924b) / _0x51039c > 0.25;
  /* v276: a computed plan counts as submitted — the dashboard and the "calories left" line
     read pump_plan_submitted, and the wizard never set it */
  try { localStorage.setItem('pump_plan_submitted', '1'); } catch (e) {} try { if (typeof rpDraw === 'function') rpDraw(); } catch (e) {}
  mealsLoad(function () {
    var _0x1b0ade = [];
    var _0x109701 = [];
    plan = LAY[_0x54188a].map(function (_0x1c3e9f) {
      var _0x4addc4 = pickMeal(_0x1c3e9f[0], T.cal * _0x1c3e9f[1], T.pro * _0x1c3e9f[1], _0x1b0ade, _0x109701, -1);
      if (_0x4addc4) {
        _0x1b0ade.push(_0x4addc4.M);
        _0x109701.push(_0x4addc4.mk);
        return {
          slot: _0x1c3e9f[0],
          sh: _0x1c3e9f[1],
          P: _0x4addc4.I[0][0],
          C: (_0x4addc4.I[1] || _0x4addc4.I[0])[0],
          M: _0x4addc4.M,
          N: _0x4addc4.N,
          I: _0x4addc4.I
        };
      }
      return {
        slot: _0x1c3e9f[0],
        sh: _0x1c3e9f[1],
        P: pick(S[_0x1c3e9f[0]].P),
        C: pick(S[_0x1c3e9f[0]].C)
      };
    });
    draw();
  });
}
function mealsLoad(_0x49f5a1) {
  if (window.MEALS) {
    return _0x49f5a1();
  }
  var _0x475238 = document.createElement("script");
  _0x475238.src = "meals-1.js";
  _0x475238.onload = function () {
    _0x49f5a1();
  };
  _0x475238.onerror = function () {
    _0x49f5a1();
  };
  document.head.appendChild(_0x475238);
}
function mealCal(_0x3cba02) {
  var _0x5b2eff = 0;
  var _0x44ec50 = 0;
  _0x3cba02[2].forEach(function (_0x46ed8a) {
    var _0x4ffc35 = F[_0x46ed8a[0]];
    if (!_0x4ffc35) {
      return;
    }
    _0x5b2eff += _0x4ffc35.c * _0x46ed8a[1] / 100;
    _0x44ec50 += _0x4ffc35.p * _0x46ed8a[1] / 100;
  });
  return [_0x5b2eff, _0x44ec50];
}
function mealHist() {
  try {
    var _0x1f052e = JSON.parse(localStorage.getItem("gymawi_mh") || "[]");
    var _0x185cad = Date.now() - 604800000;
    return _0x1f052e.filter(function (_0x38e099) {
      return _0x38e099 && _0x38e099.t > _0x185cad;
    });
  } catch (_0x4a297f) {
    return [];
  }
}
function pickMeal(_0x36211e, _0x5b0bed, _0x41fc7d, _0x507c8e, _0x4f2867, _0x535569) {
  var _0x17dbf0 = window.MEALS;
  if (!_0x17dbf0 || !_0x17dbf0.length) {
    return null;
  }
  var _0xa0dc03 = mealHist().map(function (_0x19ea9b) {
    return _0x19ea9b.i;
  });
  var _0x5c9797 = [];
  for (var _0x568662 = 0; _0x568662 < _0x17dbf0.length; _0x568662++) {
    var _0x221595 = _0x17dbf0[_0x568662];
    if (_0x221595[0] !== _0x36211e || _0x568662 === _0x535569) {
      continue;
    }
    var _0x7f0acc = _0x221595[2].every(function (_0x530cde) {
      return F[_0x530cde[0]];
    });
    if (!_0x7f0acc) {
      continue;
    }
    var _0x1836ee = mealCal(_0x221595);
    var _0x3ea434 = _0x5b0bed / _0x1836ee[0];
    if (_0x3ea434 < 0.6 || _0x3ea434 > 1.9) {
      continue;
    }
    var _0x5b25ed = Math.abs(Math.log(_0x3ea434)) + Math.max(0, (_0x41fc7d - _0x1836ee[1] * _0x3ea434) / Math.max(_0x41fc7d, 1)) * 0.6;
    _0x5b25ed += Math.max(0, (_0x1836ee[1] * _0x3ea434 - _0x41fc7d * 1.05) / Math.max(_0x41fc7d, 1)) * 6;
    _0x5c9797.push({
      i: _0x568662,
      ex: _0x1836ee[1] * _0x3ea434 > _0x41fc7d * 1.15 + 3,
      sc: _0x5b25ed,
      mk: _0x221595[2][0][0],
      h: _0xa0dc03.indexOf(_0x568662) > -1,
      u: _0x507c8e.indexOf(_0x568662) > -1,
      mm: _0x4f2867.indexOf(_0x221595[2][0][0]) > -1,
      f: _0x3ea434
    });
  }
  var _0x48e73d = [_0x5c9797.filter(function (_0x48af49) {
    return !_0x48af49.h && !_0x48af49.u && !_0x48af49.mm;
  }), _0x5c9797.filter(function (_0x81f3ef) {
    return !_0x81f3ef.h && !_0x81f3ef.u;
  }), _0x5c9797.filter(function (_0x22a6b1) {
    return !_0x22a6b1.u;
  }), _0x5c9797];
  for (var _0x501f84 = 0; _0x501f84 < _0x48e73d.length; _0x501f84++) {
    var _0x1ae7bd = _0x48e73d[_0x501f84];
    var _0x3e08a0 = _0x1ae7bd.filter(function (_0x1bfbd1) {
      return !_0x1bfbd1.ex;
    });
    if (_0x3e08a0.length >= 3) {
      _0x1ae7bd = _0x3e08a0;
    }
    if (_0x1ae7bd.length) {
      _0x1ae7bd.sort(function (_0x4de6ab, _0x55b6d8) {
        return _0x4de6ab.sc + (_0x4de6ab.ex ? 9 : 0) - _0x55b6d8.sc - (_0x55b6d8.ex ? 9 : 0);
      });
      var _0x44325b = _0x1ae7bd[Math.floor(Math.random() * Math.min(_0x1ae7bd.length, 25))];
      var _0x221595 = _0x17dbf0[_0x44325b.i];
      var _0x2c20df = _0x221595[2].map(function (_0x4d6d06) {
        var _0x2b300e = _0x4d6d06[1] * _0x44325b.f;
        return [_0x4d6d06[0], _0x2b300e < 25 ? Math.max(1, Math.round(_0x2b300e)) : r5(_0x2b300e)];
      });
      try {
        var _0x4cb384 = mealHist();
        _0x4cb384.push({
          i: _0x44325b.i,
          t: Date.now()
        });
        localStorage.setItem("gymawi_mh", JSON.stringify(_0x4cb384.slice(-300)));
      } catch (_0x5e9bae) {}
      return {
        M: _0x44325b.i,
        N: _0x221595[1],
        I: _0x2c20df,
        mk: _0x44325b.mk
      };
    }
  }
  return null;
}
function solve(_0x4d0993) {
  if (_0x4d0993.I) {
    return _0x4d0993.I;
  }
  var _0x1b0585 = S[_0x4d0993.slot];
  var _0x5e5c0f = T.cal * _0x4d0993.sh;
  var _0xb79e15 = T.pro * _0x4d0993.sh;
  var _0x3484c3 = [];
  var _0x20a692 = 0;
  var _0x351950 = 0;
  _0x1b0585.X.forEach(function (_0x4766a1) {
    var _0x4914f6 = F[_0x4766a1[0]];
    _0x20a692 += _0x4914f6.c * _0x4766a1[1] / 100;
    _0x351950 += _0x4914f6.p * _0x4766a1[1] / 100;
    _0x3484c3.push([_0x4766a1[0], _0x4766a1[1]]);
  });
  var _0x173cd5 = F[_0x4d0993.P];
  var _0x3aff11 = F[_0x4d0993.C];
  var _0x3d0981 = _0x173cd5.p / 100;
  var _0x402519 = _0x3aff11.p / 100;
  var _0xa73f0e = _0x173cd5.c / 100;
  var _0x5b41ec = _0x3aff11.c / 100;
  var _0x59da89 = _0xb79e15 - _0x351950;
  var _0x179ba9 = _0x5e5c0f - _0x20a692;
  var _0x462ffb = _0x3d0981 * _0x5b41ec - _0x402519 * _0xa73f0e;
  var _0x2bbb9a = (_0x59da89 * _0x5b41ec - _0x402519 * _0x179ba9) / _0x462ffb;
  var _0x496cef = (_0x3d0981 * _0x179ba9 - _0xa73f0e * _0x59da89) / _0x462ffb;
  if (_0x496cef < 0) {
    _0x496cef = 0;
    _0x2bbb9a = _0x59da89 / _0x3d0981;
  }
  _0x2bbb9a = clamp(_0x2bbb9a, 30, 400);
  if (_0x496cef > 0 || true) {
    _0x496cef = clamp((_0x179ba9 - _0x2bbb9a * _0xa73f0e) / _0x5b41ec, 0, 450);
  }
  if (_0x173cd5.ug && _0x173cd5.ug >= 30 && _0x4d0993.P === "whey") {
    _0x2bbb9a = clamp(_0x2bbb9a, 30, 60);
  }
  return [[_0x4d0993.P, r5(_0x2bbb9a)], [_0x4d0993.C, r5(_0x496cef)]].concat(_0x3484c3);
}
function fmt(_0x5af55b) {
  return Math.round(_0x5af55b);
}
function draw() {
  var _0x53f39c = 0;
  var _0x4b877f = 0;
  var _0x594c20 = "";
  plan.forEach(function (_0x2360e2, _0x4c98f7) {
    var _0x43e507 = solve(_0x2360e2);
    var _0x23cbf = 0;
    var _0xdfd4ec = 0;
    var _0x4cf278 = "";
    _0x43e507.forEach(function (_0xe577e3) {
      var _0x433417 = F[_0xe577e3[0]];
      var _0x1b7314 = _0xe577e3[1];
      var _0x54b909 = _0x433417.c * _0x1b7314 / 100;
      var _0x146238 = _0x433417.p * _0x1b7314 / 100;
      _0x23cbf += _0x54b909;
      _0xdfd4ec += _0x146238;
      if (_0x1b7314 <= 0) {
        return;
      }
      var _0x219662 = _0x433417.u ? " <em>(≈ " + Math.round(_0x1b7314 / _0x433417.ug * 2) / 2 + " " + _0x433417.u + ")</em>" : "";
      _0x4cf278 += "<div class=\"it\"><div>" + _0x433417.n + " — " + _0x1b7314 + " جم" + _0x219662 + "</div><div class=\"r\">" + fmt(_0x54b909) + " سعر · " + fmt(_0x146238) + " ج بروتين</div></div>";
    });
    _0x53f39c += _0x23cbf;
    _0x4b877f += _0xdfd4ec;
    MT[_0x4c98f7] = [_0x23cbf, _0xdfd4ec];
    _0x594c20 += "<div class=\"card\"><div class=\"meal-h\"><h2 style=\"margin:0\">" + S[_0x2360e2.slot].n + " <small>" + fmt(_0x23cbf) + " سعر · " + fmt(_0xdfd4ec) + " ج بروتين</small></h2><span><button class=\"btn sm\" onclick=\"eat(" + _0x4c98f7 + ",this)\">أكلتها</button> <button class=\"btn sm\" onclick=\"swap(" + _0x4c98f7 + ")\">غيّر</button></span></div>" + (_0x2360e2.N ? "<div class=\"mtt\">" + (LANG === "en" && _0x2360e2.I ? _0x2360e2.I.slice(0, 3).map(function (_0x3d59d5) {
      return F[_0x3d59d5[0]].n;
    }).join(" + ") : _0x2360e2.N) + "</div>" : "") + _0x4cf278 + "</div>";
  });
  var _0x111a09 = "<div class=\"card\"><h2>احتياجك اليومي</h2><div class=\"stats\"><div><b>" + T.cal + "</b><span>سعر حراري</span></div><div class=\"p\"><b>" + T.pro + "</b><span>بروتين (جم)</span></div><div><b>" + T.carb + "</b><span>كارب (جم)</span></div><div><b>" + T.fat + "</b><span>دهون (جم)</span></div></div></div>";
  var _0x7bd250 = "<div class=\"card\"><h2>إجمالي الخطة</h2><div class=\"stats\" style=\"grid-template-columns:1fr 1fr\"><div><b>" + fmt(_0x53f39c) + "</b><span>سعر حراري</span></div><div class=\"p\"><b>" + fmt(_0x4b877f) + "</b><span>بروتين (جم)</span></div></div></div>";
  $("out").innerHTML = _0x111a09 + _0x594c20 + _0x7bd250 + "<div class=\"note\">" + (LANG === "en" ? "Calories and protein are estimates from typical food values. Real dishes can differ by 10 to 20 percent." : "السعرات والبروتين تقريبية، محسوبة من قيم الأكل المعتادة. الأكل الحقيقي ممكن يختلف 10 إلى 20 في المية.") + "</div>";
  save();
}
function swap(_0xf258bc) {
  var _0xcd8371 = plan[_0xf258bc];
  if (_0xcd8371.I && window.MEALS) {
    var _0x4bd41d = plan.map(function (_0x19395e) {
      return _0x19395e.M;
    });
    var _0x22891e = plan.map(function (_0x3acf25, _0x39167f) {
      if (_0x39167f === _0xf258bc) {
        return "";
      } else if (_0x3acf25.I) {
        return _0x3acf25.I[0][0];
      } else {
        return "";
      }
    });
    var _0x492325 = pickMeal(_0xcd8371.slot, T.cal * _0xcd8371.sh, T.pro * _0xcd8371.sh, _0x4bd41d, _0x22891e, _0xcd8371.M);
    if (_0x492325) {
      plan[_0xf258bc] = {
        slot: _0xcd8371.slot,
        sh: _0xcd8371.sh,
        P: _0x492325.I[0][0],
        C: (_0x492325.I[1] || _0x492325.I[0])[0],
        M: _0x492325.M,
        N: _0x492325.N,
        I: _0x492325.I
      };
      draw();
      return;
    }
  }
  var _0x142cb2 = S[plan[_0xf258bc].slot];
  plan[_0xf258bc].P = pick(_0x142cb2.P.filter(function (_0x1f0fc4) {
    return _0x1f0fc4 !== plan[_0xf258bc].P;
  }).concat([plan[_0xf258bc].P]));
  plan[_0xf258bc].C = pick(_0x142cb2.C);
  draw();
}
var cl = [];
function initC() {
  filt();
  drawC();
}
function addC() {
  var _0x3d8c9a = +$("cg").value;
  if (!(_0x3d8c9a > 0) || !$("cf").value) {
    return;
  }
  var _cf = $("cf").value;
  cl.push([_cf, _0x3d8c9a, today()]);
  /* v275: "add to meal" must also count in today's log (DL), not only in the calculator list */
  var _fd = F[_cf];
  if (_fd) { addDL(_fd.c * _0x3d8c9a / 100, _fd.p * _0x3d8c9a / 100); }
  drawC();
  save();
}
function delC(_0x4b7b78) {
  var _rm = cl[_0x4b7b78];
  cl.splice(_0x4b7b78, 1);
  /* v275: removing an item that was added today takes it back out of today's log */
  try {
    if (_rm && _rm[2] === today()) {
      var _fd2 = F[_rm[0]];
      if (_fd2) { addDL(-(_fd2.c * _rm[1] / 100), -(_fd2.p * _rm[1] / 100)); }
    }
  } catch (e) {}
  drawC();
  save();
}
var CU = [];
var SYS = {
  2: {
    n: "فول بادي (جسم كامل) – يومين",
    d: "كل تمرينة بتشتغل فيها على الجسم كله. مناسب للمبتدئ أو لو وقتك ضيق.",
    w: ["اليوم 1: جسم كامل (رجل، صدر، ضهر، كتف، دراعين)", "اليوم 2: جسم كامل بتمارين مختلفة شوية"],
    r: "سيب يوم راحة على الأقل بين اليومين."
  },
  3: {
    n: "فول بادي – 3 أيام",
    d: "جسم كامل كل تمرينة، وكل عضلة بتتضرب 3 مرات في الأسبوع. ممتاز للمبتدئ.",
    w: ["اليوم 1: جسم كامل A", "اليوم 2: جسم كامل B", "اليوم 3: جسم كامل C"],
    r: "وزّعهم بين يوم ويوم، مثلًا: سبت، ثلاثاء، خميس."
  },
  4: {
    n: "أبر / لور – 4 أيام",
    d: "أبر يعني الجزء العلوي، ولور يعني السفلي. كل عضلة بتتضرب مرتين في الأسبوع.",
    w: ["اليوم 1: أبر (صدر، ضهر، كتف، دراعين)", "اليوم 2: لور (رجل، سمانة، بطن)", "اليوم 3: أبر", "اليوم 4: لور"],
    r: "مثلًا: أبر سبت، لور أحد، راحة اثنين، أبر خميس، لور جمعة."
  },
  5: {
    n: "Push / Pull / Legs + أبر / لور – 5 أيام",
    d: "Push يعني دفع (صدر، كتف، تراي)، Pull يعني سحب (ضهر، باي)، Legs يعني رجل. بعدهم يومين أبر ولور.",
    w: ["اليوم 1: Push", "اليوم 2: Pull", "اليوم 3: Legs", "اليوم 4: أبر", "اليوم 5: لور"],
    r: "ادّي نفسك يومين راحة في الأسبوع عشان الجسم يرتاح."
  },
  6: {
    n: "Push / Pull / Legs – 6 أيام",
    d: "Push يعني دفع (صدر، كتف، تراي)، Pull يعني سحب (ضهر، باي)، Legs يعني رجل. بتكررهم مرتين في الأسبوع.",
    w: ["اليوم 1: Push", "اليوم 2: Pull", "اليوم 3: Legs", "اليوم 4: Push", "اليوم 5: Pull", "اليوم 6: Legs"],
    r: "نظام تقيل، مناسب لللي له خبرة ونوم كويس. لو تعبت زوّد يوم راحة."
  }
};
var SYSLZ = {
  bench: ["بنش بريس مسطح", "b"],
  dbpress: ["ضغط دمبل مسطح", "d"],
  incdb: ["ضغط دمبل مائل", "d"],
  squat: ["سكوات خلفي", "b"],
  goblet: ["جوبلت سكوات", "d"],
  dead: ["ديد ليفت", "b"],
  rdl: ["روماني ديد ليفت", "b"],
  row: ["تجديف بالبار", "b"],
  dbrow: ["تجديف دمبل بذراع واحدة", "d"],
  ohp: ["ضغط كتف دمبل جالس", "d"],
  curl: ["كيرل دمبل واقف", "d"],
  tri: ["فرنش بريس نايم بالدمبل", "d"],
  lraise: ["رفرفة جانبية", "d"],
  lunge: ["لانجز بالدمبل", "d"],
  dbcalf: ["سمانة واقف بالدمبل", "d"],
  calf: ["سمانة واقف ماشين", "m"],
  lat: ["لات بول داون قبضة واسعة", "m"]
};
function sysFig(_0x69c457) {
  var _0x485587 = SYSLZ[_0x69c457];
  if (!_0x485587) {
    return "";
  }
  zExpand();
  zExpandM();
  zExpandF();
  zRegroup();
  var _0x33cc7b = ZN[_0x485587[0]];
  if (_0x33cc7b) {
    return "<svg class=\"lz\" viewBox=\"0 0 140 156\" role=\"img\" aria-label=\"" + _0x485587[0] + "\" data-k=\"" + _0x33cc7b[0] + "\" data-m=\"" + _0x33cc7b[1] + "\" data-t=\"" + _0x485587[1] + "\"></svg>";
  } else {
    return "";
  }
}
function sysDraw() {
  var _0x386d27 = $("dy").value;
  var _0x52e8ef = SYS[_0x386d27];
  var _0x497590 = PRG[_0x386d27];
  var _0xc37f68 = {};
  var _0x33714a = "";
  _0x497590.forEach(function (_0x2ab365) {
    if (_0xc37f68[_0x2ab365[1]]) {
      return;
    }
    _0xc37f68[_0x2ab365[1]] = 1;
    _0x33714a += "<h3>" + _0x2ab365[0] + "</h3><ul class=\"lib\">" + DAYS[_0x2ab365[1]].map(function (_0x26777b) {
      var _0x4569f4 = EXD[_0x26777b];
      var _0x10dbb2 = sysFig(_0x26777b);
      return "<li" + (_0x10dbb2 ? " class=\"lzl\"" : "") + ">" + _0x10dbb2 + (_0x10dbb2 ? "<div>" : "") + "<b>" + _0x4569f4[0] + "</b> <span class=\"tgt\">بيشغّل: " + _0x4569f4[5] + "</span><br><small class=\"mt\">" + _0x4569f4[1] + " × " + _0x4569f4[2] + "–" + _0x4569f4[3] + "</small>" + (_0x10dbb2 ? "</div>" : "") + "</li>";
    }).join("") + "</ul>";
  });
  $("sys").innerHTML = "<h3>" + _0x52e8ef.n + "</h3><p>" + _0x52e8ef.d + "</p><ol>" + _0x52e8ef.w.map(function (_0xec759f) {
    return "<li>" + _0xec759f + "</li>";
  }).join("") + "</ol><p class=\"note\">" + _0x52e8ef.r + "</p><h3>تمارين كل يوم</h3>" + _0x33714a + "<div class=\"warn\" style=\"font-weight:500\">نصيحة للمبتدئ: ابدأ بفول بادي (يومين أو 3 أيام) واختار الدمبل قبل البار، وزوّد الوزن بالتدريج.</div>";
  ;
  [].forEach.call(document.querySelectorAll("#sys svg.lz"), function (_0x1760e5) {
    zDraw(_0x1760e5, 0);
  });
  zStart();
}
function loadCust() {
  try {
    CU = JSON.parse(localStorage.getItem("cust") || "[]");
    CU.forEach(function (_0x25aec9) {
      F[_0x25aec9.k] = _0x25aec9.v;
    });
  } catch (_0x14ed0c) {
    CU = [];
  }
}
function saveCust() {
  var _0x205fa9 = esc($("cuN").value.trim());
  var _0xab6a1b = +$("cuC").value;
  var _0x5c72a2 = +$("cuP").value || 0;
  var _0x24367e = +$("cuB").value || 0;
  var _0xb801c4 = +$("cuF").value || 0;
  if (!_0x205fa9 || !(_0xab6a1b > 0)) {
    $("cum").textContent = "اكتب اسم الصنف وعدد السعرات على الأقل.";
    return;
  }
  var _0x4b2de6 = "u" + Date.now();
  F[_0x4b2de6] = {
    n: _0x205fa9,
    c: _0xab6a1b,
    p: _0x5c72a2,
    cb: _0x24367e,
    f: _0xb801c4
  };
  CU.push({
    k: _0x4b2de6,
    v: F[_0x4b2de6]
  });
  try {
    localStorage.setItem("cust", JSON.stringify(CU));
  } catch (_0x466878) {}
  $("cs").value = _0x205fa9;
  filt();
  $("cf").value = _0x4b2de6;
  ["cuN", "cuC", "cuP", "cuB", "cuF"].forEach(function (_0x17b42b) {
    $("cuI".slice(0, 2) + _0x17b42b.slice(2)).value = "";
  });
  $("cum").textContent = "اتحفظ الصنف. اختاره من القايمة فوق واكتب الجرامات.";
}
function drawC() {
  if (!cl.length) {
    $("cout").innerHTML = "<div class=\"card\" style=\"color:var(--mute)\">ضيف أول صنف وهتشوف السعرات والبروتين هنا.</div>";
    return;
  }
  var _0x238106 = 0;
  var _0x25ded2 = 0;
  var _0x22e5db = 0;
  var _0xe0c66b = 0;
  var _0x1aca7b = "";
  cl.forEach(function (_0x250507, _0x102265) {
    var _0x1fbe82 = F[_0x250507[0]];
    var _0x406c89 = _0x250507[1];
    _0x238106 += _0x1fbe82.c * _0x406c89 / 100;
    _0x25ded2 += _0x1fbe82.p * _0x406c89 / 100;
    _0x22e5db += _0x1fbe82.cb * _0x406c89 / 100;
    _0xe0c66b += _0x1fbe82.f * _0x406c89 / 100;
    _0x1aca7b += "<div class=\"it\"><div>" + _0x1fbe82.n + " — " + _0x406c89 + " جم</div><div class=\"r\">" + fmt(_0x1fbe82.c * _0x406c89 / 100) + " سعر · " + fmt(_0x1fbe82.p * _0x406c89 / 100) + " جم<button class=\"x\" aria-label=\"حذف\" onclick=\"delC(" + _0x102265 + ")\">×</button></div></div>";
  });
  $("cout").innerHTML = "<div class=\"card\"><div class=\"stats\"><div><b>" + fmt(_0x238106) + "</b><span>سعر حراري</span></div><div class=\"p\"><b>" + fmt(_0x25ded2) + "</b><span>بروتين (جم)</span></div><div><b>" + fmt(_0x22e5db) + "</b><span>كارب (جم)</span></div><div><b>" + fmt(_0xe0c66b) + "</b><span>دهون (جم)</span></div></div></div><div class=\"card\">" + _0x1aca7b + "<button class=\"btn out\" onclick=\"logC(this)\">سجّلها في يومي</button></div>";
}
function tab(_0x27c688) {
  /* v293: الويزارد شغال full-screen، فكان أي ضغط على تاب تحت (زي «المزيد») بيتوه
     لأن القسم بيفضل مخفي. أي تنقل بين التابات بيقفل الويزارد. */
  try {
    var _ob = document.getElementById('onb');
    if (_ob && _ob.className && _ob.className.indexOf('on') >= 0) {
      _ob.className = _ob.className.replace(/(^|\s)on(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    }
  } catch (_0x0b1) {}
  try {
    if (_0x27c688 === 6) {
      invBar();
    }
  } catch (_0x1241db) {}
  try {
    if (_0x27c688 === 3 && typeof rpDraw === 'function') {
      rpDraw();
    }
  } catch (_0x7a11d3) {}
  $("v1").className = _0x27c688 === 1 ? "" : "hide";
  $("v2").className = _0x27c688 === 2 ? "" : "hide";
  $("v3").className = _0x27c688 === 3 ? "" : "hide";
  $("v4").className = _0x27c688 === 4 ? "" : "hide";
  $("v5").className = _0x27c688 === 5 ? "" : "hide";
  $("v6").className = _0x27c688 === 6 ? "" : "hide";
  $("v7").className = _0x27c688 === 7 ? "" : "hide";
  $("v8").className = _0x27c688 === 8 ? "" : "hide";
  window.scrollTo(0, 0);
  var _0x35c613 = $("zspd");
  if (_0x35c613) {
    _0x35c613.style.display = _0x27c688 === 3 ? "" : "none";
  }
  $("t1").className = _0x27c688 === 1 ? "on" : "";
  $("t2").className = _0x27c688 === 2 ? "on" : "";
  $("t3").className = _0x27c688 === 3 ? "on" : "";
  $("t4").className = _0x27c688 === 5 ? "on" : "";
  $("t5").className = _0x27c688 === 6 ? "on" : "";
  $("t6").className = _0x27c688 === 7 ? "on" : "";
  $("t7").className = _0x27c688 === 8 ? "on" : "";
}
var EX = [["بنش بريس بالبار", "بار", "b", [270, 0, 0, 60, 170, 1, "h"], [270, 140, 0, 60, 170, 1, "h"], "ظهرك مسنود على البنش. نزّل البار لحد الصدر وارفعه، ورجليك ثابتة على الأرض."], ["ضغط دامبل مائل", "دامبل", "d", [330, 170, 350, 60, 170, 1, "h"], [330, -20, -20, 60, 170, 1, "h"], "البنش مايل شوية. ارفع الدامبلز لفوق وضمّهم من غير ما تخبطهم."], ["سكوات بالبار", "بار", "b", [0, 200, 20, 180, 180, 0, "n"], [30, 200, 20, 100, 205, 0, "n"], "البار على كتفك من ورا. انزل كأنك بتقعد، وظهرك مستقيم وركبك في اتجاه صوابعك."], ["ديد ليفت بالبار", "بار", "b", [55, 180, 180, 125, 195, 0, "h"], [0, 180, 180, 180, 180, 0, "h"], "ظهرك مستقيم والبار قريب من رجليك. ادفع الأرض برجليك لحد ما تقف."], ["روماني ديد ليفت", "بار", "b", [0, 180, 180, 180, 180, 0, "h"], [75, 180, 180, 170, 180, 0, "h"], "ركبك شبه مفرودة. ادفع وسطك لورا ونزّل البار على رجلك لحد ما تحس شد ورا الفخذ."], ["تجديف بالبار", "بار", "b", [70, 180, 180, 160, 190, 0, "h"], [70, 275, 180, 160, 190, 0, "h"], "ظهرك مايل ومستقيم. اسحب البار ناحية بطنك وانت بتضم لوح الكتف."], ["ضغط كتف دامبل", "دامبل", "d", [0, 150, 0, 180, 180, 0, "h"], [0, 30, 15, 180, 180, 0, "h"], "ارفع الدامبلز فوق راسك من غير ما تقوّس ظهرك، ونزّلهم بهدوء."], ["دامبل كيرل", "دامبل", "d", [0, 165, 165, 180, 180, 0, "h"], [0, 170, 40, 180, 180, 0, "h"], "الكوع ثابت جنبك. ارفع بالذراع بس من غير ما تهز جسمك."], ["فرنش بريس نايم بالدامبل", "دامبل", "d", [270, 0, 250, 60, 170, 1, "h"], [270, 0, 360, 60, 170, 1, "h"], "الكوع ثابت لفوق. نزّل الدامبل ناحية جبهتك بهدوء وارفعه تاني."]];
function P(_0x14011a, _0x4cfd24, _0x452b24) {
  function _0x2d7f09(_0x48f2e8) {
    _0x48f2e8 *= Math.PI / 180;
    return [Math.sin(_0x48f2e8), -Math.cos(_0x48f2e8)];
  }
  var _0x18fba0 = _0x2d7f09(_0x14011a[0]);
  var _0x4b7c87 = _0x2d7f09(_0x14011a[1]);
  var _0x5d24c7 = _0x2d7f09(_0x14011a[2]);
  var _0x4fd638 = _0x2d7f09(_0x14011a[3]);
  var _0x272325 = _0x2d7f09(_0x14011a[4]);
  var _0x562d14 = _0x14011a[5] ? [95, 100] : [60 - _0x4fd638[0] * 28 - _0x272325[0] * 28, 135 - _0x4fd638[1] * 28 - _0x272325[1] * 28];
  var _0x3c8d76 = [_0x562d14[0] + _0x4fd638[0] * 28, _0x562d14[1] + _0x4fd638[1] * 28];
  var _0x3a9845 = [_0x3c8d76[0] + _0x272325[0] * 28, _0x3c8d76[1] + _0x272325[1] * 28];
  var _0x4a0e75 = [_0x562d14[0] + _0x18fba0[0] * 40, _0x562d14[1] + _0x18fba0[1] * 40];
  var _0x2cca74 = [_0x4a0e75[0] + _0x18fba0[0] * 12, _0x4a0e75[1] + _0x18fba0[1] * 12];
  var _0x39d5c6 = [_0x4a0e75[0] + _0x4b7c87[0] * 22, _0x4a0e75[1] + _0x4b7c87[1] * 22];
  var _0x97419f = [_0x39d5c6[0] + _0x5d24c7[0] * 20, _0x39d5c6[1] + _0x5d24c7[1] * 20];
  var _0x32369b = _0x14011a[6] == "n" ? _0x4a0e75 : _0x97419f;
  var _0x2b03d5 = _0x14011a[5] ? _0x3a9845[1] : 135;
  function _0xfef735(_0x34bac1) {
    return Math.round(_0x34bac1[0] * 10) / 10 + "," + Math.round(_0x34bac1[1] * 10) / 10;
  }
  var _0xc82111 = "<g transform=\"translate(" + _0x4cfd24 + ",0)\"><line class=\"gr\" x1=\"10\" x2=\"120\" y1=\"" + _0x2b03d5 + "\" y2=\"" + _0x2b03d5 + "\"/>";
  if (_0x14011a[5]) {
    _0xc82111 += "<line class=\"bn\" x1=\"" + (_0x562d14[0] + _0x18fba0[1] * 8) + "\" y1=\"" + (_0x562d14[1] - _0x18fba0[0] * 8) + "\" x2=\"" + (_0x4a0e75[0] + _0x18fba0[1] * 8) + "\" y2=\"" + (_0x4a0e75[1] - _0x18fba0[0] * 8) + "\"/>";
  }
  _0xc82111 += "<polyline class=\"sk\" points=\"" + _0xfef735(_0x3a9845) + " " + _0xfef735(_0x3c8d76) + " " + _0xfef735(_0x562d14) + " " + _0xfef735(_0x4a0e75) + "\"/><polyline class=\"sk\" points=\"" + _0xfef735(_0x4a0e75) + " " + _0xfef735(_0x39d5c6) + " " + _0xfef735(_0x97419f) + "\"/><circle class=\"hd\" cx=\"" + _0x2cca74[0] + "\" cy=\"" + _0x2cca74[1] + "\" r=\"8\"/>";
  _0xc82111 += _0x452b24 == "b" ? "<circle class=\"wt\" cx=\"" + _0x32369b[0] + "\" cy=\"" + _0x32369b[1] + "\" r=\"11\"/><circle class=\"wd\" cx=\"" + _0x32369b[0] + "\" cy=\"" + _0x32369b[1] + "\" r=\"3\"/>" : "<circle class=\"wd\" cx=\"" + _0x32369b[0] + "\" cy=\"" + _0x32369b[1] + "\" r=\"6\"/>";
  return _0xc82111 + "</g>";
}
function exDraw() {
  /* v140: نفس الحكاية */
  if (!window.__pumpLibDrawn) return;
  $("exg").innerHTML = EX.map(function (_0x2becb2) {
    return "<div class=\"exc\"><h3>" + _0x2becb2[0] + " <span class=\"tag\">" + _0x2becb2[1] + "</span></h3><svg viewBox=\"0 0 270 156\" role=\"img\" aria-label=\"" + _0x2becb2[0] + "\">" + P(_0x2becb2[3], 0, _0x2becb2[2]) + P(_0x2becb2[4], 140, _0x2becb2[2]) + "<text class=\"tx\" x=\"65\" y=\"152\" text-anchor=\"middle\">البداية</text><text class=\"tx\" x=\"205\" y=\"152\" text-anchor=\"middle\">النهاية</text></svg><p>" + _0x2becb2[5] + "</p></div>";
  }).join("");
}
var WL = [];
var CH = [];
var QS = ["تطوري عامل إيه؟", "آكل كام سعرة؟", "وزني واقف", "أزوّد البروتين؟", "تعبان بعد التمرين", "زهقت من الدايت"];
var GN = {
  cut: "تنشيف",
  keep: "تثبيت",
  bulk: "تضخيم"
};
function esc(_0x3496c6) {
  return String(_0x3496c6).replace(/[&<>]/g, function (_0xa8963c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;"
    }[_0xa8963c];
  });
}
function greet() {
  CH = [{
    r: "c",
    t: "أهلا! أنا مساعد التمرين في جيماوي. بتابع وزنك وتطورك وبنصحك حسب هدفك. سجّل وزنك فوق أو اسألني أي حاجة."
  }];
}
function ld() {
  try {
    WL = JSON.parse(localStorage.getItem("gymawi_w") || "[]");
    CH = JSON.parse(localStorage.getItem("gymawi_chat") || "[]");
  } catch (_0x196413) {
    WL = [];
    CH = [];
  }
  if (!Array.isArray(WL)) {
    WL = [];
  }
  if (!Array.isArray(CH) || !CH.length) {
    greet();
  }
}
function sv() {
  try {
    localStorage.setItem("gymawi_w", JSON.stringify(WL));
    localStorage.setItem("gymawi_chat", JSON.stringify(CH.slice(-40)));
  } catch (_0x2b6ca3) {}
}
function today() {
  var _0x2a2961 = new Date();
  function _0x543db2(_0x4ab226) {
    return (_0x4ab226 < 10 ? "0" : "") + _0x4ab226;
  }
  return _0x2a2961.getFullYear() + "-" + _0x543db2(_0x2a2961.getMonth() + 1) + "-" + _0x543db2(_0x2a2961.getDate());
}
function say(_0x1b2ed7, _0x39bc55) {
  CH.push({
    r: _0x1b2ed7,
    t: _0x39bc55
  });
}
function cur() {
  if (WL.length) {
    return WL[WL.length - 1][1];
  } else {
    return +$("w").value || 75;
  }
}
function rate() {
  if (WL.length < 2) {
    return null;
  }
  var _0x16b807 = WL[WL.length - 1];
  var _0x2f3d9b = Date.parse(_0x16b807[0]);
  var _0x3f97d9 = null;
  for (var _0x4c3659 = 0; _0x4c3659 < WL.length - 1; _0x4c3659++) {
    if (_0x2f3d9b - Date.parse(WL[_0x4c3659][0]) <= 2419200000) {
      _0x3f97d9 = WL[_0x4c3659];
      break;
    }
  }
  if (!_0x3f97d9) {
    return null;
  }
  var _0x35318e = (_0x2f3d9b - Date.parse(_0x3f97d9[0])) / 86400000;
  if (_0x35318e < 7) {
    return null;
  }
  return (_0x16b807[1] - _0x3f97d9[1]) / (_0x35318e / 7);
}
function prog() {
  var _0x228240 = $("goal").value;
  var _0x23c45e = rate();
  var _0x2b4977 = cur();
  if (!WL.length) {
    return "لسه مفيش وزن مسجل. سجّل وزنك الصبح بعد الحمام وقبل الأكل، مرة كل كام يوم.";
  }
  if (_0x23c45e === null) {
    return "سجّل وزنك لمدة أسبوع على الأقل عشان أقدر أحسب معدل تغيّرك.";
  }
  var _0x62abc0 = _0x23c45e / _0x2b4977 * 100;
  var _0x238594 = "معدلك حوالي " + (_0x23c45e > 0 ? "+" : "−") + Math.abs(_0x23c45e).toFixed(2) + " كجم في الأسبوع. ";
  if (_0x228240 === "cut") {
    if (_0x62abc0 > 0.1) {
      return _0x238594 + "وهدفك تنشيف، يعني الوزن بيزيد. راجع الزيوت والسناكس والمشروبات، وجرّب تقلل 150 لـ 200 سعر وزوّد المشي.";
    }
    if (_0x62abc0 > -0.25) {
      return _0x238594 + "شبه ثابت. لو كمّلت أسبوعين كده، قلل 100 لـ 200 سعر أو زوّد الخطوات. وخلي بالك إن الوزن بيتأثر بالمية والملح.";
    }
    if (_0x62abc0 >= -1) {
      return _0x238594 + "ده معدل نزول مناسب. كمّل على نفس الخطة وخلي البروتين ثابت.";
    }
    return _0x238594 + "بتنزل أسرع من اللازم وده ممكن يخسّرك عضل. زوّد 150 لـ 250 سعر وخلي البروتين كويس.";
  }
  if (_0x228240 === "bulk") {
    if (_0x62abc0 < 0.1) {
      return _0x238594 + "وهدفك تضخيم والوزن مش بيزيد كفاية. زوّد 150 لـ 250 سعر من الكارب (رز، مكرونة، عيش، تمر).";
    }
    if (_0x62abc0 <= 0.5) {
      return _0x238594 + "ده معدل زيادة ممتاز للتضخيم. كمّل.";
    }
    return _0x238594 + "بتزيد بسرعة وجزء منها غالبًا دهون. قلل 100 لـ 200 سعر وراقب تقدمك في الأوزان.";
  }
  if (Math.abs(_0x62abc0) <= 0.25) {
    return _0x238594 + "ثابت، وده مناسب لهدف التثبيت.";
  }
  return _0x238594 + (_0x62abc0 > 0 ? "بتزيد شوية" : "بتنقص شوية") + ". لو ده مش هدفك، عدّل السعرات بحوالي 100 لـ 150.";
}
function addW() {
  var _0x3bd316 = +$("wl").value;
  if (!(_0x3bd316 >= 30) || !(_0x3bd316 <= 250)) {
    $("wst").textContent = "اكتب وزن صحيح بالكيلو (من 30 لـ 250).";
    return;
  }
  var _0x33a9bc = today();
  WL = WL.filter(function (_0x8f3a8c) {
    return _0x8f3a8c[0] !== _0x33a9bc;
  });
  WL.push([_0x33a9bc, Math.round(_0x3bd316 * 10) / 10]);
  WL.sort(function (_0x3ba282, _0x1333d4) {
    if (_0x3ba282[0] < _0x1333d4[0]) {
      return -1;
    } else {
      return 1;
    }
  });
  $("wl").value = "";
  say("c", "سجّلت وزنك: " + _0x3bd316 + " كجم. " + prog());
  sv();
  wDraw();
  cDraw();
}
function delW(_0x186b14) {
  WL.splice(_0x186b14, 1);
  sv();
  wDraw();
}
function wDraw() {
  var _0x5aea47 = WL.length;
  if (!_0x5aea47) {
    $("wst").textContent = "لسه مفيش وزن مسجل.";
    $("wch").innerHTML = "";
    $("wlist").innerHTML = "";
    return;
  }
  var _0x3ff629 = WL[0][1];
  var _0x1b9075 = WL[_0x5aea47 - 1][1];
  var _0x19ef23 = Math.round((_0x1b9075 - _0x3ff629) * 10) / 10;
  $("wst").innerHTML = "الأول: <b>" + _0x3ff629 + "</b> · دلوقتي: <b>" + _0x1b9075 + "</b> · التغيير: <b>" + (_0x19ef23 > 0 ? "+" : "") + _0x19ef23 + " كجم</b>";
  var _0x51f0d0 = WL.slice(-30);
  var _0x25eb95 = _0x51f0d0.map(function (_0x582e7d) {
    return _0x582e7d[1];
  });
  var _0x2495c3 = Math.min.apply(null, _0x25eb95) - 0.5;
  var _0xc1ecea = Math.max.apply(null, _0x25eb95) + 0.5;
  var _0x106fe6 = Date.parse(_0x51f0d0[0][0]);
  var _0x26c716 = Date.parse(_0x51f0d0[_0x51f0d0.length - 1][0]);
  var _0x1bfe73 = _0x51f0d0.map(function (_0x5e42dc) {
    return [_0x26c716 > _0x106fe6 ? 10 + (Date.parse(_0x5e42dc[0]) - _0x106fe6) / (_0x26c716 - _0x106fe6) * 280 : 150, 90 - (_0x5e42dc[1] - _0x2495c3) / (_0xc1ecea - _0x2495c3) * 80];
  });
  var _0x29be76 = "<svg viewBox=\"0 0 300 100\" role=\"img\" aria-label=\"رسم بياني للوزن\"><line class=\"gr\" x1=\"5\" x2=\"295\" y1=\"95\" y2=\"95\"/><polyline class=\"wl\" points=\"" + _0x1bfe73.map(function (_0x9c444c) {
    return _0x9c444c[0].toFixed(1) + "," + _0x9c444c[1].toFixed(1);
  }).join(" ") + "\"/>" + _0x1bfe73.map(function (_0x103784) {
    return "<circle class=\"wp\" cx=\"" + _0x103784[0].toFixed(1) + "\" cy=\"" + _0x103784[1].toFixed(1) + "\" r=\"3.5\"/>";
  }).join("") + "</svg>";
  $("wch").innerHTML = _0x51f0d0.length > 1 ? _0x29be76 : "";
  var _0x3067a7 = "";
  for (var _0x2bf852 = _0x5aea47 - 1; _0x2bf852 >= Math.max(0, _0x5aea47 - 5); _0x2bf852--) {
    _0x3067a7 += "<div class=\"it\"><div>" + WL[_0x2bf852][0] + "</div><div class=\"r\">" + WL[_0x2bf852][1] + " كجم<button class=\"x\" aria-label=\"حذف\" onclick=\"delW(" + _0x2bf852 + ")\">×</button></div></div>";
  }
  $("wlist").innerHTML = _0x3067a7;
}
var RP = [];
var REC = [];
function reply(_0x12eca9) {
  var _0x52f654 = nz(_0x12eca9.toLowerCase());
  for (var _0x30fe1b = 0; _0x30fe1b < RP.length; _0x30fe1b++) {
    if (RP[_0x30fe1b][0].test(_0x52f654)) {
      return RP[_0x30fe1b][1]();
    }
  }
  return "";
}
function cDraw() {
  var _0x51c9d1 = $("chat");
  _0x51c9d1.innerHTML = CH.map(function (_0x37a728) {
    return "<div class=\"b " + (_0x37a728.r === "u" ? "bu" : "bc") + "\">" + esc(_0x37a728.t) + "</div>";
  }).join("");
  _0x51c9d1.scrollTop = _0x51c9d1.scrollHeight;
}
function chips() {
  $("chips").innerHTML = QS.map(function (_0x41217f, _0x31345a) {
    return "<button class=\"chip\" onclick=\"ask(QS[" + _0x31345a + "])\">" + _0x41217f + "</button>";
  }).join("");
}
function ask(_0x3c2de6) {
  _0x3c2de6 = (_0x3c2de6 || $("cq").value || "").trim();
  if (!_0x3c2de6) {
    return;
  }
  $("cq").value = "";
  say("u", _0x3c2de6);
  cDraw();
  sv();
  var _loc = reply(_0x3c2de6);
  if (!_loc) {
    /* مفيش قاعدة محلية للسؤال ده — يروح للمساعد الذكي على السيرفر */
    if (typeof window.coachSend === "function") {
      try { window.coachSend(_0x3c2de6); return; } catch (e) {}
    }
    setTimeout(function () {
      say("c", "مش قادر أوصل للمساعد دلوقتي — اتأكد من النت وجرّب تاني.");
      cDraw();
      sv();
    }, 300);
    return;
  }
  setTimeout(function () {
    say("c", _loc);
    cDraw();
    sv();
  }, 300);
}
var MT = [];
var HIST = {};
var DL = {};
var EXD = {
  bench: ["بنش بريس بالبار", 4, 6, 10, 2.5, "الصدر + التراي + الكتف الأمامي"],
  dbpress: ["ضغط دمبل مسطح", 3, 8, 12, 2, "الصدر + التراي"],
  incdb: ["ضغط دمبل مائل", 3, 8, 12, 2, "الصدر العلوي + الكتف الأمامي"],
  squat: ["سكوات بالبار", 4, 6, 10, 2.5, "الفخذ الأمامي + المؤخرة"],
  goblet: ["جوبلت سكوات", 3, 10, 15, 2, "الفخذ الأمامي + المؤخرة + الكور"],
  dead: ["ديد ليفت", 3, 5, 8, 2.5, "أسفل الضهر + الفخذ الخلفي + المؤخرة"],
  rdl: ["روماني ديد ليفت", 3, 8, 12, 2.5, "الفخذ الخلفي + المؤخرة"],
  row: ["تجديف بالبار", 4, 8, 12, 2.5, "منتصف الضهر + اللاتس"],
  dbrow: ["تجديف دمبل بذراع واحدة", 3, 10, 12, 2, "اللاتس + منتصف الضهر"],
  ohp: ["ضغط كتف دمبل", 3, 8, 12, 2, "الكتف الأمامي + الكتف الجانبي"],
  curl: ["دمبل كيرل", 3, 10, 15, 1, "الباي"],
  tri: ["فرنش بريس نايم بالدمبل", 3, 10, 15, 1, "التراي"],
  lraise: ["رفرفة جانبية بالدمبل", 3, 12, 15, 1, "الكتف الجانبي"],
  lunge: ["لانجز بالدمبل", 3, 10, 12, 2, "الفخذ الأمامي + المؤخرة"],
  dbcalf: ["سمانة واقف بالدمبل", 3, 12, 20, 2, "السمانة"],
  lat: ["سحب أمامي", 3, 8, 12, 2.5, "اللاتس"],
  legpress: ["ليج بريس", 3, 10, 15, 5, "الفخذ الأمامي"],
  calf: ["سمانة واقف", 3, 12, 20, 2.5, "السمانة"]
};
var DAYS = {
  A: ["goblet", "dbpress", "dbrow", "ohp", "curl"],
  B: ["rdl", "incdb", "row", "lraise", "tri"],
  push: ["bench", "incdb", "ohp", "lraise", "tri"],
  pull: ["dead", "row", "dbrow", "curl"],
  legs: ["squat", "rdl", "lunge", "dbcalf"],
  up: ["bench", "row", "ohp", "dbrow", "curl", "tri"],
  low: ["squat", "rdl", "lunge", "dbcalf"]
};
var PRG = {
  2: [["جسم كامل A", "A"], ["جسم كامل B", "B"]],
  3: [["جسم كامل A", "A"], ["جسم كامل B", "B"], ["جسم كامل A", "A"]],
  4: [["أبر", "up"], ["لور", "low"], ["أبر", "up"], ["لور", "low"]],
  5: [["Push", "push"], ["Pull", "pull"], ["Legs", "legs"], ["أبر", "up"], ["لور", "low"]],
  6: [["Push", "push"], ["Pull", "pull"], ["Legs", "legs"], ["Push", "push"], ["Pull", "pull"], ["Legs", "legs"]]
};
function ld2() {
  try {
    HIST = JSON.parse(localStorage.getItem("gymawi_h") || "{}") || {};
    DL = JSON.parse(localStorage.getItem("gymawi_d") || "{}") || {};
  } catch (_0x660e62) {
    HIST = {};
    DL = {};
  }
}
function sv2() {
  try {
    localStorage.setItem("gymawi_h", JSON.stringify(HIST));
    localStorage.setItem("gymawi_d", JSON.stringify(DL));
  } catch (_0x5c849c) {}
}
function ago(_0x25aead) {
  var _0x107a8d = new Date(Date.now() - _0x25aead * 86400000);
  function _0x504b96(_0x3abd0f) {
    return (_0x3abd0f < 10 ? "0" : "") + _0x3abd0f;
  }
  return _0x107a8d.getFullYear() + "-" + _0x504b96(_0x107a8d.getMonth() + 1) + "-" + _0x504b96(_0x107a8d.getDate());
}
function addDL(_0x372a65, _0x33e6ef) {
  var _0x2b4dfd = today();
  var _0x517178 = DL[_0x2b4dfd] || [0, 0];
  DL[_0x2b4dfd] = [_0x517178[0] + Math.round(_0x372a65), _0x517178[1] + Math.round(_0x33e6ef)];
  sv2();
  rpDraw();
  /* v291: كارت «الباقي النهارده» كان بيفضل على «مسجّلتش أكل النهاردة» لحد reload */
  try { if (typeof window.__pumpRemDraw === 'function') window.__pumpRemDraw(); } catch (e) {}
  try { if (typeof window.__pumpRemindDraw === 'function') window.__pumpRemindDraw(); } catch (e) {}
}
function eat(_0x4b05ac, _0x57f6da) {
  if (MT[_0x4b05ac]) {
    addDL(MT[_0x4b05ac][0], MT[_0x4b05ac][1]);
    _0x57f6da.textContent = "اتسجّلت ✓";
  }
}
function logC(_0x21794a) {
  var _0x3fe055 = 0;
  var _0x382a26 = 0;
  cl.forEach(function (_0x295faf) {
    var _0x3b6fec = F[_0x295faf[0]];
    _0x3fe055 += _0x3b6fec.c * _0x295faf[1] / 100;
    _0x382a26 += _0x3b6fec.p * _0x295faf[1] / 100;
  });
  addDL(_0x3fe055, _0x382a26);
  _0x21794a.textContent = "اتسجّلت ✓";
}
function sg(_0x4ef149) {
  var _0x1c3f00 = EXD[_0x4ef149];
  var _0x5d3db0 = HIST[_0x4ef149] || [];
  var _0x22aa9f = _0x5d3db0[_0x5d3db0.length - 1];
  if (!_0x22aa9f) {
    return {
      w: "",
      t: "ابدأ بوزن خفيف تقدر تعمل بيه " + _0x1c3f00[2] + " تكرار بفورم نضيف."
    };
  }
  if (_0x22aa9f.r >= _0x1c3f00[3]) {
    var _0x52c823 = Math.round((_0x22aa9f.w + _0x1c3f00[4]) * 2) / 2;
    return {
      w: _0x52c823,
      t: "وصلت لأعلى تكرارات. زوّد الوزن لـ " + _0x52c823 + " كجم وارجع لـ " + _0x1c3f00[2] + " تكرار."
    };
  }
  var _0x23ac67 = Math.min(_0x22aa9f.r + 1, _0x1c3f00[3]);
  return {
    w: _0x22aa9f.w,
    t: "نفس الوزن (" + _0x22aa9f.w + " كجم) وحاول توصل " + _0x23ac67 + " تكرار."
  };
}
function wkFig(_0x1fb77e) {
  var _0x4f7f4b = sysFig(_0x1fb77e);
  if (!_0x4f7f4b) {
    return "";
  }
  setTimeout(function () {
    if (typeof zStart === "function") {
      zStart();
    }
  }, 0);
  return _0x4f7f4b.replace("class=\"lz\"", "class=\"lz\" style=\"display:block;width:100%;max-width:230px;height:auto;aspect-ratio:140/156;margin:6px auto 10px\"");
}
function wkDraw(_0x259d1b) {
  var _0x579331 = PRG[$("pdays").value];
  if (!_0x259d1b) {
    $("pday").innerHTML = _0x579331.map(function (_0x7bd3df, _0x355889) {
      return "<option value=\"" + _0x355889 + "\">يوم " + (_0x355889 + 1) + ": " + _0x7bd3df[0] + "</option>";
    }).join("");
  }
  var _0x3a41cb = +$("pday").value || 0;
  if (_0x3a41cb >= _0x579331.length) {
    _0x3a41cb = 0;
  }
  $("wex").innerHTML = DAYS[_0x579331[_0x3a41cb][1]].map(function (_0x4c3c11) {
    var _0x2fdf99 = EXD[_0x4c3c11];
    var _0x2da569 = HIST[_0x4c3c11] || [];
    var _0x3f15f3 = _0x2da569[_0x2da569.length - 1];
    var _0x19fe50 = sg(_0x4c3c11);
    return "<div data-pump-workout-id=\"" + _0x4c3c11 + "\" class=\"card" + (MAPX[_0x4c3c11] != null ? " has-an" : "") + "\"><div class=\"meal-h\"><h2 style=\"margin:0;font-size:16px\">" + _0x2fdf99[0] + " <span class=\"mt\">" + (_0x2fdf99[5] || "") + "</span></h2><small>" + _0x2fdf99[1] + " × " + _0x2fdf99[2] + "–" + _0x2fdf99[3] + "</small></div>" + (MAPX[_0x4c3c11] != null ? "<svg class=\"an\" viewBox=\"0 0 140 156\" data-i=\"" + MAPX[_0x4c3c11] + "\"></svg>" : wkFig(_0x4c3c11)) + "<p class=\"note\" id=\"n_" + _0x4c3c11 + "\" style=\"margin:0 0 8px\">" + (_0x3f15f3 ? "آخر مرة: " + _0x3f15f3.w + " كجم × " + _0x3f15f3.r + ". " : "") + _0x19fe50.t + "</p><div class=\"row\"><label>وزن (كجم)<input id=\"w_" + _0x4c3c11 + "\" type=\"number\" inputmode=\"decimal\" step=\"0.5\" value=\"" + _0x19fe50.w + "\"></label><label>تكرارات<input id=\"r_" + _0x4c3c11 + "\" type=\"number\" inputmode=\"numeric\" placeholder=\"" + _0x2fdf99[2] + "\"></label><button class=\"btn sm\" style=\"flex:0 0 auto;height:42px\" data-i=\"" + _0x4c3c11 + "\" onclick=\"wSave(this.dataset.i)\">احفظ</button></div></div>";
  }).join("");
}
function wSave(_0x2a9c61) {
  var _0x3f1968 = parseFloat($("w_" + _0x2a9c61).value);
  var _0x326919 = parseInt($("r_" + _0x2a9c61).value, 10);
  if (!(_0x3f1968 >= 0) || !(_0x326919 >= 1)) {
    $("n_" + _0x2a9c61).textContent = "اكتب الوزن وعدد التكرارات.";
    return;
  }
  (HIST[_0x2a9c61] = HIST[_0x2a9c61] || []).push({
    d: today(),
    w: _0x3f1968,
    r: _0x326919
  });
  HIST[_0x2a9c61] = HIST[_0x2a9c61].slice(-30);
  sv2();
  $("n_" + _0x2a9c61).textContent = "اتحفظ ✓ — " + sg(_0x2a9c61).t;
  rpDraw();
}
function avg(_0x5830d3) {
  if (_0x5830d3.length) {
    return _0x5830d3.reduce(function (_0x1f1ad6, _0x2d2e3f) {
      return _0x1f1ad6 + _0x2d2e3f;
    }, 0) / _0x5830d3.length;
  } else {
    return null;
  }
}
function rpDraw() {
  /* v214: قبل كده rpDraw كان بيفترض إن الخطة موجودة (T) طول ما فيه أكل مسجل، وكان بيرمي TypeError ويوقف باقي تحميل التطبيق فبتفضل شاشات المزيد فاضية. */
  if (!T) { var _rp0 = $("rp"); if (_rp0) { _rp0.innerHTML = '<div class="note" style="text-align:center">' + ((typeof LANG !== "undefined" && LANG === "en") ? "Enter your plan details (age, weight, height) first, then your progress shows up here." : "ادخل بيانات خطتك الأول (السن والوزن والطول) وبعدها تقدمك وأرقامك هتظهر هنا.") + '</div>'; } return; }
  var _0x167b91 = ago(7);
  var _0x14a3fe = ago(14);
  var _0x24fc21 = avg(WL.filter(function (_0x5b1a7c) {
    return _0x5b1a7c[0] > _0x167b91;
  }).map(function (_0x13e6d2) {
    return _0x13e6d2[1];
  }));
  var _0x199f61 = avg(WL.filter(function (_0x5645de) {
    return _0x5645de[0] > _0x14a3fe && _0x5645de[0] <= _0x167b91;
  }).map(function (_0x4ee741) {
    return _0x4ee741[1];
  }));
  var _0x4bdc38 = Object.keys(DL).filter(function (_0x4ebded) {
    return _0x4ebded > _0x167b91;
  });
  var _0x8d1ee1 = avg(_0x4bdc38.map(function (_0x55e878) {
    return DL[_0x55e878][0];
  }));
  var _0x1c346b = avg(_0x4bdc38.map(function (_0x3edb25) {
    return DL[_0x3edb25][1];
  }));
  var _0x27a824 = {};
  Object.keys(HIST).forEach(function (_0x1ecb4c) {
    HIST[_0x1ecb4c].forEach(function (_0x4451c9) {
      if (_0x4451c9.d > _0x167b91) {
        _0x27a824[_0x4451c9.d] = 1;
      }
    });
  });
  var _0x50100b = Object.keys(_0x27a824).length;
  var _0x93067a = +$("pdays").value;
  var _0x8864a8 = [];
  _0x8864a8.push(_0x24fc21 === null ? "مفيش وزن مسجل الأسبوع ده." : _0x199f61 === null ? "متوسط وزنك الأسبوع ده " + _0x24fc21.toFixed(1) + " كجم. سجّل وزنك الأسبوع الجاي كمان عشان أقارن." : "متوسط وزنك " + _0x24fc21.toFixed(1) + " كجم (" + (_0x24fc21 - _0x199f61 > 0 ? "+" : "") + (_0x24fc21 - _0x199f61).toFixed(1) + " عن الأسبوع اللي فات).");
  if (_0x8d1ee1 === null) {
    _0x8864a8.push("مفيش أكل مسجل. استخدم زرار «أكلتها» في خطتي أو سجّل من الحاسبة.");
  } else {
    var _0x29489c = (_0x8d1ee1 - T.cal) / T.cal * 100;
    _0x8864a8.push((Math.abs(_0x29489c) <= 10 ? "سعراتك قريبة من هدفك (" + T.cal + ")." : _0x29489c < 0 ? "سعراتك أقل من هدفك (" + T.cal + ") بحوالي " + Math.round(-_0x29489c) + "%." : "سعراتك أعلى من هدفك (" + T.cal + ") بحوالي " + Math.round(_0x29489c) + "%.") + " بروتينك " + Math.round(_0x1c346b) + " جم من " + T.pro + " (من " + _0x4bdc38.length + " أيام مسجلة).");
  }
  _0x8864a8.push("عملت " + _0x50100b + " تمرينة من " + _0x93067a + " مخططة." + (_0x50100b >= _0x93067a ? " برافو!" : ""));
  if (WL.length > 1) {
    _0x8864a8.push("التقييم: " + prog());
  }
  $("rp").innerHTML = "<div class=\"stats\" style=\"grid-template-columns:repeat(3,1fr)\"><div><b>" + (_0x24fc21 ? _0x24fc21.toFixed(1) : "–") + "</b><span>متوسط الوزن (كجم)</span></div><div><b>" + (_0x8d1ee1 ? Math.round(_0x8d1ee1) : "–") + "</b><span>متوسط السعرات</span></div><div class=\"p\"><b>" + _0x50100b + "</b><span>تمرينات</span></div></div><ul>" + _0x8864a8.map(function (_0x3fd916) {
    return "<li>" + _0x3fd916 + "</li>";
  }).join("") + "</ul>";
}
function weekGen() {
  var _0x132f1f = {};
  var _0x569f2a = {};
  var _0x5a2b16 = "";
  for (var _0x31af12 = 0; _0x31af12 < 7; _0x31af12++) {
    var _0x3a6cb5 = 0;
    var _0x23b151 = 0;
    var _0x7899ec = "";
    LAY[T.n].forEach(function (_0x4c736a, _0x3586c1) {
      var _0x14d49b = S[_0x4c736a[0]];
      var _0xa73d7f;
      var _0x37c137;
      var _0x931405 = 0;
      do {
        _0xa73d7f = pick(_0x14d49b.P);
        _0x931405++;
      } while (_0xa73d7f === _0x132f1f["P" + _0x3586c1] && _0x931405 < 8 && _0x14d49b.P.length > 1);
      _0x931405 = 0;
      do {
        _0x37c137 = pick(_0x14d49b.C);
        _0x931405++;
      } while (_0x37c137 === _0x132f1f["C" + _0x3586c1] && _0x931405 < 8 && _0x14d49b.C.length > 1);
      _0x132f1f["P" + _0x3586c1] = _0xa73d7f;
      _0x132f1f["C" + _0x3586c1] = _0x37c137;
      var _0x1f6223 = [];
      solve({
        slot: _0x4c736a[0],
        sh: _0x4c736a[1],
        P: _0xa73d7f,
        C: _0x37c137
      }).forEach(function (_0x3243d0) {
        var _0x1f1e76 = F[_0x3243d0[0]];
        _0x3a6cb5 += _0x1f1e76.c * _0x3243d0[1] / 100;
        _0x23b151 += _0x1f1e76.p * _0x3243d0[1] / 100;
        if (_0x3243d0[1] > 0) {
          _0x1f6223.push(_0x1f1e76.n + " " + _0x3243d0[1] + " جم");
          _0x569f2a[_0x3243d0[0]] = (_0x569f2a[_0x3243d0[0]] || 0) + _0x3243d0[1];
        }
      });
      _0x7899ec += "<li><b>" + _0x14d49b.n + ":</b> " + _0x1f6223.join(" + ") + "</li>";
    });
    _0x5a2b16 += "<details class=\"sub-d\"><summary>" + (window.SCHED_ON && PRO && schLabel(_0x31af12) || "يوم " + (_0x31af12 + 1)) + " <small style=\"color:var(--mute);font-weight:500\">" + Math.round(_0x3a6cb5) + " سعر · " + Math.round(_0x23b151) + " ج بروتين</small></summary><ul>" + _0x7899ec + "</ul></details>";
  }
  var _0x146a1f = Object.keys(_0x569f2a).sort(function (_0x1b0add, _0x292fe2) {
    if (F[_0x1b0add].n < F[_0x292fe2].n) {
      return -1;
    } else {
      return 1;
    }
  }).map(function (_0x420915) {
    return "<li>" + F[_0x420915].n + ": " + _0x569f2a[_0x420915] + " جم</li>";
  }).join("");
  $("wk").innerHTML = _0x5a2b16 + "<details class=\"sub-d\"><summary>قايمة مشتريات الأسبوع</summary><ul>" + _0x146a1f + "</ul></details>";
}
function rcDraw() {
  $("rc").innerHTML = REC.map(function (_0x23ac95) {
    var _0x5d98d9 = 0;
    var _0x194339 = 0;
    var _0x2abb5e = 0;
    var _0x360a78 = 0;
    _0x23ac95[1].forEach(function (_0x3c0ef3) {
      var _0x3c1e54 = F[_0x3c0ef3[0]];
      _0x5d98d9 += _0x3c1e54.c * _0x3c0ef3[1] / 100;
      _0x194339 += _0x3c1e54.p * _0x3c0ef3[1] / 100;
      _0x2abb5e += _0x3c1e54.cb * _0x3c0ef3[1] / 100;
      _0x360a78 += _0x3c1e54.f * _0x3c0ef3[1] / 100;
    });
    return "<details class=\"sub-d\"><summary>" + _0x23ac95[0] + " <small style=\"color:var(--mute);font-weight:500\">" + Math.round(_0x5d98d9) + " سعر · " + Math.round(_0x194339) + " ج بروتين</small></summary><p class=\"note\" style=\"margin:0\">كارب " + Math.round(_0x2abb5e) + " ج · دهون " + Math.round(_0x360a78) + " جم</p><h3>المكونات</h3><ul>" + _0x23ac95[1].map(function (_0x19d114) {
      return "<li>" + F[_0x19d114[0]].n + " — " + _0x19d114[1] + " جم</li>";
    }).join("") + "</ul><h3>الطريقة</h3><ol>" + _0x23ac95[2].split("|").map(function (_0x246b83) {
      return "<li>" + _0x246b83 + "</li>";
    }).join("") + "</ol></details>";
  }).join("");
}
function bcLook(_0x509f5d) {
  _0x509f5d = String(_0x509f5d || $("bc").value).replace(/\D/g, "");
  if (_0x509f5d.length < 8) {
    $("bcr").textContent = "اكتب رقم باركود صحيح (8 أرقام على الأقل).";
    return;
  }
  $("bcr").textContent = "بدوّر…";
  fetch("https://world.openfoodfacts.org/api/v2/product/" + _0x509f5d + ".json?fields=product_name,brands,nutriments").then(function (_0x3feab6) {
    return _0x3feab6.json();
  }).then(function (_0x570080) {
    if (_0x570080.status !== 1 || !_0x570080.product) {
      $("bcr").textContent = "المنتج مش موجود في القاعدة. تقدر تضيفه بنفسك من «أضف صنف مخصص».";
      return;
    }
    var _0x33fe26 = _0x570080.product;
    var _0x3159ee = _0x33fe26.nutriments || {};
    var _0x1e0e4c = _0x3159ee["energy-kcal_100g"];
    if (_0x1e0e4c == null) {
      $("bcr").textContent = "لقيت المنتج بس قيمه الغذائية مش مسجلة. ضيفه من «صنف مخصص».";
      return;
    }
    var _0x3c8047 = esc((_0x33fe26.product_name || "منتج") + (_0x33fe26.brands ? " – " + String(_0x33fe26.brands).split(",")[0] : ""));
    var _0x583fef = "u" + Date.now();
    F[_0x583fef] = {
      n: _0x3c8047,
      c: +_0x1e0e4c,
      p: +_0x3159ee.proteins_100g || 0,
      cb: +_0x3159ee.carbohydrates_100g || 0,
      f: +_0x3159ee.fat_100g || 0
    };
    CU.push({
      k: _0x583fef,
      v: F[_0x583fef]
    });
    try {
      localStorage.setItem("cust", JSON.stringify(CU));
    } catch (_0x40d0df) {}
    $("cs").value = "";
    filt();
    $("cf").value = _0x583fef;
    $("bcr").innerHTML = "<b>" + _0x3c8047 + "</b><br>لكل 100 جم: " + Math.round(F[_0x583fef].c) + " سعر · " + Math.round(F[_0x583fef].p) + " ج بروتين · " + Math.round(F[_0x583fef].cb) + " كارب · " + Math.round(F[_0x583fef].f) + " دهون.<br>اتضاف للقايمة وهو محدد، اكتب الجرامات وأضفه للوجبة.";
  }).catch(function () {
    $("bcr").textContent = "مقدرتش أوصل للقاعدة. اتأكد من النت.";
  });
}
function bcScan() {
  if (!("BarcodeDetector" in window) || !navigator.mediaDevices) {
    $("bcr").textContent = "متصفحك مش بيدعم مسح الباركود بالكاميرا. اكتب الرقم يدوي، أو جرّب Chrome على أندرويد.";
    return;
  }
  var _0x4e3c09 = $("bcv");
  navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: "environment"
    }
  }).then(function (_0x9dfad2) {
    _0x4e3c09.srcObject = _0x9dfad2;
    _0x4e3c09.className = "";
    _0x4e3c09.play();
    var _0x3c4950 = new BarcodeDetector({
      formats: ["ean_13", "ean_8", "upc_a", "upc_e"]
    });
    function _0x23f5c4() {
      _0x9dfad2.getTracks().forEach(function (_0x4d84b0) {
        _0x4d84b0.stop();
      });
      _0x4e3c09.className = "hide";
    }
    function _0x23cb77() {
      if (_0x4e3c09.className === "hide") {
        return;
      }
      _0x3c4950.detect(_0x4e3c09).then(function (_0x4dbbc0) {
        if (_0x4dbbc0.length) {
          _0x23f5c4();
          $("bc").value = _0x4dbbc0[0].rawValue;
          bcLook(_0x4dbbc0[0].rawValue);
        } else {
          setTimeout(_0x23cb77, 250);
        }
      }).catch(function () {
        setTimeout(_0x23cb77, 400);
      });
    }
    _0x23cb77();
  }).catch(function () {
    $("bcr").textContent = "مقدرتش أفتح الكاميرا. اسمح بالكاميرا للموقع (محتاج HTTPS).";
  });
}
;
function _0x123d() {
  var _0x2fc2d6 = ["2ytyO9MkinIZ2ktyP9MeinI52yyG2kFzHnIU2lxzInI12yRyQDIminIQ2yJyP9I12yqG2yxyUsdyTDIN2k3yQcdyP9Me2kRyT9IO2yRzGJOGtw9Oyw1LzcbfBg1HC3j5lG", "2kpyQnIXinMk2lNzHTMkinIN2ytyRnIY2keG2kFzHnI52ytzInMk2iWG2yJzHnMi2leG2yRyUDMg2yOG2kFzHnIZ2yhzHnMklIdzG9MeinI52lBzHnIPinIO2kRyQTI22lhyQcdzHDIX2kRzITMginMb2yOG2kFzHnIJ2lpyQnMi2lKU", "qsbTAw5LCMfSigLUDM9SDMvKigLUig11C2nSzsWGBMvYDMuGyw5KihnSzwvWigz1BMn0Aw9UlcbMB3vUzcbPBIbUDxrZlcbSzwD1BwvZigfUzcbSzwfMEsbNCMvLBNmUifrOzsbLDMLKzw5Jzsb0Agf0igL0igLTChjVDMvZihnSzwvWig9YignYyw1WCYbPCYbTAxHLzcWGyw5KigL0ignVBwvZigLUigrPzMzLCMvUDcbMB3jTCY4GswyGEw91igHHDMuGA2LKBMv5ihbYB2jSzw1ZlcbZzwuGysbKB2n0B3iGzMLYC3qU", "2yRyUDMg2yOG2k/zGDI5icJyTDIV2lhyJcdzG9IQ2yhyJcdyQTIX2kFzIINyJcbqDwXSinMk2lNzHTMkinIZ2k3yQcaO2lBzH9IX2iWG2kJyP9MkkDImieXLz3mG2yRyUDMg2yOG2lhyRnMelIdyQnIQ2ypySDIX2yFzHsdzHDIX2kRzITMginMb2yOG2kFzHnIJ2lpyQnMi2lKU", "2kJyS9I32lhzHDIP", "2yxyQTMc2k/zHq", "mtqYndeWvePoBNLb", "2yxzHDIO2kFySsdzHDIT2ltzIG", "2ypyP9IX2kGGknIS2yuP", "2kFzHnMk2yJzHsaZoIdyRnIZ2yuG2ypyP9Mf2yqGqW", "q2XVC2uTz3jPCcbIzw5JAcbWCMvZCW", "uhvSBcb0AguGD2vPz2H0ihrVD2fYzcb5B3vYigjLBgX5igzVCIbIywnRihrOAwnRBMvZCY4", "tg90CYbVzIbZDwDHCIbPBIbVBMuGy3vWigfUzcb0Agv5igrVBID0igzPBgWGEw91ihvWlG", "ww91j3jLigDHAw5PBMCGysbSAxr0Bgu", "2yJySTMr2lNzH9MfinIO2yRzHIdzITMi2yuG2yJzITMi2yxyJcdzHDIR2ytzI9INoIdyS9IO2kRyJcdyQ9Me2kFyQ9IN2khyJcdyRTMf2yRySY4", "t25Lig9MihrOzsbTB3n0lxn0DwrPzwqGC3vWCgXLBwvUDhmSigL0ig1HEsbOzwXWihDPDgGGC2HVCNqSigLUDgvUC2uGzwzMB3j0CYbSAwTLigXPzNrPBMCUieL0ignHBIbWDwXSihDHDgvYigLUDg8GDgHLig11C2nSzsWGC28GyM9KEsb3zwLNAhqGBwf5ihjPC2uGysbSAxr0BguUifrOzsbTB3n0ignVBw1VBIbMB3jTigLZignYzwf0Aw5Lig1VBM9OEwrYyxrLlIbjzIb5B3uGAgf2zsbRAwrUzxKGChjVyMXLBxmSihnLzsbHigrVy3rVCIbMAxjZDc4", "ww91igrPza", "2kRyRnIV2yRzGsdyQnIN2ytyQnIN2leG2kpzIcdyP9Me2k/yP9Mf2kJzHdO", "rNvSBcbIB2r5iokaKYaZigrHExm", "2kZyS9MfinMd2kFzHDMeiei", "q2fYyNm", "2lFzHDIN2lFzHq", "r3jPBgXLzcbRB2z0yq", "2kJzGTMe2kFzInIP", "qMfSywrPigjYzwfKig9YigjYB3DUihrVyxn0lcb3AxrOihbYB3rLAw4Gyw5KihzLz2v0ywjSzxmU", "2ytyP9Mg2kZySIdyQnIN2ytyR9Mf2kJzHa", "2lhySIdyQnIZ2yxyQTMkinMf2lFyQnMi2k4", "2yFyP9Mf2leG2ypzITIX2yq6", "rNvSBcbIB2r5iokaKYaYigrHExm", "sgvHBhrOEsbMyxrZigzVCIb0AguGAgvHCNqGyw5KigjYywLUlcbHBMqGDgHLigjLC3qGC291CMnLigLZig9PBhKGzMLZAcbSAwTLihnHBg1VBIbHBMqGC2fYzgLUzxmUieLMihLVDsbKB24NDcbLyxqGzMLZAcb5B3uGy291BgqGy29UC2LKzxiGysbMAxnOig9PBcbZDxbWBgvTzw50lcbVCIbHBgDHzs1IyxnLzcbVBwvNys0ZigLMihLVDsDYzsb2zwDHBI4GswyGEw91ihrHA2uGysbIBg9Vzcb0AgLUBMvYig9YigHHDMuGC3vYz2vYEsbJB21PBMCGDxaSigfZAYbHigrVy3rVCIbMAxjZDc4", "2kFzHnMe2kFyQTIZ", "sgKHieKNBsb5B3vYignVywnOigLUieD5Bwf3As4Gssb0CMfJAYb5B3vYihDLAwDODcbHBMqGChjVz3jLC3mGyw5KigfKDMLZzsb5B3uGyMfZzwqGB24GEw91CIbNB2fSlIbmB2CGEw91CIb3zwLNAhqGywjVDMuGB3iGyxnRig1LigfUExrOAw5NlG", "2kJyP9Mf2yRyQsdyQnIN2ytyTDMe2lxyQq", "rgf5ide6iez1BgWGyM9KEsaOBgvNCYWGy2HLC3qSigjHy2SSihnOB3vSzgvYCYWGyxjTCYK", "rgvHzgXPzNq6", "uMfPC2uGDgHLigr1BwjIzwXSCYbVDxqGDg8GDgHLihnPzgvZigzVCIbZAg91BgrLCIb3Awr0Ac4", "u3r1zMzLzcb6DwnJAgLUAq", "2ltzITMd2yJzHnIN2kRyQsdyQnMe2kJzHG", "2ylyT9I52kK", "2yxzHTIN2ylzITI0inIY2lNyQTIX", "2ltzITIO2lpzIIdzInIZ2yByP9Md2lmG2kFzHnMd2yRySW", "2k7zITIN2le", "qxnRihLVDxiGy29Hy2G", "2yBzGDIZinIN2ytzInIY2yyGka", "twLSAY1IyxnLzcbWCM90zwLUihbVD2rLCIWGyw4GzwfZEsb3yxKGDg8GDg9WihvWihLVDxiGChjVDgvPBIbPzIb5B3uGzg9Uj3qGz2v0igvUB3vNAcbMCM9TigzVB2qUifDOzxKGzgLNzxn0CYbMyxn0lcbJyxnLAw4GC2XVD2vYlIbjzIbTAwXRihvWC2v0CYb5B3vYihn0B21Hy2GSigfUigLZB2XHDguGB3iGCgXHBNqTyMfZzwqGDhLWzsbTyxKGC3vPDcb5B3uU", "2kFzHnIO2lFzHIdyP9Me2lpzGDMe2yO", "2kZzHDIO2lhzIIdzHDI32kJzInIU", "2kRzG9IX2kFySs4", "q2HPy2TLBIbNAxP6yxjKCW", "2kFzHnIO2kFzIIdyP9Me2lNzHDMk2yi", "qNjHDM8H", "2ypyRnMfimox", "vxbWzxi", "ssDTig5VDcbZDxjLieKGDw5KzxjZDg9Vzc4Gvhj5igfZA2LUzYbTzsbHyM91DdOGEw91CIbWCM9NCMvZCYbHBMqGD2vPz2H0lcbJywXVCMLLCYWGChjVDgvPBIWGDhjHAw5PBMCSihnSzwvWlcbJyxjKAw8Sig9YigLMihLVDsDYzsbMzwvSAw5NihrPCMvKlG", "2ypzITIX2yqG2kJyP9IXinIO2ylyQnI22kKG2lBzITMc2kK", "2ypzInMe2kFyRnMk2yy", "swyGEw91CIbKywLSEsbWCM90zwLUigLZigfSCMvHzhKGzw5VDwDOigzYB20GzM9VzcbVCIb3Agv5lcb0AguGzxH0CMeGyMvUzwzPDcbPCYb1C3vHBgX5igXPBwL0zwqUifrOzxKGBwf5igHLBhaGAwyGEw91ihrYywLUigzHC3rLzcbVCIb5B3vYihbYB3rLAw4GAxmGBg93lcbIDxqGDgHLEsbHCMvUj3qGzxnZzw50AwfSlG", "q2fSB3jPzxm", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQJO", "qMfJAYb0AwX0zwqGyw5Kihn0CMfPz2H0lIbqDwXSihrOzsbIyxiGDg93yxjKihLVDxiGyMvSBhKGD2HPBguGC3f1zwv6Aw5NihLVDxiGC2HVDwXKzxiGyMXHzgvZlG", "2yhyTnIN2leG2yxyTcdzHDIQ2kJzKDMe2iWG2k3zGDMg2kKG2yxzG9IZ2lhyP9IQ2iWG2kpzIcdySTIO2kFyR9MklG", "2kJzITIQ2kCT2kpzHnIN2yBzITMg", "2kpyS9Mb2yqG2kFzHnI22yFySq", "u2fTzsb3zwLNAhqGka", "v2HPDguGyNjLywqGyw5KihbHC3rYAwvZigLUigXHCMDLigfTB3vUDhm", "C29TzsbZBwfSBcbZDhvKAwvZigXVB2SGyxqGC3rYzxnZig9Yihn0CMvUz3rOlcbIDxqGzxzPzgvUy2uGAxmGC3rPBgWGBgLTAxrLzcbHBMqGChjVzhvJDcbXDwfSAxr5ihzHCMLLCYbHigXVDc4GvgHLEsbJyw4GAw50zxjHy3qGD2L0AcbTzwrPy2LUzxmGyw5KignVBMrPDgLVBNmGC3vJAcbHCYb0AhLYB2LKigrPC2vHC2uGyw5KihbYzwDUyw5JEsWGC28GC2vLigeGzg9JDg9YigzPCNn0lG", "2ytzITISinIO2lhzITIZ", "wMeNyxrHCIbTyw5HA2LZAa", "2lpyUDIX2kFyQTMdinIJ2ylzHcdzHDMginMh2k/zGDMdicG", "qMfIysbNAgfUB3vZAa", "qM9PBgvKigjYB2nJB2XP", "s2vMAxi", "rNvSBcbIB2r5igv2zxj5ihnLC3nPB24SigfUzcbLywnOig11C2nSzsbPCYb0CMfPBMvKidmGDgLTzxmGysb3zwvRlIbhCMvHDcbMB3iGyMvNAw5UzxjZlG", "2yxyTcdzHDIQ2kpzG9IVinMb2yFzHDIQ2ymUinIS2lhzKDIOinIQ2lpyO9Me2yBzIIdyUDMgoIdyQTI32yJySDMdinMi2yJySTMg2ypyJcdyP9Me2lpyUDIX2kFyQTIminIN2ytyQnIX2yJyQTMk2yByJcdyP9Me2kRzHDIX2yRzHTIminIN2ytzHTMi2yxyJcdyP9Me2ypyP9IX2k/zITMi2iWG2kpzIcdzHnMiinIT2kFyS9IZinIO2kRyUDIOlG", "2lpzG9IX", "tgL2zxiGC2fUzhDPy2G", "txKGD2vLA2X5ihjLCg9YDa", "2lpyP9Mg2k/zInIQ2lq", "2kJzITI22kK", "uhvZAc11Chm6", "rwXIB3CGzML4zwqGyxqGEw91CIbZAwrLlIbmAwz0ihDPDgGGDgHLigfYBsbVBMX5ihDPDgHVDxqGC3DPBMDPBMCGEw91CIbIB2r5lG", "ugvYideWmcbNoG", "2k/yP9Mf2kJzHa", "2ypzITMe", "2ytzInIY", "2ltzInMbinMb2yRyR9Mk2yGG2kFzHnI02lhyRq", "ww91igHPDcb0AguGDg9WihjLChmUieLUy3jLyxnLihrOzsb3zwLNAhqGDg8", "2ytyQnMginIU2kFzHnMkinIN2ytyR9IZ2yu", "2kFzHnIQ2yJyP9IY2yy", "rNjPzwqGy2HPy2TLBIaOyNjLywrLzcK", "2kJzHTI0inIO2lhzITIZinIO2ylyQnI22kKG2lBzITMc2kK", "2ypySDMg2kG", "2kFzHnIY2yRyQIdyQnMk2llzInMr2k8G2kFzHnIZ2lNySDIN2kOG2yxzHIdyUTMk2leG2ltyQnI5inIT2ylzITMc2yOU", "sw50zxjTzwrPyxrL", "2k3zHDIN2yuG2yxyTnMi2yO", "ww91CIbYyxrLigLZigfIB3v0", "2lpyP9Mg2k/zInIQ2lqG2ypyQnIV2kK", "2kFyQTIZ2kZzKDMe2kOG4PYt", "vhjHAw5PBMCGzgf5CW", "2yxyRDI02yOG2yJySDMcinI52yByQa", "2yxyS9Mc2lNyQq", "uMvHBcbZDwjZy3jPChrPB24GAxnUj3qGy29UBMvJDgvKihrVigeGCgf5BwvUDcbNyxrLD2f5ihLLDc4GrgvTBYbTB2rLigLZigzVCIbWCMv2Awv3ig9UBhKU", "vhjHAw5PBMCGC3LZDgvTCW", "2ypyP9IX2kGGWRC", "2yhySDIN2k4G2yxzGTMe2yRyQsaO2kJyP9Mg2yRzHYK", "sw1WB3j0yw50igzVCIbUzxj2zxmSigjSB29KigzVCM1HDgLVBIbHBMqGzw5LCMD5lIbezwzPy2LLBMn5igLZig1VCMuGy29TBw9UigLUihzLz2v0yxjPyw5ZigfUzcb2zwDHBNmSig9SzgvYigfKDwX0CYWGyw5KihbLB3bSzsb0ywTPBMCGy2vYDgfPBIbTzwrPy2f0Aw9UCYbZDwnOigfZig1LDgzVCM1PBI4GrgvMAwnPzw5JEsbJyw4Gy2f1C2uGzMf0AwD1zsbHBMqGDgLUz2XPBMCSihnVigL0j3mGyMvZDcb0BYbNzxqGDgvZDgvKigjLzM9Yzsb0ywTPBMCGAxqU", "q2fYyNmGkgCP", "2yxzHDMd2yyG2yRzGTMe2yqG2kFzHnIL2k3yS9IN2lmG2kJyP9Me2k3ySDMc2kFzHIdzGDMkinIN2ytyQTMf2kFySDMk2yyG2kFzHnMf2kRzInIZ2lFyQsdyP9Me2ltyR9IPinIN2ytzHnMkinIO2kRyS9IQ2yxySsdzHDMginIV2ylzITMc2kKG2ytyUDIV2kKG2k/zGTIN2yRzGTIminMi2kFzHnIV2ytzITMeinI52ytzIsdzGDIN2yRyR9IQ2yCG2yhzIIdySDMb2lKG2kFzHnIJ2yJySTIN2yyG2yBzGDIZ2yFyPYdzHDIT2k/zInIVlIdyQnMk2lpyQnIOinMi2k7ySIdzGDMkinIN2ytyRnMe2k8G2lNzHTIVinMg2kFySYdzG9IQ2yRySsdzInIV2yCG2yxyTcdyRTI32yRySsdyUTIN2ytyQnMl2kCUinIN2ytyQTIY2yuG2kJyP9Me2kZySDI52kKG2kFzHnMf2ypyQTMi2kJyQsdyUDMe2yKG2kFzHnMf2yByQTISlG", "ww91CIbNB2fSicG", "v2uGDxnLihrOzsbnAwzMBgLUlvn0iePLB3iGzxf1yxrPB24GDg8Gzxn0Aw1HDguGEw91CIbUzwvKCYWGyw5KihrOzsbUDw1IzxjZigfYzsbLC3rPBwf0zxmUie51DhjPDgLVBIb2ywX1zxmGyxjLigfWChjVEgLTyxrLihbLCIaXmdaGz3jHBxmGyw5KihzHCNKGyNKGy29VA2LUzYbTzxrOB2qGyw5KihbYB2r1y3qU", "qNvYCML0BW", "vhjHAw5PBMCGmEkaKZmGzgf5CW", "twv0Ag9K", "rw50zxiGDgHLihDLAwDODcbHBMqGDgHLig51BwjLCIbVzIbYzxbZlG", "v2vPz2GGEw91CIbMB29K", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kK", "2kJyR9Mi2zhySEkaPG", "2lpzH9MeinIQ2kFzG9MeinMf2yBzHYdzG9IQ2yRySsdzHDMginI62yRySsdzHDINinIQ2ltyQnI5lG", "2kJyQTMg2llzHcdyO9IZ2lhyUsdzHDMginIN2ytzHnIN2llzHsdzInIV2yCG2yxzHDMd2yyG2yRyRTIZ2zhySDMdinI52lBzHc4G2llzInMr2k8GmtuWinMe2yaGmJuWinIZ2lNySsdzInIU2ytzIIdyP9Me2kJySDMi2kRzITMginMd2yJzITIZlG", "2lhySIdyO9I12yhySq", "qxj1z3vSyq", "q29VA2vKihDOB2XLlxDOzwf0ihbHC3rH", "2yFySDMf2yJzHIdyP9Me2yBzInMf2iWG2yJyQnMk2kRyQnIN2lKG2ypzHDMd2yxzHcdzGDMkinIO2ytyP9IVinMd2kRzITIXlIdzHDMf2ypzHIdzITMb2yRyRYdzGDMkinIN2lByT9IX2kFyQcdzHDMi2kFyUDMk2k8G2kFzHnMg2yJzHsdySTMkinIN2ytyS9Mb2lhyJcdzHnMd2yBzHYdzHDI0inI52ytyP9ISinMe2ytyO9IX2yiUinMe2kFySTMfinIV2ypyQTMi2leG2kFzHnIJ2yJzHcdzHnMiinIT2kFzHDMeinIJ2yGG2kJyQTIN2k7yRYdyO9IV2yJzITIPinIJ2yGG2lNzHTIV2ymG2k3yP9Me2kKG2lxyRDMk2kNyJcdzInMf2lqG2ytzHnIJ2lFzGDIN2yqG2yxzHIdyUTMk2leG2kxyTnIX2kFzGs4", "2lNzITI0inI62lhyP9IO", "sgfTC3rYAw5NCW", "tMv1DhjHBc1NCMLWigr1BwjIzwXSihbYzxnZ", "2yxzGDMk2lqG2yJySTMginMf2lpyRnMeinIN2ytyO9IZ2kJzInI5inIV2yCU", "2kFyQTIT2yhyUcdINjmG4Ocu", "2yJySTMgicJzG9IS2yuP", "CgLLy2u", "tgf0zxjHBcbYywLZzq", "2ylyP9IX2yJyTsdzHDI02yJzIG", "sw5JBgLUzsbIzw5JAcbWCMvZCW", "qMfYyMvSBa", "2klzITIZinMd2lhzITMf", "2kJySDI62yqG2yxyT9IO2yJyRG", "u3rYyxDIzxjYEq", "r3jLzw4GyMvHBNmGAw4GDg9TyxrVihnHDwnL", "qwXTB3n0ihn0zwfKEs4GswyGAxqGC3rHExmGBgLRzsb0AgLZigzVCIb0D28GD2vLA3mSign1DcaXmddIGjmYmdaGy2fSB3jPzxmGB3iGywrKig1VCMuGC3rLChmUieTLzxaGAw4GBwLUzcb0Agf0ihDLAwDODcbPCYbHzMzLy3rLzcbIEsb3yxrLCIbHBMqGC2fSDc4", "2kpyQnIX", "2yhyRnMe", "rhvTyMjLBgWGy3vYBa", "2ypyRnMfksdzInIT2kFzInMeinIQ2yJyTDMe", "t2jSAxf1zxm", "2kpzHTI42yxyQsdyP9Me2kRzHDIX2yRzHG", "u25Hy2S", "tgvHBIbNCMLSBgvKigjLzwy", "rNjPzwqGzMLZAa", "qMfYyMvSBcbKzwfKBgLMDa", "rM9YzwfYBxm", "sg93igrVzxmGAxqGy2fSy3vSyxrLpW", "uxvHzhmGjIbNBhv0zxm", "uhjVyMLVDgLJCW", "DMvNzxrHyMXLCYbHBMqGzNj1AxqGy292zxiGAxqGzwfZAwX5lIbfEhrYysbHBw91BNrZigrVig5VDcbWCMv2zw50ignVBgrZigfUzcbJyw4GDxbZzxqGDgHLihn0B21Hy2GSigfUzcb2zxj5igXHCMDLigrVC2vZignHBIbJyxvZzsbWCM9IBgvTCY4Gr2v0DgLUzYbPDcbMCM9TigzVB2qGAxmGyMvZDc4", "2ytzInIX", "2lhzGDI5inIN2ytyR9IN2yxyQnMeinMe2ytyRnMg2kGG2ytyUDIX2lyG2kFzHnMd2kRzGs4", "2yhySDIN2yJzHnIP", "q29VA2vKigjHC21HDgKGCMLJzq", "r3jHBxm", "rgf5idu6ifb1BgW", "rgf5idy6ieXLz3m", "BwvHBNmGChvZAcaOy2HLC3qSihnOB3vSzgvYCYWGDhjPy2vWCYKSifb1BgWGBwvHBNmGChvSBcaOyMfJAYWGyMLJzxbZksWGtgvNCYbTzwfUCYbSzwDZlIbzB3uGCMvWzwf0ihrOzw0GDhDPy2uGysb3zwvRlG", "2kFzHnIQ2lFyQnMk2yiG2ytzHnMf2lNzHnMi2yxyP9IQinIN2ytyUDIN2yxyQsdyQnIZ2iWG2yxyTcdyQnIV2yRzHcdzHnMe2k/zG9IQ2yJySsdyO9MiinIJ2k7yTDIN2kBzIIdyP9Me2kRyUTIW2yRyQsdyO9MiinIN2ytzHDIV2lhyQc4G2ytzIcdyUDMg2k/zGYdzHDIX2lyG2yxySTMf2yyG2kpzIcdyRDIN2yxzHcdyO9MiinIO2kRyQTI52kFzHnISinMf2yyG2k3yP9IS2kNyJcdyP9IZ2kRyTnIXinIV2ypyQTMi2leG2ylyQnMeinIJ2yOG2yByUnIN2yuUinIN2ytyQTI32kJzITMcinMf2lqG2yxzInIS2zhzHYdzHnMe2kpyT9Mb2kFzHc4", "t25LihnWB29UzNvSigfKzhmGBg90CYbVzIbJywXVCMLLCYb3AxrOB3v0ihLVDsbUB3rPy2LUzY4", "qMfJAYb0BYb0AguGzNjLzsbWBgfU", "mtyXmJGYneDYD1DQCG", "2ytzGDIQ", "2k/yP9Mf2kJzHcdzG9Mk2lhzHdO", "rNjLC2GGzMLNCW", "2yhySDMg2lqG2kJySDMk2lmG2kJyP9Me2kJyP9IXievA", "2kFzHnMc2kJyTTIP", "2kFzGDIQ2k0G2kFzHnIX2kFyQnI3inMf2yyG2yxyQTI12yhyRsdyUDIN2k/zIIdySTMkienOCM9TzsdyO9MiifnHzMfYADIminMf2lqG2yxzHIdzHDI52kFzITMg2kKG2kFzHnMf2ytzGDIN2kOG2kpzIcdzHDMginIS2yJzHYdyQTI32kJzITMcinIQ2kFzHTMklG", "2ypzITIX2yqG2kRySDMd2yRySG", "CMvWCYb3AxrOignSzwfUigzVCM0U", "ww91CIbJDxjYzw50ihbSyw46", "u3vNyxi", "tM8GzM9VzcbSB2DNzwqUifvZzsb0AguGiKKGyxrLigL0iIbIDxr0B24GAw4GtxKGCgXHBIbVCIbSB2CGzNjVBsb0AguGy2fSy3vSyxrVCI4", "yw4Gyw1PBM8GywnPzcbPBNzVBhzLzcbPBIbIBg9VzcbMBg93lIbtBwfSBcbZDhvKAwvZihn1z2DLC3qGAxqGBwf5ihnSAwDODgX5ihjLzhvJzsbMyxrPz3vLigr1CMLUzYb0CMfPBMLUzYWGyNv0ihjLC3vSDhmGyxjLig1PEgvKlIbjzIb5B3uGAgf2zsbSB3CGyMXVB2qGChjLC3n1CMuGB3iGDgfRzsbIBg9VzcbWCMvZC3vYzsbVCIbOzwfYDcbTzwrPy2f0Aw9UlcbHC2SGysbKB2n0B3iU", "t24GEw91CIbKzxzPy2uGB25SEsWGAw4GDgHLigjYB3DZzxiNCYbZDg9YywDLlIbuAgvYzsbHCMuGBM8GywnJB3vUDhmSig5VigrHDgeGAxmGC2vUDcb0BYbHBIbHChaGC2vYDMvYlcbHBMqGD2uGzg9Uj3qGC2vSBcbVCIbZAgfYzsb5B3vYigrHDgeGD2L0AcbHBNLVBMuU", "uhjLC3mGDgHLihDLAwDODcbVDMvYAgvHzc4", "tgLMDcb0AguGyMfYigzYB20GDgHLigzSB29Ylcb3B3jRAw5NigjHy2SGyw5KigXLz3mUieeGCg93zxjMDwWGzxHLCMnPC2uGDgHHDcbUzwvKCYbWCM9WzxiGzM9YBs4", "2yhyP9IX2yxySsdzG9IN2lhzIG", "2lByUTI3inMd2kRzGsdyR9IN2yxyQnMeoG", "2k/zHDIO2yqG2ypzITIX2yq", "swyGC29TzxrOAw5NignOyw5Nzxm", "tM8GD2vPz2H0igXVz2DLzcb5zxqU", "2kJyT9IN2lFySYdzHDMc2ytzITIP", "v2HLEsbWCM90zwLUicHWB3DKzxiP", "u3rHBMrPBMCGy2fSzIbYywLZztO", "2kxzHnMd2kRySDMi2ytzITIQ2kFyQIdzInIJ2yxzHnIN2k0", "2ytyQcdyO9IO2yRyTG", "tgfIBMvO", "2lpySDIV2yRzHIdzHDI52ytyQa", "2lxzITMg2yRyQsdyQnI32kFyT9IZinIO2kFzHnMb2lhyP9IU", "2lByUTI3icHqDxnOlxvWCYK6", "2yxyUDMf2yJzHa", "u3rHCNqGD2L0AcbHigXPz2H0ihDLAwDODcb5B3uGy2fUigrV", "2kFyQTMf2lpyRDIQinIO2yRyP9Mg2kFyQTMdinMf2yyG2kFzHnIS2yFyP9IYlG", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQG", "2ypyQnIZ2kKG2k/yRnIN2kW", "2kRzInIN2lxzHa", "r2fYBgLJ", "2lhzInMe2kFzInIQinIO2kFzHnIO2kFySq", "2ypzITIX2yqG2k/zHDIO2yqG2yJyP9Mc2ye", "2lhySIdyQnMe2kJzHG", "q29VA2vKignYywi", "q2fIyMfNzq", "2kFzHnMb2lFyP9IX", "2kpzHTIN2yByP9IZ", "2kRyQnMi2ytyQq", "q2HVB3nLigeGChjVzhvJDcbMCM9TigeGDhj1C3rLzcbZB3vYy2uGD2L0Acb0AguGAw5NCMvKAwvUDhmGBgLZDgvKlcbHBMqGzg9Uj3qGBwL4ig1VCMuGDgHHBIbVBMuGC3vWCgXLBwvUDcb3AxrOB3v0igfZA2LUzYbHigrVy3rVCI4", "2ypyQnIV2kKG2yhySDIN2k4", "qwrKihLVDxiGzMLYC3qGzM9VzcbHBMqGEw91j2XSihnLzsb0AguGy2fSB3jPzxmGyw5KihbYB3rLAw4GAgvYzs4", "vhDVlwfYBsbKDw1IyMvSBcbYB3C", "tg90CYbVzIbJywXVCMLLCYbHBMqGzMf0igLUigeGC21HBgWGyw1VDw50lcbHBMqGAxqNCYbLyxn5ihrVigzPBMLZAcb0AguGD2HVBguGyMfNlG", "2kJySDMi2ypzHnMkinMf2lpzHnMi2yi", "2ltzInMb2kFzHIdzHDI32kJzInIU", "t25LlwfYBsbKDw1IyMvSBcbYB3C", "qwXTB25KCW", "2kJzITIN2lByQq", "2lByUTI3inIV2yxyQnMeinMf2yByRDIV2le", "2kFzHnIN2ltyQTIX2kFzGYdyP9Me2k3zGTMk2ylzIIdzHnIZ2yCG2yxyTcdzHDIQ2yJyTDMr2yqG2kJyQnMi2kFyQnIPinIV2yhyUs4G2kFzHnMi2lByUsdyP9Me2kRyRnIX2yRyQnMkinMe2ytyUDIX2lyG2kJySY4", "u3rHCNqGBgLNAhqGyw5KigXLyxjUihrOzsbMB3jTigzPCNn0lcbHBMqGAwyGEw91ig5LzwqGAgvSCcbHC2SGysb0CMfPBMvYigf0ihrOzsbNEw0UieLMihLVDsbOyxzLihnOyxjWihbHAw4GB3iGyw4GAw5QDxj5lcbZDg9WigfUzcbHC2SGysbKB2n0B3iU", "2kFzG9IQ2kGG2kFzHnMi2llzHIdzInI52k/yRYdyP9Me2kRzG9IX2kFySDIN2kOU", "2kFzHDIZ2k0G2ypzHcdyQnMk2kFzHTIN2kRzIG", "rNvSBcbIB2r5iei", "2ytzIcdyP9IZ2kRyRTIV2yxyQIdzHDIZ2k0G2kFzHnIO2kFySDMd2yJyR9IminIX2ylzHsdyP9Me2kJyP9IX2ypzInIVinIO2yRyQTIO2lNyQIdzHnMc2kFyUDIV2kKGt3bLBIbgB29KiezHy3rZinIN2ytzHDMb2kRzInIT2kKG2lNyTnIN2yyG2kRyRnMk2kGG2kFzHnMc2yRzHsdyP9Me2lRySnIN2kBzITIPlG", "2k7yT9IPinIJ2ypzHcdzHnIJ2lpyQnMi2lKG2ypyP9Mf2yqG2yxyUsdzGTIN2yRzHDIPinMf2ltyQTIX2yRyP9IQ", "uwfTyxiGywWTzgLUicHKCMLLzcbHChjPy290kq", "2kFzHnI12k/ySsdyP9Me2lNzHnMi2yO", "2ypzITIX2yqG2k/zHDIO2yqG2kJyP9Me2kRyQnIN2k/zHa", "2ypySDIN2yByTcdzG9Mk2kJzHdO", "2lNyTDMk2leG2ytzITMf2yJzHIdyQnIZ2ypySq", "rhjPzwqGzMLNCW", "2klzG9MeinMd2kFzHsdyS9I52lhyQDIF", "v2vLA2X5ihnOB3bWAw5NigXPC3q", "2kRyT9Mi2lhzIIdyUDIN2yxzHcdyPDMk2yFyNW", "2kZyS9MfinMd2kFzHDMeinMd2yqG2kRzHDIX2yRzHTIP2iWG2yJzG9MeinI52lBzHnIPinIO2kRyQTI22lhyQcaZinMf2lhyP9IQinMb2yOG2kFzHnIJ2lpyQnMi2lKUinMf2yxyQTIN2liG2ytzHnMf2kJyQTIV2kyU", "qMfRzwqGCg90yxrVzxm", "2kJzInIV2lhyQsdyQnIX2yJyQTMk2yyG2yxzHIdyP9Me2ytyQnMg2iWG2yJyS9Mk2ytyQsdyS9Mh2ytyQsdyQTMd2yxzKDMeinIO2yFyPYdyQnIX2yJyQTMk2yBzGYdzHnMiinMf2lqG2kJyQTMi2lxzHnMhinMf2yyG2kFzHnIJ2ypzHc4G2kFzHnMi2kFzIIdyQnMk2kRzH9I22yuG2kJyS9IX2lNyQsdzInIN2ytzG9IN2llzITMginIJ2kJyT9IJlIdzHnMiinIN2ytzHnIO2yyG2kJzITIQ2lNyQnMd2iWG2yxzHDMd2yyG2yRzHTIN2lpyQnMdinMg2yJyUsdyO9Mk2llzInMe2yRyQIdyO9MiinMg2kJyP9IQ2yOU", "2lpzG9IXinMd2kRzITIXinMb2yOG2ypzInIO2kFzITIPinMi2kFyRDIV2kKG2yJzHDIO2kRyTnIO2lNyTc4", "2lpyP9Mg2k/zInIQ2lqG2yhzInMe", "2yhyRTIN2laG2yhySDIN2k4G2yxyTnMi2yRyQq", "q2fSy3vSyxrLicyGyNvPBgqGBxKGCgXHBG", "2kJyQTIQ2k3zGDI4inMb2yRzHTIF", "2kRzG9IX2kFySsdyQnMb2yJySDMfinMg2lBzITMblG", "rNjVBNqGCMfPC2u", "uM9Tyw5Pyw4GzgvHzgXPzNq", "v2HVBguGBwLSAW", "2kJyQTIY2yRyRYdyTnMi2yRyQq", "2yFzIcdzGDMkinIN2ytyO9IZ2kFySYdyS9I52lhyP9IQinMi2kJySDMi2kRzITMginMi2ypyP9IX2kGG2yhzIIdyTnMd2yqG2kJzInIV2lhyQs4G2yxzHDMd2yyG2yRyS9IN2lNyRYdzHnMiinI12lNyQcdyUDMe2yRzGYdyQTMi2lxzHcdzHnIZ2lNySDIN2kRzGYdzHDMginIN2ytyO9Md2ytyJcdzHnMd2yBzHYdzHDI0inIJ2k3yS9MginMf2yyG2yJyRnIO2kKG2lNyP9IV2yRyQs4G2kJyUDI22yFyPYdzGDMk2yCG2lpzG9IXinMd2kRzITIX2iWG2yhyP9Mc2lhyPYdyP9Me2yxzHnI12yiU", "2yhyS9IQ2yi", "rhvTyMjLBgWGy3vYBdO", "Bg9HzG", "2lpzHnI32kKG2k7yTTIN2le", "2yhzITIQ2kFzHDMk2yyGqJeY", "2ypzInIN2lhyUsdzHDIZ2ytzInMc2kK", "2lNzITI0inIO2ytyR9MkinIJ2yGG2kRzInIZ2kOG2kpyS9Mf2lhyJcdzHDI5inIO2lhzInIQ2yRzHIdzInIU2lByP9IXlG", "t3bLBIb0AguGBgLUAYbPBIbHihjLz3vSyxiGyNjVD3nLCIbSAwTLienOCM9TzsbVCIbtywzHCMKSig5VDcbMCM9TigeGzMLSzsbWCMv2Awv3ig9YigLUC2LKzsbHBM90AgvYigfWCc4", "twvHBcbJywXJ", "u2fTzsbTB3zLBwvUDcb3AxrOigeGBMv1DhjHBcbNCMLWigXPA2uGAg9SzgLUzYbHigHHBw1LCIWGD29YA3mGyMLJzxbZigfUzcbMB3jLyxjTlG", "2k7ySDI02yJzGq", "q2fSy3vSyxrLihLVDxiGBwvHBa", "2lpzG9Mi2kG", "2yxyQnIQ2k/yPG", "uhvZAcb0AguGCgXHDgzVCM0GD2L0Acb5B3vYigXLz3mSigvHC2LLCIb0AgfUihnXDwf0CYbMB3iGyMvNAw5UzxjZlG", "vhvUysaOzhjHAw5LzcK", "2ypzGDMk2le", "t2LSigfKzhmGy2fSB3jPzxmGD2L0Ag91DcbYzwfSigz1BgXUzxnZlG", "rwrHBwfTzq", "2kJzITI62lFzIIdyP9Me2yhyRnMi2kFyQIdyP9Me2lxyUTMk2lhyQsdzHnMiinIJ2ypzHnMdinMf2lqG2yxyQTMg2yJyUDIminMe2ypzHTMhinMf2lqG2kJzITIO2yBzIIdyUDI22yqG2yJzHDI0inIO2k/zITMeinMe2ytyO9Md2yqG2kFzHnI32kJzITI52yOUinIN2k7yQTIN2leG2yBzInI5inMi2kFyRDIVinMf2lNySDMi2yhyJcdzInMf2kFyQTIS2yxyUDI0inIJ2ypyQTIXinMf2yyG2yxzG9Mf2yqG2yhzITMh2yuG2yBzGDIZinIN2ytzGDMk2kRyP9Mf2yRzHTIN2kOG2lNyTnIN2yyG2yxyP9IQ2kFyRTIV2lqG2llzITIN2k/yQsdzHDMginI62yRySsdzHDINinIQ2k3ySY4G2kFyS9IJ2yqG2k/zG9IQ2yJySsdzHnMiinIO2kRyP9IU2k8G2kpyR9Mi2yRyQsdyO9MiinI52yByR9MdinIT2kFzHnIPinI12k3zITIPlG", "2lNyR9IZinMf2lpzHnMi2yi", "2lxzInIXinIN2ytyQTMf2kFySDMk2yyG2kFzHnIT2lhyQsaO2k/yP9Mf2kJzHcdzInIO2kFySsK", "qMfYyMvSBcbYB2XSB3v0", "2kZzITMf2kFzInMk", "2kFyQTIT2yhyUcdyP9Me2lxzHTMblIdyP9IU2kRyP9IX2yCG2yxzHIdyP9Me2ylyP9Mk2yxyQsdzGDMi2yiG2yJyP9Md2kRyQcdyP9Me2kZySDIN2yxyP9IQlG", "2kRyRnIV2yRzGsdzG9Mk2kJzHcdyRnIN2ytySZO", "2lhzHDIN2yy", "rhvTyMjLBgWGCMvHCIbKzwX0igzSEq", "2yJzH9IV2yhzGYdyQTMg2ltzITMb2iWG2yRyUDMg2yOG2kFzHnMi2llzHIdyQnMk2llzITIVlIdySDIN2kZyUsdyP9Me2llzITMi2kOG2yJyP9Me2lpzHTIN2ypySYdzInIN2ytzHDI02lhzInIO2kFyQTIminMi2kZySDMr2kGG2kRzGTMe2yqGmtuWinMe2yaGmJaWinIZ2lNySsdzInIY2yJzKDIVinIN2ytzHDI02yOU", "qxbYAwnVDa", "2kRyRnIV2yRzGsdyR9Mf2kJzHcdyQnIL2lpzHTIN2k8G2kFzHnI12k/ySsdyUDMe2yKG2kJzHTI0inMf2kFyPTMe", "2ytzHnMd2kRzGsdyP9Me2k7zHnMb2yRyJcdzHDMh2yuG2ytyTnMd2yqG2kFzHnMd2kRzGsdzInIQ2ylzHnMk2yqG2kFzHnIL2lxyP9IO2kFyQI4", "q3jLyxrPBMu", "2kFzHnIO2k/zITMeoG", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IX", "2lhySIdyO9IO2yRyTIdzHDI32kJzInIU", "rNvSBcbIB2r5iee", "2yxzHIdyP9Me2yBzInMfinIJ2yGG2yxyUDMe2zhzGIdzHDMginIN2ytyUDMc2ytyQDIminMe2ytyQnI32yyG2kFzHnIZ2yhzHnMklG", "2lFyUDMf2yRyQsdzHDMc2ytzITIP", "2ypzITIX2yqG2kJyP9IXinI52ypyS9Mk", "ugXHBIb0B3rHBa", "rNjPzwqGzwDN", "qSoPy2HHBwvSihbHC3rH", "2kVyQnMr2kOG2kZyS9Mf2ymG2yxyS9IQ2ylzITMfinI52ytzIsdyP9Me2yxySDMb2ylzITMglG", "2kJzITI02lRzKDMeoG", "2kFyUDMf2yqG2k7yT9IPinIJ2lpyQnMi2lKG2kZyR9Mk2k/yQq", "uMvHCIbKzwX0CW", "tgvTB24", "tNvTyMvYCYbHCMuGzxn0Aw1HDgvZicHnAwzMBgLUlvn0iePLB3iGzxf1yxrPB24PigfUzcbUDxrYAxrPB24GDMfSDwvZigfYzsbHChbYB3HPBwf0zsbMB3iGy29VA2vKigzVB2qUie5VDcbHihn1yNn0Axr1DguGzM9YigfKDMLJzsbMCM9TigeGzg9JDg9Yig9YigrPzxrPDgLHBIWGzxnWzwnPywXSEsbPzIb5B3uGAgf2zsbHignOCM9UAwmGy29UzgL0Aw9UlG", "tg9NigL0ihrVig15igrHEq", "2yFyP9Mf2leG2ypzITIX2yq", "rNjLzq", "r3jPBgXLzcbJAgLJA2vUigjYzwfZDa", "yMfUyw5H", "2yxyRnIN2yBzITIP", "2kpzHsdyUDMe2yO", "2lpyUDIX2kFyQTMdinMc2lhzITIO2kKG2yxzHIdzH9IV2yhzGYaO", "rhvTyMjLBgWGC2HYDwDZ", "2ytyQnMg2kK", "v2vPz2H0ignOyxj0", "txvZywTOyw4", "2kFyRDMb2lGG2kFzHnI12yBzGq", "2kRyRnIV2yRzGsdyQnIN2ytyQnIN2leG2kJzGTIO2lByQsdyS9Mb2ytzITIP", "2kZzITMf2kFzInMkiokaKYbcEsbnB2HHBwvKievSBwfZCNK", "2yxyR9IX2kJzIG", "2kFyS9MfinIN2ytyTDMg2ye", "2yxzHnIO2yy", "2kJySDMi2kRzITMginIO2kFySq", "2kRyRnIV2yRzGsdyQnIN2ytyQnIN2le", "sg93j3mGBxKGChjVz3jLC3m/", "2lhzITIZ2kOG2ypzITIX2yqG2lNzG9IZ2yOG2kJyP9Me2kJyP9IX", "2kFzHnIZ2yxyP9Mg2kKG2kFzHnI52yxzITMc2kK", "2ytyQnMginIO2yJyR9IX2kK", "t2TYysb0ywDPBMuGD2L0AcbTzwf0", "qMfYyMvSBcbIzw5JAcbWCMvZCW", "uNvZAW", "thvUy2HLB24GBwvHDa", "2lpyRnMr2ytyQIdzInIY2yBzGZO", "C21HBgWGBg9HzG", "2lhzHTIS2kKG2yxyR9IU2yByQq", "2kZyQnMg2kKG2yxyQ9Me2kVyP9IQ", "CgXHBM5Lzc4", "r29VzcbTB3jUAw5N", "rw50zxiGDMfSDwvZihbLCIaXmdaGzYbMCM9TihrOzsbWCM9KDwn0igXHyMvSig9YihLVDxiGCMvJAxbLlG", "mtK3meP6u1zRCG", "2kRzHDIX2yRzHIdzITMi2yxzIIdzInMf2kZzH9Mi2k8", "zs5NlIbnB20NCYbRB3nOyxjP", "twvHDcbHBMqGDMvNzxrHyMXLihrHz2LUzq", "2ylyTnI32kK", "2kFzG9IQ2kGG2kFzHnIX2ylzHsdyP9Me2ytzIIdyQTIT2kOG2kFzHnIO2kFySDMd2yJyRW", "uhjPDMfJEsbWB2XPy3K", "u3r1zMzLzcbNCMfWzsbSzwf2zxm", "ugfZDgeGy2fYyM9UyxjH", "ww91CIb3zwLNAhqGyw5KihbYB2DYzxnZ", "2kFyQnI52kO", "s2fOAW", "2ylySDI5inI52lpzHnMk", "2kJyP9Mc2kRzGW", "u3rHCNq", "v2HPDguGDg9HC3q", "ww91j3jLigXVC2LUzYbMyxn0zxiGDgHHBIbUzwvKzwqSihDOAwnOignVDwXKignVC3qGEw91ig11C2nSzs4GqwrKide1mokaKZi1mcbJywXVCMLLCYbHBMqGA2vLCcbWCM90zwLUigDVB2qU", "2kFzHnMf2ypzHDMe2kFyQIdyP9Me2lRySnIN2kBzITIP", "2yByS9Md2kFzGDMk2yCG2kJzHnIO2yy", "2lJzH9IX2ymG2yxyP9Mk2yqG2yJzHDIZ2kRzGTMk2yuUinIN2lpyRDIOinIN2ytyQnIN2leG2yByP9IT2yRyQsdyQnI32yBzGYdzInIN2yByQIdyQnIQ2lBzHsdzHnMi2k0G2kFzHnMd2kRzGs4", "rgf5idq6ifvWCgvY", "tgfUzg1PBMuGDhDPC3qGkgjHCMjLBgWP", "sw5JBgLUzsbKDw1IyMvSBcbJDxjS", "u3rYywLNAhqTyMfYign1CMW", "q2fSy3vSyxrLihLVDxiGy2fSB3jPzxmGyw5KihbYB3rLAw4SigfUzcbNzxqGysbYzwfKEs1TywrLig1LywWGCgXHBI4", "vxbWzxiGlYbmB3DLCIdIGjmGncbKyxLZ", "2yxyRnIV2lhyQsaO2lNyR9IZinMi2kpySDIYkq", "2kJyS9IO2yJyS9IP", "CgXHDgu", "2kZySDIS2yRySq", "u3vNyxjJyw5LigP1AwnL", "sgfSyxDHicH0ywHPBMKGAgfSDMeP", "2ytzInIO2yRyPYdzHDIZ2ytzInMc2kK", "qwXTB25Kig1PBgS", "qMfYy29KzsbZy2fUBMvY", "2yJzH9IV2yhzGYdyQTI22k7zITMfinMi2kFzHnMi2llzHIdzHDI0inIO2yRySTMk2k8G2ypzGDIN2yRyQs4G2llzInMr2k8GmtuWinMe2yaGmJuWinIZ2lNySsdzHDMginIN2ytzG9IN2lhyQcaO2lhySTIminMf2ypySDMi2yByQDIminI52yRyTnIminIQ2yxySsKU", "u3DHCa", "thvXBwf0igfSlxfHzgK", "2yxyUDI42yxzH9INinIO2yRyUDIQ2yxyRYdyUDMe2yKG2kFzHnMd2kFzGDMk2yRzHIdzInMf2yByQnMh2kFyQTIminMi2kFzHnMb2kFzITIV2kKG2kFzHnIT2ylzITMc2yRyQsdzHDMg2yFyPYdyTDI62yRySDIPlIdyQnI52lBzH9INinMf2yxzG9MginMk2lpyQnIOinIU2yhzGTIN2yyG2yJzGTMe2yiG2yJyO9IX2yiG2yJzHDI02kFzG9MeinMb2yOG2kFzHnMc2ytyQnIminMi2kJyUDI2inIN2ytzHDMg2kRyRnIN2kOG2yhzITMh2kCG2yxzG9Mi2yByP9IQinI62yRySsdzHDMd2kRzInIO2kKUinIN2ytyO9Mb2lBzHcdyQTIO2lNyRYdyUDMg2yFyP9IminMi2kFzHnI52kZySIdzGDMkinIN2ytyS9I52lhyP9IQinMi2kFzHnMg2ltyP9I3inMh2yxyPYdyP9Me2ytzIIdyQnMk2yhySDMc2yJyPY4", "qMfYyMvSBcbZCxvHDa", "vMvNzxrHyMXLihnHBgfK", "2kVzHTMkinIN2ytzHDIX2yhzGIdzInIX2yhyUsdyP9Me2k/yP9Mf2kJzHcdzHnMd2kRzGDMdlG", "2kFzHnIQ2ylzITMk2yu6", "2yhzITIQ2kFzHDMk2yyG2k8", "u3vIC2nYAwjLCNmGB25SEq", "2llyQnIV2kK", "swyGEw91ihvZzsbIyxjJB2rLihnJyw5UAw5Nlcb0AguGyMfYy29KzsbUDw1IzxiGAxmGC2vUDcb0BYb0AguGB3bLBIbpCgvUiezVB2qGrMfJDhmGzgf0ywjHC2uGDg8Gz2v0ig51DhjPDgLVBIb2ywX1zxmU", "sgfTBwvYign1CMW", "2yByUnIN2yuG2kRzGTMk2ytyJcdzHDMg2kFyS9IOinMe2ytzHnMkinMe2yCG2k7yQnIX2kKG2yJzHTMi2yuG2ypzInMk2lmUinMe2yGG2kRyUDIO2kOG2llzInMr2k8G2yRzInMfinIX2kFyRDIPlG", "vgfYz2v0CZO", "r3jPBgXLzcbWAwDLB24", "zMf0lG", "2kJyT9IN2lFySYdzHDMh2lhzInIZ2kK", "2llzITIQ2yJzHG", "2lByUTI3inMd2kRzGsdyR9IN2yxyQnMe", "2lJzH9IX2ymG2yxyS9Mg2yJyRYdyUDMe2yKG2kFzHnIO2yByTc4G2yBySTMr2yqG2kFzHnIO2kFySsdzHnIT2k8G2kFzHnI12k/ySsdzInIN2lhzGDI52yFyJcdzInIX2kZzHnMk2ymG2kVyP9IO2kRyQsdyUDMe2yKG2kFzHnIJ2lhyTI4", "2kJzHnIN2yBzGZO", "2ltzInIX2kJyQsdyUDIV2lm", "twfRzsbHig5LDYb3zwvRBhKGCgXHBG", "DhjPyw5NBgu", "2lpzHnI32kKG2lFyRDMk2yByQq", "qMfUyw5H", "u3r1zMzLzcbPBNrLC3rPBMvZicHTDw1IyxiP", "2lxyP9IT2kGG2kFzHnIQ2lFyQnMk2yi", "uM9HC3rLzcbZD2vLDcbWB3rHDg8", "rNjPzwqGzMfSywzLBcaODgeNyw1LEweP", "2lByUTI3inIV2yxyQnMeinIO2ylyQnI22kKG2yxyRDIN2yRyR9IP", "2kFzG9IQ2kGG2kFzHnMc2yRzHsdzHnMd2yqGmtaWinIS2lhyP9MfinMf2yyG2lNzHnIO2kKG2kFzHnMf2yByQTISinIJ2yGG2yxzHIdzInI12yhyQTMdlG", "rhvTyMjLBgWGy3j1BMnO", "v2vPz2H0icHRzYK", "yMfN", "2yxzITMh2iWG2ltyP9MkinIJ2yGG2ylzH9Mi2kKG2kJyR9Mi2yyG2lpzG9IX2iWG2kpzIcdzGDIN2ypzH9IPinMd2kFzHDMe2kKU", "2kJyQTIY2yRyRYdyQnIZ2lhyUDIPinMi2kZySTIHinMf2yBzH9INinI62kFzHnIO2yVyPYdyR9Mh2yJzHI4G2ylzHnMeideWmcdzHnMaidiWmcdyS9I52leG2yJySDIN2ylyQcdyQTMc2k/zHDMdinMb2yOG2kFzHnIJ2yJySTIN2yyU", "t20GqwXP", "2kZySDIN2yu", "2lpyP9Mg2k/zInIQ2lqG2yhySDIN2k4G2kpzIcdyQTMi2yByQsdzGDMkinIN2ytyQnMk2kOG2yxyUsdyRTI22kFySs4", "2yxyUDMe2ylyQsdzInIN2k3yR9IPinIO2kRySTMi2zhyRYdyS9I52lhyP9IQinMd2kRzITIXinMf2yyG2lRzITIXinMf2kCG2kRyRDIZlG", "2ytzGTMk2kOG2kFzHnMf2yByQTISinIO2lmG2ylzITMf2yCG2kFzHnI62ldyP9IM2yRyQsdzHDI0inMf2lpyRnMe2kKUinI22yRzGDMhinMf2yyGWQVyTDMg2yeG2yxyRTI12lxcUY4", "rgvSzxrL", "2kRySDIN2yOG2kpzInMb2leG2yFzITIVinIO2k/zHDIO2yq", "qMfZDgvYBwe", "2ytzIcdyUTMk2zhySDMg2kCG2k3yP9IS2kKG2yhzIIdyT9IX2yRzGTIPinIN2ytyQTI52kFzHDMeinMf2lKG2kFzHnIO2yRyP9Mg2kFyQTIminMh2yByRDIV2zhyQYdyP9Me2lxzGDIT2kKG2k/zIIdzInIN2ytyQTIN2lhzITIUinIN2ytzHnMkinMb2yJzGI4", "2kFzHnMk2yJzHsaXoIdyRnIZ2yuG2ypyP9Mf2yqGknIX2kZzHnIminI12k/ySDIminI22yFySDIminMd2kRzGDIminIV2lhyP9I52yRzHIK", "q2HLC3q", "uMLZzsb1CcbVBNrVihLVDxiGDg9LCY4", "q29YBIbMBgfRzxm", "2kFyRDMb2lG", "2yRzInMf2yRzHG", "yNKGywjVDxq", "2yxzG9IX2yJzHTIPinIO2ltyP9Mf2yRzHa", "rgf5idu6ieXVD2vY", "vhj5ifbYBYaOzgvTBYK", "qMfYyMvSBcbOAxaGDgHYDxn0", "rxHLCMnPC2vZigzVCIbLywnOig11C2nSzq", "2k3zHDI2inIJ2yxzITMg2yOG2kJzITIV2k7zHcdzGDMkinIN2ytyR9Mi2lhyQsdyP9Me2k/zHDMi2yRyQs4G2k/ySDIN2lpyP9IQinI12lRzITIX2kKG2kJyQTMc2yJzHcdyPDMg2yCG2yxzHDMd2yyG2yRzGTMe2yqG2kFzHnIQ2lNyQcdyTnMi2yRyQsdzGDMkinIN2ytyQTMf2lhzITMg2iWG2ytzG9MginIN2ytzHTIQ2kFzITISinMf2kRzGDIN2yJyQTIPlIdzHnMiinI52yByR9MdinI22lRyTYdzInIN2lFzIIdyO9MiinIO2kRyP9IU2k8G2kpyR9Mi2yRyQsdyTTI62lCG2kpzIcdzGTMe2kJyJcdyP9IZ2kpzHcdyR9Md2kRzInIXlG", "twfNBMvZAxvT", "uMLJzsbTBYDHBw1HCG", "2yhzHTIS2kFzHG", "ugvHCG", "2lhzITIZ2kOG2ypzITIX2yqG2kJyP9Me2k/zHDIO2yq", "rNjLzs13zwLNAhqGzxHLCMnPC2uGCgLJDhvYzxmGkgr1BwjIzwXSicyGyMfYyMvSBcK", "2lNzHTIO", "mJa3ndzeuvvsuuu", "tgf0ihb1BgXKB3DUig9Yihb1BgWTDxa6", "2kRzITMginMf2kZzGDMb", "2k3zHnMk2kGG2ytzInIY", "2yxzG9IX2yJzHTIPinMc2yxyRsdzG9IN2yxzHcdzHDI32kJzInIU2kK", "2kRzGDIN2k3yQq", "2kWG2kJySDMi2kRzITMg", "2kFzHnMk2yJzHsaZoIdyO9IO2le", "2yJySTMg2ymG2kFzHnMg2yFyP9IX2k/zHYaO2ypyRnMfkq", "uhvSBcbMCM9Tig92zxjOzwfKigzVCIbIywnRihDPzhrOlG", "2kFzHnIY2yRyQIdzInIN2ytyS9Mf2yByQsdyP9Me2llzITIN2k/yQsdzGDMkinIN2ytyT9IO2yRyRG", "u3vZAgKGkhnHBg1VBIbYB2XSkq", "txvSDgL2AxrHBwLU", "2kRyQ9IO2yRyQG", "2yxzHIdyO9Md2kRySsdyP9Me2yxzG9Mf2ytyP9IQinIN2ytzHnMkinIN2kRyR9IX2lpyQTIminMi2yxzHDMd2yyG2yRyS9IN2lNyRYdzGDMkinIN2ytyQTMf2kFySDMk2yyG2kFzHnMc2yJzITIPinIN2ytzGTI12yRySDIPinIY2yOG2kFzHnIT2k/zITIVlIdzHDMf2ypzHIdzITIY2yJzKDIVinIN2ytzHDMk2yCG2kZzInINinIN2ytyUDI22yqG2yhyP9Me2yJySTMginMk2llzITIVinI02yJzITIPlIdyP9Me2yBzInI5inIN2ytyO9I02yFySsdzH9MiinIN2ytzG9IX2yRyP9IQ2yRzHIdzHDMi2yBzInMh2yRyR9IX2kFyQI4G2ytzIcdyUDMg2k/zGYdzHDI02ypzHnIPinMb2yOG2kFzHnMd2ytzIsdzHnIN2llzHsdyR9Md2kRzInIXinIN2ytyO9Mi2yqU", "2kJySDIQ2ylyP9Me", "Ew91CIbIB2r5ig1HA2vZigL0igfUzcbWCM90zwLUlxjPy2GGzM9VzcbJB3zLCNmGysbSB3qGB2yGAxqUiev2AwrLBMnLihrOyxqGAxqGyNvPBgrZig11C2nSzsbVCIbZCgvLzhmGCMvJB3zLCNKGAw4GAgvHBhrOEsbWzw9WBguGAxmGD2vHAYWGC28GBw9ZDcbWzw9WBguGzg8GBM90ig5LzwqGAxqU", "2kFzHnMk2yJzHsaZoIbmzwDZ", "C2fUzhDPy2G", "2lNzHIdyP9Me2kRyT9IO2yRzGG", "q2XVC2uTz3jPCcbKDw1IyMvSBcbWCMvZCW", "u3rYyxDIzxjYEsbQDwLJzq", "uhjLC3mGDgHLihjVCguGzg93BIb3AxrOihLVDxiGzwXIB3CGzML4zwqGyxqGEw91CIbZAwrLlG", "q29UC3vSDcbHigrVy3rVCIbIzwzVCMuGDxnLlG", "2kFyTnIQ2lhzGYdzGDMkinIO2lhzIa", "vgLWCW", "2ypzITIX2yqG2kJyP9Me2kJyP9IXoG", "ww91CIbJywXVCMLLCYbHCMuGywjVDMuGEw91CIbNB2fSicG", "q2f1BgLMBg93zxi", "2kpyS9IO2yJyUDMk", "u2fTzsbPzgvHihDPDgGGysbZDhjHAwDODcbVCIbJDxj2zwqGyMfYlG", "2kRzHTI02yRzGq", "2kFzHnMi2llzHIaO2ypyRnMfkq", "vgHPCYbHChaGBMvLzhmGsMf2yvnJCMLWDcb0BYb3B3jRlG", "2llzHnIN2kJzITIP", "v2fSBNv0CW", "qMvLDhjVB3q", "2kFzHnIO2kFySsdyUDMe2yKG2ypyQTMb2ymG2yxzHIdzInIX2kCUinIN2yBySTMeinMd2kpzHTMdinIO2kRzGTI52k/yJcdzInI42yFySDMdinMf2lpyQTMc2yRzHsdzInIX2ypyQnMdinMb2yOG2kFyQTIS2kFzHYdyTDMi2kFyQnI52ymU", "2ypyP9IX2kG", "q3vJDw1Izxi", "2lpyRnMc", "rM9YigjLz2LUBMvYCZO", "2kJySnMi2leG2ypyQTIN2yy", "rgf5idi6iez1BgWGyM9KEsb3AxrOihnSAwDODgX5igrPzMzLCMvUDcbLEgvYy2LZzxm", "qM9PBgvKihnXDwLK", "2kFzHnMk2yJzHq", "2ytzIcdyRDIN2kZyQsdyP9IQ2lRzITIX2kO", "zs5NlIbvChbLCIbtyxr1CMrHEsWGtg93zxiGu3vUzgf5lcbYzxn0ie1VBMrHEsWGvxbWzxiGvgH1CNnKyxKSieXVD2vYiezYAwrHEs4", "2kRzInMg2kKGknMf2lxzGDMr2kFyQsK", "2kJySDMg2kFzHDISinIQ2yxySDMk2yyG2yxzGDI12zhzHcdzInMf2kRyP9IO2lNyQsdyP9Me2kpzInIY2kFzHIdzInIN2ytyQTMd2lhyP9IX2kFyQG", "2lhzGDI5inIN2ytyQnIN2leG2yxzHIdyP9Me2kpySDI2inMe2ytyTTMh2leG2yJyP9Me2lhyRnMelIdyQTMf2lhzITMginMc2yJzIIdzInMf2k3yQTIN2kWG2yhzInIX2yuG2lxyRs4", "2lpzHDMdinMf2ylzHnMk", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIG", "ww91CIbIywnRigLZihn1ChbVCNrLzcbVBIb0AguGyMvUy2GUieXVD2vYihrOzsbIyxiGDg8GEw91CIbJAgvZDcbHBMqGChjLC3mGAxqGDxaSihDPDgGGEw91CIbMzwv0ihbSyw50zwqGB24GDgHLigzSB29YlG", "qMvUzcb5B3vYigvSyM93lcbSB3DLCIb0AguGD2vPz2H0igjLAgLUzcb5B3vYigHLywqGyw5KigXPzNqGAxqU", "ww91CIbKyxrHihDHCYbKzwXLDgvKigzYB20GDgHPCYbKzxzPy2uU", "2kRzHDIX2kK", "2llzH9Mc2kOG2yxzHIdyP9Me2k/yP9Mk2kO", "sg9Szcb5B3vYigjVzhKGC3rYywLNAhqGB24GEw91CIbLBgjVD3mU", "q2fZzwLUihbYB3rLAw4", "ugvHCYbHBMqGy2fYCM90CW", "rMfSywzLBcbZyw5KD2LJAa", "rgfYAYbJAg9JB2XHDgu", "tgfTyIbTyw5KAq", "2kJyT9IN2lFySYdzHDIZ2ytzInMc2kK", "ww91CIbHDMvYywDLihDLAwDODcbPCW", "q2HLCNjPzxm", "2yxzH9Me2kJzITIP", "2ypzHTIN2yhyQq", "rgvJBgLUzsbIzw5JAcbWCMvZCW", "vhvYBMLW", "2yRzInMf", "q2HPChmGyw5KihbHy2THz2vKihnUywnRCW", "2kJzG9IQ2yRySDMk2kCG2yByP9Mb2lNyQDIminMi2yhyP9Mk2k/yQTMh2kCG2kJyQTIU2kRzHnMbinIT2lpyQcdyP9Me2yBzInI5inMi2kFzHnIZ2ytyP9Me2kNyJcdzInMf2yhzITI0inMf2yByQTISinMi2kFyRDIVinMk2yByP9IZ2kGG2kFzHnMd2yqUinIN2ytySTIO2kFyR9MkinMi2kFzHnIJ2ypzHcdyP9Me2yxyQTMg2yJyUsdyQnMk2k/zInMdinIS2llyOs4G2ytzIcdzHDMg2kFyUDIQ2ymG2lByUDMk2yhyQsdyO9MiinI52yByR9MdinIT2kFzHnIPinMf2lhyTTMk2kNyJcdyP9IZ2kpzHcdyR9Md2kRzInIXlG", "2lByUTI3inMd2kRzGsdyQnIN2ytyQnIN2leG2kZyP9Me2lm", "u3f1yxq6", "tg93zxiGywjZ", "2kpzInMf2yRyRnINidmGknIY2yRyQIdyP9Me2lpzHDMdkq", "2yhzHnMb2yqG2lhzInMf2yO", "2lNzITI0inI02yxyS9Mk", "ww91CIbICM93C2vYigrVzxnUj3qGC3vWCg9YDcbJyw1LCMeGyMfYy29KzsbZy2fUBMLUzY4GvhLWzsb0AguGBNvTyMvYig1HBNvHBgX5lcbVCIb0CNKGq2HYB21Lig9UiefUzhjVAwqU", "qMfZyM91C2e", "2k/zH9Mi2yyGknIS2yuP", "2kFzHnMd2kRzGq", "2lhySIdzHDI52yxySq", "2ytyS9MhinMf2yhzITI0inMi2llzHIdzHDIZ2kZzHc4", "tg9Nz2vKihLVDxiGD2vPz2H0oG", "qMLJzxbZ", "rhvTyMjLBgWGuNvZC2LHBIb0D2LZDa", "2yxzGDMk2lqG2kpzG9Me2kKG2yxzHDMg2yJyUDIPlIdyP9Me2yxyTnMd2ytyQsdzGDMkinIN2ytzG9Mf2yRyQsdzInMd2kFzHsdzHDIX2kKG2kJyQTIN2ypzHnMh2kCUinIV2yOG2kJyR9IN2kBzHcdyO9IT2lpzHIdzHnMf2kCG2kRzG9Mi2yyG2yxzHTIQ2lJzHs4", "ww91CIbKywLSEsbUzwvKCW", "2k/zHYdzHDI52k/zHcdzHTIY2yJzHcdzHDMg2kFyS9IOlIdzG9Mf2zhzHcdyUDMe2yKG2yBzGDIZinIN2ytyRTI32kKG2yJyRTMe2yOG2kFzHnIO2lhzInIQ2yRzHIdyQ9IN2kJyQI4", "2ylySDIN2lxzITIN", "2kJzHnITinI32kFySTIS", "rwfZEsb0BYbLyxqGysbSB3qGD2L0Ag91DcbMzwvSAw5Nigz1BgWU", "uMvXyxeGD2L0AcbTzwf0", "2kFzHnMd2kRzGsdyP9Me2k7zHnMb2yO", "2kJzHTIZ2kRyRTIV2yuG2yxyUDIN2k/zHnIPie1PzMzSAw4Tu3qGsMvVCIdzHnIQ2ylyR9Mk2leG2kFyRDIQ2yRyP9IS2ypyJcdzInIN2ytyO9IX2ylyP9MfinIQ2ylyR9Mk2lhzITIPlIdyP9Me2ylzITMfinIN2ytyUTIW2kFyPTMk2kKG2kRzGTIX2yRyQnMk2kKG2ytzG9MeideWmcdyRnIX2kFzHDIminMi2kJyQTIU2kRzHnMbinIT2lpyQcdyT9IX2yRzGTIPinIN2ytyT9IO2k4G2yJyP9Me2yxzHTIQ2kWU", "r2HLzq", "DgHLihnSzwvWigHVCM1VBMuSihnVBgqGyxmGysbZDxbWBgvTzw50igLUig1HBNKGy291BNrYAwvZlIbjDcbTyxKGAgvSCcb3AxrOihnOAwz0zwqGC2XLzxaGDgLTAw5Nihn1y2GGyxmGDhjHDMvSlcbIDxqGAxqGAxmGBM90igeGy3vYzsbMB3iGAw5ZB21UAweUifnLzsbHigrVy3rVCIbMAxjZDcbPzIb5B3uGyxjLihbYzwDUyw50lcbVBIbTzwrPy2f0Aw9Uig9YigHHDMuGysbOzwfSDgGGy29UzgL0Aw9UlcbHBMqGBM90igzVCIbJAgLSzhjLBIb3AxrOB3v0ihn1CgvYDMLZAw9UlG", "2yhySDMg2lqG2kJySDMk2lmG2kJyP9Me2kJyP9IXinIU2ytzGsdyP9Me2lhyO9IZ", "2k3zInIN2yJyTnMk", "rhvTyMjLBgWGBgf0zxjHBcbYywLZzq", "2ypySDIY", "2ldzG9IX", "2ltyQnMhinIU2kFzHDMe", "2kFyR9Mr2yOG2yBzGDIZ2ymG2yRzInMf2yRzHIdySDIN2k3yQsdzGDMkinIN2ytyO9IZ2kJzInI5inI52ltyP9MginIN2ytyRnIZ2yuG2yRySDIQ2kFyRs4", "qwn0AxzPDhK", "2k/zH9Mi2yyG2yxzGDMk2k/yQsdzHnMe2ylzHnIOinMi2kFzHnMf2k7yJcdzInIJ2yhyTTMeinMf2lxyR9IXinMe2yRzH9INinIN2ytyS9Mf2ymG2kFzHnIV2yFzHTMkinIY2yOG2kFzHnIZ2ytzHDMi2yyG2yJyP9Me2lpySDIV2yRzHI4G2ytzIcdzHDIN2kJyQTIN2ypzHnI0inIZ2yxzGYdzHDMf2ypzHIdyQTMb2ypySsdzGDMkinMf2ypzHDMeinIY2yRyQIdyS9Mf2ypyJcdyO9MiinIJ2yJzHDMk2kZyPYaZinMf2yyG2kFzHnI32k3yP9Me2kGG2ytzIcdzHTIO2kFyQTMklIdzHnMiinIO2kRyP9IU2k8G2k/zInINinMe2ytyS9Mk2yJzHnIPinIJ2yGG2lNzHTIV2ymG2lNzHDMe2yRyQsdzGTIX2yRyQnIP2iWG2kFyS9IJ2yqG2k/zG9IQ2yJySsdyP9Me2kpzInMelG", "qMLJzxbZicHZAg9YDcbOzwfKkq", "twvHBhmGCgvYigrHEq", "2lpzG9Mk2leGknIY2kJyP9IV2yOG2lNyP9Me2yOG2kFzHnIO2lhzInIQ2yRzHIK", "2yxzHIdyUTMk2leG2kpyRnMh2llyQDIminMf2yByP9IZ2kGG2ytzHnMf2kJyQTIV2kyU", "2kFzHnIX2kZzInI5inMe2ytyQnIN2ylyQsdyP9Me2yxyRnIN2yBzITIP", "u3bHy2uGDgHLBsbVDxqGD2L0AcbHigrHEsbIzxr3zwvUlcbLlMCUifnHDhvYzgf5lcbuDwvZzgf5lcbuAhvYC2rHEs4", "q29VA2vKihDOAxrLihjPy2u", "2ltyP9Mi2lhzHDINinMb2lhyP9IU", "tgv0DhvJzq", "2kRzInIZ2kOG2kpyQnMk2ly", "ww91CIbNB2fSigLZign1DhrPBMCSihnVihLVDxiGD2vPz2H0igLZigDVAw5NihvWlIbszxzPzxCGB2LSCYWGC25Hy2TZigfUzcbKCMLUA3mSihrYEsbJDxr0Aw5Nide1mokaKZiWmcbJywXVCMLLCYbHBMqGD2fSAYbTB3jLlG", "2yBzGDIZinIN2ytyRDIX2ypyQsdyQnIZinI52ytzIsdzHDMk2ytyJcdzHnI02lRzHcdyO9I52ytzIsdyP9Me2lxyR9IXlG", "2yhzInMeinMf2k/zHDIZ", "sgfYAxjHicHZB3vWkq", "vML0yw1PBIbe", "tweNyw1VDwW", "q2HHBMDLoG", "2kFzHnIZ2yyG2yJyP9Me2yBzInI5inMi2kFzHnMi2llzHIdzInIN2ytyT9Mi2yqG2yJyP9Me2yByTnIN2lCG2yJyP9Me2yFyR9Mb2iWG2yJyP9Me2k7yT9IPinMi2kFzHnMi2kZyQnIN2kOG2kFzHnMe2yOG2k3yS9IO2kRzH9IN2iWG2yJyP9Me2kpyTDMg2kFzGsdyP9Me2ytzIIdyTTMb2kRzH9INinIO2yBzGDIZ2ypyJcdzInIZ2kZzHcdzInIY2yBzGYdzInMf2k3yP9IV2kVyQTMdinMf2lKG2kFzHnMf2k/ySDIOlIdyR9MkinIO2yRyP9Mg2kFyQIdyTDIT2yRyQDIminMb2kFyRDMg2kCG2kJzHTIQ2lNyP9Mf2yqG2yxyUDIN2yFyPYdyQnIT2ldySs4", "2kZyS9Mf2ymG2kJzITI52yxzHnMh2iWG2yJyP9Me2kpzG9MeinIN2ytyUTMg2yOG2kJyP9Me2kJySDMi2kRzITMginIO2yRyUTI32yOG2yxzHTMhinMd2kRzITIXlIdyP9Me2kpyR9Me2kKG2lNzHnMjinIL2yBzHYdyQnMk2llzInMr2k8G2kFzHnI52lBzHcdyO9MiinIO2yRyS9IX2zhyUsdyP9Me2kFyS9IQ2lhyRnIN2lKG2lNzHTIVinIN2ytzHTIN2lmG2kFzHnIJ2lxyRDIN2keG2lByUDMk2yhyQDIminMb2lRyP9Me2kJzI9INinMf2lqG2yxyRDIQ2kFyRnMhlG", "2kFzHnIQ2lhyP9Mk", "2kFzHnMk2yJzHsaXoIbqDxnO", "v2vLA2X5ihjLCg9YDhmGB24GEw91CIb3zwLNAhqGyw5KignHBg9YAwvZ", "2ytyQnMginMd2kFzHDMe", "2k/zITMdinIX2yJzHDMkinMf2ltzInMk", "2yBySTMi2yqG2yJyT9Me2yJyUsdyQnMi2llzHIdyRnIZ2yxzGYdyUDMe2yKG2yxzInIN2llzII4", "qMfRBgf2yq", "2yhzITIQ2kFzHDMk2yyG2lpzIG", "BwvHBNmGChvZAcaOy2HLC3qSihnOB3vSzgvYCYWGDhjPy2vWCYKSifb1BgWGBwvHBNmGChvSBcaOyMfJAYWGyMLJzxbZksWGtgvNCYbTzwfUCYbSzwDZlIbbzNrLCIb0AgvTlcb0D28Gzgf5CYbVzIb1ChbLCIbHBMqGBg93zxiU", "2kJyP9Mc2kRzGYdyP9Me2k3yP9Me2yRyQtO", "q2HPysbZzwvKCW", "2kRzInMb2yG", "qMfYyMvSBcbZAhj1z3m", "rNjVBNqGzgvSDhm", "2kJyUDIVinIU2kJySDIPinMi2kJzInIS2yJyRYdzHDIV2lhyQa", "2yxyQ9Me2yVyPZOG2kpyQnIXinIZ2kJyQTIminMe2yJySsdyO9IT2k/yJcdySDIN2k3yQsdyP9IR2yBzITMg2iWG2kpyQnIXinIU2yxzITIZ2iWG2ytzInIXinIS2yxyUDIPlG", "sg9UzxK", "DhvI", "rvOTyMfYiezYzw5JAcbWCMvZCYaOC2T1BgWGy3j1C2HLCIK", "r3jPBgXLzcbZzweGyMfZCW", "2kZyQnMg2kKG2yxyTa", "C3vPDgfIBguGzNjVBsbKyxKGB25L", "q2HPy2TLBIbJDxjYEq", "rgf5idi6ieXVD2vYicHSzwDZlcbJywX2zxmSigfICYK", "2kFzHnIO2kFzIG", "2kRzHDIX2yRzHTIPinMf2yy", "Cgf0DhK", "rM9YihrOzsbYzwfYihnOB3vSzgvYlcbPBxbVCNrHBNqGzM9YihnOB3vSzgvYihnOyxbLigfUzcbMzxDLCIbPBMP1CMLLCY4", "2lpzHDMdinI12yRyP9IV2yRyQq", "2ylySDI1", "2yxyUDIV2yyG2kJzITIV2k7zHcdzGDMkinI02lRzHcdyP9Me2lNyTTMe2kFyQIdzInIN2ytyO9I52lxyP9IOinMi2kFzHnMg2yJzHDIminMi2yxyTDIN2k/ySDMhinIN2ytzHDMd2lpySDIN2kOG2yJyP9Me2kJzGTMi2ytzITIN2kOG2yJyP9Me2k7yTTIN2leG2kFzHnMi2lhzGTMklIdyP9Me2kpyR9Me2kKG2lNzHnMjinIL2yBzHYdyQnMk2k3yS9Mr2yyG2kFzHnMg2yJzHsdyO9MiinIN2ytyQTMc2ytyTDIN2kOG2yxyQTMb2kFzInIQ2kNyJcdzInMe2yRzHYdyO9Mg2yJyP9I5inMf2k7yQTMe2yhyQs4G2ytzIcdyUDMg2k/zGYdzHDI02ypzHnIPinMb2yOG2kFzHnMd2ytzIsdzHnIN2llzHsdyR9Md2kRzInIXinIN2ytyO9Mi2yqU", "2kpzInIY2yyG2kpzG9Me2ym", "uhjLC3mGDgHLigjHCMjLBgWGB3iGzhvTyMjLBgXZihvWigzYB20GEw91CIbJAgvZDcbVBIbHigzSyxqGyMvUy2GU", "rNjPzwqGzM9VzhmGkgzYAwvZlcbICMvHzgvKignOAwnRzw4SigzYAwvKigzPC2GP", "2ltzG9I02yJzG9IP", "v29YA291Da", "2ypyRDMd", "2kFzHnI12yBzGq", "vMvNzxrHyMXLigzYAwvKihjPy2u", "twfSyMfU", "2kFzHnMg2yFyP9Mk2kK", "qMvZyxjH", "vxbWzxiGy2HLC3q", "qMLJzxbZicHSB25NigHLywqP", "qMfSywrPigjYzwfK", "2ypzInIO", "sgf3yxDZAgK", "2kZzHTMk2yCGlYdyTnMh2leGknMf2kVyP9Me2iWG2kFzHnIZ2lNySsdyQnIQ2k3yR9IV2yCG2kxzHTIQkq", "vgvHihDPDgGGBwLSAYbHBMqGC3vNyxi", "sw5JBgLUzsbKDw1IyMvSBcbWCMvZCW", "mJmWotG4DKPVrMvd", "2kJyP9IX", "tgvTB25HzguGD2L0AcbZDwDHCG", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kKG2kJyP9Me2k/zHDIO2yq", "txvOywXHyMLH", "2lpzHDIN2yByQsdzInIN2ylzGtO", "u2HHA3nODwTH", "2lhzGDIX2yhyQsdyRTMe2yhzITIPinIO2kFzHnIV2yxyQnMe", "r3LTyxDPimk3ie1VAgfTzwqGrwXTyxnYEq", "2yhyP9I12yJzHnMk2kCG2k7yTTIX2kFyOsdyQnIN2ytyTDMe2lxyQq", "s25LzxmGywXTB3n0ihn0CMfPz2H0lIbqDxnOihLVDxiGAgLWCYbIywnRigfUzcbSB3DLCIb0AguGyMfYigfSB25NihLVDxiGBgvNCYb1BNrPBcb5B3uGzMvLBcbHihn0CMv0y2GGyMvOAw5KihrOzsb0AgLNAc4", "2lNyTDMk2leG2ylyTDIO", "2kZzInIO2ytyQIdyS9Md2yJyP9IQ", "yMfZAwnHBgX5ignHBg9YAwvZlcbWCM90zwLUigfUzcbJyxjICYbPBIbWB3DKzxiGzM9YBs4GvgHLEsbJyw4GAgvSCcbPzIb5B3uGzMLUzcbPDcbOyxjKihrVihjLywnOihLVDxiGy2fSB3jPzxmGzNjVBsbMB29KlcbIDxqGDgHLEsbHCMuGBM8GyMv0DgvYihrOyw4GysbUB3jTywWGBwvHBc4Gu29TzsbJB250ywLUigeGBg90ig9Mihn1z2fYlcbZBYbYzwfKihrOzsbSywjLBc4", "2kFzHnMd2yJyUsdyQ9IN2kJyQIdyRnMg2kJzGY4G2kFySDMb2lKG2kJyP9Me2ldySDIN2lKG2kJySYdzHDMginI62yRySsdzHDINinIQ2yFySIdyRnIZ2yxzGY4", "rNjVBNqGC3f1yxq", "2kFzHnIQ2lhyP9MkicJyP9Me2lhyO9IZinIN2ytyT9Mi2yRzHcK", "vhLWzsb5B3vYihf1zxn0Aw9U4OcM", "rhvTyMjLBgWGChvSBg92zxi", "twfUzgfYAw4", "twfZAgvKihbVDgf0B2vZ", "2kFzHnIO2lFzHG", "qMvNAw5UzxiGDgLWoIbZDgfYDcb3AxrOigz1BgWGyM9KEsaOmIbVCIaZigrHExmPlcbJAg9VC2uGzhvTyMjLBgXZigjLzM9YzsbIyxjIzwXSCYWGyw5KigLUy3jLyxnLihrOzsb3zwLNAhqGz3jHzhvHBgX5lG", "u2f2zsbMB29K", "A2CGCgvYihDLzwSU", "2kFzHnMd2kFzGDMk2yRzHIdzInIN2ytyQnIX2yOG2yJzInIX2ypyP9Mi2kO", "ug9TzwDYyw5HDgu", "ywz0zxiGzxHWzxjPzw5JzsbHBMqGD2L0AcbHignVywnO", "2k/zInMg2kFyQG", "2kFzHnIJ2lhzGTIN2yuG2kRzGTIX2yRyQnMk2kKG2ytzHnIT2lxyQDIminMi2kFzHnIJ2yJySTIN2yyG2ytzHnIJ2ypzHcdyP9Me2yxyT9IO2yJyRI4", "rgf5idm6ieXLz3m", "2lhyUTMk2yeG2lxyUTMk2le", "2kRyUDIO2kFzHIdyQnI52k8G2kFzHnIQ2yxySDMk2yy", "rMvTywXL", "wMfSywjPyq", "r2X1DgvZ", "2yhzInMeinIO2kFyR9MkiokaKYaZinIJ2yRyP9Mf", "u29IAwe", "2kpzHTIR2yK", "2k3zHnIN2yJyQsdyT9IT2yRzHTMk2kK", "2kpyRDMf2kFyTIdyO9Mf2yRzHTMk2kKGkejdqueG2yHfqueP", "2lpyQTMk2yeG2ytzITISinIV2yRyRYdzHnMk2yhyQG", "qMfYyMvSBcbSDw5Nzxm", "2yFyR9Mb2ymGka", "2klyRTIXinIQ2k3yR9Mk2kS6idi2inMg2yJzGDMf2kJySsaYmdi2", "qMfJAW", "rhvTyMjLBgWGB3zLCMHLywqGDhjPy2vWCYbLEhrLBNnPB24", "2kFzGDIQ2k0G2kFzHnMd2kFzHDMk2lhyPYdzHnMe2yxyS9IT", "2kFzHnMk2yJzHsaYoIdzHnMi2leGknIX2kZzHnIminIZ2yxyP9Mg2kNyJcdyQnI32yyP", "2kRzInIZ2kOG2kpyS9Mf2le", "BgvHzG", "zYdcTYbgyxq", "2yhzInMeinIO2kFyR9MkicJyRnIZ2yuG2ypyP9Mf2yqPiokaKYdzITMi2yxzITMg", "2kVzHTMkinIN2ytzHDIX2yhzGIdzInMg2llzKDMeinIN2ytzInIY2yyG2yJySDINinIX2kFyS9MdinMi2kFySDMb2lNzHY4", "2kFyRDIZ2kGG2lpyUDIX2kFyQTMdinMi2kJySDMi2kRzITMg2ypyJcdzInIU2k8G2k7yT9IPinMi2kZyQnIN2kOG2kZyP9Mh2llyQs4", "2lhyS9Mf2kFyQIdyQTMi2lBzITIT2yRyQsdzHDIO2lpyT9IPinMe2ytyRDIX2ypyQsaO2kFzHnIO2k/yP9Mk2kKG2yJyP9Me2yBzH9IN2yRyQsKUinIN2ytyR9IN2yRySDIPinIN2ytzG9IO2yRySDIPinMk2lNzHTMkinIO2kFySDIminMi2kFzHnI12lRzITIX2kKG2yRyUDMg2yOG2k/yP9Mf2kJzHc4G2kFzHnMb2yJySDMfinIN2ytyTDITinIO2yRyQTI52ytzKDMfinMf2lKG2yxyR9IX2kGU", "2kFzHnMd2kRzGsdyP9Me2kZyP9Mg2kJzIG", "2kJzITIS2yRyQcdyP9Me2ylzITMfinIN2ytyUTIW2kFyPTMk2kKG2yxzHIdzGTIN2lNyR9IPie9Wzw4GrM9Vzcbgywn0CYdyP9Me2yxzGDIQ2yJyRDIPlIdzHDIT2kRyP9ISinMg2kRyJcdzInIN2ytzG9IN2yxzITIX2kCG2kJyQTI02kRyUTMeinI52ytzIsbivfrquYdzInMb2yOG2yxyQTI12yhyRDIN2kOG2kJyQTIV2lNzHDMh2kCGknIY2yOGq2HYB21LinI52ytzIsdyO9Mg2k/ySDMi2yRyRYKUinIO2lNyTIdyP9Me2yxzHTIQ2kZyP9IQinIN2ytzHDIT2ytzITIPinMf2yxzG9MginIQ2ypzInMginMg2kFzGTI12kKU", "2ypzITIX2yqG2kJyP9IXinIO2ylyQnI22kKG2yJyP9IZ2lNyQq", "2kFzHnIQ2lhyP9IO2yRySW", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kKG2kJyP9Me2k/yP9Mf2kJzHa", "tgf0ihb1BgXKB3DU", "2kFzHnMh2k/zGq", "2ypyP9IY2yRzHIdyQnIX2yJyQTMk2yy", "A2CGyw5KigDVigjHy2SGDg8", "uMvKihnHDwnLihbHC3rH", "mtzVqufLqxu", "v2f0zxiSihrLysbVCIbJB2zMzwuGD2L0Ag91DcbZDwDHCIWGB3iGD2HVBguGzNj1AxqU", "q3v0DgLUzW", "2kJzHTI0inIO2lhzITIZinIO2kFzHnIO2kFySq", "2lhzGDIX2yhyQsdyRTMe2yhzITIPinMf2kFyPTMe2kK", "r3jPBgXLzcbNCMv5ig11BgXLDa", "2kFzG9IQ2kGG2kFyS9MfinIN2ytyTDMg2yeG2yJyUDIV2k8G2kFzHnIZ2lNySDIN2kOG2lNzHnMjinIN2ytyO9Mc2yqU", "vxbWzxiGBwvHBNmGDgHLihrVCcbOywXMlcbSB3DLCIbTzwfUCYb0AguGyM90Dg9TigHHBgyUievHy2GGBxvZy2XLigLZihrYywLUzwqGDhDPy2uGysb3zwvRlG", "vgfOAw5PihnHBgfK", "zhvTyMjLBgW", "twvHC3vYzsbVAwWGD2L0AcbHihnWB29UlcbHBMqGy29VAYbIEsbIywTPBMCGB3iGyM9PBgLUzY4", "rvOTyMfYign1CMW", "2lpzHDIN2yByQsdzInIN2ylzGsdyQnIN2ytyQnIN2le", "2kRzITMginI02yJzG9Mk", "u3rHBMrPBMCGy2fSzIbYywLZzq", "r3jHCgvZ", "rgf5ide6ifvWCgvYicHJAgvZDcWGyMfJAYWGC2HVDwXKzxjZlcbHCM1Zkq", "2kRzHDIN2lhzITMginMd2yqG2lNyTTMe2kK", "2kFySDMb2lKG2kFzHnIV2kFzHDIO2ytySIdzGDMi2yiG2lhyP9IZ2ymG2yxzHIdyUTMk2leG2yxyPYdyQTMc2yJzKDIZinI42yFySDMd2iWG2yJzHTIY2zhzHnMh2yuG2kJzH9IV2yJyOs4", "2yxyRTI32lFyQs4", "2yxyP9Me2kRzIIdzGDMk2kRyP9Mf2yRzHG", "2lhzGTMfinIN2ytyQnIN2lhzG9Mi2k8", "u3rHCNq6", "q2fUDgfSB3vWzq", "vhjHAw5PBMCGnokaKZuGzgf5CW", "2lhyS9MfinIO2yRyP9Mg2yOG2ytzHnMi2llzHG", "2kRzGTIX2yRySDMkinIN2ytyO9IZ2kJzInI52yO", "tg90CYbVzIbZDwDHCIbHBMqGz2HLzsWGyw5Kigv2zw4GysbZBwfSBcbWAwvJzsbPCYbOAwDOigLUignHBg9YAwvZlG", "2ytzITMf2yJzHG", "2ltyQnMhinIR2kFyQnIQlIdzHnMiinMd2yxzKDMe2kOG2kpyS9IO2yJyUDMk2yyG2ypyR9Mh2iWG2ylzHnMeideWmcdzHnMaidiWmcdyS9I52leG2kpzIcdySTMi2zhyRYdyP9Me2k7yT9Mi2kFyQI4G2yJyRTMe2yOG2kJyP9Me2ymG2kxzHIdyP9Me2yJySTMginIO2yRyQTIJ2kVySsdyQnIN2ytzHDMk2kKG2yJyP9Me2yxzHnITlG", "2kFzHnI62k/yPW", "2yxzGTIV2lhyQTI0inIJ2yhyQTITinIN2ytzG9IN2yxzITIX2kCUinIN2lpzHDITinIO2kFzHnMd2kFzHDMk2lhyPYdzHnMe2yxzInMc2lKGknMf2k3yQTIN2kWGsfruufmPlG", "2kpyTTMbinI12yBzGsdzHDIU2lxyTq", "2yxzHTIQ2kW", "2kFzHnIT2ytzInMk2kFyQIdyP9Me2ltySDMc2yRyQsaO2ypzHTIN2yhyQDIminIO2lpyQnMi2lpyQDIminIO2ylzHnIN2yJyQsK", "AgvSCgz1BcbIywn0zxjPys4GqMvUzwzPDhmGzgvWzw5Kig9UihrOzsbZDhjHAw4Gyw5Kig5VihnPBMDSzsbWCM9KDwn0ihn1AxrZigv2zxj5B25LlIbzB2D1CNqGyw5KihzHCMLLzcbMB29KigDPDMuGEw91ihnVBwuUieLMihLVDxiGAw1TDw5PDhKGAxmGD2vHAYbVCIb5B3uGAgf2zsbHig1LzgLJywWGy29UzgL0Aw9UlcbHC2SGysbKB2n0B3iU", "ysbWCM90zwLUihrOyxqGBgfJA3mGC29TzsbLC3nLBNrPywWGyw1PBM8GywnPzhmSihnVigL0igrVzxmGBM90ihjLCgXHy2uGzM9VzcbWCM90zwLUlIbtB21Lihn0DwrPzxmGBg9VAYbHDcbQB2LUDhmGyw5KihnRAw4Sigj1DcbLDMLKzw5JzsbPCYbZDgLSBcbSAw1PDgvKigfUzcbTAxHLzc4", "2lFyQnMc", "qMvUy2GGChjLC3m6", "2ylzHDIXinIN2ytyR9Mk2yy", "2lJzH9IX2ymG2yxyS9IQ2ylzITMfinMi2kFzHnIO2kFySsdzGTIX2yRyQcdzHDMginIX2kZzHnMk2ymUinIN2k/zGDI5inIN2ytyO9IX2lyG2kJySDIS2ytzITMdinMe2k3yRYdzHDINinIQ2ylzGs4", "2k/zHnMi2ylyQTMkoG", "qxbWig93BMvY", "2k/zGDI5inIN2ytzHDMg2lxyQsdyQnIX2kZzHnMk2ypyJcdyO9IZ2yFzHcdzHDMginIN2ytyS9Md2yJyP9IQinMe2ytzHDIO2kRyR9IMlG", "sgvPz2H0icHJBsK", "2yhySDMg2lqG2kJySDMk2lmG2yByP9Mk2yuG2kJyP9Me2k/zHDIO2yq", "u3rHCNqGD2L0AcbKDw1IyMvSBcbLEgvYy2LZzxmGyMvJyxvZzsb0Agv5j3jLigvHC2LLCIb0BYbJB250CM9SigfUzcbSB3DLCIbYAxnRlcbHDM9PzcbHzhzHBMnLzcbLEgvYy2LZzxmGDw50AwWGEw91igXLyxjUihrOzsbMB3jTlcbHBMqGDxnLigeGC3bVDhrLCIb3AxrOihrOzsbIyxjIzwXSlG", "s2LJA2jHy2S", "vgHLihnHBwuGzgLZAcbNCMLSBgvKlcbIywTLzcbVCIbHAxiTzNjPzwqU", "2lhyUTMk2ye", "qwXLEgfUzhjPyw4GBgL2zxi", "2ytyP9Mg2k/zHDIN2yRzHIdyQTMi2yRyS9IQinIO2kFzHnIO2kFySq", "u2fTB3nH", "2lpzInI02yOGknIX2yJzHcdyS9Me2yxzInMgkq", "u3rLywr5lcb3AgLJAcbZDwL0CYbHig1HAw50zw5HBMnLigDVywWU", "tg93zxi", "2kVzHTMkinIS2kFzHTIO2yOG2kJyP9Me2k/zHDIO2yq", "ssbMB3vUzcb0AguGChjVzhvJDcbIDxqGAxrZig51DhjPDgLVBIb2ywX1zxmGyxjLBID0ihjLy29YzgvKlIbbzgqGAxqGzNjVBsaIq3vZDg9TigzVB2qIlG", "2kWGWRCG2k/zH9Mi2yy", "rhvTyMjLBgWGC2HVDwXKzxiGChjLC3m", "2kJyP9Me2kJyP9IX", "2yxyTnMf2lq", "rNvSihDPDgGGB2LSigfUzcbSzw1VBG", "qsbOzwf2EsbZExn0zw0Sihn1AxrLzcb0BYbWzw9WBguGD2L0AcbLEhbLCMLLBMnLigfUzcbNB29KihnSzwvWlIbjzIb5B3uGz2v0ihrPCMvKlcbHzgqGysbYzxn0igrHEs4", "2ypySDMd2k/zITMhinIO2lpzG9IX", "t3jHBMDL", "2lhzITIZ2kOG2ypzITIX2yqG2kJyP9Me2kJyP9IX", "zgvYAxzLzcbMCM9TigfUigfTAw5VigfJAwqUifn0DwrPzxmGyxjLig1PEgvKlcbHBMqGyw55igjLBMvMAxqGBg9VA3mGy2XLyxjLCIbPBIbIzwDPBM5LCNmGB3iGB2XKzxiGywr1BhrZihrOyw4GAw4GCgvVCgXLihDOBYbOyxzLihrYywLUzwqGzM9YigeGD2HPBguUieL0igrVzxmGBM90ihjLCgXHy2uGzw5VDwDOihbYB3rLAw4U", "qwrKigeGy3vZDg9TigzVB2q", "uMLJzsbWDwrKAw5N", "sxqGy292zxjZihnTywXSigDHChmGAwyGEw91CIbKAwv0igLZBID0ihzHCMLLzcWGyNv0igL0igrVzxnUj3qGyNvPBgqGBxvZy2XLigfUzcbPC24NDcbHihn1yNn0Axr1DguGzM9YihjLywWGzM9Vzc4GugLJAYbVBMuGD2vSBc1RBM93BIbWCM9KDwn0lcbHBMqGzg9Uj3qGy29TyMLUzsbZzxzLCMfSihn1ChbSzw1LBNrZihrOyxqGy29UDgfPBIb0AguGC2fTzsb2AxrHBwLUCYbZBYb5B3uGzg9Uj3qGz2v0ihrVBYbTDwnOihDPDgHVDxqGBM90AwnPBMCUiefZAYbHigrVy3rVCIbPzIb5B3uGDgfRzsbTzwrPy2f0Aw9Uig9YigHHDMuGysbOzwfSDgGGy29UzgL0Aw9UlG", "2kRyRnIV2yRzGsdyQnMk2yByR9Me2kFzIG", "2ypzHcdyQTMf2lhzITMg2kKG2kJyQTI02kRyUTMeinMb2yRzH9INinI52ytzIsdyP9Me2kZyS9MfinMd2ytzHY4G2yxzHTIN2lpyQcdzHnMe2yxyQnIQ2k/yPIdyO9MiinMe2yGG2yJzGTIQ2ymG2lBzITMclG", "sw5UzxiGy2HLC3q", "rg9UDxq", "r3jPBgXLzcbRzwjHyG", "sw1WB3j0yw50igzVCIbIB25LCYbHBMqGAw1TDw5PDhKUifLVDxiGyM9KEsbTywTLCYbPDcbMCM9Tihn1BMXPz2H0lcbIDxqGzgvMAwnPzw5JEsbPCYbJB21TB24GzxzLBIbPBIbZDw5UEsbJB3vUDhjPzxmUieL0j3mGyMvZDcb0BYbNzxqGDgvZDgvKigzPCNn0ihrVigTUB3CGAwyGEw91ig5LzwqGAxqSihnPBMnLig1VCMuGAxnUj3qGyMv0DgvYigfUzcbJyw4GyMuGAgfYBwz1Bc4", "r3jPBgXLzcbSAxzLCG", "twLSAYbJAg9JB2XHDgu", "tg93zxiGDgHLigjHCIbRzwvWAw5NihLVDxiGyMfJAYbMAxHLzcWGzM9YihrOzsbOyw1ZDhjPBMDZlG", "rxH0CMeGB2LSigfUzcbNAgvLigLUignVB2TPBMC", "s2HVC2HHzG", "s2fSzq", "2kFzHnIZ2yxyP9Mg2kK", "2kJyRDMi2kFzHnMk", "shvTBxvZigrPCa", "2yxzHTIN2lpyQcdzHDMginIJ2yJzHcdzITMi2yu", "rMf0icHNkq", "2kZzITMf2kFzInMkinIO2lhzIa", "q2fUBMvKihnHCMrPBMvZ", "2kJyT9IN2lFyPYdzHDI02yJzITIP", "rgfPBhKGDhjHAw5PBMCGjIbHy3rPDMuGAM9I", "vgHLigjHCIbYzxn0CYbVBIb5B3vYihvWCgvYigjHy2SUieXVD2vYigfZigLMihnPDhrPBMCSigTLzxaGEw91CIbIywnRihn0CMfPz2H0igfUzcbRBMvLCYbPBIbSAw5LihDPDgGGEw91CIb0B2vZlG", "r3LTyxDPifbYBW", "2ltySDMk2k3yQq", "2yxzInIY", "2lpyRDIOinIJ2yxyP9Mf2yOGkeXHDcbqDwXSzg93BIKG2kpzIcdyUDMc2ytyQtO", "qxzLCMfNzsb3zwLNAhqGkgTNkq", "rwfJAcbZzxnZAw9UihDVCMTZihLVDxiGD2HVBguGyM9KEs4Gr29VzcbMB3iGyMvNAw5UzxjZig9YigLMihLVDxiGDgLTzsbPCYb0AwDODc4", "2kFzHnMf2ylzHnMk2kFyQIaO2kJyT9IN2lFyS9IminMb2lhyP9IUinIO2kFzHTMk2yFyJcdyS9Mf2ymG2yxzGTMe2yOP", "2lpyUDIXinIT2lhyP9IX2yO", "qMLZy3vPDhm", "2yhyT9Mk2leG2yxyTnMe2kRyQG", "2kJySDMiicJyQTIS2lhzITIO2yOP", "2ylySDMg2kJzITI3", "vgfWigfNywLUihrVignVBMzPCM0", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kK6", "2ytyP9Mg2kZySIdyQnIN2ytyQnIN2le", "2lhySIdyQnIN2ytyTnI52lhzITIP", "2kFzHnIU2lByP9IXinMi2kFzHnMb2kFzG9Mh2kKG2kJzITI62lFzInMhinIO2lpzH9Mi2ytyQs4G2llzITIN2k/yQTMhinI52ytzIsdyP9Me2yxyT9Me2yJyQcdzHDI0inIO2kRzHDMg2lKG2kFzHnIO2lhyRYdzInMf2yxzG9MginIQ2lByP9Mk2yiG2kFzHnMf2lNyR9IP2iWG2yJyRnIX2lNyP9IQinMd2kJzITIX2kKG2kZyR9Ml2kCG2yxzHDMd2yyG2kRyQTI52kGUinIN2ytyO9IT2lpzHIdyQTIN2k7yR9MhinMf2yyG2kFzHnIJ2ypzHc4", "2lNyRnIPinIO2yRyTG", "2lByUTI3inIN2ytyRDIO2yqG2ytyQTIT2kOG2yJyP9Me2yxySDMb2yiG2kVyP9IO2kOG2lNzHnMjinIS2yByQnMdlG", "vgHLihbYB2r1y3qGAxnUj3qGAw4GDgHLigrHDgfIyxnLlIbzB3uGy2fUigfKzcbPDcb5B3vYC2vSzIbMCM9TicjbzgqGysbJDxn0B20GzM9VzciU", "2k7yT9IPinIJ2ypzHcdzHnIJ2lpyQnMi2lKG2ypyP9Mf2yq", "tg93lwzHDcbhCMvLAYb5B2D1CNq", "q29UDgfJDa", "2yBySTMr2yqG2kFzHnIO2kFySsdzHDI5inIQ2kVyQnMk2kOG2kFzHnI42yFySDIminMe2ytzGDIU2laG2kFzHnIU2ytzGDMklG", "2k3ySnMb", "tM8GzM9VzcbPCYbMB3jIAwrKzw4UifrOzsbPC3n1zsbPCYb0AguGyw1VDw50igfUzcbOB3CGB2z0zw4GEw91igvHDcbPDc4GvgHLC2uGyxjLigjLDhrLCIbZD2fWCYb3AgvUihLVDsDYzsbIzwLUzYbJB25ZAxn0zw50lG", "qw1PBM8GywnPzhmGkejdqueGyw5KievbqsK", "2ytzG9MeideWmcdyRnMfoG", "D29YA291DcHZksbVDxqGB2y", "thvWAw5PigjLyw5Z", "2kJyQTMg2ylyTsdyTnMi2yRyQq", "rhvTyMjLBgWGuM9Tyw5Pyw4GzgvHzgXPzNq", "2ytzIcdyR9MhinMf2lqG2yFyR9Mb2ypyJcdyUDIV2zhzHcdyP9Me2lpyUDIX2kFyQIdyQnIT2yJyP9Me2yOGmtaWinMe2yaGmtuWlG", "2kZzInIN2yhyQq", "u2fTzsbTB3zLBwvUDcbVBIbHBIbPBMnSAw5Llcb0BYb3B3jRihrOzsb1ChbLCIbJAgvZDc4", "2yJyP9MkinIO2lhzInIQ2yRzHIaO2kJzInIV2lhyQsK", "2k3zHDI1inMf2lpzHnMi2yi", "u2T5CIaOAgLNAc1WCM90zwLUihLVz3vYDcK", "2kFzHnMf2ypzInMg2kFyQG", "qxbWBgu", "nZGXotu5Dvvqy1zk", "2k3zHnMk2kGG2lxzInMk2kC", "2ypyRnMflIdyS9IS2zhzHcdzInIY2yBzGYdyP9Me2kpyS9IO2yJyUsdyP9Me2kZyP9MkinMd2yxyP9MginI52ltyP9MginIJ2ylyP9IX2yyU", "tg9N", "2kJyS9Me2kKG2kJyP9Me2kZySTIX", "2kFyS9IQ2ltySsdyR9Md2kRzInIXinMc2kJzHcdyP9Me2kFyS9IQ2k7yR9IN2yuU", "uMfPC2LUCW", "A2CUieXVzYb5B3vYihDLAwDODcbUzxH0ihDLzwSGDg9VihnVieKGy2fUignVBxbHCMuU", "tg93zxiGyw5KihjPC2uGyxmGAwyGC2L0DgLUzYbVBIbHignOywLYlIbxB3jRCYbXDwfKCYbHBMqGz2X1DgvZlG", "u29MDcbKCMLUAW", "rgvSzxrLigfSBcbTEsbKyxrH", "rM9VzcbZyxzLzc4GugLJAYbPDcbMCM9TihrOzsbSAxn0igfIB3zLigfUzcbLBNrLCIb0AguGz3jHBxmU", "tM8GD2vPz2H0igXVz2DLzcb5zxqUieXVzYb5B3vYihDLAwDODcbPBIb0AguGBw9YBMLUzYbHzNrLCIb0AguGyMf0AhjVB20Gyw5KigjLzM9YzsbLyxrPBMCSig9Uy2uGzxzLCNKGzMv3igrHExmU", "2k7yR9Mf2kFyQIdyRTIN2lhyRnMk2kK", "rw5LCMD5igrYAw5R", "rMXHDcbKDw1IyMvSBcbMBhK", "2kJySnMi2leG2ylySDI5", "u3rHBMrPBMCGzhvTyMjLBgWGy3vYBa", "2kFzHnIO2yRyP9Mg2kFyQIdyP9Me2ytzIIdyQnMg2k3zGDI42yFyPW", "2kRzITMginI32kFySTIS", "q29VA2vKihP1y2nOAw5P", "2kJzInIX2yOG2yxyTnMi2yO", "2kZyQnMg2kKG2lhzInMf2yO", "ww91CIbJywXVCMLLCYbHCMuGy2XVC2uGDg8GEw91CIbNB2fSicG", "tgfZDcb0Aw1LoG", "2kFzHDIZ2k0G2kJyP9IX2ypzInIVinMf2yByQTIS", "tMvZy2fMW6KGD2L0AcbTAwXR", "rw50zxiGEw91CIbHz2uSihDLAwDODcbHBMqGAgvPz2H0ignVCNjLy3rSEs4", "v2vLA2X5", "u3rHBMrPBMCGzhvTyMjLBgWGy2fSzIbYywLZzq", "2yxzG9IX2yJzHTIPinIX2yRyRYdyTDMi2lu", "2yxyRDI02yOG2ypySDMg2kG", "qwr2yw5Jzwq", "2kFzHnIQ2lRzITMk2le6", "2kFzHnMg2yJyUq", "2kpyQnIXic8G2ytzInIXiokaKYa0inIJ2yRyP9Mf", "u2vHCMnO", "2kJzHTI0inIO2lhzITIZinMf2kFyPTMe", "u2f2zwqG4PYtiokaLa", "qwjZ", "2lFyP9IS2yyG2ytyRDMfinIO2kFzHnIU2lByP9IX", "2kFyQnIV2kmG2kJyQTMf2kFySDMk2yyG2kFzHnIV2yxyQnMeinMe2kpzHTMh2kCG2kpyS9Mh2yqG2yhzIIdyP9Me2kRyRDMd2yuG2yJyO9Mc2yqG2k7yT9Mi2lhyQDIminMi2kFyQTIS2yByQcdyP9Me2kRzHDIN2lhzITMginIN2ytzHDIQ2ylyR9Mf2kKG2ytyRDIVinMf2kCG2kRyQTI52ytzHsdyP9Me2yhzInIX2yxyJcdzInIN2lpyQTIU2k/zHsdyTnIX2yRzGYdzHDIZ2kFyUDIVinMf2lKG2kFzHnIO2kFySs4", "2lpyUDIX2kFyQG", "ywz0zxiGEw91igXLyxjUihrOzsbIyxnPy3m", "2llyQnIN2k/zIIdyUDIN2k/zIG", "nePpqMXOAq", "2lhzGDIX2yhyQsdyRTMe2yhzITIPinIJ2yGG2yhzITIZinIO2yJzHdO", "2kFzHnMk2yJzHsaXoIdyRnIZ2yuG2ypyP9Mf2yqGqq", "2lByUTI3inIV2yxyQnMeinMf2kFyPTMe", "twvSyxrVBMLU", "2kZySDMk2kGG2yhySDMi2kO", "vw5KzxjOyw5KigjHCMjLBgWGCM93", "2kFzHnMd2kFzGDMk2yRzHIdzHDMf2ypzHIdzITIY2yJzKDIVinIN2ytyQTIX2ypzITIYinMi2kFzHnIJ2k/yP9IHinMb2yOG2kFzHnIQ2yxySDMk2yByJcdzHnMd2yBzHYdyQnMk2kpyQ9IXinI52ytzIsdyP9Me2yBzInMfinMi2yByQnI2inIN2ytzGTMe2kGG2yJyQnMk2kRyUDIOinMg2kFySYdzG9IQ2yRySs4G2yxzHTIQ2kZyP9IQinIN2ytyQnIX2yOG2yJzInIX2ypyP9Mi2kOG2kJyQTIU2kRzHnMbinMb2yOG2ypzHDMk2kKG2kFzHnMd2kFzGDMk2yRzHIdzInMf2ypzInMg2kFyQTMh2kFyJcdzGDIN2ylySDINinIN2ytzHDMe2lxzGIdzG9Mi2yRyS9IminMi2kFyQnI52k8G2lNzHTMh2kCG2ytzIcdyUDMg2k/zGYdyTTI62lCG2kpzIcdzHDI02kFzG9MeinMc2ytyQcdyO9MiinIT2kFzHDMelIdzInMf2kFyQTI02lhyQnMh2kFyTcdzGTIO2yqG2kFzHnMg2yJzHsdyQnIZ2kFyUDIN2kOU", "u3vWCgXLBwvUDhm", "2kJySDMc2yJzGG", "rgvHzgXPzNq", "2kFzHnI12yJyTsdzInIN2ytzHDIN2yRzInMg2yRySIdzInIN2ytySTMk2kOG2kJzITIU2kJzKDMi2kCG2lpyUDIX2kFyQIdzG9IQ2yRySs4", "twfSzq", "rMXHDcbKDw1IyMvSBcbWCMvZCW", "2lpyUDIXimk3", "2lpyUDIX2kFyQIdzInIV2yFzInMginMd2kRzITIXinMb2yOG2ypzHDMk2kKG2lxyUTMk2lhyQDIminMi2lpzH9MeinIQ2ypzHDMr2yqG2kFzHnMd2yRySYdzG9Me2yCU", "2kZzH9Mr2liG2k7yT9IQ2yOG2yJyP9IO2k/yOYdyP9Me2kRyRDIV2yO", "2ypyP9IO2yJySDMk2kCG2yxyT9IO2yJyRTIP", "A2CGka", "s2L3Aq", "qMvOAw5KlxrOzs1OzwfKigjHCMjLBgWGrNjLBMnOihbYzxnZ", "txKGD2vPz2H0igLZihn0DwnR", "sw5NCMvKAwvUDhm", "2kFzHnIL2lxyR9IN2leGms4W", "2lpzHDMdinIO2ytyT9MkinMf2ltzInMk", "2kZySTIX", "u2HHBxnPigjYzwfK", "2ytyQnMginIX2kFzITIO", "2k3ySDMk2lhyQsaO2ltzInIX2kJyQsK", "2yxzGTIV2lhyQTI0inIJ2yJyTDMeinMe2ytzGTIN2lNyR9IPlIdyP9IQ2kpzG9IVinMf2yyG2kFzHnMg2kOU", "2kFzHnIO2kFzIIaO2kFzHnIX2kpySYdyP9Me2lFzInMk2yqP", "t3bLBIbJyw1LCMeGDg8GC2nHBG", "sg93ig1HBNKGy2fSB3jPzxmGC2HVDwXKieKGzwf0pW", "2lBzITMbinIJ2yJzHcdyTDMg2yeG2yJzH9IQ2ltzInMbinIN2ytyS9I52lhyP9IQinMi2kFzHnIO2lhzInIQ2yRzHIdzH9Mg2kCU", "s2vLCcb5B3vYigjHy2SGC3rYywLNAhqGyw5KihrOzsbIyxiGy2XVC2uGDg8GEw91CIbSzwDZlIbqDxnOihrOzsbMBg9VCIbHD2f5ihDPDgGGEw91CIbSzwDZihvUDgLSihLVDsbZDgfUzc4", "uwf0yxLLzG", "twfXBhvIyq", "q2HPChm", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQIdyQnIN2ytyR9Mf2kJzHa", "rNjLBMnOigzYAwvZ", "2kJyQTIQ2lNzHDMeinIT2lpyQcdyS9I52lhyP9IQ2ymG2yJyQnIX2yJyQTMk2yBzG9IminMi2yhzITMh2kCG2ylyP9Mk2yxyQsdzHDI02kRySDMk2kFyQI4", "2yBzGDIZinIN2ytzGDMd2lhyQsdyQnIO2kFySsdzHDIZ2kRzGTMk2yuG2kpzIcdzHDMg2k3zHTMklG", "rMv0ysbJAgvLC2u", "wwvSBg93ihjPy2u", "2kFyRDIQ2yRyP9IS2ymG2kFzHnMk2yJzHDMk", "uMvHCIbKzwX0ihjHAxnLig9YigzHy2uGChvSBdO", "2kJyTDIN2lhyQq", "u3r1zMzLzcbWzxbWzxjZ", "2ypzInIZ2kKG2yxyT9IO2yJyRTIP", "rgf5idi6iez1BgWGyM9KEsbc", "2yFzITIOinIR2lhyP9IZ2kOG2kJyP9Me2kJyP9IX", "2ypyRnMf", "2ypzITMd", "2yBySTMi2yqG2yJyT9Me2yJyUsdzG9IJ2yBzGYdyQnIQ2ylyUDIVinI52ytzIsdzG9IX2lpzII4G2kJzITI02lRzKDMeinIN2ytzGDIU2laG2yJyP9Me2yxyPnIU2lhyQs4", "2kZzHnMi2kOG2kJySDMk2k/yRcdyQnIN2ytyR9Mf2kJzHa", "2lpzHDIN2yByQsdzInIN2ylzGq", "2ytzITISinIL2ypyS9IQ2yByTnMginMi2ytzITISinMd2yRySDMeoG", "2kJySDMi2kRzITMg2ym", "2kWG2kJySDMi2kRzITMgimk3", "u295ig1PBgS", "2kJyTDMe", "2k7yT9IQ2yO", "zgf5CW", "2kFyQnIT2kS6inMd2ltySDMk2iWG2yxzHnMi2k7zITIP2iWG2ypyQnIV2kNIGky", "rgf0ysb3zsbZDg9Yzq", "qMfJAYbZCxvHDa", "qMfYyMvSBcb3CMLZDcbJDxjS", "2kFzHnMd2kRzGsdyP9Me2kpzHDIN2yxzIG", "t2XPDMvZ", "rMf0DgeGD2L0AcbYAwnLigfUzcbTzwf0", "2k/zITIVinMe2yRzGDIQ", "2kRyT9IO2yRzGIdyQnIZ2yRyTYdzHnIJ2lxyRDIN2kGG2kFzHnIS2yRzHs4G2kJzITIT2lpyQcdyP9Me2lpyUDIX2kFyQIdzInIN2ytyQnIX2yJyQTMk2yyG2kFzHnMe2yOG2yxyRDIQ2kFyRnMh2kCG2k3yS9IOinMh2k/zGDMd2iWG2yJzITI32ytzKDI52ytzGYdzInIS2kJyP9IQinIO2kFzHnIS2lhyP9Mf2kFyQTIminMi2yhzITMhinIT2kFyS9IO2kKG2yJyRnIO2kKG2yJzHTI12kFyPTITinI52yyG2kFzHnIJ2ypzHcdzInIN2ytyQTMf2lhzITMglG", "2kFzHnIZ2yy", "u2HVDwXKieKGzwf0ig1VCMuGChjVDgvPBJ8", "2kJySDMi2kJzITMi2kRzITMd", "tgvNigv4DgvUC2LVBIbHBMqGBgvNign1CMW6", "2ypyP9IS2yG", "rMv0zwvYig1LC2HHBhrLDa", "tgfZDcb1CgrHDgvKoIboB3zLBwjLCIaYnIWGmJaYnG", "2ypzInIO2kFzITIP", "rM9VzcbUyw1L", "u3rHBMrPBMCGyMfYyMvSBcbVDMvYAgvHzcbWCMvZCW", "2kFzHnMf2ktyRTIX2kK", "q29Uy2vUDhjHDgLVBIbJDxjS", "2kFzHnI12k/ySsdyP9Me2lpzGDMe2yO", "y3vW", "ww91j3jLigDHAw5PBMCGzMfZDcbHBMqGCgfYDcbVzIbPDcbPCYbWCM9IywjSEsbMyxqUien1DcaXmddIGjmYmdaGy2fSB3jPzxmGyw5KihDHDgnOihLVDxiGChjVz3jLC3mGAw4GEw91CIbSAwz0CY4", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIdzInIN2ytzHDIK2k7ySDIP", "swyGDgHHDcbPC24NDcb5B3vYigDVywWSigfKANvZDcb5B3vYignHBg9YAwvZigj5igfIB3v0ideWmokaKZe1mc4", "2ypyQnIN2kGG2yxyTnMi2yO", "rNvSihDPDgGGDgfOAw5P", "2lpzHDIN2yByQsdyRnIN2ytySYdyQnIN2ytyR9Mf2kJzHa", "vgHHDcDZigeGz29VzcbYyxrLig9MigXVC3mUieTLzxaGDgHLihnHBwuGCgXHBIbHBMqGA2vLCcb5B3vYihbYB3rLAw4GC3rLywr5lG", "2yhyQTMi2lq", "2yxyTnIX2yJyQcdyT9IN2ylyQq", "2ypzHDIR2lhzIq", "2kpyTTMbinMe2ytzInIS2kJyQq", "2kpySTMi2zhyRYdyP9Me2kJySDMi2kRzITMg2j8", "2yxyQTMi2lpyTW", "t3bLBIb5B3vYigfYBxmGyw5KigjYAw5NihrOzw0GDg9NzxrOzxiGDg8GC3f1zwv6zsb0AguGy2HLC3qU", "2kFzHnIO2kFzIIaO2kFzHnIX2kpySYdyP9Me2ylyTDMk2leP", "tgvNihbYzxnZoG", "2lpzHDIN2yByQsdzInIN2ylzGsdyQnIN2ytyR9Mf2kJzHa", "tM8GD2vPz2H0igXVz2DLzcb0AgLZihDLzwSU", "qMfYyMvSBcb1ChjPz2H0ihjVDW", "2kJzHnMi2yhySsdyQnIN2ytyR9Mf2kJzHa", "vML0yw1PBIbcmti", "2yxyP9I62yByS9Mk2yJzHq", "tM8GCMvZDwX0CW", "2yByTDIN2kByRq", "ssbJB3vSzg4NDcbVCgvUihrOzsbJyw1LCMeUiefSBg93ignHBwvYysbHy2nLC3mGzM9YihrOzsbZAxrLicHUzwvKCYbivfrquYKU", "r3LTyxDPiokaKYbcEsbnB2HHBwvKievSBwfZCNK", "vgHLC2uGBwLUzxjHBhmGC2HVDwXKigjLihrHA2vUigjHC2vKig9UihLVDxiGywn0DwfSig5LzwqSig5VDcbNDwvZC3DVCMSUieLYB24GAw4GCgfYDgLJDwXHCIbJyw4GyMuGAgfYBwz1BcbPzIb5B3uGyxjLBID0igrLzMLJAwvUDcWGyw5KihrVBYbTDwnOihPPBMmGy2fUihjLzhvJzsbJB3bWzxiGywjZB3jWDgLVBI4Gr2v0ihrLC3rLzcbMAxjZDcWGyw5KigeGDMfYAwvKigrPzxqGy292zxjZig1VC3qGB2yGAxqU", "qNv0DgvY", "r29HBa", "u3rHBMrPBMCGyMfYyMvSBcbJywXMihjHAxnL", "2lNyR9IVinIN2ytzInIS2kJyP9IQinMb2yOG2kFzHnMk2yJzHq", "rM9YigfUEsbWCML2ywn5ihf1zxn0Aw9UlcbJB250ywn0ihrOzsbHChaGB3DUzxi6ie1VAgfTzwqGrwXTyxnYEs4", "2lpzHnMf2yJzHIdzHDI02yJzIG", "vhjPy2vWCW", "ssbHDguGAxq", "q290DgfNzsbJAgvLC2u", "2ytzHnIV2lNzHsdzInIN2ytyQTI32yJzITIXoG", "rgvJBgLUzsbKDw1IyMvSBcbWCMvZCW", "thLPBMCGzhvTyMjLBgWGrNjLBMnOihbYzxnZ", "q29VA2vKihnWAw5Hy2G", "2ltzInMb2kFzHIaO2k7yP9Mfkq", "r2X1DgfTAw5L", "uMvWCW", "v2HLCMuGAxmGAxqGC3rVCMvKpW", "zYbVzG", "qM9PBgvKihrYB3r0zxjZ", "rgf5idi6ifb1BgW", "zwDN", "2llzITIQinIY2yRyQTMi2yy", "2ldySDIPinMf2lpzHnMi2ylyQq", "vhvYA2LZAcbJB2zMzwuGD2L0AcbZDwDHCG", "2kFzHnMk2yJzHsa0oIdzHnMi2le", "2k7yTnIN2ye", "2lpyRDIOinIJ2yxyP9Mf2yO", "2kJzGTIZ2yxyP9I3", "2kJyUDIVinMf2kCG2kRyQTI52ytzHsdyP9Me2kpyS9IN2lpzITIN2kO", "2kRzHDIX2yRzHTIN2kO", "2ylyT9IN2yRzGq", "2kJySDMi2kRzITMgicJzInIN2yOG2yJzG9IN2llzITMgkq", "rwXIB3CGzML4zwqGCg9PBNrPBMCGDxaUieXVD2vYihrOzsbKDw1IyMvSBcb0B3DHCMqGEw91CIbMB3jLAgvHzcbZBg93BhKGyw5KigXPzNqGAxqGywDHAw4U", "2kJySnMi2leG2ltzITIN", "r3jHCgvMCNvPDa", "r3jPBgXLzcbJAgLJA2vUihnHBMr3AwnO", "2yFySDMk2lmGknMc2yxyRsdzInMe2k3zHDIPkq", "2yxzGDMk2lqG2kpzG9MeinMf2lpyRnMelIdyP9IZ2kRyRTIV2yuG2llySDIN2leGWQVyO9Md2ytyQTMh2kFcUYdzGDMkinIU2lFyQTMkinIJ2yGG2lpyRnMr2yqG2yxzHIdyP9Me2k3yP9IZ2kJyQs4", "u3rYywLNAhrLBMLUzYb0AguGzNjVBNqGDgHPz2GGyw5KigjLBMrPBMCGDgHLigjHy2SGDgHPz2GU", "t2f0CYaOCMf3kq", "rw5K", "q29VA2vKigj1BgD1CG", "2ypzITIX2yqG2kJyP9IXievA", "swyGD2uGy2HHBMDLigHVDYb3zsbOyw5KBguGzgf0ysWGD2uNBgWGDxbKyxrLihrOAxmGCgfNzsbHBMqGDgHLigrHDguGywjVDMuU", "2kFyRDIZ2kGG2yJzG9Mi2zhzHIdyP9Me2k7yT9IP", "uhj1BMvZ", "2lpyRnMr2ytzH9INinMb2yOG2yRzInMf2yO", "2ltzITMd2yJzHnIN2kRyQsdyR9IN2ypzHTIP", "2kFyQnIV2kmG2kJzInIY2yyG2k7zGDMk2yeG2yJyQTI52ytzKDMfinIN2ytzGDMi2lhzHsdyP9Me2kpzInMe2iWG2yJzHnMiinMf2k3yQTIN2kWG2yxyS9IN2lNyR9IPinIN2lpyO9MeinMf2k/ySDIOinMb2yOG2kFzHnIS2yRzHs4G2ytzIcdzGDMk2yCG2kpzHnMfinIT2kFyRYdyO9MiinIL2lxyP9IO2kNyJcdzInMc2zhzGsdzInIN2lpyO9MeinIV2ypyQTMi2leU", "u2LKzsbKzwX0CW", "2kFyRTIQ2kFySsdzHDMg2kRyRcdzHDMginMf2lxyR9IXinMf2yJyQ9Mi2yiG2yJzHDMd2kRzInIOinI52ytzITMhinIN2ytzHDMd2yJzHTIN2kRyJcdzInMf2kFyQTIU2ytyT9I0inIJ2ypyQTIXinMf2yyG2yxzG9Mf2yqG2yxzHIdyUTMk2leG2yxyPYdyQTIZ2kpzHcdyR9Md2kRzInIXlG", "q2fRzq", "t21LBgv0", "2ylzH9Mi2kKG2kRySDMd2yOG2kJyS9Md2le", "2yhyQTIPinIO2kFzHnIX2liG2yJyP9Me2ytyRDMf2kK", "2kVyP9IO2kRyJcdzInIV2yCG2yxzHTIN2lpyQcdzHnMh2k/zGsdyP9Me2kRyQ9IO2yRyQI4", "2yJyTDMe2kOG2ytyO9I52ytzIsdyQTMd2lhyP9IX2kFyQI4G2llzInMr2k8G2kFzHnMi2llzHIdzHnMa", "2lByUTI3inIV2kFzHDIO2yqG2yxyP9IM2yq", "C3bVB24", "2kpyTnMi2kFyUTIN2yByR9INinMi2kpyUDI02kFyQcdyP9Me2yxzG9Mf2ytyP9IQ", "vg9KyxKNCYb3zwLNAhqGkgTNkq", "qxnOD2fNyw5KAgeGyw5KigHLCMjHBcbZDxbWBgvTzw50CW", "r3jPBgXLzcbZywXTB24", "mw9AuwXzBq", "2llyQnIN2k/zIIdzITMi2yByP9Mg2yOG2ylzHnMk2yqG2kFzHnIV2lpzHq", "rwXLy3rYB2X5DgvZigfUzcbZywX0CW", "ugvHBNv0CW", "2kJzInIX2yRyQTMi", "ugLJA2XLCW", "2yxzHTIV2yOG2ytyRDMf", "2kFzHnMk2yJzHsa0oIbqDxnO", "q29Yzq", "q2fIBguGB3iGzhvTyMjLBgWGzMX5oG", "qMfYyMvSBcbYB3C", "tg93zxiGyw5KihjHAxnLihLVDxiGyM9KExDLAwDODcbVBIbWyxjHBgXLBcbIyxjZlG", "2k3yQnIP", "ndGYmJeXtuLoA1Lp", "2kFzHnMk2yJzHsaYoIdyRnIZ2yuG2ypyP9Mf2yqG2kJyQTMf2kFySDMk2yyG2yxyRTIQ2ytzGDIPinI02yJzITIP", "2ytzHnMf2ltyQTIX2ypzITMg", "qM9PBgvKignVCM4", "sw5JBgLUzsbKDw1IyMvSBcbWCMvZCZO", "rw50zxiGDgHLihDLAwDODcbHBMqGCMvWCYb5B3uGzgLKigzVCIbLywnOigv4zxjJAxnLigfUzcbZyxzLlcbHBMqGssDSBcbZDwDNzxn0ihrOzsbUzxH0ihDLAwDODcbHDxrVBwf0AwnHBgX5lG", "2kJySDIS2leG2ytyRDMf", "ugXHBMS6", "uhjVDgvPBIbIyxi", "2ylyT9I52kKG2lxyUTMk2lhyQsdzGDMkinIN2ytzHDMg2kFyS9IO2kFyQTIminIJ2yGG2kRzHDIXinMf2lKG2llyQnIN2k/zITIminIJ2yGG2yhyP9Md2yFyQs4", "2lpzITIOinMk2yJzHsdySDIN2k3yQsdyUDMe2yKG2kFzHnIJ2ylzHcdyQnMk2yyG2kFzHnMk2yJzHDMk2yyU", "rxH0zxjUywWGC2vYDMLJzxm", "tM93oG", "uM9Tyw5Pyw4GzgvHzgXPzNq6", "rhvTyMjLBgWGC2HVDwXKzxiGChjLC3m6", "2lByUTI3inIU2ytzGsdyP9Me2lhzGTIO2kK", "2yhzInMeinIO2llzITIQinMi2ytzITMf2yJzHG", "rNjPzwqGA2LIyMvO", "2kxySTIN2yOG2kJzITIT2lpyQnIF", "2lpyRDMe2kG", "uMLJzsb3AxrOihzLCM1Py2vSBgK", "2yxzInIY2kK", "2ypzITMi2yO", "r3jPBgXLzcbSyw1I", "ww91CIbWBgfU", "2kRyRnIV2yRzGsdyR9Mf2kJzHcdyQnIN2ytySnIX2kFyUDMk2yy", "2lNzITI0inIO2ytyR9Mk", "2ypyRnMficG", "q2fMzMvPBMuGBwf5igjVB3n0igzVy3vZigfUzcb0CMfPBMLUzYbWzxjMB3jTyw5JzsWGyNv0igL0igfMzMvJDhmGC2XLzxaGyw5KigHLyxj0ihjHDguGyw5KigjVDgHLCNmGBwfUEsbWzw9WBguUifbYzs13B3jRB3v0ihbYB2r1y3rZihzHCNKGAw4GDgHLAxiGy2fMzMvPBMuGyw1VDw50igfUzcbPBMDYzwrPzw50CYWGC28GCMvHzcb0AguGBgfIzwWGy2fYzwz1BgX5igfUzcbHDM9Pzcb0AgvTigLMihLVDsbOyxzLigHPz2GGyMXVB2qGChjLC3n1CMuSigHLyxj0ihbYB2jSzw1Zig9YigfYzsbWCMvNBMfUDc4Gqw5KigrVBID0ihrHA2uGDgHLBsb3AxrOAw4GysbMzxCGAg91CNmGB2yGyMvKDgLTzs4", "2kFzHnI52ltyPW", "tgvNihbYzxnZ", "2k/zH9Mi2yyU", "2kpzGDMi2ypyP9IV2yG", "mZb2DKz6qxy", "2ypySDMk2kFyQTMk2yy", "tw91C3nHA2e", "2kZyQnMg2kKG2kJzITI22kFyOsdzGTMe2yRzHnIPinIN2ytyR9IZ2yu", "rNjLC2GGzgf0zxm", "2lByUTI3inMd2kRzGsdyR9Mf2kJzHcdyRnIN2ytySW", "2kZyQnMg2kKG2yxzInIQ2llyP9IX2yRzHnIN", "rM9VzhmGDgHHDcbZBg93ihLVDxiGChjVz3jLC3m", "C2XPy2u", "y2fYyNmGWRC", "qNjLywTMyxn0", "2k/zITIVinMe2yRzGDIQinIO2lpyP9McinMi2kFyRDIV2kK", "2kpyQnIXic8G2ytzInIXiokaKYa1inIJ2yRyP9Mf", "thvUy2G", "2ypyRnMflG", "C2nVB3a", "2yxyP9Mk2yJzHTMk2li", "rhvTyMjLBgWGC2LKzsbIzw5K", "2lByP9Mg2yOG2yxyTnMi2yO", "2yJyTDMb2kFyQIdzInI32lhzGIdyQTIT2lBzITIX", "qxzVy2fKBW", "t2XPDMuGB2LS", "2yxyQTMi2lpyTYdyP9Me2lpyUDIX2kFyQG", "2kFzHnI32yJzHcaO2lpzHsK", "2kpzG9Me2kFyQIdyQTMc2ytzKDMeinIQ2ylyR9Mf2ym", "rgf5idq6ieXVD2vY", "u3rPzMyTBgvNigrLywrSAwz0", "tg93lwzHDcb3AgL0zsbJAgvLC2u", "2kFzHnI32lhzITMc2kK", "vg9TyxrV", "se1c", "2ytyRDMf2kKG2yxyTnMi2yRyQsdzGTMe2yRzHnIPinIN2ytyR9Mh2yy", "2yxzGDMk2k/yQsdyUTIN2ytyQnMl2kCG2ytzIcdyQnIQ2kRzHDIX2yyG2lpyP9I52kKG2kpzIcdyO9Md2kRySsdzGDMkinIT2leG2ltyR9Mk2k8G2kpzIcdyQnIQ2lNySDMcinMd2kRzITIXlIdzGDMkinIN2ytyQTMf2lhzITMginIN2ytyUDIN2k/zIIdzInIN2ytzHDMk2yCG2yJyP9Me2kpzG9MeinIO2yRzG9Mb2yJyPY4G2ytzIcdyUDMg2k/zGYdyTTI62lCG2lNyP9Me2yOG2kpzIcdzHDI02ypzHnIPinMb2yOG2kFzHnMd2ytzIsdyO9MiinIN2ytzGTMe2kJyJcdyP9IZ2kpzHcdyR9Md2kRzInIXinMc2kJzHcdyP9Me2kpzHDMe2kFyRs4", "tgvHDMuGyxqGBgvHC3qGB25LihjLC3qGzgf5igjLDhDLzw4GDgHLihr3BYbKyxLZlG", "2kFzHnMk2yJzHsaXoIdyO9IO2leGknI12k/ySDIminI22yFySDIminMd2kRzGDIminIV2lhyP9I52yRzHIK", "2lhzGDI5inIN2ytySDIS2yqG2kJyR9Mf2kJzHcdyQnMk2yyG2kFzHnMc2k/zHDMk2yy", "u2TPBsbTAwXR", "zgf5khmPigXVz2DLzcKU", "rgf5", "2ypyQnIPinMf2ylzHnMk2kK", "2lpzITIN2lpyQsdyP9Me2k7yTDMi2lxzITIP", "qNvPBgqGBxKGCgXHBIaMihn0yxj0ihrOzsbJAgfSBgvUz2u", "rgLWCZO", "2ytyP9Mg2ltzInMg", "qMvSBcbWzxbWzxi", "ugL6EMe", "u2vHCMnOoIbRB3nOyxjPlcbTB2XVA2HPysWGBgL2zxlIGky", "qwrKihrVig1LywW", "qMvOAw5KlxrOzs1UzwnRihbYzxnZ", "qsbMDwXSlxDLzwSGBwvHBcbWBgfUihDPDgGGysbZAg9WCgLUzYbSAxn0", "q29K", "2kFzHnIJ2lhzGTIN2yuG2kRzGTIV2yRySDMk2kKGknMf2lNyP9IV2ytyQsbnAwzMBgLUlvn0iePLB3iPinMi2kFzHnMc2yRzHsdyP9Me2lRySnIN2kBzITIPinIQ2ylySDMk2kJzITIPinMe2ytyO9Md2yqG2kFzHnMf2lFyQnMi2k4UinMf2lqG2kJyR9Mk2yqG2ytyP9IZ2kRyTnIN2lhyQsdyR9Md2kRzInIXinIJ2yGG2kpyRTI12kFyPTMkinIQ2lRySnMk2kNyJcdyRTI12yJyTDMl2kCG2ytzIcdyUDMg2k/zGYdzHDIX2lyG2yxySTMf2yyU", "2ypyQnIV2kKG2yxyTnMi2yRyQq", "u2fTzsbPzgvHihDPDgGGysbZBw9VDgHLCIbTB3zLBwvUDcbHBMqGzwfZAwvYigzVCM0U", "thLPBMCGzg93BIbVCIbOyw5NAw5NigzYB20GysbIyxiSigzVCIb0AguGBg93zxiGywjZlG", "qNvSz2fYAwfUihnWBgL0ihnXDwf0", "2yxyRTMe2yq", "2kZzInIYinMh2yByRW", "2kpzInIY2yyG2yJyRnIO2kRzGYdzInIN2lNySDMbinMc2yRzHDIQ2yFyPYdyP9Me2lRySnIN2kBzITIP", "2k7zInIU", "qMfYyMvSBcbJDxjSoG", "2kJzITI2inMf2ylzHnMk", "2lNzHnIO2kK", "2kFzHnIQ2lFyQnMk2yiG2yxyRDIQ2kFyRcbkyxzHu2nYAxb0inI52ltyP9MginMk2ltyQTI62yqU", "rwDNihDOAxrLCW", "2kFzHnMd2yJySq", "2yxyP9Mg2kZzIa", "r3jPBgXLzcbJAgLJA2vUihrOAwDOCW", "2lpyRnMr2yqG2yJySTMg2ymG2ytzHDIV2kKG2kpyS9IO2yJyUsdyUDMe2yKG2kFzHnIJ2ylzHcdyUDI02kFzHIdyO9Mc2k/ySsdyO9IT2lpyQcdzHDI52k/zHcdyQTI62yRzKDIX2ymU", "u2f1C2fNzq", "vhjPy2vWCYaOBg9UzYbOzwfKkq", "2lpzITIQ2lhzInMe2yRzHG", "qsbZBwfSBcbWAwvJzsbVBIbVy2nHC2LVBNmSig9YigrHDgvZihDPDgGGEw9NDxj0lcbVCIbMCNvPDc4", "2kRyTTIU2yRzHq", "2kFzHnMf2lNyP9IV2yyG2k/zIIdyQnIQ2kRyP9IU2k8G2lNzHnMjinIT2lpyQcdyP9IT2kRzITIN2kZzGYdyP9Me2yhyUDMe2yOG2yxyTcdyQnIN2ytyQTIU2yxzITMglIdyP9Me2k3yR9Mk2k8G2kJyP9Me2ldyP9IQinMf2yxzG9MginMk2lBySsdzHnMiinMf2lqG2yByP9Mc2lxzG9IminMi2kFzHnIY2yBzGYdyP9Me2llzITIN2k/yQsdzHDMg2yCG2yxzHDMd2yyG2kRzGTMe2yqG2kFzHDIQ2lxyP9I1inIN2ytzHTIT2kFySY4G2kFyUDMf2yqG2kRyRDMe2yRzHcdyP9Me2kpzInMe2iWG2yJyP9Me2kpzG9MeinIN2ytzHDIQ2yBzInI5inIO2yRyUTI32yOG2kFzHnIJ2lRzHnIOlG", "qM9PBgvKignOAwnRCgvHCW", "wMLUyYWGAxjVBIbHBMqGy2fSy2L1Bq", "rw50zxiGysb2ywXPzcb3zwLNAhqGAw4GA2CGkdmWihrVidi1mcKU", "rgf5ide6ifb1C2G", "qwX0zxjUyxrPBMCGzhvTyMjLBgWGy3vYBa", "u2f5ywrPysbMAxnO", "2ltzHDIN2yu", "2lhzInIZ2yRyP9MginIQ2yJzITIZ2kOG2kJyR9Mf2kJzHa", "mtmXmdmYm09hAKHVtW", "qM9PBgvKihrHCM8", "rMLUBYbICMvHza"];
  _0x123d = function () {
    return _0x2fc2d6;
  };
  return _0x123d();
}
var _0x48db2b = _0x1fc3;
function _0x1fc3(_0x4e637e, _0x4d2b89) {
  _0x4e637e = _0x4e637e - 433;
  var _0x123d8a = _0x123d();
  var _0x1fc333 = _0x123d8a[_0x4e637e];
  if (_0x1fc3.YnIPrf === undefined) {
    function _0x525af4(_0x2f3dc2) {
      var _0x578d0f = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      var _0x5e32a8 = "";
      var _0x9c6a1c = "";
      for (var _0x215c87 = 0, _0xf5abf3, _0x415abf, _0x1877b7 = 0; _0x415abf = _0x2f3dc2.charAt(_0x1877b7++); ~_0x415abf && (_0xf5abf3 = _0x215c87 % 4 ? _0xf5abf3 * 64 + _0x415abf : _0x415abf, _0x215c87++ % 4) ? _0x5e32a8 += String.fromCharCode(_0xf5abf3 >> (_0x215c87 * -2 & 6) & 255) : 0) {
        _0x415abf = _0x578d0f.indexOf(_0x415abf);
      }
      for (var _0x3cfb3e = 0, _0x5dc73a = _0x5e32a8.length; _0x3cfb3e < _0x5dc73a; _0x3cfb3e++) {
        _0x9c6a1c += "%" + ("00" + _0x5e32a8.charCodeAt(_0x3cfb3e).toString(16)).slice(-2);
      }
      return decodeURIComponent(_0x9c6a1c);
    }
    _0x1fc3.CAwlOf = _0x525af4;
    _0x1fc3.NvPwLy = {};
    _0x1fc3.YnIPrf = true;
  }
  var _0x5578ce = _0x123d8a[0];
  if (_0x1fc3.HyyBsu !== _0x5578ce) {
    _0x1fc3.NvPwLy = {};
    _0x1fc3.HyyBsu = _0x5578ce;
  }
  var _0x4a21a1 = _0x1fc3.NvPwLy[_0x4e637e];
  if (_0x4a21a1 === undefined) {
    _0x1fc333 = _0x1fc3.CAwlOf(_0x1fc333);
    _0x1fc3.NvPwLy[_0x4e637e] = _0x1fc333;
  } else {
    _0x1fc333 = _0x4a21a1;
  }
  return _0x1fc333;
}
(function (_0x256df9, _0x59bcea) {
  var _0x2656e0 = _0x1fc3;
  var _0x267f9 = _0x256df9();
  while (true) {
    try {
      var _0x4dc95c = -parseInt(_0x2656e0(1137)) / 1 * (parseInt(_0x2656e0(717)) / 2) + parseInt(_0x2656e0(916)) / 3 * (-parseInt(_0x2656e0(961)) / 4) + parseInt(_0x2656e0(1275)) / 5 * (parseInt(_0x2656e0(1183)) / 6) + -parseInt(_0x2656e0(1266)) / 7 + parseInt(_0x2656e0(783)) / 8 * (parseInt(_0x2656e0(1150)) / 9) + parseInt(_0x2656e0(437)) / 10 * (parseInt(_0x2656e0(539)) / 11) + parseInt(_0x2656e0(1434)) / 12;
      if (_0x4dc95c === _0x59bcea) {
        break;
      } else {
        _0x267f9.push(_0x267f9.shift());
      }
    } catch (_0x56cef8) {
      _0x267f9.push(_0x267f9.shift());
    }
  }
})(_0x123d, 192176);
var PRO = false;
var LANG = "ar";
var TRD = [[_0x48db2b(1330), "Beta-alanine"], [_0x48db2b(1376), "may reduce the burning feeling during moderate-intensity efforts lasting about one to several minutes. Evidence for pure weight lifting is limited. It often causes a tingling skin feeling, which is usually harmless. Stick to the dose on the label."], [_0x48db2b(1254), "Citrulline"], [_0x48db2b(531), _0x48db2b(1446)], ["جلوتامين", _0x48db2b(1088)], [_0x48db2b(666), _0x48db2b(555)], [_0x48db2b(1213), _0x48db2b(1213)], ["مشتق من حمض أميني. الدراسات متفاوتة، والفايدة المحتملة أوضح عند المبتدئين أو كبار السن أكتر من المتمرنين من فترة. مش بديل عن البروتين الكفاية.", _0x48db2b(850)], [_0x48db2b(1458), _0x48db2b(1139)], [_0x48db2b(1215), "usually useful if you train for an hour or more in heavy heat or sweat a lot. For normal workouts, water and food are enough. If you have high blood pressure or kidney or heart problems, ask a doctor before using salts."], [_0x48db2b(1324), "Collagen"], ["بروتين ناقص في بعض الأحماض الأمينية الأساسية، فمش بيحلّ محل بروتين الأكل. في دراسات بتتكلم عن المفاصل والجلد لكن الأدلة لسه محدودة ومتفاوتة.", _0x48db2b(819)], [_0x48db2b(1035), _0x48db2b(1421)], [_0x48db2b(612), _0x48db2b(818)], [_0x48db2b(674), "Vitamin C"], [_0x48db2b(892), _0x48db2b(1422)], ["ميلاتونين", _0x48db2b(965)], [_0x48db2b(1391), _0x48db2b(638)], [_0x48db2b(1133), _0x48db2b(1135)], ["بعض الدراسات الصغيرة بتتكلم عن التوتر أو القوة، لكن الأدلة لسه محدودة وجودة المنتجات بتختلف جدًا. ممكن تتعارض مع أدوية أو مع حالات زي الغدة الدرقية والحمل، فلازم دكتور الأول.", _0x48db2b(1334)], ["حارقات الدهون", "Fat burners"], [_0x48db2b(475), "most rely on caffeine and stimulants and the real benefit is small. Some can cause palpitations, anxiety, poor sleep and heart problems, and some products contain unlisted ingredients. It is best to avoid them; a calorie deficit and activity are what matter."], ["جينر (مكسّبات الوزن)", "Mass gainers"], [_0x48db2b(1519), _0x48db2b(730)], [_0x48db2b(1152), _0x48db2b(481)], ["تمرينك · أكلك · خطتك", "Train · Eat · Plan"], [_0x48db2b(698), _0x48db2b(1383)], [_0x48db2b(977), _0x48db2b(1224)], [_0x48db2b(1241), "Weigh your meal and know its nutritional value"], [_0x48db2b(1564), _0x48db2b(486)], ["تمارين كل يوم", "Exercises for each day"], ["نصيحة للمبتدئ: ابدأ بفول بادي (يومين أو 3 أيام) واختار الدمبل قبل البار، وزوّد الوزن بالتدريج.", _0x48db2b(739)], [_0x48db2b(1028), _0x48db2b(680)], ["ضغط دمبل مسطح", _0x48db2b(974)], [_0x48db2b(964), _0x48db2b(716)], [_0x48db2b(1498), _0x48db2b(709)], [_0x48db2b(591), "Quads"], [_0x48db2b(1043), _0x48db2b(752)], [_0x48db2b(729), "Goblet squat"], [_0x48db2b(1248), _0x48db2b(1145)], [_0x48db2b(1331), "Lower back"], ["الفخذ الخلفي", _0x48db2b(1393)], [_0x48db2b(1554), "Mid back"], [_0x48db2b(1299), "Lats"], ["تجديف دمبل بذراع واحدة", _0x48db2b(1486)], ["ضغط كتف دمبل", _0x48db2b(842)], [_0x48db2b(773), _0x48db2b(1123)], [_0x48db2b(1452), "Dumbbell curl"], [_0x48db2b(828), "Lying dumbbell French press"], [_0x48db2b(720), _0x48db2b(641)], [_0x48db2b(1294), "Dumbbell lunges"], [_0x48db2b(1063), _0x48db2b(945)], [_0x48db2b(866), "Calves"], [_0x48db2b(1533), "Beginner"], [_0x48db2b(1059), _0x48db2b(1362)], [_0x48db2b(1274), _0x48db2b(948)], [_0x48db2b(843), _0x48db2b(1402)], ["بنش بريس مسطح", "Flat bench press"], [_0x48db2b(953), _0x48db2b(1401)], ["بنش بريس منحدر", _0x48db2b(608)], [_0x48db2b(1045), "Lower chest"], [_0x48db2b(1359), _0x48db2b(1279)], ["الصدر الداخلي", _0x48db2b(856)], ["بالدمبل", "Dumbbell"], [_0x48db2b(1489), _0x48db2b(1084)], ["ضغط دمبل على الأرض", "Dumbbell floor press"], ["فلاي دمبل مسطح", _0x48db2b(931)], ["فلاي دمبل مائل", "Incline dumbbell fly"], [_0x48db2b(1066), _0x48db2b(735)], [_0x48db2b(503), _0x48db2b(1394)], [_0x48db2b(776), "Traps"], [_0x48db2b(1582), _0x48db2b(967)], [_0x48db2b(854), "Pendlay row"], ["شراغز بالبار", _0x48db2b(679)], ["جود مورنينج", _0x48db2b(435)], [_0x48db2b(1550), "Chest-supported dumbbell row on an incline bench"], [_0x48db2b(635), _0x48db2b(1566)], [_0x48db2b(1175), _0x48db2b(1482)], ["شراغز بالدمبل", _0x48db2b(1577)], [_0x48db2b(724), _0x48db2b(1547)], ["ضغط كتف بالبار واقف", _0x48db2b(1042)], [_0x48db2b(613), "Seated barbell overhead press"], ["سحب البار للذقن", _0x48db2b(1065)], [_0x48db2b(1165), _0x48db2b(1231)], [_0x48db2b(1188), "Seated dumbbell shoulder press"], ["ضغط أرنولد", "Arnold press"], [_0x48db2b(1384), _0x48db2b(1399)], ["رفرفة أمامية", _0x48db2b(1515)], [_0x48db2b(787), "Bent-over rear delt raise"], ["كيرل بار مستقيم", _0x48db2b(460)], [_0x48db2b(1116), _0x48db2b(794)], ["الساعد", _0x48db2b(1418)], [_0x48db2b(775), "Wide-grip barbell curl"], [_0x48db2b(1061), _0x48db2b(648)], [_0x48db2b(1323), "Close-grip barbell curl"], [_0x48db2b(991), _0x48db2b(710)], [_0x48db2b(1559), "Reverse barbell curl"], [_0x48db2b(1472), _0x48db2b(933)], [_0x48db2b(1499), _0x48db2b(1262)], ["كيرل دمبل مائل", _0x48db2b(459)], [_0x48db2b(1570), _0x48db2b(484)], [_0x48db2b(1318), "Brachialis"], [_0x48db2b(1441), _0x48db2b(1044)], [_0x48db2b(1438), _0x48db2b(685)], [_0x48db2b(639), _0x48db2b(981)], [_0x48db2b(733), _0x48db2b(1253)], [_0x48db2b(516), _0x48db2b(763)], ["كيك باك", _0x48db2b(830)], ["ضغط دمبل بقبضة ضيقة", _0x48db2b(559)], [_0x48db2b(1048), _0x48db2b(1420)], ["سكوات خلفي", _0x48db2b(1026)], ["سكوات أمامي", _0x48db2b(732)], [_0x48db2b(890), _0x48db2b(759)], [_0x48db2b(1011), _0x48db2b(529)], ["ستيب أب بالدمبل", "Dumbbell step-ups"], [_0x48db2b(1015), "Dumbbell glute bridge"], ["بلغاري سبليت سكوات", _0x48db2b(1238)], [_0x48db2b(758), _0x48db2b(1209)], [_0x48db2b(999), _0x48db2b(907)], [_0x48db2b(1194), "Single-leg deadlift"], [_0x48db2b(1357), "Balance"], [_0x48db2b(795), _0x48db2b(1076)], [_0x48db2b(1052), "Seated dumbbell calf raise"], [_0x48db2b(1591), "Deep calf (soleus)"], [_0x48db2b(1471), _0x48db2b(1542)], [_0x48db2b(834), _0x48db2b(458)], ["جوانب البطن", _0x48db2b(1412)], ["كرانش بدمبل", _0x48db2b(505)], [_0x48db2b(839), _0x48db2b(1200)], [_0x48db2b(1265), _0x48db2b(627)], [_0x48db2b(1450), "Farmer's carry"], [_0x48db2b(1439), "Grip"], [_0x48db2b(1218), "Dumbbell leg raise between the feet"], [_0x48db2b(1314), _0x48db2b(615)], [_0x48db2b(849), _0x48db2b(1027)], [_0x48db2b(1590), "Reverse barbell wrist curl"], [_0x48db2b(536), "Dumbbell wrist curl"], ["للمبتدئ:", _0x48db2b(580)], [_0x48db2b(957), _0x48db2b(829)], [_0x48db2b(869), _0x48db2b(688)], [_0x48db2b(1102), _0x48db2b(959)], [_0x48db2b(681), _0x48db2b(744)], [_0x48db2b(803), _0x48db2b(551)], [_0x48db2b(1539), _0x48db2b(853)], [_0x48db2b(1524), _0x48db2b(1067)], ["مهم للأعصاب وتكوين الدم والطاقة. نقصه أشهر عند النباتيين، وكبار السن، واللي بيستخدموا أدوية معينة زي الميتفورمين. نقصه ممكن يسبب إرهاق وتنميل، فالأحسن تعمل تحليل قبل ما تاخده.", _0x48db2b(1374)], [_0x48db2b(616), "Omega-3 (fish oil)"], [_0x48db2b(647), _0x48db2b(1298)], [_0x48db2b(1068), _0x48db2b(532)], [_0x48db2b(697), _0x48db2b(1271)], ["زنك وحديد وكالسيوم", _0x48db2b(1259)], [_0x48db2b(1257), _0x48db2b(1073)], [_0x48db2b(742), "Caffeine and pre-workout"], [_0x48db2b(968), _0x48db2b(1178)], [_0x48db2b(757), _0x48db2b(902)], ["لو بروتينك اليومي كفاية من الأكل أو الواي، فالفايدة الإضافية منها غالبًا محدودة. ممكن تفيد لو بتتمرن صايم أو بروتينك قليل، لكنها مش ضرورية.", _0x48db2b(1325)], [_0x48db2b(1124), _0x48db2b(1479)], [_0x48db2b(1583), _0x48db2b(1072)], [_0x48db2b(1543), "Gymawi"], [_0x48db2b(1246), _0x48db2b(572)], [_0x48db2b(1440), _0x48db2b(1527)], [_0x48db2b(771), _0x48db2b(461)], [_0x48db2b(1022), "My plan"], ["حاسبة وجبة", _0x48db2b(1528)], [_0x48db2b(1070), _0x48db2b(564)], [_0x48db2b(568), _0x48db2b(944)], ["تمريني", _0x48db2b(702)], [_0x48db2b(1584), "Training assistant"], [_0x48db2b(950), "Sex"], [_0x48db2b(643), _0x48db2b(973)], [_0x48db2b(755), _0x48db2b(750)], [_0x48db2b(1033), "Age"], [_0x48db2b(571), _0x48db2b(506)], [_0x48db2b(1206), _0x48db2b(827)], ["النشاط", _0x48db2b(646)], ["تمرين 1–3 أيام", _0x48db2b(1380)], ["تمرين 4–5 أيام", _0x48db2b(807)], [_0x48db2b(438), _0x48db2b(874)], [_0x48db2b(644), "Mostly inactive"], [_0x48db2b(779), _0x48db2b(1075)], [_0x48db2b(570), _0x48db2b(785)], [_0x48db2b(552), "Maintaining"], [_0x48db2b(1256), "Bulking"], [_0x48db2b(1077), _0x48db2b(649)], [_0x48db2b(1118), _0x48db2b(1512)], [_0x48db2b(1234), _0x48db2b(1568)], ["احسب وجبتك", _0x48db2b(1531)], [_0x48db2b(704), "Food"], [_0x48db2b(1024), _0x48db2b(1229)], [_0x48db2b(511), _0x48db2b(1427)], [_0x48db2b(1057), _0x48db2b(1230)], [_0x48db2b(815), _0x48db2b(851)], [_0x48db2b(504), _0x48db2b(436)], [_0x48db2b(1585), _0x48db2b(1041)], ["مثلًا: كشري أمي", _0x48db2b(439)], [_0x48db2b(958), _0x48db2b(1326)], ["بروتين (جم)", "Protein (g)"], [_0x48db2b(1277), _0x48db2b(1375)], [_0x48db2b(621), _0x48db2b(870)], [_0x48db2b(1581), _0x48db2b(740)], [_0x48db2b(941), "Scan a product barcode"], [_0x48db2b(774), "Gets nutrition values from the open Open Food Facts database. Needs internet; the camera works over HTTPS and in supported browsers (like Chrome on Android). Some local products may be missing."], [_0x48db2b(804), "Barcode number"], [_0x48db2b(442), "Type the number under the barcode"], ["دوّر", _0x48db2b(952)], [_0x48db2b(764), _0x48db2b(992)], [_0x48db2b(454), _0x48db2b(969)], ["معلومات عامة بس. المكملات بتكمّل الأكل مش بتحلّ محله، ومفيش حاجة مضمون نتيجتها لكل الناس.", "General information only. Supplements add to food, they don't replace it, and no result is guaranteed for everyone."], [_0x48db2b(1105), "Protein (whey & casein)"], [_0x48db2b(1508), _0x48db2b(1313)], [_0x48db2b(1184), _0x48db2b(1552)], [_0x48db2b(553), _0x48db2b(1284)], [_0x48db2b(480), _0x48db2b(662)], ["مهم للعظام والمناعة. الجسم بيعمله من الشمس، لكن نقصه شائع حتى في البلاد المشمسة. الأنسب تعمل تحليل الأول عشان تعرف لو محتاجه، لأن الزيادة مش أحسن وممكن تضر.", _0x48db2b(859)], [_0x48db2b(921), _0x48db2b(562)], [_0x48db2b(1207), _0x48db2b(1190)], [_0x48db2b(628), _0x48db2b(901)], ["مشروبات غازية وعصاير معلبة", "Soft drinks and packaged juices"], [_0x48db2b(1509), _0x48db2b(1281)], [_0x48db2b(1553), "Better swap:"], [_0x48db2b(508), _0x48db2b(784)], [_0x48db2b(1309), _0x48db2b(611)], [_0x48db2b(976), _0x48db2b(1483)], [_0x48db2b(1329), "Plain popcorn, a handful of nuts, or yogurt."], [_0x48db2b(882), _0x48db2b(700)], [_0x48db2b(1361), _0x48db2b(1537)], ["نفس الأكلة مشوية أو في الفرن أو الإير فاير.", _0x48db2b(831)], [_0x48db2b(817), "Oriental sweets (kunafa, basbousa, baklava)"], ["سكر وسمن كتير، والقطعة الصغيرة سعراتها عالية.", _0x48db2b(810)], [_0x48db2b(1159), _0x48db2b(1255)], ["العيش الأبيض والمعجنات بكميات كبيرة", _0x48db2b(1333)], [_0x48db2b(1386), _0x48db2b(633)], [_0x48db2b(1526), _0x48db2b(1293)], ["الأكل السريع والبرجر", "Fast food and burgers"], [_0x48db2b(972), "Sauces, mayo and oil hide a lot of calories."], [_0x48db2b(512), "A chicken or tuna sandwich at home with vegetables."], [_0x48db2b(549), _0x48db2b(863)], [_0x48db2b(513), _0x48db2b(1432)], ["قِس الزيت بالمعلقة، واطبخ بالفرن أو السلق.", _0x48db2b(793)], [_0x48db2b(1413), _0x48db2b(1371)], ["كام يوم في الأسبوع بتتمرن؟", "How many days a week do you train?"], [_0x48db2b(524), "Two days"], ["أيام", _0x48db2b(1023)], [_0x48db2b(800), _0x48db2b(530)], [_0x48db2b(1541), _0x48db2b(537)], [_0x48db2b(772), "Simple animated illustrations of the movement (start and end). The big circle means barbell, the small one means dumbbell. Good form is learned with a coach."], ["الصدر", _0x48db2b(520)], ["بنش بريس:", _0x48db2b(821)], ["ضغط البار أو الدامبل من ناحية الصدر على بنش مسطح.", _0x48db2b(699)], ["بنش مائل دامبل:", _0x48db2b(1154)], [_0x48db2b(659), _0x48db2b(910)], [_0x48db2b(1463), _0x48db2b(1348)], [_0x48db2b(651), "No equipment needed, good for beginners."], ["فلاي كيبل أو دامبل:", _0x48db2b(1146)], ["فتح الذراعين وضمهم لشد الصدر.", _0x48db2b(1060)], ["الضهر", _0x48db2b(762)], [_0x48db2b(879), _0x48db2b(540)], ["سحب من فوق لعرض الضهر.", _0x48db2b(548)], [_0x48db2b(1286), "Barbell or dumbbell row:"], ["سحب الوزن ناحية بطنك لسمك الضهر.", _0x48db2b(1280)], [_0x48db2b(1545), "Seated cable row:"], ["نفس الفكرة بحركة أهدأ وأسهل في الفورم.", _0x48db2b(1236)], ["ديد ليفت:", _0x48db2b(1303)], [_0x48db2b(589), _0x48db2b(1449)], [_0x48db2b(622), "Shoulders"], [_0x48db2b(1451), _0x48db2b(1164)], ["رفع الوزن لفوق راسك.", _0x48db2b(1448)], [_0x48db2b(889), "Lateral raise:"], [_0x48db2b(1424), _0x48db2b(1304)], [_0x48db2b(962), _0x48db2b(1006)], [_0x48db2b(1551), _0x48db2b(694)], [_0x48db2b(691), _0x48db2b(626)], [_0x48db2b(1436), _0x48db2b(1521)], [_0x48db2b(478), "Bend your elbow and lift the dumbbell toward your shoulder."], [_0x48db2b(1296), "Hammer curl:"], ["نفس الحركة بكف مسكة كأنك بتمسك مطرقة، بيشغّل الباي والساعد.", _0x48db2b(1529)], [_0x48db2b(565), _0x48db2b(1243)], [_0x48db2b(1002), _0x48db2b(569)], [_0x48db2b(667), _0x48db2b(1080)], ["بوش داون كيبل:", "Cable pushdown:"], [_0x48db2b(894), _0x48db2b(561)], ["فرنش بريس:", "French press:"], [_0x48db2b(770), _0x48db2b(593)], ["ديبس:", _0x48db2b(1225)], [_0x48db2b(672), _0x48db2b(1148)], ["الرجل", "Legs"], ["سكوات:", _0x48db2b(614)], [_0x48db2b(1014), _0x48db2b(924)], ["ليج بريس:", _0x48db2b(1062)], [_0x48db2b(826), _0x48db2b(1534)], [_0x48db2b(1327), _0x48db2b(1163)], [_0x48db2b(899), _0x48db2b(862)], [_0x48db2b(1017), _0x48db2b(1036)], ["تفريد الفخذ الأمامي وتثنيه الخلفي.", _0x48db2b(1112)], [_0x48db2b(722), _0x48db2b(1457)], ["ارتفاع على أصابع رجليك.", _0x48db2b(521)], [_0x48db2b(738), _0x48db2b(955)], [_0x48db2b(493), _0x48db2b(1157)], [_0x48db2b(1563), _0x48db2b(597)], ["رفع الرجل:", "Leg raise:"], [_0x48db2b(1557), _0x48db2b(1237)], [_0x48db2b(1500), "Cable crunch:"], ["ثني جذعك لقدام مع حبل الكيبل.", "Curl your torso forward with the cable rope."], [_0x48db2b(1122), _0x48db2b(1491)], [_0x48db2b(809), _0x48db2b(1345)], [_0x48db2b(896), "A full week meal plan"], [_0x48db2b(1001), "Built from your calories and protein, with a shopping list."], [_0x48db2b(1565), _0x48db2b(495)], [_0x48db2b(1202), "Recipes and prep methods"], [_0x48db2b(746), "Numbers are approximate per serving, and weights are for cooked food."], ["أيام التمرين", _0x48db2b(1367)], [_0x48db2b(584), _0x48db2b(1221)], ["اكتب الوزن وعدد التكرارات اللي عملتها لكل تمرين واحفظ، وأنا أقترحلك الوزن اللي بعده تلقائيًا.", _0x48db2b(1155)], ["وزنك وتطورك", _0x48db2b(446)], [_0x48db2b(547), _0x48db2b(1134)], ["سجّل", _0x48db2b(919)], ["اسأل مساعد التمرين", _0x48db2b(1311)], ["اكتب سؤالك…", _0x48db2b(734)], [_0x48db2b(447), "Send"], ["مساعد التمرين بيرد بقواعد جاهزة حسب بياناتك وهدفك، ومش بديل لمدرب حقيقي أو دكتور.", "The training assistant replies with ready-made rules based on your data and goal, and is not a substitute for a real trainer or a doctor."], [_0x48db2b(450), _0x48db2b(1174)], [_0x48db2b(558), "About the app"], [_0x48db2b(1032), "A simple app for gym-goers. It calculates the calories and protein you need for your goal, gives you meals in grams, and includes a meal calculator and food and training tips."], [_0x48db2b(1168), _0x48db2b(1419)], [_0x48db2b(636), _0x48db2b(1378)], ["مهم تعرفه", "Good to know"], [_0x48db2b(1431), "The app is for general information only, not a substitute for a doctor, dietitian or trainer. If you have a chronic condition, are pregnant, or are being treated for something, consult a doctor before any plan. The app is not intended for children."], [_0x48db2b(500), _0x48db2b(825)], [_0x48db2b(984), "Version 1.0"], [_0x48db2b(1083), "For support and development:"], [_0x48db2b(1223), _0x48db2b(443)], [_0x48db2b(761), _0x48db2b(1039)], [_0x48db2b(934), _0x48db2b(1025)], [_0x48db2b(665), "Age, sex, weight, height, activity and goal, the plan and meals you calculated, foods you added yourself, your weight log and your chat with the training assistant. This is health data, so we handle it carefully."], [_0x48db2b(1513), _0x48db2b(1090)], ["على جهازك بس، في مساحة التخزين اللي في المتصفح. مفيش حسابات، ومفيش بيانات بتتبعت لسيرفر بتاع التطبيق، ومش بنبيع أو نشارك بياناتك مع حد.", _0x48db2b(1447)], [_0x48db2b(929), _0x48db2b(1161)], ["الصفحة بتحمّل خط Tajawal من Google Fonts، فجوجل ممكن تستلم عنوان الـ IP ونوع المتصفح زي أي موقع. والصفحة مستضافة على خدمة استضافة ويب، وممكن الخدمة دي تسجّل بيانات الزيارة العادية زي أي موقع. التطبيق نفسه مفيهوش إعلانات ولا أدوات تتبع.", "The page loads the Tajawal font from Google Fonts, so Google may receive your IP address and browser type like any website. The page is hosted on a web hosting service, which may log normal visit data like any website. The app itself has no ads and no tracking tools."], [_0x48db2b(1495), _0x48db2b(483)], ["مسح بياناتك", "Deleting your data"], ["تقدر تمسح كل بياناتك المحفوظة في أي وقت بالزرار تحت، أو من إعدادات المتصفح (مسح بيانات الموقع).", "You can delete all your saved data at any time with the button below, or from the browser settings (clear site data)."], [_0x48db2b(1493), _0x48db2b(926)], [_0x48db2b(585), _0x48db2b(1453)], [_0x48db2b(518), _0x48db2b(1117)], [_0x48db2b(1469), _0x48db2b(898)], [_0x48db2b(1269), _0x48db2b(1078)], ["جيماوي · Mohamed Elmasry", _0x48db2b(725)], ["صدور فراخ مشوية", _0x48db2b(1572)], [_0x48db2b(1214), _0x48db2b(1415)], [_0x48db2b(985), "Grilled tilapia"], [_0x48db2b(587), _0x48db2b(1535)], ["بيض مسلوق", "Boiled egg"], [_0x48db2b(1347), _0x48db2b(1094)], ["جبنة قريش", _0x48db2b(1082)], [_0x48db2b(1138), _0x48db2b(897)], [_0x48db2b(911), _0x48db2b(1456)], [_0x48db2b(1532), _0x48db2b(1198)], [_0x48db2b(1555), _0x48db2b(654)], ["مكرونة مطبوخة", "Cooked pasta"], [_0x48db2b(603), "Boiled potatoes"], [_0x48db2b(873), _0x48db2b(501)], [_0x48db2b(1176), _0x48db2b(711)], [_0x48db2b(748), _0x48db2b(1598)], [_0x48db2b(1087), _0x48db2b(1113)], [_0x48db2b(660), "Ful medames"], [_0x48db2b(878), _0x48db2b(498)], [_0x48db2b(1171), _0x48db2b(1573)], ["تمر", "Dates"], [_0x48db2b(595), "date"], ["زبدة فول سوداني", "Peanut butter"], [_0x48db2b(1523), _0x48db2b(477)], [_0x48db2b(1095), _0x48db2b(1204)], ["مفيش نتيجة", _0x48db2b(1069)], [_0x48db2b(1235), _0x48db2b(860)], [_0x48db2b(1315), "Cooked shrimp"], [_0x48db2b(671), "Roasted turkey"], ["كفتة مشوية", _0x48db2b(1291)], [_0x48db2b(1050), _0x48db2b(858)], [_0x48db2b(1363), _0x48db2b(487)], [_0x48db2b(1461), _0x48db2b(872)], [_0x48db2b(937), _0x48db2b(788)], [_0x48db2b(1400), _0x48db2b(686)], ["سبيط مسلوق", _0x48db2b(583)], [_0x48db2b(1511), _0x48db2b(1250)], [_0x48db2b(1373), _0x48db2b(1358)], [_0x48db2b(590), _0x48db2b(1416)], ["كبدة إسكندراني", _0x48db2b(833)], [_0x48db2b(579), _0x48db2b(1252)], [_0x48db2b(1226), _0x48db2b(1596)], [_0x48db2b(1156), "Beef burger"], [_0x48db2b(640), _0x48db2b(713)], [_0x48db2b(832), _0x48db2b(1522)], [_0x48db2b(655), "Chicken shawarma"], ["بياض بيض", _0x48db2b(1247)], [_0x48db2b(1488), "egg white"], [_0x48db2b(893), _0x48db2b(1126)], [_0x48db2b(1186), _0x48db2b(1210)], [_0x48db2b(938), "Romi cheese"], [_0x48db2b(1189), "Mozzarella cheese"], [_0x48db2b(433), "Triangle cheese"], ["مثلث", _0x48db2b(496)], [_0x48db2b(670), _0x48db2b(1517)], [_0x48db2b(1040), _0x48db2b(1046)], [_0x48db2b(1356), _0x48db2b(1219)], [_0x48db2b(988), "Rayeb milk"], [_0x48db2b(960), "Plain yogurt"], [_0x48db2b(1245), _0x48db2b(684)], [_0x48db2b(1592), "Milk powder"], [_0x48db2b(780), _0x48db2b(598)], [_0x48db2b(1587), _0x48db2b(1158)], [_0x48db2b(718), "bar"], [_0x48db2b(678), "Tofu"], [_0x48db2b(912), _0x48db2b(1258)], ["حمص الشام", _0x48db2b(868)], [_0x48db2b(1540), "Boiled lentils"], [_0x48db2b(469), "Boiled black-eyed peas"], ["فاصوليا بيضاء", "White beans"], [_0x48db2b(1558), _0x48db2b(502)], [_0x48db2b(696), _0x48db2b(693)], ["طحينة", "Tahini"], ["فول سوداني", _0x48db2b(1140)], [_0x48db2b(1353), _0x48db2b(1487)], ["عين جمل", _0x48db2b(574)], [_0x48db2b(1037), "Cashews"], [_0x48db2b(1520), "Pistachios"], ["بندق", "Hazelnuts"], [_0x48db2b(1459), "Sunflower seeds"], ["عيش فينو", _0x48db2b(1268)], ["عيش شامي", "Shami bread"], [_0x48db2b(657), _0x48db2b(452)], [_0x48db2b(877), _0x48db2b(1191)], [_0x48db2b(766), "Brown toast"], [_0x48db2b(885), _0x48db2b(1038)], ["كورن فليكس", _0x48db2b(522)], ["جرانولا", "Granola"], [_0x48db2b(1295), _0x48db2b(1426)], [_0x48db2b(891), _0x48db2b(1170)], ["كشري", "Koshari"], [_0x48db2b(820), _0x48db2b(465)], [_0x48db2b(526), _0x48db2b(1562)], [_0x48db2b(946), _0x48db2b(782)], [_0x48db2b(1455), _0x48db2b(1000)], ["ملوخية", "Molokhia"], [_0x48db2b(1301), "Okra in tomato sauce"], [_0x48db2b(920), _0x48db2b(599)], [_0x48db2b(726), _0x48db2b(1406)], [_0x48db2b(1368), _0x48db2b(444)], ["ورقة", _0x48db2b(767)], [_0x48db2b(947), "Stuffed cabbage"], ["محشي كوسة", _0x48db2b(1305)], [_0x48db2b(1149), _0x48db2b(1398)], ["محشي فلفل", _0x48db2b(1008)], [_0x48db2b(1369), _0x48db2b(1185)], [_0x48db2b(494), "Lentil soup"], ["شوربة خضار", "Vegetable soup"], ["بيتزا", _0x48db2b(1228)], [_0x48db2b(1310), _0x48db2b(578)], [_0x48db2b(1290), _0x48db2b(1212)], [_0x48db2b(466), _0x48db2b(1389)], [_0x48db2b(1484), _0x48db2b(1339)], [_0x48db2b(1009), _0x48db2b(936)], [_0x48db2b(986), "Carrot"], ["سبانخ مطبوخة", _0x48db2b(1086)], [_0x48db2b(887), _0x48db2b(567)], ["خس", _0x48db2b(656)], ["باذنجان مشوي", "Grilled eggplant"], [_0x48db2b(617), _0x48db2b(1227)], [_0x48db2b(1021), "Onion"], ["تفاح", _0x48db2b(915)], [_0x48db2b(544), "apple"], [_0x48db2b(554), _0x48db2b(848)], ["برتقالة", "orange"], [_0x48db2b(1249), "Mango"], [_0x48db2b(538), _0x48db2b(798)], ["بطيخ", "Watermelon"], [_0x48db2b(1264), _0x48db2b(806)], [_0x48db2b(1425), _0x48db2b(1405)], [_0x48db2b(909), "Guava"], [_0x48db2b(1546), _0x48db2b(743)], [_0x48db2b(935), _0x48db2b(1437)], [_0x48db2b(1242), "Peach"], [_0x48db2b(1056), _0x48db2b(535)], [_0x48db2b(1477), "Pineapple"], ["يوسفي", _0x48db2b(736)], [_0x48db2b(1172), _0x48db2b(980)], [_0x48db2b(844), _0x48db2b(1549)], [_0x48db2b(1182), _0x48db2b(1203)], ["عسل نحل", _0x48db2b(683)], ["معلقة", _0x48db2b(1132)], [_0x48db2b(1343), _0x48db2b(1444)], [_0x48db2b(756), _0x48db2b(468)], [_0x48db2b(464), _0x48db2b(620)], [_0x48db2b(1307), _0x48db2b(1398)], [_0x48db2b(607), "Kunafa"], [_0x48db2b(1575), _0x48db2b(510)], [_0x48db2b(1473), _0x48db2b(852)], [_0x48db2b(606), _0x48db2b(721)], [_0x48db2b(1292), _0x48db2b(673)], [_0x48db2b(1121), _0x48db2b(601)], [_0x48db2b(1306), _0x48db2b(861)], ["بسكويت", _0x48db2b(884)], ["شيبسي", _0x48db2b(998)], ["كيس", _0x48db2b(507)], ["مشروب غازي", _0x48db2b(925)], [_0x48db2b(728), _0x48db2b(467)], ["عصير برتقال", "Orange juice"], [_0x48db2b(482), _0x48db2b(1074)], ["سمنة", _0x48db2b(637)], [_0x48db2b(1199), "Mayonnaise"], [_0x48db2b(441), "Qishta (clotted cream)"], [_0x48db2b(1480), "Chicken liver"], ["قوانص فراخ", _0x48db2b(1317)], [_0x48db2b(1525), _0x48db2b(1092)], [_0x48db2b(1273), _0x48db2b(517)], ["فسيخ", "Fesikh"], [_0x48db2b(1599), "Smoked herring"], [_0x48db2b(978), _0x48db2b(1474)], [_0x48db2b(1079), _0x48db2b(1136)], [_0x48db2b(1201), _0x48db2b(1173)], [_0x48db2b(701), _0x48db2b(723)], [_0x48db2b(1244), _0x48db2b(1561)], ["فول بالطحينة", _0x48db2b(1051)], [_0x48db2b(1166), _0x48db2b(845)], [_0x48db2b(1007), _0x48db2b(708)], ["ترمس", _0x48db2b(905)], [_0x48db2b(1276), _0x48db2b(499)], [_0x48db2b(1128), _0x48db2b(1030)], ["رقاق باللحمة", _0x48db2b(634)], [_0x48db2b(695), _0x48db2b(1263)], [_0x48db2b(623), _0x48db2b(533)], ["طاجن بامية باللحمة", _0x48db2b(1593)], [_0x48db2b(1462), "Potato and chicken tray"], ["جبنة فيتا", _0x48db2b(1003)], [_0x48db2b(687), "Mish cheese"], [_0x48db2b(490), _0x48db2b(1029)], [_0x48db2b(1239), _0x48db2b(1142)], [_0x48db2b(497), _0x48db2b(791)], ["بابا غنوج", _0x48db2b(1338)], [_0x48db2b(1510), "Ful sandwich"], [_0x48db2b(1346), _0x48db2b(557)], ["ساندوتش طعمية", _0x48db2b(600)], [_0x48db2b(1365), _0x48db2b(1344)], [_0x48db2b(1096), _0x48db2b(1153)], ["فريك مطبوخ", "Cooked freekeh"], [_0x48db2b(1404), _0x48db2b(1115)], [_0x48db2b(489), _0x48db2b(737)], ["بطاطس بالفرن", _0x48db2b(1507)], [_0x48db2b(618), _0x48db2b(987)], [_0x48db2b(1101), _0x48db2b(1595)], [_0x48db2b(543), _0x48db2b(1390)], [_0x48db2b(1409), "Radish"], [_0x48db2b(1435), _0x48db2b(609)], ["بنجر", _0x48db2b(575)], ["قلقاس مسلوق", _0x48db2b(1267)], [_0x48db2b(1530), "Artichoke"], ["ثوم", _0x48db2b(1470)], [_0x48db2b(1360), _0x48db2b(1475)], [_0x48db2b(449), "Pumpkin"], [_0x48db2b(632), _0x48db2b(1187)], ["زبيب", _0x48db2b(922)], [_0x48db2b(631), _0x48db2b(1119)], [_0x48db2b(541), _0x48db2b(1502)], [_0x48db2b(822), _0x48db2b(1497)], [_0x48db2b(1240), "Coconut"], ["توت", "Berries"], [_0x48db2b(811), _0x48db2b(1567)], [_0x48db2b(642), _0x48db2b(605)], [_0x48db2b(966), _0x48db2b(1108)], [_0x48db2b(796), "Prickly pear"], [_0x48db2b(970), "Plums"], [_0x48db2b(1099), _0x48db2b(864)], [_0x48db2b(703), _0x48db2b(448)], [_0x48db2b(1464), _0x48db2b(663)], [_0x48db2b(1104), _0x48db2b(996)], [_0x48db2b(573), _0x48db2b(751)], ["لقمة القاضي", _0x48db2b(474)], [_0x48db2b(1013), _0x48db2b(1125)], [_0x48db2b(1403), "Ice cream"], [_0x48db2b(712), "cup"], [_0x48db2b(745), _0x48db2b(857)], [_0x48db2b(1586), _0x48db2b(706)], ["شاي بلبن وسكر", _0x48db2b(715)], [_0x48db2b(1127), _0x48db2b(1097)], [_0x48db2b(534), _0x48db2b(1046)], [_0x48db2b(455), _0x48db2b(942)], [_0x48db2b(1169), "Sahlab"], [_0x48db2b(847), "Hibiscus tea with sugar"], ["سوبيا", _0x48db2b(754)], [_0x48db2b(1501), _0x48db2b(719)], ["عصير مانجو", "Mango juice"], ["عصير جوافة", "Guava juice"], ["عصير فراولة", _0x48db2b(560)], ["كينوا مطبوخة", "Cooked quinoa"], [_0x48db2b(1107), _0x48db2b(677)], [_0x48db2b(581), "Flax seeds"], [_0x48db2b(932), "Pumpkin seeds"], ["عدس أصفر مطبوخ", "Cooked yellow lentils"], [_0x48db2b(463), "Mujaddara (lentils and rice)"], [_0x48db2b(1388), _0x48db2b(1004)], [_0x48db2b(1468), "Chicken kabsa"], [_0x48db2b(1143), _0x48db2b(602)], ["مقلوبة", _0x48db2b(997)], ["منسف", "Mansaf"], ["مسخن", _0x48db2b(1580)], ["شيش طاووق", "Shish tawook"], ["لحم بعجين", "Lahm bi ajeen"], [_0x48db2b(1478), "Tabbouleh"], [_0x48db2b(1054), "Fattoush"], [_0x48db2b(1578), _0x48db2b(1460)], [_0x48db2b(1308), _0x48db2b(1336)], [_0x48db2b(1222), _0x48db2b(1167)], ["سمبوسة", _0x48db2b(835)], [_0x48db2b(989), _0x48db2b(661)], ["كسكس مطبوخ", "Cooked couscous"], [_0x48db2b(956), _0x48db2b(440)], [_0x48db2b(1110), "Harees (wheat and meat)"], ["مكرونة كاربونارا", _0x48db2b(445)], ["دجاج كاري", _0x48db2b(689)], ["رز مقلي بالخضار", _0x48db2b(705)], [_0x48db2b(836), _0x48db2b(550)], [_0x48db2b(1141), _0x48db2b(1379)], ["ساندوتش فراخ مشوي", _0x48db2b(1109)], ["سلطة يونانية", "Greek salad"], [_0x48db2b(1485), "Cooked oats"], ["إدامامي", _0x48db2b(1538)], [_0x48db2b(650), _0x48db2b(913)], [_0x48db2b(1536), _0x48db2b(1340)], [_0x48db2b(917), _0x48db2b(1020)], [_0x48db2b(542), _0x48db2b(470)], [_0x48db2b(1352), _0x48db2b(865)], [_0x48db2b(1392), "Mushrooms"], ["سمك قد", _0x48db2b(1233)], [_0x48db2b(1055), _0x48db2b(930)], [_0x48db2b(1476), _0x48db2b(1193)], [_0x48db2b(813), _0x48db2b(1196)], [_0x48db2b(1179), "Dinner"], ["سناك", _0x48db2b(1414)], ["دخّل السن والوزن والطول بشكل صحيح.", _0x48db2b(943)], ["جم", "g"], [_0x48db2b(975), "kcal ·"], [_0x48db2b(545), "g protein"], ["أكلتها", _0x48db2b(1081)], ["غيّر", _0x48db2b(473)], [_0x48db2b(1005), _0x48db2b(629)], [_0x48db2b(883), _0x48db2b(1326)], ["إجمالي الخطة", _0x48db2b(1560)], [_0x48db2b(769), _0x48db2b(1297)], [_0x48db2b(855), _0x48db2b(881)], [_0x48db2b(519), _0x48db2b(1302)], [_0x48db2b(1151), _0x48db2b(582)], [_0x48db2b(1160), _0x48db2b(1216)], [_0x48db2b(753), _0x48db2b(1287)], [_0x48db2b(1506), _0x48db2b(1341)], [_0x48db2b(963), "Day 1: Full body A"], ["اليوم 2: جسم كامل B", _0x48db2b(1010)], [_0x48db2b(1278), "Day 3: Full body C"], [_0x48db2b(1283), _0x48db2b(653)], [_0x48db2b(951), _0x48db2b(462)], [_0x48db2b(1270), _0x48db2b(790)], [_0x48db2b(1217), _0x48db2b(799)], [_0x48db2b(765), _0x48db2b(690)], [_0x48db2b(546), "Day 3: Upper"], [_0x48db2b(1098), _0x48db2b(1208)], [_0x48db2b(682), _0x48db2b(586)], [_0x48db2b(1195), "Upper / Lower – 5 days"], ["يعني دفع (صدر، كتف، تراي)، Pull يعني سحب (ضهر، باي)، Legs يعني رجل. بعدهم يومين أبر ولور.", _0x48db2b(675)], [_0x48db2b(668), _0x48db2b(1261)], ["اليوم 2: Pull", _0x48db2b(1093)], [_0x48db2b(556), _0x48db2b(747)], ["اليوم 4: أبر", _0x48db2b(457)], ["اليوم 5: لور", _0x48db2b(527)], [_0x48db2b(645), "Give yourself two rest days a week so your body can recover."], [_0x48db2b(1272), _0x48db2b(1430)], [_0x48db2b(1144), "Day 4: Push"], ["اليوم 5: Pull", _0x48db2b(1428)], ["اليوم 6: Legs", _0x48db2b(1429)], [_0x48db2b(485), _0x48db2b(846)], [_0x48db2b(789), "Enter the food name and the calories at least."], [_0x48db2b(1544), _0x48db2b(927)], [_0x48db2b(994), _0x48db2b(1481)], [_0x48db2b(900), _0x48db2b(515)], [_0x48db2b(1120), _0x48db2b(1569)], [_0x48db2b(786), _0x48db2b(1594)], [_0x48db2b(492), _0x48db2b(592)], [_0x48db2b(1131), "Incline dumbbell press"], [_0x48db2b(1351), _0x48db2b(792)], ["البنش مايل شوية. ارفع الدامبلز لفوق وضمّهم من غير ما تخبطهم.", "The bench is slightly inclined. Press the dumbbells up and bring them together without clanging them."], ["سكوات بالبار", _0x48db2b(476)], [_0x48db2b(576), _0x48db2b(875)], ["ديد ليفت بالبار", _0x48db2b(1417)], [_0x48db2b(823), _0x48db2b(995)], [_0x48db2b(1467), _0x48db2b(1516)], ["ركبك شبه مفرودة. ادفع وسطك لورا ونزّل البار على رجلك لحد ما تحس شد ورا الفخذ.", _0x48db2b(727)], [_0x48db2b(1588), _0x48db2b(1147)], [_0x48db2b(456), _0x48db2b(1328)], [_0x48db2b(491), _0x48db2b(842)], [_0x48db2b(801), "Raise the dumbbells above your head without arching your back, and lower them slowly."], ["دامبل كيرل", _0x48db2b(1410)], [_0x48db2b(731), _0x48db2b(1349)], ["فرنش بريس نايم بالدامبل", _0x48db2b(1085)], ["الكوع ثابت لفوق. نزّل الدامبل ناحية جبهتك بهدوء وارفعه تاني.", _0x48db2b(1106)], ["البداية", _0x48db2b(451)], [_0x48db2b(707), _0x48db2b(1114)], [_0x48db2b(1505), _0x48db2b(1589)], [_0x48db2b(1503), _0x48db2b(993)], ["وزني واقف", _0x48db2b(982)], [_0x48db2b(1058), _0x48db2b(1034)], [_0x48db2b(749), "Tired after training"], [_0x48db2b(596), "Bored of dieting"], ["أهلا! أنا مساعد التمرين في جيماوي. بتابع وزنك وتطورك وبنصحك حسب هدفك. سجّل وزنك فوق أو اسألني أي حاجة.", _0x48db2b(1300)], ["لسه مفيش وزن مسجل. سجّل وزنك الصبح بعد الحمام وقبل الأكل، مرة كل كام يوم.", _0x48db2b(928)], [_0x48db2b(1251), "Log your weight for at least a week so I can calculate your rate of change."], ["معدلك حوالي", _0x48db2b(1364)], ["كجم في الأسبوع.", _0x48db2b(741)], [_0x48db2b(1548), _0x48db2b(658)], [_0x48db2b(812), _0x48db2b(1407)], [_0x48db2b(630), _0x48db2b(1053)], [_0x48db2b(1387), _0x48db2b(453)], [_0x48db2b(472), "Your goal is bulking and your weight isn't rising enough. Add 150–250 calories from carbs (rice, pasta, bread, dates)."], ["ده معدل زيادة ممتاز للتضخيم. كمّل.", "That's an excellent rate of gain for bulking. Keep going."], [_0x48db2b(509), _0x48db2b(1047)], [_0x48db2b(1129), _0x48db2b(837)], [_0x48db2b(1518), _0x48db2b(1282)], [_0x48db2b(906), "You're losing a little"], [_0x48db2b(908), _0x48db2b(1049)], ["اكتب وزن صحيح بالكيلو (من 30 لـ 250).", _0x48db2b(1260)], [_0x48db2b(1597), _0x48db2b(625)], [_0x48db2b(1197), "kg."], [_0x48db2b(624), _0x48db2b(1454)], ["الأول:", _0x48db2b(805)], [_0x48db2b(824), _0x48db2b(1162)], [_0x48db2b(949), _0x48db2b(664)], [_0x48db2b(1012), "kg"], [_0x48db2b(808), _0x48db2b(1579)], [_0x48db2b(760), _0x48db2b(1377)], ["حوالي", "is about"], [_0x48db2b(1342), _0x48db2b(1322)], [_0x48db2b(1031), _0x48db2b(971)], [_0x48db2b(1100), _0x48db2b(778)], [_0x48db2b(1335), _0x48db2b(1180)], [_0x48db2b(777), _0x48db2b(641)], [_0x48db2b(1016), _0x48db2b(797)], ["جسم كامل A", _0x48db2b(1556)], [_0x48db2b(1288), _0x48db2b(1494)], [_0x48db2b(1408), _0x48db2b(1321)], [_0x48db2b(1423), _0x48db2b(838)], [_0x48db2b(1366), "Logged ✓"], ["ابدأ بوزن خفيف تقدر تعمل بيه", _0x48db2b(1465)], [_0x48db2b(1514), _0x48db2b(1442)], [_0x48db2b(1130), _0x48db2b(1355)], ["كجم وارجع لـ", _0x48db2b(781)], [_0x48db2b(1316), "reps."], [_0x48db2b(1312), _0x48db2b(1332)], [_0x48db2b(1411), "kg) and try to reach"], [_0x48db2b(610), _0x48db2b(1221)], ["آخر مرة:", _0x48db2b(940)], [_0x48db2b(1320), "kg ×"], [_0x48db2b(1397), "Weight (kg)"], ["تكرارات", _0x48db2b(1089)], [_0x48db2b(523), "Save"], [_0x48db2b(1354), "Watch video tutorial"], [_0x48db2b(1492), _0x48db2b(1382)], [_0x48db2b(1396), _0x48db2b(954)], [_0x48db2b(1395), _0x48db2b(1064)], ["متوسط وزنك الأسبوع ده", "Your average weight this week is"], [_0x48db2b(918), _0x48db2b(923)], ["متوسط وزنك", _0x48db2b(604)], [_0x48db2b(1177), _0x48db2b(979)], ["عن الأسبوع اللي فات).", "compared with last week)."], [_0x48db2b(1111), _0x48db2b(1445)], [_0x48db2b(1576), _0x48db2b(939)], [_0x48db2b(1337), "Your calories are below your goal ("], [_0x48db2b(867), _0x48db2b(525)], ["سعراتك أعلى من هدفك (", _0x48db2b(566)], [_0x48db2b(1018), "Your protein is"], ["جم من", _0x48db2b(1091)], ["من", "of"], ["أيام مسجلة).", _0x48db2b(1220)], ["عملت", _0x48db2b(1285)], [_0x48db2b(692), _0x48db2b(904)], [_0x48db2b(802), _0x48db2b(434)], ["برافو!", _0x48db2b(1319)], [_0x48db2b(479), "Assessment:"], ["متوسط الوزن (كجم)", _0x48db2b(880)], [_0x48db2b(1205), "Average calories"], [_0x48db2b(1103), "Workouts"], ["قايمة مشتريات الأسبوع", _0x48db2b(1504)], [_0x48db2b(577), _0x48db2b(1289)], [_0x48db2b(841), _0x48db2b(768)], [_0x48db2b(914), _0x48db2b(983)], [_0x48db2b(1211), _0x48db2b(1381)], ["اكتب رقم باركود صحيح (8 أرقام على الأقل).", "Enter a valid barcode number (at least 8 digits)."], [_0x48db2b(1385), "Searching…"], ["المنتج مش موجود في القاعدة. تقدر تضيفه بنفسك من «أضف صنف مخصص».", _0x48db2b(895)], [_0x48db2b(514), _0x48db2b(840)], [_0x48db2b(816), "Product"], [_0x48db2b(903), _0x48db2b(1350)], [_0x48db2b(1019), "g protein ·"], [_0x48db2b(1372), _0x48db2b(1192)], [_0x48db2b(1181), _0x48db2b(488)], ["اتضاف للقايمة وهو محدد، اكتب الجرامات وأضفه للوجبة.", "Added to the list above and selected. Enter the grams and add it to the meal."], [_0x48db2b(990), "I couldn't reach the database. Check your internet."], ["متصفحك مش بيدعم مسح الباركود بالكاميرا. اكتب الرقم يدوي، أو جرّب Chrome على أندرويد.", _0x48db2b(619)], [_0x48db2b(814), _0x48db2b(1071)], [_0x48db2b(714), "EGP / month (example, you set the price)"], [_0x48db2b(871), _0x48db2b(876)], [_0x48db2b(1496), _0x48db2b(1232)], [_0x48db2b(588), "A detailed training program with weight and rep tracking"], ["تقارير أسبوعية عن وزنك وسعراتك", _0x48db2b(669)], ["ماسح الباركود", _0x48db2b(471)], [_0x48db2b(563), "Subscribe to Pro"], ["جرّب برو (تجريبي)", _0x48db2b(528)], [_0x48db2b(676), _0x48db2b(1443)], [_0x48db2b(886), "Pro (demo)"], [_0x48db2b(652), _0x48db2b(1433)], [_0x48db2b(1574), _0x48db2b(1571)], [_0x48db2b(1490), _0x48db2b(1370)], ["اضغط تاني للتأكيد", _0x48db2b(888)], [_0x48db2b(1466), _0x48db2b(594)]];
;
var _0x19e857 = _0x3d1b;
(function (_0x4eb15c, _0x3a31c9) {
  var _0xf3bf3d = _0x3d1b;
  var _0x1b293f = _0x4eb15c();
  while (true) {
    try {
      var _0x330a9e = parseInt(_0xf3bf3d(485)) / 1 * (-parseInt(_0xf3bf3d(332)) / 2) + parseInt(_0xf3bf3d(443)) / 3 + parseInt(_0xf3bf3d(374)) / 4 * (parseInt(_0xf3bf3d(696)) / 5) + parseInt(_0xf3bf3d(685)) / 6 + -parseInt(_0xf3bf3d(416)) / 7 * (-parseInt(_0xf3bf3d(535)) / 8) + -parseInt(_0xf3bf3d(724)) / 9 * (parseInt(_0xf3bf3d(503)) / 10) + parseInt(_0xf3bf3d(765)) / 11 * (-parseInt(_0xf3bf3d(489)) / 12);
      if (_0x330a9e === _0x3a31c9) {
        break;
      } else {
        _0x1b293f.push(_0x1b293f.shift());
      }
    } catch (_0x2d6036) {
      _0x1b293f.push(_0x1b293f.shift());
    }
  }
})(_0x5607, 152116);
var PRICE = _0x19e857(437);
var SUB_URL = "";
var GCFG = {
  url: _0x19e857(441),
  anon: _0x19e857(640),
  pay: "01005891879",
  wa: "201005891879"
};
var PLANS = {
  30: {
    p: 99
  },
  365: {
    p: 799,
    old: 1199
  }
};
var PWD = 30;
var PWS = null;
function pwSess() {
  var _0x59083b = _0x19e857;
  try {
    return JSON[_0x59083b(289)](localStorage.getItem(_0x59083b(338)) || _0x59083b(384));
  } catch (_0x259201) {
    return null;
  }
}
function pwSave(_0x23b8a9) {
  var _0x20f947 = _0x19e857;
  try {
    if (_0x23b8a9) {
      localStorage.setItem(_0x20f947(338), JSON[_0x20f947(623)](_0x23b8a9));
    } else {
      localStorage.removeItem("gymawi_sb");
    }
  } catch (_0x195ccd) {}
}
function pwHeaders(_0x4709a8) {
  var _0x44e179 = _0x19e857;
  var _0x456011 = {
    apikey: GCFG.anon,
    "Content-Type": _0x44e179(567)
  };
  if (_0x4709a8) {
    _0x456011.Authorization = _0x44e179(529) + _0x4709a8;
  }
  return _0x456011;
}
function pwCatch() {
  var _0xddeca9 = _0x19e857;
  var _0x2a0b0c = location.hash || "";
  if (_0x2a0b0c.indexOf(_0xddeca9(633)) < 0) {
    return;
  }
  var _0x10801b = {};
  _0x2a0b0c[_0xddeca9(354)](1)[_0xddeca9(527)]("&")[_0xddeca9(326)](function (_0x1d5538) {
    var _0x21be45 = _0xddeca9;
    var _0x4906e5 = _0x1d5538[_0x21be45(527)]("=");
    _0x10801b[_0x4906e5[0]] = decodeURIComponent(_0x4906e5[1] || "");
  });
  if (_0x10801b[_0xddeca9(590)]) {
    var _0x4fb2a8 = "";
    try {
      var _0x14982b = JSON.parse(atob(_0x10801b[_0xddeca9(590)][_0xddeca9(527)](".")[1][_0xddeca9(328)](/-/g, "+")[_0xddeca9(328)](/_/g, "/")));
      _0x4fb2a8 = _0x14982b[_0xddeca9(728)] || "";
    } catch (_0x5825b2) {}
    pwSave({
      t: _0x10801b[_0xddeca9(590)],
      r: _0x10801b[_0xddeca9(558)],
      e: Date.now() + (+_0x10801b[_0xddeca9(690)] || 3600) * 1000,
      em: _0x4fb2a8
    });
    history[_0xddeca9(725)](null, "", location[_0xddeca9(319)] + location.search);
  }
}
function pwTok() {
  var _0x84bb6c = _0x19e857;
  var _0x617ae6 = pwSess();
  if (!_0x617ae6) {
    return Promise[_0x84bb6c(678)](null);
  }
  if (_0x617ae6.e - Date[_0x84bb6c(512)]() > 60000) {
    return Promise[_0x84bb6c(678)](_0x617ae6.t);
  }
  return fetch(GCFG[_0x84bb6c(691)] + _0x84bb6c(586), {
    method: _0x84bb6c(322),
    headers: pwHeaders(),
    body: JSON[_0x84bb6c(623)]({
      refresh_token: _0x617ae6.r
    })
  }).then(function (_0x4113fe) {
    return _0x4113fe.json();
  }).then(function (_0x2992b1) {
    var _0x229d6e = _0x84bb6c;
    if (!_0x2992b1[_0x229d6e(590)]) {
      pwSave(null);
      return null;
    }
    _0x617ae6 = {
      t: _0x2992b1[_0x229d6e(590)],
      r: _0x2992b1[_0x229d6e(558)],
      e: Date[_0x229d6e(512)]() + _0x2992b1.expires_in * 1000,
      em: _0x617ae6.em
    };
    pwSave(_0x617ae6);
    return _0x617ae6.t;
  })[_0x84bb6c(618)](function () {
    return _0x617ae6.t;
  });
}
function pwSync(_0x342909) {
  var _0x4aed97 = _0x19e857;
  if (!GCFG[_0x4aed97(691)]) {
    return;
  }
  pwTok()[_0x4aed97(339)](function (_0x479f17) {
    var _0x41791a = _0x4aed97;
    if (!_0x479f17) {
      applyPro();
      return;
    }
    return fetch(GCFG.url + _0x41791a(674), {
      method: "POST",
      headers: pwHeaders(_0x479f17),
      body: "{}"
    })[_0x41791a(339)](function (_0x7eab8a) {
      var _0x59f7ec = _0x41791a;
      return _0x7eab8a[_0x59f7ec(486)]();
    })[_0x41791a(339)](function (_0x73f43e) {
      var _0x41b567 = _0x41791a;
      var _0x38583f = typeof _0x73f43e === "string" && new Date(_0x73f43e) > new Date();
      PWS = _0x38583f ? _0x73f43e : null;
      PRO = _0x38583f;
      try {
        localStorage[_0x41b567(295)](_0x41b567(414), _0x38583f ? "1" : "0");
      } catch (_0x153f29) {}
      return pwInfo(_0x479f17)[_0x41b567(339)](function () {
        var _0x43ef12 = _0x41b567;
        return fetch(GCFG[_0x43ef12(691)] + "/rest/v1/payment_requests?select=id,days,status,created_at&order=created_at.desc&limit=1", {
          headers: pwHeaders(_0x479f17)
        })[_0x43ef12(339)](function (_0x185ee9) {
          return _0x185ee9.json();
        })[_0x43ef12(339)](function (_0x5c4285) {
          PRQ = Array.isArray(_0x5c4285) && _0x5c4285[0] || null;
        }).catch(function () {});
      });
    })[_0x41791a(339)](function () {
      applyPro();
      if (_0x342909) {
        rpDraw();
      }
    })[_0x41791a(618)](function () {});
  });
}
var PWEN = [[_0x19e857(418), "days). As soon as we confirm the money arrived, Pro opens on your account automatically, within 24 hours at most."], [_0x19e857(557), _0x19e857(278)], ["الاشتراك بيتربط بحسابك وبيفضل معاك لو غيرت الموبايل.", _0x19e857(504)], ["خطة أكل لأسبوع كامل مع قايمة مشتريات", "A full-week meal plan with a shopping list"], ["تقارير أسبوعية ووصفات وماسح الباركود", "Weekly reports, recipes and a barcode scanner"], ["برنامج تمرين مفصّل ومتابعة الأوزان", _0x19e857(337)], [_0x19e857(717), _0x19e857(447)], ["افتح كل أدوات التمرين والأكل", _0x19e857(477)], ["كلمة السر (8 حروف على الأقل)", "Password (8 characters or more)"], [_0x19e857(284), _0x19e857(329)], ["وفّر 400 جنيه في السنة", _0x19e857(321)], [_0x19e857(509), _0x19e857(757)], ["استلمنا صورة التحويل (", _0x19e857(334)], [_0x19e857(548), _0x19e857(667)], [_0x19e857(538), _0x19e857(419)], ["عندك كود تفعيل؟", _0x19e857(613)], [_0x19e857(713), "Send for review"], ["اختار الصورة", _0x19e857(656)], [_0x19e857(276), _0x19e857(701)], [_0x19e857(677), _0x19e857(465)], [_0x19e857(386), "Create your account"], [_0x19e857(745), _0x19e857(458)], [_0x19e857(304), "New account"], ["الإيميل", "Email"], ["الحساب", _0x19e857(779)], ["حوّل ", _0x19e857(750)], [_0x19e857(773), _0x19e857(606)], [_0x19e857(634), _0x19e857(780)], ["خروج", "Sign out"], [_0x19e857(758), _0x19e857(417)]];
function pwEn(_0x12618f) {
  var _0x4144df = _0x19e857;
  if (LANG !== "en") {
    return _0x12618f;
  }
  for (var _0x4ffeef = 0; _0x4ffeef < PWEN[_0x4144df(480)]; _0x4ffeef++) {
    _0x12618f = _0x12618f.split(PWEN[_0x4ffeef][0])[_0x4144df(513)](PWEN[_0x4ffeef][1]);
  }
  return _0x12618f;
}
var TRL = null;
var PAID = null;
function T3(_0x2c43ff, _0x2e9e23) {
  if (LANG === "en") {
    return _0x2e9e23;
  } else {
    return _0x2c43ff;
  }
}
function pwPaid() {
  return !!PAID && new Date(PAID) > new Date();
}
function pwTrialLeft() {
  var _0x7c6bad = _0x19e857;
  if (!TRL || pwPaid()) {
    return 0;
  }
  var _0x312d4f = new Date(TRL) - new Date();
  if (_0x312d4f > 0) {
    return Math[_0x7c6bad(752)](_0x312d4f / 86400000);
  } else {
    return 0;
  }
}
function pwTrialEnded() {
  return !!TRL && !pwPaid() && new Date(TRL) <= new Date();
}
function pwInfo(_0x55a463) {
  var _0x1e271a = _0x19e857;
  return fetch(GCFG[_0x1e271a(691)] + "/rest/v1/rpc/get_my_pro_info", {
    method: _0x1e271a(322),
    headers: pwHeaders(_0x55a463),
    body: "{}"
  })[_0x1e271a(339)](function (_0x3dfb27) {
    return _0x3dfb27.json();
  })[_0x1e271a(339)](function (_0xb5a417) {
    var _0x33ef09 = _0x1e271a;
    if (_0xb5a417 && typeof _0xb5a417 === _0x33ef09(497) && _0xb5a417[_0x33ef09(371)]) {
      TRL = _0xb5a417[_0x33ef09(371)];
      PAID = _0xb5a417.paid_until || null;
    } else {
      TRL = null;
      PAID = null;
    }
  }).catch(function () {});
}
function trialBar() {
  var _0x796d23 = _0x19e857;
  var _0x275d03 = $(_0x796d23(508));
  if (!_0x275d03) {
    return;
  }
  if (!GCFG[_0x796d23(691)]) {
    _0x275d03.innerHTML = "";
    return;
  }
  var _0x3d49b1 = pwSess();
  var _0x198810 = "";
  var _0x4eaefd = pwTrialLeft();
  if (PRO && _0x4eaefd) {
    _0x198810 = _0x796d23(749) + T3(_0x796d23(311) + _0x4eaefd + (_0x4eaefd == 1 ? " يوم" : _0x796d23(783)), _0x796d23(407) + _0x4eaefd + (_0x4eaefd == 1 ? " day" : " days") + _0x796d23(333)) + _0x796d23(747);
  } else if (!PRO && _0x3d49b1 && pwTrialEnded()) {
    _0x198810 = _0x796d23(495) + T3("خلصت تجربتك المجانية (3 أيام). اشترك عشان تكمّل.", "Your 3-day free trial has ended. Subscribe to continue.") + _0x796d23(642) + T3(_0x796d23(369), "Subscribe") + "</button>";
  } else if (!PRO && !_0x3d49b1) {
    _0x198810 = _0x796d23(749) + T3("جرّب برو 3 أيام مجانًا. سجّل حسابك وابدأ.", _0x796d23(342)) + "</span><button class=\"btn sm\" onclick=\"pumpTrialStart()\">" + T3("ابدأ التجربة", "Start free trial") + _0x796d23(268);
  }
  _0x275d03.innerHTML = _0x198810;
  _0x275d03[_0x796d23(704)][_0x796d23(597)] = _0x198810 ? _0x796d23(671) : _0x796d23(552);
  invBar();
}
function invBar() {
  var _0xa47e16 = _0x19e857;
  var _0x183d3b = $(_0xa47e16(660));
  if (!_0x183d3b) {
    return;
  }
  _0x183d3b[_0xa47e16(363)] = _0xa47e16(543) + T3(_0xa47e16(266), _0xa47e16(455)) + _0xa47e16(268);
}
function inviteFriends() {
  var _0x1bed40 = _0x19e857;
  var _0x548b19 = _0x1bed40(759);
  var _0x980f04 = T3(_0x1bed40(358), _0x1bed40(585)) + _0x548b19;
  window[_0x1bed40(385)](_0x1bed40(754) + encodeURIComponent(_0x980f04), _0x1bed40(516), "noopener");
}
setInterval(function () {
  if (PRO && TRL && !pwPaid() && new Date(TRL) <= new Date()) {
    pwSync();
  }
}, 60000);
function pwDays() {
  var _0x22da5a = _0x19e857;
  if (PWS) {
    return Math.max(0, Math[_0x22da5a(752)]((new Date(PWS) - new Date()) / 86400000));
  } else {
    return 0;
  }
}
function pwRef() {
  var _0xa0aa45 = _0x19e857;
  var _0x39e4a6;
  try {
    _0x39e4a6 = localStorage[_0xa0aa45(540)](_0xa0aa45(426));
  } catch (_0x59dfa6) {}
  if (!_0x39e4a6) {
    _0x39e4a6 = _0xa0aa45(721) + Math.floor(1000 + Math.random() * 9000);
    try {
      localStorage[_0xa0aa45(295)]("gymawi_ref", _0x39e4a6);
    } catch (_0x24f697) {}
  }
  return _0x39e4a6;
}
function pwUid() {
  var _0xa02b24 = _0x19e857;
  var _0x125f86 = pwSess();
  try {
    return JSON.parse(atob(_0x125f86.t[_0xa02b24(527)](".")[1].replace(/-/g, "+").replace(/_/g, "/")))[_0xa02b24(346)];
  } catch (_0x523b8c) {
    return "";
  }
}
function pwHTML() {
  var _0x78b723 = _0x19e857;
  var _0x4d0aa0 = pwSess();
  var _0x113e87 = !GCFG.url;
  var _0x170ae9 = PLANS[PWD];
  var _0x5b556b = pwRef();
  var _0x2686b4 = PRQ;
  function _0x9a1ce5(_0x547464, _0x209af9) {
    var _0x366c65 = _0x3d1b;
    var _0x2ff913 = PLANS[_0x547464];
    return _0x366c65(429) + (PWD == _0x547464 ? "on" : "") + _0x366c65(439) + _0x547464 + _0x366c65(452) + (_0x547464 == 365 ? _0x366c65(746) : "") + _0x366c65(781) + _0x209af9 + "</b><span>" + (_0x2ff913[_0x366c65(494)] ? _0x366c65(499) + _0x2ff913[_0x366c65(494)] + _0x366c65(368) : "") + _0x2ff913.p + _0x366c65(647) + (_0x547464 == 365 ? _0x366c65(285) : "") + _0x366c65(268);
  }
  var _0x2268d4 = _0x78b723(705) + (_0x4d0aa0 ? _0x78b723(565) + _0x9a1ce5(30, _0x78b723(536)) + _0x9a1ce5(365, "365 days") + _0x78b723(544) : "");
  var _0x335b80 = _0x78b723(432) + (_0x4d0aa0 && pwTrialEnded() ? "⏳ " + T3(_0x78b723(468), "Your 3-day free trial has ended. Subscribe to continue.") : !_0x4d0aa0 ? "🎁 " + T3(_0x78b723(296), _0x78b723(342)) : "") + "</div>";
  _0x2268d4 = _0x2268d4[_0x78b723(328)](_0x78b723(630), _0x335b80 + _0x78b723(630));
  if (_0x113e87) {
    return _0x78b723(673) + _0x2268d4 + "<div class=\"note\">الاشتراك الحقيقي لسه مش متوصّل. الوضع التجريبي للعرض بس.</div><button class=\"btn out\" onclick=\"demoPro(1)\">جرّب برو (تجريبي)</button></div>";
  }
  var _0x37307f = _0x78b723(673) + _0x2268d4;
  if (!_0x4d0aa0) {
    _0x37307f += "<div class=\"pws\"><i>1</i><div><b>سجّل حسابك</b><div class=\"note\">الاشتراك بيتربط بحسابك وبيفضل معاك لو غيرت الموبايل.</div><input class=\"pwe\" dir=\"ltr\" type=\"email\" placeholder=\"الإيميل\" autocomplete=\"email\"><span class=\"eyew\"><input class=\"pwk\" dir=\"ltr\" type=\"password\" placeholder=\"كلمة السر (8 حروف على الأقل)\" autocomplete=\"current-password\"><button type=\"button\" class=\"eye\" aria-label=\"show/hide\" onclick=\"pwEye(this)\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path class=\"sl\" d=\"M3 3l18 18\"/></svg></button></span><div class=\"row\"><button class=\"btn\" onclick=\"pwAuth(this,0)\">دخول</button><button class=\"btn out\" onclick=\"pwAuth(this,1)\">حساب جديد</button></div><div class=\"pwm note\"></div></div></div>" + payChat() + _0x78b723(544);
    return _0x37307f;
  }
  _0x37307f += "<div class=\"pws pwdone\"><i>✓</i><div><b>الحساب</b><div class=\"note\"><span dir=\"ltr\">" + esc(_0x4d0aa0.em || "") + _0x78b723(359);
  if (_0x2686b4 && _0x2686b4.status === _0x78b723(681)) {
    _0x37307f += _0x78b723(469) + _0x2686b4[_0x78b723(501)] + " يوم). أول ما نتأكد إن الفلوس وصلت هيتفتح برو على حسابك تلقائي، وده بيتم في خلال 24 ساعة كحد أقصى.</div><button class=\"btn out\" onclick=\"pwSync(1)\">تحديث الحالة</button><div class=\"pwm note\"></div></div></div>";
  } else {
    if (_0x2686b4 && _0x2686b4.status === _0x78b723(572)) {
      _0x37307f += _0x78b723(610);
    }
    _0x37307f += "<div class=\"pws\"><i>2</i><div><b>حوّل " + _0x170ae9.p + " جنيه</b><div class=\"pwpay\"><span>فودافون كاش / إنستاباي</span><b dir=\"ltr\">" + esc(GCFG.pay) + _0x78b723(273) + _0x5b556b + _0x78b723(449) + "<div class=\"pws\"><i>3</i><div><b>ارفع صورة التحويل</b><label class=\"pwup\"><input type=\"file\" accept=\"image/*\" onchange=\"pwPick(this)\" hidden><span>اختار الصورة</span></label><img class=\"pwpv hide\" alt=\"\"><button class=\"btn\" onclick=\"pwSend(this)\">ابعت للمراجعة</button><div class=\"pwm note\"></div></div></div>";
  }
  _0x37307f += _0x78b723(381) + payChat() + _0x78b723(544);
  return _0x37307f;
}
var PAYETA = _0x19e857(777);
var PAYLOG = [{
  b: 1,
  t: _0x19e857(308)
}];
var PAYQ = [[/(ايه.*برو|مميزات|بيشمل|بيفتح|pro|فايده|فائدة)/, _0x19e857(571)], [/(كام|سعر|بكام|ثمن|تمن|price|cost|اشتراك.*كام|فلوس.*كام)/, _0x19e857(716)], [/(ازاي|طريق|كيف|اعمل ايه|ادفع|دفع|احول|تحويل.*ازاي|how)/, _0x19e857(763)], [/(رقم|فودافون|انستاباي|instapay|vodafone|محفظه|محفظة|حول.*علي|لمين)/, _0x19e857(537)], [/(صوره|صورة|ايصال|اثبات|screenshot|ارفع|رفع|اوبلود)/, _0x19e857(493)], [/(امتى|إمتى|وقت|مده|مدة|كام ساعه|كام ساعة|يتفعل|التفعيل|how long|activate)/, "التفعيل بيتم بعد ما صاحب التطبيق يراجع صورة التحويل ويتأكد إن الفلوس وصلت. مدة التفعيل المتوقعة: " + _0x19e857(413) + ". بعد التأكيد برو بيتفتح تلقائي من غير كود."], [/(كود|code)/, _0x19e857(744)], [/(حاله|حالة|لسه|ما اتفعل|مااتفعل|مفتحش|ماتفتحش|status|مراجعه|مراجعة)/, "اضغط «تحديث الحالة» في الصفحة. لو الطلب لسه «قيد المراجعة» يبقى لسه محتاج يتراجع. لو اتأكد برو هيتفتح، ولو اترفض هتلاقي رسالة تقولك ترفع صورة أوضح."], [/(اترفض|رفض|مرفوض|rejected)/, _0x19e857(380)], [/(تجديد|يتجدد|تلقائي|يجدد|renew|auto)/, _0x19e857(686)], [/(استرجاع|ارجع|رجع.*فلوس|refund|الغاء|إلغاء|الغي)/, _0x19e857(272)], [/(غلط|غلطت|رقم تاني|حولت.*غلط|اتحول.*غلط)/, _0x19e857(434)], [/(امان|أمان|خصوصيه|خصوصية|ايميل|بياناتي|صورتي|private)/, _0x19e857(669)], [/(موبايل|جهاز|تليفون|غيرت|حساب|اكونت|login|دخول)/, _0x19e857(357)]];
function payNorm(_0x333dd0) {
  var _0x4ec96f = _0x19e857;
  return String(_0x333dd0 || "").toLowerCase()[_0x4ec96f(328)](/[\u064B-\u0652\u0640]/g, "")[_0x4ec96f(328)](/[أإآ]/g, "ا").replace(/ى/g, "ي")[_0x4ec96f(328)](/ة/g, "ه");
}
function payAns(_0x77b4de) {
  var _0x3edca9 = _0x19e857;
  var _0x198a89 = payNorm(_0x77b4de);
  for (var _0x58e523 = 0; _0x58e523 < PAYQ[_0x3edca9(480)]; _0x58e523++) {
    var _0x41c0dc = new RegExp(payNorm(PAYQ[_0x58e523][0][_0x3edca9(756)]));
    if (_0x41c0dc.test(_0x198a89)) {
      return PAYQ[_0x58e523][1][_0x3edca9(328)](_0x3edca9(413), PAYETA);
    }
  }
  return _0x3edca9(699);
}
function payChat() {
  var _0x2c96a4 = _0x19e857;
  return _0x2c96a4(652) + [_0x2c96a4(478), _0x2c96a4(435), _0x2c96a4(482), _0x2c96a4(340), _0x2c96a4(576), _0x2c96a4(506)][_0x2c96a4(472)](function (_0x375a16) {
    var _0x2dacd8 = _0x2c96a4;
    return "<button onclick=\"paySend('" + _0x375a16 + _0x2dacd8(682) + _0x375a16 + _0x2dacd8(268);
  })[_0x2c96a4(513)]("") + _0x2c96a4(564);
}
function payDraw() {
  var _0x137bc7 = _0x19e857;
  [].forEach[_0x137bc7(748)](document[_0x137bc7(408)](_0x137bc7(555)), function (_0x4e97c5) {
    var _0x4bf7b8 = _0x137bc7;
    _0x4e97c5[_0x4bf7b8(363)] = PAYLOG[_0x4bf7b8(472)](function (_0x1f8e41) {
      var _0x13514c = _0x4bf7b8;
      return _0x13514c(475) + (_0x1f8e41.b ? _0x13514c(645) : "me") + "\">" + esc(_0x1f8e41.t) + _0x13514c(544);
    }).join("");
    _0x4e97c5[_0x4bf7b8(456)] = _0x4e97c5.scrollHeight;
  });
}
function paySend(_0x47ad44) {
  var _0x2b0419 = _0x19e857;
  if (!_0x47ad44) {
    var _0x4a6a56 = document[_0x2b0419(711)] && document[_0x2b0419(711)][_0x2b0419(313)] === _0x2b0419(474) ? document[_0x2b0419(711)] : document[_0x2b0419(327)](_0x2b0419(471));
    _0x47ad44 = _0x4a6a56 && _0x4a6a56[_0x2b0419(584)].trim();
    if (_0x4a6a56) {
      _0x4a6a56[_0x2b0419(584)] = "";
    }
  }
  if (!_0x47ad44) {
    return;
  }
  PAYLOG.push({
    t: _0x47ad44
  });
  PAYLOG[_0x2b0419(670)]({
    b: 1,
    t: payAns(_0x47ad44)
  });
  payDraw();
}
var PRQ = null;
var PWF = "";
function pwCopy(_0x23da2a) {
  var _0x50707b = _0x19e857;
  var _0x594215 = GCFG.pay;
  function _0x83c63b() {
    var _0x2a3c03 = _0x3d1b;
    _0x23da2a[_0x2a3c03(715)] = _0x2a3c03(517);
  }
  try {
    navigator[_0x50707b(505)][_0x50707b(411)](_0x594215)[_0x50707b(339)](_0x83c63b, function () {
      pwCp2(_0x594215);
      _0x83c63b();
    });
  } catch (_0x2d1d92) {
    pwCp2(_0x594215);
    _0x83c63b();
  }
}
function pwCp2(_0x58f303) {
  var _0x308bd3 = _0x19e857;
  var _0x251194 = document[_0x308bd3(631)](_0x308bd3(412));
  _0x251194.value = _0x58f303;
  document[_0x308bd3(425)][_0x308bd3(605)](_0x251194);
  _0x251194[_0x308bd3(299)]();
  try {
    document[_0x308bd3(689)](_0x308bd3(562));
  } catch (_0xd57c57) {}
  document.body[_0x308bd3(362)](_0x251194);
}
function pwPick(_0x2a9ec8) {
  var _0x1de3fb = _0x19e857;
  var _0x3a8471 = _0x2a9ec8.files && _0x2a9ec8.files[0];
  if (!_0x3a8471) {
    return;
  }
  if (!/^image\//[_0x1de3fb(514)](_0x3a8471[_0x1de3fb(263)])) {
    pwMsg(_0x2a9ec8, "اختار صورة.");
    return;
  }
  var _0x3dcbc3 = new FileReader();
  _0x3dcbc3[_0x1de3fb(616)] = function () {
    var _0x317c15 = _0x1de3fb;
    var _0x1d66f9 = new Image();
    _0x1d66f9[_0x317c15(616)] = function () {
      var _0x5bc425 = _0x317c15;
      var _0x3653d4 = 1200;
      var _0x7dcf52 = Math[_0x5bc425(620)](1, _0x3653d4 / Math.max(_0x1d66f9.width, _0x1d66f9.height));
      var _0x2b57d6 = document.createElement(_0x5bc425(531));
      _0x2b57d6.width = Math.round(_0x1d66f9[_0x5bc425(735)] * _0x7dcf52);
      _0x2b57d6[_0x5bc425(316)] = Math[_0x5bc425(265)](_0x1d66f9.height * _0x7dcf52);
      _0x2b57d6[_0x5bc425(770)]("2d")[_0x5bc425(603)](_0x1d66f9, 0, 0, _0x2b57d6[_0x5bc425(735)], _0x2b57d6.height);
      PWF = _0x2b57d6[_0x5bc425(353)]("image/jpeg", 0.72);
      [][_0x5bc425(326)].call(document[_0x5bc425(408)](_0x5bc425(428)), function (_0x48eda0) {
        var _0x467241 = _0x5bc425;
        _0x48eda0[_0x467241(550)] = PWF;
        _0x48eda0[_0x467241(313)] = _0x467241(402);
      });
      [].forEach[_0x5bc425(748)](document[_0x5bc425(408)](_0x5bc425(692)), function (_0x164dea) {
        var _0x2e8e17 = _0x5bc425;
        _0x164dea[_0x2e8e17(715)] = "غيّر الصورة";
      });
    };
    _0x1d66f9[_0x317c15(638)] = function () {
      var _0x936a3a = _0x317c15;
      pwMsg(_0x2a9ec8, _0x936a3a(541));
    };
    _0x1d66f9.src = _0x3dcbc3.result;
  };
  _0x3dcbc3[_0x1de3fb(775)](_0x3a8471);
}
function pwSend(_0x44ee85) {
  var _0x545c2e = _0x19e857;
  if (!PWF) {
    pwMsg(_0x44ee85, "اختار صورة التحويل الأول.");
    return;
  }
  pwMsg(_0x44ee85, _0x545c2e(375), 1);
  _0x44ee85[_0x545c2e(697)] = true;
  var _0x479f75 = atob(PWF[_0x545c2e(527)](",")[1]);
  var _0x51034f = new Uint8Array(_0x479f75.length);
  for (var _0x26ff28 = 0; _0x26ff28 < _0x479f75.length; _0x26ff28++) {
    _0x51034f[_0x26ff28] = _0x479f75[_0x545c2e(708)](_0x26ff28);
  }
  var _0x471473 = pwUid();
  var _0x172dfe = _0x471473 + "/" + Date[_0x545c2e(512)]() + _0x545c2e(731);
  var _0xbc6de1 = pwSess();
  pwTok()[_0x545c2e(339)](function (_0x57ca6b) {
    var _0x3304e3 = _0x545c2e;
    if (!_0x57ca6b) {
      _0x44ee85[_0x3304e3(697)] = false;
      pwMsg(_0x44ee85, "سجّل دخول الأول.");
      return;
    }
    return fetch(GCFG[_0x3304e3(691)] + _0x3304e3(680) + _0x172dfe, {
      method: "POST",
      headers: {
        apikey: GCFG[_0x3304e3(476)],
        Authorization: "Bearer " + _0x57ca6b,
        "Content-Type": "image/jpeg"
      },
      body: _0x51034f
    }).then(function (_0x36fe60) {
      var _0x232bd = _0x3304e3;
      if (!_0x36fe60.ok) {
        throw 1;
      }
      return fetch(GCFG[_0x232bd(691)] + _0x232bd(723), {
        method: _0x232bd(322),
        headers: Object.assign(pwHeaders(_0x57ca6b), {
          Prefer: _0x232bd(753)
        }),
        body: JSON.stringify({
          user_id: _0x471473,
          email: _0xbc6de1.em || null,
          days: PWD,
          ref: pwRef(),
          proof_path: _0x172dfe
        })
      });
    }).then(function (_0x4577ba) {
      if (!_0x4577ba.ok) {
        throw 2;
      }
      PWF = "";
      pwSync(1);
    });
  })[_0x545c2e(618)](function (_0x3dcad3) {
    var _0x556475 = _0x545c2e;
    _0x44ee85.disabled = false;
    pwMsg(_0x44ee85, _0x3dcad3 === 2 ? _0x556475(264) : _0x556475(545));
  });
}
function pwPlan(_0x141081) {
  PWD = _0x141081;
  applyPro();
}
function pwMsg(_0x5b8440, _0x4d1351, _0x39135b) {
  var _0x2c15d3 = _0x19e857;
  var _0x2f6105 = null;
  try {
    var _card0 = _0x5b8440.closest(_0x2c15d3(720));
    _0x2f6105 = _card0 && _card0.querySelector(_0x2c15d3(769));
    if (!_0x2f6105) {
      var _cards = [].slice.call(document.querySelectorAll('.pws'));
      for (var _i = _cards.length - 1; _i >= 0; _i--) {
        if (_cards[_i].getClientRects().length && _cards[_i].querySelector('.pwm')) { _0x2f6105 = _cards[_i].querySelector('.pwm'); break; }
      }
    }
  } catch (e) {}
  if (!_0x2f6105) return;
  _0x2f6105[_0x2c15d3(715)] = _0x4d1351;
  _0x2f6105[_0x2c15d3(704)][_0x2c15d3(687)] = _0x39135b ? _0x2c15d3(431) : _0x2c15d3(260);
}
function pwEye(_0x48a41f) {
  var _0xeb49ef = _0x19e857;
  var _0x4fbcf3 = _0x48a41f[_0xeb49ef(741)];
  _0x4fbcf3[_0xeb49ef(263)] = _0x4fbcf3[_0xeb49ef(263)] == _0xeb49ef(772) ? _0xeb49ef(530) : _0xeb49ef(772);
  _0x48a41f[_0xeb49ef(313)] = _0x4fbcf3.type == "password" ? _0xeb49ef(602) : "eye on";
}
function pumpAuthFields(button) {
  var card = button && button.closest('.pws');
  if (!card) return {identifier:'', email:'', password:''};
  var phone = card.querySelector('input.pwph');
  /* v321: لو خانة الموبايل فاضية منسيبش pwPh يفضّي الإيميل */
  if (phone && (phone.value || '').trim() && typeof window.pwPh === 'function') window.pwPh(phone);
  /* v317: ممكن يكون فيه أكتر من input.pwe في الكارت (واحد مخفي) — نختار اللي فيه قيمة وظاهر */
  var mails = [].slice.call(card.querySelectorAll('input.pwe'));
  /* v324: لو الكارت الداخلي مفيهوش إيميل مكتوب، ندوّر في الكروت الأب وفي الصفحة */
  if (!mails.some(function (i) { return (i.value || '').trim(); })) {
    var node = card.parentElement;
    while (node) {
      if (node.querySelector) {
        var up = [].slice.call(node.querySelectorAll('input.pwe')).filter(function (i) { return (i.value || '').trim(); });
        if (up.length) { mails = up; break; }
      }
      node = node.parentElement;
    }
  }
  if (!mails.length) {
    /* v317: الكارت الداخلي ممكن ميكونش فيه إيميل — ندوّر في الكارت الأب أو الصفحة */
    var outer = card.parentElement && card.parentElement.closest ? card.parentElement.closest('.pws') : null;
    if (outer) mails = [].slice.call(outer.querySelectorAll('input.pwe'));
    if (!mails.length) mails = [].slice.call(document.querySelectorAll('input.pwe'));
  }
  var email = mails.filter(function (i) { return (i.value || '').trim() && i.getClientRects().length; })[0]
    || mails.filter(function (i) { return (i.value || '').trim(); })[0]
    || mails[0];
  var pwks = [].slice.call(card.querySelectorAll('.eyew input.pwk, input.pwk'));
  var secret = pwks.filter(function (i) { return (i.value || '').trim() && i.getClientRects().length; })[0]
    || pwks.filter(function (i) { return (i.value || '').trim(); })[0]
    || pwks[0];
  /* v326: identifier = الموبايل لو مكتوب، وإلا الإيميل (الموبايل المخفي كان بيفضّي الإيميل فيفشل الجارد) */
  return {identifier:((phone && (phone.value || '').trim()) ? phone.value.trim() : ((email && email.value) || '').trim()), email:email?.value.trim() || '', password:secret?.value || ''};
}
function pwAuth(_0x3f059f, _0x45ed02) {
  var _0x40ffdf = _0x19e857;
  var fields = pumpAuthFields(_0x3f059f);
  var _0x11a11a = fields.email;
  var _0x5c7be9 = fields.password;
  if (!/^\S+@\S+\.\S+$/[_0x40ffdf(514)](_0x11a11a)) {
    pwMsg(_0x3f059f, _0x40ffdf(710));
    return;
  }
  if (_0x5c7be9[_0x40ffdf(480)] < 6) {
    pwMsg(_0x3f059f, _0x40ffdf(662));
    return;
  }
  pwMsg(_0x3f059f, _0x40ffdf(666), 1);
  var _0x13159b = _0x45ed02 ? GCFG.url + _0x40ffdf(646) : GCFG[_0x40ffdf(691)] + _0x40ffdf(698);
  fetch(_0x13159b, {
    method: "POST",
    headers: pwHeaders(),
    body: JSON[_0x40ffdf(623)]({
      email: _0x11a11a,
      password: _0x5c7be9
    })
  }).then(function (_0x1f83c0) {
    var _0x5ecc12 = _0x40ffdf;
    return _0x1f83c0[_0x5ecc12(486)]();
  })[_0x40ffdf(339)](function (_0x10e099) {
    var _0x2821dc = _0x40ffdf;
    if (_0x10e099.access_token) {
      pwSave({
        t: _0x10e099[_0x2821dc(590)],
        r: _0x10e099[_0x2821dc(558)],
        e: Date[_0x2821dc(512)]() + _0x10e099.expires_in * 1000,
        em: _0x11a11a
      });
      pwSync();
      applyPro();
      return;
    }
    var _0x38a5cc = (_0x10e099[_0x2821dc(587)] || _0x10e099[_0x2821dc(488)] || _0x10e099.message || "")[_0x2821dc(591)]();
    if (_0x45ed02 && !_0x10e099[_0x2821dc(590)] && _0x10e099.id && !_0x10e099[_0x2821dc(703)] && !_0x10e099[_0x2821dc(463)]) {
      pwMsg(_0x3f059f, T3(_0x2821dc(785), "📧 We sent you a confirmation email. Open it and tap the link, then come back and tap Log in. Your 3-day Pro trial starts after you confirm. (Check Spam if you cannot find it)"), 1);
      return;
    }
    if (_0x38a5cc[_0x2821dc(378)](_0x2821dc(522)) >= 0) {
      pwMsg(_0x3f059f, T3(_0x2821dc(607), _0x2821dc(539)));
      return;
    }
    if (_0x38a5cc[_0x2821dc(378)]("rate limit") >= 0 || _0x38a5cc[_0x2821dc(378)](_0x2821dc(351)) >= 0 || _0x10e099[_0x2821dc(463)] == 429) {
      pwMsg(_0x3f059f, T3("طلبات كتير. استنى شوية وجرّب تاني.", _0x2821dc(778)));
      return;
    }
    pwMsg(_0x3f059f, _0x38a5cc[_0x2821dc(378)](_0x2821dc(578)) >= 0 ? "الإيميل ده مسجل. اضغط دخول." : _0x38a5cc[_0x2821dc(378)]("invalid login") >= 0 ? "الإيميل أو كلمة السر غلط." : _0x45ed02 && !_0x10e099[_0x2821dc(590)] ? _0x2821dc(549) : "حصل خطأ. جرّب تاني.");
  })[_0x40ffdf(618)](function () {
    var _0x210c0d = _0x40ffdf;
    (window.pwNetErr?window.pwNetErr(_0x3f059f):pwMsg(_0x3f059f, _0x210c0d(707)));
  });
}
(function () {
  var _0x1ad63d = _0x19e857;
  try {
    var _0x3ce567 = location[_0x1ad63d(740)] || "";
    if (_0x3ce567.indexOf(_0x1ad63d(633)) < 0) {
      return;
    }
    var _0x114ca0 = {};
    _0x3ce567[_0x1ad63d(354)](1)[_0x1ad63d(527)]("&").forEach(function (_0x91ef56) {
      var _0x512d4f = _0x1ad63d;
      var _0x16fa36 = _0x91ef56[_0x512d4f(527)]("=");
      _0x114ca0[_0x16fa36[0]] = decodeURIComponent(_0x16fa36[1] || "");
    });
    if (!_0x114ca0.access_token) {
      return;
    }
    var _0xf7325b = "";
    try {
      _0xf7325b = JSON.parse(atob(_0x114ca0[_0x1ad63d(590)].split(".")[1][_0x1ad63d(328)](/-/g, "+")[_0x1ad63d(328)](/_/g, "/")))[_0x1ad63d(728)] || "";
    } catch (_0x2932c4) {}
    history[_0x1ad63d(725)](null, "", location[_0x1ad63d(319)] + location.search);
    setTimeout(function () {
      var _0x1a0338 = _0x1ad63d;
      pwSave({
        t: _0x114ca0[_0x1a0338(590)],
        r: _0x114ca0[_0x1a0338(558)],
        e: Date[_0x1a0338(512)]() + (+_0x114ca0[_0x1a0338(690)] || 3600) * 1000,
        em: _0xf7325b
      });
      pwSync();
      applyPro();
    }, 700);
  } catch (_0x190337) {}
})();
function pwOut() {
  var _0x473b61 = _0x19e857;
  pwSave(null);
  PWS = null;
  PRO = false;
  try {
    localStorage[_0x473b61(295)](_0x473b61(414), "0");
  } catch (_0x3d7030) {}
  applyPro();
}
function pwRedeem(_0x46d92f) {
  var _0x2244c8 = _0x19e857;
  var _0x36f21f = _0x46d92f[_0x2244c8(397)](_0x2244c8(720)).querySelector(_0x2244c8(615))[_0x2244c8(584)];
  if (_0x36f21f[_0x2244c8(328)](/[^A-Za-z0-9]/g, "")[_0x2244c8(480)] < 8) {
    pwMsg(_0x46d92f, "اكتب الكود كامل.");
    return;
  }
  pwMsg(_0x46d92f, "بتأكد…", 1);
  pwTok().then(function (_0x50a675) {
    var _0x57a666 = _0x2244c8;
    if (!_0x50a675) {
      pwMsg(_0x46d92f, _0x57a666(287));
      applyPro();
      return;
    }
    return fetch(GCFG[_0x57a666(691)] + _0x57a666(762), {
      method: _0x57a666(322),
      headers: pwHeaders(_0x50a675),
      body: JSON[_0x57a666(623)]({
        p_code: _0x36f21f
      })
    })[_0x57a666(339)](function (_0xfb37cb) {
      var _0x3b0e1d = _0x57a666;
      return _0xfb37cb[_0x3b0e1d(486)]();
    })[_0x57a666(339)](function (_0x325421) {
      var _0x37f27e = _0x57a666;
      if (_0x325421 && _0x325421.ok) {
        PWS = _0x325421[_0x37f27e(279)];
        PRO = true;
        try {
          localStorage.setItem(_0x37f27e(414), "1");
        } catch (_0x13b1df) {}
        applyPro();
        rpDraw();
        return;
      }
      var _0x5223f8 = {
        invalid: _0x37f27e(391),
        used: _0x37f27e(398),
        too_many: _0x37f27e(643),
        login: _0x37f27e(287)
      };
      pwMsg(_0x46d92f, _0x5223f8[_0x325421 && _0x325421[_0x37f27e(703)]] || "حصل خطأ. جرّب تاني.");
    });
  })[_0x2244c8(618)](function () {
    pwMsg(_0x46d92f, "مفيش نت.");
  });
}
function pwPaint() {
  applyPro();
}
function ld3() {
  var _0x4ac2f3 = _0x19e857;
  try {
    PRO = localStorage.getItem("gymawi_pro") === "1" && (!GCFG.url || !!pwSess());
    LANG = localStorage.getItem(_0x4ac2f3(473)) === "en" ? "en" : "ar";
  } catch (_0x234a72) {}
}
var PCL = 0;
function proRun(_0x2694bf) {
  var _0x2e1a6a = _0x19e857;
  if (window[_0x2e1a6a(387)]) {
    return;
  }
  var _0x325032 = document[_0x2e1a6a(631)](_0x2e1a6a(582));
  _0x325032[_0x2e1a6a(715)] = _0x2694bf;
  document[_0x2e1a6a(617)].appendChild(_0x325032);
  window.PRO_OK = 1;
  if (LANG === "en") {
    TRS = null;
    deepTr(REC);
    if (typeof RPX === "function") {
      RP = RPX();
    }
  }
  rcDraw();
  cDraw();
}
function _0x3d1b(_0x39c55b, _0x9d2de0) {
  _0x39c55b = _0x39c55b - 260;
  var _0x56070a = _0x5607();
  var _0x3d1b7d = _0x56070a[_0x39c55b];
  if (_0x3d1b.Hyowmn === undefined) {
    function _0x3333c2(_0x4017ab) {
      var _0x5b3df8 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      var _0x448313 = "";
      var _0x259201 = "";
      for (var _0x23b8a9 = 0, _0x195ccd, _0x4709a8, _0x456011 = 0; _0x4709a8 = _0x4017ab.charAt(_0x456011++); ~_0x4709a8 && (_0x195ccd = _0x23b8a9 % 4 ? _0x195ccd * 64 + _0x4709a8 : _0x4709a8, _0x23b8a9++ % 4) ? _0x448313 += String.fromCharCode(_0x195ccd >> (_0x23b8a9 * -2 & 6) & 255) : 0) {
        _0x4709a8 = _0x5b3df8.indexOf(_0x4709a8);
      }
      for (var _0x2a0b0c = 0, _0x10801b = _0x448313.length; _0x2a0b0c < _0x10801b; _0x2a0b0c++) {
        _0x259201 += "%" + ("00" + _0x448313.charCodeAt(_0x2a0b0c).toString(16)).slice(-2);
      }
      return decodeURIComponent(_0x259201);
    }
    _0x3d1b.fgGRsn = _0x3333c2;
    _0x3d1b.GJkbGh = {};
    _0x3d1b.Hyowmn = true;
  }
  var _0x2b08fe = _0x56070a[0];
  if (_0x3d1b.wFrmzd !== _0x2b08fe) {
    _0x3d1b.GJkbGh = {};
    _0x3d1b.wFrmzd = _0x2b08fe;
  }
  var _0x5edf10 = _0x3d1b.GJkbGh[_0x39c55b];
  if (_0x5edf10 === undefined) {
    _0x3d1b7d = _0x3d1b.fgGRsn(_0x3d1b7d);
    _0x3d1b.GJkbGh[_0x39c55b] = _0x3d1b7d;
  } else {
    _0x3d1b7d = _0x5edf10;
  }
  return _0x3d1b7d;
}
function proLoad() {
  var _0x1a5bfd = _0x19e857;
  if (PCL || window[_0x1a5bfd(387)] || !GCFG.url || !PRO) {
    return;
  }
  PCL = 1;
  var _0x5b7399 = null;
  try {
    _0x5b7399 = localStorage[_0x1a5bfd(540)]("gymawi_pc");
  } catch (_0xb829a) {}
  pwTok()[_0x1a5bfd(339)](function (_0x2b695b) {
    var _0x5d52ed = _0x1a5bfd;
    if (!_0x2b695b) {
      PCL = 0;
      if (_0x5b7399) {
        proRun(_0x5b7399);
      }
      return;
    }
    return fetch(GCFG[_0x5d52ed(691)] + _0x5d52ed(706), {
      headers: pwHeaders(_0x2b695b)
    })[_0x5d52ed(339)](function (_0x53f97f) {
      var _0x160dbe = _0x5d52ed;
      return _0x53f97f[_0x160dbe(486)]();
    })[_0x5d52ed(339)](function (_0x4d7e80) {
      var _0x131f28 = _0x5d52ed;
      if (!Array[_0x131f28(751)](_0x4d7e80) || !_0x4d7e80[0] || !_0x4d7e80[0][_0x131f28(425)]) {
        PCL = 0;
        if (_0x5b7399) {
          proRun(_0x5b7399);
        }
        return;
      }
      try {
        localStorage[_0x131f28(295)](_0x131f28(595), _0x4d7e80[0].body);
      } catch (_0x1e553e) {}
      proRun(_0x4d7e80[0].body);
    });
  })[_0x1a5bfd(618)](function () {
    PCL = 0;
    if (_0x5b7399) {
      proRun(_0x5b7399);
    }
  });
}
function applyPro() {
  var _0x3d6e09 = _0x19e857;
  if (!PRO) {
    try {
      localStorage.removeItem(_0x3d6e09(595));
    } catch (_0x3457af) {}
  } else {
    proLoad();
  }
  document[_0x3d6e09(425)][_0x3d6e09(774)].toggle(_0x3d6e09(709), PRO);
  document[_0x3d6e09(425)][_0x3d6e09(774)].toggle(_0x3d6e09(511), !PRO);
  if (!PRO) {
    CKL = 0;
    CKH = [];
  }
  ckLoad();
  if (PRO && !CKRS) {
    CKRS = 1;
    rdLoad();
  }
  schDraw();
  ckDraw();
  var _0x2c509b = pwEn(pwHTML());
  trialBar();
  [][_0x3d6e09(326)][_0x3d6e09(748)](document[_0x3d6e09(408)](".paywall"), function (_0x21ac1e) {
    var _0x2389d6 = _0x3d6e09;
    _0x21ac1e[_0x2389d6(363)] = _0x2c509b;
  });
  payDraw();
  var _0x88935c = $(_0x3d6e09(445));
  if (_0x88935c) {
    _0x88935c[_0x3d6e09(363)] = GCFG.url ? PRO ? _0x3d6e09(657) + (pwTrialLeft() ? _0x3d6e09(451) + T3(_0x3d6e09(290) + pwTrialLeft() + _0x3d6e09(269), _0x3d6e09(400) + pwTrialLeft() + _0x3d6e09(427)) : PWS ? _0x3d6e09(421) + pwDays() + _0x3d6e09(269) : "") + _0x3d6e09(729) : "<p>باقتك الحالية: <b>مجانية</b></p><button class=\"btn\" onclick=\"tab(6)\">" + T3(_0x3d6e09(498), _0x3d6e09(712)) + "</button>" : PRO ? _0x3d6e09(444) : "<p>باقتك الحالية: <b>مجانية</b></p><button class=\"btn\" onclick=\"demoPro(1)\">جرّب برو (تجريبي)</button>";
  }
}
var CKH = [];
var CKL = 0;
var CKPEND = null;
var CKP = {
  chest: [_0x19e857(317), _0x19e857(581)],
  back: [_0x19e857(551), _0x19e857(683)],
  legs: [_0x19e857(625), _0x19e857(608)],
  shoulders: [_0x19e857(466), _0x19e857(719)],
  arms: ["دراع", "Arms"],
  cardio: [_0x19e857(760), _0x19e857(261)],
  full: [_0x19e857(664), "Full body"]
};
var CKD = [["الأحد", _0x19e857(267)], [_0x19e857(310), _0x19e857(600)], [_0x19e857(523), _0x19e857(755)], [_0x19e857(373), "Wed"], [_0x19e857(653), "Thu"], ["الجمعة", _0x19e857(422)], ["السبت", "Sat"]];
function ckT(_0x29df79, _0x39bb30) {
  if (LANG === "en") {
    return _0x39bb30;
  } else {
    return _0x29df79;
  }
}
function ckDay(_0x32e25f) {
  var _0xebd5b8 = _0x19e857;
  _0x32e25f = _0x32e25f || new Date();
  return _0x32e25f[_0xebd5b8(563)]() + "-" + ("0" + (_0x32e25f.getMonth() + 1))[_0xebd5b8(354)](-2) + "-" + ("0" + _0x32e25f[_0xebd5b8(403)]())[_0xebd5b8(354)](-2);
}
function ckWd(_0xd2214b) {
  var _0x43ce89 = _0x19e857;
  return new Date(_0xd2214b + _0x43ce89(784))[_0x43ce89(767)]();
}
function ckLoad() {
  var _0x314886 = _0x19e857;
  if (CKL || !PRO || !GCFG.url || !pwSess()) {
    return;
  }
  CKL = 1;
  pwTok().then(function (_0x3938a2) {
    var _0x3747e2 = _0x3d1b;
    if (!_0x3938a2) {
      CKL = 0;
      return;
    }
    return fetch(GCFG[_0x3747e2(691)] + "/rest/v1/checkins?select=day,kind,part&order=day.desc&limit=120", {
      headers: pwHeaders(_0x3938a2)
    }).then(function (_0x541577) {
      var _0x356243 = _0x3747e2;
      return _0x541577[_0x356243(486)]();
    })[_0x3747e2(339)](function (_0x1788bf) {
      var _0x56ecc2 = _0x3747e2;
      if (Array[_0x56ecc2(751)](_0x1788bf)) {
        CKH = _0x1788bf;
        ckDraw();
      }
    });
  })[_0x314886(618)](function () {
    CKL = 0;
  });
}
function ckSave(_0x3c341e, _0x48d9d5) {
  var _0x488695 = ckDay();
  pwTok().then(function (_0x593421) {
    var _0x2c0159 = _0x3d1b;
    if (!_0x593421) {
      throw 1;
    }
    return fetch(GCFG[_0x2c0159(691)] + _0x2c0159(648), {
      method: "POST",
      headers: Object[_0x2c0159(464)](pwHeaders(_0x593421), {
        Prefer: _0x2c0159(589)
      }),
      body: JSON[_0x2c0159(623)]({
        day: _0x488695,
        kind: _0x3c341e,
        part: _0x48d9d5 || null
      })
    })[_0x2c0159(339)](function (_0x2f026e) {
      var _0x1f04a9 = _0x2c0159;
      if (!_0x2f026e.ok) {
        throw 2;
      }
      CKH = CKH[_0x1f04a9(502)](function (_0x58f8f4) {
        var _0x544c03 = _0x1f04a9;
        return _0x58f8f4[_0x544c03(336)] !== _0x488695;
      });
      CKH[_0x1f04a9(650)]({
        day: _0x488695,
        kind: _0x3c341e,
        part: _0x48d9d5 || null
      });
      CKPEND = null;
      ckDraw();
    });
  }).catch(function () {
    var _0xb32c9d = _0x3d1b;
    var _0xc02732 = $(_0xb32c9d(352));
    if (_0xc02732) {
      _0xc02732[_0xb32c9d(715)] = ckT("مقدرتش أسجّل دلوقتي، جرّب تاني بعد شوية.", "Could not save right now, try again in a bit.");
    }
  });
}
function ckPick(_0x214b5c) {
  var _0x42029f = _0x19e857;
  if (_0x214b5c === _0x42029f(736)) {
    CKPEND = _0x42029f(736);
    ckDraw();
  } else {
    ckSave(_0x214b5c, null);
  }
}
function ckInsight() {
  var _0x549e18 = _0x19e857;
  var _0x1ec3cb = [];
  var _0x3d4743 = CKH[_0x549e18(480)];
  var _0x3c7446 = ckDay();
  if (_0x3d4743 < 3) {
    return ckT(_0x549e18(388), _0x549e18(524));
  }
  var _0x51b097 = [0, 0, 0, 0, 0, 0, 0];
  var _0x152a95 = [0, 0, 0, 0, 0, 0, 0];
  CKH.slice(0, 56)[_0x549e18(326)](function (_0x2dbc7b) {
    var _0x8ca12c = _0x549e18;
    var _0x3f888c = ckWd(_0x2dbc7b[_0x8ca12c(336)]);
    _0x152a95[_0x3f888c]++;
    if (_0x2dbc7b[_0x8ca12c(739)] !== _0x8ca12c(684)) {
      _0x51b097[_0x3f888c]++;
    }
  });
  var _0x5c7a23 = [];
  for (var _0x4f843f = 0; _0x4f843f < 7; _0x4f843f++) {
    if (_0x152a95[_0x4f843f] >= 2 && _0x51b097[_0x4f843f] / _0x152a95[_0x4f843f] >= 0.6) {
      _0x5c7a23[_0x549e18(670)](_0x4f843f);
    }
  }
  if (_0x5c7a23.length) {
    _0x1ec3cb.push(ckT(_0x549e18(341), "Your usual days: ") + _0x5c7a23.map(function (_0x33bfed) {
      return CKD[_0x33bfed][LANG === "en" ? 1 : 0];
    }).join(ckT("، ", ", ")));
  }
  var _0x3a7297 = 0;
  for (var _0x1bca56 = 0; _0x1bca56 < CKH[_0x549e18(480)]; _0x1bca56++) {
    if (CKH[_0x1bca56][_0x549e18(739)] !== _0x549e18(684)) {
      _0x3a7297++;
    } else {
      break;
    }
  }
  var _0x2f963e = 0;
  for (var _0x5c46f8 = 0; _0x5c46f8 < CKH[_0x549e18(480)]; _0x5c46f8++) {
    if (CKH[_0x5c46f8].kind === _0x549e18(684)) {
      _0x2f963e++;
    } else {
      break;
    }
  }
  if (_0x3a7297 >= 4) {
    _0x1ec3cb[_0x549e18(670)](ckT("رحت التمرين " + _0x3a7297 + _0x549e18(366), _0x3a7297 + _0x549e18(655)));
  } else if (_0x2f963e >= 3) {
    _0x1ec3cb.push(ckT("بقالك " + _0x2f963e + _0x549e18(300), _0x549e18(331) + _0x2f963e + _0x549e18(500)));
  }
  var _0x48e8cc = new Date();
  _0x48e8cc.setDate(_0x48e8cc[_0x549e18(403)]() + 1);
  var _0x3f2853 = _0x48e8cc.getDay();
  if (_0x5c7a23[_0x549e18(378)](_0x3f2853) > -1) {
    _0x1ec3cb[_0x549e18(670)](ckT(_0x549e18(410) + CKD[_0x3f2853][0] + ") غالبًا يوم تمرينك.", _0x549e18(694) + CKD[_0x3f2853][1] + ") is usually a training day for you."));
  }
  var _0x4c97cb = CKH[_0x549e18(502)](function (_0x1eddaa) {
    var _0xe3aa23 = _0x549e18;
    return _0x1eddaa[_0xe3aa23(626)] && _0x1eddaa[_0xe3aa23(336)] !== _0x3c7446;
  })[0];
  if (_0x4c97cb && CKP[_0x4c97cb[_0x549e18(626)]]) {
    _0x1ec3cb[_0x549e18(670)](ckT(_0x549e18(569) + CKP[_0x4c97cb[_0x549e18(626)]][0] + ". جرّب عضلة تانية المرة الجاية.", _0x549e18(609) + CKP[_0x4c97cb[_0x549e18(626)]][1] + _0x549e18(457)));
  }
  return _0x1ec3cb[_0x549e18(513)]("<br>");
}
function ckDraw() {
  var _0x34bd52 = _0x19e857;
  var _0x1377a1 = $(_0x34bd52(382));
  if (!_0x1377a1) {
    return;
  }
  if (!PRO || !GCFG[_0x34bd52(691)] || !pwSess()) {
    _0x1377a1[_0x34bd52(704)][_0x34bd52(597)] = _0x34bd52(552);
    return;
  }
  var _0x39829c = ckDay();
  var _0xced0e9 = CKH[_0x34bd52(502)](function (_0x34ed3d) {
    var _0x404e01 = _0x34bd52;
    return _0x34ed3d[_0x404e01(336)] === _0x39829c;
  })[0];
  var _0x10c266 = "";
  _0x1377a1[_0x34bd52(704)][_0x34bd52(597)] = "";
  var _0x59ad76 = restSet().d[_0x34bd52(378)](new Date().getDay()) > -1;
  if (!_0xced0e9 && _0x59ad76 && CKPEND !== "ask" && CKPEND !== "gym") {
    _0x10c266 = _0x34bd52(722) + ckT(_0x34bd52(644), "Today is your rest day 😴") + "</h3><div class=\"ckn\">" + ckT("استرجع ونام كويس وكل بروتين. لو اتمرنت النهارده فعلًا، قولّي.", _0x34bd52(401)) + _0x34bd52(367) + ckT(_0x34bd52(732), _0x34bd52(771)) + _0x34bd52(277) + ckT(_0x34bd52(483), _0x34bd52(365)) + _0x34bd52(298);
    _0x1377a1[_0x34bd52(363)] = _0x10c266 + _0x34bd52(521) + rdBox();
    schDraw();
    return;
  }
  if (!_0xced0e9) {
    if (CKPEND === _0x34bd52(736)) {
      _0x10c266 = _0x34bd52(722) + ckT("اتمرنت إيه النهارده؟", _0x34bd52(659)) + "</h3><div class=\"ckb ckp\">" + Object.keys(CKP).map(function (_0x48b1d0) {
        var _0x15a60c = _0x34bd52;
        return _0x15a60c(651) + _0x48b1d0 + _0x15a60c(682) + CKP[_0x48b1d0][LANG === "en" ? 1 : 0] + "</button>";
      })[_0x34bd52(513)]("") + "<button onclick=\"ckSave('gym',null)\">" + ckT("تخطّي", _0x34bd52(649)) + _0x34bd52(298);
    } else {
      _0x10c266 = "<h3>" + ckT(_0x34bd52(280), _0x34bd52(283)) + _0x34bd52(766) + ckT(_0x34bd52(556), _0x34bd52(743)) + _0x34bd52(742) + ckT("رحت الجيم", _0x34bd52(528)) + _0x34bd52(718) + ckT("اتمرنت في البيت", _0x34bd52(271)) + "</button><button onclick=\"ckPick('rest')\">" + ckT(_0x34bd52(611), "Day off") + _0x34bd52(298);
    }
  } else {
    var _0x13bab9 = _0xced0e9[_0x34bd52(739)] === _0x34bd52(684) ? ckT(_0x34bd52(481), "Day off 😴") : _0xced0e9.kind === _0x34bd52(436) ? ckT("اتمرنت في البيت 🏠", "Trained at home 🏠") : ckT("رحت الجيم 💪", _0x34bd52(307));
    if (_0xced0e9[_0x34bd52(626)] && CKP[_0xced0e9[_0x34bd52(626)]]) {
      _0x13bab9 += _0x34bd52(451) + CKP[_0xced0e9[_0x34bd52(626)]][LANG === "en" ? 1 : 0];
    }
    _0x10c266 = _0x34bd52(722) + ckT("تمام، اتسجّل: ", _0x34bd52(658)) + _0x13bab9 + "</h3><div class=\"ckn\">" + ckInsight() + "</div>";
  }
  _0x10c266 += _0x34bd52(521) + rdBox();
  _0x1377a1[_0x34bd52(363)] = _0x10c266;
  schDraw();
}
var CKR = [];
var CKRS = 0;
var ORD = [6, 0, 1, 2, 3, 4, 5];
function rdLoadLocal() {
  var _0x3440fa = _0x19e857;
  try {
    var _0x2cf51f = JSON[_0x3440fa(289)](localStorage[_0x3440fa(540)]("gymawi_rest") || "[]");
    if (Array[_0x3440fa(751)](_0x2cf51f)) {
      CKR = _0x2cf51f[_0x3440fa(502)](function (_0x3c3aae) {
        return _0x3c3aae >= 0 && _0x3c3aae <= 6;
      });
    }
  } catch (_0x241e9a) {}
}
function rdLoad() {
  var _0x3ef9d6 = _0x19e857;
  rdLoadLocal();
  if (!PRO || !GCFG.url || !pwSess()) {
    return;
  }
  pwTok().then(function (_0x28b0da) {
    var _0xd4e7cd = _0x3d1b;
    if (!_0x28b0da) {
      return;
    }
    return fetch(GCFG[_0xd4e7cd(691)] + _0xd4e7cd(693), {
      headers: pwHeaders(_0x28b0da)
    })[_0xd4e7cd(339)](function (_0x24b5bf) {
      var _0x13eb7a = _0xd4e7cd;
      return _0x24b5bf[_0x13eb7a(486)]();
    }).then(function (_0x440df4) {
      var _0x98ced8 = _0xd4e7cd;
      if (Array.isArray(_0x440df4) && _0x440df4[0] && Array[_0x98ced8(751)](_0x440df4[0][_0x98ced8(364)])) {
        CKR = _0x440df4[0][_0x98ced8(364)].filter(function (_0x17be75) {
          return _0x17be75 >= 0 && _0x17be75 <= 6;
        });
        try {
          localStorage.setItem("gymawi_rest", JSON[_0x98ced8(623)](CKR));
        } catch (_0x363646) {}
        CKRS = 1;
        schDraw();
        ckDraw();
      }
    });
  })[_0x3ef9d6(618)](function () {});
}
function rdToggle(_0x1a6a02) {
  var _0x5cd498 = _0x19e857;
  var _0x5da489 = CKR.indexOf(_0x1a6a02);
  if (_0x5da489 > -1) {
    CKR.splice(_0x5da489, 1);
  } else {
    CKR.push(_0x1a6a02);
  }
  CKR.sort();
  try {
    localStorage[_0x5cd498(295)](_0x5cd498(448), JSON[_0x5cd498(623)](CKR));
  } catch (_0x129502) {}
  pwTok().then(function (_0xab2df) {
    var _0x192f03 = _0x5cd498;
    if (!_0xab2df) {
      return;
    }
    return fetch(GCFG[_0x192f03(691)] + _0x192f03(570), {
      method: _0x192f03(322),
      headers: Object[_0x192f03(464)](pwHeaders(_0xab2df), {
        Prefer: _0x192f03(589)
      }),
      body: JSON[_0x192f03(623)]({
        rest_days: CKR,
        updated_at: new Date()[_0x192f03(621)]()
      })
    });
  })[_0x5cd498(618)](function () {});
  schDraw();
  ckDraw();
}
function ckLearnedRest() {
  var _0x3e3a61 = _0x19e857;
  var _0x4a57b4 = [0, 0, 0, 0, 0, 0, 0];
  var _0x1a9282 = [0, 0, 0, 0, 0, 0, 0];
  var _0x3dec89 = [];
  CKH[_0x3e3a61(354)](0, 56)[_0x3e3a61(326)](function (_0x25f883) {
    var _0x4b56dc = _0x3e3a61;
    var _0x547eff = ckWd(_0x25f883.day);
    _0x4a57b4[_0x547eff]++;
    if (_0x25f883[_0x4b56dc(739)] === _0x4b56dc(684)) {
      _0x1a9282[_0x547eff]++;
    }
  });
  for (var _0x1b3b52 = 0; _0x1b3b52 < 7; _0x1b3b52++) {
    if (_0x4a57b4[_0x1b3b52] >= 3 && _0x1a9282[_0x1b3b52] / _0x4a57b4[_0x1b3b52] >= 0.6) {
      _0x3dec89.push(_0x1b3b52);
    }
  }
  return _0x3dec89;
}
function restSet() {
  var _0x2b82e4 = _0x19e857;
  if (CKR[_0x2b82e4(480)]) {
    return {
      d: CKR,
      src: _0x2b82e4(383)
    };
  } else if (ckLearnedRest()[_0x2b82e4(480)]) {
    return {
      d: ckLearnedRest(),
      src: _0x2b82e4(291)
    };
  } else {
    return {
      d: [],
      src: _0x2b82e4(552)
    };
  }
}
function schedule() {
  var _0x5eff10 = _0x19e857;
  var _0x190776 = restSet();
  var _0x148b8d;
  if (_0x190776[_0x5eff10(550)] === _0x5eff10(552)) {
    _0x148b8d = +($("pdays") && $("pdays").value) || 4;
    var _0x3b1d7e = ORD[_0x5eff10(354)]();
    var _0x5f06ec = [];
    var _0x483499 = _0x148b8d === 2 ? [0, 3] : _0x148b8d === 3 ? [0, 2, 4] : _0x148b8d === 4 ? [0, 1, 3, 4] : _0x148b8d === 5 ? [0, 1, 2, 4, 5] : [0, 1, 2, 3, 4, 5];
    _0x483499 = _0x483499[_0x5eff10(502)](function (_0x342027) {
      return _0x342027 < 7;
    });
    _0x190776 = {
      d: ORD[_0x5eff10(502)](function (_0x4b45ff, _0x73fdb8) {
        return _0x483499.indexOf(_0x73fdb8) < 0;
      }),
      src: "none"
    };
  }
  var _0xdaa55c = ORD.filter(function (_0x4fbf08) {
    return _0x190776.d.indexOf(_0x4fbf08) < 0;
  });
  _0x148b8d = Math[_0x5eff10(632)](2, Math[_0x5eff10(620)](6, _0xdaa55c[_0x5eff10(480)]));
  var _0x3ce315 = PRG[_0x148b8d];
  var _0x1c5437 = 0;
  var _0x19abe0 = ORD[_0x5eff10(472)](function (_0x495606) {
    var _0x3cb056 = _0x5eff10;
    if (_0x190776.d[_0x3cb056(378)](_0x495606) > -1) {
      return {
        w: _0x495606,
        rest: 1
      };
    }
    var _0x42fd25 = _0xdaa55c[_0x3cb056(378)](_0x495606) < _0x148b8d ? _0x3ce315[_0x1c5437++] : null;
    if (_0x42fd25) {
      return {
        w: _0x495606,
        rest: 0,
        name: _0x42fd25[0]
      };
    } else {
      return {
        w: _0x495606,
        rest: 1
      };
    }
  });
  return {
    rows: _0x19abe0,
    n: _0x148b8d,
    src: _0x190776[_0x5eff10(550)]
  };
}
function schDraw() {
  var _0x37db46 = _0x19e857;
  var _0xce8339 = $(_0x37db46(614));
  var _0x2f1426 = $(_0x37db46(627));
  if (!_0x2f1426 || !PRO) {
    return;
  }
  _0x2f1426[_0x37db46(363)] = ORD.map(function (_0x5886b0) {
    var _0xd9ec6b = _0x37db46;
    return "<button class=\"" + (CKR.indexOf(_0x5886b0) > -1 ? "on" : "") + "\" onclick=\"rdToggle(" + _0x5886b0 + _0xd9ec6b(452) + CKD[_0x5886b0][LANG === "en" ? 1 : 0] + _0xd9ec6b(268);
  }).join("");
  if (!_0xce8339) {
    return;
  }
  var _0x3cb970 = schedule();
  _0xce8339[_0x37db46(363)] = _0x37db46(559) + (_0x3cb970[_0x37db46(550)] === _0x37db46(383) ? ckT("الأيام المظلّلة = راحة.", _0x37db46(733)) : _0x3cb970[_0x37db46(550)] === _0x37db46(291) ? ckT(_0x37db46(479), "Learned from your check-ins. Tap a day to set it as rest.") : ckT(_0x37db46(288), "No rest days set yet, this is a starting schedule. Tap the days you rest.")) + _0x37db46(544) + _0x3cb970.rows[_0x37db46(472)](function (_0x35a5a8) {
    var _0x23c4bc = _0x37db46;
    return "<div class=\"srow" + (_0x35a5a8.rest ? " r" : "") + _0x23c4bc(302) + CKD[_0x35a5a8.w][LANG === "en" ? 1 : 0] + _0x23c4bc(568) + (_0x35a5a8[_0x23c4bc(684)] ? ckT(_0x23c4bc(281), _0x23c4bc(593)) : ckT(_0x23c4bc(324), "Train: ") + _0x35a5a8[_0x23c4bc(641)]) + _0x23c4bc(702);
  }).join("") + _0x37db46(559) + ckT(_0x37db46(594), "Meals: the weekly plan below follows your calories and protein. Keep protein steady daily and eat more carbs around training.") + _0x37db46(544);
  if (_0x3cb970[_0x37db46(550)] !== _0x37db46(552) || CKR[_0x37db46(480)]) {
    var _0x3f4d93 = $("pdays");
    if (_0x3f4d93 && _0x3f4d93[_0x37db46(584)] != String(_0x3cb970.n)) {
      _0x3f4d93.value = String(_0x3cb970.n);
      if (typeof wkDraw === _0x37db46(624)) {
        try {
          wkDraw();
        } catch (_0x372dd9) {}
      }
    }
  }
}
function rdOpen() {
  var _0x3b55e7 = _0x19e857;
  var _0x2a870a = $(_0x3b55e7(627));
  if (_0x2a870a && _0x2a870a[_0x3b55e7(286)]) {
    _0x2a870a[_0x3b55e7(286)].open = true;
  }
}
function rdBox() {
  var _0x237bda = _0x19e857;
  return "<details class=\"sub-d\" style=\"margin-top:10px\"><summary>" + ckT(_0x237bda(483), _0x237bda(601)) + _0x237bda(372) + ckT(_0x237bda(654), "Pick your rest days and I will not ask on those days. If you do not, I learn them from your answers.") + "</div><div id=\"rdset\"></div></details>";
}
function schLabel(_0x60c1a8) {
  var _0x4135cc = _0x19e857;
  var _0x38e8ef = schedule();
  var _0x4ba498 = _0x38e8ef.rows[_0x60c1a8];
  if (!_0x4ba498) {
    return null;
  }
  return CKD[_0x4ba498.w][LANG === "en" ? 1 : 0] + " · " + (_0x4ba498[_0x4135cc(684)] ? ckT(_0x4135cc(612), _0x4135cc(392)) : _0x4ba498[_0x4135cc(641)]);
}
function demoPro(_0x3591e4) {
  var _0x3c6e56 = _0x19e857;
  if (GCFG[_0x3c6e56(691)] && _0x3591e4) {
    return;
  }
  PRO = !!_0x3591e4;
  try {
    localStorage[_0x3c6e56(295)](_0x3c6e56(414), _0x3591e4 ? "1" : "0");
  } catch (_0x16bc87) {}
  applyPro();
  rpDraw();
}
function subscribe() {
  var _0x46aaeb = _0x19e857;
  if (SUB_URL) {
    window[_0x46aaeb(385)](SUB_URL, _0x46aaeb(516), _0x46aaeb(301));
    return;
  }
  [].forEach[_0x46aaeb(748)](document[_0x46aaeb(408)](_0x46aaeb(769)), function (_0x14cc6e) {
    var _0x25cac1 = _0x46aaeb;
    _0x14cc6e[_0x25cac1(715)] = _0x25cac1(347);
  });
}
function _0x5607() {
  var _0x3792f1 = ["C2v0sxrLBq", "2kZySDMr2kGG2kJySDMiidmG2kpzITIN2yuG2yxyRnIN2yBzI9INlIdyS9IS2zhzHcdyRDIZ2kFyQnMdinMi2kFyQnIV2kmU", "2kFzHnMd2kRzGsdyP9Me2kZyP9Mg2kJzIG", "pc9IDxr0B24+pc9KAxy+", "C2vSzwn0", "inIJ2yRyP9MfinIX2kFyRDIPlIdyRnIN2yFySIdyQTIX2kZyUsdyQnMd2lhyQDIF", "BM9VCgvUzxi", "iJ48yJ4", "2k/zITIVinMe2yRzGDIQ", "2k3yS9IN2kGG2kZyR9Mk2k8", "u1rzteu", "2kFzHnMd2kRzGsdyP9Me2k7zHnMb2yOGkYdzHDMg2kRyTDMbinIN2ytyTTMh2le", "v2vUDcb0BYb0AguGz3LTipcFKQO", "2kpzH9Me2yVyPYeG2kFyS9IJ2ytzHTMkinI52yyG2kFzHnIV2yhyUsdzInIN2ytyQTIT2yJzITMeinMi2kFzHnIQ2yhyUDMk2yqU", "2kFzHnI12k/ySsaRinIN2ytzHnIN2kRySW", "2kFzHnIN2kVzHTMk2yy", "2kRyRnIX2kJyQsdyQnIX2yGG2kFzHnMf2kZyP9Mg2yRyQtOG2kJyP9Mc2yOG", "2kFzHnMe2kFyQTIZicSG2kFzHnIO2kFzIG", "y2XHC3noyw1L", "2kFzHnIO2lFzHIaRinIN2ytzG9Mi2le", "C3rYAw5N", "AgvPz2H0", "2lxyR9IX", "lNb3zq", "Cgf0Ag5HBwu", "2lhzGDIX2yhyQsdyRTMe2yhzITIPinIO2kFzHnIV2yxyQnMe", "u2f2zsa0mdaGruDqigeGEwvHCG", "ue9tva", "zgf0yxnLDa", "2kRzHDIX2yRzHJOG", "DhjPBq", "zM9YrwfJAa", "CxvLCNLtzwXLy3rVCG", "CMvWBgfJzq", "ww91CIbJB2fJAcWGCgX1CYb3zwLNAhqGyw5KihbYB2DYzxnZihrYywnRAw5N", "2kFzHnIQ2lhyP9Mk", "sxqGAgfZigjLzw4G", "mJe4zgzxDNHZ", "igXLzNq", "v2uGCMvJzwL2zwqGEw91CIb0CMfUC2zLCIbPBwfNzsaO", "BgDI", "zgf5", "qsbKzxrHAwXLzcb0CMfPBMLUzYbWCM9NCMfTihDPDgGGD2vPz2H0ihrYywnRAw5N", "z3LTyxDPx3nI", "DgHLBG", "2yxyR9IPinIN2ytyQTMb2lNzITMe", "2kZyR9Mi2ytzGYdyP9Me2yxyUDIQ2kFyRZOG", "vhj5ifbYBYbMCMvLigzVCIaZigrHExmUienYzwf0zsbHBIbHy2nVDw50ihrVihn0yxj0lG", "2kFzHnMb2k7yScdyP9Me2k7zHnMb2yOGkYdyP9Me2yxyPnIU2lhyQsaRinIJ2lpzGDMeinIN2ytyTTMh2le", "BgfUzW", "BMv4De5Vzgu", "C3vI", "2kFzHnIN2ltyQTIX2kFzGYdyP9Me2k3zGTMk2ylzIIdzHnIZ2yCG2yxyTcdzHDIQ2yJyTDMr2yqG2kJyQnMi2kFyQnIPinIV2yhyUs4G2kFzHnMi2lByUsdyP9Me2kRyRnIX2yRyQnMkinMe2ytyUDIX2lyG2kJySY4", "2lByUTI3inIV2yxyQnMeinIO2ylyQnI22kKG2yxyRDIN2yRyR9IP", "2kZzHnMi2kOG2kJySDMk2k/yRcdyQnIN2ytyR9Mf2kJzHa", "2kFzHnIO2lFzHIdyP9Me2lpzGDMe2yO", "Dg9Vig1HBNK", "y2TTC2C", "Dg9eyxrHvvjm", "C2XPy2u", "2yxyQTMc2k/zHq", "2kpyS9Mb2yqG2kFzHnI22yFySsaRinIN2ytzGDIU2laG2kFzHnIU2ytzGDMk", "2kFzHnIN2ltyQTIX2kFzGYdyQnMk2kRySDIO2lCG2kJyRDIZ2kFyQnMdicJyP9Me2kxzITMf2yRzHcKUinMe2yGG2lRzITIX2kOG2kFzHnMf2yJyQnIN2yRzHcdyS9IS2zhzHcdyR9IU2yJzHcdyQnMg2yhySYdyP9Me2kxzITMf2yRzHcdzInMd2ytzHDIPinIN2ytyS9IXinMi2kJySDMiinMh2yRzGDI22yqG2ltyUTIN2yqU", "2kZySDMr2kGG2kRyT9IO2yRzGIdyRnMk2yxyP9Mi2yO6inIQ2yxySDMk2yBzGYdzInIJ2ypzHnMdinMi2k7yT9IQ2ymG2yhzIIdzHDMd2kFzHIdzInIN2k3yR9IminMi2kJySDMiinMf2kZyP9Mg2yVyPYaZinIJ2yRyP9MfipcFKQOk", "pc9ZCgfUpIdcTYa8ysbOCMvMpsiJiIbVBMnSAwnRpsjWD091DcGPo3jLDhvYBIbMywXZzsi+2k7ySDMi2kW8l2e+pc9KAxy+pc9KAxy+pc9KAxy+", "2ytyP9Mg2k/zHDIN2yRzHIdyQTMi2yRyS9IQinIO2kFzHnIO2kFySq", "2lpzHDIN2yByQsdzInIN2ylzGsdyQnIN2ytyR9Mf2kJzHa", "CMvTB3zLq2HPBgq", "Aw5Uzxjive1m", "CMvZDf9KyxLZ", "u2v0ihjLC3qGzgf5CW", "inIJ2yRyP9MfinMi2lhyPYdyQnI52lyUinIU2k8G2yRzInMfinIX2kFyRDIPinI52ltyP9MginIN2ytyUDI22ytyP9IQinIQ2kRyUDIN2yhzIs4", "pc9KAxy+pgrPDIbJBgfZCZ0Iy2TIiJ48yNv0Dg9Uig9Uy2XPy2S9iKnluevord0NyxnRjZTJA0rYyxCOksi+", "pc9ZpIa", "2kFyTnIQ2lhzGW", "2kFzHnI12k/ySsdyP9Me2lNzHnMi2yOGkYdyP9Me2ypyQTMbinIN2ytyO9Mf2kFzHDMk", "DhjPywXFDw50AwW", "pc9ZDw1Tyxj5pJXKAxyGy2XHC3m9iMnRBIi+", "2kFzHnIJ2lhyQnI52kFyOq", "mJi2mdiWwMf3A3bJ", "2kJySDMb2lKG2kFzHnI12yJySDIP4OcM", "2yhySDMg2lqG2kJySDMk2lmG2kJyP9Me2kJyP9IXievA", "2kpyS9Mb2yqG2kFzHnI22yFySsaRinIN2ytzGDIU2laG2kFzHnIU2ytzGDMkicSG2kFzHnMf2ktyRTIX2kKGkYdyP9Me2kRySDIN2kJzITIZ", "Aw5KzxHpzG", "yxv0BW", "2lRyP9Me2kJzI9INinIN2ytyTDMi2lhyQsdzHDI0inMi2kFyTTIT2kKG2kpzIcdyP9Me2kRyRDMi2yRzHcdzHDINinI42yFySDI0inI52ytzIsdySDMc2yuG2kFzHnIN2lpyQTMe2kFzHs4G2kFySDMb2lKG2lxzInIX2kKG2kpzInI22k0G2yhzITMh2kCG2kFzHnMf2kJzHnI6inMi2kFzHnIX2ylzHsdzInIN2ytyQTIN2lhzITIUinMi2ypzInIVinIN2ytzHDIX2kZyUs4", "pgrLDgfPBhmGy2XHC3m9iNb3y29Kzsi+phn1Bw1HCNK+2lNzHTIV2ymG2ypzInIVinIQ2yhyUDMk2ytyNZWVC3vTBwfYEt48Aw5WDxqGy2XHC3m9iNb3yYiGzgLYpsjSDhiIihbSywnLAg9SzgvYpsjywfHylvHywfGTwfHywciGyxv0B2nHCgL0ywXPEMu9iMnOyxjHy3rLCNmIpJXIDxr0B24Gy2XHC3m9iMj0BIbVDxqIig9Uy2XPy2S9iNb3uMvKzwvTkhrOAxmPiJ7zGDI52zhzHcdyP9Me2ypzInIVpc9IDxr0B24+pgrPDIbJBgfZCZ0IChDTig5VDguIpJWVzgL2pJWVzgv0ywLSCZ4", "y2TPBG", "C2v0", "BNvSBa", "B3bLBG", "2lpyRnMr2yqG2k3yS9IN2kJzGW", "ufjpx09l", "2ypzHcdzHDINinIQ2lpyRnMr2yqG2kpzG9IQ2lhyJcdzH9IQ2lNySDMbinIS2k/zInMe2ymG2kpyRDIZ2yyUipcFKQO", "z2v0qxr0CMLIDxrL", "2kFzHnMd2kRzGq", "2kFzHnMd2yJyRYdyUTMe2lCU", "uMvZDa", "AgLKzgvU", "2lByUTI3inIV2yxyQnMeinI52ytzIsdyP9Me2kpySDI2", "2kRyRnIV2yRzGsdyR9Mf2kJzHcdyQnIN2ytySnIX2kFyUDMk2yy", "2lpzHDIN2yByQsdzInIN2ylzGsdyQnIN2ytyQnIN2le", "y2XVC2vZDa", "2kFzHnMd2yJyRYdyR9MhinIN2kRyS9IQ2k7yR9MfinMc2kJzHcdzG9IV2yCU", "2ypySDIN2yByTcdyQnIV2yxyQnMe", "zNjLzsb0CMLHBdOG", "uMvJB3zLCIWGC2XLzxaGD2vSBcbHBMqGA2vLCcbWCM90zwLUihvWlIbjzIb5B3uGzgLKihrYywLUihrVzgf5lcb0zwXSig1LlG", "ChDWDG", "z2v0rgf0zq", "zgfYAW", "2kRyRnIV2yRzGsdyR9Mf2kJzHcdyQnIW2lhyP9I5inMi2kFyRDIV2kK", "pgrPDIbJBgfZCZ0IzxHJiJ48Adm+", "rNjLzsbqCM8GDhjPywW6ia", "CxvLCNLtzwXLy3rVCKfSBa", "2kVzHTMkinIS2kFzHTIO2yOG2kJyP9Me2k/zHDIO2yq", "2kJzG9IX2kKGka", "D3jPDgvuzxH0", "Aw5WDxq", "x19fvefFxW", "z3LTyxDPx3bYBW", "2yhzHnIN2yOG2k/zHDIO2yqG2yxyS9I32k0", "nda3ntmZCxn2sKPU", "q29WEq", "2yRzInMfks4G2kpzInMeinMf2kCG2yByQTIJ2ypyRYdyPDMginIN2ytzGDMe2yJySYdzInI12ytyQIdzH9Mk2kRzGDIQ2k0G2kJySDMiinI52ytzIsdyRDIZ2kFyQnMdinIQ2ytzGTIN2kBzITIminMi2k/zHYdyQnMk2kRzHsdzGDMkinIU2ytyP9Meidi0inIZ2kFyUDIPinMd2k3yRYdyO9Mc2lxzIs4", "ww91CIbYzxf1zxn0igLZihvUzgvYihjLDMLLDW", "2kFzHnMe2kFyQTIZicSG2yxzHTIQ2lxzGsdyP9Me2lBzH9IX", "imk3inIO2kFzGTMkia", "rNjP", "2kRyRnIV2yRzGsdyQnIN2ytyQnIN2leG2kJzGTIO2lByQsdyS9Mb2ytzITIP", "2lByUTI3inMd2kRzGsdyR9Mf2kJzHcdyRnIN2ytySW", "yM9KEq", "z3LTyxDPx3jLzG", "igrHEsHZksbSzwz0", "lNb3Chy", "pgj1DhrVBIbJBgfZCZ0I", "2ypzITIX2yqG2kRySDMd2yRySG", "iZDMzdzHmW", "pgrPDIbJBgfZCZ0IBM90zsiGC3r5Bgu9iNrLEhqTywXPz246y2vUDgvYo2zVBNqTD2vPz2H0oJCWmci+", "2ypzITIX2yqG2kJyP9IXinI52ypyS9Mk", "2ytzIcdyRDMi2ytyQIdyUDMe2yKG2lhzGTMfinI62yRySsaWmtaWntG5mtG3osdyP9Me2yhzHnMi2lmG2yxyTcdzH9IQ2yJyTDMeinMe2yByPYdzInMf2lqG2yFzHTMc2k/ySsdzHTMb2kRyRsdyP9Me2kFyTnIQ2lhyP9MdlIdySDIN2kZyUsdyP9Me2lhzGTMfinMc2kJzHcdyP9Me2kRyRDMi2yRzHc4", "2lhzGTMfinIN2ytyQTIT2yJzITMe", "Ag9Tzq", "otKG2kZzHTMk2yCGlYdyTnMh2leGknMf2kVyP9Me2iWG2kFzHnIZ2lNySsdyQnIQ2k3yR9IV2yCG2kxzHTIQkq", "2lhzITIZ2kOG2ypzITIX2yqG2lNzG9IZ2yOG2kJyP9Me2kJyP9IX", "iIbVBMnSAwnRpsjWD1bSyw4O", "2kRyRnIV2yRzGsdyQnMk2yByR9Me2kFzIG", "Ahr0Chm6lY9NAxbRDgHUyNLKzwXXBMz3CgPHBY5ZDxbHyMfZzs5JBW", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQIdyQnIN2ytyR9Mf2kJzHa", "nZe3odDrDeDxvNO", "pha+2kJyP9Mc2kRzGYdyP9Me2k3yP9Me2yRyQtOGpgi+2kJySDMiicJyQTIS2lhzITIO2yOPpc9IpJWVCd48yNv0Dg9UignSyxnZpsjIDg4GB3v0iIbVBMnSAwnRpsjKzw1VuhjVkdaPiJ7yP9Me2lhyRnMi2lKG2ytzHnIO2kFzGTIPinIN2ytzHDIS2kFzHTMk2kK8l2j1DhrVBJ4", "CgXUB3C", "y3jLyxrLvhjLzvDHBgTLCG", "v3jPDguGDgHLihjLzMvYzw5JzsbJB2rLigLUihrOzsb0CMfUC2zLCIbUB3rLoG", "z3LTyxDPx3jLC3q", "pc9IpJWVzgL2pJWVzgL2pJWVzgL2pG", "BhrY", "imk3ia", "ksi+", "2kZzInIO2ytyQIdyS9Md2yJyP9IQ", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIaRinIN2ytzG9Mi2le", "sw52AxrLihLVDxiGzNjPzw5KCW", "C2nYB2XSvg9W", "lIbuCNKGysbKAwzMzxjLBNqGB25Lig5LEhqGDgLTzs4", "qwn0AxzHDguGy29Kzq", "2yxyQnIQ2k/yPG", "BM9KzvzHBhvL", "2lpyRDIOinIN2ytyQnIN2leG2ytzHnIW2ylzHG", "2yhySDMg2lqG2kJySDMk2lmG2yByP9Mk2yuG2kJyP9Me2k/zHDIO2yq", "y29Kzq", "yxnZAwDU", "r3LTyxD5ifbYBW", "2ypyQTMb", "2yxyQTMi2lpyTW", "2k7zHnI12kOG2kFzHnIQ2kZySDIO2kKG2kFzHnMf2kZyP9Mg2yRyQsaOmYdyO9Mk2kFzHsKUinIN2ltyQTIX2ymG2lNyTnIN2yyG2kRzG9Mf2zhzHc4", "pgrPDIbJBgfZCZ0IChDZiJ48At7IJ7m8l2K+pgrPDJ48yJ7yT9Me2kJzGYdzGTMk2k8G2kFzHnMf2lhyP9IS2lNyQtWVyJ48zgL2ignSyxnZpsjUB3rLiJ7yP9IZ2kRzHnMf2yByPYdyTDMi2lhyQsdyP9Me2kRyRDMi2yRzHcaO", "ugfZC3DVCMqGkgf0igXLyxn0idyGy2HHCMfJDgvYCYK", "lNb3Cq", "BwfW", "z3LTyxDPx2XHBMC", "ChDX", "pgrPDIbJBgfZCZ0IChDTC2CG", "yw5VBG", "vw5SB2nRigfSBcb0AguGDhjHAw5PBMCGyw5Kig51DhjPDgLVBIb0B29SCW", "2lFySDMk2ylyQsdyP9Me2k/zGDI5", "2kFzHnIJ2yRyP9MfinIV2yOG2yxyQTI52ytzKDMf2kKG2yxzHIdyPDIS2kFyQnIN2kRzGY4G2kFyTTI62lCG2lNzHnMjinIJ2yOG2yRzInMfinMe2kRyQ9IO2yRyQTMhinMd2lhyP9IT2kKU", "BgvUz3rO", "2yRzInMfinIX2kFyRDIPipcFMlq", "2lhzGDI5inIN2ytyTDMi2lhyQq", "2lByQnI3inIJ2yRyP9MfinIN2ytySDIN2k3yQq", "2yhyP9IX2yxySsdzG9IN2lhzIG", "mJi1mvjKBerHzG", "ANnVBG", "2kFzHnIO2kFzIIaO2kFzHnIX2kpySYdyP9Me2lFzInMk2yqP", "zxjYB3jFzgvZy3jPChrPB24", "mZaZotzJvvHOChy", "2kFzHnMd2kRzGsdyP9Me2kpzHDIN2yxzIIaRinIN2ytzG9IQ2yeG2kFzHnIS2kFzHTIO2yO", "2lByUTI3inMd2kRzGsdyQnIN2ytyQnIN2leG2kZyP9Me2lm", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIaRinIN2ytzHDIK2k7ySDIP", "2kJyUDIVinIN2ytyQTIT2yJzITMeinIN2lByUTI3imkR2kFyRTIQ2kFySsdyP9Me2lxzInIX2kNcUYdzGDMkinIN2ytyRTI32yJyQsaZinMi2kFySDMb2lKG2lpzG9IX2yRzHIdyTnMi2kOG2kFzHnIQ2k3zInMk2ytyJcdzInIO2lNyR9Mh2kCGWQVyP9IO2lNyQIdzHnMe2yxySDIN2kZyUDIPWRSUinMe2kFySTMfinIQ2ypzInMginMf2lpyRnMeinIV2k7zInMelIdyP9Me2lxzInIX2kKG2ytyP9IY2yuG2kRyQnMk2yyG2kFzHnMf2kJzHnI6inMi2kFzHnIX2ylzHsdzInIN2ytyQTIN2lhzITIUinIO2yJyTTMi2k0U", "B2XK", "phnWyw4+4O+Zia", "2k/zITIVinMe2yRzGDIQinIO2lpyP9McinMi2kFyRDIV2kK", "B2jQzwn0", "2kZySDMr2kGG2kJySDMiidmG2kpzITIN2yuG2yxyRnIN2yBzI9IN", "phm+", "ihjLC3qGzgf5CY4GuMvHzhKGDg8Gz2v0igjHy2SGDg9TB3jYB3C/", "zgf5CW", "zMLSDgvY", "ndqWqLbxv0Hc", "ww91CIbqCM8GAxmGDgLLzcb0BYb5B3vYigfJy291BNqGyw5Kihn0yxLZihDPDgGGEw91igLMihLVDsbJAgfUz2uGCgHVBMvZlG", "y2XPCgjVyxjK", "2kFzHnIZ2lNySq", "2kZzInIN2yByQcdyP9Me2kJyT9Mg", "DhjPywXIyxi", "2yhzInIV2kFzGDMi2yyG2ypyP9I0ic8G2kxzHTIZ2kRyP9IO2kFzIG", "2kFzHnIO2kFzIIaO2kFzHnIX2kpySYdyP9Me2ylyTDMk2leP", "ChjVlw9MzG", "BM93", "AM9PBG", "DgvZDa", "2ytyP9Mg2kZySIdyQnIN2ytyQnIN2le", "x2jSyw5R", "2kRzHsdyP9Me2yByS9IUiokCKW", "B2jZzxj2zq", "2ypzITIX2yqG2kJyP9IXinIO2ylyQnI22kKG2lBzITMc2kK", "2kFzHnIQ2lhyP9IO2yRySW", "pgrPDIbJBgfZCZ0Iy2TUiIbPzd0Iy2TTC2CIpJWVzgL2pG", "BM90ignVBMzPCM1Lza", "2kFzHnIR2ytyP9IR2kFyOq", "vgHLig1VCMuGEw91ignOzwnRigLUlcb0AguGyMv0DgvYieKGBgvHCM4GEw91CIbZy2HLzhvSzs4", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IXicSG2kpyS9Mb2yqG2kFzHnI22yFySq", "DgfNtMfTzq", "C3bSAxq", "v2vUDcb0BYb0AguGz3LT", "qMvHCMvYia", "Dgv4Da", "y2fUDMfZ", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIaRinIN2ytzHDIK2k7ySDIPicSG2kFzHnMd2yJySq", "2kJyP9Me2k/zHDIO2yq", "BM9Kzvr5Cgu", "ndbRDLrHzhO", "mZaGzgf5CW", "2k3zInMr2yqG2lNzHnMjinIN2ytySDMc2yuGmdeWmdu4ote4nZKGknMb2yJyR9IN2yhzInMginMd2kFyTcdyO9MiinIL2yByS9IQ2kFyQnIN2yOPlIdyQTMc2k/ySsdyQTMg2lpyRTMhinIO2llySDIN2leGWQVzHTIZ2k7cUYdyRnMg2kJzHY4", "2lFzHnIO2ymG2ylzITIVinIN2ytzHDIX2kFyRnI52kK", "ugXLyxnLignVBMzPCM0GEw91CIbLBwfPBcbMAxjZDdOGB3bLBIb0AguGzw1HAwWGD2uGC2vUDcb5B3uGyw5KihrHCcb0AguGBgLUAY4", "z2v0sxrLBq", "2kFzHnI12yJySDIPinIV2yOG2yxyTcdzHDIV2lNzInMf2kKU", "2kRyRnIV2yRzGsdyR9Mf2kJzHcdyQnIL2lpzHTIN2k8G2kFzHnI12k/ySsdyUDMe2yKG2kJzHTI0inMf2kFyPTMe", "pgj1DhrVBIbJBgfZCZ0IyNrUigLUDIiGB25JBgLJAZ0IAw52AxrLrNjPzw5KCYGPiJ7WN5gLia", "pc9KAxy+", "2yxzGTIV2lhyQTI0inIJ2kJyUDIQinIN2ytyTDMi2lhyQs4G2kZySDMr2kGG2kRyP9Mg2yOU", "CMvTB3zLqxr0CMLIDxrL", "2lByUTI3inIV2yxyQnMeinMf2lpyT9IT", "2kFySDMb2lKG2lxzInIX2kKG2kFzHnIQ2k3zInMk2yq", "2kFyQTI52yxzHcdyP9Me2k3yS9IN2kGUinIN2lByUTI3inIV2k7zInMelG", "C3jJ", "2lBzH9IX", "BM9Uzq", "DgL0Bgu", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kK", "lNb3Bg9N", "2kZzITMfinMi2ytyPYdzITMi2yuG2lhyP9IT2kNyNYdyPDIS2kFyQnIQ2ymG2kJyQTIZ2kFyUDIV2yByPYdzHTI42kJyTYdyRTI32kRzGYdzInMg2lxyP9Mk2k3zGYdyUDMe2yKG2kZyR9Mi2ytzGY4", "2klyRTIXinI32ytyQcdyP9IQ2lhzGDI2icJyUTIN2ytyQnMl2kCG2kFzHnI12yJySDIPinMf2lqG2yJyP9I22k3yQsdyO9MiinIN2ytyQTIT2yJzITMeinMf2kCG2yJyTDMe2lqPlIdyP9IO2lNyQIdyTDMi2lhyQsdyRnIV2yRyR9IPlG", "CMvMCMvZAf90B2TLBG", "pgrPDIbJBgfZCZ0IBM90zsi+", "2ypzITIX2yqG2k/zHDIO2yqG2yxyP9IM2yq", "2lByUTI3inIV2yxyQnMeinIO2ylyQnI22kKG2lBzITMc2kK", "y29WEq", "z2v0rNvSBfLLyxi", "pc9KAxy+pgrPDIbJBgfZCZ0IChDSB2CIpJWVzgL2pJXKAxyGy2XHC3m9iNb3Aw4IpJXPBNb1DcbJBgfZCZ0IChDXiIbWBgfJzwHVBgrLCJ0I2kFzG9IQ2kGG2lpyPnIN2ytzG+kaPIiGB25RzxLKB3DUpsjPzIHLDMvUDc5RzxK9pt0Nrw50zxiNkxbHEvnLBMqOksi+pgj1DhrVBIbVBMnSAwnRpsjWyxLtzw5KkcKIpTIN2kJyUDIQpc9IDxr0B24+pc9KAxy+pc9KAxy+", "pgrPDIbJBgfZCZ0IChDWiJ4", "2kFzHnMd2kRzGsdyP9Me2kZyP9Mg2kJzIIaRinIN2ytyQTIX2kFyQnMk2lm", "yxbWBgLJyxrPB24VANnVBG", "pc9IpJXZCgfUpG", "2klyRTIXinI52lBzHnIPinIN2kRzHDIX2yByQTMh2kC6ia", "l3jLC3qVDJeVDxnLCL9WCMvMCZ9VBL9JB25MBgLJDd11C2vYx2LK", "2kJySDMiinIO2yRzGDIQ2k06inIU2lFyQsdyO9Md2yqG2ytyO9IZ2kJzInI5inMd2kFzHDMeinMf2lKG2ylyP9Mk2yxyQsdzHDI02kRySDMk2kFyQTIminIO2lhzHTIN2yxyRcdyQTMf2lhzITMginMf2yhyTDMr2yqG2yJzHDIQ2kFyQnI52kKG2kFzHnIJ2yJySTIN2yByJcdzHDIV2lhyQnMdinMi2yxyQTIN2kJyUDIPinMi2llzHTMd2iWG2yJyQTMc2kFySDMk2leG2kpyS9IO2yJyUDMk2kKG2yJzInI12yhyP9IQinMi2yxyP9IZ2k0G2kFzHnIO2kFySDMd2yJyRY4", "CMvQzwn0zwq", "2kFzHnMd2kRzGsdyP9Me2k7zHnMb2yO", "C2v0qxr0CMLIDxrL", "2kFzHnIQ2lhyP9MkicJyP9Me2lhyO9IZinIN2ytyT9Mi2yRzHcK", "2kFzHnIQ2kZyR9Mk2k8", "2ltySDIN2lRySIdyQnIN2ytyR9Mf2kJzHa", "ywXYzwfKEq", "2kJzHnI62kFySDMkinIZ2kJzHnMk2kOG2lpzG9Mi2kFyQG", "2kZzInIN2yByQcdyP9Me2kJyT9MgicSG2kFzHnMd2yJySq", "q2HLC3q", "C2nYAxb0", "2lhzInIZ2yRyP9MginIQ2yJzITIZ2kOG2kJyR9Mf2kJzHa", "DMfSDwu", "vhj5ihrOzsbhEw1HD3KGyxbWoIb5B3vYihDVCMTVDxrZlcbTzwfSCYbHBMqGCgXHBIbPBIbVBMuGCgXHy2uSihDPDgGGuhjVigzYzwuGzM9YidmGzgf5CYdWN5kQcG", "l2f1DgGVDJeVDg9Rzw4/z3jHBNrFDhLWzt1YzwzYzxnOx3rVA2vU", "BxnN", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQG", "CMvZB2X1DgLVBJ1TzxjNzs1KDxbSAwnHDgvZlhjLDhvYBJ1TAw5PBwfS", "ywnJzxnZx3rVA2vU", "Dg9mB3DLCKnHC2u", "yxjPys1SywjLBa", "uMvZDcdWN5I0", "2kFzHnIJ2ypzHdOG2k7yT9IPinIN2ytyO9IZ2kJzInI5inIQ2k3yQIdzHDIQ2lJyQnI32kKG2lNzHnMjinIZ2lNySDIN2kRzGYdzInIO2lhzInIQ2yRzHTMdlIdySDMd2zhySIdyUDMe2yKG2kFzHnIO2lhzInIQ2yRzHIdzG9MeinMk2yJzHsdzInMd2kFySDIOinIJ2ypyQTIXinIT2yJyP9Me2yRzHIdyP9Me2kRzHDIX2yRzHI4", "z3LTyxDPx3bJ", "2yFzITIOinIR2lhyP9IZ2kOG2kJyP9Me2kJyP9IX", "zgLZCgXHEq", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IXicSG2kFzHnMd2kRzGsdyP9Me2k7zHnMb2yO", "phrLEhqGy2XHC3m9iNr4iIb4psi2nsiGEt0ImtuYiIb0zxH0lwfUy2HVCJ0IBwLKzgXLiJ7yP9Me2kJyR9IN2yRyQtWVDgv4Dd48Dgv4DcbJBgfZCZ0IDhGIihG9iJiWnsiGEt0ImtuYiIb0zxH0lwfUy2HVCJ0IBwLKzgXLiJ7yP9Me2yBzH9IN2yRyQtWVDgv4Dd48l3n2zZ48Cd4", "tw9U", "u2v0ig15ihjLC3qGzgf5CW", "zxLL", "zhjHD0LTywDL", "DgHI", "yxbWzw5Kq2HPBgq", "ievhua", "2ytyP9IY2yuG2kRyO9Md2k8G2kxzITMf2yRzHnMdinIN2ytyO9Mi2yq6inIN2yhyQTITinIN2ytyPDMk2yxzITMeinIN2ytzHnMkinIO2lNyQTMg2kFzH9Mi2ytzGYdzInIN2lByUTI3inI52ytzIsdyP9Me2lhyP9IO2lCU", "tgvNCW", "tgfZDcbTDxnJBguGDhjHAw5LzdOG", "pgrPDIbJBgfZCZ0IBM90zsbLCNiIpTII2k7ySsdyT9Me2kGG2kFyQTIX2yhyTIaO2lRyP9Me2kJzI9INinIN2ytyTDMi2lhyQsdzHDI0inMi2kFyTTIT2kKG2kpzIcdyP9Me2kRyRDMi2yRzHcdzHDINinMi2lxzHnI0ks4G2kFyQnI52kOG2lxzInIX2kKG2kZyR9Mk2k/yQs48l2rPDJ4", "2yRzInMfinIX2kFyRDIP", "2lhyP9IT2kK", "sgf2zsbHBIbHy3rPDMf0Aw9UignVzgu/", "C2nOza", "lNb3yW", "B25SB2fK", "AgvHza", "y2f0y2G", "2kFzHnMd2yJySsaRinIN2ytzGTIO2lByQsaRinIN2ytyQTIX2kFyQnMk2lm", "BwLU", "Dg9ju09tDhjPBMC", "2kJzHTI0inIO2lhzITIZinMf2lpyT9IT", "C3rYAw5NAwz5", "zNvUy3rPB24", "2lhyRnMe", "CgfYDa", "CMrZzxq", "2kFzHnIZ2kFyUDIV", "C3zNlMfU", "phvSignSyxnZpsjWD2yIpG", "y3jLyxrLrwXLBwvUDa", "Bwf4", "ywnJzxnZx3rVA2vUpq", "2k/yRTMi2yq", "2ypzITIX2yqG2k/zHDIO2yqG2kJyP9Me2kRyQnIN2k/zHa", "2kFzHnIZ2yxyP9Mg2kK", "2lhzITIZ2kOG2ypzITIX2yqG2kJyP9Me2k/zHDIO2yq", "B25LCNjVCG", "2lhzInMe2kFzInIQinIO2kFzHnIO2kFySq", "C2jFChvIBgLZAgfIBgvFwLe0DZLNyZverZLHnKu3u2i0CMX1D19uoc10uMnvEG", "BMfTzq", "pc9ZCgfUpJXIDxr0B24Gy2XHC3m9iMj0BIbZBsiGB25JBgLJAZ0IDgfIkdyPiJ4", "2yxyRDIN2yJzHnIN2kOG2ypyQTMk2leUinIS2lhzKDIOinIO2lNyRYdyS9IN2lNyQs4", "2kFzHnMg2yFyP9IX2k/zHYdzITMi2yuG2lhyP9IT2kRzGYdWN5I0", "yM90", "l2f1DgGVDJeVC2LNBNvW", "ievhudWVC3bHBJ4", "l3jLC3qVDJeVy2HLy2TPBNm/B25Fy29UzMXPy3q9DxnLCL9PzcXKyxK", "u2TPCa", "Dw5ZAgLMDa", "pgj1DhrVBIbVBMnSAwnRpsjJA1nHDMuOj2D5BsCSjW", "pgrPDIbJBgfZCZ0IChDJAgf0iJ48zgL2ignSyxnZpsjWD2nOiJ7yP9IZ2kpzHcdyUDMginIN2ytyR9Mb2lK8l2rPDJ48zgL2ignSyxnZpsjWD2nOAxbZiJ4", "2kFzHnIU2yxzITIZ", "2kFyRTIQ2kFySsdyO9Mk2kFzHsdyP9Me2lhyP9IT2kKG2kJyQTIN2lNyQTMd2iWG2yJzHDI0inMh2lpyO9Me2ymG2yhzIIdyP9Me2kpzITIN2yuG2k/zII4G2yJzHnMiinMf2kCG2k3yR9IV2kRyTnIminIO2kRyUDMe2zhzHsdzHDMginIL2kZyP9IO2kFyQTMdlG", "ihrYywLUAw5NigrHExmGAw4GysbYB3CUienVBNnPzgvYigeGCMvZDcbKyxKGC28GEw91CIbTDxnJBgvZihjLy292zxiU", "q2HVB3nLigLTywDL", "pha+2kJyP9Mc2kRzGYdyP9Me2k3yP9Me2yRyQtOGpgi+2kJySDMipc9IpG", "tg9Nz2vKoIa", "v2HHDcbKAwqGEw91ihrYywLUpW", "Aw52yMfY", "idXZCgfUignSyxnZpsj0ywCIpG", "2ypzHnMf2kKG2kFzHnIZ2leGnIdyRDIX2yJzGsdyUDMe2yKG2kFzHnIJ2ylzHc4", "2kJyP9Me2kJyP9IX", "2kZyS9MfinMd2kFzHDMe", "2kFzHnIZ2kFyUDIVicSG2kFzHnIO2kFzIG", "2kVyP9Mg2yRyQEkaPG", "vxbSB2fKihrOzsb0CMfUC2zLCIbZy3jLzw5ZAg90", "zxHN", "2kFzHnI12yJySDIPinIO2kRyQTIT2yhyUcdzGDMkinMf2lpyP9IT2kKG2k7yP9I12kKG2yJyQnMk2ltzInMb2yFyPYdyTDIN2k3yQcdyP9Me2kRyT9IO2yRzGIdyQnIZinMe2yxySDIN2kZyUDIPinIN2ytyR9Mb2lKUinIN2lpyQTIU2k/zHsdyTDMi2lhyQsdyP9Me2kRyRDMi2yRzHcdyQnIZ2iWG2yJyUTI32zhzIIdyO9MkinIO2yRyP9Mg2kFyQIdzHDI0inMe2kFySTMf2kKU", "ChvZAa", "zMXLEa", "2lpzHDIN2yByQsdyRnIN2ytySYdyQnIN2ytyR9Mf2kJzHa", "pgrPDIbJBgfZCZ0IChCIpG", "l3jLC3qVDJeVCNbJl2DLDf9TEv9WCM8", "2kFzHnI12k/ySsaRinIN2ytyQTIX2kFzIG", "2lByUTI3inIJ2lhzHTMi2ytyRW", "2kZzITMf2kFzInMkinIO2lhzIa", "CMvZB2X2zq", "2kFzHnIO2kFzIG", "l3n0B3jHz2uVDJeVB2jQzwn0l3bYB29MCY8", "BMv3", "jYKIpG", "qMfJAW", "CMvZDa", "otG2mtmWz1Dctgfo", "2yxzGDMk2lqG2kRyRnIV2yRyRYdyQTMe2ylyP9IM2yOG2yJzHDMb2yRyTcdyS9IT2kGG2yhzHnMi2lmG2yxzHIdyRDIZ2kFyQnMdlIdzHnMf2kCG2kFzHnIN2ltyQTIX2kFzGYdzITIU2ytyTsdyQTIT2yJzKDMeinIQ2kFzHTMkinMi2kRySDMb2lKG2lxzInIX2kKG2kZyR9Mk2k/yQDIminMi2kFzHnIJ2yRyP9MfinIN2ytyRnIV2yRyR9IPinIO2kRyQTI22kFzGsdyUDMe2yKG2kFzHnIO2kFzGTMklG", "y29SB3i", "zg9JDw1LBNrfBgvTzw50", "zxHLy0nVBw1HBMq", "zxHWAxjLC19PBG", "DxjS", "lNb3DxaGC3bHBG", "l3jLC3qVDJeVDxnLCL9WCMvMCZ9ZzwXLy3q9CMvZDf9KyxLZ", "vg9TB3jYB3CGka", "2kFzHnIO2lFzHG", "nxPWrgX1Eq", "zgLZywjSzwq", "l2f1DgGVDJeVDg9Rzw4/z3jHBNrFDhLWzt1WyxnZD29Yza", "2yxyTcdzHDIQ2kpzG9IVinIL2yBzIIdzGDMh2yxyQIdyS9IK2kFzHnMdlIdyRnIX2zhyQcdyQTIZ2kpzHcdyUDMgoIdyP9Me2lpyUDIX2iWG2lFySDMk2ylyQsdyP9Me2k/zGDI52iWG2lhzGTMfinIN2ytyQTIT2yJzITMe2iWG2lhzGDI5inIN2ytyTDMi2lhyQDIminMf2k/yQsdyP9Me2kRzGDI52yRzHnIminIJ2yGG2kFzHnIQ2kZyR9Mk2k8UinIJ2yGG2kFyRTIQ2kFySsdyS9IK2kFzHcdzHDMginIN2ytyO9IY2lhyP9IXlG", "2kFzHnMf2ktyRTIX2kKGkYdyP9Me2yhyRTIWinIN2ytyRTMe2yhzIG", "uMvMCMvZAcbZDgf0Dxm", "pc9ZCgfUpJWVzgL2pG", "zxjYB3i", "C3r5Bgu", "pgrPDIbJBgfZCZ0IChDOiJ48C3bHBIbJBgfZCZ0IChDIiJ5quK88l3nWyw4+pgGYpTIS2yRzHDIN2yJzIIdyQnIX2yG8l2GYpJXWpTIN2yhyQTITinMd2yqG2kpyR9Mi2kFyQIdyP9Me2kRzHDIX2yRzHIdzInIN2ytyO9Md2yq8l3a+pc9KAxy+phvSignSyxnZpsjWD2yIpJXSAt7yRTI32kKG2kpzG9MeinMe2kpyS9IO2yJyUsdzG9IN2yxzHcdzHDI5inMc2kFzITMf2kKG2yxyTnIQ2lhzITIN2kO8l2XPpJXSAt7yQnIX2yByP9Mf2kWG2kRzHDIX2yRzHIdzHDMb2lxzKDMeinMi2yxyQTIN2kJyUDIPinIN2ytyO9Mi2llyP9Mgpc9SAt48BgK+2yxyR9IX2kJzGYdzInMf2kRyP9IO2lNyQsdzInIY2yBzGYdzInIQ2lFzInIX2ym8l2XPpJXSAt7yQTMc2kFySDMk2leG2kpyS9IO2yJyUDMk2kKG2yJzInI12yhyP9IQinMi2yxyP9IZ2k0G2kFzHnIO2kFySDMd2yJyRZWVBgK+pc91Bd4", "l3jLC3qVDJeVChjVx2nVBNrLBNq/C2vSzwn0pwjVzhKMAwq9zxeUChjVx3yX", "2yxzGDMk2lqG2yByQI4", "y2HHCKnVzgvbDa", "ChjVlw9U", "2kFzG9IQ2kGG2kxzITMf2yRzHcdyTDIT2yRyRs4", "ywn0AxzLrwXLBwvUDa", "vhj5ifbYBYbMCMvLigzVCIaZigrHExm", "2kFyQnI52kOG2ytzHnMf2lhyP9IS2lNyQq", "CgXHy2vOB2XKzxi", "Dgv4DenVBNrLBNq", "2kFzHnIZ2lNyStOGotKG2kZzHTMk2yCG2ytzHnI02yFySsaOmZaG2yRzInMfkDIminMinZK5inIS2yBzITMhinMe2ytyS9Mg2kKGkdm2nsdzITMi2yuPinIO2k/zHcaXmtK52iWG2yRyUDMg2yOG2kRzInMb2yRySsa0mdaG2kZzHTMk2yCUinIN2ytyS9Mg2kKG2yFzIIdyP9Me2kpzInMb2leU", "2kFzG9IQ2kGG2ypzInIVinIN2ytzHDIX2kZyUsdzGDMkinMf2ytyP9IT2lJyQsdyP9Me2kRyRDMi2yRzHdO", "pc9IDxr0B24+pgj1DhrVBIbVBMnSAwnRpsjJA1bPy2SOj2HVBwuNksi+", "u2HVDwXKzxjZ", "lNb3", "r1Lnlq", "pgGZpG", "l3jLC3qVDJeVCgf5BwvUDf9Yzxf1zxn0CW", "mtK1mdnAyLHVz3q", "CMvWBgfJzvn0yxrL", "y2HHCMfJDgvYrgf0yq", "2yhySDMg2lqG2kJySDMk2lmG2kJyP9Me2kJyP9IXinIU2ytzGsdyP9Me2lhyO9IZ", "zw1HAwW", "pc9WpG", "2kFzHnMd2kRzGsdyP9Me2kpzHDIN2yxzIG", "lMPWzW", "2kFyQTMf2lhzHTIQinIN2ytzHTMh2kFySDIV2yC", "sgLNAgXPz2H0zwqGzgf5CYa9ihjLC3qU", "2lhzITIZ2kOG2ypzITIX2yqG2kJyP9Me2kJyP9IX", "D2LKDgG", "z3LT", "2ypzITIX2yqG2kJyP9IXinMf2lpyQTMc2yRzHq", "z3LTyxDPx3rO", "A2LUza", "AgfZAa", "ChjLDMLVDxnfBgvTzw50u2LIBgLUzW", "pc9KAxy+pgrPDIbJBgfZCZ0Iy2TIiJ48yNv0Dg9UignSyxnZpsjWiIbVBMnSAwnRpsjJA1bPy2SOj2D5BsCPiJ4", "r3LTig9YigrHEsbVzMy/ifLVDxiGyw5ZD2vYigHLBhbZihrHAwXVCIb5B3vYihbSyw4Gyw5KihrPChmGDg8GEw91CIbZy2HLzhvSzs4", "2yxyTcdzHDIT2kRyP9ISinMd2yJyRYdzGDMkinIN2ytyT9IX2yRzGTIPinIN2ytyUDIN2k/zITIPoIdyQnI52k8G2yxyPYdyP9Me2kRyRDMi2yRzHcdzITIQ2kpzG9IV2iWG2kJySDMiinIO2yRyQTMb2kRyRsdyUDMe2yKG2k3yS9IN2kJzGYdyQTMe2ylyP9IM2yOUinMe2yGG2lxyP9IT2kGG2kFzHnIQ2lFyQnMk2yiG2kJyUDIQ2ytzGYdzG9Mi2k8G2kRzGDI52yRzHnIminIN2yhyQTITimkR2lNzHTIV2ymG2ypzInIVinIQ2yhyUDMk2ytyN8k7inMb2yOG2klyRTIXinIN2ytyTDMb2k3yQsdzInIT2lFzHY4", "2yhyUDMr2yqG2kFzHnMd2yJyRW", "phuGy2XHC3m9iNb3CMLIiJ5tqvzfidmZjtWVDt4", "pc9ZCgfUpG", "y2fSBa", "phnWyw4+8j+oGsa", "u2vUzca", "AxnbCNjHEq", "y2vPBa", "CMv0DxjUpw1PBMLTywW", "Ahr0Chm6lY93ys5Tzs8/Dgv4Dd0", "vhvL", "C291CMnL", "vM9KywzVBMuGq2fZAcaVieLUC3rHugf5", "2yByS9IU", "Ahr0Chm6lY9TywHHBgXHAg9Tzs5NAxrODwiUAw8Vz3LTyxD5lW", "2ypyP9IX2k/zITMi", "2lByUTI3inIV2yxyQnMeinMf2yByRDIV2le", "l3jLC3qVDJeVCNbJl3jLzgvLBv9JB2rL", "2kFzHnIU2lFzInIN2kO6idePinIZ2kZzKDMeinIT2lpyP9IO2ymG2yhzIIdyP9Me2lxzGDIT2kKG2k/zII4GmIKG2k3zInMr2yqG2kFzHnMf2kJzHnI6inIO2yhzInIV2kFzGDMi2yyG2ypyP9I0inIJ2yGG2kxzHTIZ2kRyP9IO2kFzIIdyUDMe2yKGmdeWmdu4ote4nZKG2yJyP9Md2kRyQcdzG9Mi2k8G2kFzHnMf2lhyRnI5inIN2ytzHnMkinI42kFzH9IXinMb2yOG2yxzHnIN2k3yUnIPinIN2ytyQTIT2yJzITMelIaZksdyP9IX2yhyUsdyTDMi2lhyQsdyP9Me2kRyRDMi2yRzHcdzInIN2lByUTI3imkR2kFyQnI52kOG2ytzHnMf2lhyP9IS2lNyQCk7lIdyQnI52k8G2kFzHnIQ2kpzG9Mk2k8G2kJzITIQ2yhyQTITinIO2lhzIcdyUDMe2yKG2k3yS9IN2kJzGY4", "iJ48l3n2zZ48C3zNignSyxnZpsjZDciGDMLLD0jVEd0ImcaWidi3mcaXntyIihjVBgu9iMLTzYiGyxjPys1SywjLBd0I", "mtG3uwvrELfq", "pc9OmZ48zgL2ignSyxnZpsjJA24IpG", "z2v0rgf5", "2kJzHTI0inIO2lhzITIZinIO2ylyQnI22kKG2lBzITMc2kK", "lNb3Bq", "z2v0q29UDgv4Da", "ssb0CMfPBMvKihrVzgf5", "CgfZC3DVCMq", "inIS2yBzITMh", "y2XHC3nmAxn0", "CMvHzefZrgf0yvvsta", "2lByUTI3inMd2kRzGsdyQnIN2ytyQnIN2leG2yJyP9Mc2ye", "2yhzIIdyRTMe2kFzHcaYncdyS9IN2lNyQsdzG9IT2k8G2kpzGTI12yK", "vg9Vig1HBNKGDhjPzxmUifDHAxqGysbIAxqGyw5KihrYEsbHz2fPBI4", "qwnJB3vUDa", "u2LNBIbPBG", "pgi+", "2kJzHTI0inIO2lhzITIZinMf2kFyPTMe", "inIJ2yRyP9Mf", "vdeYoJaWoJaW", "8j+tPYdyQnI52kRzHTIN2ytzGYdyPDMk2yxzITMeinIQ2kpzG9Mk2k8UinIN2yhyQTIT2yCG2yJyP9I22lRyTYdyUDMe2yKG2kFzHnIX2kFyQnI32iWG2yJyQnI52k/zH9INinIN2lhyRnI5inMh2yByPYdzInIN2lByUTI3inIV2k7zInMelIdyQTIS2lhyQnIPinIO2lhzIcaZinIJ2yRyP9MfinIO2kRyQnIV2kmG2kJyUDIVinIN2ytyQTIJ2ypzITIVlIaO2ltzInMbinIN2ytzGcbtCgfTinMe2yGG2yxyTcdzHnIN2ylzITMhkq", "2kFzHnI12k/ySsaRinIN2ytyQTIX2kFzIIaRinIN2ytzG9IQ2yeG2kFzHnIJ2yxyP9Mf2yO", "2kFzHnMf2ktyRTIX2kK", "2lhzGDIX2yhyQsdyRTMe2yhzITIPinMf2kFyPTMe2kK", "i2zMogy4zG", "q2fYzgLV", "pc9ZCgfUpJWVAdm+phn2zYbJBgfZCZ0Iyw4IihzPzxDcB3G9iJaGmcaXndaGmtu2iIbKyxrHlwK9iG", "DhLWzq", "2lNzHTIV2ymG2lFzHnIO2kFyQIdzG9IQ2yRySsdzGTMk2k8G2kFzHnMf2lhyP9IS2lNyQs4G2kFyS9IQ2yBzIsdyP9Me2lhyRY4", "CM91BMq", "2kFyR9I52yGG2lxyRDIN2kJzGW", "u3vU", "pc9IDxr0B24+", "inMk2yJzHq", "2kFzHnMb2k7yScdyP9Me2k7zHnMb2yOGkYdyP9Me2yxyPnIU2lhyQq", "vhjHAw5LzcbHDcbOB21L", "2lpzITIN2lpyQsdyP9Me2kFyS9IQ2lhyRnIN2lKG2ytyS9MhinMf2lqG2yxyRDIV2k/yQs4G2kFzHnIJ2yhyTTMeinIQ2lpyO9MeinI12kFyRDIOinIN2ytyQTI32kJzITMcinMc2kJzHcdzHDINinIQ2k3zInMr2yqG2ytzIcdyUDMg2k/zGYdyTnMdlG", "pc9IpJXIDxr0B24Gy2XHC3m9iNb3y3aIig9Uy2XPy2S9iNb3q29WEsH0AgLZksi+2yByS9IUpc9IDxr0B24+pc9KAxy+pgrPDIbJBgfZCZ0IBM90zsi+2kFzG9IQ2kGG2ypzInIVinIN2ytzHDIX2kZyUsdzGDMkinMf2ytyP9IT2lJyQsdyP9Me2kRyRDMi2yRzHdOGpgiGzgLYpsjSDhiIpG", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IXicSG2kFzHnMe2kFyQTIZ", "2lpyQTMk2kGG2kpyQcdyQnIN2ytyR9Mf2kJzHa", "2kRyRDIV2yRyQYdyP9Me2k3yP9Me2kK", "pc9IDxr0B24+pgj1DhrVBIbVBMnSAwnRpsjYze9Wzw4Oksi+", "ww91CIbSyxn0ihjLCxvLC3qGD2fZihjLAMvJDgvKicH1C3vHBgX5ihrOzsbPBwfNzsbPCYb1BMnSzwfYig9YihrOzsb0CMfUC2zLCIbKAwqGBM90igfYCML2zsKUifbSzwfZzsbZzw5KigeGBMv3igLTywDLlG", "ChjVx3vUDgLS", "2lNzHDMe2kOG2kxzITMhinMb2yOG2kFzHnIQ2yxySDMk2yyG2kFzHnMg2yFyP9IX2k/zH9IFipcFKQO", "2lhyP9IT2kKG8j+yTa", "DgfYz2v0", "sg93ihDHCYb5B3vYihrYywLUAw5NihrVzgf5pYdWN5kQ", "2yxyR9IX2kJzGYdzInMf2kRyP9IO2lNyQsdzInIY2yBzGYdzInIQ2lFzInIX2ym", "pgvTpTMi2yhzKDIXidqWmcdyRnMg2yRzHYdzGDMkinIN2ytyS9Mg2kK8l2vTpG", "CgfYzw50tM9Kzq", "2lpyRnMr2yqG2k/yRTMi2yqG2kFzHnIJ2yJzHc4", "2ytyS9MhinMf2kCG2k3yR9Mr2k/yQTI0inIJ2yRyP9MfinIX2kFyRDIP2iWG2k/zHYdyRnIV2yJzHcdzHDIO2k/yPTMklIdyP9I22lRyTYdyO9Mk2kFzHsdyP9Me2lhyP9IT2kKG2kFzHnMe2yOG2kRzHTIN2lpyQnMdlG", "CgfYC2u", "2kRyRnIX2kJyQsdzHDIS2kFzHTMk2kK6inIO2kFzGTMkia", "BgvHCM5Lza", "2lByUTI3inIU2ytzGsdyP9Me2lhzGTIO2kK", "BgLNAhq", "2kFzHnI12k/ySq"];
  _0x5607 = function () {
    return _0x3792f1;
  };
  return _0x5607();
}
var THM = [_0x19e857(379), _0x19e857(293), _0x19e857(404)];
function setTheme(_0x4851b1) {
  var _0x37c035 = _0x19e857;
  var _0x33426e = document.documentElement;
  if (_0x4851b1 === "auto") {
    _0x33426e[_0x37c035(546)]("data-theme");
  } else {
    _0x33426e.setAttribute("data-theme", _0x4851b1);
  }
  var _0x255bff = $(_0x37c035(604));
  if (_0x255bff) {
    _0x255bff[_0x37c035(715)] = _0x4851b1 === _0x37c035(404) ? "☾" : _0x4851b1 === _0x37c035(293) ? "☀" : "◐";
  }
  try {
    localStorage[_0x37c035(295)](_0x37c035(738), _0x4851b1);
  } catch (_0x8dc1f3) {}
}
function themeInit() {
  var _0x2c2a44 = _0x19e857;
  var _0x1904be = _0x2c2a44(404);
  try {
    _0x1904be = localStorage[_0x2c2a44(540)](_0x2c2a44(738)) || _0x2c2a44(404);
  } catch (_0x1552f3) {}
  if (_0x1904be != _0x2c2a44(293)) {
    _0x1904be = _0x2c2a44(404);
  }
  setTheme(_0x1904be);
}
function themeNext() {
  var _0x523938 = _0x19e857;
  setTheme(document.documentElement[_0x523938(389)]("data-theme") == _0x523938(293) ? _0x523938(404) : "light");
}
function langNext() {
  try {
    localStorage.setItem("gymawi_lang", LANG === "en" ? "ar" : "en");
  } catch (_0x5d2768) {}
  location.reload();
}
var AR = /[\u0600-\u06FF]/;
var TRS = null;
function trText(_s) {
  if (typeof _s !== "string" || !AR.test(_s)) {
    return _s;
  }
  /* whole-word only: a dictionary key may not match inside a longer Arabic word
     (تمار inside تمارين was turning "تمرين" into "DATESين"). */
  if (!window.__TRW || window.__TRW.n !== TRD.length) {
    var _k = [];
    var _m = {};
    var _i;
    for (_i = 0; _i < TRD.length; _i++) {
      var _p = TRD[_i];
      if (!_p || !_p[0] || !_p[1]) {
        continue;
      }
      if (!AR.test(_p[0])) {
        continue;
      }
      if (/[\u0600-\u06FF]/.test(_p[1])) {
        continue;
      }
      _m[_p[0]] = _p[1];
      _k.push(_p[0]);
    }
    _k.sort(function (a, b) {
      return b.length - a.length;
    });
    function _esc(x) {
      return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    window.__TRW = {
      n: TRD.length,
      map: _m,
      re: new RegExp("(^|[^\\u0600-\\u06FF])(" + _k.map(_esc).join("|") + ")(?![\\u0600-\\u06FF])", "g")
    };
  }
  var W = window.__TRW;
  return _s.replace(W.re, function (_all, _pre, _hit) {
    return _pre + (W.map[_hit] || _hit);
  });
}
function deepTr(_0x5a59b7) {
  var _0x216125 = _0x19e857;
  if (typeof _0x5a59b7 === _0x216125(315)) {
    return trText(_0x5a59b7);
  }
  if (Array[_0x216125(751)](_0x5a59b7)) {
    for (var _0x586c47 = 0; _0x586c47 < _0x5a59b7[_0x216125(480)]; _0x586c47++) {
      _0x5a59b7[_0x586c47] = deepTr(_0x5a59b7[_0x586c47]);
    }
    return _0x5a59b7;
  }
  if (_0x5a59b7 && typeof _0x5a59b7 === _0x216125(497)) {
    for (var _0x79e3ee in _0x5a59b7) {
      _0x5a59b7[_0x79e3ee] = deepTr(_0x5a59b7[_0x79e3ee]);
    }
  }
  return _0x5a59b7;
}
function trNode(_0x31116d) {
  var scope = _0x31116d.nodeType === 3 ? _0x31116d.parentElement : _0x31116d;
  if (scope && scope.closest && scope.closest("[data-pump-verbatim]")) return;
  var _0x354ae0 = _0x19e857;
  if (_0x31116d[_0x354ae0(534)] === 3) {
    var _0x9db3a6 = trText(_0x31116d[_0x354ae0(460)]);
    if (_0x9db3a6 !== _0x31116d[_0x354ae0(460)]) {
      _0x31116d[_0x354ae0(460)] = _0x9db3a6;
    }
  } else if (_0x31116d[_0x354ae0(534)] === 1 && _0x31116d.hasAttribute) {
    [_0x354ae0(714), _0x354ae0(592)][_0x354ae0(326)](function (_0x450649) {
      var _0x536d6d = _0x354ae0;
      if (_0x31116d.hasAttribute(_0x450649)) {
        var _0x4d547b = _0x31116d[_0x536d6d(389)](_0x450649);
        var _0x37d748 = trText(_0x4d547b);
        if (_0x37d748 !== _0x4d547b) {
          _0x31116d[_0x536d6d(574)](_0x450649, _0x37d748);
        }
      }
    });
  }
}
function trTree(_0x180f8c) {
  var _0x8a77da = _0x19e857;
  trNode(_0x180f8c);
  var _0x456af2 = document[_0x8a77da(446)](_0x180f8c, 5, {
    acceptNode: function (_0x370a49) {
      var _0x18d7c3 = _0x8a77da;
      if (_0x370a49[_0x18d7c3(534)] === 1 && (_0x370a49[_0x18d7c3(526)] === "SCRIPT" || _0x370a49[_0x18d7c3(526)] === _0x18d7c3(305))) {
        return 2;
      } else {
        return 1;
      }
    }
  });
  while (_0x456af2[_0x8a77da(345)]()) {
    trNode(_0x456af2.currentNode);
  }
}
function enInit() {
  var _0x5e50a9 = _0x19e857;
  if (LANG !== "en") {
    return;
  }
  var _0x52db36 = document[_0x5e50a9(688)];
  _0x52db36[_0x5e50a9(344)] = "en";
  _0x52db36.dir = _0x5e50a9(450);
  [F, S, EXD, EX, PRG, REC, QS, GN, SYS, LIB][_0x5e50a9(326)](deepTr);
  if (typeof RPX === _0x5e50a9(624)) {
    RP = RPX();
  }
  trTree(document[_0x5e50a9(425)]);
  new MutationObserver(function (_0x42fa4f) {
    var _0x1eb43b = _0x5e50a9;
    _0x42fa4f[_0x1eb43b(326)](function (_0x16ba2d) {
      var _0xaf2b37 = _0x1eb43b;
      if (_0x16ba2d[_0xaf2b37(263)] === _0xaf2b37(726)) {
        trNode(_0x16ba2d[_0xaf2b37(282)]);
      } else {
        _0x16ba2d.addedNodes.forEach(trTree);
      }
    });
  })[_0x5e50a9(518)](document[_0x5e50a9(425)], {
    childList: true,
    subtree: true,
    characterData: true
  });
  document[_0x5e50a9(553)] = "Gymawi – By Mohamed Elmasry";
  var _0x20b408 = $(_0x5e50a9(335));
  if (_0x20b408) {
    _0x20b408[_0x5e50a9(715)] = "AR";
  }
}
function exDraw2() {
  /* v140: مفيش رسم للمكتبة قبل ما حد يفتحها (v139-lib-lazy.js بيعلّم العلم وينادي) */
  if (!window.__pumpLibDrawn) return;
  var _0x573a4b = _0x19e857;
  $(_0x573a4b(668))[_0x573a4b(363)] = EX.map(function (_0x119c9d, _0x2a8dd6) {
    var _0x4fdaf3 = _0x573a4b;
    return _0x4fdaf3(406) + _0x119c9d[0] + _0x4fdaf3(661) + _0x119c9d[1] + _0x4fdaf3(262) + _0x2a8dd6 + "\" role=\"img\" aria-label=\"" + _0x119c9d[0] + _0x4fdaf3(764) + _0x119c9d[0] + "\">" + P(_0x119c9d[3], 0, _0x119c9d[2]) + P(_0x119c9d[4], 140, _0x119c9d[2]) + _0x4fdaf3(599) + _0x119c9d[5] + "</p>" + _0x4fdaf3(544);
  })[_0x573a4b(513)]("");
  [].forEach[_0x573a4b(748)](document[_0x573a4b(408)](_0x573a4b(629)), function (_0x445550) {
    var _0x428313 = _0x573a4b;
    var _0x390270 = EX[+_0x445550[_0x428313(323)].i];
    zEx(_0x445550, 0);
  });
  anStart();
}
var MAPX = {
  bench: 0,
  incdb: 1,
  squat: 2,
  dead: 3,
  rdl: 4,
  row: 5,
  ohp: 6,
  curl: 7,
  tri: 8
};
function anStart() {
  var _0x4193d2 = _0x19e857;
  if (window.AN) {
    return;
  }
  var _0x43e157 = Date[_0x4193d2(512)]();
  window.AN = setInterval(function () {
    var _0x17b629 = _0x4193d2;
    if (document[_0x17b629(393)]) {
      return;
    }
    var _0x48ff27 = Date[_0x17b629(512)]() - _0x43e157;
    [][_0x17b629(326)][_0x17b629(748)](document.querySelectorAll("svg.an"), function (_0x9ccbb2) {
      var _0x1830cf = _0x17b629;
      var bounds = _0x9ccbb2.getBoundingClientRect();
      if (!bounds.width || !bounds.height || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      var index = Number(_0x9ccbb2.dataset.i);
      if (EX[index] && EXK[index]) zEx(_0x9ccbb2, zEase(_0x48ff27, EXK[index]));
    });
  }, 70);
}
var LV = ["", _0x19e857(459), _0x19e857(467), _0x19e857(355)];
var LIB = [[_0x19e857(294), [[_0x19e857(663), [[_0x19e857(622), _0x19e857(786), 2], [_0x19e857(782), _0x19e857(370), 2], ["بنش بريس منحدر", "الصدر السفلي + التراي", 3], [_0x19e857(768), "التراي + الصدر الداخلي", 2]]], [_0x19e857(533), [[_0x19e857(547), _0x19e857(675), 1], ["ضغط دمبل مائل", "الصدر العلوي + الكتف الأمامي", 1], [_0x19e857(761), "الصدر السفلي", 2], [_0x19e857(394), _0x19e857(675), 1], [_0x19e857(415), _0x19e857(294), 1], ["فلاي دمبل مائل", "الصدر العلوي", 2], ["بلوفر بالدمبل", _0x19e857(309), 2], [_0x19e857(348), "الصدر الداخلي + التراي", 2]]]]], ["الضهر", [[_0x19e857(663), [[_0x19e857(303), _0x19e857(377), 3], ["تجديف بالبار", _0x19e857(274), 2], [_0x19e857(423), _0x19e857(312), 2], [_0x19e857(440), _0x19e857(525), 3], ["شراغز بالبار", _0x19e857(520), 1], ["جود مورنينج", _0x19e857(356), 3]]], ["بالدمبل", [[_0x19e857(405), _0x19e857(420), 1], [_0x19e857(542), _0x19e857(598), 1], [_0x19e857(395), "منتصف الضهر + اللاتس", 2], [_0x19e857(577), _0x19e857(520), 1], [_0x19e857(320), _0x19e857(306), 1]]]]], [_0x19e857(390), [["بالبار", [[_0x19e857(776), "الكتف الأمامي + الكتف الجانبي + التراي", 2], [_0x19e857(491), "الكتف الأمامي + الكتف الجانبي", 2], [_0x19e857(461), _0x19e857(566), 2], [_0x19e857(292), _0x19e857(297), 3]]], ["بالدمبل", [[_0x19e857(424), _0x19e857(490), 1], [_0x19e857(676), "الكتف الأمامي + الكتف الجانبي", 2], [_0x19e857(554), _0x19e857(297), 1], ["رفرفة أمامية", _0x19e857(730), 1], [_0x19e857(788), _0x19e857(573), 1]]]]], [_0x19e857(679), [[_0x19e857(663), [[_0x19e857(737), "الباي", 1], ["كيرل بار EZ", "الباي + الساعد", 1], ["كيرل بار بقبضة واسعة", _0x19e857(510), 2], [_0x19e857(519), _0x19e857(487), 2], [_0x19e857(433), _0x19e857(665), 2]]], [_0x19e857(533), [["كيرل دمبل واقف", _0x19e857(679), 1], [_0x19e857(635), _0x19e857(679), 1], [_0x19e857(560), _0x19e857(487), 2], ["هامر كيرل", "الباي العميق + الساعد", 1], [_0x19e857(430), "الباي", 1]]]]], ["التراي", [["بالبار", [[_0x19e857(376), _0x19e857(330), 2], [_0x19e857(727), _0x19e857(575), 2], [_0x19e857(768), "التراي + الصدر الداخلي", 2]]], [_0x19e857(533), [["تراي أوفر هيد بدمبل", _0x19e857(575), 1], ["كيك باك", _0x19e857(330), 1], [_0x19e857(462), _0x19e857(330), 1], [_0x19e857(561), "التراي + الصدر الداخلي", 2]]]]], ["الفخذ الأمامي والمؤخرة", [[_0x19e857(663), [["سكوات خلفي", _0x19e857(492), 2], ["سكوات أمامي", _0x19e857(454), 3], [_0x19e857(515), "الفخذ الأمامي + المؤخرة", 2], [_0x19e857(596), _0x19e857(700), 2]]], ["بالدمبل", [[_0x19e857(453), _0x19e857(532), 1], ["لانجز بالدمبل", _0x19e857(492), 1], [_0x19e857(275), "الفخذ الأمامي + المؤخرة", 1], [_0x19e857(349), _0x19e857(787), 1], [_0x19e857(579), _0x19e857(492), 2]]]]], ["الفخذ الخلفي", [["بالبار", [[_0x19e857(588), _0x19e857(343), 2], ["ستيف ليج ديد ليفت", _0x19e857(270), 3]]], [_0x19e857(533), [[_0x19e857(442), "الفخذ الخلفي + المؤخرة", 1], [_0x19e857(496), "الفخذ الخلفي + المؤخرة + التوازن", 2]]]]], [_0x19e857(636), [[_0x19e857(663), [[_0x19e857(396), _0x19e857(636), 1]]], [_0x19e857(533), [[_0x19e857(361), "السمانة", 1], [_0x19e857(672), "السمانة العميقة", 1]]]]], [_0x19e857(695), [[_0x19e857(663), [[_0x19e857(639), _0x19e857(314), 3], [_0x19e857(360), _0x19e857(580), 2]]], [_0x19e857(533), [[_0x19e857(399), _0x19e857(695), 1], [_0x19e857(409), _0x19e857(507), 1], [_0x19e857(583), _0x19e857(580), 1], [_0x19e857(484), _0x19e857(619), 1], ["رفع الرجل بدمبل بين القدمين", _0x19e857(350), 2]]]]], [_0x19e857(628), [[_0x19e857(663), [[_0x19e857(734), "الساعد", 1], [_0x19e857(438), _0x19e857(628), 1]]], [_0x19e857(533), [[_0x19e857(637), "الساعد", 1]]]]]];
;
var _0x166fc3 = _0x11ca;
(function (_0x3810fd, _0xa75d02) {
  var _0x40fbc0 = _0x11ca;
  var _0x1a1a02 = _0x3810fd();
  while (true) {
    try {
      var _0x563f3b = -parseInt(_0x40fbc0(571)) / 1 * (-parseInt(_0x40fbc0(620)) / 2) + parseInt(_0x40fbc0(549)) / 3 * (-parseInt(_0x40fbc0(608)) / 4) + -parseInt(_0x40fbc0(669)) / 5 + parseInt(_0x40fbc0(792)) / 6 + parseInt(_0x40fbc0(705)) / 7 + -parseInt(_0x40fbc0(859)) / 8 * (parseInt(_0x40fbc0(560)) / 9) + -parseInt(_0x40fbc0(497)) / 10 * (parseInt(_0x40fbc0(551)) / 11);
      if (_0x563f3b === _0xa75d02) {
        break;
      } else {
        _0x1a1a02.push(_0x1a1a02.shift());
      }
    } catch (_0x378843) {
      _0x1a1a02.push(_0x1a1a02.shift());
    }
  }
})(_0x4001, 267820);
function zExpand() {
  var _0x418140 = _0x11ca;
  if (window[_0x418140(586)]) {
    return;
  }
  window.ZXD = 1;
  var _0x1d8993 = null;
  function _0x39708d(_0x3039c0, _0x1013f4, _0x4f550, _0x1e9401, _0x16977c, _0x5c6397, _0x5ed472, _0x24ba5e) {
    return [_0x3039c0, _0x1013f4, _0x4f550, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, _0x24ba5e];
  }
  ZP.flyd = {
    A: [255, 0, 350, 100, 185, 1, "h"],
    B: [255, 125, 70, 100, 185, 1, "h"]
  };
  ZP[_0x418140(796)] = {
    A: [270, 0, 350, 55, 160, 3, "h"],
    B: [270, 125, 70, 55, 160, 3, "h"]
  };
  ZP[_0x418140(710)] = {
    A: [25, 180, 180, 150, 190, 0, "h"],
    B: [0, 180, 180, 180, 180, 0, "h"]
  };
  ZP.zp = {
    A: [0, 150, 0, 90, 90, 3, "h"],
    B: [0, 30, 15, 90, 90, 3, "h"]
  };
  ZP.hack = {
    A: [0, 185, 185, 180, 180, 0, "h"],
    B: [12, 185, 185, 100, 205, 0, "h"]
  };
  ZP.preach = {
    A: [10, 150, 150, 90, 180, 2, "h"],
    B: [10, 150, 10, 90, 180, 2, "h"]
  };
  ZP[_0x418140(829)] = {
    A: [350, 0, 0, 90, 180, 2, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 66, 0, [84, 4]],
    B: [350, 205, 25, 90, 180, 2, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 66, 0, [84, 4]]
  };
  ZP[_0x418140(876)] = {
    A: [15, 90, 90, 80, 100, 3, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 60, 0, [136, 112]],
    B: [-5, 200, 90, 80, 100, 3, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 60, 0, [136, 112]]
  };
  ZP[_0x418140(688)] = {
    A: [0, 90, 90, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [136, 52]],
    B: [-5, 125, 10, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [136, 52]]
  };
  ZP[_0x418140(874)] = {
    A: [5, 180, 60, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [78, 4]],
    B: [5, 180, 175, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [78, 4]]
  };
  ZP[_0x418140(848)] = {
    A: [0, 175, 175, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [138, 134]],
    B: [0, 172, 40, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [138, 134]]
  };
  ZP.csa = {
    A: [20, 40, 40, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [90, 4]],
    B: [20, 175, 175, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [90, 4]]
  };
  ZP[_0x418140(613)] = {
    A: [0, 255, 80, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [6, 70]],
    B: [0, 90, 90, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [6, 70]]
  };
  ZP[_0x418140(852)] = {
    A: [0, 180, 180, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [138, 134]],
    B: [0, 100, 235, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [138, 134]]
  };
  ZP[_0x418140(534)] = {
    A: [10, 0, 200, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [8, 134]],
    B: [10, 0, 0, 180, 180, 0, "h", 0, _0x1d8993, _0x1d8993, 0, 0, 62, 0, [8, 134]]
  };
  for (var _0x145a75 in ZP) {
    if (!ZP[_0x145a75].v) {
      ZP[_0x145a75].v = "s";
    }
  }
  var _0xaf20c0 = {
    الصدر: {
      بالبار: [[_0x418140(662), "الصدر العلوي + التراي — بيركز على أعلى الصدر", 3, _0x418140(741), _0x418140(864)], [_0x418140(817), _0x418140(679), 2, _0x418140(574), _0x418140(611)], [_0x418140(803), "الصدر — وقفة ثانية على الصدر بتشيل الاندفاع", 2, "bench", "chest"]],
      بالدمبل: [[_0x418140(749), _0x418140(626), 2, _0x418140(762), "chest"], [_0x418140(525), _0x418140(635), 1, "floorfly", _0x418140(864)]]
    },
    الضهر: {
      بالبار: [[_0x418140(699), _0x418140(695), 2, "rack", _0x418140(709)], [_0x418140(592), _0x418140(813), 2, _0x418140(576), _0x418140(632)], [_0x418140(542), _0x418140(518), 2, _0x418140(776), _0x418140(740)], [_0x418140(724), _0x418140(512), 2, _0x418140(503), _0x418140(740)]],
      بالدمبل: [[_0x418140(600), _0x418140(649), 1, _0x418140(576), _0x418140(632)], [_0x418140(642), _0x418140(556), 3, _0x418140(870), _0x418140(740)], [_0x418140(565), _0x418140(806), 2, _0x418140(694), _0x418140(740)]]
    },
    الكتف: {
      بالبار: [[_0x418140(869), _0x418140(849), 2, "ohp", _0x418140(577)], [_0x418140(627), "الكتف + الكور — من غير مساعدة الرجلين", 3, "zp", _0x418140(577)]],
      بالدمبل: [[_0x418140(785), "الكتف — بيشغل الكور وبيصلح الفرق بين الجنبين", 2, _0x418140(638), _0x418140(577)], ["ضغط كتف دمبل من الأرض (Z-Press)", _0x418140(868), 3, "zp", _0x418140(577)], [_0x418140(787), _0x418140(727), 2, "upr", "shoulder+traps"]]
    },
    الباي: {
      بالبار: [[_0x418140(610), _0x418140(701), 2, _0x418140(804), _0x418140(562)]],
      بالدمبل: [["كيرل بريتشر بالدمبل", _0x418140(763), 2, _0x418140(804), _0x418140(562)]]
    },
    التراي: {
      بالبار: [["جيه إم بريس", "التراي — بين البنش والفرنش", 3, "skull", _0x418140(547)], [_0x418140(491), _0x418140(723), 3, _0x418140(834), _0x418140(547)]],
      بالدمبل: [["تراي أوفر هيد بدمبل بذراع واحدة", _0x418140(630), 2, _0x418140(511), _0x418140(547)]]
    },
    "الفخذ الأمامي والمؤخرة": {
      بالبار: [[_0x418140(714), "الفخذ الأمامي + الكور — البار على الكوع", 3, _0x418140(862), _0x418140(505)], ["سكوات على بوكس", "الفخذ الأمامي + المؤخرة — بيعلم العمق", 2, "squat", _0x418140(505)], ["سكوات بوقفة (Paused)", "الفخذ الأمامي — وقفة تحت بتشيل الارتداد", 3, "squat", _0x418140(505)], [_0x418140(522), "الفخذ الأمامي — بيقلل الضغط على الضهر", 3, _0x418140(755), _0x418140(505)], ["لانجز عكسي بالبار", _0x418140(643), 3, "lunge", _0x418140(505)]],
      بالدمبل: [["لانجز عكسي بالدمبل", _0x418140(643), 1, _0x418140(528), _0x418140(505)], [_0x418140(759), _0x418140(742), 2, _0x418140(528), _0x418140(505)], [_0x418140(622), "الفخذ الداخلي + المؤخرة", 1, _0x418140(580), _0x418140(505)], ["هيب ثراست بالدمبل", "المؤخرة — أخف على الضهر من البار", 1, _0x418140(554), "glutes+quads"]]
    },
    البطن: {
      بالدمبل: [[_0x418140(628), _0x418140(615), 1, _0x418140(550), _0x418140(585)]]
    },
    الكابلات: {
      "كابل — ضهر": [[_0x418140(698), "اللاتس — بيركز على عرض الضهر", 1, _0x418140(829), _0x418140(740)], [_0x418140(614), _0x418140(516), 1, _0x418140(829), _0x418140(733)], [_0x418140(545), _0x418140(752), 1, _0x418140(829), _0x418140(733)], ["سيتد كيبل رو قبضة ضيقة", "منتصف الضهر", 1, _0x418140(876), "back"], [_0x418140(872), "الضهر العلوي + الكتف الخلفي", 2, _0x418140(876), "back+shoulder"], ["ستريت آرم بول داون", _0x418140(593), 2, _0x418140(533), "back"]],
      "كابل — كتف": [["فيس بول", _0x418140(680), 1, _0x418140(688), _0x418140(508)], ["سحب الكابل للذقن", "الكتف الجانبي + الترابيس", 2, "cupr", "shoulder+traps"]],
      "كابل — صدر": [[_0x418140(783), "الصدر — شد ثابت طول الحركة", 1, _0x418140(613), "chest"]],
      "كابل — دراعات": [[_0x418140(711), "التراي — الأساسي للتراي بالكابل", 1, _0x418140(874), _0x418140(547)], [_0x418140(822), _0x418140(778), 1, _0x418140(874), "triceps"], [_0x418140(780), _0x418140(811), 2, _0x418140(874), _0x418140(589)], [_0x418140(523), "التراي الطويل — بيتمدد أكتر", 2, _0x418140(534), _0x418140(547)], ["كيرل كابل بالبار", "الباي — شد ثابت طول الحركة", 1, _0x418140(848), _0x418140(562)], [_0x418140(559), "الباي + الساعد", 1, _0x418140(848), "biceps+forearm"]]
    }
  };
  Object.keys(_0xaf20c0)[_0x418140(857)](function (_0x4cc9b4) {
    var _0x5c97e7 = _0x418140;
    var _0x2cd817 = LIB[_0x5c97e7(527)](function (_0x50aac1) {
      return _0x50aac1[0] == _0x4cc9b4;
    })[0];
    if (!_0x2cd817) {
      _0x2cd817 = [_0x4cc9b4, []];
      LIB.push(_0x2cd817);
    }
    Object[_0x5c97e7(641)](_0xaf20c0[_0x4cc9b4]).forEach(function (_0x544d26) {
      var _0x52c298 = _0x5c97e7;
      var _0x1f6db9 = _0x2cd817[1][_0x52c298(527)](function (_0x468ff4) {
        return _0x468ff4[0] == _0x544d26;
      })[0];
      if (!_0x1f6db9) {
        _0x1f6db9 = [_0x544d26, []];
        _0x2cd817[1][_0x52c298(845)](_0x1f6db9);
      }
      _0xaf20c0[_0x4cc9b4][_0x544d26][_0x52c298(857)](function (_0x44f556) {
        var _0x49791e = _0x52c298;
        _0x1f6db9[1][_0x49791e(845)]([_0x44f556[0], _0x44f556[1], _0x44f556[2]]);
        ZN[_0x44f556[0]] = [_0x44f556[3], _0x44f556[4]];
      });
    });
  });
}
function zExpandM() {
  var _0x30b1d9 = _0x11ca;
  if (window.ZXM) {
    return;
  }
  window[_0x30b1d9(658)] = 1;
  ZAL[_0x30b1d9(794)] = _0x30b1d9(828);
  var _0x2773cd = null;
  function _0x10030d(_0x2a3cd8, _0x2dac71, _0x5cd8c8, _0x3bc7e0, _0x5e357c, _0x1c4f37, _0x5c3dbe, _0x671f26, _0x355e63, _0x5769ef) {
    return [_0x2a3cd8, _0x2dac71, _0x5cd8c8, _0x3bc7e0, _0x5e357c, _0x1c4f37, "h", 0, _0x2773cd, _0x2773cd, 0, 0, _0x5c3dbe, 0, _0x671f26, _0x355e63, _0x5769ef];
  }
  var _0x52c686 = [134, 0];
  ZP[_0x30b1d9(769)] = {
    A: _0x10030d(0, 255, 80, 90, 180, 2, 64, _0x52c686),
    B: _0x10030d(0, 90, 90, 90, 180, 2, 64, _0x52c686)
  };
  ZP[_0x30b1d9(704)] = {
    A: _0x10030d(0, 150, 0, 90, 180, 2, 64, _0x52c686),
    B: _0x10030d(0, 30, 15, 90, 180, 2, 64, _0x52c686)
  };
  ZP[_0x30b1d9(596)] = {
    A: _0x10030d(350, 0, 0, 90, 180, 2, 66, [84, 4]),
    B: _0x10030d(350, 205, 25, 90, 180, 2, 66, [84, 4])
  };
  ZP[_0x30b1d9(502)] = {
    A: _0x10030d(15, 90, 90, 80, 100, 3, 60, [136, 112]),
    B: _0x10030d(-5, 200, 90, 80, 100, 3, 60, [136, 112])
  };
  ZP[_0x30b1d9(500)] = {
    A: [350, 180, 100, 90, 180, 3, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 60, 0, _0x52c686, 112, 1],
    B: [350, 180, 100, 90, 90, 3, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 60, 0, _0x52c686, 112, 1]
  };
  ZP.mcurl = {
    A: [350, 180, 100, 90, 90, 3, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 60, 0, _0x52c686, 112, 1],
    B: [350, 180, 100, 90, 200, 3, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 60, 0, _0x52c686, 112, 1]
  };
  ZP.mcrunch = {
    A: _0x10030d(350, 60, 330, 90, 180, 2, 64, _0x52c686),
    B: _0x10030d(32, 60, 330, 90, 180, 2, 64, _0x52c686)
  };
  ZP.lpress_unused = {
    A: [318, 60, 60, 25, 110, 4, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 46, 0, _0x52c686, _0x2773cd, 2],
    B: [318, 60, 60, 62, 65, 4, "h", 0, _0x2773cd, _0x2773cd, 0, 0, 46, 0, _0x52c686, _0x2773cd, 2]
  };
  for (var _0x37ee38 in ZP) {
    if (!ZP[_0x37ee38].v) {
      ZP[_0x37ee38].v = "s";
    }
  }
  var _0x53908e = {
    الأجهزة: {
      "جهاز — صدر وكتف": [[_0x30b1d9(597), _0x30b1d9(584), 1, _0x30b1d9(769), "chest"], ["شولدر برس ماشين", _0x30b1d9(805), 1, _0x30b1d9(704), _0x30b1d9(577)]],
      "جهاز — ضهر": [[_0x30b1d9(682), "اللاتس — عرض الضهر", 1, _0x30b1d9(596), _0x30b1d9(740)], ["لات بول داون ماشين قبضة محايدة", "اللاتس + الباي", 1, "mlat", _0x30b1d9(733)], ["سيتد رو ماشين", _0x30b1d9(563), 1, _0x30b1d9(502), "back"]],
      "جهاز — رجل": [["ليج إكستنشن", _0x30b1d9(553), 1, _0x30b1d9(500), "quads"], [_0x30b1d9(616), _0x30b1d9(712), 1, _0x30b1d9(672), _0x30b1d9(570)], [_0x30b1d9(568), "السمانة — الركبة مفرودة", 1, _0x30b1d9(743), "calves"], ["سمانة جالس ماشين", _0x30b1d9(761), 1, _0x30b1d9(850), _0x30b1d9(661)]],
      "جهاز — بطن": [[_0x30b1d9(853), _0x30b1d9(839), 1, _0x30b1d9(758), _0x30b1d9(585)]],
      "سميث ماشين": [[_0x30b1d9(595), "الفخذ الأمامي + المؤخرة — مسار ثابت بيسهل التوازن", 1, _0x30b1d9(715), _0x30b1d9(505)], [_0x30b1d9(650), _0x30b1d9(772), 1, "bench", _0x30b1d9(864)], [_0x30b1d9(604), "الصدر العلوي", 2, _0x30b1d9(574), _0x30b1d9(864)], [_0x30b1d9(825), _0x30b1d9(757), 2, _0x30b1d9(531), _0x30b1d9(577)], [_0x30b1d9(687), "الفخذ الخلفي + المؤخرة", 2, _0x30b1d9(747), _0x30b1d9(570)], ["لانجز سميث", _0x30b1d9(742), 2, _0x30b1d9(629), _0x30b1d9(505)]]
    }
  };
  Object[_0x30b1d9(641)](_0x53908e).forEach(function (_0x153512) {
    var _0x59ed97 = _0x30b1d9;
    var _0x3407aa = LIB[_0x59ed97(527)](function (_0x2a8500) {
      return _0x2a8500[0] == _0x153512;
    })[0];
    if (!_0x3407aa) {
      _0x3407aa = [_0x153512, []];
      LIB[_0x59ed97(845)](_0x3407aa);
    }
    Object[_0x59ed97(641)](_0x53908e[_0x153512])[_0x59ed97(857)](function (_0x8c68e4) {
      var _0x54d76e = _0x59ed97;
      var _0x94c264 = _0x3407aa[1][_0x54d76e(527)](function (_0x4421e6) {
        return _0x4421e6[0] == _0x8c68e4;
      })[0];
      if (!_0x94c264) {
        _0x94c264 = [_0x8c68e4, []];
        _0x3407aa[1][_0x54d76e(845)](_0x94c264);
      }
      _0x53908e[_0x153512][_0x8c68e4][_0x54d76e(857)](function (_0x178c0f) {
        var _0x49d313 = _0x54d76e;
        _0x94c264[1][_0x49d313(845)]([_0x178c0f[0], _0x178c0f[1], _0x178c0f[2]]);
        ZN[_0x178c0f[0]] = [_0x178c0f[3], _0x178c0f[4]];
      });
    });
  });
}
function zIK(_0x3afc38, _0x4feab9, _0xe8e958, _0x54b3f8, _0x1d7567) {
  var _0x51bab6 = _0x11ca;
  var _0x4f3f54 = _0x4feab9[0] - _0x3afc38[0];
  var _0x3ae063 = _0x4feab9[1] - _0x3afc38[1];
  var _0x247fff = Math.sqrt(_0x4f3f54 * _0x4f3f54 + _0x3ae063 * _0x3ae063) || 0.01;
  var _0x236a93 = _0xe8e958 + _0x54b3f8 - 0.05;
  var _0x21d327 = Math[_0x51bab6(585)](_0xe8e958 - _0x54b3f8) + 0.05;
  var _0xaee2fb = Math[_0x51bab6(660)](_0x21d327, Math[_0x51bab6(541)](_0x236a93, _0x247fff));
  var _0x295a30 = Math[_0x51bab6(609)](_0x3ae063, _0x4f3f54);
  var _0x144016 = (_0xe8e958 * _0xe8e958 + _0xaee2fb * _0xaee2fb - _0x54b3f8 * _0x54b3f8) / (_0xe8e958 * 2 * _0xaee2fb);
  var _0x22a694 = Math.acos(Math[_0x51bab6(660)](-1, Math[_0x51bab6(541)](1, _0x144016)));
  var _0x1b0515 = [_0x3afc38[0] + Math.cos(_0x295a30 + _0x22a694 * _0x1d7567) * _0xe8e958, _0x3afc38[1] + Math[_0x51bab6(851)](_0x295a30 + _0x22a694 * _0x1d7567) * _0xe8e958];
  var _0x1845c4 = [_0x3afc38[0] + Math.cos(_0x295a30) * _0xaee2fb, _0x3afc38[1] + Math[_0x51bab6(851)](_0x295a30) * _0xaee2fb];
  return [_0x1b0515, _0x1845c4];
}
function zFrontB(_0x3df705, _0x52068f, _0x16fab0, _0x4d1a6a) {
  var _0x1386e3 = _0x11ca;
  ZK = _0x4d1a6a;
  ZLC = null;
  ZPR = _0x52068f[_0x1386e3(823)]("+")[0];
  ZRR = "";
  var _0xbf18f1 = _0x3df705[8];
  var _0xc3fe7b = _0x3df705[9];
  var _0x1775c7 = _0x3df705[10] * Math.PI / 180;
  function _0x535139(_0x3b122a, _0x5cf3e8) {
    var _0x2e8ea6 = _0x1386e3;
    return [_0xbf18f1 + _0x3b122a * Math.cos(_0x1775c7) - _0x5cf3e8 * Math.sin(_0x1775c7), _0xc3fe7b + _0x3b122a * Math[_0x2e8ea6(851)](_0x1775c7) + _0x5cf3e8 * Math[_0x2e8ea6(722)](_0x1775c7)];
  }
  var _0x5b1c60 = "";
  var _0x36134b = {};
  _0x52068f[_0x1386e3(823)]("+")[_0x1386e3(857)](function (_0x232c41) {
    _0x36134b[_0x232c41] = 1;
  });
  function _0x25b4ea(_0x8aff75) {
    if (_0x36134b[_0x8aff75]) {
      return 1;
    } else {
      return 0;
    }
  }
  var _0xb23c89 = _0x3df705[16] || "";
  var _0x3ef071 = "#42505c";
  var _0x425232 = _0x535139(0, -ZT - 3);
  var _0x2041a6 = _0x535139(-19, -ZT + 3);
  var _0x2840ce = _0x535139(19, -ZT + 3);
  var _0x5c1173 = _0x535139(0, -ZT - 14);
  var _0x3ad94b = [_0xbf18f1 - 7, _0xc3fe7b];
  var _0x21f58e = [_0xbf18f1 + 7, _0xc3fe7b];
  var _0x2fd44f = zIK(_0x3ad94b, [_0x3df705[6], _0x3df705[7]], 20, 17, _0x3df705[14]);
  var _0x2a071f = zIK(_0x21f58e, [_0x3df705[4], _0x3df705[5]], 20, 17, -_0x3df705[13]);
  var _0x1d6777 = zIK(_0x2041a6, [_0x3df705[2], _0x3df705[3]], ZA, ZB, _0x3df705[12]);
  var _0x23ae69 = zIK(_0x2840ce, [_0x3df705[0], _0x3df705[1]], ZA, ZB, -_0x3df705[11]);
  _0x5b1c60 += zGround(70);
  if (_0xb23c89[_0x1386e3(719)](_0x1386e3(814)) >= 0) {
    _0x5b1c60 += _0x1386e3(653) + (_0xbf18f1 - 22) + _0x1386e3(793) + (_0xc3fe7b - ZT - 6) + _0x1386e3(599) + (ZT + 6) + _0x1386e3(873) + _0x3ef071 + _0x1386e3(745) + (_0xbf18f1 - 26) + "\" y=\"" + (_0xc3fe7b + 6) + _0x1386e3(606) + _0x3ef071 + _0x1386e3(745) + (_0xbf18f1 - 3) + _0x1386e3(793) + (_0xc3fe7b + 14) + _0x1386e3(644) + (ZG - _0xc3fe7b - 14) + _0x1386e3(646);
  }
  if (_0xb23c89[_0x1386e3(719)](_0x1386e3(836)) >= 0) {
    _0x5b1c60 += _0x1386e3(830) + (_0x3df705[2] - 3) + _0x1386e3(790) + _0x3df705[3] + _0x1386e3(846) + (_0x3df705[0] + 3) + _0x1386e3(746) + _0x3df705[1] + _0x1386e3(530) + (_0x3df705[2] - 3) + _0x1386e3(790) + _0x3df705[3] + _0x1386e3(846) + (_0x3df705[0] + 3) + "\" y2=\"" + _0x3df705[1] + _0x1386e3(582);
  }
  if (_0xb23c89[_0x1386e3(719)]("assist") >= 0) {
    var _0x399111 = Math[_0x1386e3(660)](_0x2a071f[1][1], _0x2fd44f[1][1]) + 5;
    _0x5b1c60 += _0x1386e3(653) + (_0xbf18f1 - 20) + "\" y=\"" + _0x399111 + _0x1386e3(537) + _0x3ef071 + _0x1386e3(624) + (_0xbf18f1 - 3) + _0x1386e3(793) + (_0x399111 + 6) + "\" width=\"6\" height=\"" + Math.max(0, ZG - _0x399111 - 6) + _0x1386e3(646);
  }
  if (_0xb23c89[_0x1386e3(719)](_0x1386e3(655)) >= 0) {
    [_0x3df705[0], _0x3df705[2]][_0x1386e3(857)](function (_0x41ff5a, _0x437c89) {
      var _0x2f6b48 = _0x1386e3;
      var _0x25edc3 = _0x437c89 ? _0x3df705[3] : _0x3df705[1];
      _0x5b1c60 += _0x2f6b48(830) + (_0x41ff5a - 9) + _0x2f6b48(790) + (_0x25edc3 + 3) + _0x2f6b48(846) + (_0x41ff5a + 9) + _0x2f6b48(746) + (_0x25edc3 + 3) + _0x2f6b48(530) + (_0x41ff5a - 9) + _0x2f6b48(790) + (_0x25edc3 + 3) + "\" x2=\"" + (_0x41ff5a + 9) + _0x2f6b48(746) + (_0x25edc3 + 3) + _0x2f6b48(789) + _0x41ff5a + _0x2f6b48(790) + (_0x25edc3 + 5) + _0x2f6b48(846) + _0x41ff5a + _0x2f6b48(746) + ZG + _0x2f6b48(498);
    });
  }
  function _0x4ee898(_0x157fbb, _0x253ae9, _0x2b9b1f, _0x3ab7a2, _0x29d9f3) {
    var _0x1ff72e = _0x1386e3;
    return "<ellipse cx=\"" + zN(_0x2b9b1f[0] + _0x3ab7a2 * 2) + "\" cy=\"" + zN(_0x2b9b1f[1] + 1) + "\" rx=\"7.5\" ry=\"3.6\" fill=\"#e9e9e6\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/>" + zTap(_0x253ae9, _0x2b9b1f, 11, 8.4, ZM[_0x1ff72e(827)], null, 1.2) + zMA(_0x253ae9, _0x2b9b1f, 0.3, 0.7, 7, [0, 0], 0, _0x25b4ea(_0x1ff72e(661)), _0x1ff72e(661)) + zTap(_0x157fbb, _0x253ae9, 15, 11.6, ZM[_0x1ff72e(827)], null, 1.2) + zMA(_0x157fbb, _0x253ae9, 0.55, 0.9, 7.4, [_0x3ab7a2 * -1, 0], 2, _0x25b4ea(_0x1ff72e(654)), _0x1ff72e(654)) + zMA(_0x157fbb, _0x253ae9, 0.5, 0.8, 5.4, [_0x3ab7a2 * -1, 0], -5, _0x25b4ea("adductors"), _0x1ff72e(794)) + zTap(_0x157fbb, zMid(_0x157fbb, _0x253ae9, 0.24), 16.6, 14.4, ZC.st, ZC[_0x1ff72e(843)], 1.3);
  }
  _0x5b1c60 += _0x4ee898(_0x3ad94b, _0x2fd44f[0], _0x2fd44f[1], -1) + _0x4ee898(_0x21f58e, _0x2a071f[0], _0x2a071f[1], 1);
  var _0x4084ec = _0x535139(0, 0);
  var _0x201fc8 = _0x535139(0, -ZT + 3);
  _0x5b1c60 += zTap(_0x4084ec, _0x201fc8, 34, 40, ZM[_0x1386e3(827)], null, 1.3);
  if (_0xb23c89[_0x1386e3(719)](_0x1386e3(877)) >= 0) {
    _0x5b1c60 += zMA(_0x535139(-17, -ZT * 0.15), _0x535139(-19, -ZT * 0.8), 0.5, 0.95, 6, [0, 0], 0, _0x25b4ea(_0x1386e3(740)), _0x1386e3(740)) + zMA(_0x535139(17, -ZT * 0.15), _0x535139(19, -ZT * 0.8), 0.5, 0.95, 6, [0, 0], 0, _0x25b4ea(_0x1386e3(740)), _0x1386e3(740));
  }
  _0x5b1c60 += zMA(_0x535139(-18, -ZT * 0.74), _0x535139(-1, -ZT * 0.74), 0.5, 0.96, 6.4, [0, 0], 0, _0x25b4ea("chest"), _0x1386e3(864)) + zMA(_0x535139(1, -ZT * 0.74), _0x535139(18, -ZT * 0.74), 0.5, 0.96, 6.4, [0, 0], 0, _0x25b4ea(_0x1386e3(864)), _0x1386e3(864));
  [0.3, 0.5, 0.7][_0x1386e3(857)](function (_0x393982) {
    var _0x1d4bb4 = _0x1386e3;
    var _0x53a5bb = -ZT * _0x393982 * 0.8;
    _0x5b1c60 += zMA(_0x535139(-8, -ZT * 0.05 + _0x53a5bb * 0.9), _0x535139(-1, -ZT * 0.05 + _0x53a5bb * 0.9), 0.5, 0.92, 3, [0, 0], 0, _0x25b4ea(_0x1d4bb4(585)), _0x1d4bb4(585)) + zMA(_0x535139(1, -ZT * 0.05 + _0x53a5bb * 0.9), _0x535139(8, -ZT * 0.05 + _0x53a5bb * 0.9), 0.5, 0.92, 3, [0, 0], 0, _0x25b4ea(_0x1d4bb4(585)), _0x1d4bb4(585));
  });
  _0x5b1c60 += zMA(_0x535139(-16, -ZT * 0.15), _0x535139(-14, -ZT * 0.62), 0.5, 0.9, 3.6, [0, 0], 0, _0x25b4ea(_0x1386e3(585)), "abs") + zMA(_0x535139(16, -ZT * 0.15), _0x535139(14, -ZT * 0.62), 0.5, 0.9, 3.6, [0, 0], 0, _0x25b4ea(_0x1386e3(585)), _0x1386e3(585));
  _0x5b1c60 += zTap(_0x4084ec, _0x535139(0, -ZT * 0.12), 36, 35, ZC.st, null, 1.2);
  _0x5b1c60 += zMA(_0x3ad94b, [_0x3ad94b[0] - 4, _0x3ad94b[1] + 8], 0.5, 1, 7.2, [0, 0], 0, _0x25b4ea(_0x1386e3(748)), _0x1386e3(748)) + zMA(_0x21f58e, [_0x21f58e[0] + 4, _0x21f58e[1] + 8], 0.5, 1, 7.2, [0, 0], 0, _0x25b4ea(_0x1386e3(748)), _0x1386e3(748));
  _0x5b1c60 += zMA(_0x2041a6, _0x425232, 0.5, 1, 6.6, [0, 0], 0, _0x25b4ea(_0x1386e3(777)), "traps") + zMA(_0x425232, _0x2840ce, 0.5, 1, 6.6, [0, 0], 0, _0x25b4ea(_0x1386e3(777)), _0x1386e3(777));
  function _0x1785fc(_0x34cbdb, _0x12a654, _0x53e2d9, _0x49bdb2) {
    var _0x59c0af = _0x1386e3;
    return zTap(_0x34cbdb, _0x12a654, 11, 9, ZM.base, null, 1.2) + zTap(_0x12a654, _0x53e2d9, 9.4, 7.4, ZM.base, null, 1.2) + zMA(_0x34cbdb, _0x12a654, 0.55, 0.8, 5.2, [0, 0], 0, _0x25b4ea(_0x59c0af(562)), _0x59c0af(562)) + zMA(_0x12a654, _0x53e2d9, 0.4, 0.7, 4.6, [0, 0], 0, _0x25b4ea(_0x59c0af(587)), _0x59c0af(587)) + _0x59c0af(840) + zN(_0x53e2d9[0]) + _0x59c0af(499) + zN(_0x53e2d9[1]) + _0x59c0af(618) + ZM.ol + _0x59c0af(875);
  }
  _0x5b1c60 += _0x1785fc(_0x2041a6, _0x1d6777[0], _0x1d6777[1], -1) + _0x1785fc(_0x2840ce, _0x23ae69[0], _0x23ae69[1], 1);
  _0x5b1c60 += zMA(_0x2041a6, _0x1d6777[0], 0.12, 0.4, 8.6, [0, 0], 0, _0x25b4ea("shoulder"), _0x1386e3(577)) + zMA(_0x2840ce, _0x23ae69[0], 0.12, 0.4, 8.6, [0, 0], 0, _0x25b4ea(_0x1386e3(577)), _0x1386e3(577));
  _0x5b1c60 += zMA(_0x2041a6, _0x1d6777[0], 0.7, 0.4, 5, [0, 0], 0, _0x25b4ea("triceps"), _0x1386e3(547)) + zMA(_0x2840ce, _0x23ae69[0], 0.7, 0.4, 5, [0, 0], 0, _0x25b4ea(_0x1386e3(547)), "triceps");
  _0x5b1c60 += zTap(_0x425232, _0x535139(0, -ZT - 8), 8, 8, "#c9beb4", null, 1.3);
  _0x5b1c60 += ZRR;
  return _0x5b1c60 + zFHead(_0x5c1173) + zFEq(_0x3df705, _0x16fab0, _0x23ae69[1], _0x1d6777[1], _0x2a071f[1], _0x5b1c60) + zLabel();
}
function zFHead(_0x4c49c3) {
  var _0x50e3e1 = _0x11ca;
  var _0x156b62 = _0x50e3e1(840) + zN(_0x4c49c3[0]) + _0x50e3e1(499) + zN(_0x4c49c3[1]) + _0x50e3e1(605) + ZC.hr + _0x50e3e1(847) + zN(_0x4c49c3[0]) + _0x50e3e1(499) + zN(_0x4c49c3[1] + 1.8) + _0x50e3e1(602) + ZC.sk + _0x50e3e1(612);
  _0x156b62 += "<circle cx=\"" + zN(_0x4c49c3[0] - 3.4) + "\" cy=\"" + zN(_0x4c49c3[1] + 0.5) + "\" r=\"1.3\" fill=\"var(--ink)\"/><circle cx=\"" + zN(_0x4c49c3[0] + 3.4) + _0x50e3e1(499) + zN(_0x4c49c3[1] + 0.5) + "\" r=\"1.3\" fill=\"var(--ink)\"/><path d=\"M" + zN(_0x4c49c3[0] - 3) + " " + zN(_0x4c49c3[1] + 6) + " Q" + zN(_0x4c49c3[0]) + " " + zN(_0x4c49c3[1] + 7.5) + " " + zN(_0x4c49c3[0] + 3) + " " + zN(_0x4c49c3[1] + 6) + "\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1\"/><path d=\"M" + zN(_0x4c49c3[0] - 9) + " " + zN(_0x4c49c3[1] - 1) + " C" + zN(_0x4c49c3[0] - 8) + " " + zN(_0x4c49c3[1] - 10) + " " + zN(_0x4c49c3[0] + 8) + " " + zN(_0x4c49c3[1] - 10) + " " + zN(_0x4c49c3[0] + 9) + " " + zN(_0x4c49c3[1] - 1) + " C" + zN(_0x4c49c3[0] + 5) + " " + zN(_0x4c49c3[1] - 5) + " " + zN(_0x4c49c3[0] - 5) + " " + zN(_0x4c49c3[1] - 5) + " " + zN(_0x4c49c3[0] - 9) + " " + zN(_0x4c49c3[1] - 1) + "\" fill=\"" + ZC.hr + _0x50e3e1(668);
  return _0x156b62;
}
function zFEq(_0x3d44d5, _0x5e7996, _0x5d62f8, _0x43b45b, _0x445dd9, _0x29219e) {
  var _0x19fb6f = _0x11ca;
  var _0x19ca7f = "";
  var _0x16c52e = _0x3d44d5[15] || [];
  var _0x522159;
  var _0x10d989 = [_0x5d62f8, _0x43b45b];
  if (_0x5e7996 == "d") {
    _0x19ca7f += zPlate([zN(_0x5d62f8[0]), zN(_0x5d62f8[1])], "d");
    if (_0x3d44d5[2] != _0x3d44d5[0] || _0x3d44d5[3] != _0x3d44d5[1]) {
      _0x19ca7f += zPlate([zN(_0x43b45b[0]), zN(_0x43b45b[1])], "d");
    }
  } else if (_0x5e7996 == "c" || _0x5e7996 == "cf") {
    var _0x210ae2 = _0x5e7996 == "cf" ? [_0x445dd9] : [_0x5d62f8];
    if (_0x3d44d5[16] && _0x3d44d5[16].indexOf(_0x19fb6f(631)) >= 0 && _0x5e7996 == "c") {
      _0x210ae2 = [_0x5d62f8];
    }
    _0x210ae2[_0x19fb6f(857)](function (_0x179934, _0x3d4797) {
      var _0x539fc4 = _0x19fb6f;
      var _0x2b47d6 = _0x16c52e[_0x3d4797] || _0x16c52e[0] || [128, 6];
      _0x19ca7f += "<line x1=\"" + _0x2b47d6[0] + _0x539fc4(790) + _0x2b47d6[1] + _0x539fc4(846) + _0x2b47d6[0] + _0x539fc4(746) + ZG + _0x539fc4(784) + _0x2b47d6[0] + "\" y1=\"" + _0x2b47d6[1] + _0x539fc4(846) + zN(_0x179934[0]) + _0x539fc4(746) + zN(_0x179934[1]) + "\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><circle cx=\"" + _0x2b47d6[0] + _0x539fc4(499) + _0x2b47d6[1] + _0x539fc4(697) + zN(_0x179934[0] - 4) + _0x539fc4(793) + zN(_0x179934[1] - 2.4) + _0x539fc4(718);
    });
    if (_0x5e7996 == "c" && _0x16c52e[1]) {
      var _0xb85c9b = _0x16c52e[1];
      _0x19ca7f += _0x19fb6f(830) + _0xb85c9b[0] + _0x19fb6f(790) + _0xb85c9b[1] + _0x19fb6f(846) + _0xb85c9b[0] + _0x19fb6f(746) + ZG + _0x19fb6f(784) + _0xb85c9b[0] + _0x19fb6f(790) + _0xb85c9b[1] + _0x19fb6f(846) + zN(_0x43b45b[0]) + _0x19fb6f(746) + zN(_0x43b45b[1]) + _0x19fb6f(730) + _0xb85c9b[0] + _0x19fb6f(499) + _0xb85c9b[1] + _0x19fb6f(539);
    }
  } else if (_0x5e7996 == "m") {
    _0x10d989[_0x19fb6f(857)](function (_0x378eb0) {
      var _0x13f4f4 = _0x19fb6f;
      _0x19ca7f += "<rect x=\"" + zN(_0x378eb0[0] - 3.2) + _0x13f4f4(793) + zN(_0x378eb0[1] - 8) + "\" width=\"6.4\" height=\"16\" rx=\"3.2\" fill=\"#42505c\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/>";
    });
  }
  return _0x19ca7f;
}
function zExpandF() {
  var _0x2b1d63 = _0x11ca;
  if (window[_0x2b1d63(708)]) {
    return;
  }
  window[_0x2b1d63(708)] = 1;
  var _0x403df9 = null;
  function _0x19f751(_0x2b1560, _0x7c5920, _0x2a8933, _0x16eb4a, _0x4e528a, _0xf1dd7d, _0x36627f, _0x3e5693, _0x45ec01, _0x4bf10b) {
    _0x4bf10b = _0x4bf10b || [1, 1, 1, 1];
    return [_0x2b1560[0], _0x2b1560[1], _0x7c5920[0], _0x7c5920[1], _0x2a8933[0], _0x2a8933[1], _0x16eb4a[0], _0x16eb4a[1], _0x4e528a, _0xf1dd7d, _0x36627f || 0, _0x4bf10b[0], _0x4bf10b[1], _0x4bf10b[2], _0x4bf10b[3], _0x3e5693, _0x45ec01 || ""];
  }
  var _0x3aac6c = [84, 136];
  var _0x49899c = [56, 136];
  ZP.cfhl = {
    v: "F",
    A: _0x19f751([124, 52], [16, 52], _0x3aac6c, _0x49899c, 70, 100, 0, [[130, 6], [10, 6]]),
    B: _0x19f751([73, 96], [67, 96], _0x3aac6c, _0x49899c, 70, 100, 0, [[130, 6], [10, 6]])
  };
  ZP.cflh = {
    v: "F",
    A: _0x19f751([118, 106], [22, 106], _0x3aac6c, _0x49899c, 70, 100, 0, [[132, 134], [8, 134]]),
    B: _0x19f751([73, 60], [67, 60], _0x3aac6c, _0x49899c, 70, 100, 0, [[132, 134], [8, 134]])
  };
  ZP.cfm = {
    v: "F",
    A: _0x19f751([124, 70], [16, 70], _0x3aac6c, _0x49899c, 70, 100, 0, [[134, 72], [6, 72]]),
    B: _0x19f751([73, 72], [67, 72], _0x3aac6c, _0x49899c, 70, 100, 0, [[134, 72], [6, 72]])
  };
  ZP[_0x2b1d63(693)] = {
    v: "F",
    A: _0x19f751([120, 70], [20, 70], _0x3aac6c, _0x49899c, 70, 100, 0, _0x403df9, _0x2b1d63(814)),
    B: _0x19f751([79, 72], [61, 72], _0x3aac6c, _0x49899c, 70, 100, 0, _0x403df9, _0x2b1d63(814))
  };
  ZP[_0x2b1d63(656)] = {
    v: "F",
    A: _0x19f751([93, 100], [48, 100], _0x3aac6c, _0x49899c, 70, 100, 0, [[8, 136]]),
    B: _0x19f751([126, 64], [48, 100], _0x3aac6c, _0x49899c, 70, 100, 0, [[8, 136]])
  };
  ZP[_0x2b1d63(543)] = {
    v: "F",
    A: _0x19f751([96, 96], [44, 96], _0x3aac6c, _0x49899c, 70, 100, 0, _0x403df9, _0x2b1d63(814)),
    B: _0x19f751([122, 62], [18, 62], _0x3aac6c, _0x49899c, 70, 100, 0, _0x403df9, _0x2b1d63(814))
  };
  ZP.abdm = {
    v: "F",
    A: _0x19f751([96, 104], [44, 104], [86, 138], [54, 138], 70, 112, 0, _0x403df9, _0x2b1d63(814)),
    B: _0x19f751([96, 104], [44, 104], [108, 138], [32, 138], 70, 112, 0, _0x403df9, _0x2b1d63(814))
  };
  ZP[_0x2b1d63(621)] = {
    v: "F",
    A: _0x19f751([96, 104], [44, 104], [108, 138], [32, 138], 70, 112, 0, _0x403df9, _0x2b1d63(814)),
    B: _0x19f751([96, 104], [44, 104], [86, 138], [54, 138], 70, 112, 0, _0x403df9, _0x2b1d63(814))
  };
  ZP[_0x2b1d63(676)] = {
    v: "F",
    A: _0x19f751([90, 100], [50, 100], [84, 136], _0x49899c, 70, 100, 0, [[8, 138]]),
    B: _0x19f751([90, 100], [50, 100], [112, 116], _0x49899c, 70, 100, 0, [[8, 138]])
  };
  ZP[_0x2b1d63(707)] = {
    v: "F",
    A: _0x19f751([70, 82], [70, 82], [88, 136], [52, 136], 70, 100, 0),
    B: _0x19f751([70, 90], [70, 90], [110, 136], [44, 136], 84, 108, 0)
  };
  ZP[_0x2b1d63(540)] = {
    v: "F",
    A: _0x19f751([104, 32], [104, 32], [88, 136], [52, 136], 70, 100, 10, [[128, 6]]),
    B: _0x19f751([42, 116], [42, 116], [88, 136], [52, 136], 70, 100, -14, [[128, 6]])
  };
  ZP.rwch = {
    v: "F",
    A: _0x19f751([42, 116], [42, 116], [88, 136], [52, 136], 70, 100, -14, [[10, 136]]),
    B: _0x19f751([104, 32], [104, 32], [88, 136], [52, 136], 70, 100, 10, [[10, 136]])
  };
  ZP.apu = {
    v: "F",
    A: _0x19f751([86, 18], [54, 18], [80, 127], [60, 127], 70, 93, 0, _0x403df9, _0x2b1d63(818)),
    B: _0x19f751([86, 18], [54, 18], [80, 94], [60, 94], 70, 62, 0, _0x403df9, "bar+assist+lat")
  };
  ZP[_0x2b1d63(754)] = {
    v: "F",
    A: _0x19f751([92, 70], [48, 70], [75, 100], [65, 100], 70, 66, 0, _0x403df9, _0x2b1d63(655)),
    B: _0x19f751([92, 70], [48, 70], [75, 120], [65, 120], 70, 88, 0, _0x403df9, _0x2b1d63(655))
  };
  for (var _0x45e019 in ZP) {
    if (!ZP[_0x45e019].v) {
      ZP[_0x45e019].v = "s";
    }
  }
  var _0x5b50ea = {
    الصدر: {
      كابل: [["كيبل فلاي من فوق لتحت", "الصدر السفلي — بيركز على أسفل الصدر", 2, _0x2b1d63(651), _0x2b1d63(864)], ["كيبل فلاي من تحت لفوق", _0x2b1d63(583), 2, _0x2b1d63(678), "chest"], [_0x2b1d63(703), "الصدر — شد ثابت في المنتصف", 2, _0x2b1d63(774), "chest"]],
      جهاز: [[_0x2b1d63(575), _0x2b1d63(572), 1, _0x2b1d63(693), _0x2b1d63(864)]]
    },
    الكتف: {
      كابل: [["رفرفة جانبية كابل بذراع واحدة", "الكتف الجانبي — شد ثابت طول الحركة", 2, "clat", _0x2b1d63(577)]],
      جهاز: [[_0x2b1d63(558), "الكتف الجانبي — مسار ثابت", 1, _0x2b1d63(543), _0x2b1d63(577)]]
    },
    "الفخذ الأمامي والمؤخرة": {
      جهاز: [["هيب أبداكشن ماشين", _0x2b1d63(514), 1, _0x2b1d63(764), _0x2b1d63(748)], ["هيب أدداكشن ماشين", "الفخذ الداخلي", 1, _0x2b1d63(621), _0x2b1d63(794)]],
      كابل: [[_0x2b1d63(648), _0x2b1d63(765), 2, _0x2b1d63(676), _0x2b1d63(748)]],
      بالدمبل: [[_0x2b1d63(770), _0x2b1d63(782), 2, _0x2b1d63(707), "quads+glutes"]]
    },
    البطن: {
      كابل: [[_0x2b1d63(538), _0x2b1d63(881), 2, "wch", _0x2b1d63(585)], [_0x2b1d63(623), _0x2b1d63(881), 2, "rwch", "abs"]]
    },
    الضهر: {
      جهاز: [[_0x2b1d63(720), _0x2b1d63(569), 1, _0x2b1d63(736), _0x2b1d63(733)]]
    },
    التراي: {
      جهاز: [[_0x2b1d63(532), _0x2b1d63(691), 1, "dip", _0x2b1d63(611)]]
    }
  };
  Object.keys(_0x5b50ea)[_0x2b1d63(857)](function (_0x1ab373) {
    var _0x5a7488 = _0x2b1d63;
    var _0x61391d = LIB.filter(function (_0x40f036) {
      return _0x40f036[0] == _0x1ab373;
    })[0];
    if (!_0x61391d) {
      _0x61391d = [_0x1ab373, []];
      LIB[_0x5a7488(845)](_0x61391d);
    }
    Object[_0x5a7488(641)](_0x5b50ea[_0x1ab373])[_0x5a7488(857)](function (_0x8dafa1) {
      var _0x4a8750 = _0x5a7488;
      var _0x59a437 = _0x61391d[1][_0x4a8750(527)](function (_0x214837) {
        return _0x214837[0] == _0x8dafa1;
      })[0];
      if (!_0x59a437) {
        _0x59a437 = [_0x8dafa1, []];
        _0x61391d[1][_0x4a8750(845)](_0x59a437);
      }
      _0x5b50ea[_0x1ab373][_0x8dafa1].forEach(function (_0x1b1885) {
        var _0x22d3a0 = _0x4a8750;
        _0x59a437[1][_0x22d3a0(845)]([_0x1b1885[0], _0x1b1885[1], _0x1b1885[2]]);
        ZN[_0x1b1885[0]] = [_0x1b1885[3], _0x1b1885[4]];
      });
    });
  });
}
function zRegroup() {
  var _0x1789bc = _0x11ca;
  if (window[_0x1789bc(842)]) {
    return;
  }
  window[_0x1789bc(842)] = 1;
  var _0x1559ba = {
    chest: _0x1789bc(878),
    back: _0x1789bc(566),
    traps: "الضهر",
    shoulder: _0x1789bc(588),
    biceps: _0x1789bc(666),
    triceps: _0x1789bc(535),
    quads: "الفخذ الأمامي والمؤخرة",
    glutes: _0x1789bc(495),
    ham: "الفخذ الخلفي",
    calves: _0x1789bc(673),
    abs: _0x1789bc(671),
    forearm: _0x1789bc(652)
  };
  var _0x830080 = ["بالبار", "بالدمبل", "كابل", _0x1789bc(808), "سميث ماشين"];
  var _0x1c8f26 = LIB[_0x1789bc(527)](function (_0x2e3848) {
    var _0x3e4eea = _0x1789bc;
    return _0x2e3848[0] != _0x3e4eea(798) && _0x2e3848[0] != _0x3e4eea(513);
  });
  var _0x22024c = LIB.filter(function (_0x2108c4) {
    var _0x1ba0bd = _0x1789bc;
    return _0x2108c4[0] == _0x1ba0bd(798) || _0x2108c4[0] == _0x1ba0bd(513);
  });
  function _0x157ccb(_0x16f567) {
    var _0x3fa0c2 = _0x1789bc;
    if (_0x16f567[_0x3fa0c2(719)](_0x3fa0c2(509)) == 0) {
      return "كابل";
    } else if (_0x16f567[_0x3fa0c2(719)](_0x3fa0c2(808)) == 0) {
      return _0x3fa0c2(808);
    } else if (_0x16f567[_0x3fa0c2(719)]("سميث") == 0) {
      return _0x3fa0c2(768);
    } else {
      return _0x16f567;
    }
  }
  _0x22024c[_0x1789bc(857)](function (_0x3990ca) {
    var _0x4c16c1 = _0x1789bc;
    _0x3990ca[1][_0x4c16c1(857)](function (_0x22d0b3) {
      var _0x23c8ca = _0x4c16c1;
      var _0x4f51c1 = _0x157ccb(_0x22d0b3[0]);
      _0x22d0b3[1][_0x23c8ca(857)](function (_0x2921ff) {
        var _0x4b0513 = _0x23c8ca;
        var _0x43d593 = ZN[_0x2921ff[0]];
        var _0x2df685 = _0x1559ba[(_0x43d593 && _0x43d593[1] || "")[_0x4b0513(823)]("+")[0]] || _0x4b0513(878);
        var _0xb11805 = _0x1c8f26[_0x4b0513(527)](function (_0x588361) {
          return _0x588361[0] == _0x2df685;
        })[0];
        if (!_0xb11805) {
          _0xb11805 = [_0x2df685, []];
          _0x1c8f26.push(_0xb11805);
        }
        var _0xa2d0e6 = _0xb11805[1].filter(function (_0x251036) {
          return _0x157ccb(_0x251036[0]) == _0x4f51c1;
        })[0];
        if (!_0xa2d0e6) {
          _0xa2d0e6 = [_0x4f51c1, []];
          _0xb11805[1][_0x4b0513(845)](_0xa2d0e6);
        }
        _0xa2d0e6[1].push(_0x2921ff);
      });
    });
  });
  _0x1c8f26.forEach(function (_0x444516) {
    var _0x405cc0 = _0x1789bc;
    _0x444516[1][_0x405cc0(857)](function (_0xbf21e1) {
      _0xbf21e1[0] = _0x157ccb(_0xbf21e1[0]);
    });
    _0x444516[1][_0x405cc0(760)](function (_0x3a6463, _0x443ac3) {
      var _0x5e61d5 = _0x405cc0;
      return _0x830080[_0x5e61d5(719)](_0x3a6463[0]) - _0x830080[_0x5e61d5(719)](_0x443ac3[0]);
    });
  });
  LIB.length = 0;
  _0x1c8f26[_0x1789bc(857)](function (_0x1b97df) {
    var _0x4f39f1 = _0x1789bc;
    LIB[_0x4f39f1(845)](_0x1b97df);
  });
}
function libDraw() {
  var _0x23f915 = _0x11ca;
  zExpand();
  zExpandM();
  zExpandF();
  zRegroup();
  var _0x25f134 = "<p class=\"note\" style=\"margin:0 0 6px\"><b>للمبتدئ:</b> ابدأ بتمارين الدمبل لأنها أسهل في التحكم وأقل خطورة، واتجنب التمارين المتقدمة لحد ما تتعلم الفورم، واستخدم شريك مساعد مع البار.</p><p class=\"note\" style=\"margin:0 0 8px\"><span class=\"lv lv1\">مبتدئ</span> مناسب من أول يوم<br><span class=\"lv lv2\">متوسط</span> بعد ما تتعلم الأساسيات<br><span class=\"lv lv3\">متقدم</span> بعد خبرة وبوجود مدرب</p>";
  LIB[_0x23f915(857)](function (_0x18ab09) {
    var _0x48b06b = _0x23f915;
    _0x25f134 += _0x48b06b(640) + _0x18ab09[0] + _0x48b06b(883) + _0x18ab09[1][_0x48b06b(665)](function (_0x2ede1a) {
      var _0x395c6d = _0x48b06b;
      return _0x395c6d(767) + _0x2ede1a[0] + _0x395c6d(546) + _0x2ede1a[1][_0x395c6d(665)](function (_0x2d0861) {
        var _0x25930d = _0x395c6d;
        var _0x5383ac = ZN[_0x2d0861[0]];
        return _0x25930d(561) + (_0x5383ac ? _0x25930d(801) : "") + ">" + (_0x5383ac ? _0x25930d(536) + _0x2d0861[0] + "\" data-k=\"" + _0x5383ac[0] + "\" data-m=\"" + _0x5383ac[1] + "\" data-t=\"" + (_0x2ede1a[0][_0x25930d(719)]("كابل") == 0 ? "c" : _0x2ede1a[0].indexOf(_0x25930d(808)) == 0 ? "m" : _0x2ede1a[0][_0x25930d(719)]("سميث") == 0 ? "s" : _0x2ede1a[0] == "بالبار" ? "b" : "d") + _0x25930d(601) : "") + _0x25930d(779) + _0x2d0861[0] + _0x25930d(713) + _0x2d0861[2] + "\">" + LV[_0x2d0861[2]] + _0x25930d(501) + _0x2d0861[1] + _0x25930d(737) + (_0x5383ac ? "</div>" : "") + _0x25930d(781);
      }).join("") + "</ul>";
    })[_0x48b06b(521)]("") + _0x48b06b(717);
  });
  $(_0x23f915(696))[_0x23f915(721)] = _0x25f134;
  [][_0x23f915(857)][_0x23f915(634)](document.querySelectorAll("svg.lz"), function (_0x35c761) {
    zDraw(_0x35c761, 0);
  });
  zStart();
}
var ZG = 140;
var ZL = 27;
var ZT = 37;
var ZA = 21;
var ZB = 20;
var ZC = {
  sk: "#e9b994",
  sk2: _0x166fc3(552),
  skd: "#b87d5a",
  sh: "#34536f",
  sh2: _0x166fc3(802),
  sh3: _0x166fc3(835),
  st: "#1f2c39",
  st2: _0x166fc3(637),
  hr: _0x166fc3(738),
  pl: _0x166fc3(677),
  pl2: _0x166fc3(844),
  pl3: _0x166fc3(820)
};
function zD(_0x55ac86) {
  var _0x4c6e52 = _0x166fc3;
  _0x55ac86 *= Math.PI / 180;
  return [Math[_0x4c6e52(851)](_0x55ac86), -Math[_0x4c6e52(722)](_0x55ac86)];
}
function zN(_0x43e932) {
  var _0xd8d65a = _0x166fc3;
  return Math[_0xd8d65a(557)](_0x43e932 * 10) / 10;
}
function _0x11ca(_0x14936d, _0x17cf43) {
  _0x14936d = _0x14936d - 491;
  var _0x40016f = _0x4001();
  var _0x11caa0 = _0x40016f[_0x14936d];
  if (_0x11ca.ellWpg === undefined) {
    function _0x311b90(_0xd04ce1) {
      var _0x3ba3dd = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      var _0x4fb548 = "";
      var _0x1d8993 = "";
      for (var _0x39708d = 0, _0x145a75, _0xaf20c0, _0x3039c0 = 0; _0xaf20c0 = _0xd04ce1.charAt(_0x3039c0++); ~_0xaf20c0 && (_0x145a75 = _0x39708d % 4 ? _0x145a75 * 64 + _0xaf20c0 : _0xaf20c0, _0x39708d++ % 4) ? _0x4fb548 += String.fromCharCode(_0x145a75 >> (_0x39708d * -2 & 6) & 255) : 0) {
        _0xaf20c0 = _0x3ba3dd.indexOf(_0xaf20c0);
      }
      for (var _0x1013f4 = 0, _0x4f550 = _0x4fb548.length; _0x1013f4 < _0x4f550; _0x1013f4++) {
        _0x1d8993 += "%" + ("00" + _0x4fb548.charCodeAt(_0x1013f4).toString(16)).slice(-2);
      }
      return decodeURIComponent(_0x1d8993);
    }
    _0x11ca.WEqVFH = _0x311b90;
    _0x11ca.mGyoxQ = {};
    _0x11ca.ellWpg = true;
  }
  var _0x2c5945 = _0x40016f[0];
  if (_0x11ca.gZInEh !== _0x2c5945) {
    _0x11ca.mGyoxQ = {};
    _0x11ca.gZInEh = _0x2c5945;
  }
  var _0x57ecf7 = _0x11ca.mGyoxQ[_0x14936d];
  if (_0x57ecf7 === undefined) {
    _0x11caa0 = _0x11ca.WEqVFH(_0x11caa0);
    _0x11ca.mGyoxQ[_0x14936d] = _0x11caa0;
  } else {
    _0x11caa0 = _0x57ecf7;
  }
  return _0x11caa0;
}
function zR(_0x30ce27) {
  return zN(_0x30ce27[0]) + "," + zN(_0x30ce27[1]);
}
function zAd(_0x4a0868, _0x52c2fc, _0x79ab19) {
  return [_0x4a0868[0] + _0x52c2fc[0] * _0x79ab19, _0x4a0868[1] + _0x52c2fc[1] * _0x79ab19];
}
function zMid(_0x59bea8, _0x28cc13, _0x3c2c72) {
  return [_0x59bea8[0] + (_0x28cc13[0] - _0x59bea8[0]) * _0x3c2c72, _0x59bea8[1] + (_0x28cc13[1] - _0x59bea8[1]) * _0x3c2c72];
}
function zTap(_0x2ee5d2, _0x326c77, _0x29059d, _0x1e3db1, _0x9fc922, _0x427f22, _0x9ba41e) {
  var _0x1761a9 = _0x166fc3;
  var _0x1c2519 = _0x326c77[0] - _0x2ee5d2[0];
  var _0x2ef4e9 = _0x326c77[1] - _0x2ee5d2[1];
  var _0x1193e4 = Math[_0x1761a9(826)](_0x1c2519 * _0x1c2519 + _0x2ef4e9 * _0x2ef4e9) || 1;
  var _0x59a780 = [-_0x2ef4e9 / _0x1193e4, _0x1c2519 / _0x1193e4];
  var _0xa29009 = _0x29059d / 2;
  var _0x58b1c1 = _0x1e3db1 / 2;
  function _0x3b67ee(_0x5d86b4, _0x104feb, _0x3f5ea4, _0x27ba32) {
    return [_0x5d86b4 + _0x59a780[0] * _0x3f5ea4 * _0x27ba32, _0x104feb + _0x59a780[1] * _0x3f5ea4 * _0x27ba32];
  }
  function _0x4ef289(_0x1c7ce4, _0x58b30d, _0x42df23, _0x3868eb) {
    var _0x5e82d9 = _0x1761a9;
    var _0x54be06 = _0x3b67ee(_0x1c7ce4[0], _0x1c7ce4[1], _0x42df23, 1);
    var _0x4bf9b0 = _0x3b67ee(_0x58b30d[0], _0x58b30d[1], _0x3868eb, 1);
    var _0x52a1f1 = _0x3b67ee(_0x58b30d[0], _0x58b30d[1], _0x3868eb, -1);
    var _0x1c6324 = _0x3b67ee(_0x1c7ce4[0], _0x1c7ce4[1], _0x42df23, -1);
    return "M" + zR(_0x54be06) + " L" + zR(_0x4bf9b0) + " A" + zN(_0x3868eb) + " " + zN(_0x3868eb) + _0x5e82d9(686) + zR(_0x52a1f1) + " L" + zR(_0x1c6324) + " A" + zN(_0x42df23) + " " + zN(_0x42df23) + " 0 0 0 " + zR(_0x54be06) + "Z";
  }
  var _0x71be69 = "<path d=\"" + _0x4ef289(_0x2ee5d2, _0x326c77, _0xa29009, _0x58b1c1) + "\" fill=\"" + _0x9fc922 + _0x1761a9(866) + (_0x9ba41e == null ? 1.7 : _0x9ba41e) + "\" stroke-linejoin=\"round\"/>";
  if (_0x427f22) {
    var _0x55c63c = [_0xa29009 * -0.45 * 0.45, _0xa29009 * -0.8 * 0.45];
    _0x71be69 += _0x1761a9(797) + _0x4ef289([_0x2ee5d2[0] + _0x55c63c[0], _0x2ee5d2[1] + _0x55c63c[1]], [_0x326c77[0] + _0x55c63c[0], _0x326c77[1] + _0x55c63c[1]], _0xa29009 * 0.5, _0x58b1c1 * 0.5) + _0x1761a9(683) + _0x427f22 + "\" opacity=\".85\"/>";
  }
  return _0x71be69;
}
var ZK = 0;
function zMus(_0x3a5914, _0x3b5c3c, _0x46ff1c, _0x584e63, _0x4febfe, _0x4d7d6b, _0x5e4ed6, _0x10968e, _0x6c2c08) {
  var _0x338c44 = _0x166fc3;
  var _0x50f9de = _0x3b5c3c[0] - _0x3a5914[0];
  var _0x244934 = _0x3b5c3c[1] - _0x3a5914[1];
  var _0x2d8179 = Math[_0x338c44(826)](_0x50f9de * _0x50f9de + _0x244934 * _0x244934) || 1;
  var _0x8ec106 = zMid(_0x3a5914, _0x3b5c3c, _0x46ff1c);
  _0x8ec106 = [_0x8ec106[0] + _0x4d7d6b[0] * _0x5e4ed6, _0x8ec106[1] + _0x4d7d6b[1] * _0x5e4ed6];
  var _0xdf4004 = "transform=\"rotate(" + zN(Math.atan2(_0x244934, _0x50f9de) * 180 / Math.PI) + " " + zN(_0x8ec106[0]) + " " + zN(_0x8ec106[1]) + ")\"";
  var _0x5aec5a = _0x2d8179 * _0x584e63 / 2;
  if (_0x10968e[_0x338c44(719)](_0x338c44(728)) < 0) {
    return _0x338c44(833) + zN(_0x8ec106[0]) + _0x338c44(499) + zN(_0x8ec106[1]) + _0x338c44(800) + zN(_0x5aec5a) + _0x338c44(734) + _0x4febfe + "\" " + _0xdf4004 + _0x338c44(633) + _0x10968e + "\" opacity=\"" + _0x6c2c08 + _0x338c44(880);
  }
  var _0x5b4ab5 = 1.12 + ZK * 0.22;
  return _0x338c44(833) + zN(_0x8ec106[0]) + _0x338c44(499) + zN(_0x8ec106[1]) + _0x338c44(800) + zN(_0x5aec5a * _0x5b4ab5) + _0x338c44(734) + zN(_0x4febfe * _0x5b4ab5) + "\" " + _0xdf4004 + _0x338c44(855) + _0x10968e + _0x338c44(526) + zN(0.85 - ZK * 0.6) + _0x338c44(706) + zN(_0x8ec106[0]) + _0x338c44(499) + zN(_0x8ec106[1]) + _0x338c44(800) + zN(_0x5aec5a) + _0x338c44(734) + _0x4febfe + "\" " + _0xdf4004 + _0x338c44(633) + _0x10968e + _0x338c44(838) + zN(0.62 + ZK * 0.3) + _0x338c44(750);
}
function zMark(_0x3e9a00, _0x52c67f, _0x1ec096) {
  var _0x17140d = _0x166fc3;
  var _0x777a63 = 1.15 + ZK * 0.3;
  return _0x17140d(840) + zN(_0x3e9a00) + _0x17140d(499) + zN(_0x52c67f) + _0x17140d(548) + zN(_0x1ec096 * _0x777a63) + "\" fill=\"none\" stroke=\"var(--hi,#e5654f)\" stroke-width=\"1.5\" opacity=\"" + zN(0.85 - ZK * 0.6) + "\"/><circle cx=\"" + zN(_0x3e9a00) + _0x17140d(499) + zN(_0x52c67f) + "\" r=\"" + _0x1ec096 + "\" fill=\"var(--hi,#e5654f)\" fill-opacity=\"" + zN(0.62 + ZK * 0.3) + _0x17140d(750);
}
function _0x4001() {
  var _0x33c435 = ["iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0ImsiVpG", "ndGXmJu1yNnbzuLg", "iI8+pc9NpG", "2kFzHnIO2lFzHG", "Bwn1CMW", "2kFzHnIZ2yxyP9Mg2kK", "iIbYEd0IndyIihj5psi0iIbMAwXSpsj2yxiOls1PBMSPiIbVCgfJAxr5psiUmsiVpJXYzwn0ihG9iJyIihK9iG", "iZqYnta1yW", "y2fIza", "iZjJmZmZoa", "y2zSAa", "2kFzHnIQ2lhyP9MkicSG2kFzHnI12k/ySsdyP9Me2lNzHnMi2yOG4OcuinIO2yRySDMd2liG2lNzHnMjinIN2ytyQTIX2kFzIG", "2kFzHnMd2kRzGsdyP9Me2k7zHnMb2yOGkYdyP9Me2lBzH9IXinIN2ytyUDMe2yJzIIdIGjqG2yxzH9MfinMe2lxyRDIPinIN2ytzG9IQ2ye", "i2q4ndGZyq", "2ytyP9IQinIO2yJzHcdyR9IN2yJzHIdzHDIN2ltzITMginMc2kJyTTIPinMi2kFyS9I52kK", "iIbMAwXSpsi", "iIb3Awr0Ad0Imti4iIbOzwLNAhq9iJmUnciGCNG9iJeUnYiGzMLSBd0IDMfYkc0TBgLUzsKIlZ4", "iIbZDhjVA2u9iIm0mJuWnwmIihn0CM9Rzs13Awr0Ad0InY42iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ48BgLUzsb4mt0I", "idaGmcaWia", "2lhzInMf2kFzHTMkinIV2yRyRYdzHnMk2yhyQIdyS9Mf2yRyQW", "y2zW", "iIb3Awr0Ad0ImtaIigHLAwDODd0Inc44iIbYEd0ImI40iIbMAwXSpsi", "iIbZDhjVA2uTD2LKDgG9iG", "2kFzHnIQ2lhyP9MkicSG2kFzHnI12k/ySsdyP9Me2lpzGDMe2yO", "iIbYpsi1iIbMAwXSpsi", "CgrLy2S", "ChvSBg92zxi", "2kFzHnI22yFySsdyP9Me2lNzHnMi2yOGkYdyP9Me2kRySDIN2kJzITIZiokaLcdyQnMk2lhzG9IYinI52ytzIsdyP9Me2kZySTIHinIN2ytyUDMe2yJzIIdzHDMginIN2ytyR9Mk2k8G2ytzITMb2kO", "BgLI", "iIbYpsiZlJyIigzPBgW9iIm3yJG3otmIihn0CM9Rzt0IDMfYkc0TAw5RksiGC3rYB2TLlxDPzhrOpsiXlJiIlZ48CMvJDcb4psi", "2ytyP9IQinIO2yJzHcdyR9IN2yJzHIdzGTIO2lByQsdzInIN2lpyUDIP", "2lhyP9MdinIO2yJzHa", "iIb3Awr0Ad0ImZaIigHLAwDODd0I", "2kFzHnIO2kFzIIdIGjqG2kFzHnIL2lpzHTIN2k8G2kJzITMf2yByUsdyP9Me2lRyTcdzInIO2yRySDMd2liG2lNzHnMjinIN2ytyRnIY2keG2kFzHnIZ2yhzHnMk", "iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "2ypzITIO2yqG2yhzHnIN2yOG2yxyQTMi2lpyTW", "BxnOCa", "mZuZodG2ngfIB2LAwa", "iI8+pgvSBgLWC2uGy3G9iG", "zgXHDa", "wLHg", "yMfJAYT0CMfWCW", "CMfJAW", "2kRySDIN2yOG2kJzInI0inIV2kFzInMginIO2kFzHnIO2kFySq", "2kFzHnMb2k7yScdyP9Me2k7zHnMb2yOG4OcuinI52llzHa", "pc9IpIa8C3bHBIbJBgfZCZ0IBhyGBhy", "2llzITIX2kRyTnIXinIZ2ypzInIN2kO", "C3f1yxq", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims4XiI8+phbHDgGGzd0Itq", "pc9KzxrHAwXZpG", "iIb3Awr0Ad0IociGAgvPz2H0psi0lJGIihj4psiYlJqIigzPBgW9iIm0mJuWnwmIihn0CM9Rzt0IDMfYkc0TAw5RksiGC3rYB2TLlxDPzhrOpsiXlJiIlZ4", "Aw5KzxHpzG", "2lNzGTMe2kKG2kJyP9Me2yxyS9IN2lNyR9IPicJzHDIN2ltzITMgkq", "Aw5Uzxjive1m", "y29Z", "2kFzHnIQ2lhyP9MkiokaLcdyP9Me2ypzInI5inMe2ytyRTIN2lhyRcdyQnMk2lhzG9IYinI52ytzIsdyP9Me2lhyO9IZinIN2ytyRnIN2yByQnMk", "2kRyRnIV2yRzGsdyS9Mk2yqGknI52ytzIsdyQnMg2lqP", "iIbZDhjVA2u9iIm1zJCXn2yIihn0CM9Rzs13Awr0Ad0ImI40iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "ifeWia", "2kFzHnMd2kRzGsdyP9Me2kZyP9Mg2kJzIIaRinIN2ytyQTIX2kFyQnMk2lm", "ls1OAq", "iIbZDhjVA2u9iIm0mJuWnwmIihn0CM9Rzs13Awr0Ad0InY42iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims40iI8+pgnPCMnSzsbJEd0I", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0Inc41iI8+pgXPBMuGEde9iG", "iIbZDhjVA2uTD2LKDgG9iJeUnciGB3bHy2L0Et0I", "yMfJAYTIAwnLChm", "iIbYEt0I", "BgvUz3rO", "yxb1", "pc9ZCgfUpG", "iZjImwyXoq", "iIbZDhjVA2uTD2LKDgG9iJeUmIiGzMLSBd0IBM9UzsiGC3rYB2TLlwXPBMvJyxa9iNjVDw5KiI8+phbHDgGGzd0Itq", "yMfJAW", "yMvUy2G", "2kFzHnMf2ktyRTIX2kKGkYdyP9Me2yhyRTIWinIN2ytyO9Mf2kFzHDMk", "y2fSzMq", "DMfYkc0TAgKSi2u1nJu0zIK", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims40iI8+phjLy3qGEd0I", "iIb5mJ0I", "CMrS", "z2X1DgvZ", "2yhzHnIN2yOG2k/zHDIO2yqG2yxzHTIT2k/ySq", "iIbZDhjVA2u9iInImZi2mwuIihn0CM9Rzs13Awr0Ad0Ims43iI8+", "iIbYpsiZlJGIigzPBgW9iG", "2kFzHnMe2kFyQTIZicSG2kFzHnIO2kFzIG", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0ImsiGB3bHy2L0Et0IlJG1iI8+pgnPCMnSzsbJEd0I", "zgLW", "AgfJAW", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims4YiI8+", "2kFzHnMd2kRzGsdyP9Me2kpzHDIN2yxzIG", "BwnYDw5JAa", "2ytyP9Mg2kZySIdzHDIN2ltzIIdyQnIN2ytyR9Mf2kJzHa", "C29YDa", "2kFzHnIZ2yxyP9Mg2kKG2kFzHnI52yxzITMc2kKGknIZ2yJzHnMk2yJySYKG4OcuinIN2ytySDMd2kJyQsdzHDIR2yBzITIP", "zMX5za", "2kFzHnIO2kFzIIdIGjqG2ldySDIN2lKG2yJyP9IT2k/yQsdyQnIQ2lhzG9Mk2liG2kpyUDMe2yK", "ywjKBq", "2kFzHnMf2ktyRTIX2kKG2kFzHnIS2kFzHTIO2yRyQsdIGjqG2lhyRnMeinMi2kFyRDIV2kK", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0ImteIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi5nIiGEte9iG", "pgG0pG", "2lpzHDMk2kSG2yxyP9I02yRzHG", "BwnOzxn0", "2ytyP9Mg2kZySIdyRnIN2yByQnMkinIO2kFzHnIV2yxyQnMe", "i2yYn2e2nG", "2kFzHnI12k/ySsaRinIN2ytyQTIX2kFzIIdIGjqG2yxyS9IN2leG2kVyP9IO2kO", "iIbYpsiZlJqIigzPBgW9iIm0ndrKntuIlZ48y2LYy2XLign4psi", "y2zT", "iIb3Awr0Ad0IndqIigHLAwDODd0ImYiGCNG9iJeUnsiGzMLSBd0ICMDIysGYntuSmJu1ldi1nsWUmYKIlZ4", "CM93", "DhjHChm", "2kFzHnIQ2lhyP9MkiokaLcdyP9Me2k3yQnMeinIO2yRzGDIQ2k0G2kFzHnIT2lhzG9IPinMb2yOG2kFzHnII2k7ySq", "pgi+", "2kRySDIN2yOG2kJzInI0inIV2kFzInMginMc2kJyTTIPinI52ypyS9Mk2kK", "pc9SAt4", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIaRinIN2ytzHDIK2k7ySDIPicSG2kFzHnMb2k7yScdyP9Me2k/yP9IU2ytzIG", "2lByUTI3inMd2kFyQnMeinMe2ytyTDIV2leG2yJyP9Mc2ye", "iIbZDhjVA2u9iNzHCIGTlwXPBMuPiIbZDhjVA2uTD2LKDgG9iJuIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "2lByUTI3inMd2kRzGsdyR9Mf2kJzHcdyQnIW2lhyP9I5inMi2kFyRDIV2kK", "iIbZDhjVA2uTD2LKDgG9iJeUmYiVpJXJAxjJBguGy3G9iG", "2lpyRDIOinIN2ytyR9Mf2kJzHcdzHnMe2ldzGTMg", "iZHJmwqXnq", "iIbZDhjVA2u9iIm5yweZywiIihn0CM9Rzs13Awr0Ad0ImI42iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ48BgLUzsb4mt0I", "iIb5mt0I", "iIbZDhjVA2u9iIm0mJuWnwmIihn0CM9Rzs13Awr0Ad0ImtaUnciGC3rYB2TLlwXPBMvJyxa9iNjVDw5KiI8+pgXPBMuGEde9iG", "mty0mde2tfbqu0vh", "iIb5psi", "ywrKDwn0B3jZ", "i2zMzMzMzG", "zMXVB3jMBhK", "phbHDgGGzd0I", "2kFzHnMd2kFyQnMe2kFyQG", "iIbYEd0ImYiGzMLSBd0I", "iIbYEd0I", "ignSyxnZpsjSEMWI", "iZrHnMq4yW", "2kJzHTI0inIO2lhzITIZinIO2yJzGTMb2kKGkfbHDxnLzcK", "ChjLywnO", "2kFzHnMd2kRzGsdyP9Me2kpzHDIN2yxzIIaRinIN2ytyQTIX2kFzIIdIGjqG2yxyS9IN2leG2kVyP9IO2kO", "2kFzHnMe2kFyQTIZiokaLcdyQnMk2lhzG9IYinI52ytzIsdyUDIX2lyG2kFzHnI22yFySq", "iIbYpsi1lJiIigzPBgW9iIm0ndrKntuIlZ48y2LYy2XLign4psi", "2kZzH9IN2li", "iIbVCgfJAxr5psi", "CJ0ImtaI", "2kFzHnIQ2lhyP9MkicSG2kFzHnIZ2kFyUDIV", "iIb5mt0InciGEdi9iG", "2kFzHnMb2k7yScdyP9Me2k7zHnMb2yOGkYdyP9Me2lBzH9IXiokaLcdzInMc2yhyQsdzInIN2lpyUDIPinIO2kRzGTMe2yqG2kFzHnIN2yByRDMg2kFyOq", "C2vHDa", "iIbZDhjVA2uTD2LKDgG9iJGUnciGC3rYB2TLlwXPBMvJyxa9iNjVDw5KiI8+pgXPBMuGEde9iJeWmciGEte9iG", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0Inc41iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ48BgLUzsb4mt0I", "2kJzHTI0inIO2lhzITIZinMf2kFyPTMeinIO2ylyQnI22kKG2lBzITMc2kK", "yMfYk2fZC2LZDcTSyxq", "ksbYB3rHDguO", "i2m4zdbKnG", "iIbZDhjVA2uTD2LKDgG9iI42iIbVCgfJAxr5psi", "2kRySDIN2yOG2kJzInI0inIV2kFzInMginIO2kFzHnIT2kJzHa", "C3bSAxq", "iee5lJuGos41idaGmcaXia", "2ltzInMe2k/ySsdyQnIX2lmG2lpzHDMk2kSG2kZyP9Me2lm", "C3fYDa", "yMfZzq", "2kFzHnMb2k7yScdyP9Me2k/yP9IU2ytzIG", "y3bK", "pgXPBMuGEde9iG", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims42iI8+pgnPCMnSzsbJEd0I", "iI8+phbHDgGGzd0Itq", "pgvSBgLWC2uGy3G9iG", "C2T1BgW", "iZiZm2i1ma", "yMfY", "iIbOzwLNAhq9iJe1iIbYEd0InY41iIbMAwXSpsj2yxiOls1JyxjKksiGC3rYB2TLpsj2yxiOls1PBMSPiIbZDhjVA2uTD2LKDgG9iJeIlZ48Dgv4Dcb4psi", "iIbMAwXSlw9WywnPDhK9iG", "2kFzHnIO2lFzHIdyP9Me2lNzHnMi2yOG4OcuinMf2ylyP9Mi2yxyQsdyQ9IN2kJyQTIP", "pgnPCMnSzsbJEd0I", "iIb4mJ0ImtaWiIb5mJ0I", "wLjh", "C3qY", "iZvHnJq2za", "ChvZAa", "iIb4mJ0I", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims43iI8+pgvSBgLWC2uGy3G9iG", "y2n1CMW", "2kFzHnMd2kRzGsaRinIN2ytyQTIX2kFzIIdIGjqG2kJyR9Mb2lNyQsdzHDMginIN2ytySDIS2ytzITMginIQ2lpzHDITinIO2yJySTMginIJ2kRzGTMe", "y2fSzNm", "C2LU", "y3vWCG", "2kpyQcdzG9IX2kFzHTI0inMf2kFyTnMk2yy", "C2GZ", "igzPBgW9iM5VBMuIihn0CM9Rzt0I", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims4YiIbZDhjVA2uTBgLUzwPVAw49iNjVDw5KiI8+", "zM9YrwfJAa", "iIbZDhjVA2u9iG", "mZaZodKZnMf3CwDVqq", "iJ48y2LYy2XLihi9iJeWlJyIigzPBgW9iG", "DMfYkc0TAw5Rkq", "zNnXDwf0", "i2fLyJnIoq", "y2HLC3q", "iIbZDhjVA2uTD2LKDgG9iJCIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0I", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0ImtaIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "2kFzHnMd2kRzGsaRinIN2ytzG9Mi2le", "2kJzInI0inIO2lhzITIZ", "CM93mq", "iIb4mJ0Imti4iIb5mJ0I", "2lpzITIQ2k8G2ypzITIO2yqG2lhzIcdzGTIO2lByQsdzInIN2lpyUDIP", "iIbYEd0IociGzMLSBd0I", "y3b1C2G", "iIbZDhjVA2uTD2LKDgG9iJeUmIiVpG", "y3nY", "Bgf0", "2kFzHnI12k/ySq", "iZvMnZe3zG", "iI8+", "2kFzHnIO2lFzHIdyP9Me2kZyP9Mg2kJzIIaO2kFzHnIJ2yJyQnMe2yRzGYK", "iIb3Awr0Ad0IndGIigHLAwDODd0ImtqIihj4psiZiIbMAwXSpsiJnMi3nZGYiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims41iI8+phjLy3qGEd0ImZyIihK9iG", "pc9ZDw1Tyxj5pG", "2kRzITIQinIO2lhzITIZ", "C3rYB2TLlxDPzhrOpsiWiG", "iIbZDhjVA2uTD2LKDgG9iJeIigzPBgW9iM5VBMuIihn0CM9Rzs1SAw5LAM9PBJ0ICM91BMqIlZ4", "C2TK", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIdzInIN2ytzHDIK2k7ySDIP", "iIbYpsi0lJqIigzPBgW9iG", "mte3mtaWr3HAq1jm", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0ImYiVpG", "iIbJEt0I", "Bwv4Da", "pc9ZCgfUpJXICJ48C3bHBIbJBgfZCZ0IDgD0iJ7yQnMk2ltyUTMr2yq6ia", "BxjVDW", "CM93Aq", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0Inc41iI8+pgXPBMuGEde9iJeYnciGEte9iG", "CxvHzhmRz2X1DgvZ", "pgvSBgLWC2uGy3G9iI0XlJGIign5psiYlJiIihj4psiXlJGIihj5psiYlJyIigzPBgW9iG", "iIbZDhjVA2u9iNzHCIGTlwXPBMuPiIbZDhjVA2uTD2LKDgG9iJmIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "C2HVDwXKzxiRyMfJAW", "2ypyP9IO2yq", "CgWZ", "Dg9O", "2kFzHnI22yFySsdyP9Me2lNzHnMi2yOG4OcuinIL2lpzHTIN2k8G2ypyP9Mf2yqG2kJzITI02yRzHcdyP9Me2lRyTa", "2kFzHnIJ2kZzH9IY2kK", "2kFzHnMf2ktyRTIX2kKG2kFzHnIS2kFzHTIO2yRyQsaO2kFzHnIS2ytzInIQ2lmG2yxzITIV2yRzInIZkq", "iIbYpsiXiIbMAwXSpsj2yxiOls1PBMSPiI8+pgnPCMnSzsbJEd0I", "2kFzHnMe2kFyQTIZinIN2ytyS9Mb2ytzIIaRinIN2ytyQnIN2yO", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0ImtmIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IXiokaLcdyQnMk2lhzG9IYinI52ytzIsdyS9Mf2ymG2kFzHnI22yFySq", "iIbZDhjVA2u9iNzHCIGTlwXPBMuPiIbZDhjVA2uTD2LKDgG9iJmIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpG", "iIbYEd0InY41iIbYEt0ImY42iIbMAwXSpsiJzJjMmMvLiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims41iI8+", "AM9PBG", "2yFyP9MdinIZ2ypzInIN2kOG2kJyP9Me2kJyP9IX", "2kRySDIN2yOG2kpzInMb2leG2yFzITIVinIO2kFzHnIT2kJzHa", "phbHDgGGzd0Itq", "2yhzHnIN2yOG2k/zHDIO2yqG2lNzHnMjinIN2ytyO9IX2ly", "iIbZDhjVA2uTD2LKDgG9iJeUnsiGB3bHy2L0Et0I", "zMLSDgvY", "BhvUz2ve", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0IlJGIig9WywnPDhK9iI42iI8+", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Inc40iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ48BgLUzsb4mt0I", "B2HWCW", "2k/zITIO2lmG2kJyP9Me2yxyS9IN2lNyR9IPicJzHDIN2ltzITMgkq", "y3nH", "y29O", "2kFzHnIQ2lhyP9Mk", "phn2zYbJBgfZCZ0IBhOIihzPzxDcB3G9iJaGmcaXndaGmtu2iIbYB2XLpsjPBwCIigfYAweTBgfIzwW9iG", "iIb3Awr0Ad0IndaIigHLAwDODd0InIiGCNG9iJmIigzPBgW9iG", "2yJzInIV2kRyTnMi2kGG2ypyP9IO2yqG2yxzHIdzGDMi2yiG2ytyQTIT2kO", "iIbYpsiZlJyIigzPBgW9iIm3yJG3otmIihn0CM9Rzt0IDMfYkc0TAw5RksiGC3rYB2TLlxDPzhrOpsiXlJiIlZ4", "D2nO", "BwLU", "2kRyRnIV2yRzGsbulujHCIaO2ytyP9Mg2k/zHDIN2yRzHIK", "BwXHDdi", "iIbYpsiXmIiGzMLSBd0I", "2ytyP9IQinIO2yJzHcdyR9IN2yJzHIdzGTIO2lByQsdyUDMd2lpzITIP", "pc9Ond48DwWGy2XHC3m9iMXPyIi+", "DhjPy2vWCW", "iIbYpsi", "mtu0odnKtK9yq0y", "y3j1BMnO", "mJuZufbrAgfm", "i2q0owi3na", "2kFzHnMb2k7yScdyP9Me2kpzHDIN2yxzIIdIGjqG2lNySTMeinMd2kFzHDMeinMe2ytzG9Mi2kFyR9IY", "DgHYDxn0", "iIbYEd0Ims45iIbYEt0Ims41iIbMAwXSpsiJzMzMiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0IlJCIlZ48y2LYy2XLign4psi", "2kFzHnI22yFySsdyP9Me2lNySDMk2lyG4OcuinIO2yRySDMd2liG2lNzHnMjinIN2ytzHnIN2kRySW", "CM91BMq", "2lhzGDIX2yhyQsdyRnIN2yByQnMk2kKG2yxyP9I02yRzHG", "2yFyP9Mf2leG2ypzITIX2yqG2ypyP9IO2yqG2kJyP9Me2k3yQnMe", "ovnbEMXOCq", "pgXP", "yMLJzxbZ", "2yxzHTIQ2lxzGsdyP9Me2lBzH9IXiokaLcdzHDIZ2yByRYdzHnMe2lxyR9IX", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims41iI8+", "2kJzHnMi2yhySsdyR9Mf2kJzHcdzHnMe2lBzH9IX", "2kFzHnI22yFySq", "iIbMAwXSpsjUB25LiIbZDhjVA2u9iG", "2lpzHDIN2yByQsdzInIN2ylzGsdzHDIN2ltzITMg", "2kFzHnMe2kFyQTIZicSG2kFzHnIO2kFzIIdIGjqG2kFzHnIS2yFyP9IYinIO2yRyTnMk2yqG2kZySTIHinMf2yyG2yJySTMg2ym", "AgfT", "nZu1nuTOt2L0yW", "2kFzHnI12k/ySsdIGjqG2lNySTMeinMf2lKG2yxyS9IN2leG2kVyP9IO2kO", "iZHHota5nW", "Aw5JBgLUzq", "2kJzITMdinIV2yRzGYdzGDMe2kFzIIdzHDIN2ltzITMg", "zgvHza", "C2HVDwXKzxi", "C2SY", "pgCG", "z29I", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0Inc41iI8+", "iIbZDhjVA2u9iIm5yweZywiIihn0CM9Rzs13Awr0Ad0ImI42iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "2kFzHnI12k/ySsdyP9Me2lNzHnMi2yOG4OcuinIO2yRySDMd2liG2lNzHnMjinIJ2lNzHnMjinIN2ytyTDIV2le", "2kFzHnI12k/ySsaRinIN2ytyQTIX2kFzIIdIGjqG2yxyS9IN2leG2kVyP9IO2kRyJcdzHDMg2kFyS9IOinMe2ytzHDIO2kRyR9IM", "ywjZ", "wLHe", "zM9YzwfYBq", "2kFzHnMd2kRzGq", "DhjPy2vWCYTMB3jLyxjT", "pgvSBgLWC2uGy3G9iJuUmIiGy3K9iI0XlJiIihj4psiYlJeIihj5psiXlJCIigzPBgW9iInMzMyIihn0CM9Rzt0IDMfYkc0TAw5RksiGC3rYB2TLlxDPzhrOpsiUociVpJXJAxjJBguGy3G9iJuUosiGy3K9iI0XlJeIihi9iJeUmduIigzPBgW9iNzHCIGTlwLUAYKIlZ4", "CMvWBgfJzq", "2k/zITIVinMe2yRzGDIQinIZ2yJzHDMi", "2kFzHnMe2kFyQTIZiokaLcdyQnMk2lNySTMeinIN2ytzHnIN2kRySYdzHDMginI62yRySsdyP9Me2kJyP9Mk", "iIbYpsi5lJmIigzPBgW9iM5VBMuIihn0CM9Rzt0I", "2lpzG9Mi2kFyQIdyS9Mf2yRyQW", "BwXHDa", "2ltyS9IQinIO2lhySYdzHDIN2ltzITMg", "iIbZDhjVA2u9iIm3yJG3otmIihn0CM9Rzs13Awr0Ad0Inc41iIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "iIb3Awr0Ad0IndqIigHLAwDODd0I", "2k/zITIVinMe2yRzGDIQinIO2kFzHnIV2yxyQnMe", "iJ48l3n2zZ48zgL2pG", "iIbYEd0Ioc42iIbYEt0IosiGzMLSBd0I", "i2m5yMvIna", "2kJzHTI0inIO2lhzITIZinMf2kFyPTMeinIZ2yxzITIR", "iIbYpsiXmc42iIbMAwXSpsi", "iIb3Awr0Ad0IntiIigHLAwDODd0IociGCNG9iJqIigzPBgW9iG", "iIbYpsiXlJGIigzPBgW9iNzHCIGTlwLUAYKIlZ48CMvJDcb4psi", "mJbQq05rrhq", "yxrHBJi", "2ypzITIX2yqG2kJySDMk2kRyTnIXinIO2kFzHnIO2kFySq", "DhjPy2vWCYTJAgvZDa", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims4XiI8+", "y3bYzxnZ", "2ytyP9IQinIO2yJzHcdyR9IN2yJzHIdzGTIO2lByQsdyTTMk2ylyQq", "2kFzHnIO2lFzHIdyP9Me2lNzHnMi2yO", "2ytzITISinMd2yRySDMeinIS2kFzHnIZ", "iIb3Awr0Ad0IndGIigHLAwDODd0ImtqIihj4psiZiIbMAwXSpsiJnMi3nZGYiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims41iI8+", "iIbYpsi0lJqIigzPBgW9iInKnMnIyZeIihn0CM9Rzt0I", "iZDIodC5mW", "mtm0uxnVyNDI", "ywrKBq", "2lpzG9Mi2kFyQIdyS9Mi2yxzIcdyQnIV2yxyQnMe", "2yJzInIV2kRyTnMi2kGG2ypyP9IO2yqG2yxzHIdyQTIT2kOG2ytzGDMi2yi", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims4YiI8+phjLy3qGEd0I", "iIbZDhjVA2uTD2LKDgG9iJmIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpG", "2kFzHnI12k/ySsdyP9Me2lpzGDMe2yOG4OcuinIO2yRySDMd2liG2lNzHnMjinIJ2lpzGDMeinIN2ytyTDIV2le", "2lByUTI3inMd2kRzGsdyQnIN2ytyQnIN2leG2yxzHIdyP9Me2kpySDI2icHAlvbYzxnZkq", "2ypySDIN2yByTcdyQnIN2ytyR9Mf2kJzHcdyUDMe2yKG2kFzHnI12k/ySq", "BhvUz2u", "2kFzHnIQ2lhyP9MkinIN2ytyT9Mi2yRzHcdIGjqG2kJzITIQ2yxyR9IVinIJ2ypyQTIX", "DhDV", "yMfJAYTOyw0", "igzPBgW9iG", "y2fSBa", "2kFzHnI12k/ySsdIGjqG2yxyR9MjinIT2lhzG9IPinMf2k3yR9Mi2k8G2yJyO9Mf2kFzHIdzHnMe2ypyQTMb", "phbHDgGGzd0Its03lJyGmY42iemToc42ic0Zic00ic05idmGltKUmIbdocaTosaXmc4Yic00lJyGmtaUncaTmsbmmtaUncaXlJqGtdeXlJGGmYbdmtiUmIaZlJGGmteUnca0lJqGmtaUnca0lJqGqZeWlJyGnI40idKUmIa4idyUnIa4lJyGqZmUnca5lJyGltiGoc44ic01idyUmIbdltyUoca1ic03lJqGnc40ic03lJyGmY42wIiGzMLSBd0I", "iZjLnde1mW", "B2HW", "pgXPBMuGEde9iJK2iIb5mt0I", "pgrLDgfPBhmGy2XHC3m9iNn1yI1KiJ48C3vTBwfYEt4", "A2v5CW", "2kRyRnIV2yRzGsdzHDMk2k/zInIYinIO2k/zHDIO2yq", "2kFzHnMf2ktyRTIX2kKGkYdyP9Me2yhyRTIWinIN2ytyO9Mf2kFzHDMkiokaLcdyO9IX2yRyRsdzHnMe2lhzG9IO2kK", "iIb3Awr0Ad0InIiGAgvPz2H0psi", "iIbYpsiXlJuIigzPBgW9iG", "iIbMAwXSpsiJn2i4nZKZiI8+", "C2GY", "2yFzITIOinIJ2kJyR9IN2ypyTnMginMd2kFyQnMeinMi2kFzGTMb", "2kFzHnI22yFySsaRinIN2ytzGDIU2laG2kFzHnIU2ytzGDMkiokaLcdzHDMg2kFyS9IOinMe2ytzHDIO2kRyR9IM", "2kJzHTI0inIO2lhzITIZinIZ2yxzITIR", "y2zOBa", "2kFzHnIZ2kFyUDIV", "phjLy3qGEd0I", "CxvHzhm", "zgLWCW", "y2XHDa", "Bwf0CML4ka", "wLHn", "pJXLBgXPChnLihj4psi", "Bwf4", "y2fSDMvZ", "2kJzHTI0inIO2lhzITIZinIO2ylyQnI22kKG2lNzG9IZ2yRyQq", "iIbZDhjVA2uTD2LKDgG9iJeWlJqIihn0CM9Rzs1SAw5Ly2fWpsjYB3vUzciVpJXSAw5LihGXpsi", "iIbZDhjVA2uTD2LKDgG9iJeUnciGzMLSBd0IBM9UzsiGC3rYB2TLlwXPBMvJyxa9iNjVDw5KiI8+", "BwfW", "2kFzHnIO2kFzIG", "CgWY"];
  _0x4001 = function () {
    return _0x33c435;
  };
  return _0x4001();
}
function zPlate(_0x1a928f, _0x5115a7) {
  var _0x209c68 = _0x166fc3;
  if (_0x5115a7 == "b") {
    return _0x209c68(840) + _0x1a928f[0] + _0x209c68(499) + _0x1a928f[1] + _0x209c68(544) + ZC.pl + _0x209c68(831) + _0x1a928f[0] + _0x209c68(499) + _0x1a928f[1] + _0x209c68(594) + ZC[_0x209c68(667)] + _0x209c68(786) + _0x1a928f[0] + _0x209c68(499) + _0x1a928f[1] + _0x209c68(807) + _0x1a928f[0] + _0x209c68(499) + _0x1a928f[1] + "\" r=\"2.6\" fill=\"" + ZC.pl3 + _0x209c68(832) + (_0x1a928f[0] - 8) + " " + (_0x1a928f[1] - 5) + _0x209c68(824) + (_0x1a928f[0] - 2) + " " + (_0x1a928f[1] - 9.2) + "\" stroke=\"rgba(255,255,255,.35)\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/>";
  }
  var _0xc1e462 = "";
  for (var _0x3b65ab = 0; _0x3b65ab < 6; _0x3b65ab++) {
    var _0x1f73e4 = _0x3b65ab * Math.PI / 3 + 0.52;
    _0xc1e462 += (_0x3b65ab ? " " : "") + zN(_0x1a928f[0] + Math[_0x209c68(722)](_0x1f73e4) * 7.8) + "," + zN(_0x1a928f[1] + Math[_0x209c68(851)](_0x1f73e4) * 7.8);
  }
  return "<polygon points=\"" + _0xc1e462 + "\" fill=\"" + ZC.pl + "\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><circle cx=\"" + _0x1a928f[0] + "\" cy=\"" + _0x1a928f[1] + _0x209c68(773) + _0x1a928f[0] + _0x209c68(499) + _0x1a928f[1] + _0x209c68(645) + ZC.pl3 + "\"/>";
}
function zGround(_0x40a161) {
  var _0x3fb33c = _0x166fc3;
  return _0x3fb33c(833) + _0x40a161 + _0x3fb33c(499) + (ZG + 3) + _0x3fb33c(674) + ZG + _0x3fb33c(684);
}
function zHead(_0x35230b, _0x44899e, _0x5fdae9) {
  var _0x29ceec = _0x166fc3;
  var _0x26e428 = _0x29ceec(657) + zN(_0x44899e[0]) + " " + zN(_0x44899e[1]) + " " + zN(-_0x5fdae9[0]) + " " + zN(-_0x5fdae9[1]) + " " + zN(_0x35230b[0]) + " " + zN(_0x35230b[1]) + ")";
  return "<g transform=\"" + _0x26e428 + _0x29ceec(860) + ZC.hr + "\" stroke=\"var(--ink)\" stroke-width=\"1.7\"/>" + _0x29ceec(636) + ZC.sk + _0x29ceec(856) + "<path d=\"M-8.4 -1 C-7 -8.4 -1.6 -11.2 4.4 -10 C8.6 -9.2 10.2 -6.4 10.2 -4.4 C7 -6.6 3.6 -6.4 .4 -5.2 C-2.6 -4 -4 -2 -5.4 .6 C-6.4 2.4 -8 3 -8.4 -1Z\" fill=\"" + ZC.hr + _0x29ceec(880) + _0x29ceec(506) + ZC[_0x29ceec(578)] + "\" stroke=\"var(--ink)\" stroke-width=\"1\"/>" + _0x29ceec(590) + "<path d=\"M3 -4.2 Q5.6 -5.6 8 -4.4\" stroke=\"" + ZC.hr + _0x29ceec(664) + "<path d=\"M5.4 5.6 Q7.6 6.4 9.2 5.4\" stroke=\"#9a4a3a\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\"/></g>";
}
function zSide(_0x2bef6f, _0x52398a, _0x5f593f, _0x17f926) {
  var _0x569577 = _0x166fc3;
  var _0x2a25f1 = zD(_0x2bef6f[0]);
  var _0x21b53a = zD(_0x2bef6f[1]);
  var _0x179d89 = zD(_0x2bef6f[2]);
  var _0x418fc9 = zD(_0x2bef6f[3]);
  var _0x461376 = zD(_0x2bef6f[4]);
  var _0x55bb4f = _0x2bef6f[5];
  var _0x5a30fa = _0x2bef6f[7] || 0;
  var _0x598697 = _0x2bef6f[8] != null;
  var _0x13054e = zD(_0x598697 ? _0x2bef6f[8] : _0x2bef6f[3]);
  var _0x262b3e = zD(_0x598697 ? _0x2bef6f[9] : _0x2bef6f[4]);
  var _0x203667 = _0x2bef6f[10] || 0;
  var _0x10c0e7 = _0x2bef6f[11] || 0;
  var _0x268b63 = _0x2bef6f[12];
  var _0x133f0b;
  var _0x1c2a4b;
  if (_0x55bb4f == 0) {
    _0x1c2a4b = [_0x268b63 || 62, ZG - _0x5a30fa];
    _0x133f0b = [_0x1c2a4b[0] - (_0x418fc9[0] + _0x461376[0]) * ZL, _0x1c2a4b[1] - (_0x418fc9[1] + _0x461376[1]) * ZL];
  } else if (_0x55bb4f == 1) {
    _0x133f0b = [_0x268b63 || 84, ZG - (_0x418fc9[1] + _0x461376[1]) * ZL];
  } else if (_0x55bb4f == 2) {
    _0x133f0b = [_0x268b63 || 66, ZG - (_0x418fc9[1] + _0x461376[1]) * ZL - _0x5a30fa];
  } else if (_0x55bb4f == 3) {
    _0x133f0b = [_0x268b63 || 88, _0x2bef6f[15] || 124];
  } else {
    _0x133f0b = [_0x268b63 || 64, 124];
  }
  var _0x2562aa = zAd(_0x133f0b, _0x418fc9, ZL);
  _0x1c2a4b = zAd(_0x2562aa, _0x461376, ZL);
  var _0x3563c5 = zAd(_0x133f0b, _0x13054e, ZL);
  var _0x3b77b1 = zAd(_0x3563c5, _0x262b3e, ZL);
  var _0x51d96e = zAd(_0x133f0b, _0x2a25f1, ZT);
  var _0x18c165 = zAd(_0x51d96e, _0x2a25f1, 13);
  var _0x9b6942 = [-_0x2a25f1[1], _0x2a25f1[0]];
  var _0xb5771 = [-_0x9b6942[0], -_0x9b6942[1]];
  var _0x500455 = zAd(_0x51d96e, _0x21b53a, ZA);
  var _0x571c54 = zAd(_0x500455, _0x179d89, ZB);
  var _0x4ee743 = "";
  var _0x2e9106 = ZC;
  function _0x5d56e2(_0x2ea603) {
    return [_0x2ea603[1], -_0x2ea603[0]];
  }
  _0x4ee743 += zGround(_0x55bb4f == 0 ? 62 : 78);
  if (_0x203667) {
    _0x4ee743 += "<rect x=\"34\" y=\"" + (ZG - 14) + _0x569577(882) + (ZG - 13) + _0x569577(775);
  }
  if (_0x55bb4f == 1) {
    var _0x169ed1 = zAd(zAd(_0x133f0b, _0x2a25f1, -7), _0xb5771, 10);
    var _0x4e7913 = zAd(zAd(_0x51d96e, _0x2a25f1, 15), _0xb5771, 10);
    _0x4ee743 += _0x569577(830) + (_0x133f0b[0] + 8) + _0x569577(790) + (_0x133f0b[1] + 10) + _0x569577(846) + (_0x133f0b[0] + 8) + _0x569577(746) + ZG + _0x569577(816) + (_0x133f0b[0] - 26) + "\" y1=\"" + (_0x133f0b[1] + 10) + "\" x2=\"" + (_0x133f0b[0] - 26) + "\" y2=\"" + ZG + _0x569577(598) + _0x569577(830) + zR(_0x169ed1)[_0x569577(591)](",", _0x569577(790)) + _0x569577(846) + zR(_0x4e7913)[_0x569577(591)](",", _0x569577(746)) + _0x569577(517) + zR(_0x169ed1)[_0x569577(591)](",", "\" y1=\"") + _0x569577(846) + zR(_0x4e7913)[_0x569577(591)](",", _0x569577(746)) + _0x569577(791) + zR(zAd(_0x169ed1, _0x9b6942, 2.4))[_0x569577(591)](",", _0x569577(790)) + "\" x2=\"" + zR(zAd(_0x4e7913, _0x9b6942, 2.4))[_0x569577(591)](",", "\" y2=\"") + _0x569577(725);
  }
  if (_0x55bb4f == 2) {
    var _0x2bb186 = zAd(_0x133f0b, _0xb5771, 10);
    var _0x218d19 = zAd(zAd(_0x51d96e, _0x2a25f1, 6), _0xb5771, 10);
    _0x4ee743 += "<line x1=\"" + (_0x133f0b[0] - 4) + "\" y1=\"" + (_0x133f0b[1] + 14) + _0x569577(846) + (_0x133f0b[0] - 4) + _0x569577(746) + ZG + _0x569577(816) + (_0x133f0b[0] - 16) + _0x569577(790) + (_0x133f0b[1] + 10) + _0x569577(846) + (_0x133f0b[0] + 24) + _0x569577(746) + (_0x133f0b[1] + 10) + _0x569577(867) + (_0x133f0b[0] - 16) + _0x569577(790) + (_0x133f0b[1] + 10) + _0x569577(846) + (_0x133f0b[0] + 24) + _0x569577(746) + (_0x133f0b[1] + 10) + _0x569577(685) + zR(_0x2bb186)[_0x569577(591)](",", _0x569577(790)) + "\" x2=\"" + zR(_0x218d19).replace(",", _0x569577(746)) + _0x569577(867) + zR(_0x2bb186)[_0x569577(591)](",", _0x569577(790)) + _0x569577(846) + zR(_0x218d19).replace(",", _0x569577(746)) + _0x569577(729);
  }
  ZK = _0x17f926;
  var _0x342d87 = 0.5 + _0x17f926 * 0.4;
  var _0x1abf2b = {};
  _0x52398a[_0x569577(823)]("+")[_0x569577(857)](function (_0x26369d) {
    _0x1abf2b[_0x26369d] = 1;
  });
  var _0x17e1bb = "var(--hi,#e5654f)";
  function _0x2b4747(_0x10ca8b, _0x57f349) {
    var _0x203489 = _0x569577;
    var _0x974fa4 = _0x5d56e2(_0x57f349);
    var _0x3e1961 = zAd(_0x10ca8b, _0x974fa4, 9);
    return zTap(zAd(_0x10ca8b, _0x974fa4, -1), _0x3e1961, 7.4, 5.6, "#f4f4f0", _0x203489(795), 1.5);
  }
  function _0x415043(_0x5a0778, _0x1afd2f, _0x5f4372, _0x35d888, _0x4e1bdb, _0x53aa77) {
    var _0x5835c2 = _0x569577;
    var _0x14f7d4 = _0x53aa77 ? ZC[_0x5835c2(578)] : ZC.sk;
    var _0x430cbe = _0x53aa77 ? ZC.skd : ZC[_0x5835c2(578)];
    var _0x177407 = "";
    _0x177407 += _0x2b4747(_0x5f4372, _0x4e1bdb);
    _0x177407 += zTap(_0x1afd2f, _0x5f4372, _0x53aa77 ? 10.5 : 12, _0x53aa77 ? 7.6 : 8.6, _0x14f7d4, _0x53aa77 ? null : _0x430cbe);
    _0x177407 += zMus(_0x1afd2f, _0x5f4372, 0.3, 0.62, _0x53aa77 ? 5 : 6.2, [-_0x5d56e2(_0x4e1bdb)[0], -_0x5d56e2(_0x4e1bdb)[1]], _0x53aa77 ? 1.2 : 1.6, ZC[_0x5835c2(494)], _0x53aa77 ? 0.2 : 0.28);
    if (!_0x53aa77 && _0x1abf2b[_0x5835c2(661)]) {
      _0x177407 += zMus(_0x1afd2f, _0x5f4372, 0.3, 0.66, 6.8, [-_0x5d56e2(_0x4e1bdb)[0], -_0x5d56e2(_0x4e1bdb)[1]], 1.6, _0x17e1bb, _0x342d87);
    }
    _0x177407 += zTap(_0x5a0778, _0x1afd2f, _0x53aa77 ? 15 : 17.5, _0x53aa77 ? 11.5 : 12.5, _0x14f7d4, _0x53aa77 ? null : _0x430cbe);
    _0x177407 += zMus(_0x5a0778, _0x1afd2f, 0.5, 0.8, _0x53aa77 ? 6.4 : 8, _0x5d56e2(_0x35d888), _0x53aa77 ? 1.2 : 1.8, ZC[_0x5835c2(494)], _0x53aa77 ? 0.2 : 0.28);
    _0x177407 += zTap(_0x5a0778, zMid(_0x5a0778, _0x1afd2f, 0.42), _0x53aa77 ? 16.2 : 18.6, _0x53aa77 ? 13.4 : 14.6, _0x53aa77 ? ZC.st : ZC.st, _0x53aa77 ? null : ZC[_0x5835c2(843)], 1.5);
    if (!_0x53aa77) {
      if (_0x1abf2b[_0x5835c2(654)]) {
        _0x177407 += zMus(_0x5a0778, _0x1afd2f, 0.62, 0.6, 8.6, _0x5d56e2(_0x35d888), 1.8, _0x17e1bb, _0x342d87);
      }
      if (_0x1abf2b.ham) {
        _0x177407 += zMus(_0x5a0778, _0x1afd2f, 0.62, 0.6, 8.2, [-_0x5d56e2(_0x35d888)[0], -_0x5d56e2(_0x35d888)[1]], 1.8, _0x17e1bb, _0x342d87);
      }
    }
    return _0x177407;
  }
  if (_0x598697) {
    _0x4ee743 += _0x415043(_0x133f0b, _0x3563c5, _0x3b77b1, _0x13054e, _0x262b3e, 1);
  }
  _0x4ee743 += _0x415043(_0x133f0b, _0x2562aa, _0x1c2a4b, _0x418fc9, _0x461376, 0);
  var _0xfa705b = zAd(_0x51d96e, _0x2a25f1, 3);
  _0x4ee743 += zTap(_0x51d96e, _0xfa705b, 9, 8, ZC[_0x569577(578)], null, 1.5);
  _0x4ee743 += zTap(_0x133f0b, _0x51d96e, 19, 23, ZC.sh, ZC[_0x569577(647)], 1.8);
  _0x4ee743 += zMus(_0x133f0b, _0x51d96e, 0.7, 0.34, 7, _0x9b6942, 3.2, ZC[_0x569577(854)], 0.5);
  if (_0x1abf2b[_0x569577(864)]) {
    _0x4ee743 += zMus(_0x133f0b, _0x51d96e, 0.72, 0.4, 8, _0x9b6942, 3.4, _0x17e1bb, _0x342d87);
  }
  if (_0x1abf2b[_0x569577(740)]) {
    _0x4ee743 += zMus(_0x133f0b, _0x51d96e, 0.55, 0.64, 7.6, _0xb5771, 3, _0x17e1bb, _0x342d87);
  }
  if (_0x1abf2b[_0x569577(585)]) {
    _0x4ee743 += zMus(_0x133f0b, _0x51d96e, 0.28, 0.46, 6.6, _0x9b6942, 3.2, _0x17e1bb, _0x342d87);
  }
  if (_0x1abf2b.traps) {
    _0x4ee743 += zMus(_0x133f0b, _0x51d96e, 0.93, 0.32, 7, _0xb5771, 2.4, _0x17e1bb, _0x342d87);
  }
  if (_0x1abf2b[_0x569577(748)]) {
    _0x4ee743 += zMark(_0x133f0b[0] + _0xb5771[0] * 3, _0x133f0b[1] + _0xb5771[1] * 3, 8.6);
  }
  _0x4ee743 += zTap(_0x133f0b, zMid(_0x133f0b, _0x51d96e, 0.2), 21, 20, ZC.st, null, 1.2);
  _0x4ee743 += zTap(_0x500455, _0x571c54, 10.6, 7.8, ZC.sk, ZC.sk2);
  _0x4ee743 += zMus(_0x500455, _0x571c54, 0.34, 0.7, 5.2, _0x5d56e2(_0x179d89), 1.2, ZC.skd, 0.28);
  if (_0x1abf2b[_0x569577(587)]) {
    _0x4ee743 += zMus(_0x500455, _0x571c54, 0.34, 0.76, 6.2, _0x5d56e2(_0x179d89), 1.2, _0x17e1bb, _0x342d87);
  }
  _0x4ee743 += zTap(_0x51d96e, _0x500455, 14, 10.4, ZC.sk, ZC[_0x569577(578)]);
  _0x4ee743 += zMus(_0x51d96e, _0x500455, 0.45, 0.8, 6.8, _0x5d56e2(_0x21b53a), 1.4, ZC[_0x569577(494)], 0.28);
  if (_0x1abf2b[_0x569577(562)] || _0x1abf2b[_0x569577(547)]) {
    _0x4ee743 += zMus(_0x51d96e, _0x500455, 0.45, 0.86, 7.8, _0x5d56e2(_0x21b53a), 1.4, _0x17e1bb, _0x342d87);
  }
  _0x4ee743 += zTap(_0x51d96e, zMid(_0x51d96e, _0x500455, 0.4), 16.4, 14, ZC.sh, ZC[_0x569577(647)], 1.5);
  if (_0x1abf2b.shoulder) {
    _0x4ee743 += zMark(_0x51d96e[0], _0x51d96e[1], 9.4);
  }
  _0x4ee743 += _0x569577(840) + zN(_0x571c54[0]) + _0x569577(499) + zN(_0x571c54[1]) + _0x569577(692) + ZC.sk + _0x569577(564);
  _0x4ee743 += zHead(_0x18c165, _0x9b6942, _0x2a25f1);
  var _0x3945c3;
  var _0x2857e4 = _0x2bef6f[6];
  if (_0x2857e4 == "n") {
    _0x3945c3 = zAd(_0x51d96e, _0x9b6942, -2);
  } else if (_0x2857e4 == "c") {
    _0x3945c3 = zAd(zAd(_0x51d96e, _0x2a25f1, -4), _0x9b6942, 10);
  } else if (_0x2857e4 == "p") {
    _0x3945c3 = zAd(_0x133f0b, _0x9b6942, 3);
  } else if (_0x2857e4 == "k") {
    _0x3945c3 = [_0x2562aa[0], _0x2562aa[1] - 10];
  } else if (_0x2857e4 == "f") {
    _0x3945c3 = _0x1c2a4b;
  } else {
    var _0x3349c7 = zD(_0x2bef6f[2] + _0x10c0e7);
    _0x3945c3 = zAd(_0x571c54, _0x3349c7, _0x10c0e7 ? 8 : 0);
  }
  _0x4ee743 += zPlate([zN(_0x3945c3[0]), zN(_0x3945c3[1])], _0x5f593f);
  return _0x4ee743;
}
function zFront(_0x47c805, _0x406349, _0x2d946b, _0x3d4638) {
  var _0x30fae2 = _0x166fc3;
  var _0x33a7cb = _0x47c805[0] * Math.PI / 180;
  var _0x2c788b = _0x47c805[1] || 0;
  var _0x44f520 = (_0x47c805[2] || 0) * Math.PI / 180;
  var _0x1f3b5d = _0x47c805[3] || 0;
  var _0x26f48c = [70, 100];
  function _0x40474c(_0x27f5d0, _0xe41e19) {
    var _0x1ebca5 = _0x11ca;
    return [_0x26f48c[0] + _0x27f5d0 * Math.cos(_0x44f520) - _0xe41e19 * Math[_0x1ebca5(851)](_0x44f520), _0x26f48c[1] + _0x27f5d0 * Math[_0x1ebca5(851)](_0x44f520) + _0xe41e19 * Math[_0x1ebca5(722)](_0x44f520)];
  }
  var _0x28e4af = _0x40474c(0, -ZT - 3);
  var _0x1fe6a1 = _0x40474c(-19, -ZT + 3 - _0x2c788b);
  var _0x14d0aa = _0x40474c(19, -ZT + 3 - _0x2c788b);
  var _0x3859ab = ZA + ZB;
  var _0xd04211 = [_0x1fe6a1[0] - Math[_0x30fae2(851)](_0x33a7cb) * _0x3859ab * Math[_0x30fae2(722)](_0x44f520) + Math[_0x30fae2(722)](_0x33a7cb) * _0x3859ab * Math.sin(_0x44f520), _0x1fe6a1[1] - Math.sin(_0x33a7cb) * _0x3859ab * Math[_0x30fae2(851)](_0x44f520) + Math[_0x30fae2(722)](_0x33a7cb) * _0x3859ab * Math.cos(_0x44f520)];
  var _0x1d788b = [_0x14d0aa[0] + Math[_0x30fae2(851)](_0x33a7cb) * _0x3859ab * Math[_0x30fae2(722)](_0x44f520) + Math[_0x30fae2(722)](_0x33a7cb) * _0x3859ab * Math[_0x30fae2(851)](_0x44f520), _0x14d0aa[1] + Math.sin(_0x33a7cb) * _0x3859ab * Math[_0x30fae2(851)](_0x44f520) + Math.cos(_0x33a7cb) * _0x3859ab * Math.cos(_0x44f520)];
  var _0x16045d = _0x40474c(0, -ZT - 14);
  var _0xad0c86 = "";
  var _0x2cc7d9 = _0x3d4638;
  var _0x29ab18 = 0.5 + _0x3d4638 * 0.4;
  var _0x24bcf0 = _0x30fae2(744);
  var _0x465f22 = {};
  _0x406349[_0x30fae2(823)]("+").forEach(function (_0x5b2f24) {
    _0x465f22[_0x5b2f24] = 1;
  });
  function _0x4b380b(_0x5c94a3, _0x50aec7) {
    return zMid(_0x5c94a3, _0x50aec7, ZA / _0x3859ab);
  }
  _0xad0c86 += zGround(70);
  function _0xb83400(_0x226ddb, _0x34481a) {
    var _0x4a05c0 = _0x30fae2;
    var _0x17144c = [70 + _0x226ddb * 7, _0x26f48c[1]];
    var _0x5d1c00 = [70 + _0x226ddb * 10, _0x26f48c[1] + 28];
    var _0xb5b9da = [70 + _0x226ddb * 13, ZG - 4];
    return zTap(_0x5d1c00, _0xb5b9da, 11, 8.4, ZC.sk, ZC.sk2) + _0x4a05c0(833) + (_0xb5b9da[0] + _0x226ddb * 2) + _0x4a05c0(499) + (ZG - 2) + _0x4a05c0(520) + zTap(_0x17144c, _0x5d1c00, 15, 11.6, ZC.sk, ZC[_0x4a05c0(578)]) + zTap(_0x17144c, zMid(_0x17144c, _0x5d1c00, 0.42), 17, 14.6, ZC.st, ZC.st2, 1.5);
  }
  _0xad0c86 += _0xb83400(-1) + _0xb83400(1);
  var _0x56e5df = _0x40474c(0, 0);
  var _0x223533 = _0x40474c(0, -ZT + 3);
  _0xad0c86 += zTap(_0x56e5df, _0x223533, 34, 40, ZC.sh, ZC.sh2, 1.8);
  _0xad0c86 += zTap(_0x40474c(-4, -ZT * 0.55), _0x40474c(-4, -ZT * 0.9), 9, 9, ZC[_0x30fae2(854)], null, 0)[_0x30fae2(591)](_0x30fae2(492), _0x30fae2(492));
  if (_0x465f22.abs) {
    _0xad0c86 += zMus(_0x40474c(0, -3), _0x40474c(0, -ZT * 0.6), 0.5, 1, 5, [1, 0], -7, _0x24bcf0, _0x29ab18) + zMus(_0x40474c(0, -3), _0x40474c(0, -ZT * 0.6), 0.5, 1, 5, [1, 0], 7, _0x24bcf0, _0x29ab18);
  }
  if (_0x465f22[_0x30fae2(777)]) {
    _0xad0c86 += zMus(_0x1fe6a1, _0x28e4af, 0.5, 0.9, 6, [0, -1], 0, _0x24bcf0, _0x29ab18) + zMus(_0x28e4af, _0x14d0aa, 0.5, 0.9, 6, [0, -1], 0, _0x24bcf0, _0x29ab18);
  }
  _0xad0c86 += zTap(_0x56e5df, _0x40474c(0, -ZT * 0.2), 36, 35, ZC.st, null, 1.2);
  function _0x4d038f(_0x273326, _0x5589da) {
    var _0x57fc98 = _0x30fae2;
    return zTap(_0x4b380b(_0x273326, _0x5589da), _0x5589da, 9, 6.8, ZC.sk, ZC[_0x57fc98(578)]) + zTap(_0x273326, _0x4b380b(_0x273326, _0x5589da), 12.4, 9.4, ZC.sk, ZC[_0x57fc98(578)]) + zTap(_0x273326, zMid(_0x273326, _0x5589da, 0.3), 14.6, 12.4, ZC.sh, ZC.sh2, 1.5) + _0x57fc98(840) + zN(_0x5589da[0]) + _0x57fc98(499) + zN(_0x5589da[1]) + _0x57fc98(751) + ZC.sk + "\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>";
  }
  _0xad0c86 += _0x4d038f(_0x1fe6a1, _0xd04211) + _0x4d038f(_0x14d0aa, _0x1d788b);
  if (_0x465f22[_0x30fae2(577)]) {
    _0xad0c86 += zMark(_0x1fe6a1[0], _0x1fe6a1[1], 8.4) + zMark(_0x14d0aa[0], _0x14d0aa[1], 8.4);
  }
  _0xad0c86 += zTap(_0x28e4af, _0x40474c(0, -ZT - 8), 7, 7, ZC.sk2, null, 1.5);
  _0xad0c86 += _0x30fae2(840) + zN(_0x16045d[0]) + _0x30fae2(499) + zN(_0x16045d[1]) + "\" r=\"10.6\" fill=\"" + ZC.hr + _0x30fae2(847) + zN(_0x16045d[0]) + _0x30fae2(499) + zN(_0x16045d[1] + 1.8) + _0x30fae2(602) + ZC.sk + _0x30fae2(716) + zN(_0x16045d[0] - 9) + " " + zN(_0x16045d[1] - 1) + " C" + zN(_0x16045d[0] - 8) + " " + zN(_0x16045d[1] - 10) + " " + zN(_0x16045d[0] + 8) + " " + zN(_0x16045d[1] - 10) + " " + zN(_0x16045d[0] + 9) + " " + zN(_0x16045d[1] - 1) + " C" + zN(_0x16045d[0] + 5) + " " + zN(_0x16045d[1] - 5.6) + " " + zN(_0x16045d[0] - 5) + " " + zN(_0x16045d[1] - 5.6) + " " + zN(_0x16045d[0] - 9) + " " + zN(_0x16045d[1] - 1) + "Z\" fill=\"" + ZC.hr + _0x30fae2(706) + zN(_0x16045d[0] - 3.3) + "\" cy=\"" + zN(_0x16045d[1] + 0.8) + "\" rx=\"1.9\" ry=\"1.5\" fill=\"#fff\" stroke=\"var(--ink)\" stroke-width=\".7\"/><ellipse cx=\"" + zN(_0x16045d[0] + 3.3) + "\" cy=\"" + zN(_0x16045d[1] + 0.8) + _0x30fae2(555) + zN(_0x16045d[0] - 3.3) + _0x30fae2(499) + zN(_0x16045d[1] + 0.9) + _0x30fae2(515) + zN(_0x16045d[0] + 3.3) + "\" cy=\"" + zN(_0x16045d[1] + 0.9) + "\" r=\"1\" fill=\"var(--ink)\"/><path d=\"M" + zN(_0x16045d[0] - 5.4) + " " + zN(_0x16045d[1] - 2.4) + " Q" + zN(_0x16045d[0] - 3.3) + " " + zN(_0x16045d[1] - 3.8) + " " + zN(_0x16045d[0] - 1.4) + " " + zN(_0x16045d[1] - 2.6) + " M" + zN(_0x16045d[0] + 1.4) + " " + zN(_0x16045d[1] - 2.6) + " Q" + zN(_0x16045d[0] + 3.3) + " " + zN(_0x16045d[1] - 3.8) + " " + zN(_0x16045d[0] + 5.4) + " " + zN(_0x16045d[1] - 2.4) + _0x30fae2(858) + ZC.hr + _0x30fae2(739) + zN(_0x16045d[0] - 2.6) + " " + zN(_0x16045d[1] + 6.2) + " Q" + zN(_0x16045d[0]) + " " + zN(_0x16045d[1] + 7.8) + " " + zN(_0x16045d[0] + 2.6) + " " + zN(_0x16045d[1] + 6.2) + "\" stroke=\"#9a4a3a\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M" + zN(_0x16045d[0] - 0.8) + " " + zN(_0x16045d[1] + 2.4) + " L" + zN(_0x16045d[0] - 1.4) + " " + zN(_0x16045d[1] + 4.2) + " L" + zN(_0x16045d[0] + 0.6) + " " + zN(_0x16045d[1] + 4.2) + _0x30fae2(858) + ZC[_0x30fae2(578)] + _0x30fae2(493);
  if (_0x2d946b == "b") {
    _0xad0c86 += "<line x1=\"" + zN(_0xd04211[0] - 15) + _0x30fae2(790) + zN(_0xd04211[1]) + "\" x2=\"" + zN(_0x1d788b[0] + 15) + _0x30fae2(746) + zN(_0x1d788b[1]) + "\" stroke=\"" + ZC[_0x30fae2(510)] + _0x30fae2(625) + zPlate([zN(_0xd04211[0] - 17), zN(_0xd04211[1])], "b")[_0x30fae2(591)](/r="12"/, _0x30fae2(810)) + zPlate([zN(_0x1d788b[0] + 17), zN(_0x1d788b[1])], "b")[_0x30fae2(591)](/r="12"/, _0x30fae2(810));
  } else if (_0x1f3b5d == 1) {
    _0xad0c86 += zPlate(_0x1d788b, "d");
  } else {
    _0xad0c86 += zPlate(_0xd04211, "d") + zPlate(_0x1d788b, "d");
  }
  return _0xad0c86;
}
var ZAL = {
  chest: _0x166fc3(878),
  back: _0x166fc3(566),
  shoulder: _0x166fc3(588),
  biceps: _0x166fc3(666),
  triceps: _0x166fc3(535),
  quads: "الفخذ الأمامي",
  ham: "الفخذ الخلفي",
  calves: _0x166fc3(673),
  abs: _0x166fc3(671),
  forearm: _0x166fc3(652),
  traps: "الترابيس",
  glutes: "المؤخرة"
};
var ZLC = null;
var ZRR = "";
var ZPR = "";
var ZM = {
  g1: "#c4c8cd",
  g2: "#dfe2e5",
  g3: _0x166fc3(573),
  ol: "#5b626a",
  base: _0x166fc3(863),
  r1: _0x166fc3(681),
  r2: _0x166fc3(771),
  r3: _0x166fc3(788)
};
function zMA(_0x35f938, _0x388440, _0x19d848, _0x116a7d, _0x35d5f8, _0x1c64be, _0x5cba40, _0x435a8e, _0x147c68) {
  var _0x5f710a = _0x166fc3;
  var _0x8393c6 = _0x388440[0] - _0x35f938[0];
  var _0x1ca6e5 = _0x388440[1] - _0x35f938[1];
  var _0x142434 = Math.sqrt(_0x8393c6 * _0x8393c6 + _0x1ca6e5 * _0x1ca6e5) || 1;
  var _0x343b72 = zMid(_0x35f938, _0x388440, _0x19d848);
  _0x343b72 = [_0x343b72[0] + _0x1c64be[0] * _0x5cba40, _0x343b72[1] + _0x1c64be[1] * _0x5cba40];
  var _0x19adde = _0x142434 * _0x116a7d / 2;
  var _0xff738d = _0x35d5f8;
  var _0x4eb76c = zN(Math[_0x5f710a(609)](_0x1ca6e5, _0x8393c6) * 180 / Math.PI);
  var _0xb41c85 = "";
  var _0x1cb04a = "transform=\"translate(" + zN(_0x343b72[0]) + " " + zN(_0x343b72[1]) + _0x5f710a(819) + _0x4eb76c + ")\"";
  var _0x103eb5 = _0x435a8e ? ZM.r1 : ZM.g1;
  var _0x1c7034 = _0x435a8e ? ZM.r2 : ZM.g2;
  var _0x216b61 = _0x435a8e ? ZM.r3 : ZM.ol;
  var _0xbe4f3a = _0x435a8e ? ZM.r3 : ZM.g3;
  var _0x425f69 = "";
  if (_0x435a8e) {
    if (!ZLC && _0x147c68 == ZPR) {
      ZLC = [_0x343b72[0], _0x343b72[1], _0x147c68];
    }
    var _0x2ca016 = 1.12 + ZK * 0.2;
    _0xb41c85 += "<g " + _0x1cb04a + _0x5f710a(659) + zN(_0x19adde * _0x2ca016) + _0x5f710a(734) + zN(_0xff738d * _0x2ca016) + _0x5f710a(567) + ZM.r1 + _0x5f710a(732) + zN(0.85 - ZK * 0.65) + _0x5f710a(670);
  }
  _0xb41c85 += _0x5f710a(579) + _0x1cb04a + "><ellipse rx=\"" + zN(_0x19adde) + "\" ry=\"" + zN(_0xff738d) + _0x5f710a(683) + _0x103eb5 + _0x5f710a(858) + _0x216b61 + _0x5f710a(690) + (_0x435a8e ? 1.5 : 1) + _0x5f710a(880);
  _0xb41c85 += _0x5f710a(833) + zN(-_0x19adde * 0.08) + _0x5f710a(499) + zN(-_0xff738d * 0.28) + "\" rx=\"" + zN(_0x19adde * 0.78) + _0x5f710a(734) + zN(_0xff738d * 0.5) + _0x5f710a(683) + _0x1c7034 + _0x5f710a(809) + (_0x435a8e ? 0.55 + ZK * 0.35 : 0.75) + _0x5f710a(880);
  var _0x2e6e1c = _0xff738d > 6 ? 6 : _0xff738d > 4 ? 4 : 3;
  for (var _0x30c83b = 1; _0x30c83b <= _0x2e6e1c; _0x30c83b++) {
    var _0x4c3e16 = (_0x30c83b / (_0x2e6e1c + 1) * 2 - 1) * _0xff738d * 0.86;
    var _0x1a1e64 = _0x19adde * Math[_0x5f710a(826)](Math[_0x5f710a(660)](0, 1 - _0x4c3e16 / _0xff738d * (_0x4c3e16 / _0xff738d))) * 0.92;
    _0xb41c85 += _0x5f710a(524) + zN(-_0x1a1e64) + " " + zN(_0x4c3e16) + _0x5f710a(726) + zN(_0x4c3e16 * 1.2) + " " + zN(_0x1a1e64) + " " + zN(_0x4c3e16) + _0x5f710a(567) + _0xbe4f3a + _0x5f710a(821) + (_0x435a8e ? 0.7 : 0.5) + _0x5f710a(880);
  }
  _0xb41c85 += "</g>";
  if (_0x435a8e) {
    ZRR += _0xb41c85;
    return "";
  }
  return _0xb41c85;
}
function zSideA(_0x66fa8a, _0x46406d, _0x28095d, _0x2e53e1) {
  var _0x55f506 = _0x166fc3;
  ZK = _0x2e53e1;
  ZLC = null;
  ZPR = _0x46406d[_0x55f506(823)]("+")[0];
  ZRR = "";
  var _0x5b6a24 = zD(_0x66fa8a[0]);
  var _0x4d9c03 = zD(_0x66fa8a[1]);
  var _0x46ce10 = zD(_0x66fa8a[2]);
  var _0x4f707e = zD(_0x66fa8a[3]);
  var _0x205678 = zD(_0x66fa8a[4]);
  var _0x656a34 = _0x66fa8a[5];
  var _0x58b1e0 = _0x66fa8a[7] || 0;
  var _0x318a04 = _0x66fa8a[8] != null;
  var _0x943101 = zD(_0x318a04 ? _0x66fa8a[8] : _0x66fa8a[3]);
  var _0x241010 = zD(_0x318a04 ? _0x66fa8a[9] : _0x66fa8a[4]);
  var _0x418a0e = _0x66fa8a[10] || 0;
  var _0x54e2ab = _0x66fa8a[11] || 0;
  var _0x3b7e85 = _0x66fa8a[12];
  var _0x52caaf;
  var _0x2e0833;
  if (_0x656a34 == 0) {
    _0x2e0833 = [_0x3b7e85 || 62, ZG - _0x58b1e0];
    _0x52caaf = [_0x2e0833[0] - (_0x4f707e[0] + _0x205678[0]) * ZL, _0x2e0833[1] - (_0x4f707e[1] + _0x205678[1]) * ZL];
  } else if (_0x656a34 == 1) {
    _0x52caaf = [_0x3b7e85 || 84, ZG - (_0x4f707e[1] + _0x205678[1]) * ZL];
  } else if (_0x656a34 == 2) {
    _0x52caaf = [_0x3b7e85 || 66, ZG - (_0x4f707e[1] + _0x205678[1]) * ZL - _0x58b1e0];
  } else if (_0x656a34 == 3) {
    _0x52caaf = [_0x3b7e85 || 88, 124];
  } else {
    _0x52caaf = [_0x3b7e85 || 64, 124];
  }
  var _0x57ea9b = zAd(_0x52caaf, _0x4f707e, ZL);
  _0x2e0833 = zAd(_0x57ea9b, _0x205678, ZL);
  var _0x2bc000 = zAd(_0x52caaf, _0x943101, ZL);
  var _0x558609 = zAd(_0x2bc000, _0x241010, ZL);
  var _0x570729 = zAd(_0x52caaf, _0x5b6a24, ZT);
  var _0xeddf7d = zAd(_0x570729, _0x5b6a24, 13.5);
  var _0x589795 = [-_0x5b6a24[1], _0x5b6a24[0]];
  var _0x5e2cdf = [-_0x589795[0], -_0x589795[1]];
  var _0x4557c2 = zAd(_0x570729, _0x4d9c03, ZA);
  var _0x65ac64 = zAd(_0x4557c2, _0x46ce10, ZB);
  var _0x45ed7a = "";
  function _0x334ff4(_0x35fc45) {
    return [_0x35fc45[1], -_0x35fc45[0]];
  }
  function _0x1fb44c(_0x3d83ec) {
    return [-_0x3d83ec[1], _0x3d83ec[0]];
  }
  var _0xac5eec = {};
  _0x46406d.split("+")[_0x55f506(857)](function (_0x32173b) {
    _0xac5eec[_0x32173b] = 1;
  });
  function _0x56b500(_0x3b72f7) {
    if (_0xac5eec[_0x3b72f7]) {
      return 1;
    } else {
      return 0;
    }
  }
  _0x45ed7a += zGround(_0x656a34 == 0 ? 62 : 78);
  var _0x423f50 = _0x66fa8a[13] || 0;
  var _0xfda44f = "#42505c";
  if (_0x423f50 == 1) {
    var _0x2b10f9 = zAd(zAd(_0x52caaf, _0x5b6a24, 8), _0x589795, 12);
    var _0x42a33f = zAd(zAd(_0x570729, _0x5b6a24, 4), _0x589795, 12);
    _0x45ed7a += _0x55f506(830) + zN(_0x2b10f9[0]) + "\" y1=\"" + zN(_0x2b10f9[1]) + "\" x2=\"" + zN(_0x42a33f[0]) + _0x55f506(746) + zN(_0x42a33f[1]) + _0x55f506(517) + zN(_0x2b10f9[0]) + _0x55f506(790) + zN(_0x2b10f9[1]) + "\" x2=\"" + zN(_0x42a33f[0]) + "\" y2=\"" + zN(_0x42a33f[1]) + _0x55f506(858) + _0xfda44f + _0x55f506(663) + zN(_0x2b10f9[0]) + "\" y1=\"" + zN(_0x2b10f9[1] + 6) + "\" x2=\"" + zN(_0x2b10f9[0]) + _0x55f506(746) + ZG + _0x55f506(731) + zN(_0x42a33f[0]) + "\" y1=\"" + zN(_0x42a33f[1] + 6) + _0x55f506(846) + zN(_0x42a33f[0]) + _0x55f506(746) + ZG + "\" stroke=\"#7b8793\" stroke-width=\"4.5\"/>";
  }
  if (_0x423f50 == 2) {
    _0x45ed7a += _0x55f506(639) + (ZG - 34) + _0x55f506(871) + (ZG - 34) + _0x55f506(766) + (ZG - 34) + _0x55f506(871) + (ZG - 34) + _0x55f506(858) + _0xfda44f + _0x55f506(815) + (ZG - 29) + _0x55f506(841) + ZG + _0x55f506(504) + (ZG - 29) + "\" x2=\"124\" y2=\"" + ZG + _0x55f506(581);
  }
  if (_0x423f50 == 3) {
    _0x45ed7a += _0x55f506(653) + zN(_0x558609[0] - 15) + _0x55f506(793) + zN(_0x558609[1] + 3) + _0x55f506(700) + zN(ZG - _0x558609[1] - 3) + _0x55f506(799) + _0xfda44f + _0x55f506(564);
  }
  if (_0x418a0e) {
    _0x45ed7a += "<rect x=\"34\" y=\"" + (ZG - 14) + _0x55f506(617);
  }
  if (_0x656a34 == 1) {
    var _0x6ae681 = zAd(zAd(_0x52caaf, _0x5b6a24, -7), _0x5e2cdf, 10);
    var _0x330a8f = zAd(zAd(_0x570729, _0x5b6a24, 15), _0x5e2cdf, 10);
    function _0x2ed4d5(_0xc7ab68, _0x3a6b58, _0x485e59, _0x5be389) {
      var _0xd1547 = _0x55f506;
      return _0xd1547(830) + zN(_0xc7ab68[0]) + _0xd1547(790) + zN(_0xc7ab68[1]) + _0xd1547(846) + zN(_0x3a6b58[0]) + "\" y2=\"" + zN(_0x3a6b58[1]) + "\" stroke=\"" + _0x5be389 + "\" stroke-width=\"" + _0x485e59 + _0xd1547(702);
    }
    _0x45ed7a += _0x2ed4d5([_0x52caaf[0] + 8, _0x52caaf[1] + 10], [_0x52caaf[0] + 8, ZG], 4.5, _0x55f506(619)) + _0x2ed4d5([_0x52caaf[0] - 26, _0x52caaf[1] + 10], [_0x52caaf[0] - 26, ZG], 4.5, _0x55f506(619)) + _0x2ed4d5(_0x6ae681, _0x330a8f, 13, _0x55f506(861)) + _0x2ed4d5(_0x6ae681, _0x330a8f, 10.4, _0x55f506(675)) + _0x2ed4d5(zAd(_0x6ae681, _0x589795, 2.4), zAd(_0x330a8f, _0x589795, 2.4), 2.4, _0x55f506(879));
  }
  if (_0x656a34 == 2) {
    var _0x3bb93e = zAd(_0x52caaf, _0x5e2cdf, 10);
    var _0x4ac11a = zAd(zAd(_0x570729, _0x5b6a24, 6), _0x5e2cdf, 10);
    function _0x4bf3df(_0x5be0aa, _0x4484c1, _0x5650bd, _0x3d74a4) {
      var _0x4957dc = _0x55f506;
      return _0x4957dc(830) + zN(_0x5be0aa[0]) + _0x4957dc(790) + zN(_0x5be0aa[1]) + "\" x2=\"" + zN(_0x4484c1[0]) + "\" y2=\"" + zN(_0x4484c1[1]) + "\" stroke=\"" + _0x3d74a4 + _0x4957dc(690) + _0x5650bd + "\" stroke-linecap=\"round\"/>";
    }
    _0x45ed7a += _0x4bf3df([_0x52caaf[0] - 4, _0x52caaf[1] + 14], [_0x52caaf[0] - 4, ZG], 4.5, _0x55f506(619)) + _0x4bf3df([_0x52caaf[0] - 16, _0x52caaf[1] + 10], [_0x52caaf[0] + 24, _0x52caaf[1] + 10], 10, _0x55f506(861)) + _0x4bf3df([_0x52caaf[0] - 16, _0x52caaf[1] + 10], [_0x52caaf[0] + 24, _0x52caaf[1] + 10], 7.6, "#42505c") + _0x4bf3df(_0x3bb93e, _0x4ac11a, 10, "var(--ink)") + _0x4bf3df(_0x3bb93e, _0x4ac11a, 7.6, "#42505c");
  }
  function _0x317d95(_0x2ad853, _0x370c19) {
    var _0x13a9b0 = _0x334ff4(_0x370c19);
    var _0x25b89f = zAd(_0x2ad853, _0x13a9b0, 9.5);
    return zTap(zAd(_0x2ad853, _0x13a9b0, -1), _0x25b89f, 7.6, 5.8, "#e9e9e6", "#ffffff", 1.4);
  }
  function _0x13e3c3(_0xe699eb, _0x3368fd, _0x424b4b, _0x5bcfbb, _0x4722df, _0x24799e) {
    var _0x4f808c = _0x55f506;
    var _0x443c93 = "";
    var _0x4bf379 = _0x334ff4(_0x4722df);
    var _0x538481 = _0x1fb44c(_0x4722df);
    var _0x20502e = _0x334ff4(_0x5bcfbb);
    var _0x31b3d1 = _0x1fb44c(_0x5bcfbb);
    _0x443c93 += _0x317d95(_0x424b4b, _0x4722df);
    _0x443c93 += zTap(_0x3368fd, _0x424b4b, _0x24799e ? 9 : 11, _0x24799e ? 6.8 : 8, ZM[_0x4f808c(827)], null, 1.2);
    _0x443c93 += zMA(_0x3368fd, _0x424b4b, 0.3, 0.7, _0x24799e ? 5.6 : 7.4, _0x538481, 1.4, _0x24799e ? 0 : _0x56b500(_0x4f808c(661)), _0x4f808c(661));
    _0x443c93 += zTap(_0xe699eb, _0x3368fd, _0x24799e ? 13 : 16, _0x24799e ? 10 : 11.4, ZM.base, null, 1.2);
    _0x443c93 += zMA(_0xe699eb, _0x3368fd, 0.55, 0.92, _0x24799e ? 7 : 9.6, _0x20502e, 1.4, _0x24799e ? 0 : _0x56b500(_0x4f808c(654)), _0x4f808c(654));
    if (!_0x24799e) {
      _0x443c93 += zMA(_0xe699eb, _0x3368fd, 0.52, 0.8, 4.6, _0x20502e, 6.4, 0, "");
      _0x443c93 += zMA(_0xe699eb, _0x3368fd, 0.55, 0.86, 8.4, _0x31b3d1, 1.4, _0x56b500("ham"), _0x4f808c(570));
    }
    _0x443c93 += zTap(_0xe699eb, zMid(_0xe699eb, _0x3368fd, 0.24), _0x24799e ? 15 : 16.6, _0x24799e ? 13 : 14.4, ZC.st, ZC[_0x4f808c(843)], 1.3);
    return _0x443c93;
  }
  if (_0x318a04) {
    _0x45ed7a += _0x13e3c3(_0x52caaf, _0x2bc000, _0x558609, _0x943101, _0x241010, 1);
  }
  _0x45ed7a += _0x13e3c3(_0x52caaf, _0x57ea9b, _0x2e0833, _0x4f707e, _0x205678, 0);
  _0x45ed7a += zTap(_0x570729, zAd(_0x570729, _0x5b6a24, 4), 9, 8, _0x55f506(603), null, 1.3);
  /* v142: الجسم بقى صدر ووسط مش وتد — وسطين: وسط أرفع من الحوض، وصدر أوسع من الوسط */
  var _0x7a1b02 = zMid(_0x52caaf, _0x570729, 0.46);
  _0x45ed7a += zTap(_0x52caaf, _0x7a1b02, 17.5, 15.5, ZM[_0x55f506(827)], null, 1.3);
  _0x45ed7a += zTap(_0x7a1b02, _0x570729, 15.5, 24, ZM[_0x55f506(827)], null, 1.3);
  _0x45ed7a += zMA(_0x52caaf, _0x570729, 0.55, 0.64, 7.4, _0x5e2cdf, 2.8, _0x56b500(_0x55f506(740)), "back");
  _0x45ed7a += zMA(_0x52caaf, _0x570729, 0.93, 0.32, 7, _0x5e2cdf, 2.2, _0x56b500(_0x55f506(777)), _0x55f506(777));
  _0x45ed7a += zMA(_0x52caaf, _0x570729, 0.7, 0.46, 9, _0x589795, 3, _0x56b500("chest"), "chest");
  [0.14, 0.27, 0.4][_0x55f506(857)](function (_0x3d89c8) {
    var _0x4c49ee = _0x55f506;
    _0x45ed7a += zMA(_0x52caaf, _0x570729, _0x3d89c8, 0.1, 6, _0x589795, 3.2, _0x56b500("abs"), _0x4c49ee(585));
  });
  _0x45ed7a += zTap(_0x52caaf, zMid(_0x52caaf, _0x570729, 0.12), 19, 18, ZC.st, null, 1.2);
  if (_0x56b500(_0x55f506(748))) {
    _0x45ed7a += zMA(zAd(_0x52caaf, _0x5e2cdf, 2), zAd(_0x52caaf, _0x589795, 2), 0.5, 0.9, 8.4, [0, 0], 0, 1, _0x55f506(748));
  }
  var _0x57663e = _0x334ff4(_0x4d9c03);
  var _0x2fce1f = _0x1fb44c(_0x4d9c03);
  var _0x265128 = _0x334ff4(_0x46ce10);
  var _0x48c5f7 = _0x1fb44c(_0x46ce10);
  _0x45ed7a += zTap(_0x4557c2, _0x65ac64, 10, 7.4, ZM[_0x55f506(827)], null, 1.2);
  _0x45ed7a += zMA(_0x4557c2, _0x65ac64, 0.32, 0.8, 5.2, _0x265128, 1.2, _0x56b500("forearm"), _0x55f506(587));
  _0x45ed7a += zTap(_0x570729, _0x4557c2, 13, 9.8, ZM[_0x55f506(827)], null, 1.2);
  _0x45ed7a += zMA(_0x570729, _0x4557c2, 0.46, 0.86, 5.6, _0x2fce1f, 2.4, _0x56b500(_0x55f506(547)), _0x55f506(547));
  _0x45ed7a += zMA(_0x570729, _0x4557c2, 0.46, 0.86, 5.8, _0x57663e, 2.4, _0x56b500(_0x55f506(562)), "biceps");
  _0x45ed7a += zMA(_0x570729, _0x4557c2, 0.22, 0.62, 9.6, _0x589795, 0, _0x56b500(_0x55f506(577)), _0x55f506(577));
  _0x45ed7a += "<circle cx=\"" + zN(_0x65ac64[0]) + _0x55f506(499) + zN(_0x65ac64[1]) + "\" r=\"4.6\" fill=\"#d6cbc1\" stroke=\"" + ZM.ol + _0x55f506(875);
  _0x45ed7a += ZRR;
  _0x45ed7a += zHead(_0xeddf7d, _0x589795, _0x5b6a24);
  var _0x46f110;
  var _0xd466be = _0x66fa8a[6];
  if (_0xd466be == "n") {
    _0x46f110 = zAd(_0x570729, _0x589795, -2);
  } else if (_0xd466be == "c") {
    _0x46f110 = zAd(zAd(_0x570729, _0x5b6a24, -4), _0x589795, 10);
  } else if (_0xd466be == "p") {
    _0x46f110 = zAd(_0x52caaf, _0x589795, 3);
  } else if (_0xd466be == "k") {
    _0x46f110 = [_0x57ea9b[0], _0x57ea9b[1] - 10];
  } else if (_0xd466be == "f") {
    _0x46f110 = _0x2e0833;
  } else {
    var _0x17645a = zD(_0x66fa8a[2] + _0x54e2ab);
    _0x46f110 = zAd(_0x65ac64, _0x17645a, _0x54e2ab ? 8 : 0);
  }
  if (_0x28095d == "m") {
    var _0x55656e = _0x66fa8a[14] || [134, 0];
    var _0xbee504 = zN(_0x46f110[0]);
    var _0x52c5a0 = zN(_0x46f110[1]);
    var _0x2e15f1 = _0x66fa8a[16] || 0;
    var _0xfda44f = "#42505c";
    function _0x29759f() {
      var _0x29058b = _0x55f506;
      var _0x83cd79 = "";
      if (_0x656a34 == 2 || _0x656a34 == 3) {
        var _0x3c60d2 = zAd(zAd(_0x52caaf, _0x5e2cdf, 11), _0x5b6a24, 2);
        var _0x106c9d = zAd(zAd(_0x570729, _0x5e2cdf, 11), _0x5b6a24, 6);
        _0x83cd79 += "<line x1=\"" + zN(_0x3c60d2[0]) + _0x29058b(790) + zN(_0x3c60d2[1]) + _0x29058b(846) + zN(_0x106c9d[0]) + "\" y2=\"" + zN(_0x106c9d[1]) + _0x29058b(858) + _0xfda44f + _0x29058b(865) + zN(_0x52caaf[0] - 12) + _0x29058b(790) + zN(_0x52caaf[1] + 9) + _0x29058b(846) + zN(_0x52caaf[0] + 14) + "\" y2=\"" + zN(_0x52caaf[1] + 9) + _0x29058b(858) + _0xfda44f + "\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"" + zN(_0x52caaf[0]) + _0x29058b(790) + zN(_0x52caaf[1] + 12) + _0x29058b(846) + zN(_0x52caaf[0]) + _0x29058b(746) + ZG + "\" stroke=\"#7b8793\" stroke-width=\"3\"/>";
      }
      return _0x83cd79;
    }
    var _0x181c76 = "<rect x=\"" + (_0x55656e[0] - 6) + _0x55f506(793) + (ZG - 76) + "\" width=\"12\" height=\"76\" rx=\"2\" fill=\"#aab3bb\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/>";
    for (var _0x5b9e0d = 0; _0x5b9e0d < 7; _0x5b9e0d++) {
      _0x181c76 += "<line x1=\"" + (_0x55656e[0] - 6) + _0x55f506(790) + (ZG - 70 + _0x5b9e0d * 10) + _0x55f506(846) + (_0x55656e[0] + 6) + _0x55f506(746) + (ZG - 70 + _0x5b9e0d * 10) + _0x55f506(529);
    }
    var _0x112aa2 = "";
    if (_0x2e15f1 == 1) {
      var _0x53638d = zAd(_0x57ea9b, _0x205678, ZL * 0.8);
      _0x112aa2 = "<circle cx=\"" + zN(_0x53638d[0]) + "\" cy=\"" + zN(_0x53638d[1]) + _0x55f506(496) + _0xfda44f + _0x55f506(756);
    }
    var _0xffefe = _0x2e15f1 ? "" : _0x55f506(653) + (_0xbee504 - 5) + "\" y=\"" + (_0x52c5a0 - 2.4) + _0x55f506(689) + _0xfda44f + "\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/>";
    return _0x45ed7a + _0x29759f() + _0x181c76 + _0x112aa2 + _0xffefe + zLabel(_0x28095d);
  } else if (_0x28095d == "s") {
    var _0x15b55f = zN(_0x46f110[0]);
    _0x45ed7a += "<line x1=\"" + (_0x15b55f - 17) + "\" y1=\"4\" x2=\"" + (_0x15b55f - 17) + "\" y2=\"" + ZG + _0x55f506(507) + (_0x15b55f + 17) + _0x55f506(812) + (_0x15b55f + 17) + "\" y2=\"" + ZG + _0x55f506(519);
    _0x45ed7a += zPlate([_0x15b55f, zN(_0x46f110[1])], "b");
  } else if (_0x28095d == "c") {
    var _0x565663 = _0x66fa8a[14] || [128, 6];
    var _0x54950e = zN(_0x46f110[0]);
    var _0x214314 = zN(_0x46f110[1]);
    _0x45ed7a += _0x55f506(830) + _0x565663[0] + _0x55f506(790) + _0x565663[1] + "\" x2=\"" + _0x565663[0] + _0x55f506(746) + ZG + _0x55f506(784) + _0x565663[0] + "\" y1=\"" + _0x565663[1] + "\" x2=\"" + _0x54950e + _0x55f506(746) + _0x214314 + _0x55f506(730) + _0x565663[0] + _0x55f506(499) + _0x565663[1] + "\" r=\"3.6\" fill=\"#7b8793\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/><rect x=\"" + (_0x54950e - 5) + "\" y=\"" + (_0x214314 - 2.4) + "\" width=\"10\" height=\"4.8\" rx=\"2.4\" fill=\"#42505c\" stroke=\"var(--ink)\" stroke-width=\"1.2\"/>";
  } else {
    _0x45ed7a += zPlate([zN(_0x46f110[0]), zN(_0x46f110[1])], _0x28095d);
  }
  return _0x45ed7a + zLabel(_0x28095d);
}
function zLabel() {
  var _0x1961c = _0x166fc3;
  if (!ZLC) {
    return "";
  }
  var _0x59921d = ZAL[ZLC[2]] || "";
  var _0x2b9126 = ZLC[0];
  var _0x1bf7eb = ZLC[1];
  var _0x2effc8 = Math[_0x1961c(660)](30, _0x59921d[_0x1961c(735)] * 5.2 + 12);
  var _0x30aeda = _0x2b9126 > 70 ? 1 : -1;
  var _0x40add2 = _0x30aeda > 0 ? 8 + _0x2effc8 / 2 : 132 - _0x2effc8 / 2;
  var _0x227824 = 11;
  return _0x1961c(830) + zN(_0x40add2) + _0x1961c(790) + (_0x227824 + 7) + "\" x2=\"" + zN(_0x2b9126) + _0x1961c(746) + zN(_0x1bf7eb) + _0x1961c(753) + zN(_0x2b9126) + "\" cy=\"" + zN(_0x1bf7eb) + _0x1961c(607) + zN(_0x40add2 - _0x2effc8 / 2) + _0x1961c(793) + (_0x227824 - 8) + "\" width=\"" + zN(_0x2effc8) + _0x1961c(837) + zN(_0x40add2) + _0x1961c(793) + (_0x227824 + 3) + "\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"var(--ink)\" style=\"font-family:Tajawal,Tahoma,Arial,sans-serif\">" + _0x59921d + "</text>";
}
;
var _0x5bd7c4 = _0x5555;
(function (_0x5f20f5, _0xdf5327) {
  var _0x12dbc8 = _0x5555;
  var _0x32a732 = _0x5f20f5();
  while (true) {
    try {
      var _0x2446dd = parseInt(_0x12dbc8(557)) / 1 * (-parseInt(_0x12dbc8(588)) / 2) + -parseInt(_0x12dbc8(511)) / 3 * (parseInt(_0x12dbc8(469)) / 4) + -parseInt(_0x12dbc8(563)) / 5 * (parseInt(_0x12dbc8(569)) / 6) + parseInt(_0x12dbc8(543)) / 7 + -parseInt(_0x12dbc8(535)) / 8 * (-parseInt(_0x12dbc8(519)) / 9) + parseInt(_0x12dbc8(500)) / 10 + parseInt(_0x12dbc8(552)) / 11;
      if (_0x2446dd === _0xdf5327) {
        break;
      } else {
        _0x32a732.push(_0x32a732.shift());
      }
    } catch (_0x3a1fbe) {
      _0x32a732.push(_0x32a732.shift());
    }
  }
})(_0x5157, 741254);
function zFrontA(_0x288512, _0x39b8c7, _0x3ed82a, _0x4ab81e) {
  var _0x28c2e6 = _0x5555;
  ZK = _0x4ab81e;
  ZLC = null;
  ZPR = _0x39b8c7[_0x28c2e6(471)]("+")[0];
  ZRR = "";
  var _0x54636d = _0x288512[0] * Math.PI / 180;
  var _0x130774 = _0x288512[1] || 0;
  var _0x4e14a4 = (_0x288512[2] || 0) * Math.PI / 180;
  var _0x13b4ea = _0x288512[3] || 0;
  var _0x8f2c6c = [70, 100];
  function _0x1fa6cf(_0x2a33b9, _0x52e03b) {
    var _0x1be9d9 = _0x28c2e6;
    return [_0x8f2c6c[0] + _0x2a33b9 * Math[_0x1be9d9(574)](_0x4e14a4) - _0x52e03b * Math[_0x1be9d9(576)](_0x4e14a4), _0x8f2c6c[1] + _0x2a33b9 * Math.sin(_0x4e14a4) + _0x52e03b * Math[_0x1be9d9(574)](_0x4e14a4)];
  }
  var _0x2b1b36 = _0x1fa6cf(0, -ZT - 3);
  var _0xe7dae = _0x1fa6cf(-19, -ZT + 3 - _0x130774);
  var _0x135151 = _0x1fa6cf(19, -ZT + 3 - _0x130774);
  var _0x294b80 = ZA + ZB;
  var _0x15b063 = [_0xe7dae[0] - Math.sin(_0x54636d) * _0x294b80 * Math[_0x28c2e6(574)](_0x4e14a4) + Math.cos(_0x54636d) * _0x294b80 * Math.sin(_0x4e14a4), _0xe7dae[1] - Math[_0x28c2e6(576)](_0x54636d) * _0x294b80 * Math.sin(_0x4e14a4) + Math[_0x28c2e6(574)](_0x54636d) * _0x294b80 * Math[_0x28c2e6(574)](_0x4e14a4)];
  var _0x5b27a1 = [_0x135151[0] + Math[_0x28c2e6(576)](_0x54636d) * _0x294b80 * Math[_0x28c2e6(574)](_0x4e14a4) + Math[_0x28c2e6(574)](_0x54636d) * _0x294b80 * Math[_0x28c2e6(576)](_0x4e14a4), _0x135151[1] + Math.sin(_0x54636d) * _0x294b80 * Math[_0x28c2e6(576)](_0x4e14a4) + Math[_0x28c2e6(574)](_0x54636d) * _0x294b80 * Math.cos(_0x4e14a4)];
  var _0x59d3d2 = _0x1fa6cf(0, -ZT - 14);
  var _0x13818c = "";
  var _0x45d346 = {};
  _0x39b8c7[_0x28c2e6(471)]("+")[_0x28c2e6(527)](function (_0x5be1e8) {
    _0x45d346[_0x5be1e8] = 1;
  });
  function _0x262a41(_0x157959) {
    if (_0x45d346[_0x157959]) {
      return 1;
    } else {
      return 0;
    }
  }
  _0x13818c += zGround(70);
  function _0x2ff00d(_0x3ab247) {
    var _0xcbd424 = _0x28c2e6;
    var _0xfc6af = [70 + _0x3ab247 * 7, _0x8f2c6c[1]];
    var _0x13cd2a = [70 + _0x3ab247 * 10, _0x8f2c6c[1] + 28];
    var _0x1000a8 = [70 + _0x3ab247 * 13, ZG - 4];
    return _0xcbd424(483) + (_0x1000a8[0] + _0x3ab247 * 2) + _0xcbd424(550) + (ZG - 2) + _0xcbd424(521) + zTap(_0x13cd2a, _0x1000a8, 11, 8.4, ZM[_0xcbd424(528)], null, 1.2) + zMA(_0x13cd2a, _0x1000a8, 0.3, 0.7, 7, [0, 0], 0, 0, "") + zTap(_0xfc6af, _0x13cd2a, 15, 11.6, ZM[_0xcbd424(528)], null, 1.2) + zMA(_0xfc6af, _0x13cd2a, 0.55, 0.9, 7.4, [0, 0], 0, 0, "") + zTap(_0xfc6af, zMid(_0xfc6af, _0x13cd2a, 0.24), 16.6, 14.4, ZC.st, ZC[_0xcbd424(522)], 1.3);
  }
  _0x13818c += _0x2ff00d(-1) + _0x2ff00d(1);
  var _0x57af75 = _0x1fa6cf(0, 0);
  var _0x2a6fb3 = _0x1fa6cf(0, -ZT + 3);
  _0x13818c += zTap(_0x57af75, _0x2a6fb3, 34, 40, ZM[_0x28c2e6(528)], null, 1.3);
  _0x13818c += zMA(_0x1fa6cf(-18, -ZT * 0.74), _0x1fa6cf(-1, -ZT * 0.74), 0.5, 0.96, 6.4, [0, 0], 0, 0, "") + zMA(_0x1fa6cf(1, -ZT * 0.74), _0x1fa6cf(18, -ZT * 0.74), 0.5, 0.96, 6.4, [0, 0], 0, 0, "");
  [0.3, 0.5, 0.7][_0x28c2e6(527)](function (_0xbb6b17) {
    var _0x19446e = _0x28c2e6;
    var _0x280bd1 = -ZT * _0xbb6b17 * 0.8;
    _0x13818c += zMA(_0x1fa6cf(-8, -ZT * 0.05 + _0x280bd1 * 0.9), _0x1fa6cf(-1, -ZT * 0.05 + _0x280bd1 * 0.9), 0.5, 0.92, 3, [0, 0], 0, _0x262a41("abs"), _0x19446e(529)) + zMA(_0x1fa6cf(1, -ZT * 0.05 + _0x280bd1 * 0.9), _0x1fa6cf(8, -ZT * 0.05 + _0x280bd1 * 0.9), 0.5, 0.92, 3, [0, 0], 0, _0x262a41(_0x19446e(529)), "abs");
  });
  _0x13818c += zMA(_0x1fa6cf(-16, -ZT * 0.15), _0x1fa6cf(-14, -ZT * 0.62), 0.5, 0.9, 3.6, [0, 0], 0, _0x262a41(_0x28c2e6(529)), _0x28c2e6(529)) + zMA(_0x1fa6cf(16, -ZT * 0.15), _0x1fa6cf(14, -ZT * 0.62), 0.5, 0.9, 3.6, [0, 0], 0, _0x262a41(_0x28c2e6(529)), _0x28c2e6(529));
  _0x13818c += zTap(_0x57af75, _0x1fa6cf(0, -ZT * 0.12), 36, 35, ZC.st, null, 1.2);
  _0x13818c += zMA(_0xe7dae, _0x2b1b36, 0.5, 1, 6.6, [0, 0], 0, _0x262a41(_0x28c2e6(488)), _0x28c2e6(488)) + zMA(_0x2b1b36, _0x135151, 0.5, 1, 6.6, [0, 0], 0, _0x262a41(_0x28c2e6(488)), _0x28c2e6(488));
  function _0x5f6e0e(_0x39cd9f, _0x557b34) {
    var _0x374112 = _0x28c2e6;
    return zTap(_0x39cd9f, _0x557b34, 11, 7.6, ZM[_0x374112(528)], null, 1.2) + zMA(_0x39cd9f, _0x557b34, 0.62, 0.5, 5.6, [0, 0], 0, 0, "") + zMA(_0x39cd9f, _0x557b34, 0.3, 0.5, 6.2, [0, 0], 0, 0, "") + _0x374112(548) + zN(_0x557b34[0]) + "\" cy=\"" + zN(_0x557b34[1]) + _0x374112(561) + ZM.ol + _0x374112(559);
  }
  _0x13818c += _0x5f6e0e(_0xe7dae, _0x15b063) + _0x5f6e0e(_0x135151, _0x5b27a1);
  _0x13818c += zMA(_0xe7dae, _0x15b063, 0.12, 0.36, 8.6, [0, 0], 0, _0x262a41(_0x28c2e6(542)), "shoulder") + zMA(_0x135151, _0x5b27a1, 0.12, 0.36, 8.6, [0, 0], 0, _0x262a41(_0x28c2e6(542)), _0x28c2e6(542));
  _0x13818c += zTap(_0x2b1b36, _0x1fa6cf(0, -ZT - 8), 8, 8, _0x28c2e6(487), null, 1.3);
  _0x13818c += ZRR;
  _0x13818c += _0x28c2e6(548) + zN(_0x59d3d2[0]) + _0x28c2e6(550) + zN(_0x59d3d2[1]) + _0x28c2e6(502) + ZC.hr + _0x28c2e6(473) + zN(_0x59d3d2[0]) + _0x28c2e6(550) + zN(_0x59d3d2[1] + 1.8) + _0x28c2e6(495) + ZC.sk + "\" stroke=\"var(--ink)\" stroke-width=\"1.1\"/><path d=\"M" + zN(_0x59d3d2[0] - 9) + " " + zN(_0x59d3d2[1] - 1) + " C" + zN(_0x59d3d2[0] - 8) + " " + zN(_0x59d3d2[1] - 10) + " " + zN(_0x59d3d2[0] + 8) + " " + zN(_0x59d3d2[1] - 10) + " " + zN(_0x59d3d2[0] + 9) + " " + zN(_0x59d3d2[1] - 1) + " C" + zN(_0x59d3d2[0] + 5) + " " + zN(_0x59d3d2[1] - 5.6) + " " + zN(_0x59d3d2[0] - 5) + " " + zN(_0x59d3d2[1] - 5.6) + " " + zN(_0x59d3d2[0] - 9) + " " + zN(_0x59d3d2[1] - 1) + _0x28c2e6(590) + ZC.hr + _0x28c2e6(468) + zN(_0x59d3d2[0] - 3.3) + _0x28c2e6(550) + zN(_0x59d3d2[1] + 0.8) + _0x28c2e6(573) + zN(_0x59d3d2[0] + 3.3) + _0x28c2e6(550) + zN(_0x59d3d2[1] + 0.8) + _0x28c2e6(594) + zN(_0x59d3d2[0] - 3.3) + _0x28c2e6(550) + zN(_0x59d3d2[1] + 0.9) + _0x28c2e6(582) + zN(_0x59d3d2[0] + 3.3) + _0x28c2e6(550) + zN(_0x59d3d2[1] + 0.9) + "\" r=\"1\" fill=\"var(--ink)\"/><path d=\"M" + zN(_0x59d3d2[0] - 2.6) + " " + zN(_0x59d3d2[1] + 6.2) + " Q" + zN(_0x59d3d2[0]) + " " + zN(_0x59d3d2[1] + 7.8) + " " + zN(_0x59d3d2[0] + 2.6) + " " + zN(_0x59d3d2[1] + 6.2) + _0x28c2e6(496);
  if (_0x3ed82a == "b") {
    _0x13818c += "<line x1=\"" + zN(_0x15b063[0] - 15) + _0x28c2e6(480) + zN(_0x15b063[1]) + _0x28c2e6(575) + zN(_0x5b27a1[0] + 15) + _0x28c2e6(553) + zN(_0x5b27a1[1]) + _0x28c2e6(490) + ZC[_0x28c2e6(485)] + "\" stroke-width=\"3\" stroke-linecap=\"round\"/>" + zPlate([zN(_0x15b063[0] - 17), zN(_0x15b063[1])], "b")[_0x28c2e6(549)](/r="12"/, _0x28c2e6(526)) + zPlate([zN(_0x5b27a1[0] + 17), zN(_0x5b27a1[1])], "b")[_0x28c2e6(549)](/r="12"/, "r=\"10\"");
  } else if (_0x13b4ea == 1) {
    _0x13818c += zPlate(_0x5b27a1, "d");
  } else {
    _0x13818c += zPlate(_0x15b063, "d") + zPlate(_0x5b27a1, "d");
  }
  return _0x13818c + zLabel();
}
var ZP = {};
function zLerp(_0x297dbf, _0x59fdf6, _0x2d4856) {
  var _0x13e36b = _0x5555;
  var _0x5d25da = [];
  var _0x38951a;
  for (_0x38951a = 0; _0x38951a < _0x297dbf.length || _0x38951a < _0x59fdf6[_0x13e36b(481)]; _0x38951a++) {
    var _0x34933b = _0x297dbf[_0x38951a];
    var _0x4e007e = _0x59fdf6[_0x38951a];
    _0x5d25da[_0x38951a] = typeof _0x34933b == "number" && typeof _0x4e007e == _0x13e36b(547) ? _0x34933b + (_0x4e007e - _0x34933b) * _0x2d4856 : _0x34933b ?? _0x4e007e;
  }
  return _0x5d25da;
}
var ZECC = {
  squat: 1,
  fsquat: 1,
  gob: 1,
  lunge: 1,
  lungeD: 1,
  bulg: 1,
  rdl: 1
};
function zSm(_0x787198) {
  return _0x787198 * _0x787198 * _0x787198 * (_0x787198 * (_0x787198 * 6 - 15) + 10);
}
var ZSPD = 10000;
var ZREP = 3;
function zEase(_0x3b0c01, _0x5744cc) {
  var _0x3b34cb = ZSPD;
  var _0x304190 = _0x3b34cb / 3;
  var _0x27c882 = ZECC[_0x5744cc];
  var _0x3b9af2 = ZREP * _0x3b34cb + _0x304190;
  var _0x5c7deb = _0x3b0c01 % _0x3b9af2;
  if (_0x5c7deb >= ZREP * _0x3b34cb) {
    return 0;
  }
  _0x5c7deb = _0x5c7deb % _0x3b34cb / _0x3b34cb;
  var _0x12525f = 0.1;
  var _0x4c8547 = _0x27c882 ? 0.5 : 0.35;
  var _0x130f14 = _0x27c882 ? 0.6 : 0.45;
  var _0x3f6e79 = _0x27c882 ? 0.9 : 0.85;
  if (_0x5c7deb < _0x12525f) {
    return 0;
  }
  if (_0x5c7deb < _0x4c8547) {
    return zSm((_0x5c7deb - _0x12525f) / (_0x4c8547 - _0x12525f));
  }
  if (_0x5c7deb < _0x130f14) {
    return 1;
  }
  if (_0x5c7deb < _0x3f6e79) {
    return 1 - zSm((_0x5c7deb - _0x130f14) / (_0x3f6e79 - _0x130f14));
  }
  return 0;
}
function zDraw(_0x54ce4a, _0x2b17da) {
  var _0x226342 = _0x5555;
  var _0xc2aee9 = ZP[_0x54ce4a[_0x226342(503)].k];
  if (!_0xc2aee9) {
    return;
  }
  var _0x2c3dfe = zLerp(_0xc2aee9.A, _0xc2aee9.B, _0x2b17da);
  _0x54ce4a[_0x226342(476)] = _0xc2aee9.v == "F" ? zFrontB(_0x2c3dfe, _0x54ce4a[_0x226342(503)].m, _0x54ce4a[_0x226342(503)].t, _0x2b17da) : _0xc2aee9.v == "f" ? zFrontA(_0x2c3dfe, _0x54ce4a[_0x226342(503)].m, _0x54ce4a[_0x226342(503)].t, _0x2b17da) : zSideA(_0x2c3dfe, _0x54ce4a.dataset.m, _0x54ce4a[_0x226342(503)].t, _0x2b17da);
}
function zStart() {
  var _0x5505ba = _0x5555;
  if (window[_0x5505ba(593)]) {
    return;
  }
  var _0x5f9511 = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var _0x4173ef = 0;
  function _0x340d1c(_0x4c2c3d) {
    var _0x14b63d = _0x5505ba;
    window.ZAN = requestAnimationFrame(_0x340d1c);
    if (document[_0x14b63d(579)] || _0x4c2c3d - _0x4173ef < 33) {
      return;
    }
    _0x4173ef = _0x4c2c3d;
    var _0x12dd77 = window[_0x14b63d(592)] || 800;
    [].forEach[_0x14b63d(546)](document[_0x14b63d(464)]("svg.lz"), function (_0x379230) {
      var _0x51ebff = _0x14b63d;
      var _0x339f4c = _0x379230[_0x51ebff(506)]();
      if (!_0x339f4c[_0x51ebff(520)] || _0x339f4c.bottom < -20 || _0x339f4c[_0x51ebff(555)] > _0x12dd77 + 20) {
        return;
      }
      zDraw(_0x379230, _0x5f9511 ? 0 : zEase(_0x4c2c3d, _0x379230[_0x51ebff(503)].k));
    });
  }
  window[_0x5505ba(593)] = requestAnimationFrame(_0x340d1c);
}
ZP[_0x5bd7c4(540)] = {
  A: [270, 140, 0, 100, 185, 1, "h"],
  B: [270, 0, 0, 100, 185, 1, "h"]
};
ZP.incline = {
  A: [330, 165, 350, 100, 185, 1, "h"],
  B: [330, 340, 340, 100, 185, 1, "h"]
};
ZP[_0x5bd7c4(537)] = {
  A: [255, 140, 0, 100, 185, 1, "h"],
  B: [255, 0, 0, 100, 185, 1, "h"]
};
ZP.floorpress = {
  A: [270, 115, 0, 55, 160, 3, "h"],
  B: [270, 0, 0, 55, 160, 3, "h"]
};
ZP.flye = {
  A: [270, 0, 350, 100, 185, 1, "h"],
  B: [270, 125, 70, 100, 185, 1, "h"]
};
ZP[_0x5bd7c4(524)] = {
  A: [330, 340, 350, 100, 185, 1, "h"],
  B: [330, 150, 80, 100, 185, 1, "h"]
};
ZP[_0x5bd7c4(571)] = {
  A: [270, 0, 0, 100, 185, 1, "h"],
  B: [270, 240, 240, 100, 185, 1, "h"]
};
ZP.dead = {
  A: [55, 180, 180, 125, 195, 0, "h"],
  B: [0, 180, 180, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(466)] = {
  A: [0, 180, 180, 178, 178, 0, "h"],
  B: [75, 180, 180, 165, 185, 0, "h"]
};
ZP[_0x5bd7c4(513)] = {
  A: [70, 180, 180, 150, 190, 0, "h"],
  B: [70, 275, 175, 150, 190, 0, "h"]
};
ZP.rowi = {
  A: [60, 180, 180, 150, 190, 0, "h", 0, null, null, 0, 0, 62, 1],
  B: [60, 275, 175, 150, 190, 0, "h", 0, null, null, 0, 0, 62, 1]
};
ZP[_0x5bd7c4(584)] = {
  A: [70, 180, 180, 150, 190, 0, "h", 0, null, null, 0, 0, 48, 2],
  B: [70, 275, 175, 150, 190, 0, "h", 0, null, null, 0, 0, 48, 2]
};
ZP.gm = {
  A: [0, 200, 20, 178, 178, 0, "n"],
  B: [75, 200, 20, 165, 185, 0, "n"]
};
ZP.ohp = {
  A: [0, 150, 0, 180, 180, 0, "h"],
  B: [0, 30, 15, 180, 180, 0, "h"]
};
ZP.ohps = {
  A: [0, 150, 0, 90, 180, 2, "h"],
  B: [0, 30, 15, 90, 180, 2, "h"]
};
ZP[_0x5bd7c4(507)] = {
  A: [0, 180, 180, 180, 180, 0, "h"],
  B: [0, 100, 235, 180, 180, 0, "h"]
};
ZP.bnp = {
  A: [0, 205, 30, 180, 180, 0, "h"],
  B: [0, 10, 5, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(585)] = {
  A: [0, 140, 330, 90, 180, 2, "h"],
  B: [0, 20, 5, 90, 180, 2, "h"]
};
ZP[_0x5bd7c4(510)] = {
  A: [0, 180, 180, 180, 180, 0, "h"],
  B: [0, 95, 95, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(544)] = {
  A: [75, 180, 180, 165, 185, 0, "h"],
  B: [75, 240, 240, 165, 185, 0, "h"]
};
ZP[_0x5bd7c4(475)] = {
  A: [0, 175, 175, 180, 180, 0, "h"],
  B: [0, 172, 40, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(581)] = {
  A: [335, 195, 190, 90, 180, 2, "h"],
  B: [335, 190, 35, 90, 180, 2, "h"]
};
ZP.curlc = {
  A: [45, 170, 170, 90, 180, 2, "h"],
  B: [45, 165, 25, 90, 180, 2, "h"]
};
ZP[_0x5bd7c4(598)] = {
  A: [270, 0, 250, 100, 185, 1, "h"],
  B: [270, 0, 0, 100, 185, 1, "h"]
};
ZP[_0x5bd7c4(558)] = {
  A: [0, 0, 255, 180, 180, 0, "h"],
  B: [0, 0, 0, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(477)] = {
  A: [70, 265, 180, 150, 190, 0, "h"],
  B: [70, 265, 265, 150, 190, 0, "h"]
};
ZP[_0x5bd7c4(509)] = {
  A: [0, 200, 20, 180, 180, 0, "n"],
  B: [30, 200, 20, 100, 205, 0, "n"]
};
ZP.fsquat = {
  A: [10, 110, 330, 180, 180, 0, "c"],
  B: [20, 110, 330, 100, 205, 0, "c"]
};
ZP[_0x5bd7c4(560)] = {
  A: [0, 120, 330, 180, 180, 0, "h"],
  B: [15, 120, 330, 100, 205, 0, "h"]
};
ZP[_0x5bd7c4(472)] = {
  A: [0, 180, 180, 180, 180, 0, "n", 0, 180, 180, 0, 0, 80],
  B: [0, 180, 180, 90, 180, 0, "n", 0, 203, 265, 0, 0, 80]
};
ZP.lungeD = {
  A: [0, 180, 180, 180, 180, 0, "h", 0, 180, 180, 0, 0, 80],
  B: [0, 180, 180, 90, 180, 0, "h", 0, 203, 265, 0, 0, 80]
};
ZP[_0x5bd7c4(515)] = {
  A: [0, 180, 180, 150, 185, 0, "h", 0, 225, 255, 0, 0, 86, 3],
  B: [0, 180, 180, 95, 180, 0, "h", 0, 215, 270, 0, 0, 86, 3]
};
ZP[_0x5bd7c4(470)] = {
  A: [280, 95, 95, 60, 165, 0, "p", 0, null, null, 0, 0, 102],
  B: [285, 95, 95, 100, 175, 0, "p", 0, null, null, 0, 0, 102]
};
ZP[_0x5bd7c4(505)] = {
  A: [270, 95, 95, 60, 165, 0, "p", 0, null, null, 0, 0, 102],
  B: [285, 95, 95, 100, 175, 0, "p", 0, null, null, 0, 0, 102]
};
ZP[_0x5bd7c4(486)] = {
  A: [0, 180, 180, 100, 180, 0, "h", 14, 180, 180, 1],
  B: [0, 180, 180, 180, 180, 0, "h", 14, 180, 180, 1]
};
ZP[_0x5bd7c4(482)] = {
  A: [0, 180, 180, 178, 178, 0, "h", 0, 180, 180],
  B: [80, 180, 180, 178, 178, 0, "h", 0, 272, 272]
};
ZP[_0x5bd7c4(517)] = {
  A: [0, 200, 20, 178, 178, 0, "n", 0],
  B: [0, 200, 20, 178, 178, 0, "n", 9]
};
ZP[_0x5bd7c4(499)] = {
  A: [0, 180, 180, 178, 178, 0, "h", 0],
  B: [0, 180, 180, 178, 178, 0, "h", 9]
};
ZP[_0x5bd7c4(493)] = {
  A: [10, 170, 170, 90, 180, 2, "k", 0],
  B: [10, 170, 170, 90, 180, 2, "k", 8]
};
ZP[_0x5bd7c4(562)] = {
  A: [10, 175, 175, 180, 270, 0, "h", 0, null, null, 0, 0, 30],
  B: [80, 100, 100, 150, 270, 0, "h", 0, null, null, 0, 0, 30]
};
ZP[_0x5bd7c4(504)] = {
  A: [0, 140, 140, 180, 180, 0, "h"],
  B: [0, 220, 220, 180, 180, 0, "h"]
};
ZP[_0x5bd7c4(516)] = {
  A: [270, 125, 310, 55, 160, 3, "c"],
  B: [318, 125, 310, 55, 160, 3, "c"]
};
ZP[_0x5bd7c4(566)] = {
  A: [335, 100, 95, 50, 150, 4, "h"],
  B: [335, 70, 35, 50, 150, 4, "h"]
};
ZP[_0x5bd7c4(587)] = {
  A: [0, 180, 180, 165, 190, 0, "h", 0, 200, 170],
  B: [0, 180, 180, 195, 170, 0, "h", 0, 160, 190]
};
ZP[_0x5bd7c4(591)] = {
  A: [270, 100, 100, 85, 85, 3, "f", 0, null, null, 0, 0, 70],
  B: [270, 100, 100, 20, 20, 3, "f", 0, null, null, 0, 0, 70]
};
ZP[_0x5bd7c4(578)] = {
  A: [20, 150, 92, 90, 180, 2, "h", 0, null, null, 0, 55],
  B: [20, 150, 92, 90, 180, 2, "h", 0, null, null, 0, -55]
};
ZP[_0x5bd7c4(572)] = {
  v: "f",
  A: [0, 0, 0],
  B: [0, 8, 0]
};
ZP[_0x5bd7c4(474)] = {
  v: "f",
  A: [8, 0, 0],
  B: [85, 0, 0]
};
ZP[_0x5bd7c4(565)] = {
  v: "f",
  A: [2, 0, -14, 1],
  B: [2, 0, 14, 1]
};
ZP[_0x5bd7c4(589)] = ZP.shrug;
for (var q in ZP) {
  if (!ZP[q].v) {
    ZP[q].v = "s";
  }
}
var ZN = {
  "بنش بريس مسطح": ["bench", _0x5bd7c4(536)],
  "بنش بريس مائل": [_0x5bd7c4(489), _0x5bd7c4(536)],
  "بنش بريس منحدر": [_0x5bd7c4(537), _0x5bd7c4(536)],
  "بنش بريس بقبضة ضيقة": [_0x5bd7c4(540), _0x5bd7c4(597)],
  "ضغط دمبل مسطح": [_0x5bd7c4(540), _0x5bd7c4(536)],
  "ضغط دمبل مائل": [_0x5bd7c4(489), "chest"],
  "ضغط دمبل منحدر": [_0x5bd7c4(537), "chest"],
  "ضغط دمبل على الأرض": ["floorpress", "chest"],
  "فلاي دمبل مسطح": ["flye", _0x5bd7c4(536)],
  "فلاي دمبل مائل": ["flyei", "chest"],
  "بلوفر بالدمبل": [_0x5bd7c4(571), "chest+back"],
  "ضغط دمبل بقبضة محايدة": ["bench", "chest"],
  "ديد ليفت": ["dead", _0x5bd7c4(491)],
  "تجديف بالبار": [_0x5bd7c4(513), _0x5bd7c4(518)],
  "تجديف بالبار بقبضة سفلية": [_0x5bd7c4(513), _0x5bd7c4(512)],
  "تجديف بيندلاي": ["row", "back"],
  "شراغز بالبار": [_0x5bd7c4(572), _0x5bd7c4(488)],
  "جود مورنينج": ["gm", "back+ham"],
  "تجديف دمبل بذراع واحدة": [_0x5bd7c4(584), "back"],
  "تجديف دمبل بإسناد الصدر على بنش مائل": ["rowi", "back"],
  "تجديف دمبل بالذراعين": ["row", _0x5bd7c4(518)],
  "شراغز بالدمبل": [_0x5bd7c4(572), "traps"],
  "رفرفة خلفية بالدمبل": [_0x5bd7c4(544), _0x5bd7c4(583)],
  "ضغط كتف بالبار واقف": [_0x5bd7c4(545), "shoulder"],
  "ضغط كتف بالبار جالس": [_0x5bd7c4(530), _0x5bd7c4(542)],
  "سحب البار للذقن": [_0x5bd7c4(507), "shoulder+traps"],
  "ضغط خلف الرقبة": [_0x5bd7c4(467), "shoulder+triceps"],
  "ضغط كتف دمبل جالس": [_0x5bd7c4(530), _0x5bd7c4(542)],
  "ضغط أرنولد": ["arn", "shoulder"],
  "رفرفة جانبية": [_0x5bd7c4(474), "shoulder"],
  "رفرفة أمامية": [_0x5bd7c4(510), _0x5bd7c4(542)],
  "رفرفة خلفية مائلة": [_0x5bd7c4(544), "shoulder+back"],
  "كيرل بار مستقيم": ["curl", "biceps"],
  "كيرل بار EZ": [_0x5bd7c4(475), _0x5bd7c4(568)],
  "كيرل بار بقبضة واسعة": [_0x5bd7c4(475), _0x5bd7c4(568)],
  "كيرل بار بقبضة ضيقة": ["curl", _0x5bd7c4(568)],
  "كيرل بار عكسي": ["curl", _0x5bd7c4(498)],
  "كيرل دمبل واقف": [_0x5bd7c4(475), "biceps"],
  "كيرل دمبل بالتبادل": ["curl", _0x5bd7c4(568)],
  "كيرل دمبل مائل": [_0x5bd7c4(581), "biceps"],
  "هامر كيرل": [_0x5bd7c4(475), _0x5bd7c4(498)],
  "كيرل تركيز": [_0x5bd7c4(586), _0x5bd7c4(568)],
  "فرنش بريس بالبار EZ": ["skull", _0x5bd7c4(478)],
  "فرنش بريس بالبار خلف الرأس": [_0x5bd7c4(558), _0x5bd7c4(478)],
  "تراي أوفر هيد بدمبل": ["toh", _0x5bd7c4(478)],
  "كيك باك": [_0x5bd7c4(477), _0x5bd7c4(478)],
  "فرنش بريس نايم بالدمبل": ["skull", _0x5bd7c4(478)],
  "ضغط دمبل بقبضة ضيقة": [_0x5bd7c4(540), "triceps+chest"],
  "سكوات خلفي": [_0x5bd7c4(509), "quads+glutes"],
  "سكوات أمامي": [_0x5bd7c4(577), _0x5bd7c4(484)],
  "لانجز بالبار": [_0x5bd7c4(472), _0x5bd7c4(484)],
  "هيب ثراست بالبار": [_0x5bd7c4(470), _0x5bd7c4(463)],
  "جوبلت سكوات": [_0x5bd7c4(560), _0x5bd7c4(484)],
  "لانجز بالدمبل": ["lungeD", _0x5bd7c4(484)],
  "ستيب أب بالدمبل": [_0x5bd7c4(486), "quads+glutes"],
  "جلوت بريدج بالدمبل": [_0x5bd7c4(505), _0x5bd7c4(541)],
  "بلغاري سبليت سكوات": ["bulg", _0x5bd7c4(484)],
  "روماني ديد ليفت": [_0x5bd7c4(466), "ham"],
  "ستيف ليج ديد ليفت": [_0x5bd7c4(466), _0x5bd7c4(534)],
  "روماني ديد ليفت بالدمبل": [_0x5bd7c4(466), "ham"],
  "ديد ليفت بساق واحدة": [_0x5bd7c4(482), _0x5bd7c4(580)],
  "سمانة واقف بالبار": [_0x5bd7c4(517), _0x5bd7c4(497)],
  "سمانة واقف بالدمبل": [_0x5bd7c4(499), "calves"],
  "سمانة جالس بالدمبل": ["calfs", _0x5bd7c4(497)],
  "رولاوت بالبار": [_0x5bd7c4(562), _0x5bd7c4(494)],
  "لاندماين تويست بالبار": [_0x5bd7c4(504), _0x5bd7c4(529)],
  "كرانش بدمبل": ["crunch", "abs"],
  "ثني جانبي بالدمبل": ["side", _0x5bd7c4(529)],
  "روسيان تويست بدمبل": [_0x5bd7c4(566), "abs"],
  "فارمر كاري": [_0x5bd7c4(587), "forearm+traps"],
  "رفع الرجل بدمبل بين القدمين": [_0x5bd7c4(591), _0x5bd7c4(529)],
  "ريست كيرل بالبار": [_0x5bd7c4(578), _0x5bd7c4(596)],
  "ريست كيرل عكسي بالبار": [_0x5bd7c4(578), _0x5bd7c4(596)],
  "ريست كيرل بالدمبل": [_0x5bd7c4(578), _0x5bd7c4(596)]
};
var EXK = ["bench", _0x5bd7c4(489), "squat", _0x5bd7c4(501), _0x5bd7c4(466), _0x5bd7c4(513), _0x5bd7c4(545), _0x5bd7c4(475), _0x5bd7c4(598)];
var EXM = [_0x5bd7c4(536), _0x5bd7c4(536), "quads+glutes", _0x5bd7c4(491), "ham", _0x5bd7c4(518), _0x5bd7c4(542), "biceps", "triceps"];
function zEx(_0x1cf7c7, _0x28a475) {
  var _0xbce872 = _0x5bd7c4;
  var _0x59bd4c = +_0x1cf7c7.dataset.i;
  var _0x3c0ed2 = ZP[EXK[_0x59bd4c]];
  if (!_0x3c0ed2) {
    return;
  }
  _0x1cf7c7[_0xbce872(476)] = zSideA(zLerp(_0x3c0ed2.A, _0x3c0ed2.B, _0x28a475), EXM[_0x59bd4c], EX[_0x59bd4c][2], _0x28a475);
}
var wiping = false;
function save() {
  var _0x2b18df = _0x5bd7c4;
  try {
    localStorage[_0x2b18df(567)](_0x2b18df(508), JSON[_0x2b18df(492)]({
      p: {
        sex: $(_0x2b18df(570)).value,
        age: $("age")[_0x2b18df(531)],
        w: $("w")[_0x2b18df(531)],
        h: $("h")[_0x2b18df(531)],
        act: $(_0x2b18df(532)).value,
        goal: $(_0x2b18df(465))[_0x2b18df(531)],
        n: $("n").value
      },
      T: T,
      plan: plan,
      cl: cl
    }));
  } catch (_0x5a20f1) {}
}
function restore() {
  var _0x570555 = _0x5bd7c4;
  try {
    var _0x28a2ab = JSON[_0x570555(595)](localStorage.getItem(_0x570555(508)) || _0x570555(554));
    if (!_0x28a2ab || !_0x28a2ab.p) {
      return false;
    }
    for (var _0x58633f in _0x28a2ab.p) {
      var _0x3648cc = $(_0x58633f);
      if (_0x3648cc) {
        _0x3648cc.value = _0x28a2ab.p[_0x58633f];
      }
    }
    cl = (_0x28a2ab.cl || [])[_0x570555(523)](function (_0x2e04cd) {
      return F[_0x2e04cd[0]];
    });
    if (_0x28a2ab.T && _0x28a2ab[_0x570555(533)] && _0x28a2ab[_0x570555(533)].length && _0x28a2ab[_0x570555(533)].every(function (_0x1efd87) {
      return S[_0x1efd87.slot] && F[_0x1efd87.P] && F[_0x1efd87.C];
    })) {
      T = _0x28a2ab.T;
      plan = _0x28a2ab[_0x570555(533)];
      return true;
    }
    return false;
  } catch (_0x1fc7ef) {
    return false;
  }
}
function wipe() {
  var _0x5a9e93 = _0x5bd7c4;
  if (!wiping) {
    wiping = true;
    $("wipeBtn").textContent = "اضغط تاني للتأكيد";
    return;
  }
  wiping = false;
  $(_0x5a9e93(551))[_0x5a9e93(479)] = _0x5a9e93(525);
  try {
    localStorage[_0x5a9e93(556)]("gymawi");
    localStorage[_0x5a9e93(556)](_0x5a9e93(539));
    localStorage.removeItem("gymawi_w");
    localStorage[_0x5a9e93(556)](_0x5a9e93(514));
    localStorage.removeItem(_0x5a9e93(538));
    localStorage[_0x5a9e93(556)]("gymawi_d");
    localStorage.removeItem("pump_plan_submitted");
  } catch (_0x6aee9f) {}
  try {
    localStorage[_0x5a9e93(556)]("gymawi_pro");
  } catch (_0x198492) {}
  PRO = false;
  applyPro();
  HIST = {};
  DL = {};
  WL = [];
  greet();
  wDraw();
  cDraw();
  wkDraw(1);
  rpDraw();
  cl = [];
  CU = [];
  drawC();
  $(_0x5a9e93(564)).textContent = "اتمسحت بياناتك من الجهاز.";
}
function _0x5157() {
  var _0x59567f = ["yMfZzq", "ywjZ", "B2HWCW", "DMfSDwu", "ywn0", "CgXHBG", "AgfT", "og9gDu1VuW", "y2HLC3q", "zgvJBgLUzq", "z3LTyxDPx2G", "y3vZDa", "yMvUy2G", "z2X1DgvZ", "C2HVDwXKzxi", "mJmZmtK4merXyNnzzW", "CMvHCG", "B2HW", "y2fSBa", "BNvTyMvY", "pgnPCMnSzsbJEd0I", "CMvWBgfJzq", "iIbJEt0I", "D2LWzuj0BG", "mJu2mdqYodjgtMzmrKO", "iIb5mJ0I", "BNvSBa", "Dg9W", "CMvTB3zLsxrLBq", "otiWnu5dzevsra", "Dg9O", "iIbZDhjVA2uTD2LKDgG9iJeUmIiVpG", "z29I", "iIbYpsi0lJyIigzPBgW9iInKnMnIyZeIihn0CM9Rzt0I", "CM9SBa", "mtC1mJm5nuzXDg9MDG", "D2LWzu1ZzW", "C2LKzq", "CNvZCW", "C2v0sxrLBq", "yMLJzxbZ", "mtHqqvnOvLy", "C2v4", "ChvSBg92zxi", "C2HYDwC", "iIbYEd0Ims45iIbYEt0Ims41iIbMAwXSpsiJzMzMiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0IlJCIlZ48zwXSAxbZzsbJEd0I", "y29Z", "iIb4mJ0I", "C2LU", "zNnXDwf0", "D3jPC3q", "AgLKzgvU", "AgfTk2DSDxrLCW", "y3vYBgK", "iIbYpsiXiIbMAwXSpsj2yxiOls1PBMSPiI8+pgnPCMnSzsbJEd0I", "C2HVDwXKzxiRyMfJAW", "CM93mq", "yxjU", "y3vYBgm", "zMfYBwvY", "mJCWAxbctgnR", "C2HYDwDe", "wIiGzMLSBd0I", "BgvNCG", "Aw5UzxjizwLNAhq", "wKfo", "iIbYEd0Ims45iIbYEt0Ims41iIbMAwXSpsiJzMzMiIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0IlJCIlZ48y2LYy2XLign4psi", "CgfYC2u", "zM9YzwfYBq", "DhjPy2vWCYTJAgvZDa", "C2T1BgW", "z2X1DgvZk3f1ywrZ", "CxvLCNLtzwXLy3rVCKfSBa", "z29HBa", "CMrS", "yM5W", "iI8+pgvSBgLWC2uGy3G9iG", "ndb0zvDkzwq", "DgHYDxn0", "C3bSAxq", "BhvUz2u", "iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims43iI8+pgvSBgLWC2uGy3G9iG", "Bgf0", "y3vYBa", "Aw5Uzxjive1m", "A2LJAW", "DhjPy2vWCW", "Dgv4DenVBNrLBNq", "iIb5mt0I", "BgvUz3rO", "C2XKBa", "pgvSBgLWC2uGy3G9iG", "CxvHzhmRz2X1DgvZ", "CgWZ", "C3rLCa", "i2m5yMvIna", "DhjHChm", "Aw5JBgLUzq", "iIbZDhjVA2u9iG", "yMfJAYTOyw0", "C3rYAw5NAwz5", "y2fSzNm", "ywjZk3nOB3vSzgvY", "iIbYEd0Ioc42iIbYEt0IosiGzMLSBd0I", "iIbZDhjVA2u9iIm5ytrHm2eIihn0CM9Rzs13Awr0Ad0Ims4XiIbMAwXSpsjUB25LiIbZDhjVA2uTBgLUzwnHCd0ICM91BMqIlZ4", "y2fSDMvZ", "yMLJzxbZk2zVCMvHCM0", "y2fSzMq", "mtG0nJC1mgrtswPmvq", "zgvHza", "iIbYpsiXmc42iIbMAwXSpsi", "zgf0yxnLDa", "DhDPC3rI", "yNjPzgDL", "z2v0qM91BMrPBMDdBgLLBNrszwn0", "DxbY", "z3LTyxDP", "C3f1yxq", "zNjHAxnL", "mZG5otDlv3DHuNu", "yMfJAYTIAwnLChm", "CM93", "z3LTyxDPx2nOyxq", "yNvSzW", "y3j1BMnO", "y2fSzMi", "yMfJAW", "mJG3odKXmwviq01LzW", "D2LKDgG", "iIbYEd0InY41iIbYEt0ImY42iIbMAwXSpsiJztLLowu2iIbZDhjVA2u9iNzHCIGTlwLUAYKIihn0CM9Rzs13Awr0Ad0Ims40iI8+", "C3qY", "zMLSDgvY", "zMX5zwK", "2kFzHDIZ2k0G2ypzHcdyQnMk2kFzHTIN2kRzIG", "CJ0ImtaI", "zM9YrwfJAa"];
  _0x5157 = function () {
    return _0x59567f;
  };
  return _0x5157();
}
ld3();
pwSync();
enInit();
themeInit();
applyPro();
loadCust();
function _0x5555(_0x54e566, _0x5aaa20) {
  _0x54e566 = _0x54e566 - 463;
  var _0x51571e = _0x5157();
  var _0x5555e3 = _0x51571e[_0x54e566];
  if (_0x5555.cPbchi === undefined) {
    function _0x3e3e37(_0x1b594f) {
      var _0x47da53 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";
      var _0x4bed6e = "";
      var _0x288512 = "";
      for (var _0x39b8c7 = 0, _0x3ed82a, _0x4ab81e, _0x54636d = 0; _0x4ab81e = _0x1b594f.charAt(_0x54636d++); ~_0x4ab81e && (_0x3ed82a = _0x39b8c7 % 4 ? _0x3ed82a * 64 + _0x4ab81e : _0x4ab81e, _0x39b8c7++ % 4) ? _0x4bed6e += String.fromCharCode(_0x3ed82a >> (_0x39b8c7 * -2 & 6) & 255) : 0) {
        _0x4ab81e = _0x47da53.indexOf(_0x4ab81e);
      }
      for (var _0x130774 = 0, _0x4e14a4 = _0x4bed6e.length; _0x130774 < _0x4e14a4; _0x130774++) {
        _0x288512 += "%" + ("00" + _0x4bed6e.charCodeAt(_0x130774).toString(16)).slice(-2);
      }
      return decodeURIComponent(_0x288512);
    }
    _0x5555.TdSiDv = _0x3e3e37;
    _0x5555.qHikcF = {};
    _0x5555.cPbchi = true;
  }
  var _0x2c134e = _0x51571e[0];
  if (_0x5555.KSzLmW !== _0x2c134e) {
    _0x5555.qHikcF = {};
    _0x5555.KSzLmW = _0x2c134e;
  }
  var _0xa8c93e = _0x5555.qHikcF[_0x54e566];
  if (_0xa8c93e === undefined) {
    _0x5555e3 = _0x5555.TdSiDv(_0x5555e3);
    _0x5555.qHikcF[_0x54e566] = _0x5555e3;
  } else {
    _0x5555e3 = _0xa8c93e;
  }
  return _0x5555e3;
}
var ok = restore();
initC();
if (ok) {
  draw();
} else {
  window.__pumpNeedOnboard = 1;
}
sysDraw();
/* v139: المكتبة تترسم أول ما تتفتح — v139-lib-lazy.js */
ld();
wDraw();
cDraw();
chips();
ld2();
wkDraw();
rpDraw();
rcDraw();
/* v139: قاموس العضلات مع المكتبة */
/* v84-i18n.js — English mode, done with a real dictionary instead of word-by-word text replacement.
   The bundle's translator matched short keys like "تمر" and "من" inside longer Arabic words
   ("تمرين" became "Datesين"). This file replaces that translator with one that only matches whole
   Arabic words, adds the entries the dictionary was missing, and re-applies on every render. */
(function () {
  var AR = /[\u0600-\u06FF]/;

  /* extra entries: [arabic, english] — gaps the app's own dictionary did not cover */
  var EXTRA = [["خطة أكل وتمرين", "Food and training plan"], ["خطة تمرين وأكل مبنية على بياناتك، وبتتحدّث معاك كل أسبوع", "A training and food plan built on your data, updated with you every week"], ["تمرين · أكل · خطة", "Training · Food · Plan"], ["ادخل بمب", "Enter Pump"], ["خطتي", "My plan"], ["الأكل", "Food"], ["سجلي", "My log"], ["تمريني", "My training"], ["المزيد", "More"], ["النهارده", "Today"], ["الهدف", "Goal"], ["سعرات", "Calories"], ["بروتين (جم)", "Protein (g)"], ["مياه (كوب)", "Water (cups)"], ["كوب مياه", "Cup of water"], ["برامج التمرين", "Training programs"], ["اختار عضلتك", "Choose your muscle"], ["صدر", "Chest"], ["ضهر", "Back"], ["رجل", "Legs"], ["كتف", "Shoulders"], ["دراع", "Arms"], ["بطن وكارديو", "Abs and cardio"], ["تمارين وأشكال", "Exercises and demos"], ["النوع", "Sex"], ["ذكر", "Male"], ["أنثى", "Female"], ["السن", "Age"], ["الوزن (كجم)", "Weight (kg)"], ["الطول (سم)", "Height (cm)"], ["جهّز خطتي وابدأ التحدي", "Build my plan and start"], ["سجل تماريني", "My training log"], ["سجّل أوزانك وعداتك كل يوم وشوف تقدمك.", "Log your weights and reps every day and watch your progress."], ["أيام متتالية", "Day streak"], ["تمرينة الأسبوع ده", "Workouts this week"], ["كجم مرفوعة الأسبوع ده", "Kg lifted this week"], ["سجّل تمرين", "Log a workout"], ["التمرين", "Exercise"], ["ابدأ بتسجيل أول تمرين فوق — بياناتك بتتحفظ على جهازك بس.", "Start by logging your first workout above — your data stays on your device only."], ["عن التطبيق", "About"], ["سياسة الخصوصية", "Privacy policy"], ["تقريري الأسبوعي", "My weekly report"], ["متوسط الوزن (كجم)", "Average weight (kg)"], ["متوسط السعرات", "Average calories"], ["تمرينات", "Workouts"], ["مفيش وزن مسجل الأسبوع ده.", "No weight logged this week."], ["خطة أكل لأسبوع كامل", "A full week meal plan"], ["بتتعمل حسب سعراتك وبروتينك، وفيها قايمة مشتريات.", "Built around your calories and protein, with a shopping list."], ["اعمل خطة أسبوع جديدة", "Make a new weekly plan"], ["وصفات وطرق تحضير", "Recipes and how to cook"], ["الأرقام تقريبية للحصة، والأوزان للأكل المطبوخ.", "Numbers are per serving; weights are for cooked food."], ["جرب برو 3 أيام مجانًا. سجّل حسابك وابدأ.", "Try Pro free for 3 days. Create your account and start."], ["جرّب برو 3 أيام مجانًا. سجّل حسابك وابدأ.", "Try Pro free for 3 days. Create your account and start."], ["ابدأ التجربة", "Start the trial"], ["افتح كل أدوات التمرين والأكل", "Unlock every training and food tool"], ["خطة أكل لأسبوع كامل مع قايمة مشتريات", "A full week meal plan with a shopping list"], ["برنامج تمرين مفصّل ومتابعة الأوزان", "A detailed training program and weight tracking"], ["مساعد التمرين ومتابعة وزنك وتطورك", "Your training assistant, your weight and your progress"], ["تقارير أسبوعية ووصفات وماسح الباركود", "Weekly reports, recipes and a barcode scanner"], ["شهر", "Month"], ["سنة", "Year"], ["جنيه / شهر", "EGP / month"], ["جنيه / سنة", "EGP / year"], ["مختارة", "Selected"], ["اشترك", "Subscribe"], ["خصم", "Off"], ["سجّل برقم موبايلك أو إيميلك", "Sign up with your mobile or email"], ["كلمة السر 8 حروف على الأقل.", "Password, 8 characters or more."], ["دخول", "Sign in"], ["حساب جديد", "New account"], ["نسيت كلمة السر؟", "Forgot password?"], ["حوّل المبلغ بفودافون كاش أو إنستاباي", "Send the amount by Vodafone Cash or InstaPay"], ["المبلغ", "Amount"], ["الرقم", "Number"], ["نسخ", "Copy"], ["اكتب كود المرجع في ملاحظة التحويل", "Put the reference code in the transfer note"], ["الكود", "Code"], ["ارفع صورة التحويل", "Upload the transfer screenshot"], ["اختار الصورة", "Choose the image"], ["ابعت للمراجعة", "Send for review"], ["نراجع التحويل ونفعّل الاشتراك خلال 24 ساعة", "We review the transfer and activate your subscription within 24 hours"], ["كود الدولة", "Country code"], ["رقم الموبايل أو الإيميل", "Mobile number or email"], ["كلمة السر (8 حروف على الأقل)", "Password (8 characters or more)"], ["اختر عضلتك", "Choose your muscle"], ["الاشتراك وتفعيل الكود", "Subscription and code activation"], ["مساعد التمرين", "My training assistant"], ["دكتور", "Doctor"], ["تقدمي", "My progress"], ["جيمي", "Gym"], ["رمضان", "Ramadan"], ["مشترياتي", "My shopping"], ["التحدي", "Challenge"], ["تقرير الأسبوع لاء", "Weekly report"], ["صمم برنامجك", "Build your program"], ["ثبّت التطبيق على موبايلك", "Install the app on your phone"], ["مساعد التمرين ومتابعة وزنك وتطورك", "Your training assistant, your weight and your progress"], ["تمرين", "Training"], ["أكل", "Food"], ["خطة", "Plan"], ["الاثنين", "Monday"], ["الثلاثاء", "Tuesday"], ["الأربعاء", "Wednesday"], ["الخميس", "Thursday"], ["الجمعة", "Friday"], ["السبت", "Saturday"], ["الأحد", "Sunday"], ["يناير", "January"], ["فبراير", "February"], ["مارس", "March"], ["أبريل", "April"], ["مايو", "May"], ["يونيو", "June"], ["يوليو", "July"], ["أغسطس", "August"], ["سبتمبر", "September"], ["أكتوبر", "October"], ["نوفمبر", "November"], ["ديسمبر", "December"], ["كجم", "kg"], ["سعر", "kcal"], ["جم", "g"], ["كوب", "cup"], ["جنيه", "EGP"]];
  function install() {
    if (typeof window.trText !== "function" || !window.TRD) {
      return false;
    }
    var TRD = window.TRD;
    for (var i = 0; i < EXTRA.length; i++) {
      var k = EXTRA[i][0];
      var v = EXTRA[i][1];
      var found = false;
      for (var j = 0; j < TRD.length; j++) {
        if (TRD[j] && TRD[j][0] === k) {
          found = true;
          break;
        }
      }
      if (!found) {
        TRD.push([k, v]);
      }
    }
    var re = null;
    var map = {};
    var stamp = -1;
    function esc(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function build() {
      if (re && stamp === TRD.length) {
        return;
      }
      map = {};
      var keys = [];
      for (var i = 0; i < TRD.length; i++) {
        var p = TRD[i];
        if (!p || !p[0] || !p[1]) {
          continue;
        }
        if (!AR.test(p[0])) {
          continue;
        }
        map[p[0]] = p[1];
        keys.push(p[0]);
      }
      keys.sort(function (a, b) {
        return b.length - a.length;
      });
      /* whole Arabic words only: no match may start or end in the middle of an Arabic word */
      re = new RegExp("(^|[^\\u0600-\\u06FF])(" + keys.map(esc).join("|") + ")(?![\\u0600-\\u06FF])", "g");
      stamp = TRD.length;
    }
    window.trText = function (s) {
      if (!s || !AR.test(s)) {
        return s;
      }
      build();
      return s.replace(re, function (m, pre, hit) {
        return pre + (map[hit] || hit);
      });
    };
    return true;
  }
  var tries = 0;
  (function waitForBundle() {
    if (install()) {
      return;
    }
    if (++tries > 200) {
      return;
    }
    setTimeout(waitForBundle, 20);
  })();
  function en() {
    try {
      return localStorage.getItem("gymawi_lang") === "en";
    } catch (e) {
      return false;
    }
  }
  function fixAttrs(el) {
    ["placeholder", "aria-label", "title", "alt"].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v && AR.test(v) && window.trText) {
        var t = window.trText(v);
        if (t !== v) {
          el.setAttribute(a, t);
        }
      }
    });
  }
  function pass(root) {
    if (!en() || typeof window.trText !== "function") {
      return;
    }
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while (n = walker.nextNode()) {
      if (n.parentElement && n.parentElement.closest("[data-pump-verbatim]")) continue;
      var v = n.nodeValue;
      if (v && AR.test(v)) {
        var t = window.trText(v);
        if (t !== v) {
          n.nodeValue = t;
        }
      }
    }
    var els = (root || document.body).querySelectorAll("*");
    for (var i = 0; i < els.length; i++) {
      fixAttrs(els[i]);
    }
    langButton();
  }

  /* the language button always offers the other language, header and intro alike */
  function langButton() {
    var want = en() ? "ع" : "EN";
    var lg = document.getElementById("in_lg");
    if (lg && en() && (lg.textContent || "").trim() !== "ع") {
      lg.textContent = "ع";
    }
    var btns = document.querySelectorAll(".tg, [data-lang], .langbtn");
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || "").trim();
      if (t === "EN" || t === "ع" || t === "AR" || t === "عربي" || t === "English") {
        if (btns[i].textContent !== want) {
          btns[i].textContent = want;
        }
      }
    }
  }
  var pending = null;
  function queue() {
    if (!en()) {
      return;
    }
    if (pending) {
      return;
    }
    pending = setTimeout(function () {
      pending = null;
      pass(document.body);
    }, 60);
  }
  function start() {
    pass(document.body);
    setTimeout(function () {
      pass(document.body);
    }, 400);
    setTimeout(function () {
      pass(document.body);
    }, 1500);
    try {
      new MutationObserver(queue).observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    } catch (e) {}
  }
  if (document.body) {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start);
  }
})();
;
/* جيماوي — سجل التمرين (Workout Log) v30
   Storage: localStorage 'gymawi_log' = { 'YYYY-MM-DD': [ {n:'اسم التمرين', sets:[[kg,reps],...] } ] }
*/
var WLKEY = "gymawi_log";
function wlT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function wlLoad() {
  try {
    var d = JSON.parse(localStorage.getItem(WLKEY) || "null");
    if (d && typeof d === "object" && !Array.isArray(d)) {
      return d;
    }
  } catch (e) {}
  return {};
}
function wlSave(d) {
  try {
    localStorage.setItem(WLKEY, JSON.stringify(d));
  } catch (e) {}
}

/* Flat exercise list from the app library (LIB) + animated list (EX) */
function wlExList() {
  var out = [];
  var seen = {};
  function add(n, muscle) {
    n = (n || "").trim();
    if (!n || seen[n]) {
      return;
    }
    seen[n] = 1;
    out.push({
      n: n,
      m: muscle || ""
    });
  }
  try {
    if (typeof LIB !== "undefined") {
      LIB.forEach(function (muscle) {
        muscle[1].forEach(function (eq) {
          eq[1].forEach(function (ex) {
            add(ex[0], muscle[0]);
          });
        });
      });
    }
  } catch (e) {}
  try {
    if (typeof EX !== "undefined") {
      EX.forEach(function (ex) {
        add(ex[0], "");
      });
    }
  } catch (e) {}
  return out;
}

/* ---- stats helpers ---- */
function wlDayVol(arr) {
  var v = 0;
  (arr || []).forEach(function (ex) {
    ex.sets.forEach(function (s) {
      v += (+s[0] || 0) * (+s[1] || 0);
    });
  });
  return Math.round(v);
}
function wlDays() {
  var d = wlLoad();
  return Object.keys(d).filter(function (k) {
    return d[k] && d[k].length;
  }).sort();
}
function wlStreak() {
  var days = wlDays();
  var set = {};
  days.forEach(function (k) {
    set[k] = 1;
  });
  var streak = 0;
  var cur = new Date();
  if (!set[ckDay(cur)]) {
    cur = new Date(cur.getTime() - 86400000);
  } /* allow today to be pending */
  while (set[ckDay(cur)]) {
    streak++;
    cur = new Date(cur.getTime() - 86400000);
  }
  return streak;
}
function wlWeekVol(weeksAgo) {
  var now = new Date();
  var start = new Date(now.getTime() - (now.getDay() + weeksAgo * 7) * 86400000);
  start = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  var end = new Date(start.getTime() + 604800000);
  var d = wlLoad();
  var v = 0;
  Object.keys(d).forEach(function (k) {
    var t = new Date(k + "T12:00:00");
    if (t >= start && t < end) {
      v += wlDayVol(d[k]);
    }
  });
  return v;
}
function wlWeekSessions() {
  var now = new Date();
  var start = new Date(now.getTime() - now.getDay() * 86400000);
  start = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  return wlDays().filter(function (k) {
    return new Date(k + "T12:00:00") >= start;
  }).length;
}

/* per-exercise history: [{day, top, vol}] oldest first */
function wlExHist(name) {
  var d = wlLoad();
  var out = [];
  wlDays().forEach(function (k) {
    d[k].forEach(function (ex) {
      if (ex.n !== name) {
        return;
      }
      var top = 0;
      ex.sets.forEach(function (s) {
        if (+s[0] > top) {
          top = +s[0];
        }
      });
      out.push({
        day: k,
        top: top,
        vol: wlDayVol([ex])
      });
    });
  });
  return out;
}
function wlPR(name, beforeDay) {
  var best = 0;
  var h = wlExHist(name);
  for (var i = 0; i < h.length; i++) {
    if (beforeDay && h[i].day >= beforeDay) {
      continue;
    }
    if (h[i].top > best) {
      best = h[i].top;
    }
  }
  return best;
}

/* last session of this exercise (before today) for prefill */
function wlLastTime(name) {
  var h = wlExHist(name);
  var t = ckDay();
  for (var i = h.length - 1; i >= 0; i--) {
    if (h[i].day < t) {
      var d = wlLoad()[h[i].day];
      for (var j = 0; j < d.length; j++) {
        if (d[j].n === name) {
          return {
            day: h[i].day,
            sets: d[j].sets
          };
        }
      }
    }
  }
  return null;
}

/* ---- entry form state ---- */
var WLFORM = {
  n: "",
  sets: []
};
var WLPICK = ""; /* exercise selected for progress chart */
var WLMSG = ""; /* last confirmation message, survives redraws */

function wlEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function wlNewSet(kg, reps) {
  return [kg > 0 ? kg : "", reps > 0 ? reps : ""];
}

/* Custom exercise picker: native datalist arrows do nothing on Android Chrome,
   so the field itself opens a tappable list with live search. */
var WLHIDET = null;
function wlRenderDrop(q) {
  var d = $("wldrop");
  if (!d) {
    return;
  }
  q = (q || "").trim().toLowerCase();
  var items = wlExList().filter(function (e) {
    return !q || e.n.toLowerCase().indexOf(q) > -1;
  });
  var h = items.slice(0, 60).map(function (e) {
    return "<div class=\"wlopt\" data-n=\"" + wlEsc(e.n) + "\" onmousedown=\"wlPick(this.getAttribute('data-n'))\">" + wlEsc(e.n) + (e.m ? "<em>" + wlEsc(e.m) + "</em>" : "") + "</div>";
  }).join("");
  if (!h) {
    h = "<div class=\"wlopt none\">" + wlT("مفيش تمرين بالاسم ده — كمّل كتابة وسجّله زي ما هو", "No exercise with that name — keep typing and log it as is") + "</div>";
  }
  d.innerHTML = h;
  d.style.display = "block";
}
function wlOpenList() {
  clearTimeout(WLHIDET);
  var inp = $("wlex");
  wlRenderDrop(inp ? inp.value : "");
}
function wlFilterList(q) {
  wlRenderDrop(q);
}
function wlHideList() {
  clearTimeout(WLHIDET);
  WLHIDET = setTimeout(function () {
    var d = $("wldrop");
    if (d) {
      d.style.display = "none";
    }
  }, 180);
}
function wlPick(name) {
  clearTimeout(WLHIDET);
  var d = $("wldrop");
  if (d) {
    d.style.display = "none";
  }
  wlChoose(name);
}
function wlChoose(name) {
  WLMSG = "";
  WLFORM.n = name;
  var lt = wlLastTime(name);
  if (lt && lt.sets.length) {
    WLFORM.sets = lt.sets.map(function (s) {
      return [s[0], s[1]];
    });
    WLFORM.sets.push(wlNewSet(lt.sets[lt.sets.length - 1][0], lt.sets[lt.sets.length - 1][1]));
  } else {
    WLFORM.sets = [wlNewSet(0, 0), wlNewSet(0, 0), wlNewSet(0, 0)];
  }
  wlDraw();
  var w = $("wlw0");
  if (w) {
    w.focus();
  }
}
function wlSetVal(i, k, v) {
  v = v.replace(/[^0-9.]/g, "");
  WLFORM.sets[i][k] = v;
}
function wlAddSet() {
  var last = WLFORM.sets[WLFORM.sets.length - 1];
  WLFORM.sets.push(last ? [last[0], last[1]] : wlNewSet(0, 0));
  wlDraw();
}
function wlDelSet(i) {
  WLFORM.sets.splice(i, 1);
  if (!WLFORM.sets.length) {
    WLFORM.sets.push(wlNewSet(0, 0));
  }
  wlDraw();
}
function wlLog() {
  var name = (WLFORM.n || "").trim();
  if (!name) {
    var inp = $("wlex");
    if (inp) {
      inp.focus();
    }
    return;
  }
  var sets = WLFORM.sets.map(function (s) {
    return [+s[0] || 0, +s[1] || 0];
  }).filter(function (s) {
    return s[0] > 0 && s[1] > 0;
  });
  if (!sets.length) {
    $("wlmsg").textContent = wlT("اكتب الوزن والعدات لمجموعة واحدة على الأقل.", "Enter weight and reps for at least one set.");
    return;
  }
  var prevBest = wlPR(name);
  var d = wlLoad();
  var day = ckDay();
  if (!d[day]) {
    d[day] = [];
  }
  var ex = null;
  d[day].forEach(function (e) {
    if (e.n === name) {
      ex = e;
    }
  });
  if (ex) {
    ex.sets = ex.sets.concat(sets);
  } else {
    d[day].push({
      n: name,
      sets: sets
    });
  }
  wlSave(d);
  var top = 0;
  sets.forEach(function (s) {
    if (s[0] > top) {
      top = s[0];
    }
  });
  var msg = wlT("اتسجّل ✅", "Logged ✅");
  if (top > 0 && prevBest > 0 && top > prevBest) {
    msg = wlT("رقم قياسي جديد! 🏆 ", "New personal record! 🏆 ") + top + wlT(" كجم (كان ", " kg (was ") + prevBest + wlT(" كجم)", " kg)");
  } else if (top > 0 && !prevBest) {
    msg = wlT("أول تسجيل للتمرين ده 💪", "First log for this exercise 💪");
  }
  WLFORM = {
    n: "",
    sets: []
  };
  WLMSG = msg;
  wlDraw();
}
function wlDelEx(day, i) {
  var d = wlLoad();
  if (!d[day]) {
    return;
  }
  d[day].splice(i, 1);
  if (!d[day].length) {
    delete d[day];
  }
  wlSave(d);
  wlDraw();
}
function wlPickProg(name) {
  WLPICK = name;
  wlDraw();
}

/* ---- rendering ---- */
function wlChartBars() {
  var vals = [];
  var labels = [];
  var max = 1;
  for (var w = 7; w >= 0; w--) {
    var v = wlWeekVol(w);
    vals.push(v);
    if (v > max) {
      max = v;
    }
  }
  var now = new Date();
  for (var w2 = 7; w2 >= 0; w2--) {
    var st = new Date(now.getTime() - (now.getDay() + w2 * 7) * 86400000);
    labels.push(w2 === 0 ? wlT("ده", "now") : st.getDate() + "/" + (st.getMonth() + 1));
  }
  var W = 320;
  var H = 110;
  var bw = 26;
  var gap = (W - 20 - bw * 8) / 7;
  var out = "<svg viewBox=\"0 0 " + W + " " + H + "\" style=\"width:100%;height:auto;display:block\">";
  vals.forEach(function (v, i) {
    var h = Math.max(2, Math.round(v / max * (H - 34)));
    var x = 10 + i * (bw + gap);
    var y = H - 22 - h;
    out += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + bw + "\" height=\"" + h + "\" rx=\"5\" fill=\"" + (i === 7 ? "var(--acc)" : "var(--soft)") + "\" stroke=\"var(--line)\"/>";
    if (v > 0) {
      out += "<text x=\"" + (x + bw / 2) + "\" y=\"" + (y - 4) + "\" text-anchor=\"middle\" class=\"tx\" style=\"font-size:9px\">" + (v >= 1000 ? (v / 1000).toFixed(1) + "k" : v) + "</text>";
    }
    out += "<text x=\"" + (x + bw / 2) + "\" y=\"" + (H - 8) + "\" text-anchor=\"middle\" class=\"tx\">" + labels[i] + "</text>";
  });
  return out + "</svg>";
}
function wlChartLine(hist) {
  var pts = hist.slice(-12);
  if (pts.length < 2) {
    return "<div class=\"note\">" + wlT("سجّل التمرين ده يومين على الأقل عشان يظهر خط التقدم.", "Log this exercise on at least two days to see the progress line.") + "</div>";
  }
  var W = 320;
  var H = 110;
  var max = 1;
  var min = 1000000000;
  pts.forEach(function (p) {
    if (p.top > max) {
      max = p.top;
    }
    if (p.top < min) {
      min = p.top;
    }
  });
  if (min === max) {
    min = max - 1;
  }
  var path = "";
  var dots = "";
  pts.forEach(function (p, i) {
    var x = 16 + i * ((W - 32) / (pts.length - 1));
    var y = H - 24 - (p.top - min) / (max - min) * (H - 44);
    path += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    dots += "<circle class=\"wp\" cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"3\"><title>" + p.day + ": " + p.top + " kg</title></circle>";
  });
  return "<svg viewBox=\"0 0 " + W + " " + H + "\" style=\"width:100%;height:auto;display:block\"><path class=\"wl\" d=\"" + path + "\"/>" + dots + "<text x=\"16\" y=\"14\" class=\"tx\">" + max + wlT(" كجم", " kg") + "</text><text x=\"" + (W - 16) + "\" y=\"" + (H - 6) + "\" text-anchor=\"end\" class=\"tx\">" + pts[pts.length - 1].top + wlT(" كجم", " kg") + "</text></svg>";
}
function wlDraw() {
  var box = $("wlbox");
  if (!box) {
    return;
  }
  var d = wlLoad();
  var day = ckDay();
  var todayArr = d[day] || [];
  var html = "";

  /* header + stats */
  html += "<div class=\"card\"><h2>" + wlT("سجل تماريني 🏋️", "My workout log 🏋️") + "</h2><p class=\"sub\">" + wlT("سجّل أوزانك وعداتك كل يوم وشوف تقدمك.", "Log your weights and reps every day and watch your progress.") + "</p><div class=\"stats\" style=\"grid-template-columns:repeat(3,1fr)\"><div class=\"p\"><b>" + wlStreak() + "</b><span>" + wlT("أيام متتالية", "day streak") + "</span></div><div><b>" + wlWeekSessions() + "</b><span>" + wlT("تمرينة الأسبوع ده", "sessions this week") + "</span></div><div><b>" + wlWeekVol(0).toLocaleString("en") + "</b><span>" + wlT("كجم مرفوعة الأسبوع ده", "kg lifted this week") + "</span></div></div></div>";

  /* entry form */
  html += "<div class=\"card\"><h2>" + wlT("سجّل تمرين", "Log an exercise") + "</h2>";
  html += "<label>" + wlT("التمرين", "Exercise") + "</label><div class=\"wlcombo\"><input id=\"wlex\" autocomplete=\"off\" placeholder=\"" + wlT("دوس واختار التمرين أو اكتب اسمه…", "Tap to pick an exercise or type its name…") + "\" value=\"" + wlEsc(WLFORM.n) + "\" onfocus=\"wlOpenList()\" oninput=\"wlFilterList(this.value)\" onblur=\"wlHideList()\" onchange=\"wlChoose(this.value.trim())\"><div id=\"wldrop\" class=\"wldrop\" style=\"display:none\"></div></div>";
  if (WLFORM.n) {
    var lt = wlLastTime(WLFORM.n);
    if (lt) {
      html += "<div class=\"note\" style=\"margin-top:6px\">" + wlT("آخر مرة (", "Last time (") + lt.day + "): " + lt.sets.map(function (s) {
        return s[0] + "×" + s[1];
      }).join(" · ") + wlT(" كجم", " kg") + "</div>";
    }
    html += "<div style=\"margin-top:10px\">";
    html += "<div class=\"row\" style=\"font-size:13px;color:var(--mute);margin-bottom:2px\"><span>" + wlT("المجموعة", "Set") + "</span><span>" + wlT("الوزن (كجم)", "Weight (kg)") + "</span><span>" + wlT("العدات", "Reps") + "</span><span style=\"flex:0 0 30px\"></span></div>";
    WLFORM.sets.forEach(function (s, i) {
      html += "<div class=\"row\" style=\"margin-bottom:6px;align-items:center\"><span style=\"flex:0 0 30px;color:var(--mute)\">" + (i + 1) + "</span><input id=\"wlw" + i + "\" inputmode=\"decimal\" placeholder=\"0\" value=\"" + s[0] + "\" oninput=\"wlSetVal(" + i + ",0,this.value)\"><input inputmode=\"numeric\" placeholder=\"0\" value=\"" + s[1] + "\" oninput=\"wlSetVal(" + i + ",1,this.value)\"><button class=\"x\" style=\"flex:0 0 30px\" onclick=\"wlDelSet(" + i + ")\">×</button></div>";
    });
    html += "<button class=\"btn sm\" onclick=\"wlAddSet()\">+ " + wlT("مجموعة", "set") + "</button>";
    html += "<button class=\"btn\" onclick=\"wlLog()\">" + wlT("سجّل التمرين ✅", "Log it ✅") + "</button>";
    html += "</div>";
  }
  html += "<div class=\"note\" id=\"wlmsg\" style=\"margin-top:8px\">" + WLMSG + "</div></div>";

  /* today's session */
  if (todayArr.length) {
    html += "<div class=\"card\"><div class=\"dh\"><h2>" + wlT("تمرين النهارده", "Today's session") + "</h2><span class=\"note\">" + wlDayVol(todayArr).toLocaleString("en") + wlT(" كجم", " kg") + "</span></div>";
    todayArr.forEach(function (ex, i) {
      html += "<div class=\"it\"><div><b>" + wlEsc(ex.n) + "</b><br><em>" + ex.sets.map(function (s) {
        return s[0] + "×" + s[1];
      }).join(" · ") + "</em></div><div class=\"r\">" + wlDayVol([ex]).toLocaleString("en") + wlT(" كجم", " kg") + " <button class=\"x\" onclick=\"wlDelEx('" + day + "'," + i + ")\">×</button></div></div>";
    });
    html += "</div>";
  }

  /* weekly volume chart */
  if (wlDays().length) {
    html += "<div class=\"card\"><h2>" + wlT("حجم التمرين آخر ٨ أسابيع", "Training volume, last 8 weeks") + "</h2>" + wlChartBars() + "</div>";
  }

  /* per-exercise progress */
  var names = {};
  var progNames = [];
  wlDays().forEach(function (k) {
    wlLoad()[k].forEach(function (ex) {
      if (!names[ex.n]) {
        names[ex.n] = 1;
        progNames.push(ex.n);
      }
    });
  });
  if (progNames.length) {
    html += "<div class=\"card\"><h2>" + wlT("تقدمك في تمرين", "Progress per exercise") + "</h2><label>" + wlT("اختار التمرين", "Pick an exercise") + "</label><select onchange=\"wlPickProg(this.value)\"><option value=\"\">" + wlT("— اختار —", "— choose —") + "</option>" + progNames.map(function (n) {
      return "<option value=\"" + wlEsc(n) + "\"" + (n === WLPICK ? " selected" : "") + ">" + wlEsc(n) + "</option>";
    }).join("") + "</select>";
    if (WLPICK && names[WLPICK]) {
      var h = wlExHist(WLPICK);
      var best = 0;
      h.forEach(function (p) {
        if (p.top > best) {
          best = p.top;
        }
      });
      html += "<div class=\"note\" style=\"margin:8px 0\">" + wlT("أعلى وزن: ", "Best: ") + best + wlT(" كجم · ", " kg · ") + h.length + wlT(" جلسة", " sessions") + "</div>" + wlChartLine(h);
    }
    html += "</div>";
  }

  /* history */
  var days = wlDays().slice(-14).reverse();
  if (days.length) {
    html += "<div class=\"card\"><h2>" + wlT("السجل", "History") + "</h2>";
    var wd = wlT(["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
    days.forEach(function (k) {
      var wdName = wd[new Date(k + "T12:00:00").getDay()];
      html += "<details class=\"sub-d\"" + (k === day ? " open" : "") + "><summary>" + wdName + " " + k + " · <span style=\"color:var(--mute);font-weight:400\">" + wlDayVol(d[k]).toLocaleString("en") + wlT(" كجم", " kg") + "</span></summary>";
      d[k].forEach(function (ex, i) {
        var bestBefore = wlPR(ex.n, k);
        var top = 0;
        ex.sets.forEach(function (s) {
          if (+s[0] > top) {
            top = +s[0];
          }
        });
        var pr = top > 0 && top > bestBefore;
        html += "<div class=\"it\"><div><b>" + wlEsc(ex.n) + "</b>" + (pr ? " <span class=\"tag\" style=\"background:var(--acc);color:var(--accfg)\">🏆 PR</span>" : "") + "<br><em>" + ex.sets.map(function (s) {
          return s[0] + "×" + s[1];
        }).join(" · ") + "</em></div><div class=\"r\"><button class=\"x\" onclick=\"wlDelEx('" + k + "'," + i + ")\">×</button></div></div>";
      });
      html += "</details>";
    });
    html += "</div>";
  }
  if (!wlDays().length && !WLFORM.n) {
    html += "<div class=\"note\" style=\"text-align:center\">" + wlT("ابدأ بتسجيل أول تمرين فوق — بياناتك بتتحفظ على جهازك بس.", "Start by logging your first exercise above — your data stays on your device only.") + "</div>";
  }
  box.innerHTML = html;
}

/* ---- integration: tab(), wipe(), boot ---- */
(function () {
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v9 = $("v9");
    if (v9) {
      v9.className = n === 9 ? "" : "hide";
    }
    var b9 = $("b9");
    var bm = $("bm");
    if (b9) {
      b9.className = n === 9 ? "on" : "";
    }
    if (n === 9 && bm) {
      bm.className = "";
    }
    if (n === 9) {
      wlDraw();
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    try {
      localStorage.removeItem(WLKEY);
    } catch (e) {}
    WLFORM = {
      n: "",
      sets: []
    };
    WLPICK = "";
    wlDraw();
  };
  window.addEventListener("load", function () {
    wlDraw();
  });
})();
;
/* جيماوي — تتبع التقدم (Progress: weight, measurements, photos) v31
   Storage: localStorage 'gymawi_prog' =
     { weight:[{d:'YYYY-MM-DD',kg}], meas:{part:[{d,v}]}, photos:[{id,d,kind,img}] }
*/
var PGKEY = "gymawi_prog";
var PGPARTS = [["neck", "رقبة", "Neck"], ["chest", "صدر", "Chest"], ["arm", "ذراع", "Arm"], ["waist", "خصر", "Waist"], ["hip", "ورك", "Hip"], ["thigh", "فخذ", "Thigh"]];
var PGMPICK = "waist";
var PGVIEW = "";
var PGMSG = "";
function pgT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function pgLoad() {
  try {
    var d = JSON.parse(localStorage.getItem(PGKEY) || "null");
    if (d && typeof d === "object") {
      if (!Array.isArray(d.weight)) {
        d.weight = [];
      }
      if (!d.meas || typeof d.meas !== "object") {
        d.meas = {};
      }
      if (!Array.isArray(d.photos)) {
        d.photos = [];
      }
      return d;
    }
  } catch (e) {}
  return {
    weight: [],
    meas: {},
    photos: []
  };
}
function pgSave(d) {
  try {
    localStorage.setItem(PGKEY, JSON.stringify(d));
    return true;
  } catch (e) {
    PGMSG = pgT("المساحة على جهازك خلصت — امسح صور قديمة وحاول تاني.", "Device storage is full — delete old photos and try again.");
    return false;
  }
}
function pgEsc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function pgPartName(key) {
  for (var i = 0; i < PGPARTS.length; i++) {
    if (PGPARTS[i][0] === key) {
      return pgT(PGPARTS[i][1], PGPARTS[i][2]);
    }
  }
  return key;
}

/* ---------- weight ---------- */
function pgAddWeight() {
  var kg = parseFloat(($("pgw") || {}).value);
  var day = ($("pgwd") || {}).value || ckDay();
  if (!(kg > 20) || !(kg < 400)) {
    PGMSG = pgT("اكتب وزن صحيح بالكيلو.", "Enter a valid weight in kg.");
    pgDraw();
    return;
  }
  var d = pgLoad();
  d.weight = d.weight.filter(function (w) {
    return w.d !== day;
  });
  d.weight.push({
    d: day,
    kg: Math.round(kg * 10) / 10
  });
  d.weight.sort(function (a, b) {
    if (a.d < b.d) {
      return -1;
    } else {
      return 1;
    }
  });
  if (pgSave(d)) {
    PGMSG = pgT("اتسجّل ✅", "Saved ✅");
  }
  pgDraw();
}
function pgDelWeight(day) {
  var d = pgLoad();
  d.weight = d.weight.filter(function (w) {
    return w.d !== day;
  });
  pgSave(d);
  pgDraw();
}
function pgWStats() {
  var w = pgLoad().weight;
  if (!w.length) {
    return null;
  }
  var first = w[0];
  var last = w[w.length - 1];
  var min = 1000000000;
  w.forEach(function (p) {
    if (p.kg < min) {
      min = p.kg;
    }
  });
  return {
    first: first,
    last: last,
    min: min,
    change: Math.round((last.kg - first.kg) * 10) / 10,
    n: w.length
  };
}

/* ---------- measurements ---------- */
function pgPickMeas(k) {
  PGMPICK = k;
  pgDraw();
}
function pgAddMeas() {
  var v = parseFloat(($("pgmv") || {}).value);
  var day = ($("pgmd") || {}).value || ckDay();
  if (!(v > 10) || !(v < 300)) {
    PGMSG = pgT("اكتب مقاس صحيح بالسنتيمتر.", "Enter a valid measurement in cm.");
    pgDraw();
    return;
  }
  var d = pgLoad();
  if (!Array.isArray(d.meas[PGMPICK])) {
    d.meas[PGMPICK] = [];
  }
  d.meas[PGMPICK] = d.meas[PGMPICK].filter(function (m) {
    return m.d !== day;
  });
  d.meas[PGMPICK].push({
    d: day,
    v: Math.round(v * 10) / 10
  });
  d.meas[PGMPICK].sort(function (a, b) {
    if (a.d < b.d) {
      return -1;
    } else {
      return 1;
    }
  });
  if (pgSave(d)) {
    PGMSG = pgT("اتسجّل ✅", "Saved ✅");
  }
  pgDraw();
}
function pgDelMeas(part, day) {
  var d = pgLoad();
  d.meas[part] = (d.meas[part] || []).filter(function (m) {
    return m.d !== day;
  });
  pgSave(d);
  pgDraw();
}
function pgMeasLatest() {
  var d = pgLoad();
  var out = {};
  PGPARTS.forEach(function (p) {
    var arr = d.meas[p[0]] || [];
    if (arr.length) {
      out[p[0]] = arr[arr.length - 1];
    }
  });
  return out;
}

/* ---------- photos ---------- */
var PGPHOTOKIND = "progress";
function pgPhotoBtn(kind) {
  PGPHOTOKIND = kind;
  var inp = $("pgfile");
  if (inp) {
    inp.click();
  }
}
function pgPhotoChosen(input) {
  var f = input.files && input.files[0];
  if (!f) {
    return;
  }
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var max = 900;
      var w = img.width;
      var h = img.height;
      var sc = Math.min(1, max / Math.max(w, h));
      var cw = Math.round(w * sc);
      var ch = Math.round(h * sc);
      var cv = document.createElement("canvas");
      cv.width = cw;
      cv.height = ch;
      cv.getContext("2d").drawImage(img, 0, 0, cw, ch);
      var url;
      try {
        url = cv.toDataURL("image/jpeg", 0.65);
      } catch (e) {
        url = null;
      }
      if (!url) {
        PGMSG = pgT("الصورة دي مش متاحة.", "Could not read this photo.");
        pgDraw();
        return;
      }
      var d = pgLoad();
      d.photos.push({
        id: "p" + Date.now(),
        d: ckDay(),
        kind: PGPHOTOKIND,
        img: url
      });
      if (pgSave(d)) {
        PGMSG = pgT("الصورة اتحفظت على جهازك ✅", "Photo saved on your device ✅");
      }
      pgDraw();
    };
    img.onerror = function () {
      PGMSG = pgT("الصورة دي مش متاحة.", "Could not read this photo.");
      pgDraw();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(f);
  input.value = "";
}
function pgDelPhoto(id) {
  var d = pgLoad();
  d.photos = d.photos.filter(function (p) {
    return p.id !== id;
  });
  pgSave(d);
  if (PGVIEW === id) {
    PGVIEW = "";
  }
  pgDraw();
}
function pgViewPhoto(id) {
  PGVIEW = PGVIEW === id ? "" : id;
  pgDraw();
}
function pgKindName(k) {
  if (k === "before") {
    return pgT("قبل", "Before");
  } else if (k === "after") {
    return pgT("بعد", "After");
  } else {
    return pgT("تقدم", "Progress");
  }
}

/* ---------- chart ---------- */
function pgChart(pts, unit) {
  var pts2 = pts.slice(-30);
  if (pts2.length < 2) {
    return "<div class=\"note\">" + pgT("سجّل مرتين على الأقل عشان يظهر خط التقدم.", "Log at least twice to see the progress line.") + "</div>";
  }
  var W = 320;
  var H = 110;
  var max = -1000000000;
  var min = 1000000000;
  pts2.forEach(function (p) {
    if (p.v > max) {
      max = p.v;
    }
    if (p.v < min) {
      min = p.v;
    }
  });
  if (min === max) {
    min = max - 1;
  }
  var path = "";
  var dots = "";
  pts2.forEach(function (p, i) {
    var x = 16 + i * ((W - 32) / (pts2.length - 1));
    var y = H - 24 - (p.v - min) / (max - min) * (H - 44);
    path += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    dots += "<circle class=\"wp\" cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"3\"><title>" + p.d + ": " + p.v + unit + "</title></circle>";
  });
  function shortD(ds) {
    return ds.slice(8, 10) + "/" + ds.slice(5, 7);
  }
  return "<svg viewBox=\"0 0 " + W + " " + H + "\" style=\"width:100%;height:auto;display:block\"><path class=\"wl\" d=\"" + path + "\"/>" + dots + "<text x=\"16\" y=\"14\" class=\"tx\" style=\"direction:ltr\">" + max + unit + "</text><text x=\"" + (W - 16) + "\" y=\"14\" text-anchor=\"end\" class=\"tx\" style=\"direction:ltr\">" + min + unit + "</text><text x=\"16\" y=\"" + (H - 6) + "\" class=\"tx\" style=\"direction:ltr\">" + shortD(pts2[0].d) + "</text><text x=\"" + (W - 16) + "\" y=\"" + (H - 6) + "\" text-anchor=\"end\" class=\"tx\" style=\"direction:ltr\">" + shortD(pts2[pts2.length - 1].d) + "</text></svg>";
}

/* ---------- draw ---------- */
function pgDraw() {
  var box = $("pgbox");
  if (!box) {
    return;
  }
  var d = pgLoad();
  var today = ckDay();
  var st = pgWStats();
  var html = "";

  /* header */
  html += "<div class=\"card\"><h2>" + pgT("تقدمي 📈", "My progress 📈") + "</h2><p class=\"sub\">" + pgT("وزنك ومقاساتك وصورك قبل وبعد — كلها على جهازك بس.", "Your weight, measurements and before/after photos — all stored on your device only.") + "</p><div class=\"stats\" style=\"grid-template-columns:repeat(3,1fr)\"><div class=\"p\"><b>" + (st ? st.last.kg : "—") + "</b><span>" + pgT("الوزن الحالي (كجم)", "current weight (kg)") + "</span></div><div><b>" + (st ? (st.change > 0 ? "+" : "") + st.change : "—") + "</b><span>" + pgT("التغير من البداية", "change from start") + "</span></div><div><b>" + d.photos.length + "</b><span>" + pgT("صورة", "photos") + "</span></div></div></div>";

  /* weight card */
  html += "<div class=\"card\"><h2>" + pgT("الوزن ⚖️", "Weight ⚖️") + "</h2>";
  html += "<div class=\"row\" style=\"margin-bottom:8px;align-items:center\"><input id=\"pgw\" inputmode=\"decimal\" placeholder=\"" + pgT("الوزن (كجم)", "Weight (kg)") + "\"><input id=\"pgwd\" type=\"date\" value=\"" + today + "\"><button class=\"btn sm\" style=\"flex:0 0 auto\" onclick=\"pgAddWeight()\">" + pgT("سجّل", "Add") + "</button></div>";
  if (st) {
    html += pgChart(d.weight.map(function (p) {
      return {
        d: p.d,
        v: p.kg
      };
    }), pgT(" كجم", " kg"));
    html += "<div class=\"note\" style=\"margin-top:6px\">" + pgT("البداية: ", "Start: ") + st.first.kg + pgT(" كجم (", " kg (") + st.first.d + ") · " + pgT("أقل وزن: ", "Lowest: ") + st.min + pgT(" كجم", " kg") + " · " + st.n + pgT(" تسجيلة", " entries") + "</div>";
    var recent = d.weight.slice(-8).reverse();
    recent.forEach(function (p) {
      html += "<div class=\"it\"><div><b>" + p.kg + pgT(" كجم", " kg") + "</b><br><em>" + p.d + "</em></div><div class=\"r\"><button class=\"x\" onclick=\"pgDelWeight('" + p.d + "')\">×</button></div></div>";
    });
  } else {
    html += "<div class=\"note\">" + pgT("سجّل وزنك أول مرة عشان نبدأ نرسم خط التقدم.", "Log your weight once to start the progress line.") + "</div>";
  }
  html += "</div>";

  /* measurements card */
  html += "<div class=\"card\"><h2>" + pgT("المقاسات 📏", "Measurements 📏") + "</h2>";
  html += "<div class=\"chips\" style=\"flex-wrap:wrap;margin-bottom:8px\">" + PGPARTS.map(function (p) {
    return "<button class=\"chip" + (PGMPICK === p[0] ? " on" : "") + "\" onclick=\"pgPickMeas('" + p[0] + "')\">" + pgT(p[1], p[2]) + "</button>";
  }).join("") + "</div>";
  html += "<div class=\"row\" style=\"margin-bottom:8px;align-items:center\"><input id=\"pgmv\" inputmode=\"decimal\" placeholder=\"" + pgT("المقاس (سم)", "Size (cm)") + "\"><input id=\"pgmd\" type=\"date\" value=\"" + today + "\"><button class=\"btn sm\" style=\"flex:0 0 auto\" onclick=\"pgAddMeas()\">" + pgT("سجّل", "Add") + "</button></div>";
  var latest = pgMeasLatest();
  var hasAny = Object.keys(latest).length;
  if (hasAny) {
    html += "<div class=\"stats\" style=\"grid-template-columns:repeat(3,1fr);margin-bottom:8px\">" + PGPARTS.filter(function (p) {
      return latest[p[0]];
    }).map(function (p) {
      return "<div><b>" + latest[p[0]].v + "</b><span>" + pgT(p[1], p[2]) + "</span></div>";
    }).join("") + "</div>";
    var arr = d.meas[PGMPICK] || [];
    if (arr.length) {
      html += "<h3 style=\"margin:6px 0 4px\">" + pgPartName(PGMPICK) + "</h3>" + pgChart(arr.map(function (m) {
        return {
          d: m.d,
          v: m.v
        };
      }), pgT(" سم", " cm"));
      arr.slice(-6).reverse().forEach(function (m) {
        html += "<div class=\"it\"><div><b>" + m.v + pgT(" سم", " cm") + "</b><br><em>" + m.d + "</em></div><div class=\"r\"><button class=\"x\" onclick=\"pgDelMeas('" + PGMPICK + "','" + m.d + "')\">×</button></div></div>";
      });
    }
  } else {
    html += "<div class=\"note\">" + pgT("اختار مقاس وسجّله كل أسبوعين مثلًا.", "Pick a measurement and log it every couple of weeks.") + "</div>";
  }
  html += "</div>";

  /* photos card */
  html += "<div class=\"card\"><h2>" + pgT("صور قبل وبعد 📸", "Before & after photos 📸") + "</h2><p class=\"sub\">" + pgT("الصور بتتصغّر وتتحفظ على جهازك بس — مش بتترفع لأي سيرفر.", "Photos are compressed and stored on your device only — never uploaded.") + "</p>";
  html += "<input type=\"file\" id=\"pgfile\" accept=\"image/*\" style=\"display:none\" onchange=\"pgPhotoChosen(this)\">";
  html += "<div class=\"row\" style=\"margin-bottom:8px\"><button class=\"btn sm out\" onclick=\"pgPhotoBtn('before')\">+ " + pgT("قبل", "Before") + "</button><button class=\"btn sm out\" onclick=\"pgPhotoBtn('after')\">+ " + pgT("بعد", "After") + "</button><button class=\"btn sm out\" onclick=\"pgPhotoBtn('progress')\">+ " + pgT("تقدم", "Progress") + "</button></div>";

  /* compare: first before vs latest after */
  var befores = d.photos.filter(function (p) {
    return p.kind === "before";
  });
  var afters = d.photos.filter(function (p) {
    return p.kind === "after";
  });
  if (befores.length && afters.length) {
    var b = befores[0];
    var a = afters[afters.length - 1];
    html += "<div class=\"row\" style=\"align-items:stretch;margin-bottom:8px\"><div style=\"flex:1;text-align:center\"><div class=\"note\">" + pgT("قبل", "Before") + " · " + b.d + "</div><img src=\"" + b.img + "\" style=\"width:100%;border-radius:12px;border:1px solid var(--line)\" onclick=\"pgViewPhoto('" + b.id + "')\"></div><div style=\"flex:1;text-align:center\"><div class=\"note\">" + pgT("بعد", "After") + " · " + a.d + "</div><img src=\"" + a.img + "\" style=\"width:100%;border-radius:12px;border:1px solid var(--line)\" onclick=\"pgViewPhoto('" + a.id + "')\"></div></div>";
  }
  if (d.photos.length) {
    html += "<div style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:8px\">";
    d.photos.slice().reverse().forEach(function (p) {
      html += "<div style=\"position:relative\"><img src=\"" + p.img + "\" style=\"width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:pointer\" onclick=\"pgViewPhoto('" + p.id + "')\"><div class=\"note\" style=\"font-size:10px;text-align:center\">" + pgKindName(p.kind) + " · " + p.d + "</div><button class=\"x\" style=\"position:absolute;top:4px;inset-inline-end:4px;background:rgba(0,0,0,.55);color:#fff\" onclick=\"pgDelPhoto('" + p.id + "')\">×</button></div>";
    });
    html += "</div>";
    if (PGVIEW) {
      var vp = null;
      d.photos.forEach(function (p) {
        if (p.id === PGVIEW) {
          vp = p;
        }
      });
      if (vp) {
        html += "<div style=\"margin-top:10px;text-align:center\"><div class=\"note\">" + pgKindName(vp.kind) + " · " + vp.d + "</div><img src=\"" + vp.img + "\" style=\"width:100%;border-radius:12px;border:1px solid var(--line)\" onclick=\"pgViewPhoto('" + vp.id + "')\"></div>";
      }
    }
  }
  html += "</div>";
  html += "<div class=\"note\" id=\"pgmsg\" style=\"text-align:center\">" + PGMSG + "</div>";
  PGMSG = "";
  box.innerHTML = html;
}

/* ---- integration: tab(), wipe(), boot ---- */
(function () {
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v10 = $("v10");
    if (v10) {
      v10.className = n === 10 ? "" : "hide";
    }
    var bm = $("bm");
    if (n === 10 && bm) {
      bm.className = "on";
    }
    if (n === 10) {
      pgDraw();
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    try {
      localStorage.removeItem(PGKEY);
    } catch (e) {}
    PGVIEW = "";
    pgDraw();
  };
  window.addEventListener("load", function () {
    pgDraw();
  });
})();
;
/* جيماوي — جيمي (My Gym: join with code + sync to coach) v32
   Local flag: localStorage 'gymawi_gym' = {name, joined}
   Sync: upserts into public.member_logs (workout log + weight + measurements; photos stay local).
*/
var GMKEY = "gymawi_gym";
var GMMSG = "";
var GMSYNCING = false;
function gmT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function gmFlag() {
  try {
    return JSON.parse(localStorage.getItem(GMKEY) || "null");
  } catch (e) {
    return null;
  }
}
function gmSetFlag(f) {
  try {
    if (f) {
      localStorage.setItem(GMKEY, JSON.stringify(f));
    } else {
      localStorage.removeItem(GMKEY);
    }
  } catch (e) {}
}
function gmUid(tok) {
  try {
    var p = JSON.parse(atob(tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return p.sub || null;
  } catch (e) {
    return null;
  }
}
function gmJoin() {
  var inp = $("gmcode");
  var code = inp ? inp.value.trim().toUpperCase() : "";
  if (code.length < 4) {
    GMMSG = gmT("اكتب كود الجيم اللي مساعد التمرين ادّاهولك.", "Enter the gym code your training assistant gave you.");
    gmDraw();
    return;
  }
  GMMSG = gmT("بنشيك على الكود…", "Checking the code…");
  gmDraw();
  pwTok().then(function (tok) {
    if (!tok) {
      GMMSG = gmT("سجّل حسابك الأول من تبويب أسبوعي وبعدين ارجع هنا.", "Sign in from the Weekly tab first, then come back.");
      gmDraw();
      return;
    }
    fetch(GCFG.url + "/rest/v1/rpc/join_gym", {
      method: "POST",
      headers: pwHeaders(tok),
      body: JSON.stringify({
        p_code: code
      })
    }).then(function (r) {
      return r.json();
    }).then(function (name) {
      if (name === "!TOO_MANY") {
        GMMSG = gmT("محاولات كتير — استنى ساعة وجرّب تاني.", "Too many tries — wait an hour and try again.");
        gmDraw();
        return;
      }
      if (name === "!FULL") {
        GMMSG = gmT("الجيم ده وصل للحد الأقصى من الأعضاء — كلّم صاحب الجيم.", "This gym is full — contact the gym owner.");
        gmDraw();
        return;
      }
      if (typeof name === "string" && name) {
        gmSetFlag({
          name: name,
          joined: ckDay()
        });
        GMMSG = gmT("تمام ✅ انت دلوقتي في ", "Done ✅ you joined ") + name;
        gmSync();
      } else {
        GMMSG = gmT("الكود ده مش صح — اتأكد منه مع مساعد التمرين.", "This code is not valid — check it with your training assistant.");
      }
      gmDraw();
    }).catch(function () {
      GMMSG = gmT("مشكلة في الاتصال — جرب تاني.", "Connection problem — try again.");
      gmDraw();
    });
  });
}

/* Build merged per-day rows from local log + weight */
function gmRows(uid) {
  var rows = {};
  try {
    var log = wlLoad ? wlLoad() : {};
    Object.keys(log).forEach(function (day) {
      if (log[day] && log[day].length) {
        rows[day] = {
          user_id: uid,
          day: day,
          log: log[day],
          prog: null
        };
      }
    });
  } catch (e) {}
  try {
    var prog = pgLoad ? pgLoad() : {
      weight: [],
      meas: {}
    };
    (prog.weight || []).forEach(function (w) {
      if (!rows[w.d]) {
        rows[w.d] = {
          user_id: uid,
          day: w.d,
          log: null,
          prog: null
        };
      }
      rows[w.d].prog = rows[w.d].prog || {};
      rows[w.d].prog.kg = w.kg;
    });
    var latest = {};
    var anyM = false;
    Object.keys(prog.meas || {}).forEach(function (k) {
      var arr = prog.meas[k] || [];
      if (arr.length) {
        latest[k] = arr[arr.length - 1].v;
        anyM = true;
      }
    });
    if (anyM) {
      var today = ckDay();
      if (!rows[today]) {
        rows[today] = {
          user_id: uid,
          day: today,
          log: null,
          prog: null
        };
      }
      rows[today].prog = rows[today].prog || {};
      rows[today].prog.meas = latest;
    }
  } catch (e) {}
  /* keep last 90 days only */
  var cut = ckDay(new Date(Date.now() - 7776000000));
  return Object.keys(rows).filter(function (d) {
    return d >= cut;
  }).map(function (d) {
    return rows[d];
  });
}
function gmSync(silent) {
  var f = gmFlag();
  if (!f || GMSYNCING) {
    return;
  }
  GMSYNCING = true;
  if (!silent) {
    GMMSG = gmT("بنزامن بياناتك مع مساعد التمرين…", "Syncing with your training assistant…");
    gmDraw();
  }
  pwTok().then(function (tok) {
    if (!tok) {
      GMSYNCING = false;
      if (!silent) {
        GMMSG = gmT("سجّل دخولك الأول.", "Sign in first.");
        gmDraw();
      }
      return;
    }
    var uid = gmUid(tok);
    var rows = uid ? gmRows(uid) : [];
    if (!rows.length) {
      GMSYNCING = false;
      if (!silent) {
        GMMSG = gmT("لسه مفيش بيانات تتزامن — سجّل تمرين أو وزن الأول.", "Nothing to sync yet — log a workout or your weight first.");
        gmDraw();
      }
      return;
    }
    fetch(GCFG.url + "/rest/v1/member_logs", {
      method: "POST",
      headers: Object.assign(pwHeaders(tok), {
        Prefer: "resolution=merge-duplicates"
      }),
      body: JSON.stringify(rows)
    }).then(function (r) {
      GMSYNCING = false;
      if (r.ok || r.status === 201) {
        f.last = new Date().toISOString();
        gmSetFlag(f);
        GMMSG = gmT("اتزامنت ✅ مساعد التمرين يقدر يشوف تقدمك دلوقتي.", "Synced ✅ your training assistant can see your progress now.");
      } else {
        GMMSG = gmT("المزامنة ما تمتش — ممكن تحتاج اشتراك برو شغال.", "Sync failed — an active Pro subscription may be required.");
      }
      gmDraw();
    }).catch(function () {
      GMSYNCING = false;
      GMMSG = gmT("مشكلة في الاتصال — هنحاول تاني.", "Connection problem — will retry.");
      gmDraw();
    });
  });
}
function gmLeave() {
  gmSetFlag(null);
  GMMSG = gmT("اتشال الجيم من جهازك. بياناتك اللي اتزامنت قبل كده بتفضل عند مساعد التمرين.", "Gym removed from this device. Data already synced stays with the training assistant.");
  gmDraw();
}
function gmDraw() {
  var box = $("gmbox");
  if (!box) {
    return;
  }
  var f = gmFlag();
  var sess = pwSess();
  var html = "";
  html += "<div class=\"card\"><h2>" + gmT("جيمي 🏟️", "My gym 🏟️") + "</h2><p class=\"sub\">" + gmT("ادخل بكود الجيم ومساعد التمرين يتابع تمارينك ووزنك ومقاساتك. صورك بتفضل على جهازك بس.", "Join with a gym code and your training assistant follows your workouts, weight and measurements. Your photos stay on your device.") + "</p></div>";
  if (!sess) {
    html += "<div class=\"card\"><p class=\"sub\">" + gmT("محتاج حساب الأول — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.", "You need an account first — sign in from the Weekly tab (in More), then come back here.") + "</p></div>";
  } else if (!f) {
    html += "<div class=\"card\"><h2>" + gmT("ادخل جيمك", "Join your gym") + "</h2><label>" + gmT("كود الجيم", "Gym code") + "</label><input id=\"gmcode\" placeholder=\"GYMAWI-XXXX\" style=\"text-transform:uppercase;direction:ltr;text-align:center;font-weight:700;letter-spacing:2px\"><button class=\"btn\" onclick=\"gmJoin()\">" + gmT("ادخل ✅", "Join ✅") + "</button></div>";
  } else {
    html += "<div class=\"card\"><h2>" + gmT("انت في: ", "Member of: ") + pgEsc(f.name) + "</h2><p class=\"sub\">" + gmT("من يوم ", "Since ") + (f.joined || "") + (f.last ? " · " + gmT("آخر مزامنة: ", "Last sync: ") + f.last.slice(0, 16).replace("T", " ") : "") + "</p><button class=\"btn\" onclick=\"gmSync()\">" + gmT("زامن دلوقتي 🔄", "Sync now 🔄") + "</button><p class=\"sub\" style=\"margin-top:8px\">" + gmT("المزامنة بتبعت سجل تمارينك ووزنك ومقاساتك بس — من غير صور.", "Sync sends your workout log, weight and measurements only — never photos.") + "</p><button class=\"btn out\" onclick=\"gmLeave()\">" + gmT("سيب الجيم", "Leave gym") + "</button></div>";
  }
  html += "<div class=\"note\" style=\"text-align:center\">" + GMMSG + "</div>";
  box.innerHTML = html;
}

/* integration: tab(), wipe(), boot */
(function () {
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v11 = $("v11");
    if (v11) {
      v11.className = n === 11 ? "" : "hide";
    }
    var bm = $("bm");
    if (n === 11 && bm) {
      bm.className = "on";
    }
    if (n === 11) {
      gmDraw();
      if (gmFlag()) {
        gmSync(true);
      }
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    gmSetFlag(null);
    gmDraw();
  };
  /* auto-sync after logging a workout or weight */
  if (typeof wlLog === "function") {
    var _wlLog = wlLog;
    wlLog = function () {
      _wlLog.apply(this, arguments);
      if (gmFlag()) {
        setTimeout(function () {
          gmSync(true);
        }, 1500);
      }
    };
  }
  if (typeof pgAddWeight === "function") {
    var _pgAddWeight = pgAddWeight;
    pgAddWeight = function () {
      _pgAddWeight.apply(this, arguments);
      if (gmFlag()) {
        setTimeout(function () {
          gmSync(true);
        }, 1500);
      }
    };
  }
  window.addEventListener("load", function () {
    gmDraw();
  });
})();
;
/* جيماوي — وضع رمضان (Ramadan mode) v33
   Storage: localStorage 'gymawi_ramadan' =
     {on, iftar:'HH:MM', suhoor:'HH:MM', fasts:{'YYYY-MM-DD':1}, checks:{'YYYY-MM-DD':{k:1}}}
*/
var RMKEY = "gymawi_ramadan";
var RMMSG = "";
var RMTIMER = null;
function rmT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function rmLoad() {
  try {
    var d = JSON.parse(localStorage.getItem(RMKEY) || "null");
    if (d && typeof d === "object") {
      if (!d.fasts) {
        d.fasts = {};
      }
      if (!d.checks) {
        d.checks = {};
      }
      return d;
    }
  } catch (e) {}
  return {
    on: false,
    iftar: "17:30",
    suhoor: "05:00",
    fasts: {},
    checks: {}
  };
}
function rmSave(d) {
  try {
    localStorage.setItem(RMKEY, JSON.stringify(d));
  } catch (e) {}
}
function rmEsc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* Hijri info via Intl islamic calendar */
function rmHijri() {
  try {
    var p = new Intl.DateTimeFormat("en-u-ca-islamic", {
      day: "numeric",
      month: "numeric",
      year: "numeric"
    }).formatToParts(new Date());
    var o = {};
    p.forEach(function (x) {
      o[x.type] = x.value;
    });
    return {
      day: +o.day,
      month: +o.month,
      year: o.year
    };
  } catch (e) {
    return null;
  }
}
function rmHmToMin(s) {
  var m = /^(\d{1,2}):(\d{2})/.exec(s || "");
  if (m) {
    return +m[1] * 60 + +m[2];
  } else {
    return null;
  }
}
function rmFmtMin(m) {
  m = (m % 1440 + 1440) % 1440;
  var h = Math.floor(m / 60);
  var mm = m % 60;
  var ap = h >= 12 ? rmT("م", "PM") : rmT("ص", "AM");
  var h12 = h % 12 || 12;
  return h12 + ":" + ("0" + mm).slice(-2) + " " + ap;
}

/* fasting window today: suhoor-end -> iftar */
function rmWindow() {
  var d = rmLoad();
  var s = rmHmToMin(d.suhoor);
  var i = rmHmToMin(d.iftar);
  if (s == null) {
    s = 300;
  }
  if (i == null) {
    i = 1050;
  }
  var now = new Date();
  var cur = now.getHours() * 60 + now.getMinutes();
  return {
    s: s,
    i: i,
    cur: cur,
    fasting: cur >= s && cur < i
  };
}
function rmCountdown() {
  var w = rmWindow();
  var target;
  var label;
  if (w.fasting) {
    target = w.i;
    label = rmT("على الإفطار", "until iftar");
  } else if (w.cur < w.s) {
    target = w.s;
    label = rmT("على آخر السحور", "until suhoor ends");
  } else {
    target = w.s + 1440;
    label = rmT("على آخر السحور", "until suhoor ends");
  }
  var diff = target - w.cur;
  if (diff <= 0) {
    diff += 1440;
  }
  var h = Math.floor(diff / 60);
  var m = diff % 60;
  return {
    h: h,
    m: m,
    label: label,
    fasting: w.fasting
  };
}
function rmToggle() {
  var d = rmLoad();
  d.on = !d.on;
  rmSave(d);
  rmDraw();
}
function rmSetTime(k, v) {
  var d = rmLoad();
  d[k] = v;
  rmSave(d);
  rmDraw();
}
function rmFastToday() {
  var d = rmLoad();
  var day = ckDay();
  if (d.fasts[day]) {
    delete d.fasts[day];
  } else {
    d.fasts[day] = 1;
  }
  rmSave(d);
  rmDraw();
}
function rmFastStats() {
  var d = rmLoad();
  var days = Object.keys(d.fasts).sort();
  var set = {};
  days.forEach(function (k) {
    set[k] = 1;
  });
  var streak = 0;
  var cur = new Date();
  if (!set[ckDay(cur)]) {
    cur = new Date(cur.getTime() - 86400000);
  }
  while (set[ckDay(cur)]) {
    streak++;
    cur = new Date(cur.getTime() - 86400000);
  }
  return {
    total: days.length,
    streak: streak
  };
}
var RMCHECKS = [["suhoor", "سحور صحي (كارب معقّد + بروتين)", "Proper suhoor (complex carbs + protein)"], ["iftar2", "إفطار على مرحلتين (تمر وشوربة الأول)", "Two-stage iftar (dates and soup first)"], ["protein", "بروتين كفاية في الليل", "Enough protein at night"], ["water", "٨+ كوباية مية بين الإفطار والسحور", "8+ water cups between iftar and suhoor"]];
function rmCheck(k) {
  var d = rmLoad();
  var day = ckDay();
  if (!d.checks[day]) {
    d.checks[day] = {};
  }
  if (d.checks[day][k]) {
    delete d.checks[day][k];
  } else {
    d.checks[day][k] = 1;
  }
  rmSave(d);
  rmDraw();
}
function rmArc() {
  var w = rmWindow();
  var span = (w.i - w.s + 1440) % 1440 || 1;
  var done = w.fasting ? (w.cur - w.s) / span : w.cur >= w.i ? 1 : 0;
  done = Math.max(0, Math.min(1, done));
  var W = 320;
  var H = 90;
  var x0 = 16;
  var x1 = W - 16;
  var y = 44;
  var fillW = (x1 - x0) * done;
  return "<svg viewBox=\"0 0 " + W + " " + H + "\" style=\"width:100%;height:auto;display:block\"><rect x=\"" + x0 + "\" y=\"" + (y - 7) + "\" width=\"" + (x1 - x0) + "\" height=\"14\" rx=\"7\" fill=\"var(--soft)\" stroke=\"var(--line)\"/>" + (fillW > 2 ? "<rect x=\"" + x0 + "\" y=\"" + (y - 7) + "\" width=\"" + fillW + "\" height=\"14\" rx=\"7\" fill=\"var(--acc)\"/>" : "") + "<text x=\"" + x0 + "\" y=\"" + (y + 32) + "\" class=\"tx\" style=\"direction:ltr\">" + rmFmtMin(w.s) + " " + rmT("السحور", "Suhoor") + "</text><text x=\"" + x1 + "\" y=\"" + (y + 32) + "\" text-anchor=\"end\" class=\"tx\" style=\"direction:ltr\">" + rmT("الإفطار", "Iftar") + " " + rmFmtMin(w.i) + "</text><text x=\"" + (x0 + x1) / 2 + "\" y=\"" + (y - 18) + "\" text-anchor=\"middle\" class=\"tx\" style=\"font-size:13px;fill:var(--ink);font-weight:700\">" + Math.round(done * 100) + "%</text></svg>";
}
function rmDraw() {
  var box = $("rmbox");
  if (!box) {
    return;
  }
  var d = rmLoad();
  var day = ckDay();
  var hj = rmHijri();
  var isRam = hj && hj.month === 9;
  var html = "";
  html += "<div class=\"card\"><h2>" + rmT("وضع رمضان 🌙", "Ramadan mode 🌙") + "</h2>" + (isRam ? "<p class=\"sub\">" + rmT("رمضان كريم — النهارده ", "Ramadan kareem — today is day ") + "<b>" + hj.day + "</b>" + rmT(" رمضان ", " of Ramadan ") + hj.year + rmT("هـ.", " AH.") + "</p>" : "<p class=\"sub\">" + rmT("جهّز نفسك لرمضان أو فعّل الوضع في أي وقت صيام.", "Get ready for Ramadan or turn the mode on for any fasting time.") + "</p>") + "<button class=\"btn\" onclick=\"rmToggle()\">" + (d.on ? rmT("الوضع شغال ✅ — دوس للإيقاف", "Mode is ON ✅ — tap to stop") : rmT("فعّل وضع رمضان", "Turn Ramadan mode on")) + "</button></div>";
  if (d.on) {
    var cd = rmCountdown();
    /* countdown card */
    html += "<div class=\"card\" style=\"text-align:center\"><div class=\"note\">" + cd.label + "</div><div style=\"font-size:44px;font-weight:800;color:var(--acc);direction:ltr\">" + cd.h + ":" + ("0" + cd.m).slice(-2) + "</div><div class=\"note\">" + (cd.fasting ? rmT("صايمن دلوقتي 💪", "Fasting now 💪") : rmT("وقت الأكل — ركّز على البروتين والمية", "Eating window — focus on protein and water")) + "</div>" + rmArc() + "</div>";

    /* times */
    html += "<div class=\"card\"><h2>" + rmT("مواعيدك", "Your times") + "</h2><label>" + rmT("آخر السحور (الفجر)", "Suhoor end (Fajr)") + "</label><input type=\"time\" value=\"" + rmEsc(d.suhoor) + "\" onchange=\"rmSetTime('suhoor',this.value)\" style=\"direction:ltr\"><label>" + rmT("الإفطار (المغرب)", "Iftar (Maghrib)") + "</label><input type=\"time\" value=\"" + rmEsc(d.iftar) + "\" onchange=\"rmSetTime('iftar',this.value)\" style=\"direction:ltr\"></div>";

    /* fast tracker */
    var st = rmFastStats();
    html += "<div class=\"card\"><h2>" + rmT("صيامك", "Your fasts") + "</h2><div class=\"stats\" style=\"grid-template-columns:repeat(2,1fr)\"><div class=\"p\"><b>" + st.total + "</b><span>" + rmT("يوم صيام", "days fasted") + "</span></div><div><b>" + st.streak + "</b><span>" + rmT("أيام متتالية", "day streak") + "</span></div></div><button class=\"btn\" onclick=\"rmFastToday()\">" + (d.fasts[day] ? rmT("النهارده صايم ✅ — دوس للتراجع", "Fasted today ✅ — tap to undo") : rmT("سجّل صيام النهارده", "Mark today fasted")) + "</button></div>";

    /* checklist */
    var today = d.checks[day] || {};
    html += "<div class=\"card\"><h2>" + rmT("قائمة اليوم", "Today's checklist") + "</h2>";
    RMCHECKS.forEach(function (c) {
      html += "<div class=\"it\" style=\"cursor:pointer\" onclick=\"rmCheck('" + c[0] + "')\"><div>" + rmT(c[1], c[2]) + "</div><div class=\"r\">" + (today[c[0]] ? "<span class=\"tag\" style=\"background:var(--acc);color:var(--accfg)\">✅</span>" : "<span class=\"tag\">◻️</span>") + "</div></div>";
    });
    html += "</div>";

    /* training tips */
    html += "<div class=\"card\"><h2>" + rmT("التمرين في الصيام", "Training while fasting") + "</h2><div class=\"it\"><div>" + rmT("أفضل وقت: قبل الإفطار بساعة أو بعد التراويح", "Best time: an hour before iftar or after taraweeh") + "</div></div><div class=\"it\"><div>" + rmT("قلّل الحجم ٢٠-٣٠٪ وثبّت الأوزان", "Cut volume 20-30%, keep the weights") + "</div></div><div class=\"it\"><div>" + rmT("الكارديو الخفيف يبقى بعد الإفطار", "Keep light cardio after iftar") + "</div></div><div class=\"it\"><div>" + rmT("سجّل تمارينك عادي في تبويبة سجلي", "Log your workouts as usual in the Log tab") + "</div></div></div>";
  }
  html += "<div class=\"note\" style=\"text-align:center\">" + RMMSG + "</div>";
  RMMSG = "";
  box.innerHTML = html;
  if (RMTIMER) {
    clearInterval(RMTIMER);
  }
  RMTIMER = null;
  if (d.on) {
    RMTIMER = setInterval(function () {
      var b = $("rmbox");
      if (!b || $("v11") && $("v11").className === "hide" && $("v12").className === "hide") {
        clearInterval(RMTIMER);
        RMTIMER = null;
        return;
      }
      rmDraw();
    }, 60000);
  }
}

/* integration: tab(), wipe(), boot */
(function () {
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v12 = $("v12");
    if (v12) {
      v12.className = n === 12 ? "" : "hide";
    }
    var bm = $("bm");
    if (n === 12 && bm) {
      bm.className = "on";
    }
    if (n === 12) {
      rmDraw();
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    try {
      localStorage.removeItem(RMKEY);
    } catch (e) {}
    if (RMTIMER) {
      clearInterval(RMTIMER);
      RMTIMER = null;
    }
    rmDraw();
  };
  window.addEventListener("load", function () {
    rmDraw();
  });
})();
;
/* جيماوي — قايمة المشتريات (auto weekly shopping list) v34
   Storage: localStorage 'gymawi_shop' = {gen:'YYYY-MM-DD', items:{name:grams}, checked:{name:1}, custom:[name]}
   Feeds off weekGen(): every time a weekly plan is generated, the list refreshes (checks kept by item name).
*/
var SHKEY = "gymawi_shop";
var SHMSG = "";
function shT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function shLoad() {
  try {
    var d = JSON.parse(localStorage.getItem(SHKEY) || "null");
    if (d && typeof d === "object") {
      if (!d.items) {
        d.items = {};
      }
      if (!d.checked) {
        d.checked = {};
      }
      if (!Array.isArray(d.custom)) {
        d.custom = [];
      }
      return d;
    }
  } catch (e) {}
  return {
    gen: "",
    items: {},
    checked: {},
    custom: []
  };
}
function shSave(d) {
  try {
    localStorage.setItem(SHKEY, JSON.stringify(d));
  } catch (e) {}
}
function shEsc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* classify a food name into a shopping aisle */
function shCat(name) {
  var n = String(name || "");
  if (/فراخ|صدور|لحم|مفروم|بيض|سمك|تونة|سلمون|جمبري|حمام|ديك رومي|بوري|قاروص|زبادي|زبادى|جبن|جبنة|قريش|بياض|استيك|كبدة|بروتين|واي|سردين|كباب|كفتة|هوت دوج|chicken|meat|beef|egg\b|fish|tuna|salmon|shrimp|yogurt|cheese|cottage|quark|protein|whey|casein|sardine|kebab|liver|turkey|hot dog|kofta|steak|tilapia|omelet|omelette|pigeon|sea bass/i.test(n)) {
    return 0;
  }
  if (/رز|أرز|ارز|مكرونة|مكرونه|شوفان|عيش|توست|بطاطس|بطاطا|فول|عدس|حمص|فاصوليا|كينوا|بليلة|دقيق|شعيرية|برغل|فريك|ذرة|كورن فليكس|طعمية|لوبيا|rice|pasta|oat|bread|toast|potato|lentil|chickpea|bean|quinoa|flour|bulgur|corn flake|koshari|ful |falafel|freekeh|peas\b/i.test(n)) {
    return 1;
  }
  if (/زيت|زيتون|سمن|زبدة|مكسرات|لوز|عين جمل|فول سوداني|تمر|عسل|أفوكادو|افوكادو|طحينة|\boil|olive|butter|nuts|almond|peanut|date|honey|avocado|tahini/i.test(n)) {
    return 2;
  }
  if (/خضار|طماطم|خيار|خس|جزر|بروكلي|سبانخ|فلفل|بصل|تفاح|موز|برتقال|فراولة|عنب|رمان|جرجير|كوسة|باذنجان|ليمون|جوافة|ملوخية|كنتالوب|بطيخ|مانجا|مانجو|كمثرى|vegetable|salad|tomato|cucumber|lettuce|carrot|broccoli|spinach|pepper|onion|apple|banana|orange|strawberr|grape|pomegranate|lemon|guava|molokhia|cantaloupe|watermelon|mango|pear|zucchini|eggplant/i.test(n)) {
    return 3;
  }
  return 4;
}
var SHCATS = [["بروتينات 🥩", "Protein 🥩"], ["نشويات وكارب 🍚", "Carbs 🍚"], ["دهون وصوصات 🫒", "Fats & extras 🫒"], ["خضار وفاكهة 🥦", "Veggies & fruit 🥦"], ["أخرى", "Other"]];

/* scrape the freshly generated week shopping list from the weekly tab DOM */
function shRefreshFromWeek() {
  var wk = $("wk");
  if (!wk) {
    return;
  }
  var dets = wk.querySelectorAll("details");
  var last = dets[dets.length - 1];
  if (!last) {
    return;
  }
  var lis = last.querySelectorAll("li");
  if (!lis.length) {
    return;
  }
  var items = {};
  lis.forEach(function (li) {
    var t = (li.textContent || "").trim();
    var m = /^(.*):\s*(\d+)\s*جم\s*$/.exec(t);
    if (m) {
      items[m[1].trim()] = +m[2];
    }
  });
  if (!Object.keys(items).length) {
    return;
  }
  var d = shLoad();
  d.gen = ckDay();
  d.items = items;
  /* keep checks only for items still on the list */
  var ck = {};
  Object.keys(items).forEach(function (n) {
    if (d.checked[n]) {
      ck[n] = 1;
    }
  });
  d.checked = ck;
  shSave(d);
  SHMSG = shT("القايمة اتحدثت مع خطة الأسبوع الجديدة ✅", "List refreshed with the new week ✅");
}
function shToggle(n) {
  var d = shLoad();
  if (d.checked[n]) {
    delete d.checked[n];
  } else {
    d.checked[n] = 1;
  }
  shSave(d);
  shDraw();
}
function shAddCustom() {
  var inp = $("shnew");
  var v = inp ? inp.value.trim() : "";
  if (!v) {
    return;
  }
  var d = shLoad();
  if (d.custom.indexOf(v) < 0) {
    d.custom.push(v);
  }
  shSave(d);
  shDraw();
}
function shDelCustom(i) {
  var d = shLoad();
  d.custom.splice(i, 1);
  shSave(d);
  shDraw();
}
function shClearChecked() {
  var d = shLoad();
  d.checked = {};
  shSave(d);
  SHMSG = shT("اتمسحت العلامات.", "Checkmarks cleared.");
  shDraw();
}
function shFmtG(g) {
  if (g >= 1000) {
    return Math.round(g / 100) / 10 + shT(" كجم", " kg");
  } else {
    return g + shT(" جم", " g");
  }
}
function shDraw() {
  var box = $("shbox");
  if (!box) {
    return;
  }
  var d = shLoad();
  var names = Object.keys(d.items).sort(function (a, b) {
    return shCat(a) - shCat(b) || (a < b ? -1 : 1);
  });
  var html = "";
  html += "<div class=\"card\"><h2>" + shT("مشترياتي 🛒", "My shopping list 🛒") + "</h2><p class=\"sub\">" + shT("بتتعمل لوحدها من خطة أسبوعك، وعلّم على اللي اشتريته.", "Built automatically from your weekly plan — check off what you bought.") + "</p>";
  if (!names.length) {
    html += "<p class=\"sub\">" + shT("لسه مفيش قايمة — اعمل خطة أسبوع الأول من تبويبة «أسبوعي» وهتلاقي المشتريات هنا جاهزة.", "No list yet — generate a weekly plan from the Weekly tab and your shopping list appears here.") + "</p><button class=\"btn\" onclick=\"tab(6)\">" + shT("روح لخطة الأسبوع", "Go to the weekly plan") + "</button>";
  }
  html += "</div>";
  if (names.length) {
    var doneCount = 0;
    var total = names.length + d.custom.length;
    names.forEach(function (n) {
      if (d.checked[n]) {
        doneCount++;
      }
    });
    d.custom.forEach(function (n) {
      if (d.checked[n]) {
        doneCount++;
      }
    });
    html += "<div class=\"card\"><div class=\"dh\"><h2>" + shT("قايمة الأسبوع", "This week's list") + "</h2><span class=\"note\">" + doneCount + "/" + total + "</span></div><div class=\"note\" style=\"margin-bottom:8px\">" + shT("اتعملت يوم ", "Generated ") + d.gen + "</div>";
    for (var c = 0; c < SHCATS.length; c++) {
      var catNames = names.filter(function (n) {
        return shCat(n) === c;
      });
      if (!catNames.length) {
        continue;
      }
      html += "<h3 style=\"margin:10px 0 4px\">" + shT(SHCATS[c][0], SHCATS[c][1]) + "</h3>";
      catNames.forEach(function (n) {
        var ck = d.checked[n];
        html += "<div class=\"it\" style=\"cursor:pointer" + (ck ? ";opacity:.5;text-decoration:line-through" : "") + "\" onclick=\"shToggle('" + shEsc(n).replace(/'/g, "\\'") + "')\"><div>" + shEsc(n) + "</div><div class=\"r\"><span class=\"tag\">" + shFmtG(d.items[n]) + "</span> " + (ck ? "✅" : "◻️") + "</div></div>";
      });
    }
    if (d.custom.length) {
      html += "<h3 style=\"margin:10px 0 4px\">" + shT("ضفتها بنفسي", "My additions") + "</h3>";
      d.custom.forEach(function (n, i) {
        var ck = d.checked[n];
        html += "<div class=\"it\" style=\"cursor:pointer" + (ck ? ";opacity:.5;text-decoration:line-through" : "") + "\" onclick=\"shToggle('" + shEsc(n).replace(/'/g, "\\'") + "')\"><div>" + shEsc(n) + "</div><div class=\"r\">" + (ck ? "✅" : "◻️") + " <button class=\"x\" onclick=\"event.stopPropagation();shDelCustom(" + i + ")\">×</button></div></div>";
      });
    }
    html += "<div class=\"row\" style=\"margin-top:10px\"><input id=\"shnew\" placeholder=\"" + shT("ضيف حاجة ناقصة…", "Add something missing…") + "\"><button class=\"btn sm\" style=\"flex:0 0 auto\" onclick=\"shAddCustom()\">" + shT("ضيف", "Add") + "</button></div>";
    if (doneCount) {
      html += "<button class=\"btn out\" onclick=\"shClearChecked()\">" + shT("امسح العلامات", "Clear checkmarks") + "</button>";
    }
    html += "</div>";
  }
  html += "<div class=\"note\" style=\"text-align:center\">" + SHMSG + "</div>";
  SHMSG = "";
  box.innerHTML = html;
}

/* integration: wrap weekGen, tab(), wipe(), boot */
(function () {
  if (typeof weekGen === "function") {
    var _wg = weekGen;
    weekGen = function () {
      _wg.apply(this, arguments);
      try {
        shRefreshFromWeek();
      } catch (e) {}
      shDraw();
    };
  }
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v13 = $("v13");
    if (v13) {
      v13.className = n === 13 ? "" : "hide";
    }
    var bm = $("bm");
    if (n === 13 && bm) {
      bm.className = "on";
    }
    if (n === 13) {
      shDraw();
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    try {
      localStorage.removeItem(SHKEY);
    } catch (e) {}
    shDraw();
  };
  window.addEventListener("load", function () {
    shDraw();
  });
})();
;
/* جيماوي — التحدي (30-day challenge + leaderboard) v35
   Local cache: localStorage 'gymawi_chl' = {me:{...}, board:[...], boardAt}
   Server: public.challenge_entries + join_challenge(text) + challenge_checkin() RPCs.
   Streak math is server-side, so scores cannot be edited from the device.
*/
var CHKEY = "gymawi_chl";
var CHMSG = "";
var CHBUSY = false;
function chT(ar, en) {
  if (typeof LANG !== "undefined" && LANG === "en") {
    return en;
  } else {
    return ar;
  }
}
function chCache() {
  try {
    return JSON.parse(localStorage.getItem(CHKEY) || "null");
  } catch (e) {
    return null;
  }
}
function chSetCache(c) {
  try {
    if (c) {
      localStorage.setItem(CHKEY, JSON.stringify(c));
    } else {
      localStorage.removeItem(CHKEY);
    }
  } catch (e) {}
}
function chUid(tok) {
  try {
    var p = JSON.parse(atob(tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return p.sub || null;
  } catch (e) {
    return null;
  }
}

/* Pull own entry + top 50 leaderboard; cache and redraw */
function chLoad(silent) {
  if (!GCFG.url) {
    return;
  }
  if (!silent) {
    CHMSG = chT("بنحمّل المتصدرين…", "Loading the leaderboard…");
    chDraw();
  }
  pwTok().then(function (tok) {
    if (!tok) {
      if (!silent) {
        CHMSG = chT("سجّل دخولك الأول.", "Sign in first.");
        chDraw();
      }
      return;
    }
    var uid = chUid(tok);
    var h = pwHeaders(tok);
    var meP = fetch(GCFG.url + "/rest/v1/challenge_entries?user_id=eq." + uid + "&select=*", {
      headers: h
    }).then(function (r) {
      return r.json();
    }).catch(function () {
      return [];
    });
    var boardP = fetch(GCFG.url + "/rest/v1/challenge_entries?select=user_id,display_name,streak,total_days&order=streak.desc,total_days.desc&limit=50", {
      headers: h
    }).then(function (r) {
      return r.json();
    }).catch(function () {
      return [];
    });
    Promise.all([meP, boardP]).then(function (res) {
      var me = res[0] && res[0][0] || null;
      var board = Array.isArray(res[1]) ? res[1] : [];
      chSetCache({
        me: me,
        board: board,
        boardAt: new Date().toISOString(),
        uid: uid
      });
      CHMSG = "";
      chDraw();
    });
  });
}
function chJoin() {
  if (CHBUSY) {
    return;
  }
  var inp = $("chname");
  var name = inp ? inp.value.trim() : "";
  CHBUSY = true;
  CHMSG = chT("بنحجزلك مكان في التحدي…", "Reserving your spot…");
  chDraw();
  pwTok().then(function (tok) {
    CHBUSY = false;
    if (!tok) {
      CHMSG = chT("سجّل حسابك الأول من تبويب أسبوعي وبعدين ارجع هنا.", "Sign in from the Weekly tab first, then come back.");
      chDraw();
      return;
    }
    fetch(GCFG.url + "/rest/v1/rpc/join_challenge", {
      method: "POST",
      headers: pwHeaders(tok),
      body: JSON.stringify({
        p_name: name
      })
    }).then(function (r) {
      if (!r.ok) {
        throw 0;
      }
      return r.json();
    }).then(function (row) {
      CHMSG = chT("تمام ✅ انت في التحدي. أول يوم مستنيك!", "Done ✅ you are in. Day one is waiting!");
      chLoad(true);
    }).catch(function () {
      CHMSG = chT("مشكلة في الاتصال — جرب تاني.", "Connection problem — try again.");
      chDraw();
    });
  });
}
function chCheckin() {
  if (CHBUSY) {
    return;
  }
  CHBUSY = true;
  CHMSG = chT("بنسجل يومك…", "Logging your day…");
  chDraw();
  pwTok().then(function (tok) {
    CHBUSY = false;
    if (!tok) {
      CHMSG = chT("سجّل دخولك الأول.", "Sign in first.");
      chDraw();
      return;
    }
    var before = (chCache() || {}).me;
    fetch(GCFG.url + "/rest/v1/rpc/challenge_checkin", {
      method: "POST",
      headers: pwHeaders(tok),
      body: "{}"
    }).then(function (r) {
      if (!r.ok) {
        throw 0;
      }
      return r.json();
    }).then(function (row) {
      if (row && before && row.streak === before.streak && row.total_days === before.total_days) {
        CHMSG = chT("يومك متسجل بالفعل ✅ نفسك بكرة!", "Today is already logged ✅ see you tomorrow!");
      } else if (row && row.streak > 1) {
        CHMSG = chT("سلسلة ", "Streak ") + row.streak + chT(" يوم متتاليين 🔥 كمل!", " days in a row 🔥 keep going!");
      } else {
        CHMSG = chT("اتسجل ✅ أول يوم في السلسلة — بكرة نكملها!", "Logged ✅ first day of the streak — keep it alive tomorrow!");
      }
      chLoad(true);
    }).catch(function () {
      CHMSG = chT("مشكلة في الاتصال — جرب تاني.", "Connection problem — try again.");
      chDraw();
    });
  });
}
function chDraw() {
  var box = $("cbox");
  if (!box) {
    return;
  }
  var c = chCache() || {};
  var me = c.me || null;
  var sess = pwSess();
  var html = "";
  html += "<div class=\"card\"><h2>" + chT("تحدي الـ30 يوم 🏆", "The 30-day challenge 🏆") + "</h2><p class=\"sub\">" + chT("سجّل كل يوم بتزام فيه مع خطتك، كوّن أطول سلسلة، ونافس باقي المتدربين على المتصدرين. السلسلة بتحسب من السيرفر — مفيش تزوير 💪", "Log every day you stick to your plan, build the longest streak, and compete on the leaderboard. Streaks are counted server-side — no cheating 💪") + "</p></div>";
  if (!GCFG.url || !sess) {
    html += "<div class=\"card\"><p class=\"sub\">" + chT("التحدي بيحتاج حساب عشان اسمك يظهر في المتصدرين — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.", "The challenge needs an account so your name appears on the leaderboard — sign in from the Weekly tab (in More), then come back here.") + "</p></div>";
  } else if (!me) {
    html += "<div class=\"card\"><h2>" + chT("ادخل التحدي", "Join the challenge") + "</h2><label>" + chT("اسمك في المتصدرين", "Your leaderboard name") + "</label><input id=\"chname\" maxlength=\"30\" placeholder=\"" + chT("مثال: قاهر الحديد", "e.g. Iron Slayer") + "\"><button class=\"btn\" onclick=\"chJoin()\">" + chT("ابدأ التحدي 🔥", "Start the challenge 🔥") + "</button><p class=\"sub\" style=\"margin-top:8px\">" + chT("الاسم ده اللي هيظهر للمتدربين التانيين.", "This name is what other trainees will see.") + "</p></div>";
  } else {
    var done = me.last_checkin === ckDay();
    var pct = Math.min(100, Math.round((me.total_days || 0) / 30 * 100));
    html += "<div class=\"card\" style=\"text-align:center\"><div style=\"font-size:44px;font-weight:800;line-height:1.1\">" + (me.streak || 0) + " 🔥</div><div class=\"sub\">" + chT("يوم متتالي", "day streak") + " · " + chT("المجموع: ", "total: ") + (me.total_days || 0) + " / 30</div><div style=\"background:var(--soft);border-radius:9px;height:10px;margin:12px 0;overflow:hidden\"><div style=\"width:" + pct + "%;height:100%;background:var(--acc)\"></div></div>" + (done ? "<button class=\"btn out\" disabled>" + chT("يومك متسجل ✅", "Today logged ✅") + "</button>" : "<button class=\"btn\" onclick=\"chCheckin()\">" + chT("أنجزت النهارده ✅", "I did it today ✅") + "</button>") + "</div>";
    /* leaderboard */
    var board = c.board || [];
    html += "<div class=\"card\"><h2>" + chT("المتصدرين 🥇", "Leaderboard 🥇") + "</h2>";
    if (!board.length) {
      html += "<p class=\"sub\">" + chT("لسه مفيش حد غيرك — كون أول واحد يتصدر!", "No one else here yet — be the first on top!") + "</p>";
    } else {
      var medals = ["🥇", "🥈", "🥉"];
      board.forEach(function (b, i) {
        var mine = c.uid && b.user_id === c.uid;
        html += "<div style=\"display:flex;justify-content:space-between;align-items:center;padding:8px 4px;border-bottom:1px solid var(--line);" + (mine ? "background:var(--soft);border-radius:8px;font-weight:800" : "") + "\"><span>" + (medals[i] || i + 1 + ".") + " " + pgEsc(b.display_name) + (mine ? " " + chT("(انت)", "(you)") : "") + "</span><span style=\"white-space:nowrap\">" + (b.streak || 0) + " 🔥 · " + (b.total_days || 0) + chT(" يوم", "d") + "</span></div>";
      });
    }
    html += "<p class=\"sub\" style=\"margin-top:8px\">" + (c.boardAt ? chT("آخر تحديث: ", "Updated: ") + c.boardAt.slice(0, 16).replace("T", " ") : "") + "</p><button class=\"btn out\" onclick=\"chLoad()\">" + chT("حدّث المتصدرين 🔄", "Refresh 🔄") + "</button></div>";
  }
  html += "<div class=\"note\" style=\"text-align:center\">" + CHMSG + "</div>";
  box.innerHTML = html;
}

/* integration: tab(), wipe(), boot */
(function () {
  var _tab = tab;
  tab = function (n) {
    _tab(n);
    var v14 = $("v14");
    if (v14) {
      v14.className = n === 14 ? "" : "hide";
    }
    var bm = $("bm");
    if (n === 14 && bm) {
      bm.className = "on";
    }
    if (n === 14) {
      chDraw();
      if (GCFG.url && pwSess()) {
        chLoad(true);
      }
    }
  };
  var _wipe = wipe;
  wipe = function () {
    _wipe.apply(this, arguments);
    chSetCache(null);
    chDraw();
  };
  window.addEventListener("load", function () {
    chDraw();
  });
})();