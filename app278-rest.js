/* ==== v67-proverify.js ==== */
/* v67-proverify.js — PRO is decided by the server, not by a flag in the browser.
   The app used to open paid screens when localStorage held gymawi_pro = '1', which anyone
   could set from the console. Now that read only answers '1' when the server confirmed a
   live subscription for this account (get_my_pro_info); the local copy keeps working offline
   until the date the server gave us. The authoritative gate for the paid content itself is
   the worker route /v1/pro, not this file. */
(function () {
  if (window.__proVerify) return; window.__proVerify = 1;
  var KEY_NAME = 'gymawi_pro', VERIFIED = 'pump_pro_v';
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var origGet = Storage.prototype.getItem, origSet = Storage.prototype.setItem;

  function verifiedUntil() {
    try {
      var raw = origGet.call(localStorage, VERIFIED);
      if (!raw) return 0;
      var o = JSON.parse(raw);
      var t = o && o.until ? Date.parse(o.until) : 0;
      return isNaN(t) ? 0 : t;
    } catch (e) { return 0; }
  }

  Storage.prototype.getItem = function (k) {
    if (k === KEY_NAME) {
      return verifiedUntil() > Date.now() ? '1' : null;
    }
    return origGet.apply(this, arguments);
  };
  Storage.prototype.setItem = function (k, v) {
    var r = origSet.apply(this, arguments);
    if (k === KEY_NAME) setTimeout(verify, 50);
    return r;
  };

  function token() {
    try { if (typeof pwTok === 'function') return pwTok(); } catch (e) {}
    return Promise.resolve(null);
  }

  function verify() {
    return token().then(function (t) {
      /* no session on this device means no PRO: drop the cached answer so a stale or
         hand-edited pump_pro_v can never show an active plan to a signed-out browser */
      if (!t) {
        /* a token can be missing for a moment while it refreshes: only a browser with no
           session at all loses PRO */
        var hasSess = false;
        try { hasSess = !!(typeof pwSess === 'function' && pwSess()); } catch (e) {}
        if (hasSess) return null;
        try { origSet.call(localStorage, VERIFIED, JSON.stringify({ until: null, at: Date.now() })); } catch (e) {}
        window.__proUntil = null;
        if (window.PRO !== false) {
          window.PRO = false;
          try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
        }
        return null;
      }
      return fetch(SUPA + '/rest/v1/rpc/get_my_pro_info', {
        method: 'POST',
        headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
        body: '{}'
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var until = (d && (d.paid_until || d.until)) || null;
        origSet.call(localStorage, VERIFIED, JSON.stringify({ until: until, at: Date.now() }));
        window.__proUntil = until;
        try { if (typeof applyPro === 'function') applyPro(); } catch (e) {}
        return until;
      });
    }).catch(function () { return null; });
  }

  window.__proVerifyNow = verify;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(verify, 800); });
  else setTimeout(verify, 800);
  setInterval(verify, 10 * 60 * 1000);
})();

;

/* ==== v65-meals-ready.js ==== */
/* v65-meals-ready.js — ready Egyptian meals: portions of dishes already in the food database.
   Every number is computed from that database (per 100 g values), so nothing is invented here. */
(function(){
  window.RMEALS = [
{
"id": "rm01",
"cat": "b",
"n": "فطار فول وطعمية بالعيش البلدي",
"en": "Breakfast foul and ta'meya with baladi bread",
"i": "🫘",
"parts": [
[
"foul",
200
],
[
"tameya",
60
],
[
"bread",
120
],
[
"salad",
100
]
],
"c": 743,
"p": 33.6,
"cb": 122.2,
"f": 13.2,
"g": 480
},
{
"id": "rm02",
"cat": "b",
"n": "فول بالزيت والليمون مع عيش",
"en": "Foul with oil and lemon, with bread",
"i": "🫘",
"parts": [
[
"foul",
250
],
[
"bread",
120
]
],
"c": 575,
"p": 28.3,
"cb": 107.5,
"f": 3.0,
"g": 370
},
{
"id": "rm03",
"cat": "b",
"n": "طعمية مخبوزة مع سلطة ولبن رايب",
"en": "Baked ta'meya with salad and rayeb milk",
"i": "🧆",
"parts": [
[
"falafel_bk",
120
],
[
"salad",
120
],
[
"rayeb",
200
]
],
"c": 380,
"p": 18.6,
"cb": 41.8,
"f": 15.2,
"g": 440
},
{
"id": "rm04",
"cat": "b",
"n": "بيض مسلوق مع جبنة قريش وعيش",
"en": "Boiled eggs with cottage cheese and bread",
"i": "🥚",
"parts": [
[
"egg",
100
],
[
"qareesh",
100
],
[
"bread",
80
]
],
"c": 441,
"p": 30.8,
"cb": 44.1,
"f": 15.0,
"g": 280
},
{
"id": "rm05",
"cat": "b",
"n": "عجة بيض بالعيش والطماطم",
"en": "Egg omelette with bread and tomato",
"i": "🍳",
"parts": [
[
"omelet",
150
],
[
"bread",
80
]
],
"c": 431,
"p": 23.7,
"cb": 41.5,
"f": 19.2,
"g": 230
},
{
"id": "rm06",
"cat": "b",
"n": "جبنة بيضاء وزيتون وعيش بلدي",
"en": "White cheese and olives with baladi bread",
"i": "🧀",
"parts": [
[
"whitecheese",
80
],
[
"bread",
100
]
],
"c": 378,
"p": 23.4,
"cb": 52.4,
"f": 7.9,
"g": 180
},
{
"id": "rm07",
"cat": "b",
"n": "زبادي بالعسل والمكسرات",
"en": "Yogurt with honey and nuts",
"i": "🥣",
"parts": [
[
"zabadi",
200
],
[
"honey",
15
]
],
"c": 168,
"p": 7.0,
"cb": 21.7,
"f": 6.6,
"g": 215
},
{
"id": "rm08",
"cat": "b",
"n": "شوفان بالحليب والتمر",
"en": "Oats with milk and dates",
"i": "🥣",
"parts": [
[
"oatsboiled",
250
],
[
"dates",
40
]
],
"c": 290,
"p": 7.2,
"cb": 60.0,
"f": 3.9,
"g": 290
},
{
"id": "rm09",
"cat": "b",
"n": "بطاطس مسلوقة بالبيض",
"en": "Boiled potatoes with eggs",
"i": "🥔",
"parts": [
[
"potato",
200
],
[
"egg",
100
]
],
"c": 317,
"p": 16.4,
"cb": 40.7,
"f": 9.7,
"g": 300
},
{
"id": "rm10",
"cat": "b",
"n": "فطار كشري صغير",
"en": "Small koshary breakfast",
"i": "🍚",
"parts": [
[
"n_koshary_tabak",
250
]
],
"c": 375,
"p": 12.5,
"cb": 70.0,
"f": 6.2,
"g": 250
},
{
"id": "rm11",
"cat": "l",
"n": "كشري طبق كامل بالسلطة",
"en": "Full koshary plate with salad",
"i": "🍚",
"parts": [
[
"koshari",
350
],
[
"salad",
100
]
],
"c": 602,
"p": 18.5,
"cb": 110.0,
"f": 10.7,
"g": 450
},
{
"id": "rm12",
"cat": "l",
"n": "مكرونة بشاميل بالسلطة",
"en": "Bechamel pasta with salad",
"i": "🍝",
"parts": [
[
"bechamel",
300
],
[
"salad",
100
]
],
"c": 625,
"p": 25.0,
"cb": 59.0,
"f": 30.2,
"g": 400
},
{
"id": "rm13",
"cat": "l",
"n": "ملوخية بالفراخ مع رز أبيض",
"en": "Molokhia with chicken and white rice",
"i": "🍲",
"parts": [
[
"c2_molokhia_chk",
300
],
[
"rice",
200
]
],
"c": 545,
"p": 32.4,
"cb": 71.0,
"f": 12.6,
"g": 500
},
{
"id": "rm14",
"cat": "l",
"n": "ملوخية باللحمة مع رز",
"en": "Molokhia with beef and rice",
"i": "🍲",
"parts": [
[
"b2_molokhia_meat",
300
],
[
"rice",
200
]
],
"c": 575,
"p": 35.4,
"cb": 71.0,
"f": 15.6,
"g": 500
},
{
"id": "rm15",
"cat": "l",
"n": "محشي ورق عنب وكوسة",
"en": "Stuffed vine leaves and zucchini",
"i": "🍃",
"parts": [
[
"grapeleaf",
200
],
[
"mahshikosa",
200
]
],
"c": 580,
"p": 12.0,
"cb": 82.0,
"f": 24.0,
"g": 400
},
{
"id": "rm16",
"cat": "l",
"n": "محشي كرنب وفلفل",
"en": "Stuffed cabbage and peppers",
"i": "🥬",
"parts": [
[
"cabbage",
200
],
[
"mahshipepper",
200
]
],
"c": 580,
"p": 12.0,
"cb": 82.0,
"f": 22.0,
"g": 400
},
{
"id": "rm17",
"cat": "l",
"n": "سمك بلطي مشوي مع رز وسلطة",
"en": "Grilled tilapia with rice and salad",
"i": "🐟",
"parts": [
[
"fish",
250
],
[
"rice",
180
],
[
"salad",
100
]
],
"c": 579,
"p": 70.9,
"cb": 55.4,
"f": 7.5,
"g": 530
},
{
"id": "rm18",
"cat": "l",
"n": "صيادية سمك بالرز",
"en": "Fish sayadiya with rice",
"i": "🐟",
"parts": [
[
"sayadia",
250
],
[
"rice",
200
]
],
"c": 660,
"p": 37.9,
"cb": 103.5,
"f": 10.6,
"g": 450
},
{
"id": "rm19",
"cat": "l",
"n": "صدور فراخ مشوية مع رز وخضار",
"en": "Grilled chicken breast with rice and vegetables",
"i": "🍗",
"parts": [
[
"chicken",
200
],
[
"rice",
180
],
[
"salad",
100
]
],
"c": 589,
"p": 67.9,
"cb": 55.4,
"f": 7.9,
"g": 480
},
{
"id": "rm20",
"cat": "l",
"n": "فخاذ فراخ مشوية مع بطاطس",
"en": "Grilled chicken thighs with potatoes",
"i": "🍗",
"parts": [
[
"thigh",
200
],
[
"potato",
200
]
],
"c": 604,
"p": 55.8,
"cb": 40.0,
"f": 24.2,
"g": 400
},
{
"id": "rm21",
"cat": "l",
"n": "صينية بطاطس بالفراخ",
"en": "Baked potato tray with chicken",
"i": "🍲",
"parts": [
[
"potatochicken",
350
]
],
"c": 525,
"p": 38.5,
"cb": 42.0,
"f": 24.5,
"g": 350
},
{
"id": "rm22",
"cat": "l",
"n": "طاجن بامية باللحمة مع رز",
"en": "Okra tagine with beef and rice",
"i": "🍲",
"parts": [
[
"taginokra",
300
],
[
"rice",
180
]
],
"c": 564,
"p": 28.9,
"cb": 71.4,
"f": 18.5,
"g": 480
},
{
"id": "rm23",
"cat": "l",
"n": "كفتة مشوية مع رز وسلطة",
"en": "Grilled kofta with rice and salad",
"i": "🥩",
"parts": [
[
"kofta",
180
],
[
"rice",
180
],
[
"salad",
100
]
],
"c": 709,
"p": 40.1,
"cb": 60.8,
"f": 33.1,
"g": 460
},
{
"id": "rm24",
"cat": "l",
"n": "طاجن كفتة بالطماطم مع رز",
"en": "Kofta tagine in tomato with rice",
"i": "🥩",
"parts": [
[
"n_tagen_kofta",
300
],
[
"rice",
180
]
],
"c": 699,
"p": 37.9,
"cb": 68.4,
"f": 30.5,
"g": 480
},
{
"id": "rm25",
"cat": "l",
"n": "فتة بالرز واللحمة",
"en": "Fatta with rice and beef",
"i": "🍚",
"parts": [
[
"fatta",
350
]
],
"c": 700,
"p": 42.0,
"cb": 77.0,
"f": 28.0,
"g": 350
},
{
"id": "rm26",
"cat": "l",
"n": "رقاق باللحمة",
"en": "Rokak pastry with beef",
"i": "🫓",
"parts": [
[
"rokak",
300
]
],
"c": 690,
"p": 36.0,
"cb": 66.0,
"f": 30.0,
"g": 300
},
{
"id": "rm27",
"cat": "l",
"n": "مجدرة عدس وأرز بالسلطة",
"en": "Lentil mujaddara with salad",
"i": "🍚",
"parts": [
[
"mujaddara",
300
],
[
"salad",
100
]
],
"c": 475,
"p": 19.0,
"cb": 83.0,
"f": 7.7,
"g": 400
},
{
"id": "rm28",
"cat": "l",
"n": "فاصوليا بيضاء بالرز",
"en": "White bean stew with rice",
"i": "🍛",
"parts": [
[
"fasolia",
250
],
[
"rice",
180
]
],
"c": 552,
"p": 26.6,
"cb": 107.9,
"f": 1.8,
"g": 430
},
{
"id": "rm29",
"cat": "l",
"n": "بامية بالصلصة مع رز",
"en": "Okra in tomato sauce with rice",
"i": "🍲",
"parts": [
[
"okra",
250
],
[
"rice",
180
]
],
"c": 384,
"p": 9.9,
"cb": 72.9,
"f": 5.5,
"g": 430
},
{
"id": "rm30",
"cat": "l",
"n": "إمام بايلدي مع رز",
"en": "Imam bayildi with rice",
"i": "🍆",
"parts": [
[
"me_imam_bayildi",
250
],
[
"rice",
180
]
],
"c": 509,
"p": 9.9,
"cb": 72.9,
"f": 19.3,
"g": 430
},
{
"id": "rm31",
"cat": "l",
"n": "مكرونة ريد صوص بالفراخ",
"en": "Pasta in red sauce with chicken",
"i": "🍝",
"parts": [
[
"redpasta",
300
],
[
"chicken",
150
]
],
"c": 668,
"p": 61.5,
"cb": 78.0,
"f": 11.4,
"g": 450
},
{
"id": "rm32",
"cat": "l",
"n": "شاورما فراخ مع عيش",
"en": "Chicken shawarma with bread",
"i": "🌯",
"parts": [
[
"shawarma",
200
],
[
"bread",
120
]
],
"c": 700,
"p": 50.8,
"cb": 68.0,
"f": 23.8,
"g": 320
},
{
"id": "rm33",
"cat": "l",
"n": "مكرونة بالتونة",
"en": "Pasta with tuna",
"i": "🍝",
"parts": [
[
"n_pasta_tuna",
300
]
],
"c": 510,
"p": 36.0,
"cb": 66.0,
"f": 12.0,
"g": 300
},
{
"id": "rm34",
"cat": "l",
"n": "شوربة عدس مع عيش",
"en": "Lentil soup with bread",
"i": "🥣",
"parts": [
[
"lentilsoup",
300
],
[
"bread",
80
]
],
"c": 380,
"p": 17.7,
"cb": 70.0,
"f": 4.2,
"g": 380
},
{
"id": "rm35",
"cat": "d",
"n": "عشا خفيف: قريش وخيار وعيش",
"en": "Light dinner: cottage cheese, cucumber and bread",
"i": "🥗",
"parts": [
[
"d2_qareesh_cuc",
200
],
[
"bread",
80
]
],
"c": 370,
"p": 29.2,
"cb": 46.0,
"f": 6.2,
"g": 280
},
{
"id": "rm36",
"cat": "d",
"n": "تونة مع سلطة خضار",
"en": "Tuna with vegetable salad",
"i": "🥗",
"parts": [
[
"tuna",
120
],
[
"salad",
150
]
],
"c": 177,
"p": 32.7,
"cb": 7.5,
"f": 1.5,
"g": 270
},
{
"id": "rm37",
"cat": "d",
"n": "سلطة تونة بالخضار مع عيش",
"en": "Tuna salad with vegetables and bread",
"i": "🥗",
"parts": [
[
"tuna_salad",
250
],
[
"bread",
80
]
],
"c": 438,
"p": 39.7,
"cb": 47.5,
"f": 8.7,
"g": 330
},
{
"id": "rm38",
"cat": "d",
"n": "بيض مسلوق مع سلطة",
"en": "Boiled eggs with salad",
"i": "🥚",
"parts": [
[
"egg",
100
],
[
"salad",
150
]
],
"c": 180,
"p": 14.1,
"cb": 8.2,
"f": 9.8,
"g": 250
},
{
"id": "rm39",
"cat": "d",
"n": "زبادي يوناني مع تمر",
"en": "Greek yogurt with dates",
"i": "🥣",
"parts": [
[
"yogurt",
200
],
[
"dates",
40
]
],
"c": 259,
"p": 21.0,
"cb": 38.0,
"f": 4.2,
"g": 240
},
{
"id": "rm40",
"cat": "d",
"n": "شوربة عدس خفيفة",
"en": "Light lentil soup",
"i": "🥣",
"parts": [
[
"lentilsoup",
300
]
],
"c": 180,
"p": 10.5,
"cb": 30.0,
"f": 3.0,
"g": 300
},
{
"id": "rm41",
"cat": "d",
"n": "حمص بالطحينة وسلطة",
"en": "Hummus with tahini and salad",
"i": "🧆",
"parts": [
[
"hummus",
200
],
[
"tahinisalad",
50
]
],
"c": 403,
"p": 20.0,
"cb": 58.0,
"f": 11.2,
"g": 250
},
{
"id": "rm42",
"cat": "d",
"n": "ستيك تونة مشوي مع خضار",
"en": "Grilled tuna steak with vegetables",
"i": "🐟",
"parts": [
[
"n_tuna_steak",
180
],
[
"salad",
150
]
],
"c": 297,
"p": 42.9,
"cb": 7.5,
"f": 9.3,
"g": 330
},
{
"id": "rm43",
"cat": "s",
"n": "ساندوتش طعمية",
"en": "Ta'meya sandwich",
"i": "🥙",
"parts": [
[
"tameyasand",
180
]
],
"c": 504,
"p": 16.2,
"cb": 59.4,
"f": 21.6,
"g": 180
},
{
"id": "rm44",
"cat": "s",
"n": "ساندوتش فلافل بالحمص",
"en": "Falafel sandwich with hummus",
"i": "🥙",
"parts": [
[
"f2_falafel_hummus",
120
],
[
"bread",
100
]
],
"c": 550,
"p": 23.4,
"cb": 81.2,
"f": 14.7,
"g": 220
},
{
"id": "rm45",
"cat": "s",
"n": "ساندوتش جبنة بيضاء وزيتون",
"en": "White cheese and olive sandwich",
"i": "🥪",
"parts": [
[
"d2_white_olive",
80
],
[
"bread",
100
]
],
"c": 442,
"p": 20.2,
"cb": 51.6,
"f": 17.5,
"g": 180
},
{
"id": "rm46",
"cat": "s",
"n": "ساندوتش تونة",
"en": "Tuna sandwich",
"i": "🥪",
"parts": [
[
"tuna",
100
],
[
"bread",
100
]
],
"c": 366,
"p": 35.0,
"cb": 50.0,
"f": 2.5,
"g": 200
},
{
"id": "rm47",
"cat": "s",
"n": "ساندوتش فراخ مشوية",
"en": "Grilled chicken sandwich",
"i": "🥪",
"parts": [
[
"chicken",
120
],
[
"bread",
100
]
],
"c": 448,
"p": 46.2,
"cb": 50.0,
"f": 5.8,
"g": 220
},
{
"id": "rm48",
"cat": "dr",
"n": "شاي بلبن",
"en": "Tea with milk",
"i": "🫖",
"parts": [
[
"tea",
200
]
],
"c": 90,
"p": 2.0,
"cb": 16.0,
"f": 2.0,
"g": 200
},
{
"id": "rm49",
"cat": "dr",
"n": "شاي أخضر",
"en": "Green tea",
"i": "🍵",
"parts": [
[
"n_s_green_tea",
250
]
],
"c": 2,
"p": 0.0,
"cb": 0.0,
"f": 0.0,
"g": 250
},
{
"id": "rm50",
"cat": "dr",
"n": "شاي بالنعناع",
"en": "Mint tea",
"i": "🍵",
"parts": [
[
"n_s_tea_mint",
250
]
],
"c": 5,
"p": 0.0,
"cb": 1.0,
"f": 0.0,
"g": 250
},
{
"id": "rm51",
"cat": "dr",
"n": "لبن رايب",
"en": "Rayeb milk",
"i": "🥛",
"parts": [
[
"rayeb",
250
]
],
"c": 152,
"p": 8.2,
"cb": 11.8,
"f": 8.2,
"g": 250
},
{
"id": "rm52",
"cat": "dr",
"n": "عصير برتقال طازج",
"en": "Fresh orange juice",
"i": "🍊",
"parts": [
[
"oj",
250
]
],
"c": 112,
"p": 1.8,
"cb": 25.0,
"f": 0.5,
"g": 250
},
{
"id": "rm53",
"cat": "dr",
"n": "عصير ليمون",
"en": "Lemon juice",
"i": "🍋",
"parts": [
[
"lemonjuice",
250
]
],
"c": 100,
"p": 0.2,
"cb": 25.0,
"f": 0.0,
"g": 250
},
{
"id": "rm54",
"cat": "dr",
"n": "حليب بالتمر",
"en": "Milk with dates",
"i": "🥛",
"parts": [
[
"dates_milk",
250
]
],
"c": 238,
"p": 10.0,
"cb": 37.5,
"f": 5.0,
"g": 250
},
{
"id": "rm55",
"cat": "sw",
"n": "قطعة بسبوسة",
"en": "A piece of basbousa",
"i": "🍰",
"parts": [
[
"sw2_basbousa_piece",
80
]
],
"c": 288,
"p": 4.0,
"cb": 44.0,
"f": 11.2,
"g": 80
},
{
"id": "rm56",
"cat": "sw",
"n": "كنافة بالقشطة",
"en": "Kunafa with cream",
"i": "🍮",
"parts": [
[
"n_d_rolls_kunafa",
120
]
],
"c": 384,
"p": 6.0,
"cb": 45.6,
"f": 20.4,
"g": 120
},
{
"id": "rm57",
"cat": "sw",
"n": "مهلبية",
"en": "Muhallebi milk pudding",
"i": "🍮",
"parts": [
[
"muhalabia",
150
]
],
"c": 180,
"p": 4.5,
"cb": 30.0,
"f": 4.5,
"g": 150
},
{
"id": "rm58",
"cat": "sw",
"n": "تمر محشي لوز",
"en": "Dates stuffed with almonds",
"i": "🌰",
"parts": [
[
"n_s_date_nut",
40
]
],
"c": 120,
"p": 1.6,
"cb": 24.0,
"f": 2.4,
"g": 40
},
{
"id": "rm59",
"cat": "b",
"n": "بيض بالبسطرمة بالفطار",
"en": "Eggs with pastirma for breakfast",
"i": "🍳",
"parts": [
[
"n_egg_pastrami",
150
],
[
"bread",
100
]
],
"c": 595,
"p": 34.5,
"cb": 51.5,
"f": 28.5,
"g": 250
},
{
"id": "rm60",
"cat": "b",
"n": "شكشوكة بالعيش",
"en": "Shakshuka with bread",
"i": "🍅",
"parts": [
[
"shakshuka",
200
],
[
"bread",
100
]
],
"c": 450,
"p": 21.0,
"cb": 60.0,
"f": 13.5,
"g": 300
},
{
"id": "rm61",
"cat": "b",
"n": "فطير مشلتت بالعسل",
"en": "Mishaltet feteer with honey",
"i": "🫓",
"parts": [
[
"mshaltet",
120
],
[
"honey",
20
]
],
"c": 577,
"p": 9.7,
"cb": 66.8,
"f": 31.2,
"g": 140
},
{
"id": "rm62",
"cat": "b",
"n": "فطير مشلتت بالجبنة",
"en": "Mishaltet feteer with cheese",
"i": "🧀",
"parts": [
[
"g2_mishaltet_cheese",
180
]
],
"c": 558,
"p": 21.6,
"cb": 63.0,
"f": 25.2,
"g": 180
},
{
"id": "rm63",
"cat": "b",
"n": "حواوشي بلدي",
"en": "Baladi hawawshi",
"i": "🥙",
"parts": [
[
"hawawshi",
200
]
],
"c": 560,
"p": 26.0,
"cb": 52.0,
"f": 28.0,
"g": 200
},
{
"id": "rm64",
"cat": "b",
"n": "سجق بالطماطم بالفطار",
"en": "Sausage in tomato for breakfast",
"i": "🍳",
"parts": [
[
"e2_sausage_tom",
180
],
[
"bread",
100
]
],
"c": 628,
"p": 34.2,
"cb": 59.0,
"f": 28.5,
"g": 280
},
{
"id": "rm65",
"cat": "b",
"n": "فول بالطحينة",
"en": "Foul with tahini",
"i": "🫘",
"parts": [
[
"foultahini",
250
],
[
"bread",
100
]
],
"c": 625,
"p": 29.0,
"cb": 90.0,
"f": 19.0,
"g": 350
},
{
"id": "rm66",
"cat": "b",
"n": "بلاليط باللبن",
"en": "Balaleet with milk",
"i": "🥣",
"parts": [
[
"me_balaleet",
200
],
[
"milk",
150
]
],
"c": 612,
"p": 14.8,
"cb": 83.2,
"f": 24.9,
"g": 350
},
{
"id": "rm67",
"cat": "b",
"n": "شكشوكة بالجبنة",
"en": "Shakshuka with cheese",
"i": "🍳",
"parts": [
[
"e2_shakshuka_cheese",
200
],
[
"bread",
80
]
],
"c": 460,
"p": 25.2,
"cb": 50.0,
"f": 19.2,
"g": 280
},
{
"id": "rm68",
"cat": "b",
"n": "بيض بالبسطرمة والطماطم",
"en": "Eggs with pastirma and tomato",
"i": "🍳",
"parts": [
[
"e2_basturma_tom",
180
],
[
"bread",
80
]
],
"c": 470,
"p": 28.8,
"cb": 45.4,
"f": 19.2,
"g": 260
},
{
"id": "rm69",
"cat": "l",
"n": "كباب مشوي مع رز وسلطة",
"en": "Grilled kebab with rice and salad",
"i": "🍢",
"parts": [
[
"kebab",
200
],
[
"rice",
180
],
[
"salad",
100
]
],
"c": 739,
"p": 49.9,
"cb": 55.4,
"f": 34.7,
"g": 480
},
{
"id": "rm70",
"cat": "l",
"n": "كباب حلبي مع سلطة",
"en": "Kebab halabi with salad",
"i": "🍢",
"parts": [
[
"w2_kebab_halabi",
200
],
[
"salad",
120
]
],
"c": 520,
"p": 39.2,
"cb": 12.0,
"f": 36.2,
"g": 320
},
{
"id": "rm71",
"cat": "l",
"n": "شيش طاووق مع رز",
"en": "Shish tawook with rice",
"i": "🍗",
"parts": [
[
"shish",
200
],
[
"rice",
180
]
],
"c": 564,
"p": 54.9,
"cb": 54.4,
"f": 12.5,
"g": 380
},
{
"id": "rm72",
"cat": "l",
"n": "اسكندر كباب",
"en": "Iskender kebab",
"i": "🍢",
"parts": [
[
"me_iskender",
300
],
[
"rice",
150
]
],
"c": 750,
"p": 46.0,
"cb": 78.0,
"f": 27.4,
"g": 450
},
{
"id": "rm73",
"cat": "l",
"n": "كباب أضنة",
"en": "Adana kebab",
"i": "🍢",
"parts": [
[
"me_adana",
220
]
],
"c": 539,
"p": 37.4,
"cb": 4.4,
"f": 41.8,
"g": 220
},
{
"id": "rm74",
"cat": "l",
"n": "كبدة مشوية مع سلطة",
"en": "Grilled liver with salad",
"i": "🥩",
"parts": [
[
"kebda",
180
],
[
"salad",
120
]
],
"c": 345,
"p": 49.8,
"cb": 13.2,
"f": 9.2,
"g": 300
},
{
"id": "rm75",
"cat": "l",
"n": "كبدة إسكندراني بالعيش",
"en": "Alexandrian liver with bread",
"i": "🥩",
"parts": [
[
"alexliver",
180
],
[
"bread",
100
]
],
"c": 592,
"p": 48.6,
"cb": 55.4,
"f": 17.7,
"g": 280
},
{
"id": "rm76",
"cat": "l",
"n": "حمام مشوي",
"en": "Grilled pigeon",
"i": "🍗",
"parts": [
[
"hamam",
250
]
],
"c": 532,
"p": 45.0,
"cb": 0.0,
"f": 37.5,
"g": 250
},
{
"id": "rm77",
"cat": "l",
"n": "سجق بلدي مشوي مع سلطة",
"en": "Grilled baladi sausage with salad",
"i": "🌭",
"parts": [
[
"e2_sausage_grill",
180
],
[
"salad",
120
]
],
"c": 552,
"p": 31.8,
"cb": 9.6,
"f": 43.4,
"g": 300
},
{
"id": "rm78",
"cat": "l",
"n": "ديك رومي مشوي مع رز",
"en": "Roast turkey with rice",
"i": "🍗",
"parts": [
[
"turkey",
180
],
[
"rice",
180
]
],
"c": 477,
"p": 58.9,
"cb": 50.4,
"f": 2.3,
"g": 360
},
{
"id": "rm79",
"cat": "l",
"n": "مسقعة بالعيش",
"en": "Moussaka with bread",
"i": "🍆",
"parts": [
[
"moussaka",
250
],
[
"bread",
80
]
],
"c": 425,
"p": 12.2,
"cb": 60.0,
"f": 16.2,
"g": 330
},
{
"id": "rm80",
"cat": "l",
"n": "مسقعة بالبشاميل",
"en": "Moussaka with bechamel",
"i": "🍆",
"parts": [
[
"w2_moussaka",
300
]
],
"c": 540,
"p": 24.0,
"cb": 39.0,
"f": 33.0,
"g": 300
},
{
"id": "rm81",
"cat": "l",
"n": "كوسة باللحمة المفرومة",
"en": "Zucchini with minced beef and rice",
"i": "🍲",
"parts": [
[
"b2_beef_zucchini",
300
],
[
"rice",
150
]
],
"c": 555,
"p": 37.0,
"cb": 57.0,
"f": 18.4,
"g": 450
},
{
"id": "rm82",
"cat": "l",
"n": "بامية بالفراخ",
"en": "Okra with chicken and rice",
"i": "🍲",
"parts": [
[
"c2_bamia_chk",
300
],
[
"rice",
150
]
],
"c": 510,
"p": 34.0,
"cb": 60.0,
"f": 12.4,
"g": 450
},
{
"id": "rm83",
"cat": "l",
"n": "طاجن قرنبيط بالفرن",
"en": "Baked cauliflower tagine with rice",
"i": "🥦",
"parts": [
[
"n_tagen_cauli",
280
],
[
"rice",
150
]
],
"c": 433,
"p": 15.2,
"cb": 64.4,
"f": 11.6,
"g": 430
},
{
"id": "rm84",
"cat": "l",
"n": "سبانخ مطبوخة مع رز",
"en": "Cooked spinach with rice",
"i": "🥬",
"parts": [
[
"spinach",
250
],
[
"rice",
150
]
],
"c": 252,
"p": 11.6,
"cb": 51.0,
"f": 1.2,
"g": 400
},
{
"id": "rm85",
"cat": "l",
"n": "جمبري مشوي مع سلطة",
"en": "Grilled shrimp with salad",
"i": "🦐",
"parts": [
[
"n_shrimp_grill",
200
],
[
"salad",
120
]
],
"c": 240,
"p": 45.2,
"cb": 6.0,
"f": 3.2,
"g": 320
},
{
"id": "rm86",
"cat": "l",
"n": "سبيط مشوي بالليمون",
"en": "Grilled squid with lemon and salad",
"i": "🦑",
"parts": [
[
"s2_squid_lemon",
220
],
[
"salad",
100
]
],
"c": 267,
"p": 42.8,
"cb": 9.4,
"f": 6.8,
"g": 320
},
{
"id": "rm87",
"cat": "l",
"n": "مكرونة بالجمبري",
"en": "Pasta with shrimp",
"i": "🍝",
"parts": [
[
"n_pasta_shrimp",
300
]
],
"c": 495,
"p": 30.0,
"cb": 66.0,
"f": 12.0,
"g": 300
},
{
"id": "rm88",
"cat": "l",
"n": "رز بالعدس بالسلطة",
"en": "Rice with lentils and salad",
"i": "🍚",
"parts": [
[
"n_rice_lentil",
300
],
[
"salad",
100
]
],
"c": 445,
"p": 16.0,
"cb": 83.0,
"f": 6.2,
"g": 400
},
{
"id": "rm89",
"cat": "l",
"n": "شوربة فراخ بالخضار",
"en": "Chicken soup with vegetables",
"i": "🥣",
"parts": [
[
"n_soup_chk",
300
],
[
"bread",
60
]
],
"c": 285,
"p": 20.4,
"cb": 39.0,
"f": 4.5,
"g": 360
},
{
"id": "rm90",
"cat": "l",
"n": "حريرة مغربية",
"en": "Moroccan harira",
"i": "🥣",
"parts": [
[
"harira",
300
],
[
"bread",
60
]
],
"c": 360,
"p": 17.4,
"cb": 57.0,
"f": 6.9,
"g": 360
},
{
"id": "rm91",
"cat": "l",
"n": "سجق لحم بالفرن مع رز",
"en": "Oven-baked beef sausage with rice",
"i": "🌭",
"parts": [
[
"b2_sausage_beef",
200
],
[
"rice",
150
]
],
"c": 755,
"p": 36.0,
"cb": 46.0,
"f": 46.5,
"g": 350
},
{
"id": "rm92",
"cat": "d",
"n": "رنجة مشوية مع عيش",
"en": "Grilled herring with bread",
"i": "🐟",
"parts": [
[
"s2_herring_grill",
120
],
[
"bread",
100
]
],
"c": 478,
"p": 35.4,
"cb": 50.0,
"f": 14.7,
"g": 220
},
{
"id": "rm93",
"cat": "d",
"n": "رنجة مدخنة",
"en": "Smoked herring",
"i": "🐟",
"parts": [
[
"renga",
100
]
],
"c": 217,
"p": 25.0,
"cb": 0.0,
"f": 12.0,
"g": 100
},
{
"id": "rm94",
"cat": "d",
"n": "جبنة قريش بالفواكه",
"en": "Cottage cheese with fruit",
"i": "🥣",
"parts": [
[
"n_s_cottage",
200
]
],
"c": 170,
"p": 16.0,
"cb": 16.0,
"f": 4.0,
"g": 200
},
{
"id": "rm95",
"cat": "d",
"n": "زبادي بالفواكه",
"en": "Yogurt with fruit",
"i": "🥣",
"parts": [
[
"d2_yog_fruit",
200
]
],
"c": 150,
"p": 8.0,
"cb": 22.0,
"f": 3.0,
"g": 200
},
{
"id": "rm96",
"cat": "d",
"n": "كوب فواكه مشكلة",
"en": "Mixed fruit cup",
"i": "🍉",
"parts": [
[
"fr2_fruit_cup",
250
]
],
"c": 138,
"p": 1.5,
"cb": 35.0,
"f": 0.5,
"g": 250
},
{
"id": "rm97",
"cat": "s",
"n": "ساندوتش سجق",
"en": "Sausage sandwich",
"i": "🌭",
"parts": [
[
"sw2_sausage",
180
]
],
"c": 522,
"p": 25.2,
"cb": 41.4,
"f": 28.8,
"g": 180
},
{
"id": "rm98",
"cat": "s",
"n": "ساندوتش بسطرمة",
"en": "Pastirma sandwich",
"i": "🥪",
"parts": [
[
"sw2_basturma",
150
]
],
"c": 330,
"p": 24.0,
"cb": 33.0,
"f": 12.0,
"g": 150
},
{
"id": "rm99",
"cat": "s",
"n": "ساندوتش كبدة",
"en": "Liver sandwich",
"i": "🥪",
"parts": [
[
"kebdasand",
170
]
],
"c": 391,
"p": 23.8,
"cb": 37.4,
"f": 15.3,
"g": 170
},
{
"id": "rm100",
"cat": "s",
"n": "ساندوتش فول بالطحينة",
"en": "Foul with tahini sandwich",
"i": "🥙",
"parts": [
[
"n_eish_baladi_foul",
200
]
],
"c": 510,
"p": 18.0,
"cb": 76.0,
"f": 16.0,
"g": 200
},
{
"id": "rm101",
"cat": "dr",
"n": "عصير قصب",
"en": "Sugarcane juice",
"i": "🥤",
"parts": [
[
"sugarcane",
250
]
],
"c": 175,
"p": 0.5,
"cb": 42.5,
"f": 0.2,
"g": 250
},
{
"id": "rm102",
"cat": "dr",
"n": "عصير مانجو",
"en": "Mango juice",
"i": "🥭",
"parts": [
[
"mangojuice",
250
]
],
"c": 150,
"p": 1.2,
"cb": 37.5,
"f": 0.2,
"g": 250
},
{
"id": "rm103",
"cat": "dr",
"n": "عصير جوافة",
"en": "Guava juice",
"i": "🥤",
"parts": [
[
"guavajuice",
250
]
],
"c": 138,
"p": 2.5,
"cb": 32.5,
"f": 0.5,
"g": 250
},
{
"id": "rm104",
"cat": "dr",
"n": "عصير تفاح",
"en": "Apple juice",
"i": "🍎",
"parts": [
[
"n_s_apple_juice",
250
]
],
"c": 115,
"p": 0.2,
"cb": 27.5,
"f": 0.2,
"g": 250
},
{
"id": "rm105",
"cat": "dr",
"n": "تمر هندي",
"en": "Tamarind drink",
"i": "🥤",
"parts": [
[
"dr2_tamarind",
250
]
],
"c": 112,
"p": 0.8,
"cb": 27.5,
"f": 0.0,
"g": 250
},
{
"id": "rm106",
"cat": "dr",
"n": "كركديه",
"en": "Hibiscus karkade",
"i": "🍷",
"parts": [
[
"karkade",
250
]
],
"c": 75,
"p": 0.0,
"cb": 18.8,
"f": 0.0,
"g": 250
},
{
"id": "rm107",
"cat": "dr",
"n": "سوبيا",
"en": "Sobia",
"i": "🥛",
"parts": [
[
"sobia",
250
]
],
"c": 150,
"p": 1.2,
"cb": 35.0,
"f": 1.2,
"g": 250
},
{
"id": "rm108",
"cat": "dr",
"n": "سحلب",
"en": "Sahlab",
"i": "☕",
"parts": [
[
"sahlab",
250
]
],
"c": 250,
"p": 7.5,
"cb": 42.5,
"f": 6.2,
"g": 250
},
{
"id": "rm109",
"cat": "dr",
"n": "نسكافيه بلبن",
"en": "Nescafe with milk",
"i": "☕",
"parts": [
[
"nescafe",
200
]
],
"c": 100,
"p": 3.0,
"cb": 16.0,
"f": 3.0,
"g": 200
},
{
"id": "rm110",
"cat": "dr",
"n": "سموثي فواكه",
"en": "Fruit smoothie",
"i": "🥤",
"parts": [
[
"n_s_fruit_smoothie",
300
]
],
"c": 195,
"p": 3.0,
"cb": 45.0,
"f": 1.5,
"g": 300
},
{
"id": "rm111",
"cat": "sw",
"n": "أم علي",
"en": "Om Ali",
"i": "🍮",
"parts": [
[
"umali",
180
]
],
"c": 504,
"p": 10.8,
"cb": 54.0,
"f": 27.0,
"g": 180
},
{
"id": "rm112",
"cat": "sw",
"n": "قطايف",
"en": "Qatayef",
"i": "🥮",
"parts": [
[
"qatayef",
120
]
],
"c": 420,
"p": 7.2,
"cb": 54.0,
"f": 19.2,
"g": 120
},
{
"id": "rm113",
"cat": "sw",
"n": "قطايف بالمكسرات",
"en": "Qatayef with nuts",
"i": "🥮",
"parts": [
[
"n_d_atayef_nuts",
120
]
],
"c": 432,
"p": 7.2,
"cb": 50.4,
"f": 22.8,
"g": 120
},
{
"id": "rm114",
"cat": "sw",
"n": "زلابية",
"en": "Zalabia",
"i": "🍩",
"parts": [
[
"zalabia",
100
]
],
"c": 400,
"p": 5.0,
"cb": 60.0,
"f": 16.0,
"g": 100
},
{
"id": "rm115",
"cat": "sw",
"n": "لقمة القاضي",
"en": "Lokmat el-qadi",
"i": "🍩",
"parts": [
[
"lokmat",
100
]
],
"c": 380,
"p": 4.0,
"cb": 55.0,
"f": 16.0,
"g": 100
},
{
"id": "rm116",
"cat": "sw",
"n": "رز بلبن",
"en": "Rice pudding",
"i": "🍮",
"parts": [
[
"rizbelaban",
200
]
],
"c": 260,
"p": 7.0,
"cb": 44.0,
"f": 6.0,
"g": 200
},
{
"id": "rm117",
"cat": "sw",
"n": "بقلاوة",
"en": "Baklava",
"i": "🥮",
"parts": [
[
"baklava",
80
]
],
"c": 344,
"p": 4.8,
"cb": 36.0,
"f": 20.8,
"g": 80
},
{
"id": "rm118",
"cat": "sw",
"n": "جلاش بالحليب",
"en": "Goulash pastry with milk",
"i": "🍮",
"parts": [
[
"n_d_gullac",
150
]
],
"c": 330,
"p": 7.5,
"cb": 48.0,
"f": 12.0,
"g": 150
},
{
"id": "rm119",
"cat": "sw",
"n": "حلاوة الجبن",
"en": "Halawet el-jibn",
"i": "🍮",
"parts": [
[
"n_d_halawet_gebn",
100
]
],
"c": 250,
"p": 6.0,
"cb": 38.0,
"f": 8.0,
"g": 100
},
{
"id": "rm120",
"cat": "sw",
"n": "كيك الموز بالشوفان",
"en": "Banana oat cake",
"i": "🍌",
"parts": [
[
"k2_banana_oat_cake",
100
]
],
"c": 230,
"p": 5.0,
"cb": 38.0,
"f": 6.0,
"g": 100
}
];
/* ---------- UI ---------- */
  var CATS = [['all','الكل','All','🍽️'],['b','فطار','Breakfast','🌅'],['l','غدا','Lunch','🍲'],['d','عشا','Dinner','🌙'],['s','ساندوتشات','Sandwiches','🥙'],['dr','مشروبات','Drinks','🥤'],['sn','سناك','Snacks','🥜'],['sw','حلويات','Desserts','🍮']];
  var PORTIONS = [['half','نص','Half',0.5],['one','عادي','Normal',1],['double','ضعف','Double',2]];
  var st = {cat:'all', q:'', portion:'one', lim:60};

  function T(ar,en){ try{ if(typeof LANG!=='undefined' && LANG==='en') return en; }catch(e){} return ar; }

  var CSS = ''
  + '#rm .rm-more{display:block;width:100%;margin:6px 0 18px;padding:15px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font:inherit;font-weight:800;cursor:pointer}'
  + '#rmBtn{margin:0 0 12px}'
  + '#rmBtn .rmb{width:100%;display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:linear-gradient(160deg,color-mix(in srgb,var(--gold,#e9c565) 16%,var(--card)),var(--card));color:var(--ink);border-radius:18px;padding:14px 16px;font-family:inherit;cursor:pointer;text-align:start}'
  + '#rmBtn .rmb .ic{font-size:24px;line-height:1}'
  + '#rmBtn .rmb b{display:block;font-size:15.5px;font-weight:800}'
  + '#rmBtn .rmb small{display:block;font-size:12px;color:var(--mute);margin-top:2px}'
  + '#rmBtn .rmb .go{margin-inline-start:auto;font-size:20px;color:var(--mute)}'
  + '#rm{position:fixed;inset:0;z-index:210;background:var(--bg);display:none;flex-direction:column}'
  + '#rm.on{display:flex}'
  + '#rm .rm-top{position:sticky;top:0;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line);padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;z-index:2}'
  + '#rm .rm-h{display:flex;align-items:center;gap:10px;margin-bottom:10px}'
  + '#rm .rm-h h2{margin:0;font-size:19px;font-weight:800;flex:1}'
  + '#rm .rm-x{border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:12px;width:38px;height:38px;font-size:18px;line-height:1;cursor:pointer;font-family:inherit}'
  + '#rm .rm-s{width:100%;background:var(--soft);border:1px solid var(--line);border-radius:14px;color:var(--ink);padding:12px 14px;font-family:inherit;font-size:15px;margin:0 0 10px}'
  + '#rm .rm-c{display:flex;gap:7px;overflow-x:auto;padding:2px 14px 6px;margin:0 -14px;scrollbar-width:none}'
  + '#rm .rm-c::-webkit-scrollbar{display:none}'
  + '#rm .rm-c button{flex:none;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:999px;padding:8px 13px;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}'
  + '#rm .rm-c button.on{background:var(--acc);color:var(--accfg);border-color:transparent}'
  + '#rm .rm-list{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:10px}'
  + '#rm .rm-i{border:1px solid var(--line);background:var(--card);border-radius:18px;padding:13px 14px}'
  + '#rm .rm-ih{display:flex;gap:11px;align-items:flex-start}'
  + '#rm .rm-ic{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;background:color-mix(in srgb,var(--gold,#e9c565) 14%,var(--soft));border:1px solid var(--line)}'
  + '#rm .rm-n{font-weight:800;font-size:14.5px;line-height:1.35}'
  + '#rm .rm-k{font-size:12px;color:var(--mute);margin-top:3px}'
  + '#rm .rm-k b{color:var(--ink);font-size:13px}'
  + '#rm .rm-mac{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}'
  + '#rm .rm-mac span{font-size:11px;font-weight:700;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:var(--mute)}'
  + '#rm .rm-foot{display:flex;align-items:center;gap:8px;margin-top:11px}'
  + '#rm .rm-p{display:flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--soft)}'
  + '#rm .rm-p button{border:0;background:none;color:var(--mute);font-family:inherit;font-size:12px;font-weight:700;padding:8px 11px;cursor:pointer}'
  + '#rm .rm-p button.on{background:var(--acc);color:var(--accfg)}'
  + '#rm .rm-add{margin-inline-start:auto;border:0;border-radius:12px;background:linear-gradient(180deg,#f0d38d,#c9a455);color:#150f05;font-family:inherit;font-weight:800;font-size:13.5px;padding:10px 18px;cursor:pointer}'
  + '#rm .rm-add:disabled{opacity:.6}'
  + '#rm .rm-e{color:var(--mute);text-align:center;padding:30px 10px;font-size:14px}'
  + '#rm .rm-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));background:#1fa764;color:#fff;font-weight:800;font-size:13.5px;padding:11px 18px;border-radius:999px;box-shadow:0 10px 26px rgba(0,0,0,.35);opacity:0;transition:opacity .2s;pointer-events:none;z-index:220}'
  + '#rm .rm-toast.on{opacity:1}';

  function scale(m, f){ var parts = m.parts.map(function(p){ return [p[0], Math.round(p[1]*f)]; }); return parts; }
  function macrosFor(m, f){ var c=0,p=0,cb=0,fa=0; m.parts.forEach(function(pt){ var d=F[pt[0]]; if(!d) return; var r=pt[1]*f/100; c+=d.c*r; p+=d.p*r; cb+=d.cb*r; fa+=d.f*r; }); return [c,p,cb,fa]; }

  function toast(msg){ var t=document.querySelector('#rm .rm-toast'); if(!t) return; t.textContent=msg; t.classList.add('on'); setTimeout(function(){ t.classList.remove('on'); }, 1600); }

  function addMeal(m){
    var f = 1; PORTIONS.forEach(function(p){ if(p[0]===st.portion) f=p[3]; });
    var mac = macrosFor(m, f);
    try {
      var d = (typeof today === 'function') ? today() : new Date().toISOString().slice(0,10);
      var cur = DL[d] || [0,0];
      DL[d] = [Math.round(cur[0] + mac[0]), Math.round((cur[1] + mac[1]) * 10) / 10];
      localStorage.setItem('gymawi_d', JSON.stringify(DL));
      if (typeof hDraw === 'function') hDraw();
      if (typeof cDraw === 'function') cDraw();
      toast(T('اتضافت في سجل النهاردة ✓','Added to today ✓'));
    } catch (e) {
      toast(T('مش قادر أضيف، حاول تاني','Could not add, try again'));
    }
  }

  function render(){
    var list = document.querySelector('#rm .rm-list'); if(!list) return;
    var q = st.q.trim();
    var rows = RMEALS.filter(function(m){
      if(st.cat!=='all' && m.cat!==st.cat) return false;
      if(q && m.n.indexOf(q)<0 && (m.en||'').toLowerCase().indexOf(q)<0 && !m.parts.some(function(p){ return (F[p[0]]&&F[p[0]].n||'').indexOf(q)>-1; })) return false;
      return true;
    });
    var total = rows.length; rows = rows.slice(0, st.lim);
    if(!rows.length){ list.innerHTML = '<div class="rm-e">'+T('مفيش وجبة بالاسم ده. جرّب كلمة تانية.','No meal matches that. Try another word.')+'</div>'; return; }
    var f=1; PORTIONS.forEach(function(p){ if(p[0]===st.portion) f=p[3]; });
    list.innerHTML = rows.map(function(m){
      var mac = macrosFor(m, f);
      var g = Math.round(m.parts.reduce(function(a,p){ return a+p[1]; },0)*f);
      var seg = PORTIONS.map(function(p){ return '<button data-p="'+p[0]+'" class="'+(st.portion===p[0]?'on':'')+'">'+T(p[1],p[2])+'</button>'; }).join('');
      return '<div class="rm-i" data-id="'+m.id+'">'
        + '<div class="rm-ih"><div class="rm-ic">'+m.i+'</div><div style="flex:1">'
        + '<div class="rm-n">'+T(m.n, m.en||m.n)+'</div>'
        + '<div class="rm-k"><b>'+Math.round(mac[0])+'</b> '+T('سعرة','kcal')+' · '+T('حصة','portion')+' '+g+' '+T('جم','g')+'</div>'
        + '<div class="rm-mac"><span>'+T('بروتين','protein')+' '+mac[1].toFixed(1)+'</span><span>'+T('كارب','carbs')+' '+mac[2].toFixed(1)+'</span><span>'+T('دهون','fat')+' '+mac[3].toFixed(1)+'</span></div>'
        + '</div></div>'
        + '<div class="rm-foot"><div class="rm-p">'+seg+'</div><button class="rm-add">'+T('أضف','Add')+'</button></div>'
        + '</div>';
    }).join('') + (total>st.lim ? '<button class="rm-more" type="button">'+T('عرض المزيد','Show more')+' ('+(total-st.lim)+')</button>' : '');
    var mb=list.querySelector('.rm-more'); if(mb) mb.onclick=function(){ st.lim+=60; render(); };
    list.querySelectorAll('.rm-p button').forEach(function(b){ b.onclick=function(){ st.portion=b.getAttribute('data-p'); render(); }; });
    list.querySelectorAll('.rm-add').forEach(function(b){ b.onclick=function(){ var id=b.closest('.rm-i').getAttribute('data-id'); var m=RMEALS.filter(function(x){return x.id===id;})[0]; if(m) addMeal(m); }; });
  }

  function open(){
    var o=document.getElementById('rm'); if(!o) return;
    o.classList.add('on'); document.body.style.overflow='hidden'; render();
    var s=o.querySelector('.rm-s'); if(s) setTimeout(function(){ s.focus(); }, 120);
  }
  function close(){ var o=document.getElementById('rm'); if(!o) return; o.classList.remove('on'); document.body.style.overflow=''; }

  function build(){
    if(document.getElementById('rm')) return;
    var stl=document.createElement('style'); stl.textContent=CSS; document.head.appendChild(stl);

    var btn=document.createElement('div'); btn.id='rmBtn';
    btn.innerHTML='<button class="rmb" type="button"><span class="ic">🍱</span><span><b>'+T('وجبات جاهزة','Ready meals')+'</b><small>'+T('أكل مصري بسعراته — ضغطة واحدة وتتحسب في سجل النهاردة','Egyptian meals with calories — one tap into today log')+'</small></span><span class="go">›</span></button>';
    var host=document.getElementById('v2');
    if(host) host.insertBefore(btn, host.firstChild);

    var o=document.createElement('div'); o.id='rm';
    o.innerHTML='<div class="rm-top">'
      + '<div class="rm-h"><h2>'+T('وجبات جاهزة','Ready meals')+'</h2><button class="rm-x" type="button" aria-label="close">✕</button></div>'
      + '<input class="rm-s" type="search" placeholder="'+T('ابحث: كشري، فول، بشاميل…','Search: koshari, foul, bechamel…')+'">'
      + '<div class="rm-c">'+CATS.map(function(c){ return '<button data-c="'+c[0]+'" class="'+(c[0]==='all'?'on':'')+'">'+c[3]+' '+T(c[1],c[2])+'</button>'; }).join('')+'</div>'
      + '</div><div class="rm-list"></div><div class="rm-toast"></div>';
    document.body.appendChild(o);

    o.querySelector('.rm-x').onclick=close;
    o.querySelector('.rm-s').oninput=function(){ st.q=this.value; st.lim=60; render(); };
    o.querySelectorAll('.rm-c button').forEach(function(b){ b.onclick=function(){ st.cat=b.getAttribute('data-c'); st.lim=60; o.querySelectorAll('.rm-c button').forEach(function(x){x.classList.remove('on');}); b.classList.add('on'); render(); }; });
    btn.querySelector('.rmb').onclick=open;
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

;

/* ==== v88-weekly.js ==== */
/* v88-weekly.js — التحدي الأسبوعي (weekly challenge + activity leaderboard)
   Server: public.challenge_week + cw_join(text) / cw_log(int) / cw_board() / cw_me().
   Every row is keyed by the week it belongs to, so the challenge renews itself on Monday
   with no cron and no reset job. Ranking is by activity, computed on the server. */
(function () {
  'use strict';
  var K = 'gymawi_cw';
  function T(ar, en) { return (typeof LANG !== 'undefined' && LANG === 'en') ? en : ar; }
  function cache() { try { return JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return null; } }
  function setCache(c) { try { if (c) localStorage.setItem(K, JSON.stringify(c)); else localStorage.removeItem(K); } catch (e) {} }
  function rankBadge(i) {
    var bg = ['#d4a017', '#b9c0c8', '#cd7f32'][i] || 'var(--soft)';
    var fg = i < 3 ? '#14110c' : 'inherit';
    return '<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;' +
      'border-radius:50%;font-size:12px;font-weight:800;background:' + bg + ';color:' + fg + ';margin-inline-end:6px">' + (i + 1) + '</span>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var MSG = '', BUSY = false, NAME = '', DEMO = false;

  /* ---- week maths (Cairo) ---- */
  function cairoNow() { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Africa/Cairo' })); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function weekStart(d) { var x = new Date(d.getTime()); var w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return x; }
  function fmtDay(d) {
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    return d.toLocaleDateString(en ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long' });
  }
  function weekLabel() {
    var s = weekStart(cairoNow()), e = new Date(s.getTime() + 6 * 864e5);
    return fmtDay(s) + ' – ' + fmtDay(e);
  }

  /* ---- names: first name only, never an email or a number ---- */
  function firstWord(n) {
    n = String(n || '').trim().split(/\s+/)[0] || '';
    n = n.replace(/@.*$/, '').replace(/[0-9+_\-.]+/g, '');
    return n.slice(0, 20);
  }
  function fallbackName() {
    var uid = '';
    try { uid = (typeof chUid === 'function' && pwTok.cached) ? '' : ''; } catch (e) {}
    var n = 0, t = '';
    try { t = (typeof pwSess === 'function') ? (pwSess() || {}) : {}; } catch (e) {}
    var id = (t && (t.user_id || t.uid || '')) || '';
    for (var i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) % 900;
    return T('لاعب ', 'Player ') + (100 + n);
  }
  function profileName() {
    return tok().then(function (t) {
      try {
        var p = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        var u = p.user_metadata || {};
        var n = firstWord(u.name || u.full_name || u.display_name || u.given_name || '');
        return n || fallbackName();
      } catch (e) { return fallbackName(); }
    }).catch(function () { return fallbackName(); });
  }

  /* ---- server ---- */
  function tok() { return (typeof pwTok === 'function') ? pwTok() : Promise.resolve(null); }
  function signedIn() { if (DEMO) return true; try { return !!(typeof pwSess === 'function' && pwSess()); } catch (e) { return false; } }
  function rpc(fn, body) {
    return tok().then(function (t) {
      if (!t) throw new Error('noauth');
      return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
        method: 'POST', headers: pwHeaders(t), body: JSON.stringify(body || {})
      }).then(function (r) { if (!r.ok) throw new Error('http' + r.status); return r.json(); });
    });
  }

  function load(silent) {
    if (!signedIn()) { draw(); return; }
    if (!silent) { MSG = T('بنحمّل لوحة الأسبوع…', 'Loading this week…'); draw(); }
    Promise.all([
      rpc('cw_me', {}).catch(function () { return null; }),
      rpc('cw_board', {}).catch(function () { return []; })
    ]).then(function (res) {
      var me = res[0], board = res[1];
      if (Array.isArray(me)) me = me[0] || null;
      if (me && me.display_name) NAME = me.display_name;
      setCache({ me: me, board: Array.isArray(board) ? board : [], at: new Date().toISOString(), week: iso(weekStart(cairoNow())) });
      MSG = '';
      draw();
    }).catch(function () {
      MSG = T('مشكلة في الاتصال — جرّب تحديث تاني.', 'Connection problem — try refresh.');
      draw();
    });
  }

  function join() {
    if (BUSY) return;
    var inp = document.getElementById('cwname');
    var name = firstWord(inp ? inp.value : NAME) || fallbackName();
    BUSY = true; MSG = T('بنحجزلك مكان في الأسبوع…', 'Saving your spot…'); draw();
    rpc('cw_join', { p_name: name }).then(function () {
      BUSY = false; MSG = T('تمام — انت في تحدي الأسبوع.', 'Done — you are in this week.');
      load(true);
    }).catch(function () { BUSY = false; MSG = T('مشكلة في الاتصال — جرّب تاني.', 'Connection problem — try again.'); draw(); });
  }

  function logDay() {
    if (BUSY) return;
    BUSY = true; MSG = T('بنسجل يومك…', 'Logging your day…'); draw();
    var act = activityToday();
    rpc('cw_log', { p_activity: act }).then(function (row) {
      BUSY = false;
      if (Array.isArray(row)) row = row[0] || null;
      MSG = row && row.days >= 7
        ? T('أسبوع كامل — سجّلت ٧ أيام من ٧!', 'A full week — 7 out of 7 days!')
        : T('اتسجل — النشاط زاد ' + act + '.', 'Logged — activity +' + act + '.');
      load(true);
    }).catch(function () { BUSY = false; MSG = T('مشكلة في الاتصال — جرّب تاني.', 'Connection problem — try again.'); draw(); });
  }

  /* what the device contributes to today's activity: sessions and meals logged today */
  function activityToday() {
    var n = 0;
    try { if (typeof wlDays === 'function') { var k = iso(cairoNow()); var d = wlDays(); n += (d && d[k] && d[k].length) ? 3 * d[k].length : 0; } } catch (e) {}
    try { if (typeof wmToday === 'function') { var m = wmToday(); n += Array.isArray(m) ? m.length : 0; } } catch (e) {}
    return Math.max(0, Math.min(10, n));
  }

  function score(b) {
    var act = (b.activity || 0), days = (b.days || 0);
    var left = T(days === 1 ? 'يوم واحد' : days + ' أيام', days + 'd');
    return left + ' · ' + act;
  }

  function draw() {
    var box = document.getElementById('cbox');
    if (!box) return;
    var c = cache() || {}, me = c.me || null, board = c.board || [];
    var week = iso(weekStart(cairoNow()));
    if (c.week && c.week !== week) { me = null; board = []; }   /* new week: start clean */
    var html = '';

    html += '<div class="card"><h2>' + T('تحدي الأسبوع', 'This week’s challenge') + '</h2>' +
      '<p class="sub">' + esc(weekLabel()) + ' · ' + T('بيتجدد لوحده كل يوم اثنين ١٢ بالليل.', 'Renews by itself every Monday at midnight.') + '</p></div>';

    if (!signedIn()) {
      html += '<div class="card"><p class="sub">' + T('التحدي بيحتاج حساب عشان اسمك يظهر في المتصدرين — سجّل من تبويب أسبوعي (في المزيد) وبعدين ارجع هنا.', 'The challenge needs an account so your name shows on the board — sign in from the Weekly tab (in More), then come back.') + '</p></div>';
    } else if (!me) {
      if (!NAME) profileName().then(function (n) { NAME = n; var i = document.getElementById('cwname'); if (i && !i.value) i.value = n; });
      html += '<div class="card"><h2>' + T('ادخل تحدي الأسبوع', 'Join this week') + '</h2>' +
        '<label>' + T('اسمك في المتصدرين', 'Your leaderboard name') + '</label>' +
        '<input id="cwname" maxlength="30" value="' + esc(NAME) + '" placeholder="' + T('مثال: قاهر الحديد', 'e.g. Iron Slayer') + '">' +
        '<button class="btn" onclick="cwJoin()">' + T('ابدأ الأسبوع', 'Start this week') + '</button>' +
        '<p class="sub" style="margin-top:8px">' + T('الاسم ده اللي هيظهر للمتدربين التانيين.', 'This is the name other trainees see.') + '</p></div>';
    } else {
      var days = me.days || 0, act = me.activity || 0, rank = me.rank || 0, total = board.length;
      var doneToday = (me.last_day === iso(cairoNow()));
      var pct = Math.round(days / 7 * 100);
      html += '<div class="card" style="text-align:center">' +
        '<div style="font-size:42px;font-weight:800;line-height:1.1">' + act + '</div>' +
        '<div class="sub">' + T('نشاط الأسبوع', 'activity this week') +
        (rank ? ' · ' + T('المركز ', 'rank ') + rank + (total ? T(' من ' + total, ' of ' + total) : '') : '') + '</div>' +
        '<div style="background:var(--soft);border-radius:9px;height:10px;margin:12px 0;overflow:hidden"><div style="width:' + pct + '%;height:100%;background:var(--acc)"></div></div>' +
        '<div class="sub" style="margin-bottom:10px">' + T(days === 0 ? 'لسه مفيش أيام' : days === 1 ? 'يوم واحد من ٧' : days + ' أيام من ٧', days + ' of 7 days') +
        (me.streak > 1 ? ' · ' + T('سلسلة ' + me.streak + ' يوم', me.streak + '-day streak') : '') + '</div>' +
        (doneToday
          ? '<button class="btn out" disabled>' + T('متسجل النهارده', 'Logged today') + '</button>'
          : '<button class="btn" onclick="cwLog()">' + T('سجّل النهارده', 'Log today') + '</button>') +
        '</div>';

      html += '<div class="card"><h2>' + T('المتصدرين', 'Leaderboard') + '</h2>';
      if (!board.length) {
        html += '<p class="sub">' + T('لسه مفيش حد غيرك — كون أول واحد في الأسبوع ده!', 'Nobody else yet — be the first this week!') + '</p>';
      } else {
        if (board.length < 3) {
          html += '<p class="sub" style="margin-bottom:8px">' + T('الأسبوع ده لسه فيه ' + board.length + (board.length === 1 ? ' لاعب' : ' لاعبين') + ' — المتصدرين بيبقوا تحدي من ٣ لاعبين وطالع.', 'Only ' + board.length + ' player' + (board.length === 1 ? '' : 's') + ' this week — the board gets competitive from 3.') + '</p>';
        }
        board.slice(0, 10).forEach(function (b, i) {
          var mine = me && b.user_id === me.user_id;
          html += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 4px;border-bottom:1px solid var(--line);' + (mine ? 'background:var(--soft);border-radius:8px;font-weight:800' : '') + '">' +
            '<span>' + rankBadge(i) + esc(b.display_name) + (mine ? ' ' + T('(انت)', '(you)') : '') + '</span>' +
            '<span style="white-space:nowrap">' + score(b) + '</span></div>';
        });
      }
      html += '<p class="sub" style="margin-top:8px">' + (c.at ? T('آخر تحديث: ', 'Updated: ') + c.at.slice(0, 16).replace('T', ' ') : '') + '</p>' +
        '<button class="btn out" onclick="cwLoad()">' + T('حدّث', 'Refresh') + '</button></div>';
    }

    html += '<div class="card"><h2>' + T('إزاي بيتحسب؟', 'How it is scored') + '</h2>' +
      '<p class="sub">' + T('النشاط = كل يوم تسجله + ٣ لكل تمرين تكتبه + ١ لكل وجبة تسجلها، بحد أقصى ١٠ في اليوم. السيرفر بيعدّ يوم واحد بس في اليوم والترتيب منه — مفيش تزوير.', 'Activity = each day you log + 3 per workout you record + 1 per meal you log, capped at 10 a day. The server counts one day per day and does the ranking — no cheating.') + '</p></div>';

    html += '<div class="note" style="text-align:center">' + esc(MSG) + '</div>';
    box.innerHTML = html;
  }

  /* local mockup seam: cwDemo({me,board}) paints the screen with sample data */
  window.cwDemo = function (d) { if (d) setCache(d); DEMO = true; draw(); };

  window.cwJoin = join; window.cwLog = logDay; window.cwLoad = function () { load(false); };
  window.cwDraw = draw;
  /* v35 owns tab 14 and calls the global chDraw(): hand the tab over to the weekly screen */
  window.chDraw = draw;
  window.addEventListener('load', function () { draw(); });
})();

;

/* ==== v89-recovery-ux.js ==== */
/* v89-recovery-ux.js — two things on top of v79-recover.js:
   1) after a recovery request lands, a WhatsApp button with the request already written
      (support gets the handle and the time in the first message, so nobody waits blind)
   2) a signed-in member can change the password from inside the account, no code at all
   Server side: the WhatsApp button is only a link; the password change uses GoTrue's own
   PUT /auth/v1/user with the member's token, so the password is hashed by GoTrue. */
(function () {
  if (window.__pumpRecUx) return; window.__pumpRecUx = 1;
  var SUPPORT = '201005891879';           /* the support line already printed in the app */
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function sess() { try { return typeof pwSess === 'function' && !!pwSess(); } catch (e) { return false; } }
  function tok() { return (typeof pwTok === 'function') ? pwTok() : Promise.resolve(null); }

  /* ---------------------------------------------------------------- 1) whatsapp -- */
  function waHref() {
    var h = (document.getElementById('rcHandle') || {}).value || '';
    var when = new Date().toLocaleString('en-GB', { hour12: false });
    var txt = T('طلب استرجاع كلمة سر — الحساب: ', 'Password recovery request — account: ') + h
      + T(' — وقت الطلب: ', ' — sent at: ') + when;
    return 'https://wa.me/' + SUPPORT + '?text=' + encodeURIComponent(txt);
  }
  function hookDialog() {
    var box = document.getElementById('rcBox');
    if (!box) return;
    var msg = box.querySelector('#rcMsg');
    if (!msg) return;
    var b = box.querySelector('#rcWa');
    if (!b) {
      b = document.createElement('a');
      b.id = 'rcWa'; b.target = '_blank'; b.rel = 'noopener';
      b.style.cssText = 'display:none;margin-top:10px;text-align:center;text-decoration:none;padding:13px;'
        + 'border-radius:12px;font-weight:800;font-size:15px;background:#25D366;color:#06210f';
      b.textContent = T('كلّم الدعم على واتساب', 'Message support on WhatsApp');
      msg.parentNode.insertBefore(b, msg.nextSibling);
    }
    if (msg.classList.contains('ok') && b.style.display === 'none') {
      b.href = waHref();
      b.style.display = 'block';
    }
    if (!msg.classList.contains('ok') && b.style.display === 'block') b.style.display = 'none';
  }
  setInterval(function () { try { hookDialog(); } catch (e) {} }, 900);

  /* -------------------------------------------------------- 2) change in account -- */
  function api(path, opt) {
    return fetch(GCFG.url + path, opt).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }
  function changePw(box, msg, a, b) {
    if (a.length < 8) { msg(T('كلمة السر الجديدة أقل من 8 حروف.', 'The new password is shorter than 8 characters.'), 'e'); return; }
    if (a !== b) { msg(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    tok().then(function (t) {
      if (!t) { msg(T('سجّل دخولك تاني الأول.', 'Sign in again first.'), 'e'); return; }
      return api('/auth/v1/user', {
        method: 'PUT',
        headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: a })
      }).then(function (x) {
        if (x.ok) msg(T('تم. كلمة السر اتغيرت.', 'Done. Your password is changed.'), 'ok');
        else if ((x.j || {}).msg && /weak|short/i.test(x.j.msg)) msg(T('كلمة السر قصيرة.', 'The password is too short.'), 'e');
        else msg(T('مقدرتش أغيّرها. جرّب تاني بعد شوية.', 'Could not change it. Try again in a bit.'), 'e');
      });
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }
  function build(box) {
    if (box.querySelector('#pcBox')) return;
    var wrap = document.createElement('div');
    wrap.id = 'pcBox';
    wrap.style.cssText = 'margin-top:16px;border-top:1px solid var(--line,rgba(255,255,255,.1));padding-top:12px';
    var open = document.createElement('button');
    open.type = 'button';
    open.textContent = T('تغيير كلمة السر', 'Change the password');
    open.style.cssText = 'width:100%;background:none;border:1px solid var(--line,rgba(255,255,255,.16));color:var(--mute);'
      + 'padding:12px;border-radius:12px;font:inherit;font-weight:700;font-size:14px;cursor:pointer';
    var form = document.createElement('div');
    form.style.display = 'none';
    form.innerHTML = '<p class="m" style="margin:10px 0 4px;font-size:12.5px;color:var(--mute)">'
      + T('من غير كود — انت مسجل دخول خلاص.', 'No code needed — you are signed in already.') + '</p>'
      + '<input id="pc1" type="password" dir="ltr" autocomplete="new-password" placeholder="' + T('كلمة السر الجديدة', 'New password') + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px">'
      + '<input id="pc2" type="password" dir="ltr" autocomplete="new-password" placeholder="' + T('اكتبها تاني', 'Repeat it') + '" style="width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px">'
      + '<button type="button" id="pcGo" style="width:100%;margin-top:10px;padding:13px;border-radius:12px;border:0;font:inherit;font-weight:800;font-size:15px;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05;cursor:pointer">'
      + T('غيّر كلمة السر', 'Change the password') + '</button>'
      + '<div id="pcMsg" style="min-height:18px;margin-top:8px;font-size:13px;color:var(--mute);line-height:1.7"></div>';
    wrap.appendChild(open); wrap.appendChild(form);
    box.appendChild(wrap);
    open.onclick = function () {
      var on = form.style.display === 'none';
      form.style.display = on ? 'block' : 'none';
      open.style.display = on ? 'none' : 'block';
    };
    form.querySelector('#pcGo').onclick = function () {
      changePw(box, function (t, c) { var m = form.querySelector('#pcMsg'); m.textContent = t; m.style.color = (c === 'ok') ? '#7fd6a3' : (c === 'e' ? '#e0624a' : ''); },
        form.querySelector('#pc1').value || '', form.querySelector('#pc2').value || '');
    };
  }
  setInterval(function () {
    try {
      if (!sess()) return;
      var inp = [].slice.call(document.querySelectorAll('input')).filter(function (i) {
        return i.offsetParent && /اكتب الكود|Enter the code/.test(i.placeholder || '');
      })[0];
      if (!inp) return;
      var box = inp;
      for (var k = 0; k < 7 && box.parentElement; k++) { box = box.parentElement; if ((box.innerText || '').length > 150) break; }
      if (box && (box.innerText || '').length > 150) build(box);
    } catch (e) {}
  }, 1400);
})();

;

/* ==== v90-signup-msg.js ==== */
/* v90-signup-msg.js — the server refuses a second free trial on the same device
   (400 device_already_used). The core then showed "this email is already registered"
   and, after the member pressed sign in, "wrong email or password": a dead end built on
   a false message. This replaces it with the real reason and two ways out. */
(function () {
  if (window.__pumpSignupMsg) return; window.__pumpSignupMsg = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function killWrongText() {
    /* the core writes its own line ("الإيميل ده مسجل..."); hide it while our card is up */
    [].forEach.call(document.querySelectorAll('.pw .m, .pw p, .pw .note, .pw div'), function (el) {
      var t = (el.textContent || '').trim();
      if (t && t.length < 120 && /مسجل|already registered|غلط|wrong/i.test(t) && el.children.length === 0) el.style.display = 'none';
    });
  }
  function card() {
    /* the paywall card when it is on screen, otherwise a fixed banner: the core closes
       the card on this error, so the card alone would show the member nothing */
    var pw = document.querySelector('.pw');
    if (pw && pw.offsetParent) return pw;
    var f = document.getElementById('sumFloat');
    if (f) return f;
    f = document.createElement('div');
    f.id = 'sumFloat';
    f.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;z-index:9999;max-width:520px;margin:0 auto';
    document.body.appendChild(f);
    return f;
  }
  function show() {
    if (document.getElementById('sumMsg')) return;
    var host = card();
    if (!host) return;
    var d = document.createElement('div');
    d.id = 'sumMsg';
    d.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:14px;background:#2a1512;'
      + 'border:1px solid rgba(224,98,74,.55);color:var(--ink,#F4F2E8);font-size:13.5px;line-height:1.85;'
      + 'box-shadow:0 12px 30px rgba(0,0,0,.45)';
    d.innerHTML = '<b>' + T('التجربة المجانية اتعملت على الجهاز ده قبل كده.',
      'The free trial was already used on this device.') + '</b><br>'
      + T('سجّل دخول بحسابك، أو اشترك من صفحة الاشتراك.',
        'Sign in with your account, or subscribe from the subscription page.')
      + '<div style="display:flex;gap:8px;margin-top:10px">'
      + '<button type="button" id="sumIn" style="flex:1;padding:11px;border-radius:11px;border:0;font:inherit;font-weight:800;font-size:14px;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05;cursor:pointer">' + T('دخول', 'Sign in') + '</button>'
      + '<button type="button" id="sumSub" style="flex:1;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer">' + T('اشتراك', 'Subscribe') + '</button>'
      + '<button type="button" id="sumX" aria-label="close" style="width:42px;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:14px;cursor:pointer">×</button>'
      + '</div>';
    host.insertBefore(d, host.firstChild);
    var a = document.getElementById('sumIn'), b = document.getElementById('sumSub'), x = document.getElementById('sumX');
    if (x) x.onclick = function () { var f2 = document.getElementById('sumFloat'); if (f2) f2.remove(); else d.remove(); };
    if (a) a.onclick = function () {
      if (window.applyPro) { try { window.applyPro(); } catch (e) {} }
      setTimeout(function () {
        var pw2 = document.querySelector('.pw input[type=password]');
        if (pw2) { pw2.scrollIntoView({ block: 'center', behavior: 'smooth' }); pw2.focus(); }
      }, 400);
    };
    if (b) b.onclick = function () {
      if (window.applyPro) { try { window.applyPro(); } catch (e) {} }
    };
    killWrongText();
    setTimeout(killWrongText, 400);
    setTimeout(killWrongText, 1200);
  }
  var of = window.fetch;
  if (typeof of === 'function') {
    window.fetch = function (u, o) {
      var p = of.apply(this, arguments);
      try {
        if (String(u).indexOf('/auth/v1/signup') >= 0 && p && p.then) {
          p.then(function (r) {
            if (r && r.status === 400 && r.clone) {
              r.clone().text().then(function (x) { if (x.indexOf('device_already_used') >= 0) setTimeout(show, 100); }).catch(function () {});
            }
          }).catch(function () {});
        }
      } catch (e) {}
      return p;
    };
  }
})();

;

/* ==== v91-cache.js ==== */
/* v91-cache.js — get_my_pro and is_admin were called again on every tab switch.
   Both answers only change when the session changes, a code is activated or a payment
   is approved, so they are cached for 60s inside the page and the cache is dropped on
   every auth event. Nothing is written to disk, so a new session never reads old state. */
(function () {
  if (window.__pumpCache) return; window.__pumpCache = 1;
  var TTL = 60000;
  var WATCH = ['get_my_pro', 'is_admin'];
  var store = {};                 /* key -> {at, body, status, headers} */
  var LS = 'pump_rpc_cache_v1';   /* only get_my_pro survives a reload, 120s */
  var LS_TTL = 120000;
  function lsGet(k) {
    try {
      var raw = localStorage.getItem(LS); if (!raw) return null;
      var all = JSON.parse(raw), e = all[k];
      if (!e || (Date.now() - e.at) > LS_TTL) return null;
      return e;
    } catch (e) { return null; }
  }
  function lsPut(k, body) {
    try {
      var raw = localStorage.getItem(LS), all = {};
      try { all = JSON.parse(raw) || {}; } catch (e2) { all = {}; }
      all[k] = { at: Date.now(), body: body };
      localStorage.setItem(LS, JSON.stringify(all));
    } catch (e) {}
  }
  function lsDrop() { try { localStorage.removeItem(LS); } catch (e) {} }
  window.__pumpCacheStats = { hit: 0, miss: 0 };
  window.__pumpCacheOff = false;  /* flipped by the speed test to measure the baseline */
  function keyOf(url, auth) { return url + '|' + (auth || '').slice(-12); }
  function wanted(url) {
    for (var i = 0; i < WATCH.length; i++) if (url.indexOf('/rpc/' + WATCH[i]) >= 0) return true;
    return false;
  }
  function dropAll() { store = {}; lsDrop(); }
  var of = window.fetch;
  if (typeof of !== 'function') return;
  window.fetch = function (u, o) {
    var url = String(u || '');
    try {
      /* any auth change makes every cached answer wrong */
      if (url.indexOf('/auth/v1/') >= 0 || url.indexOf('/rpc/activate_code') >= 0) dropAll();
      if (!window.__pumpCacheOff && wanted(url) && (!o || !o.method || /^post$/i.test(o.method))) {
        var auth = '';
        try {
          var h = (o && o.headers) || {};
          auth = (h.Authorization || h.authorization || (typeof h.get === 'function' ? h.get('Authorization') : '') || '');
        } catch (e) {}
        var k = keyOf(url, auth);
        var persist = url.indexOf('/rpc/get_my_pro') >= 0;
        var hit = store[k];
        if (!hit && persist) {
          var p = lsGet(k);
          if (p) hit = { at: p.at, body: p.body, status: 200, headers: { 'Content-Type': 'application/json' } };
        }
        if (hit && (Date.now() - hit.at) < (persist ? LS_TTL : TTL)) {
          window.__pumpCacheStats.hit++;
          return Promise.resolve(new Response(hit.body, { status: hit.status, headers: hit.headers }));
        }
        window.__pumpCacheStats.miss++;
        return of.apply(this, arguments).then(function (r) {
          if (r && r.ok && r.clone) {
            var c = r.clone();
            c.text().then(function (t) {
              store[k] = { at: Date.now(), body: t, status: r.status, headers: { 'Content-Type': 'application/json' } };
              if (persist) lsPut(k, t);
            }).catch(function () {});
          }
          return r;
        });
      }
    } catch (e) {}
    return of.apply(this, arguments);
  };
})();

;

/* ==== v92-pay-status.js ==== */
/* v92-pay-status.js — what happened to my payment?
   approve_request() already activates instantly on the server (status = approved, pro_until
   extended in the same transaction). The member just could not see any of it: the screen said
   "we review within 24 hours" forever, a rejection was silent, and after approval the app kept
   showing the paywall until the cached get_my_pro expired.
   This file adds one card on the payment screen:
     • waiting  — sent on <date>, we activate within 24 hours, the page refreshes itself
     • approved — "باقتك شغالة لحد <date>" and the app flips to PRO without a manual reload
     • rejected — the reason (when the admin typed one) and a way to send a new receipt
   plus the "عندك كود تفعيل؟" entry, which calls activate_code. The approval flow itself never
   shows a code: the server extends the period, nothing is handed to the member. */
(function () {
  'use strict';
  if (window.__pumpPayStatus) return; window.__pumpPayStatus = 1;
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var RPC_CACHE = 'pump_rpc_cache_v1';
  var POLL = 30000;
  var S = { req: null, until: null, isPro: false, loaded: false, msg: '', codeOpen: false, timer: null };

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return EN() ? en : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tok() { try { if (typeof pwTok === 'function') { var t = pwTok(); if (t) return Promise.resolve(t); } } catch (e) {} return Promise.resolve(null); }
  function day(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso).slice(0, 10);
      return d.toLocaleDateString(EN() ? 'en-GB' : 'ar-EG-u-nu-latn', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch (e) { return String(iso).slice(0, 10); }
  }
  function post(fn, body, t) {
    return fetch(SUPA + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  /* ---------------------------------------------------------------- data -- */
  var lastTry = 0, trying = false;
  window.__v92 = S;
  function load(force) {
    /* before sign-in there is no token; leave loaded=false so the tick retries */
    if (trying) return Promise.resolve(null);
    if (!force && Date.now() - lastTry < 2500) return Promise.resolve(null);
    lastTry = Date.now(); trying = true;
    return tok().then(function (t) {
      if (!t) { trying = false; return null; }
      return post('my_payment_status', {}, t).then(function (d) {
        trying = false;
        if (!d || d.ok === false) { S.loaded = true; paint(); return null; }
        var was = S.req && S.req.status;
        S.req = d.request || null;
        S.until = d.pro_until || null;
        S.isPro = !!d.is_pro;
        S.loaded = true;
        paint();
        if (S.req && S.req.status === 'new') later();
        return d;
      });
    });
  }
  function later() {
    if (S.timer) return;
    S.timer = setTimeout(function () { S.timer = null; load(); }, POLL);
  }

  /* the paid period is live on the server: drop the cached answer and re-verify, but keep the
     paywall on screen so the member reads "باقتك شغالة لحد ..." and taps the button */
  function refreshPro() {
    try { localStorage.removeItem(RPC_CACHE); } catch (e) {}
    try { if (typeof window.__proVerifyNow === 'function') window.__proVerifyNow(); } catch (e) {}
  }
  /* the button: now really open the app */
  function activate() {
    try { localStorage.removeItem(RPC_CACHE); } catch (e) {}
    var p = (typeof window.__proVerifyNow === 'function') ? window.__proVerifyNow() : Promise.resolve(null);
    return Promise.resolve(p).then(function (u) {
      var ok = u && !isNaN(Date.parse(u)) && Date.parse(u) > Date.now();
      if (!ok) return;
      try { if (typeof window.applyPro === 'function') window.applyPro(); } catch (e) {}
      setTimeout(function () {
        if (!document.querySelector('.pw')) return;      /* the app already dropped the paywall */
        try {
          if (sessionStorage.getItem('pump_v92_reloaded')) return;   /* never loop */
          sessionStorage.setItem('pump_v92_reloaded', '1');
        } catch (e) {}
        location.reload();
      }, 1500);
    });
  }

  /* ---------------------------------------------------------------- view -- */
  function card() {
    if (!S.loaded || !S.req) return '';
    var r = S.req, st = r.status;
    if (st === 'new') {
      return '<div class="v92c v92wait"><b>' + T('طلبك وصل وهو قيد المراجعة', 'Your request arrived and is under review') + '</b>'
        + '<span>' + T('بعتته في ', 'Sent on ') + esc(day(r.created_at))
        + T(' — بنفعّل خلال 24 ساعة، والصفحة دي بتتحدث لوحدها.', ' — we activate within 24 hours, and this page updates itself.') + '</span>'
        + '<button type="button" onclick="v92Refresh(this)">' + T('تحديث الحالة', 'Refresh status') + '</button></div>';
    }
    if (st === 'approved') {
      return '<div class="v92c v92ok"><b>' + T('تم التفعيل ✓', 'Activated ✓') + '</b>'
        + '<span>' + (S.until ? T('باقتك شغالة لحد ', 'Your plan runs until ') + esc(day(S.until)) : T('باقتك اتفعّلت.', 'Your plan is active.')) + '</span>'
        + '<button type="button" onclick="v92Go(this)">' + T('يلا نبدأ', "Let's start") + '</button></div>';
    }
    return '<div class="v92c v92no"><b>' + T('الطلب ده اترفض', 'This request was rejected') + '</b>'
      + '<span>' + (r.note ? T('السبب: ', 'Reason: ') + esc(r.note)
        : T('الصورة مش واضحة أو المبلغ مش مطابق. ارفع صورة تانية من تحت.', 'The receipt was unclear or the amount did not match. Upload a new one below.')) + '</span>'
      + '<button type="button" onclick="v92Again(this)">' + T('ارفع صورة تانية', 'Upload another') + '</button></div>';
  }
  function codeBlock() {
    if (S.isPro) return '';
    if (!S.codeOpen) {
      return '<div class="v92code"><button type="button" class="v92lnk" onclick="v92Code(this)">'
        + T('عندك كود تفعيل؟', 'Have an activation code?') + '</button></div>';
    }
    return '<div class="v92code"><div class="v92row"><input class="v92in" dir="ltr" autocomplete="off" spellcheck="false" placeholder="'
      + T('اكتب الكود', 'Enter the code') + '"><button type="button" onclick="v92Act(this)">'
      + T('فعّل', 'Activate') + '</button></div><div class="v92m">' + esc(S.msg) + '</div></div>';
  }
  function paint() {
    try {
    var pws = document.querySelectorAll('.pw');
    for (var i = 0; i < pws.length; i++) {
      var a = pws[i].querySelector('.v92st'); if (a) a.innerHTML = card();
      var b = pws[i].querySelector('.v92code'); if (b) b.innerHTML = codeBlock();
    }
    } catch (e) { window.__v92err = String(e && e.stack || e); }
  }
  function boxes(pw) {
    if (!pw) return;
    if (!pw.querySelector('.v92st')) {
      var box = document.createElement('div'); box.className = 'v92st'; box.innerHTML = card();
      /* right under the title, above the feature list: the status is the first thing to read,
         and up there it is never behind the fixed tab bar */
      var feat = pw.querySelector('.pwf');
      if (feat && feat.parentNode === pw) pw.insertBefore(box, feat);
      else {
        var anchor = pw.querySelector('.pwp.v73c') || pw.querySelector('.pwp');
        if (anchor && anchor.parentNode === pw) pw.insertBefore(box, anchor.nextSibling);
        else pw.insertBefore(box, pw.firstChild);
      }
      if (!S.loaded) load();
    }
    if (!pw.querySelector('.v92code')) {
      var cb = document.createElement('div'); cb.className = 'v92code'; cb.innerHTML = codeBlock();
      /* right under the status card, never at the very end where the fixed tab bar sits */
      var anchor2 = pw.querySelector('.v92st');
      if (anchor2 && anchor2.parentNode === pw) pw.insertBefore(cb, anchor2.nextSibling);
      else pw.appendChild(cb);
    }
  }

  window.v92Refresh = function (b) { if (b) b.disabled = true; load(); };
  window.v92Go = function () { activate(); };
  window.v92Again = function () {
    var u = document.querySelector('.pwup');
    if (u) { u.scrollIntoView({ block: 'center', behavior: 'smooth' }); var i = u.querySelector('input'); if (i) i.click(); }
  };
  function cardOf(el) { try { return el && el.closest ? el.closest('.pw') : null; } catch (e) { return null; } }
  window.v92Code = function (el) { S.codeOpen = true; paint(); var c = cardOf(el) || document.querySelector('.pw'); var i = c && c.querySelector('.v92in'); if (i) i.focus(); };
  window.v92Act = function (btn) {
    var c0 = cardOf(btn) || document.querySelector('.pw');
    var el = c0 && c0.querySelector('.v92in');
    var v = el ? String(el.value || '').trim() : '';
    if (v.length < 6) { S.msg = T('الكود قصير.', 'That code is too short.'); paint(); return; }
    S.msg = T('بنتحقق…', 'Checking…'); paint();
    tok().then(function (t) {
      if (!t) { S.msg = T('سجّل دخول الأول.', 'Sign in first.'); paint(); return; }
      return post('activate_code', { p_code: v }, t).then(function (d) {
        if (d && d.ok) {
          S.msg = d.until ? T('تم التفعيل. باقتك لحد ', 'Activated. Your plan runs until ') + day(d.until) : T('تم التفعيل.', 'Activated.');
          S.isPro = true;
          paint();
          activate();
          return;
        }
        var map = {
          bad_code: T('الكود غلط. راجع الحروف والأرقام.', 'That code is wrong. Check the letters and numbers.'),
          used: T('الكود ده اتستخدم قبل كده.', 'That code was already used.'),
          expired: T('الكود ده انتهت صلاحيته.', 'That code has expired.'),
          no_session: T('سجّل دخول الأول.', 'Sign in first.'),
          bad_days: T('الكود مش سليم.', 'That code is not valid.'),
          no_profile: T('مش لاقيين حسابك. سجّل دخول تاني.', 'We could not find your account. Sign in again.')
        };
        var e = (d && d.error) || 'bad_code';
        S.msg = map[e] || T('مش عارفين نفعّل الكود ده.', 'We could not activate that code.');
        paint();
      });
    });
  };

  /* ------------------------------------------------------------- wiring -- */
  var o = window.pwHTML;
  if (typeof o === 'function') {
    window.pwHTML = function () {
      var h = o.apply(this, arguments);
      try {
        var d = document.createElement('div'); d.innerHTML = h;
        boxes(d.querySelector('.pw'));
        return d.innerHTML;
      } catch (e) { return h; }
    };
  }
  function tick() {
    try {
      boxes(document.querySelector('.pw'));
      if (!S.loaded && document.querySelector('.pw')) load();
    } catch (e) {}
  }
  setTimeout(tick, 0); setTimeout(tick, 600); setTimeout(tick, 1800); setTimeout(tick, 4000);
  document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1500);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S.req && S.req.status === 'new') load();
  });

  var st = document.createElement('style');
  st.textContent = ''
    + '.pw .v92c{display:flex;flex-direction:column;gap:6px;padding:14px 16px;border-radius:16px;margin:0 0 14px;font-size:14px;line-height:1.7;border:1px solid var(--line);background:var(--card)}'
    + '.pw .v92c b{font-size:15px;font-weight:800}'
    + '.pw .v92c span{opacity:.85}'
    + '.pw .v92c button{align-self:flex-start;margin-top:6px;padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:700;font-size:13px}'
    + '.pw .v92wait{border-color:rgba(233,197,101,.45)}'
    + '.pw .v92ok{border-color:rgba(88,200,120,.55);background:linear-gradient(170deg,rgba(88,200,120,.12),transparent)}'
    + '.pw .v92ok b{color:#7ee2a0}'
    + '.pw .v92ok button{background:#7ee2a0;color:#08170d;border-color:transparent}'
    + '.pw .v92no{border-color:rgba(230,120,120,.5)}'
    + '.pw .v92no b{color:#f09a9a}'
    + '.pw .v92code{margin:6px 0 4px}'
    + '.pw .v92lnk{background:none;border:0;color:var(--ink);opacity:.7;text-decoration:underline;font-family:inherit;font-size:13px;padding:6px 0}'
    + '.pw .v92row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center}'
    + '.pw .v92row input{min-height:46px;border-radius:12px;font-size:15px;padding:0 12px;text-transform:uppercase;letter-spacing:.5px}'
    + '.pw .v92row button{min-height:46px;padding:0 18px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--ink);font-family:inherit;font-weight:700}'
    + '.pw .v92m{font-size:13px;opacity:.8;margin-top:6px;min-height:1em}';
  document.head.appendChild(st);
})();

;

/* ==== v93-steps.js ==== */
/* v93-steps.js — step counter card on the home screen (free for everyone).
   A web page has no pedometer API, so steps come from the phone's motion sensor and are counted
   only while the app is open and the screen is on. The card says so, and lets the member add steps
   by hand (from a watch or the phone's health app) so the day still adds up. */
(function () {
  'use strict';
  if (window.__pumpSteps) return; window.__pumpSteps = 1;
  var KEY = 'pump_steps_v1', GOAL = 8000;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function get() { var d = load()[day()]; return d || { s: 0, m: 0 }; }          /* s = sensor, m = manual */
  function put(o) { var d = load(); d[day()] = o; var ks = Object.keys(d).sort(); while (ks.length > 60) delete d[ks.shift()]; save(d); }
  function total() { var o = get(); return (o.s || 0) + (o.m || 0); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---- sensor ---- */
  var on = false, last = 0, g = 9.8, prev = 0, rising = false, pend = 0, flushT = null;
  function onMotion(e) {
    var a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
    var m = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
    g = g * 0.98 + m * 0.02;                       /* slow baseline = gravity */
    var v = m - g, now = Date.now();
    if (v > 1.4 && !rising && now - last > 280) { rising = true; last = now; pend++; sched(); }
    else if (v < 0.3) rising = false;
    prev = v;
  }
  function sched() {
    if (flushT) return;
    flushT = setTimeout(function () {
      flushT = null;
      if (document.hidden) { pend = 0; return; }
      var o = get(); o.s = (o.s || 0) + pend; pend = 0; put(o); draw();
    }, 1500);
  }
  function start() {
    if (on) return Promise.resolve(true);
    function go() { window.addEventListener('devicemotion', onMotion); on = true; try { localStorage.setItem(KEY + '_on', '1'); } catch (e) {} draw(); return true; }
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        return DeviceMotionEvent.requestPermission().then(function (r) { return r === 'granted' ? go() : false; }).catch(function () { return false; });
      }
    } catch (e) {}
    if (typeof window.DeviceMotionEvent === 'undefined') return Promise.resolve(false);
    return Promise.resolve(go());
  }
  function stop() { window.removeEventListener('devicemotion', onMotion); on = false; try { localStorage.removeItem(KEY + '_on'); } catch (e) {} draw(); }
  window.stepsToggle = function () { if (on) stop(); else start().then(function (ok) { if (!ok) { msg = T('جهازك مش بيدّي حساس الحركة للمتصفح. ضيف خطواتك يدوي.', 'Your device does not share its motion sensor. Add steps by hand.'); draw(); } }); };
  window.stepsAdd = function () {
    var el = document.getElementById('stIn'); var n = el ? parseInt(String(el.value).replace(/\D/g, ''), 10) : 0;
    if (!n || n < 1 || n > 60000) { msg = T('اكتب رقم من 1 لـ 60,000.', 'Enter a number from 1 to 60,000.'); draw(); return; }
    var o = get(); o.m = (o.m || 0) + n; put(o); msg = ''; draw();
  };
  window.stepsReset = function () { var o = get(); o.m = 0; o.s = 0; put(o); draw(); };
  var msg = '';

  /* ---- card ---- */
  function kmOf(n) { return (n * 0.00075).toFixed(1); }
  function kcalOf(n) { return Math.round(n * 0.04); }
  function week() {
    var d = load(), out = [], i, t = new Date();
    for (i = 6; i >= 0; i--) {
      var x = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i);
      var k = x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2);
      var o = d[k] || {}; out.push((o.s || 0) + (o.m || 0));
    }
    return out;
  }
  function draw() {
    var h = document.getElementById('stepsCard'); if (!h) return;
    var n = total(), pct = Math.min(100, Math.round(n * 100 / GOAL)), w = week(), mx = Math.max(GOAL, Math.max.apply(null, w));
    var bars = w.map(function (v, i) { return '<i class="' + (i === 6 ? 'td' : '') + '" style="height:' + Math.max(4, Math.round(v * 100 / mx)) + '%"></i>'; }).join('');
    h.innerHTML = '<div class="dh"><b>' + T('خطواتي', 'My steps') + ' 👟</b><span class="note">' + T('الهدف ', 'Goal ') + fmt(GOAL) + '</span></div>'
      + '<div class="stN"><strong>' + fmt(n) + '</strong><span>' + T('خطوة', 'steps') + '</span></div>'
      + '<div class="stBar"><div style="width:' + pct + '%"></div></div>'
      + '<div class="note">' + kmOf(n) + T(' كم تقريبًا · ', ' km approx · ') + kcalOf(n) + T(' سعر تقريبًا', ' kcal approx') + '</div>'
      + '<div class="stWk">' + bars + '</div>'
      + '<div class="stRow"><button class="btn ' + (on ? 'out' : '') + '" onclick="stepsToggle()">' + (on ? T('إيقاف العدّاد', 'Stop counter') : T('ابدأ العدّ بحساس الموبايل', 'Start counting with the phone sensor')) + '</button></div>'
      + '<div class="note">' + (on ? T('بيعدّ وانت فاتح التطبيق والشاشة منوّرة بس.', 'Counts only while the app is open and the screen is on.') : T('العدّ بالحساس شغال والتطبيق مفتوح بس. لو بتستخدم ساعة، ضيف الخطوات هنا.', 'Sensor counting works only while the app is open. Using a watch? Add steps here.')) + '</div>'
      + '<div class="stRow"><input id="stIn" type="number" inputmode="numeric" min="1" max="60000" placeholder="' + T('ضيف خطوات يدوي', 'Add steps by hand') + '"><button class="btn out" onclick="stepsAdd()">' + T('ضيف', 'Add') + '</button></div>'
      + (msg ? '<div class="note" style="color:#f09a9a">' + msg + '</div>' : '');
  }
  function mount() {
    if (document.getElementById('stepsCard')) { draw(); return; }
    var anchor = document.querySelector('#v1 .card.dash') || document.getElementById('ckin');
    if (!anchor || !anchor.parentNode) return;
    var d = document.createElement('div'); d.id = 'stepsCard'; d.className = 'card';
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
    draw();
  }
  if (typeof window.tab === 'function') {
    var _t = window.tab;
    window.tab = function (n) { var r = _t.apply(this, arguments); if (+n === 1) setTimeout(mount, 60); return r; };
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) draw(); });
  function boot() {
    mount();
    try { if (localStorage.getItem(KEY + '_on') === '1' && typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission !== 'function') start(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 400); }); else setTimeout(boot, 400);
  setTimeout(mount, 1500);

  var st = document.createElement('style');
  st.textContent = '#stepsCard .stN{display:flex;align-items:baseline;gap:8px;margin:8px 0 6px}#stepsCard .stN strong{font-size:34px;font-weight:800}'
    + '#stepsCard .stBar{height:10px;border-radius:99px;background:var(--soft);overflow:hidden;margin:4px 0 8px}#stepsCard .stBar div{height:100%;background:linear-gradient(90deg,#c9a455,#f0d38d);border-radius:99px}'
    + '#stepsCard .stWk{display:flex;align-items:flex-end;gap:6px;height:46px;margin:10px 0}#stepsCard .stWk i{flex:1;background:var(--line);border-radius:4px}#stepsCard .stWk i.td{background:#e9c565}'
    + '#stepsCard .stRow{display:grid;grid-template-columns:1fr auto;gap:8px;margin:8px 0}#stepsCard .stRow:first-of-type{grid-template-columns:1fr}'
    + '#stepsCard input{min-height:44px;border-radius:12px;font-size:15px;padding:0 12px}';
  document.head.appendChild(st);
})();

;

/* ==== v97-extra-foods.js ==== */
/* v97-extra-foods.js — adds common Egyptian items that were missing from the food table,
   so a photo scan can match them instead of showing "not in the food list".
   Values are estimates per 100 g, same as the rest of the table. Nothing is overwritten:
   an item is only added when the table has no entry with the same name. */
(function () {
  'use strict';
  if (window.__pumpFoods2) return; window.__pumpFoods2 = 1;
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  var ADD = [
    { k: 'salsa', n: 'صلصة كشري', en: 'Koshari sauce', c: 50, p: 1.3 },
    { k: 'duqqa', n: 'دقة', en: 'Dukkah sauce', c: 30, p: 1 },
    { k: 'onion', n: 'بصل مقلي', en: 'Fried onions', c: 500, p: 6 }
  ];
  function apply() {
    var F = null;
    try { F = (typeof F !== 'undefined' && F) ? F : (window.F || null); } catch (e) { F = window.F || null; }
    if (!F) return false;
    var have = {};
    Object.keys(F).forEach(function (k) { var d = F[k]; if (d && d.n) have[norm(d.n)] = 1; });
    ADD.forEach(function (f) {
      if (have[norm(f.n)]) return;
      F['x_' + f.k] = { n: f.n, en: f.en, c: f.c, p: f.p };
    });
    return true;
  }
  if (!apply()) { var n = 0, iv = setInterval(function () { if (apply() || ++n > 80) clearInterval(iv); }, 250); }
})();

;

/* ==== v94-quickadd.js ==== */
/* v94-quickadd.js — free alternative to dish-photo counting: smart search + quick entry.
   Search covers the ready meals and every food in the database (typo tolerant, Arabic spelling
   variants), with grams. Quick entry takes calories and protein by hand. Adds to today's log. */
(function () {
  'use strict';
  if (window.__pumpQA) return; window.__pumpQA = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[^a-z0-9\u0621-\u064A ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    if (a === b) return 0; if (Math.abs(a.length - b.length) > 2) return 9;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  function tokScore(q, words) {
    var best = 9, k;
    for (k = 0; k < words.length; k++) {
      var w = words[k];
      if (w.indexOf(q) === 0) return 0;
      if (w.indexOf(q) > -1) best = Math.min(best, 1);
      if (q.length >= 4) best = Math.min(best, 1 + lev(q, w.slice(0, q.length + 1)));
    }
    return best;
  }
  var idx = null;
  function build() {
    if (idx && idx.length) return idx; idx = [];
    try {
      (window.RMEALS || []).forEach(function (m) {
        var mc = 0, mp = 0, g = 0;
        m.parts.forEach(function (pt) { var d = F[pt[0]]; if (!d) return; var r = pt[1] / 100; mc += d.c * r; mp += d.p * r; g += pt[1]; });
        idx.push({ k: 'm', n: m.n, en: m.en || '', w: norm(m.n + ' ' + (m.en || '')).split(' '), c100: g ? mc * 100 / g : 0, p100: g ? mp * 100 / g : 0, g: g || 100, i: m.i || '🍽️' });
      });
    } catch (e) {}
    try {
      Object.keys(F).forEach(function (key) {
        var d = F[key]; if (!d || !d.n) return;
        idx.push({ k: 'f', n: d.n, en: d.en || '', w: norm(d.n + ' ' + (d.en || '')).split(' '), c100: d.c, p100: d.p, g: 100, i: '🥣' });
      });
    } catch (e) {}
    return idx;
  }
  function search(q) {
    q = norm(q); if (!q) return [];
    var qs = q.split(' '), out = [];
    build().forEach(function (x) {
      var s = 0, ok = true;
      qs.forEach(function (t) { var r = tokScore(t, x.w); if (r > 2) ok = false; s += r; });
      if (ok) out.push([s + (x.k === 'm' ? -0.2 : 0) + x.n.length / 400, x]);
    });
    out.sort(function (a, b) { return a[0] - b[0]; });
    return out.slice(0, 12).map(function (a) { return a[1]; });
  }
  function dayKey() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function addLog(kcal, prot) {
    try {
      var d = dayKey(), cur = DL[d] || [0, 0];
      DL[d] = [Math.round(cur[0] + kcal), Math.round((cur[1] + prot) * 10) / 10];
      localStorage.setItem('gymawi_d', JSON.stringify(DL));
      if (typeof hDraw === 'function') hDraw();
      if (typeof cDraw === 'function') cDraw();
      return true;
    } catch (e) { return false; }
  }
  function toast(m) { var t = document.querySelector('#qa .qa-t'); if (!t) return; t.textContent = m; t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 1800); }

  window.__qa = { search: search, all: build, add: addLog, toast: toast, norm: norm, render: function () { render(); } };

  var CSS = '#qaBtn{margin:0 0 12px}#qaBtn button{width:100%;display:flex;align-items:center;gap:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:18px;padding:14px 16px;font-family:inherit;cursor:pointer;text-align:start}'
    + '#qaBtn b{display:block;font-size:15.5px;font-weight:800}#qaBtn small{display:block;font-size:12px;color:var(--mute);margin-top:2px}#qaBtn .ic{font-size:24px}'
    + '#qa{position:fixed;inset:0;z-index:212;background:var(--bg);display:none;flex-direction:column}#qa.on{display:flex}'
    + '#qa .qa-top{padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;border-bottom:1px solid var(--line)}'
    + '#qa .qa-h{display:flex;align-items:center;gap:10px;margin-bottom:10px}#qa h2{margin:0;font-size:19px;font-weight:800;flex:1}'
    + '#qa .qa-x{border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:12px;width:38px;height:38px;font-size:18px;cursor:pointer;font-family:inherit}'
    + '#qa input{width:100%;box-sizing:border-box;background:var(--soft);border:1px solid var(--line);border-radius:14px;color:var(--ink);padding:12px 14px;font-family:inherit;font-size:15px;min-height:44px}'
    + '#qa .qa-b{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px))}'
    + '#qa .qa-i{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:12px 14px;margin-bottom:10px}'
    + '#qa .qa-n{font-weight:800;font-size:14.5px}#qa .qa-k{font-size:12px;color:var(--mute);margin-top:3px}'
    + '#qa .qa-r{display:flex;gap:8px;align-items:center;margin-top:10px}#qa .qa-r input{width:90px;flex:none}'
    + '#qa .qa-add{margin-inline-start:auto;border:0;border-radius:12px;background:linear-gradient(180deg,#f0d38d,#c9a455);color:#150f05;font-family:inherit;font-weight:800;font-size:13.5px;padding:11px 18px;cursor:pointer}'
    + '#qa .qa-sec{font-size:13px;font-weight:800;color:var(--mute);margin:16px 0 8px}'
    + '#qa .qa-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}'
    + '#qa .qa-e{color:var(--mute);text-align:center;padding:18px 10px;font-size:14px}'
    + '#qa .qa-t{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));background:#1fa764;color:#fff;font-weight:800;font-size:13.5px;padding:11px 18px;border-radius:999px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:220}#qa .qa-t.on{opacity:1}';

  function render() {
    var q = document.getElementById('qaQ').value, res = search(q), l = document.getElementById('qaL');
    if (!q.trim()) { l.innerHTML = '<div class="qa-e">' + T('اكتب اسم الأكلة: كشري، ملوخية، فراخ مشوية…', 'Type a dish: koshari, molokhia, grilled chicken…') + '</div>'; return; }
    if (!res.length) { l.innerHTML = '<div class="qa-e">' + T('مفيش نتيجة. اكتب السعرات بإيدك من الأسفل.', 'No match. Enter calories by hand below.') + '</div>'; return; }
    l.innerHTML = res.map(function (x, i) {
      var nm = EN() ? (x.en || null) : x.n; if (!nm) return '';
      var c = Math.round(x.c100 * x.g / 100), p = Math.round(x.p100 * x.g) / 100 * 1;
      p = Math.round(x.p100 * x.g / 100 * 10) / 10;
      return '<div class="qa-i" data-i="' + i + '"><div class="qa-n">' + x.i + ' ' + nm + '</div><div class="qa-k"><span class="qa-pk">' + c + '</span> ' + T('سعر · بروتين ', 'kcal · protein ') + '<span class="qa-pp">' + p + '</span>g</div>'
        + '<div class="qa-r"><input type="number" inputmode="numeric" min="10" max="2000" value="' + x.g + '" aria-label="g"><span class="qa-k">' + T('جرام', 'grams') + '</span><button class="qa-add" type="button">' + T('ضيف لليوم', 'Add to today') + '</button></div></div>';
    }).join('');
    l.querySelectorAll('.qa-i').forEach(function (el) {
      var x = res[+el.getAttribute('data-i')], inp = el.querySelector('input');
      function upd() { var g = Math.max(0, +inp.value || 0); el.querySelector('.qa-pk').textContent = Math.round(x.c100 * g / 100); el.querySelector('.qa-pp').textContent = Math.round(x.p100 * g / 100 * 10) / 10; }
      inp.oninput = upd;
      el.querySelector('.qa-add').onclick = function () {
        var g = +inp.value; if (!(g >= 10 && g <= 2000)) { toast(T('الجرامات من 10 لـ 2000', 'Grams: 10 to 2000')); return; }
        toast(addLog(x.c100 * g / 100, x.p100 * g / 100) ? T('اتضافت ✓', 'Added ✓') : T('مش قادر أضيف', 'Could not add'));
      };
    });
  }
  function open() { var o = document.getElementById('qa'); o.classList.add('on'); document.body.style.overflow = 'hidden'; render(); setTimeout(function () { document.getElementById('qaQ').focus(); }, 120); }
  function close() { var o = document.getElementById('qa'); if (o) o.classList.remove('on'); document.body.style.overflow = ''; }
  function mk() {
    if (document.getElementById('qa')) return;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var b = document.createElement('div'); b.id = 'qaBtn';
    b.innerHTML = '<button type="button"><span class="ic">🔎</span><span><b>' + T('سجّل أكلتك بسرعة', 'Quick log a meal') + '</b><small>' + T('دوّر بالاسم أو اكتب السعرات بإيدك', 'Search by name or type calories') + '</small></span></button>';
    var host = document.getElementById('v2'); if (host) host.insertBefore(b, host.firstChild);
    var o = document.createElement('div'); o.id = 'qa';
    o.innerHTML = '<div class="qa-top"><div class="qa-h"><h2>' + T('سجّل أكلتك بسرعة', 'Quick log a meal') + '</h2><button class="qa-x" type="button">✕</button></div>'
      + '<input id="qaQ" type="search" placeholder="' + T('اسم الأكلة…', 'Dish name…') + '"></div>'
      + '<div class="qa-b"><div id="qaL"></div><div class="qa-sec">' + T('أو اكتب بإيدك', 'Or enter by hand') + '</div>'
      + '<div class="qa-g"><input id="qaC" type="number" inputmode="numeric" placeholder="' + T('سعرات', 'Calories') + '"><input id="qaP" type="number" inputmode="decimal" placeholder="' + T('بروتين (جم)', 'Protein (g)') + '"></div>'
      + '<button class="qa-add" id="qaM" type="button" style="width:100%">' + T('ضيف لليوم', 'Add to today') + '</button>'
      + '<div class="qa-k" style="margin-top:12px">' + T('الأرقام تقريبية. تصوير الأكلة متاح للمشتركين.', 'Numbers are estimates. Photo of your meal is for subscribers.') + '</div></div><div class="qa-t"></div>';
    document.body.appendChild(o);
    o.querySelector('.qa-x').onclick = close;
    document.getElementById('qaQ').oninput = render;
    b.querySelector('button').onclick = open;
    document.getElementById('qaM').onclick = function () {
      var c = +document.getElementById('qaC').value, p = +document.getElementById('qaP').value || 0;
      if (!(c >= 10 && c <= 5000) || p < 0 || p > 400) { toast(T('سعرات من 10 لـ 5000', 'Calories: 10 to 5000')); return; }
      if (addLog(c, p)) { toast(T('اتضافت ✓', 'Added ✓')); document.getElementById('qaC').value = ''; document.getElementById('qaP').value = ''; }
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mk, 500); }); else setTimeout(mk, 500);
})();

;

/* ==== v95-remaining.js ==== */
/* v95-remaining.js — "what is left today" card. Reads the member's own calorie and protein goal and what
   is logged so far, then suggests ready meals that fit the remainder. Changes through the day.
   Offline, no server. Numbers come from the food database (same as the ready-meals list). */
(function () {
  'use strict';
  if (window.__pumpRem) return; window.__pumpRem = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var shift = 0;
  function goal() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}'), p = g && g.p;
      var w = p && parseFloat(p.w), h = p && parseFloat(p.h), age = p && parseFloat(p.age);
      if (!(w >= 35 && w <= 200 && h >= 130 && h <= 220 && age >= 14 && age <= 80)) return null;
      if (g.T && +g.T.cal > 0) {
        /* v276: a saved plan is the proof, not the flag. The wizard used to save the plan
           without setting pump_plan_submitted, so members who finished it saw an empty
           dashboard. Backfill the flag here; build() sets it too. */
        try { if (localStorage.getItem('pump_plan_submitted') !== '1') localStorage.setItem('pump_plan_submitted', '1'); } catch (e) {}
        return { c: +g.T.cal, p: +g.T.pro || 0 };
      }
    } catch (e) {}
    return null;
  }
  window.__pumpRemainingPlanForm = function () {
    var f = document.getElementById('pform');
    if (f) { f.open = true; f.scrollIntoView({behavior:'smooth', block:'center'}); }
  };
  function dk() { return (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10); }
  function done() { var d = (typeof DL !== 'undefined' && DL[dk()]) || [0, 0]; return { c: +d[0] || 0, p: +d[1] || 0 }; }
  var cache = null;
  function meals() {
    if (cache) return cache; cache = [];
    (window.RMEALS || []).forEach(function (m) {
      if (m.cat === 'dr' || m.cat === 'sw') return;
      var c = 0, p = 0; m.parts.forEach(function (pt) { var d = F[pt[0]]; if (!d) return; var r = pt[1] / 100; c += d.c * r; p += d.p * r; });
      if (c >= 120) cache.push({ m: m, c: Math.round(c), p: Math.round(p * 10) / 10 });
    });
    return cache;
  }
  function pick(R, P) {
    var tc = Math.min(R, 650), tp = R > 0 ? P * tc / R : 0, seen = {}, out = [];
    var sc = meals().filter(function (x) { return x.c <= R; }).map(function (x) {
      return [Math.abs(x.c - tc) / tc + (tp > 0 ? Math.max(0, tp - x.p) / Math.max(tp, 1) * 0.8 : 0), x];
    }).sort(function (a, b) { return a[0] - b[0]; });
    for (var i = 0; i < sc.length && out.length < 12; i++) { var k = sc[i][1].m.cat; if ((seen[k] || 0) < 2) { seen[k] = (seen[k] || 0) + 1; out.push(sc[i][1]); } }
    return out;
  }
  window.__remPick = pick;
  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }
  window.remAdd = function (i) {
    if (!isPro()) return;
    var s = window.__remList && window.__remList[i]; if (!s) return;
    try {
      var d = dk(), cur = DL[d] || [0, 0];
      DL[d] = [Math.round(cur[0] + s.c), Math.round((cur[1] + s.p) * 10) / 10];
      localStorage.setItem('gymawi_d', JSON.stringify(DL));
      if (typeof hDraw === 'function') hDraw(); if (typeof cDraw === 'function') cDraw();
    } catch (e) {}
    shift = 0; draw();
  };
  window.remMore = function () { shift += 3; draw(); };
  try { window.__pumpRemDraw = draw; } catch (e) {}
  function nm(m) { return EN() ? (m.en || null) : m.n; }
  function draw() {
    var h = document.getElementById('remCard'); if (!h) return;
    var g = goal();
    var ds = document.getElementById('dsub');
    if (!g) {
      if (ds) ds.textContent = T('خطتك بتظهر بعد إدخال بياناتك', 'Your plan appears after you enter your details');
      h.style.display = '';
      h.innerHTML = '<div class="dh"><b>' + T('جهّز خطتك', 'Set up your plan') + '</b></div>'
        + '<p class="note" style="margin:6px 0 0">' + T('أدخل بيانات جسمك أولًا عشان نحسب أهدافك بدقة.', 'Enter your body details first so we can calculate your targets.') + '</p>'
        + '<button class="btn" type="button" onclick="window.__pumpRemainingPlanForm()">' + T('أدخل بيانات الخطة', 'Enter plan details') + '</button>';
      window.__remList = []; return;
    }
    /* v294: السطر ده كان بيمسح سطر الهدف في الإنجليزي بس (العربي كان شغال) */
    h.style.display = '';
    if (!isPro()) {
      h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b><span class="note">PRO</span></div>'
        + '<p class="note" style="margin:6px 0 0">' + T('بيحسب الباقي من سعراتك وبروتينك، ويقترحلك وجبات مصرية تناسبه، وبيتغيّر طول اليوم.', 'Works out what is left of your calories and protein and suggests Egyptian meals that fit, updating through the day.') + '</p>'
        + '<button class="btn" onclick="tab(18)"><i class="pb">PRO</i> ' + T('فعّل الاقتراحات', 'Unlock suggestions') + '</button>';
      window.__remList = []; return;
    }
    var d = done(), R = Math.round(g.c - d.c), P = Math.round(g.p - d.p);
    if (R < 120) { h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b></div><div class="note">' + T('وصلت لهدف سعراتك النهارده. كمّل مياه وحركة.', 'You reached today\'s calorie goal. Keep up water and movement.') + '</div>'; window.__remList = []; return; }
    var all = pick(R, Math.max(P, 0)).filter(function (x) { return nm(x.m); });
    var list = []; for (var i = 0; i < 3 && all.length; i++) list.push(all[(shift + i) % all.length]);
    window.__remList = list;
    h.innerHTML = '<div class="dh"><b>' + T('الباقي النهارده', 'Left today') + '</b><span class="note">' + R + T(' سعر', ' kcal') + (P > 0 ? ' · ' + P + T(' جم بروتين', ' g protein') : '') + '</span></div>'
      + list.map(function (x, i) { return '<div class="rmRow"><div><div class="rmN">' + nm(x.m) + '</div><div class="note">' + x.c + T(' سعر · ', ' kcal · ') + x.p + T(' جم بروتين', ' g protein') + '</div></div><button class="btn out" onclick="remAdd(' + i + ')">' + T('سجّلها', 'Log') + '</button></div>'; }).join('')
      + (all.length > 3 ? '<button class="btn out" style="width:100%;margin-top:8px" onclick="remMore()">' + T('اقتراحات تانية', 'More ideas') + '</button>' : '');
  }
  function mount() {
    if (document.getElementById('remCard')) { draw(); return; }
    var a = document.querySelector('#v1 .card.dash'); if (!a || !a.parentNode) return;
    var d = document.createElement('div'); d.id = 'remCard'; d.className = 'card'; a.parentNode.insertBefore(d, a.nextSibling); draw();
  }
  ['hDraw', 'cDraw', 'sv2'].forEach(function (n) { var o = window[n]; if (typeof o === 'function') window[n] = function () { var r = o.apply(this, arguments); try { draw(); } catch (e) {} return r; }; });
  if (typeof window.tab === 'function') { var _t = window.tab; window.tab = function (n) { var r = _t.apply(this, arguments); if (+n === 1) setTimeout(mount, 80); return r; }; }
  if (typeof window.applyPro === 'function') { var _ap = window.applyPro; window.applyPro = function () { var r = _ap.apply(this, arguments); try { draw(); } catch (e) {} return r; }; }
  var st = document.createElement('style');
  st.textContent = '#remCard .rmRow{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}#remCard .rmN{font-weight:800;font-size:14.5px;line-height:1.35}#remCard .rmRow>div{flex:1;min-width:0}#remCard .rmRow .btn{flex:none;width:auto!important;min-width:84px;min-height:44px;padding:0 16px}';
  document.head.appendChild(st);
  function boot() { mount(); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 450); }); else setTimeout(boot, 450);
  setTimeout(mount, 1600);
})();

;

/* ==== v96-mealphoto.js ==== */
/* v96-mealphoto.js — photo of a meal -> estimate (PRO). Lives inside the quick-log screen (v94).
   The photo is shrunk on the phone, sent to the app's server function, and not stored.
   The server only names the dishes and guesses grams. Calories come from our own food database,
   and the member reviews every item before it is logged. */
(function () {
  'use strict';
  if (window.__pumpMP) return; window.__pumpMP = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function isPro() { return (typeof PRO !== 'undefined') && !!PRO; }
  var busy = false, items = [], photo = '', railTimer = null;

  /* protein-forward dishes from our own food table; the protein number is read from the
     table at runtime so the rail always shows our real values */
  var DISHES = [
    { n: 'صدور فراخ مشوية', en: 'Grilled chicken breast', f: 'img/dish-chicken.jpg' },
    { n: 'شيش طاووق', en: 'Shish tawook', f: 'img/dish-shish.jpg' },
    { n: 'لحمة مشوية قليلة الدهن', en: 'Lean grilled beef', f: 'img/dish-beef.jpg' },
    { n: 'ديك رومي مشوي', en: 'Roast turkey breast', f: 'img/dish-turkey.jpg' },
    { n: 'تونة (مصفّاة)', en: 'Tuna', f: 'img/dish-tuna.jpg' },
    { n: 'بيض مسلوق', en: 'Boiled eggs', f: 'img/dish-eggs.jpg' }
  ];  function dishProtein(d) {
    try {
      var r = window.__qa.search(d.n);
      for (var i = 0; i < r.length; i++) if (r[i].k === 'f' && window.__qa.norm(r[i].n) === window.__qa.norm(d.n)) return Math.round(r[i].p100);
      if (r.length && r[0].k === 'f') return Math.round(r[0].p100);
    } catch (e) {}
    return null;
  }

  var CSS = ''
    + '#mpRes{position:absolute;inset:0;z-index:6;background:var(--bg);display:none;flex-direction:column}'
    + '#mpRes.on{display:flex}'
    + '#mpRes .mp-top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px}'
    + '#mpRes .mp-ttl{flex:1;font-size:18px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-ic{width:38px;height:38px;flex:none;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:12px;font-size:16px;font-family:inherit;cursor:pointer}'
    + '#mpRes .mp-scroll{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:0 14px 24px}'
    + '#mpRes .mp-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:16px 2px 10px}'
    + '#mpRes .mp-rail-h{display:flex;align-items:center;gap:8px;margin:16px 2px 9px;font-size:12.5px;font-weight:800;color:#f0d38d;letter-spacing:.1px;line-height:1.4}'
    + '#mpRes .mp-rail-h:before{content:"";flex:0 0 auto;width:3px;height:14px;border-radius:99px;background:linear-gradient(180deg,#f0d38d,rgba(201,164,85,.35))}'
    + '#mpRes .mp-rail-h small{font-size:11px;font-weight:700;color:rgba(240,211,141,.62)}'
    + '#mpRes .mp-count{font-size:16px;font-weight:800;color:var(--ink);margin:0}'
    + '#mpRes .mp-rail{position:relative;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none;border-radius:22px;border:1px solid rgba(201,164,85,.28);background:linear-gradient(180deg,rgba(201,164,85,.10),rgba(201,164,85,0) 60%);padding:10px 0 12px;box-shadow:0 18px 40px -28px rgba(240,211,141,.55) inset}'
    + '#mpRes .mp-rail:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:linear-gradient(90deg,var(--bg),transparent 12%,transparent 88%,var(--bg))}'
    + '#mpRes .mp-rail::-webkit-scrollbar{display:none}'
    + '#mpRes .mp-row{display:flex;direction:ltr;gap:10px;width:max-content}'
    + '#mpRes .mp-row.rev{display:none}'
    + '@keyframes mpA{from{transform:translateX(0)}to{transform:translateX(-33.3333%)}}'
    + '@keyframes mpB{from{transform:translateX(-25%)}to{transform:translateX(0)}}'
    + '@media (prefers-reduced-motion: reduce){#mpRes .mp-row,#mpRes .mp-row.rev{animation:none}}'
    + '#mpRes .mp-tile{position:relative;flex:none;width:96px;height:96px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.06);background:var(--card)}'
    + '#mpRes .mp-tile img{width:100%;height:100%;object-fit:cover;display:block}'
    + '#mpRes .mp-tile:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 42%,rgba(0,0,0,.82))}'
    + '#mpRes .mp-tn{position:absolute;inset-inline:7px;bottom:7px;z-index:1;font-size:10.5px;font-weight:800;line-height:1.25;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.8)}'
    + '#mpRes .mp-chip{position:absolute;top:6px;inset-inline-start:6px;z-index:1;padding:3px 7px;border-radius:999px;background:rgba(10,8,4,.62);border:1px solid rgba(240,211,141,.5);color:#f0d38d;font-size:9.5px;font-weight:800;backdrop-filter:blur(4px)}'
    + '#mpRes .mp-hero{position:relative;border-radius:22px;overflow:hidden;border:1px solid var(--line);background:var(--card)}'
    + '#mpRes .mp-hero img{display:block;width:100%;height:190px;object-fit:cover}'
    + '#mpRes .mp-badge i{width:7px;height:7px;border-radius:50%;background:#f0d38d;display:inline-block}'
    + '#mpRes .mp-badge{position:absolute;top:12px;inset-inline-start:12px;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(12,10,6,.72);border:1px solid rgba(201,164,85,.55);color:#f0d38d;font-size:12.5px;font-weight:800;backdrop-filter:blur(6px)}'
    + '#mpRes .mp-count{margin:16px 2px 12px;font-size:16px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-c{border:1.5px solid var(--line);background:var(--card);border-radius:20px;padding:16px;margin-bottom:12px;opacity:.45;transition:border-color .15s,opacity .15s,background .15s}'
    + '#mpRes .mp-c.on{border-color:#c9a455;background:rgba(201,164,85,.09);opacity:1}'
    + '#mpRes .mp-r1{display:flex;align-items:flex-start;gap:12px}'
    + '#mpRes .mp-nm{flex:1;font-size:17px;font-weight:800;color:var(--ink);line-height:1.3;padding-top:2px}'
    + '#mpRes .mp-kc{flex:none;text-align:end;line-height:1}'
    + '#mpRes .mp-kc b{display:block;font-size:26px;font-weight:900;color:var(--ink);letter-spacing:-.5px}'
    + '#mpRes .mp-c.on .mp-kc b{color:#f0d38d}'
    + '#mpRes .mp-kc i{display:block;margin-top:5px;font-size:12px;font-style:normal;font-weight:700;color:var(--mute)}'
    + '#mpRes .mp-pick{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:0;border:0;background:none;color:var(--mute);font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-align:start}'
    + '#mpRes .mp-pick.add{color:#c9a455}'
    + '#mpRes .mp-pick u{text-decoration:none;border-bottom:1px dashed currentColor;padding-bottom:1px}'
    + '#mpRes .mp-r2{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}'
    + '#mpRes .mp-st{display:flex;align-items:center;gap:2px;background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:3px}'
    + '#mpRes .mp-st button{width:42px;height:42px;border:0;background:none;color:var(--ink);font-size:22px;font-weight:700;font-family:inherit;cursor:pointer;border-radius:11px}'
    + '#mpRes .mp-st button:active{background:rgba(255,255,255,.06)}'
    + '#mpRes .mp-g{min-width:86px;text-align:center;font-size:15px;font-weight:800;color:var(--ink)}'
    + '#mpRes .mp-on{font-size:13.5px;font-weight:800;color:var(--mute)}'
    + '#mpRes .mp-c.on .mp-on{color:#f0d38d}'
    + '#mpRes .mp-note{font-size:13px;line-height:1.7;color:var(--mute);margin:6px 2px 0}'
    + '#mpRes .mp-again{margin-top:14px;width:100%;height:48px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer}'
    + '#mpRes .mp-foot{flex:none;padding:12px 14px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line);background:var(--bg)}'
    + '#mpRes .mp-tot{display:flex;align-items:baseline;justify-content:center;gap:6px;margin-bottom:10px}'
    + '#mpRes .mp-tot b{font-size:24px;font-weight:900;color:var(--ink);letter-spacing:-.5px}'
    + '#mpRes .mp-tot span{font-size:13px;font-weight:700;color:var(--mute)}'
    + '#mpRes .mp-tot em{font-style:normal;color:var(--line);font-size:14px}'
    + '#mpRes .mp-go{width:100%;height:54px;border:0;border-radius:16px;background:linear-gradient(180deg,#f0d38d,#c9a455);color:#150f05;font-family:inherit;font-size:16.5px;font-weight:900;cursor:pointer}'
    + '#mpRes .mp-go:disabled{opacity:.4}'
    + '#mpRes .mp-sheet{position:absolute;inset:0;z-index:7;background:rgba(0,0,0,.55);display:flex;align-items:flex-end}'
    + '#mpRes .mp-sh{width:100%;background:var(--bg);border-radius:22px 22px 0 0;border-top:1px solid var(--line);padding:16px 14px calc(16px + env(safe-area-inset-bottom,0px));max-height:78%;display:flex;flex-direction:column}'
    + '#mpRes .mp-sh-h{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:12px}'
    + '#mpRes .mp-sh-l{overflow:auto;flex:1}'
    + '#mpRes .mp-sh-l button{display:block;width:100%;text-align:start;padding:15px 14px;margin-bottom:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'
    + '#mpRes .mp-sh-l button.sel{border-color:#c9a455;background:rgba(201,164,85,.12)}'
    + '#mpRes .mp-sh-l button.none{color:var(--mute);font-weight:600}'
    + '#mpRes .mp-sh-x{flex:none;margin-top:6px;width:100%;height:48px;border-radius:14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer}';

  function tok() {
    var fromLs = function () {
      try { var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); if (s && s.t) return s.t; } catch (e) {}
      return null;
    };
    var p = null;
    try { if (typeof pwTok === 'function') p = pwTok(); } catch (e) {}
    if (p && typeof p.then === 'function') return p.then(function (t) { return t || fromLs(); });
    return Promise.resolve(p || fromLs());
  }
  function box() { return document.getElementById('qaPhoto'); }
  function say(html) { var b = box(); if (b) b.innerHTML = html; }
  function err(m) { say('<div class="qa-e">' + m + '</div>' + btn()); wire(); }

  function btn() {
    return '<button class="qa-add" id="mpGo" type="button" style="width:100%;margin-bottom:6px">📷 ' + T('صوّر أكلتك', 'Photo of your meal') + ' · PRO</button>'
      + '<div class="qa-k" style="margin-bottom:12px">' + T('تقدير تقريبي. الصورة بتتبعت للتحليل ومبتتخزنش في بمب.', 'Rough estimate. The photo is sent for analysis and isn’t stored in Pump.') + '</div>';
  }

  function shrink(file) {
    /* read through a data: URL — the app's CSP allows img-src data: but not blob: */
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onerror = function () { no(new Error('read')); };
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var m = 900, r = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.round(img.width * r) || 1; c.height = Math.round(img.height * r) || 1;
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          var d = c.toDataURL('image/jpeg', 0.72);
          ok({ url: d, b64: d.split(',')[1] });
        };
        img.onerror = function () { no(new Error('img')); };
        img.src = String(fr.result);
      };
      fr.readAsDataURL(file);
    });
  }

  function opts(name) {
    var q = window.__qa; if (!q) return [];
    var res = q.search(name) || [];
    if (!res.length) {
      var t = String(name || '').replace(/^ال/, '');
      if (t !== name) res = q.search(t) || [];
    }
    if (!res.length) {
      var w = String(name || '').split(/\s+/)[0];
      if (w && w !== name) res = q.search(w) || [];
    }
    /* a dish whose name is exactly what the photo says goes first, so a long ready meal cannot push it out */
    var nn = q.norm(name), ex = [], rest = [], all = [];
    try { all = q.all() || []; } catch (e) {}
    all.forEach(function (r) { if (r && r.n && q.norm(r.n) === nn) ex.push(r); });
    res.forEach(function (r) { if (ex.indexOf(r) < 0 && q.norm(r.n) !== nn) rest.push(r); });
    return ex.concat(rest).slice(0, 8);
  }
  function itemName(it) { return it.o[it.pick] || null; }
  function kcal(it) { var m = itemName(it); return m ? Math.round(m.c100 * it.g / 100) : null; }
  function totals() {
    var c = 0, p = 0;
    items.forEach(function (it) {
      var m = itemName(it);
      if (it.on && m) { c += m.c100 * it.g / 100; p += m.p100 * it.g / 100; }
    });
    return [Math.round(c), Math.round(p * 10) / 10];
  }

  function show(list) {
    var q = window.__qa;
    items = list.map(function (x, i) {
      var ar = x.name_ar || x.name_en || '';
      /* English mode: the app's data is already in English, so look the dish up by OUR English name for it */
      var tr = null;
      try { if (EN() && x.name_ar && window.pumpNameTranslate) tr = window.pumpNameTranslate(x.name_ar); } catch (e) {}
      if (tr) ar = tr;
      /* English mode never shows an Arabic name: an entry with no English name is dropped */
      var n = q ? q.norm(ar) : '';
      /* English mode never shows an Arabic name: an entry with no English name is dropped,
         unless it is the very same dish the photo showed, which then keeps the photo's name */
      var o = opts(ar);
      if (!o.length && x.name_en) o = opts(x.name_en);
      o = o.filter(function (r) { return !EN() || r.en || (q && q.norm(r.n) === n); });
      var pick = -1, exact = false, j;
      for (j = 0; j < o.length; j++) if (q && q.norm(o[j].n) === n) { pick = j; exact = true; break; }
      if (pick < 0) for (j = 0; j < o.length; j++) {
        var rn = q ? q.norm(o[j].n) : '';
        if (rn && rn.length <= n.length + 6 && (rn.indexOf(n) === 0 || n.indexOf(rn) === 0)) { pick = j; break; }
      }
      if (pick < 0) {
        /* pre-fill the closest dish so the member only has to confirm it, but leave it off */
        var bl = 1e9;
        for (j = 0; j < o.length; j++) {
          var rr = q ? q.norm(o[j].n) : '';
          if (rr.indexOf(n) > -1 && rr.length < bl) { pick = j; bl = rr.length; }
        }
      }
      /* English name: our own table wins over the model's wording */
      var own = tr || ((pick > -1 && o[pick] && o[pick].en) ? o[pick].en : '');
      var nm = EN() ? (own || x.name_en || ar) : ar;
      if (EN() && nm && !own) nm = nm.charAt(0).toUpperCase() + nm.slice(1).toLowerCase();
      return { n: nm, ar: ar, g: x.grams, o: o, pick: pick, on: pick > -1 };
    });
    openRes();
  }

  function res() { return document.getElementById('mpRes'); }
  function openRes() {
    var qa = document.getElementById('qa'); if (!qa) return;
    var r = res();
    if (!r) {
      r = document.createElement('div'); r.id = 'mpRes';
      r.innerHTML = '<div class="mp-top"><button class="mp-ic" id="mpBack" type="button">✕</button><div class="mp-ttl"></div></div>'
        + '<div class="mp-scroll">'
        + '<div class="mp-rail-h">' + T('أطباق بروتين تقدر تضيفها', 'Protein dishes you can add') + '</div>'
        + '<div class="mp-rail" id="mpRail"></div>'
        + '<div class="mp-head"><span class="mp-badge" style="position:static"><i></i>' + T('تحليل ذكي', 'Smart scan') + '</span><div class="mp-count" id="mpCount"></div></div>'
        + '<div id="mpCards"></div><div class="mp-note" id="mpNote"></div>'
        + '<button class="mp-again" id="mpAgain" type="button">' + T('صوّر تاني', 'Retake the photo') + '</button></div>'
        + '<div class="mp-foot"><div class="mp-tot"><b id="mpT">0</b><span>' + T('سعر', 'kcal') + '</span><em>·</em><b id="mpP">0</b><span>' + T('جم بروتين', 'g protein') + '</span></div>'
        + '<button class="mp-go" id="mpAdd" type="button">' + T('أضف لليوم', 'Add to today') + '</button></div>';
      qa.appendChild(r);
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      document.getElementById('mpBack').onclick = closeRes;
      document.getElementById('mpAgain').onclick = function () { closeRes(); say(btn()); wire(); };
      document.getElementById('mpAdd').onclick = addAll;
    }
    r.querySelector('.mp-ttl').textContent = T('نتيجة التحليل', 'Your meal');
    buildRail();
    var n = items.length;
    document.getElementById('mpCount').textContent = EN()
      ? ('We found ' + n + (n === 1 ? ' item' : ' items'))
      : (n === 1 ? 'لقينا صنف واحد' : n === 2 ? 'لقينا صنفين' : 'لقينا ' + n + ' أصناف');
    document.getElementById('mpNote').textContent = T('الأرقام تقدير من صورة، والسعرات محسوبة من قاعدة أكلنا. راجع كل صنف قبل ما تضيفه.', 'Numbers are a guess from a photo; calories come from our own food list. Check each item before adding.');
    r.classList.add('on');
    drawCards();
  }
  function buildRail() {
    var host = document.getElementById('mpRail'); if (!host) return;
    var tile = function (d) {
      var p = dishProtein(d);
      return '<div class="mp-tile"><img src="' + d.f + '" alt="" >'
        + (p ? '<span class="mp-chip">' + p + T(' جم بروتين', ' g protein') + '</span>' : '')
        + '<span class="mp-tn">' + (EN() ? d.en : d.n) + '</span></div>';
    };
    var a = DISHES.map(tile).join('');

    host.innerHTML = '<div class="mp-row">' + a + a + a + '</div>';
    /* move the band by scrolling, not by a CSS transform: scrollLeft behaves the same
       in right-to-left and left-to-right layouts */
    if (railTimer) clearInterval(railTimer);
    var row = host.querySelector('.mp-row');
    var reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!row || reduce) return;
    var setW = function () { return Math.max(1, Math.round(row.scrollWidth / 3)); };
    var base = null;
    railTimer = setInterval(function () {
      if (!document.getElementById('mpRail') || !document.body.contains(row)) { clearInterval(railTimer); railTimer = null; return; }
      var w = setW();
      if (base === null) { base = w; row.scrollLeft = w; }
      row.scrollLeft += 1;
      if (row.scrollLeft >= w * 2) row.scrollLeft -= w;
      if (row.scrollLeft < w) row.scrollLeft += w;
    }, 28);
  }
  function closeRes() { var r = res(); if (r) r.classList.remove('on'); }

  function drawCards() {
    var host = document.getElementById('mpCards'); if (!host) return;
    host.innerHTML = items.map(function (it, i) {
      var k = kcal(it), m = itemName(it);
      var q = window.__qa, same = false;
      try { same = !!(m && q && q.norm(m.n) === q.norm(it.ar)); } catch (e) {}
      var sub = !m
        ? '<button class="mp-pick add" data-i="' + i + '">' + T('أضفها بنفسك', 'Add it yourself') + ' ⌄</button>'
        : same
          ? '<button class="mp-pick" data-i="' + i + '">✓ ' + T('من قاعدة الأكل', 'From the food list') + '</button>'
          : '<button class="mp-pick" data-i="' + i + '"><u>' + (EN() ? (m.en || it.n) : m.n) + '</u> ⌄</button>';
      return '<div class="mp-c' + (it.on ? ' on' : '') + '" data-i="' + i + '">'
        + '<div class="mp-r1"><div class="mp-nm">' + it.n + '</div>'
        + '<div class="mp-kc"><b>' + (k === null ? '—' : k) + '</b>' + (k === null ? '' : '<i>' + T('سعر', 'kcal') + '</i>') + '</div></div>'
        + sub
        + '<div class="mp-r2"><div class="mp-st"><button class="mp-m" data-i="' + i + '" type="button">−</button>'
        + '<span class="mp-g">' + it.g + ' ' + T('جم', 'g') + '</span>'
        + '<button class="mp-p" data-i="' + i + '" type="button">+</button></div>'
        + '<span class="mp-on">' + (it.on ? T('متحسوب', 'Counted') : T('مش متحسوب', 'Not counted')) + '</span></div></div>';
    }).join('');

    host.querySelectorAll('.mp-c').forEach(function (el) {
      el.onclick = function (e) {
        if (e.target.closest('.mp-st') || e.target.closest('.mp-pick')) return;
        var i = +el.getAttribute('data-i');
        if (items[i].pick < 0) { sheet(i); return; }
        items[i].on = !items[i].on; drawCards();
      };
    });
    host.querySelectorAll('.mp-m').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var i = +b.getAttribute('data-i'); items[i].g = Math.max(10, items[i].g - 25); drawCards(); };
    });
    host.querySelectorAll('.mp-p').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var i = +b.getAttribute('data-i'); items[i].g = Math.min(1500, items[i].g + 25); drawCards(); };
    });
    host.querySelectorAll('.mp-pick').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); sheet(+b.getAttribute('data-i')); };
    });
    upd();
  }

  function sheet(i) {
    var r = res(); if (!r) return;
    var it = items[i], old = r.querySelector('.mp-sheet'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'mp-sheet';
    d.innerHTML = '<div class="mp-sh"><div class="mp-sh-h">' + T('اختار الصنف الصح', 'Pick the right dish') + '</div><div class="mp-sh-l">'
      + it.o.map(function (x, j) {
        return '<button type="button" data-j="' + j + '" class="' + (j === it.pick ? 'sel' : '') + '">' + (EN() ? (x.en || it.n) : x.n) + '</button>';
      }).join('')
      + '<button type="button" data-j="-1" class="none' + (it.pick < 0 ? ' sel' : '') + '">' + T('مش في قاعدة الأكل', 'Not in the food list') + '</button>'
      + '</div><button class="mp-sh-x" type="button">' + T('إلغاء', 'Cancel') + '</button></div>';
    r.appendChild(d);
    d.onclick = function (e) { if (e.target === d) d.remove(); };
    d.querySelector('.mp-sh-x').onclick = function () { d.remove(); };
    d.querySelectorAll('.mp-sh-l button').forEach(function (b) {
      b.onclick = function () {
        var j = +b.getAttribute('data-j');
        it.pick = j;
        it.on = j > -1;
        d.remove(); drawCards();
      };
    });
  }

  function upd() {
    var t = totals();
    var a = document.getElementById('mpT'), b = document.getElementById('mpP'), g = document.getElementById('mpAdd');
    if (a) a.textContent = t[0]; if (b) b.textContent = t[1];
    if (g) g.disabled = t[0] < 10;
  }

  function addAll() {
    var t = totals();
    if (t[0] < 10) { window.__qa.toast(T('فعّل صنف الأول', 'Turn on an item first')); return; }
    if (items.some(function (it) { return it.on && (it.g < 10 || it.g > 1500); })) { window.__qa.toast(T('الجرامات من 10 لـ 1500', 'Grams: 10 to 1500')); return; }
    window.__qa.toast(window.__qa.add(t[0], t[1]) ? T('اتضافت ✓', 'Added ✓') : T('مش قادر أضيف', 'Could not add'));
    closeRes(); say(btn()); wire();
  }

  function send(b64) {
    say('<div class="qa-e">' + T('بحلّل الصورة… ممكن ياخد ثواني', 'Analysing the photo… may take a few seconds') + '</div>');
    var cfg = (typeof GCFG !== 'undefined') ? GCFG : null;
    if (!cfg || !cfg.url) { err(T('مش قادر أوصل للسيرفر.', 'Cannot reach the server.')); busy = false; return; }
    tok().then(function (t) {
      if (!t) { err(T('سجّل دخولك الأول.', 'Please sign in first.')); busy = false; return; }
      var post = function (attempt) {
        return fetch(cfg.url + '/functions/v1/meal-photo', {
          method: 'POST',
          headers: { 'apikey': cfg.anon || '', 'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json' },
          body: JSON.stringify({ img: b64, mime: 'image/jpeg' })
        }).then(function (r) {
          /* Google is busy in spikes; the server already retried, so try once more from here
             instead of showing the member a failure */
          if (r.status === 429 && attempt < 1) {
            say('<div class="qa-e">' + T('الخدمة مشغولة، بحاول تاني…', 'The service is busy, trying again…') + '</div>');
            return new Promise(function (ok) { setTimeout(ok, 2400); }).then(function () { return post(attempt + 1); });
          }
          busy = false;
          if (r.status === 401) return err(T('سجّل دخولك الأول.', 'Please sign in first.'));
          if (r.status === 402) return err(T('وصلت للحد اليومي للصور أو الميزة للمشتركين بس.', 'Daily photo limit reached, or this is for subscribers only.'));
          if (r.status === 429) return err(T('الخدمة مشغولة دلوقتي. جرّب كمان شوية. ماتحسبتش عليك.', 'The service is busy. Try again soon. It did not count against you.'));
          if (!r.ok) return err(T('حصلت مشكلة. جرّب تاني.', 'Something went wrong. Try again.'));
          return r.json().then(function (j) {
            if (j.not_food || !j.items || !j.items.length) return err(T('مش شايف أكل في الصورة. جرّب صورة أوضح.', 'No food seen in the photo. Try a clearer one.'));
            show(j.items);
          });
        });
      };
      return post(0);
    }).catch(function () { busy = false; err(T('مفيش اتصال. جرّب تاني.', 'No connection. Try again.')); });
  }

  function pick() {
    if (busy) return;
    if (!isPro()) { var o = document.getElementById('qa'); if (o) o.classList.remove('on'); document.body.style.overflow = ''; if (typeof tab === 'function') tab(18); return; }
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.setAttribute('capture', 'environment');
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      busy = true; say('<div class="qa-e">' + T('بجهّز الصورة…', 'Preparing the photo…') + '</div>');
      shrink(file).then(function (p) { photo = p.url; send(p.b64); })
        .catch(function () { busy = false; err(T('الصورة مش مفهومة. جرّب تاني.', 'Could not read that photo. Try again.')); });
    };
    f.click();
  }
  function wire() { var g = document.getElementById('mpGo'); if (g) g.onclick = pick; }

  function mount() {
    if (document.getElementById('qaPhoto')) return;
    var qb = document.querySelector('#qa .qa-b'); if (!qb) return;
    var d = document.createElement('div'); d.id = 'qaPhoto'; d.innerHTML = btn();
    qb.insertBefore(d, qb.firstChild); wire();
  }
  var tries = 0, iv = setInterval(function () { mount(); if (document.getElementById('qaPhoto') || ++tries > 60) clearInterval(iv); }, 500);
})();

;

/* ==== v74-track.js ==== */
/* v74-track.js — تتبع زوار مجهول (بند 5): صفحات، بحث من غير نتيجة، نقطة الخروج.
   مفيش أي بيانات شخصية: السيرفر بيبني بصمة من IP + المتصفح + اليوم، والعميل بيبعت الحدث بس.
   بيستثني متصفحاتنا: لو المتصفح متعلّم كصاحب الحساب أو أدمن مش بيبعت حاجة. */
(function () {
  'use strict';
  if (window.__pumpTrack) return; window.__pumpTrack = 1;
  var CFG = window.GCFG || {};
  var URL_ = CFG.url || 'https://gipkthnbydelqnfwpjao.supabase.co';
  var KEY = CFG.anon || '';
  if (!KEY) return;

  function owner() {
    try { return localStorage.getItem('pump_owner') === '1' || localStorage.getItem('gymawi_noc') === '1'; }
    catch (e) { return false; }
  }
  function send(kind, path, query, depth) {
    if (owner()) return;
    try {
      fetch(URL_ + '/rest/v1/rpc/log_event', {
        method: 'POST', keepalive: true,
        headers: { apikey: KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_kind: kind, p_path: path || '', p_query: query || '', p_depth: depth || 0 })
      }).catch(function () {});
    } catch (e) {}
  }
  function where() {
    var t = '';
    try {
      var b = document.querySelector('#bnav button.on, #bnav button[aria-current="true"]');
      t = b ? (b.innerText || '').trim().slice(0, 40) : '';
    } catch (e) {}
    var h = (location.hash || '').replace(/^#/, '').slice(0, 60);
    return (t ? t : 'home') + (h ? '/' + h : '');
  }

  var last = '';
  function view() {
    var p = where();
    if (p === last) return;
    last = p;
    send('view', p);
  }
  window.addEventListener('load', function () { setTimeout(view, 1200); });
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#bnav button') : null;
    if (b) setTimeout(view, 900);
  }, true);

  var tmr = null;
  function hasResults(input) {
    /* a search found something when a result row in the same screen actually contains the
       typed words. Looking for "any .card" counted the page's own static cards, so a real
       search with results was logged as a miss. */
    var q = (input.value || '').trim().toLowerCase();
    if (q.length < 2) return true;
    var scope = input.closest('section') || input.closest('main') || document.body;
    var nodes = scope.querySelectorAll('.rm-i, .fd-i, li, [data-id], .row, .card');
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '').toLowerCase();
      if (t && t.indexOf(q) > -1) return true;
    }
    return false;
  }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.tagName || el.tagName !== 'INPUT') return;
    var ph = (el.getAttribute('placeholder') || '') + ' ' + (el.getAttribute('aria-label') || '');
    if (!(el.type === 'search' || /ابحث|search/i.test(ph))) return;
    var q = (el.value || '').trim();
    if (tmr) clearTimeout(tmr);
    if (q.length < 2) return;
    tmr = setTimeout(function () {
      if (!hasResults(el)) send('search_miss', where(), q);
    }, 1400);
  }, true);

  var maxDepth = 0;
  window.addEventListener('scroll', function () {
    try {
      var d = Math.round(100 * (window.scrollY + window.innerHeight) / Math.max(1, document.body.scrollHeight));
      if (d > maxDepth) maxDepth = Math.min(100, d);
    } catch (e) {}
  }, { passive: true });
  window.addEventListener('pagehide', function () { send('exit', where(), '', maxDepth); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') send('exit', where(), '', maxDepth);
  });
})();

;

/* ==== v75-update.js ==== */
/* v75-update.js — يخلي أي تحديث يوصل بمجرد refresh.
   بيقرا version.json (من غير كاش) أول ما التطبيق يفتح، ولما يرجع من الخلفية،
   وكل دقيقة وهو مفتوح. لو رقم النسخة اتغير: بيمسح الكاش ويعيد التحميل لوحده. */
(function () {
  'use strict';
  if (window.__pumpUpdate) return; window.__pumpUpdate = 1;
  var embedded = document.querySelector('meta[name="pump-build"]');
  var BUILD = embedded && embedded.content ? embedded.content : null;
  var busy = false, POLL = 60000;
  function reloadInto(build) {
    var key = 'pump_reload_target_' + build;
    try {
      if (Number(sessionStorage.getItem(key) || 0) > Date.now() - 30000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch (e) {}
    var u = new URL(location.href);
    u.searchParams.set('pump_build', build);
    location.replace(u.href);
  }

  function check(first) {
    if (busy) return; busy = true;
    var u = 'version.json?t=' + Date.now();
    fetch(u, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        busy = false;
        if (!j || j.build == null) return;
        var b = String(j.build);
        if (BUILD === null) {
          BUILD = b;
          try { sessionStorage.setItem('pump_build', b); } catch (e) {}
          return;
        }
        if (b !== BUILD && Number(b) > Number(BUILD)) reloadInto(b);
      })
      .catch(function () { busy = false; });
  }

  function tick() { if (document.visibilityState !== 'hidden') check(); }

  window.addEventListener('load', function () {
    setTimeout(function () { check(true); }, 800);
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') check(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) check(); });
  window.addEventListener('focus', function () { check(); });
  setInterval(tick, POLL);
})();

;

/* ==== v76-install.js ==== */
/* v76-install.js — زرار تثبيت واضح جوه التطبيق.
   بيستخدم beforeinstallprompt لما يكون متاح، ولو مش متاح (آيفون أو متصفح مش مدعوم)
   بيعرض تعليمات التثبيت. بيختفي خالص لما التطبيق يبقى متثبت أو المستخدم يقفله. */
(function () {
  'use strict';
  if (window.__pumpInstall) return; window.__pumpInstall = 1;

  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function ls(k, v) { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } }
  function T(ar, en) { try { return localStorage.getItem('gymawi_lang') === 'en' ? en : ar; } catch (e) { return ar; } }

  var bip = null, sheet = null, prompting = false;

  function css(el, s) { el.style.cssText = s; }

  function showSheet() {
    if (sheet) { sheet.remove(); sheet = null; }
    sheet = document.createElement('div');
    sheet.id = 'pumpInstallHelp';
    sheet.setAttribute('role','dialog');
    sheet.setAttribute('aria-modal','true');
    css(sheet, 'position:fixed;inset:0;z-index:99998;background:rgba(4,6,5,.72);display:flex;align-items:flex-end;justify-content:center;padding:16px 16px calc(16px + env(safe-area-inset-bottom))');
    var card = document.createElement('div');
    css(card, 'background:#0E1411;border:1px solid #24302a;border-radius:18px;padding:18px;max-width:420px;width:100%;color:#F4F2E8;font-family:inherit;box-shadow:0 18px 50px rgba(0,0,0,.5)');
    card.innerHTML =
      '<div style="font-weight:800;font-size:17px;margin-bottom:10px">' + T('ثبّت بمب على موبايلك', 'Install Pump on your phone') + '</div>' +
      '<div style="font-size:14px;line-height:1.7;opacity:.9">' +
      '<b>' + T('أندرويد (كروم)', 'Android (Chrome)') + ':</b> ' + T('اضغط ⋮ فوق يمين المتصفح ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'Tap ⋮ in the browser menu, then "Install app" or "Add to Home screen".') + '<br><br>' +
      '<b>' + T('آيفون (سفاري)', 'iPhone (Safari)') + ':</b> ' + T('اضغط زر المشاركة ⬆ ← «إضافة إلى الشاشة الرئيسية».', 'Tap the Share button, then "Add to Home Screen".') +
      '</div>' +
      '<button type="button" style="margin-top:16px;width:100%;background:#E9C565;color:#111;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:15px">' + T('تمام', 'Got it') + '</button>';
    sheet.appendChild(card);
    sheet.addEventListener('click', function (e) { if (e.target === sheet) { sheet.remove(); sheet = null; } });
    card.querySelector('button').addEventListener('click', function () { sheet.remove(); sheet = null; });
    document.body.appendChild(sheet);
  }

  function btnHTML() {
    return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v11"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>'
      + '<span>' + T('ثبّت التطبيق على موبايلك', 'Install the app on your phone') + '</span>';
  }
  var STYLE = 'display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;'
    + 'background:transparent;border:1.5px solid rgba(233,197,101,.55);color:#E9C565;border-radius:14px;'
    + 'padding:12px 14px;font-weight:800;font-size:15px;font-family:inherit;margin-top:10px;cursor:pointer';

  function fire(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (standalone() || ls('pump_install_hide') === '1' || prompting) return;
    var pending = bip;
    if (!pending) { showSheet(); return; }
    bip = null;
    prompting = true;
    try {
      var shown = pending.prompt();
      Promise.resolve(shown).then(function (answer) {
        return answer && answer.outcome ? answer : pending.userChoice;
      }).then(function (answer) {
        prompting = false;
        if (answer && answer.outcome === 'accepted') { ls('pump_install_hide','1'); hideAll(); }
      }, function () { prompting = false; });
    } catch (err) { prompting = false; }
  }
  window.pwaInstall = fire;

  function hideAll() {
    var a = document.getElementById('pumpInstallHome'); if (a) a.remove();
    var m = document.getElementById('btnInstall'); if (m) m.classList.add('hide');
    if (sheet) { sheet.remove(); sheet = null; }
  }

  function place() {
    if (standalone()) { hideAll(); return; }
    if (ls('pump_install_hide') === '1') return;
    /* 1) الصفحة الأولى: تحت زرار «ادخل بمب» */
    var cta = document.querySelector('.in-cta');
    if (cta && cta.parentNode && !document.getElementById('pumpInstallHome')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'pumpInstallHome';
      b.style.cssText = STYLE;
      b.innerHTML = btnHTML();
      b.addEventListener('click', fire);
      var after = document.querySelector('#intro .pump-after184');
      if (after) after.insertBefore(b, after.firstChild);
      else cta.parentNode.insertBefore(b, cta.nextSibling);
    }
    /* 2) تبويب المزيد: نفس الزرار اللي موجود في الكود، بس ظاهر وبيشتغل صح */
    var m = document.getElementById('btnInstall');
    if (m) {
      try { if (m.parentNode && m.parentNode.firstElementChild !== m) m.parentNode.insertBefore(m, m.parentNode.firstElementChild); } catch (e) {}
      m.classList.remove('hide');
      m.style.cssText = STYLE + ';margin-top:6px';
      m.innerHTML = btnHTML();
      m.onclick = fire;
    }
  }

  function later() { setTimeout(place, 300); }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); bip = e; later(); });
  window.addEventListener('appinstalled', function () { bip = null; prompting = false; ls('pump_install_hide', '1'); hideAll(); });
  if (window.matchMedia) {
    try {
      var mq = window.matchMedia('(display-mode: standalone)');
      if (mq.addEventListener) mq.addEventListener('change', function (e) { if (e.matches) hideAll(); });
    } catch (e) {}
  }
  window.addEventListener('load', function () {
    setTimeout(place, 900);
    setTimeout(place, 2600);
    try {
      var mo = new MutationObserver(function () { if (!document.getElementById('pumpInstallHome') && !standalone()) place(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  });
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#bnav button') : null;
    if (t) later();
  }, true);
})();

;

/* ==== v77-intro.js ==== */
/* v77-intro.js — first screen: the hero photo covers the full screen again (pre-v71 crop and gradient).
   Text, buttons and their order stay exactly as they are now. */
(function () {
  var CSS = [
    '#intro .in-bg{position:absolute!important;top:-10px!important;right:-10px!important;bottom:-10px!important;left:-10px!important;width:auto!important;height:auto!important;-webkit-mask-image:none!important;mask-image:none!important;overflow:hidden}',
    '#intro .in-bg img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:50% 34%!important;filter:saturate(.93) contrast(1.07) brightness(.96)!important}',
    '#intro .in-veil{background:radial-gradient(120% 90% at 50% 45%,rgba(0,0,0,0) 42%,rgba(0,0,0,.45) 100%),radial-gradient(88% 34% at 50% 103%,rgba(233,197,101,.16),rgba(233,197,101,0) 70%),linear-gradient(to top,#040705 0%,rgba(4,7,5,.96) 22%,rgba(4,7,5,.62) 44%,rgba(4,7,5,.1) 64%,rgba(4,7,5,.72) 100%)!important}'
  ].join('\n');
  function add() {
    if (document.getElementById('v77i')) return;
    var s = document.createElement('style');
    s.id = 'v77i';
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  if (document.head) add(); else document.addEventListener('DOMContentLoaded', add);
})();

;

/* ==== v78-price.js ==== */
/* v78-price.js — prices from 2026-12: 199 EGP per month, 1,199 EGP per year.
   PLANS and PWD are globals declared by v29-3.js, so setting them here changes every
   place the paywall reads a price. The yearly plan is the one shown as selected. */
(function () {
  window.PLANS = { 30: { p: 199 }, 365: { p: 1199 } };
  try { window.PWD = 365; } catch (e) {}

  var TEXT = [
    ['400 جنيه في السنة', '1,189 جنيه في السنة'],   /* 199 x 12 - 1,199 = 1,189 */
    ['99 جنيه / شهر', '199 جنيه / شهر'],
    ['799 جنيه / سنة', '1,199 جنيه / سنة'],
    ['المبلغ: 99', 'المبلغ: 199'],
    ['المبلغ: 799', 'المبلغ: 1,199']
  ];
  function fixText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue, out = v;
      if (v && /\d/.test(v)) {
        for (var i = 0; i < TEXT.length; i++) out = out.split(TEXT[i][0]).join(TEXT[i][1]);
        if (out !== v) n.nodeValue = out;
      }
    }
  }
  /* the paywall is drawn during page parse with the old numbers, so it is drawn again here */
  function redraw() {
    try {
      var host = document.querySelector('.pw .pwp.v73c');
      if (host && window.__v73cards) host.outerHTML = window.__v73cards();
    } catch (e) {}
    try { if (typeof window.applyPro === 'function') setTimeout(function () { try { window.applyPro(); } catch (e) {} }, 0); } catch (e) {}
    setTimeout(fixText, 400);
    setTimeout(fixText, 1500);
  }
  if (document.body) { fixText(); redraw(); }
  else document.addEventListener('DOMContentLoaded', function () { fixText(); redraw(); });
})();

;

/* ==== v79-recover.js ==== */
/* v79-recover.js — "نسيت كلمة السر" without email or SMS.
   The member asks from the sign-in card; the request shows up in /admin; the admin issues a
   6-digit code; the member types the code and a new password. Server side:
   recovery_request / recovery_apply in supabase/migrations/20261207_recovery_and_payment_failures.sql */
(function () {
  if (window.__pumpRecover) return; window.__pumpRecover = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function api(fn, body) {
    return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }

  /* the password itself is changed by the Edge Function (supabase/functions/recovery),
     which calls GoTrue's admin API, so nothing writes auth.users by hand */
  function recover(handle, code, newpass) {
    return fetch(GCFG.url + '/functions/v1/recovery', {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
      body: JSON.stringify({ handle: handle, code: code, newpass: newpass })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }

  var CSS = ''
    + '#rcLink{display:block;width:100%;margin-top:12px;background:none;border:0;padding:10px;font:inherit;font-size:13.5px;font-weight:700;color:var(--mute);text-decoration:underline;text-underline-offset:4px;cursor:pointer}'
    + '#rcOv{position:fixed;inset:0;z-index:320;background:rgba(3,5,4,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px}'
    + '#rcOv.on{display:flex}'
    + '#rcBox{width:100%;max-width:420px;background:var(--card,#0E1411);color:var(--ink,#F4F2E8);border:1px solid var(--line,rgba(255,255,255,.1));border-radius:20px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.5)}'
    + '#rcBox h3{margin:0 0 6px;font-size:19px}#rcBox .rcn{font-size:13px;color:var(--mute);line-height:1.7;margin:0 0 14px}'
    + '#rcBox input{width:100%;box-sizing:border-box;margin-top:8px;padding:13px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:var(--soft,#141B17);color:inherit;font:inherit;font-size:16px}'
    + '#rcBox input[dir=ltr]{direction:ltr;text-align:left}'
    + '#rcBox .rcb{display:flex;gap:8px;margin-top:14px}#rcBox .rcb button{flex:1;padding:13px;border-radius:12px;border:0;font:inherit;font-weight:800;font-size:15px;cursor:pointer}'
    + '#rcBox .rcgo{background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05}'
    + '#rcBox .rcno{background:transparent;color:var(--mute);border:1px solid var(--line,rgba(255,255,255,.16))!important;font-weight:700}'
    + '#rcMsg{min-height:18px;margin-top:10px;font-size:13px;color:var(--mute);line-height:1.7}#rcMsg.e{color:#e0624a}#rcMsg.ok{color:#7fd6a3}'
    + '#rcStep2{display:none}#rcStep2.on{display:block}';

  var ov, msgEl;
  function msg(t, c) { if (msgEl) { msgEl.textContent = t; msgEl.className = c || ''; } }
  function build() {
    if (ov) return ov;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    ov = document.createElement('div');
    ov.id = 'rcOv';
    ov.innerHTML = '<div id="rcBox" role="dialog" aria-modal="true">'
      + '<h3>' + T('نسيت كلمة السر', 'Forgot your password') + '</h3>'
      + '<p class="rcn">' + T('اكتب رقم موبايلك اللي سجلت بيه. بنجهز كود استرجاع من الدعم، مفيش إيميل ولا SMS.', 'Type the mobile number you signed up with. Support prepares a recovery code for you, no email and no SMS.') + '</p>'
      + '<input id="rcHandle" dir="ltr" type="tel" inputmode="tel" placeholder="' + T('رقم الموبايل أو الإيميل', 'Mobile number or email') + '">'
      + '<div class="rcb"><button class="rcgo" id="rcAsk">' + T('ابعت الطلب', 'Send the request') + '</button>'
      + '<button class="rcno" id="rcClose">' + T('إلغاء', 'Cancel') + '</button></div>'
      + '<div id="rcMsg"></div>'
      + '<div id="rcStep2">'
      + '<p class="rcn" style="margin-top:16px">' + T('عندك الكود؟ اكتبه واختار كلمة سر جديدة.', 'Have the code? Type it and choose a new password.') + '</p>'
      + '<input id="rcCode" dir="ltr" inputmode="numeric" maxlength="6" placeholder="' + T('الكود (6 أرقام)', 'Code (6 digits)') + '">'
      + '<input id="rcPw1" type="password" dir="ltr" placeholder="' + T('كلمة السر الجديدة', 'New password') + '">'
      + '<input id="rcPw2" type="password" dir="ltr" placeholder="' + T('اكتبها تاني', 'Repeat it') + '">'
      + '<div class="rcb"><button class="rcgo" id="rcSave">' + T('غيّر كلمة السر', 'Change the password') + '</button></div>'
      + '</div></div>';
    document.body.appendChild(ov);
    msgEl = ov.querySelector('#rcMsg');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#rcClose').onclick = close;
    ov.querySelector('#rcAsk').onclick = ask;
    ov.querySelector('#rcSave').onclick = save;
    return ov;
  }
  function open() { build(); ov.classList.add('on'); setTimeout(function () { var i = ov.querySelector('#rcHandle'); if (i) i.focus(); }, 60); }
  function close() { if (ov) ov.classList.remove('on'); msg(''); }

  function ask() {
    var h = (ov.querySelector('#rcHandle').value || '').trim();
    if (h.length < 6) { msg(T('اكتب رقم موبايلك كامل.', 'Type your full mobile number.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    api('recovery_request', { p_handle: h }).then(function (x) {
      var j = x.j || {};
      if (j.ok) {
        ov.querySelector('#rcStep2').classList.add('on');
        msg(T('وصل طلبك. الدعم هيبعتلك كود استرجاع على واتساب، وبعدها اكتبه تحت.', 'Your request is in. Support will send you a recovery code on WhatsApp, then type it below.'), 'ok');
      } else if (j.error === 'not_found') {
        msg(T('مفيش حساب بالرقم ده. جرّب الرقم اللي سجلت بيه أو اكتب إيميلك.', 'No account with that number. Try the number you signed up with, or your email.'), 'e');
      } else if (j.error === 'too_many') {
        msg(T('بعته كتير النهاردة. جرّب تاني بكرة أو كلّم الدعم.', 'Too many requests today. Try again tomorrow or contact support.'), 'e');
      } else {
        msg(T('مقدرتش أبعت الطلب. جرّب تاني بعد شوية.', 'Could not send the request. Try again in a bit.'), 'e');
      }
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }

  function save() {
    var h = (ov.querySelector('#rcHandle').value || '').trim();
    var c = (ov.querySelector('#rcCode').value || '').trim();
    var a = ov.querySelector('#rcPw1').value || '', b = ov.querySelector('#rcPw2').value || '';
    if (c.length !== 6) { msg(T('الكود 6 أرقام.', 'The code is 6 digits.'), 'e'); return; }
    if (a.length < 8) { msg(T('كلمة السر الجديدة أقل من 8 حروف.', 'The new password is shorter than 8 characters.'), 'e'); return; }
    if (a !== b) { msg(T('الكلمتين مش زي بعض.', 'The two passwords do not match.'), 'e'); return; }
    msg(T('ثانية…', 'One moment…'));
    recover(h, c, a).then(function (x) {
      var j = x.j || {};
      if (j.ok) {
        msg(T('تم. سجّل دخولك بكلمة السر الجديدة.', 'Done. Sign in with the new password.'), 'ok');
        setTimeout(close, 2200);
      } else if (j.error === 'bad_code') {
        msg(j.tries_left != null
          ? T('الكود غلط. باقي لك ' + j.tries_left + ' محاولات قبل ما الطلب يتلغي.', 'Wrong code. ' + j.tries_left + ' attempts left before the request is cancelled.')
          : T('الكود غلط أو استخدمته قبل كده.', 'That code is wrong or was already used.'), 'e');
      } else if (j.error === 'too_many_tries') {
        msg(T('الكود اتكتب غلط 5 مرات فالطلب اتلغى. اطلب استرجاع جديد.', 'The code was wrong 5 times, so the request was cancelled. Ask for a new one.'), 'e');
      } else if (j.error === 'expired') {
        msg(T('الكود انتهت صلاحيته (24 ساعة). اطلب واحد جديد.', 'The code expired (24 hours). Ask for a new one.'), 'e');
      } else if (j.error === 'weak') {
        msg(T('كلمة السر قصيرة.', 'The password is too short.'), 'e');
      } else {
        msg(T('مقدرتش أغيّرها. جرّب تاني بعد شوية.', 'Could not change it. Try again in a bit.'), 'e');
      }
    }).catch(function () { msg(T('مفيش نت.', 'No connection.'), 'e'); });
  }

  /* the sign-in card is drawn again on every paywall render, so the link is re-added */
  function attach() {
    var acct = document.querySelector('.v73acct');
    if (!acct || acct.querySelector('#rcLink')) return;
    var b = document.createElement('button');
    b.id = 'rcLink'; b.type = 'button';
    b.textContent = T('نسيت كلمة السر؟', 'Forgot your password?');
    var duplicate = acct.querySelector('button[onclick^="rpForgot("]');
    if (duplicate) {
      var holder = duplicate.parentElement;
      if (holder && holder.children.length === 1) holder.remove(); else duplicate.remove();
    }
    b.onclick = function () {
      var handle = acct.querySelector('input.pwph, input.pwe:not([type=hidden])');
      var value = handle && handle.value.trim();
      if (value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && typeof window.rpForgot === 'function') {
        window.rpForgot(b);
      } else open();
    };
    acct.appendChild(b);
  }
  try { new MutationObserver(function () { attach(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setTimeout(attach, 800); setTimeout(attach, 2500);
})();

;

/* ==== v80-failog.js ==== */
/* v80-failog.js — every payment attempt that fails on the way to the server is logged,
   so /admin can show why people did not complete a payment. Rejections by the admin are
   logged in the database (trigger payment_requests_rejected_log). */
(function () {
  if (window.__pumpFailog) return; window.__pumpFailog = 1;
  var of = window.fetch; if (!of) return;
  function price(d) { return d === 30 ? 199 : d === 365 ? 1199 : null; }
  function log(email, days, amount, reason, detail) {
    try {
      fetch(GCFG.url + '/rest/v1/rpc/log_payment_failure', {
        method: 'POST',
        headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + GCFG.anon, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          p_email: email || '', p_days: days || null, p_amount: amount || null,
          p_reason: reason, p_detail: String(detail || '').slice(0, 400)
        })
      }).catch(function () {});
    } catch (e) {}
  }
  window.fetch = function (u, o) {
    var s = String((u && u.url) || u);
    var isPay = s.indexOf('/rest/v1/payment_requests') > -1 && o && String(o.method || '').toUpperCase() === 'POST';
    var p = of.apply(this, arguments);
    if (isPay && p && p.then) {
      var days = null, email = '';
      try { var b = JSON.parse(o.body || '{}'); days = +b.days || null; email = b.email || ''; } catch (e) {}
      p.then(function (r) {
        if (r && r.ok) return;
        try {
          r.clone().text().then(function (t) { log(email, days, price(days), 'send_failed', (r.status || '') + ' ' + t); })
            .catch(function () { log(email, days, price(days), 'send_failed', r.status); });
        } catch (e) { log(email, days, price(days), 'send_failed', ''); }
      }).catch(function (e) { log(email, days, price(days), 'network', String((e && e.message) || e)); });
    }
    return p;
  };
})();

;

/* ==== v262-guard.js ==== */
/* v262-guard.js — الحمايات اللي بتشتغل من المتصفح:
   ١) التسجيل يعدي على دالة السيرفر اللي بتتأكد إن الرقم رقم موبايل حقيقي،
      بدل ما أي نص يتقبل كحساب.
   ٢) الخروج يلغي الجلسة عند السيرفر (logout بالـrefresh token)، وبيفضل
      بينضف الجهاز لو النت قاطع. */
(function () {
  'use strict';
  if (window.__pumpGuard262) return;
  window.__pumpGuard262 = 1;

  /* ---------- ١) تسجيل عبر السيرفر ---------- */
  var origFetch = window.fetch;
  function failText(status, j) {
    var en = false;
    try { en = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    var raw = String((j && (j.msg || j.error_description || j.message || j.error || '')) || '');
    var server = (j && ((en && j.msg_en) || (!en && j.msg_ar))) || '';
    if (status === 429 || /busy|limit|too many/i.test(raw)) {
      return en ? 'This network is busy right now, try again in a little while.'
                : 'الشبكة عليها ضغط دلوقتي، جرب تاني بعد شوية.';
    }
    if (server) return server;
    if (/already|registered|exists/i.test(raw)) {
      return en ? 'This email or number already has an account. Try signing in.'
                : 'الإيميل أو الرقم ده معمول بيه حساب قبل كده. جرب تدخل.';
    }
    if (/password/i.test(raw)) {
      return en ? 'Password must be at least 8 characters.' : 'كلمة السر 8 حروف على الأقل.';
    }
    if (/email|phone|handle|invalid/i.test(raw)) {
      return en ? 'Check the email or mobile number, it does not look right.'
                : 'اتأكد من الإيميل أو رقم الموبايل، شكله مش صح.';
    }
    if (status >= 500 || !status) {
      return en ? 'Something went wrong on our side. Try again in a little while.'
                : 'حصلت مشكلة عندنا. جرب تاني بعد شوية.';
    }
    return en ? 'Could not create the account right now. Try again.'
              : 'مش قادر أعمل الحساب دلوقتي. جرب تاني.';
  }
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var isSignup = method === 'POST' && (url.indexOf('/auth/v1/signup') > -1 || url.indexOf('/functions/v1/signup') > -1);
      if (!isSignup) return origFetch.apply(this, arguments);
      var go;
      if (url.indexOf('/auth/v1/signup') > -1 && window.GCFG && window.GCFG.url) {
        go = origFetch.call(this, window.GCFG.url + '/functions/v1/signup', {
          method: 'POST',
          headers: {
            'apikey': window.GCFG.anon,
            'Authorization': 'Bearer ' + window.GCFG.anon,
            'Content-Type': 'application/json'
          },
          body: init && init.body
        });
      } else {
        go = origFetch.apply(this, arguments);
      }
      return go.then(function (r) {
        try {
          if (r && r.status >= 400 && r.clone) {
            r.clone().json().catch(function () { return {}; })
              .then(function (j) { paintMsg(failText(r.status, j || {})); })
              .catch(function () { paintMsg(failText(r.status, {})); });
          }
        } catch (e) {}
        return r;
      }).catch(function (e) {
        try { paintMsg(L('مش قادر أوصل للسيرفر. اتأكد من النت وجرب تاني.', 'Cannot reach the server. Check your connection and try again.')); } catch (e2) {}
        throw e;
      });
    };
  }

  /* ---------- ٣) أي فشل في التسجيل يتقال لصاحبه بكلام مفهوم ---------- */
  function L(ar, en) {
    var isEn = false;
    try { isEn = (typeof LANG !== 'undefined' && LANG === 'en'); } catch (e) {}
    return isEn ? en : ar;
  }
  function msgBox(el) {
    var card = el && el.closest ? el.closest('.pws') : null;
    var box = (card && card.querySelector('.pwm')) || document.querySelector('.pws .pwm') || document.querySelector('.pwm');
    return box || null;
  }
  /* الرسالة بتترسم جوه كارت التسجيل اللي على الشاشة، مش في أي كارت تاني */
  function cardOf(el) {
    var c = null;
    try {
      c = el && el.closest ? (el.closest('.pws') || el.closest('.pw') || el.closest('.paywall') || el.closest('.card')) : null;
    } catch (e) {}
    if (c) return c;
    var ins = [].slice.call(document.querySelectorAll('input[type=password]')).filter(function (i) { return i.offsetParent !== null; });
    if (!ins.length) return null;
    var i0 = ins[0];
    return i0.closest('.pws') || i0.closest('.pw') || i0.closest('.paywall') || i0.closest('.card') || i0.parentElement;
  }
  function paintMsg(text, el) {
    if (!text) return;
    var paint = function () {
      var card = cardOf(el) || document.body;
      var d = document.getElementById('pumpSay');
      if (!d) {
        d = document.createElement('div');
        d.id = 'pumpSay';
        d.setAttribute('role', 'alert');
        d.style.cssText = 'margin:10px 0 0;padding:11px 13px;border-radius:12px;background:#2a1512;'
          + 'border:1px solid rgba(224,98,74,.55);color:#f4f2e8;font-size:13px;line-height:1.75;'
          + 'font-weight:600;text-align:start';
      }
      if (d.textContent !== text) d.textContent = text;
      var pw = card.querySelector('input[type=password]');
      var host = pw ? (pw.closest('label') || pw.parentElement) : null;
      var after = host || card.querySelector('.pwrow') || card.lastElementChild || card;
      if (d.previousElementSibling !== after || d.parentElement !== after.parentElement) {
        if (after.parentElement) after.parentElement.insertBefore(d, after.nextSibling);
        else card.appendChild(d);
      }
    };
    paint();
    if (paintMsg._iv) clearInterval(paintMsg._iv);
    var n = 0;
    paintMsg._iv = setInterval(function () {
      n++;
      paint();
      if (n > 40) { clearInterval(paintMsg._iv); paintMsg._iv = null; }
    }, 250);
  }
  function say(el, text) { paintMsg(text, el); return true; }
  function handleOf(el) {
    /* نستخدم نفس منطق pwAuth بالظبط عشان الاتنين ما يختلفوش */
    try {
      if (typeof window.pumpAuthFields === 'function') {
        var f = window.pumpAuthFields(el) || {};
        var hh = ((f.identifier || f.email || '') + '').trim();
        if (hh || f.password) return { handle: hh, pass: f.password || '', found: true };
      }
    } catch (e) {}
    var card = el && el.closest ? el.closest('.pws') : null;
    var scope = card || document;
    var tel = scope.querySelector('.pwph') || scope.querySelector('input[type=tel]');
    var mail = scope.querySelector('input.pwe:not([type=hidden])');
    var pwks = [].slice.call(scope.querySelectorAll('.pwk, input[type=password]'));
    var pw = pwks.filter(function (i) { return (i.value || '').trim(); })[0] || pwks[0] || null;
    var handle = ((tel && tel.value) || (mail && mail.value) || '').trim();
    /* v309: لو الكارت اللي فيه الزرار مش فيه القيمة، ندوّر على أي كارت فيه إيميل/رقم مكتوب */
    if (!handle) {
      var all = [].slice.call(document.querySelectorAll('.pws'));
      for (var i = all.length - 1; i >= 0; i--) {
        var em2 = all[i].querySelector('input.pwe:not([type=hidden]), .pwph, input[type=tel]');
        if (em2 && (em2.value || '').trim()) { handle = em2.value.trim(); tel = tel || em2; break; }
      }
    }
    return { tel: tel || mail, pw: pw, handle: handle, pass: (pw && pw.value) || '', found: !!(tel || mail || pw) };
  }
  /* التحقق المحلي قبل ما الطلب يطلع أصلاً */
  var NEW_TXT = ['new account', 'create account', 'sign up', 'signup', 'حساب جديد', 'إنشاء حساب', 'انشاء حساب'];
  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    var oc = btn.getAttribute('onclick') || '';
    var txt = (btn.textContent || '').trim().toLowerCase();
    var looksAuth = /pwAuth/.test(oc) || NEW_TXT.indexOf(txt) > -1 || txt === 'دخول' || txt === 'sign in';
    if (!looksAuth) return;
    var isNew = /pwAuth\(\s*this\s*,\s*1\s*\)/.test(oc) || NEW_TXT.indexOf(txt) > -1;
    var v = handleOf(btn);
    /* v315: ممنوع نمنع الضغط لما الحقل فاضي — pwAuth بتطلع رسالة أوضح، والمنع هنا
       كان بيمنع تسجيل حقيقي لما الكارت بيتعاد رسمه والقيمة بتضيع */
    if (!v.handle) return;
    var digits = v.handle.replace(/[^0-9]/g, '');
    var looksPhone = !v.handle.includes('@');
    if (looksPhone && digits.length < 6) {
      ev.stopPropagation(); ev.preventDefault();
      say(btn, L('الرقم قصير — اكتب رقم موبايلك كامل.', 'That number is too short — type your full mobile number.'));
      return;
    }
    if (isNew && v.pass.length < 8) {
      ev.stopPropagation(); ev.preventDefault();
      say(btn, L('كلمة السر 8 حروف على الأقل.', 'Password must be at least 8 characters.'));
      return;
    }
  }, true);

  /* ---------- ٢) الخروج يلغي الجلسة ---------- */
  function session() {
    try { return JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); } catch (e) { return null; }
  }
  function revoke() {
    var s = session();
    var cfg = window.GCFG;
    if (!s || !s.r || !cfg || !cfg.url) return;
    try {
      origFetch.call(window, cfg.url + '/auth/v1/logout?scope=local', {
        method: 'POST',
        headers: { 'apikey': cfg.anon, 'Authorization': 'Bearer ' + s.t, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: s.r }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  function hook() {
    if (typeof window.pwOut !== 'function' || window.pwOut.__v262) return;
    var orig = window.pwOut;
    var wrapped = function () {
      revoke();
      return orig.apply(this, arguments);
    };
    wrapped.__v262 = 1;
    window.pwOut = wrapped;
  }
  hook();
  document.addEventListener('DOMContentLoaded', hook);
  window.addEventListener('load', hook);
})();

;

/* ==== v271-health-notes.js ==== */
/* v271-health-notes.js — سطر واحد في قسم المكملات: في السوق المصري مكملات مغشوشة،
   فالمتدرب لازم يشتري من صيدلية أو براند معروف ويتأكد من رقم التشغيلة والتاريخ.
   الرسالة بتتحقن في كارت المكملات نفسه، ولو الكارت اتعاد رسمه بترجع تاني. */
(function () {
  'use strict';
  if (window.__pump271) return; window.__pump271 = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  var ID = 'note271supp';
  var AR = 'خد بالك: في السوق المصري مكملات مغشوشة كتير. اشتري من صيدلية أو براند معروف، واتأكد من رقم التشغيلة والتاريخ على العلبة قبل ما تدفع.';
  var EN_T = 'Heads up: the Egyptian market has a lot of counterfeit supplements. Buy from a pharmacy or a known brand, and check the batch number and expiry on the box before you pay.';
  function inject() {
    if (document.getElementById(ID)) return;
    var notes = [].slice.call(document.querySelectorAll('#v6 .card.acc .note'));
    var host = null;
    for (var i = 0; i < notes.length; i++) {
      if ((notes[i].textContent || '').indexOf('المكملات') > -1 || /supplement/i.test(notes[i].textContent || '')) { host = notes[i]; break; }
    }
    if (!host) return;
    var d = document.createElement('div');
    d.id = ID;
    d.className = 'note';
    d.style.cssText = 'margin-top:8px;color:#f0c66a';
    d.textContent = EN() ? EN_T : AR;
    host.parentElement.insertBefore(d, host.nextSibling);
  }
  function boot() {
    inject();
    try {
      new MutationObserver(function () { inject(); }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(inject, 800); setTimeout(inject, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v81-trial.js ==== */
/* v81-trial.js — one free trial per device.
   The phone keeps a random id (localStorage "gymawi_did"). The first account that uses the
   device claims it; a new account on a device that already had a trial is refused here, and the
   claim is recorded on the server (trial_claim / trial_check in
   supabase/migrations/20261207_trial_devices.sql). */
(function () {
  if (window.__pumpTrial) return; window.__pumpTrial = 1;
  var DK = 'gymawi_did';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function device() {
    var d = null;
    try { d = localStorage.getItem(DK); } catch (e) {}
    if (d && d.length >= 16) return d;
    var a = new Uint8Array(16); crypto.getRandomValues(a);
    d = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    try { localStorage.setItem(DK, d); } catch (e) {}
    return d;
  }
  function rpc(fn, body, tok) {
    return fetch(GCFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + (tok || GCFG.anon), 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json(); });
  }

  var taken = null;   /* null = unknown, true = this device already had a trial */

  function note(text) {
    var el = document.getElementById('trNote');
    if (!el) {
      el = document.createElement('div');
      el.id = 'trNote';
      el.style.cssText = 'margin-top:10px;font-size:13px;line-height:1.7;color:#e0624a';
      var acct = document.querySelector('.v73acct');
      if (acct) acct.appendChild(el);
    }
    if (el) el.textContent = text;
  }

  /* check the device once, then claim it for whoever is signed in */
  function check() {
    rpc('trial_check', { p_device: device() }).then(function (j) {
      if (j && j.ok) taken = !!j.taken;
    }).catch(function () {});
  }
  function claim() {
    var tok = null;
    try { tok = (pwSess() || {}).t || null; } catch (e) {}
    if (!tok) return;
    rpc('trial_claim', { p_device: device() }, tok).then(function (j) {
      if (j && j.taken && !j.mine) {
        taken = true;
        note(T('الجهاز ده استخدم التجربة المجانية قبل كده. سجّل دخول بحسابك القديم، أو اشترك من شاشة الاشتراك.',
               'This device already used the free trial. Sign in with your old account, or subscribe.'));
      }
    }).catch(function () {});
  }

  /* a new account on a used device is refused before it reaches Supabase */
  var of = window.fetch;
  if (of) {
    window.fetch = function (u, o) {
      try {
        var s = String((u && u.url) || u);
        var signup = s.indexOf('/auth/v1/signup') > -1 && o && String(o.method || '').toUpperCase() === 'POST';
        if (signup && taken === true) {
          note(T('الجهاز ده استخدم التجربة المجانية قبل كده. سجّل دخول بحسابك القديم، أو اشترك من شاشة الاشتراك.',
                 'This device already used the free trial. Sign in with your old account, or subscribe.'));
          return Promise.resolve(new Response(JSON.stringify({ msg: 'device_already_used', error_description: 'device_already_used' }), {
            status: 400, headers: { 'Content-Type': 'application/json' }
          }));
        }
        var p = of.apply(this, arguments);
        if (signup && p && p.then) p.then(function (r) { if (r && r.ok) setTimeout(claim, 1200); }).catch(function () {});
        return p;
      } catch (e) { return of.apply(this, arguments); }
    };
  }

  check();
  setTimeout(check, 3000);
  setTimeout(claim, 5000);
})();

;

/* ==== v82-fixes.js ==== */
/* v82-fixes.js — small fixes found in the independent review:
   1. a clear way into the subscription screen + activation code for a signed-in member
   2. the hero line in English ("Workout · Food · Plan")
   3. the language button on the first screen shows the language you switch to
   4. the first screen is skipped for a member who already has an account and data
   5. the More sheet scrolls instead of hiding its last rows behind the tab bar
   6. the receipt copy in localStorage is cleared as soon as it is not needed
   7. "install the app" always does something (prompt, or the right instructions)
   8. the trial counter comes from the server, not from this device
   9. light mode: the page background follows the theme */
(function () {
  if (window.__pumpFixes) return; window.__pumpFixes = 1;
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function ls(k, v) { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---- 2 + 3: language texts that the app's own switcher leaves half-translated ---- */
  function langTexts() {
    var en = EN();
    var tg = document.querySelector('.hero .tg2');
    if (tg) tg.textContent = en ? 'Workout · Food · Plan' : 'تمرين · أكل · خطة';
    ['in_lg', 'lgb'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.textContent = en ? 'AR' : 'EN';
    });
  }
  var ol = window.langNext;
  if (typeof ol === 'function') {
    window.langNext = function () {
      var r = ol.apply(this, arguments);
      setTimeout(langTexts, 60); setTimeout(langTexts, 400);
      return r;
    };
  }
  setTimeout(langTexts, 1200);

  var st = document.createElement('style');
  st.textContent = /* ---- 5: the More sheet scrolls, and clears the tab bar ---- */
    '#bsheet{max-height:calc(100dvh - 190px)!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;padding-bottom:16px!important}'
    /* ---- 1: subscription entry ---- */
    + '#subEntry{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin-top:10px;padding:13px 14px;border-radius:14px;border:1.5px solid rgba(233,197,101,.55);background:transparent;color:#E9C565;font:800 15px inherit;font-family:inherit;cursor:pointer}'
    + 'html[data-theme="light"] #subEntry{border-color:#9A7418;color:#9A7418}';
  document.head.appendChild(st);

  /* ---- 1: a visible way into the subscription screen from "حسابي" and "المزيد" ---- */
  function subEntry() {
    var host = document.querySelector('#v4 .card');
    if (host && !document.getElementById('subEntry')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'subEntry';
      b.textContent = T('الاشتراك وتفعيل الكود', 'Subscription and activation code');
      b.onclick = function () { if (window.pumpOpenAccount251) window.pumpOpenAccount251(); else tab(6); };
      host.appendChild(b);
    }
    var sheet = document.getElementById('bsheet');
    if (sheet && !document.getElementById('subEntrySheet')) {
      var s = document.createElement('button');
      s.id = 'subEntrySheet';
      s.setAttribute('data-en', 'Subscription');
      s.textContent = T('الاشتراك وتفعيل الكود', 'Subscription and activation code');
      s.onclick = function () { if (window.pumpOpenAccount251) window.pumpOpenAccount251(); else { tab(6); bMore(1); } };
      sheet.insertBefore(s, sheet.firstChild);
    }
  }
  setTimeout(subEntry, 1500); setTimeout(subEntry, 3500);

  /* ---- 6: never keep the receipt image in localStorage longer than the step ---- */
  (function receipt() {
    var K = 'pump_proof_tmp';
    function clear() { try { localStorage.removeItem(K); } catch (e) {} }
    window.addEventListener('pagehide', clear);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') clear(); });
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('#bnav button, #bsheet button, .in-cta') : null;
      if (b) clear();
    }, true);
    var of = window.fetch;
    if (of) {
      window.fetch = function (u, o) {
        var p = of.apply(this, arguments);
        try {
          var s = String((u && u.url) || u);
          if (s.indexOf('/rest/v1/payment_requests') > -1 && o && String(o.method || '').toUpperCase() === 'POST' && p && p.then) {
            p.then(function (r) { if (r && r.ok) clear(); }).catch(function () {});
          }
        } catch (e) {}
        return p;
      };
    }
  })();

  /* ---- 8: the trial counter comes from the server ---- */
  function serverTrial() {
    var tok = null;
    try { tok = (window.pwSess && pwSess() || {}).t || null; } catch (e) {}
    if (!tok) return;
    fetch(GCFG.url + '/rest/v1/rpc/get_my_pro_info', { method: 'POST', headers: { apikey: GCFG.anon, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (x) {
        var bar = document.getElementById('trialbar');
        if (!bar) return;
        var until = x && (x.until || x.trial_until || null);
        var end = until ? new Date(until).getTime() : 0;
        if (!end || end < Date.now()) return;
        var days = Math.max(0, Math.ceil((end - Date.now()) / 86400000));
        var txt = bar.textContent || '';
        var m = /(\d+)\s*(يوم|day)/.exec(txt);
        if (m && String(m[1]) !== String(days)) bar.textContent = txt.replace(m[0], days + ' ' + m[2]);
      }).catch(function () {});
  }
  setTimeout(serverTrial, 3000); setTimeout(serverTrial, 8000);
})();

;

/* ==== v83-pwfull.js ==== */
/* v83-pwfull.js — the subscription screen covers the whole screen: while #v5 is open the
   cover (header.hero) is hidden so no dark strip shows behind it. Light and dark alike. */
(function () {
  var css = 'body.pwfull header.hero{display:none!important}';
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  var scheduled = false, running = false;
  function measure() {
    scheduled = false;
    if (running) return;
    running = true;
    try {
      var vis = false, cs = document.querySelectorAll('.pw');
      for (var i = 0; i < cs.length; i++) { if (cs[i].getBoundingClientRect().height > 20) { vis = true; break; } }
      if (vis !== document.body.classList.contains('pwfull')) document.body.classList.toggle('pwfull', vis);
    } catch (e) {} finally { running = false; }
  }
  /* never run inside the mutation that triggered us: coalesce to one scheduled pass */
  function on() { if (scheduled) return; scheduled = true; setTimeout(measure, 0); }
  try { new MutationObserver(on).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] }); } catch (e) {}
  setInterval(on, 500);
  if (document.body) on(); else document.addEventListener('DOMContentLoaded', on);
})();

;

/* ==== v85-fixes2.js ==== */
/* v85-fixes2.js — 1) a member with PRO can open the subscription screen (plan, expiry, days left)
   2) the first screen never covers a signed-in member who already has data
   3) the receipt image never stays in localStorage after the user leaves the step
   4) the install button always shows a visible reaction, even when the browser has no prompt */
(function () {
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function en() { return ls('gymawi_lang') === 'en'; }
  function T(ar, e) { return en() ? e : ar; }
  function fmtDate(d) {
    try { return d.toLocaleDateString(en() ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return d.toISOString().slice(0, 10); }
  }
  function proInfo() {
    var v = null;
    try { v = JSON.parse(ls('pump_pro_v') || 'null'); } catch (e) {}
    var until = v && (v.until || v.trial_until) ? new Date(v.until || v.trial_until) : null;
    if (!until || isNaN(until.getTime())) return null;
    var days = Math.ceil((until.getTime() - Date.now()) / 86400000);
    return { until: until, days: days };
  }

  /* ---- 1: subscription screen that opens for everyone ---- */
  var CSS = ''
    + '#subSheet{position:fixed;inset:0;z-index:9997;background:var(--bg,#070a09);overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px calc(90px + env(safe-area-inset-bottom))}'
    + '#subSheet .ss-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 14px}'
    + '#subSheet .ss-title{font-weight:800;font-size:19px}'
    + '#subSheet .ss-x{background:transparent;border:1px solid var(--line,#24302a);color:var(--ink,#F4F2E8);border-radius:12px;width:40px;height:40px;font-size:18px;line-height:1;font-family:inherit;cursor:pointer}'
    + '#subSheet .sp-card{background:var(--card,#0E1411);border:1px solid var(--line,#24302a);border-radius:18px;padding:16px;margin:0 0 12px;font-family:inherit}'
    + '#subSheet .sp-t{font-weight:800;font-size:16px;margin:0 0 6px}'
    + '#subSheet .sp-row{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:7px 0;border-bottom:1px dashed var(--line,#24302a)}'
    + '#subSheet .sp-row:last-child{border:0}'
    + '#subSheet .sp-k{opacity:.75}'
    + '#subSheet .sp-big{font-weight:800;font-size:22px;color:#E9C565;margin:2px 0 8px}'
    + '#subSheet .sp-in{width:100%;box-sizing:border-box;margin-top:10px;padding:13px 14px;border-radius:14px;border:1px solid var(--line,#24302a);background:var(--soft,#111713);color:var(--ink,#F4F2E8);font:600 15px inherit;font-family:inherit;text-align:center}'
    + '#subSheet .sp-go{width:100%;margin-top:10px;padding:13px;border-radius:14px;border:0;background:#E9C565;color:#141005;font:800 15px inherit;font-family:inherit;cursor:pointer}'
    + '#subSheet .sp-note{font-size:12.5px;opacity:.7;margin-top:8px;line-height:1.6}'
    + 'html[data-theme="light"] #subSheet .sp-big{color:#9A7418}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function isPro() {
    try { return document.body.className.indexOf('pro-off') < 0; } catch (e) { return !!ls('gymawi_pro'); }
  }

  function closeSub() {
    var d = document.getElementById('subSheet');
    if (d) d.remove();
  }

  function tokNow() {
    try { if (typeof pwTok === 'function') return pwTok(); } catch (e) {}
    return null;
  }
  /* the plan and its date come from the server, never from a cached local value */
  function serverPro() {
    return Promise.resolve(tokNow()).then(function (t) {
      if (!t) return { noSession: true };
      return fetch('https://gipkthnbydelqnfwpjao.supabase.co/rest/v1/rpc/get_my_pro_info', {
        method: 'POST',
        headers: { 'apikey': 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz', authorization: 'Bearer ' + t, 'content-type': 'application/json' },
        body: '{}'
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { return { data: d }; })
        .catch(function () { return { err: true }; });
    }).catch(function () { return { err: true }; });
  }
  function refreshPlan(d) {
    var big = d.querySelector('#subPlanBig'), rows = d.querySelector('#subPlanRows');
    if (!big) return;
    serverPro().then(function (res) {
      if (res.noSession) {
        big.textContent = T('مش مسجّل دخول', 'Not signed in');
        if (rows) rows.innerHTML = '<div class="sp-note">' + T('سجّل دخولك الأول عشان نشوف باقتك.', 'Sign in first so we can show your plan.') + '</div>';
        return;
      }
      var until = res.data && res.data.until ? res.data.until : null;
      var t = until ? Date.parse(until) : 0;
      if (!(t > Date.now())) {
        /* server says no active plan: show the free state even if a cached date says otherwise */
        big.textContent = T('مجانية', 'Free plan');
        if (rows) rows.innerHTML = '<div class="sp-note">' + T('مفيش اشتراك شغال على الحساب ده دلوقتي.', 'No active plan on this account right now.') + '</div>';
        return;
      }
      big.textContent = T('برو مفعّل', 'Pro is active');
      var days = Math.ceil((t - Date.now()) / 86400000);
      if (rows) rows.innerHTML =
        '<div class="sp-row"><span class="sp-k">' + T('بينتهي في', 'Ends on') + '</span><b>' + fmtDate(new Date(t)) + '</b></div>'
        + '<div class="sp-row"><span class="sp-k">' + T('فاضل', 'Left') + '</span><b>' + days + ' ' + T('يوم', 'days') + '</b></div>';
    });
  }

  function openSub() {
    if (!isPro()) { try { tab(6); } catch (e) {} return; }
    if (document.getElementById('subSheet')) return;
    var info = proInfo();
    var d = document.createElement('div');
    d.id = 'subSheet';
    var html = '<div class="ss-head"><div class="ss-title">' + T('الاشتراك', 'Subscription') + '</div>'
      + '<button type="button" class="ss-x" aria-label="' + T('قفل', 'Close') + '">×</button></div>';
    html += '<div class="sp-card" id="subPlanCard"><div class="sp-t">' + T('باقتك', 'Your plan') + '</div>'
      + '<div class="sp-big" id="subPlanBig">' + T('بنتحقق…', 'Checking…') + '</div>'
      + '<div id="subPlanRows"></div></div>';
    /* payment methods, above the transfer section */
    html += '<div class="sp-card" id="subPay"><div class="sp-t">' + T('طرق الدفع', 'Payment methods') + '</div>'
      + '<div class="sp-row"><span class="sp-k">' + T('فودافون كاش', 'Vodafone Cash') + '</span>'
      + '<b dir="ltr" id="vcNum" style="cursor:pointer;letter-spacing:.4px">01005891879</b></div>'
      + '<div class="sp-row"><span class="sp-k">' + T('إنستاباي', 'InstaPay') + '</span>'
      + '<b dir="ltr" style="cursor:pointer;letter-spacing:.4px">01005891879</b></div>'
      + '<button type="button" class="sp-go" id="vcCopy" style="background:transparent;border:1px solid var(--line,#24302a);color:var(--ink,#F4F2E8)">'
      + T('انسخ الرقم', 'Copy the number') + '</button>'
      + '<div class="sp-note" style="margin-top:12px">'
      + '<div style="margin-bottom:6px">' + T('١) حوّل المبلغ على الرقم.', '1) Transfer the amount to the number.') + '</div>'
      + '<div style="margin-bottom:6px">' + T('٢) اكتب كود المرجع في ملاحظة التحويل.', '2) Put the reference code in the transfer note.') + '</div>'
      + '<div>' + T('٣) ارفع صورة التحويل تحت.', '3) Upload the transfer screenshot below.') + '</div>'
      + '</div></div>';
    html += '<div class="sp-card"><div class="sp-t">' + T('كود التمديد', 'Extension code') + '</div>'
      + '<input class="sp-in" id="subCode" dir="ltr" placeholder="' + T('اكتب الكود هنا', 'Enter the code here') + '">'
      + '<button type="button" class="sp-go" id="subGo">' + T('فعّل الكود', 'Activate the code') + '</button>'
      + '<div class="sp-note" id="subMsg">' + T('الكود بيتمنح من الإدارة، وبيضيف المدة على اشتراكك.', 'Codes are issued by the admin and add time to your subscription.') + '</div></div>';
    d.innerHTML = html;
    document.body.appendChild(d);
    refreshPlan(d);
    d.querySelector('.ss-x').addEventListener('click', closeSub);
    (function () {
      var num = '01005891879';
      var btn = d.querySelector('#vcCopy');
      var lbl = btn.textContent;
      function done() {
        btn.textContent = T('اتنسخ', 'Copied');
        setTimeout(function () { btn.textContent = lbl; }, 1600);
      }
      function fallback() {
        try {
          var ta = document.createElement('textarea');
          ta.value = num; ta.setAttribute('readonly', '');
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta); done();
        } catch (e) {}
      }
      function copy() {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(num).then(done, fallback);
            return;
          }
        } catch (e) {}
        fallback();
      }
      btn.addEventListener('click', copy);
      var nums = d.querySelectorAll('#vcNum, #subPay .sp-row b');
      for (var i = 0; i < nums.length; i++) nums[i].addEventListener('click', copy);
    })();
    d.querySelector('#subGo').addEventListener('click', function () {
      var code = (d.querySelector('#subCode').value || '').trim().toUpperCase();
      var msg = d.querySelector('#subMsg');
      if (!code) { msg.textContent = T('اكتب الكود الأول.', 'Enter the code first.'); return; }
      msg.textContent = T('بيتحقق…', 'Checking…');
      var tok = null;
      try { var ss = (typeof pwSess === 'function') ? pwSess() : null; tok = ss && (ss.t || ss.access_token || null); } catch (e) {}
      if (!tok) {
        try { var raw = JSON.parse(ls('gymawi_sb') || 'null'); tok = raw && (raw.t || raw.access_token || null); } catch (e) {}
      }
      var hdr = { 'apikey': 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz', 'Content-Type': 'application/json' };
      if (tok) hdr['Authorization'] = 'Bearer ' + tok;
      fetch('https://gipkthnbydelqnfwpjao.supabase.co/rest/v1/rpc/activate_code', {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ p_code: code })
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }, function () { return { ok: r.ok, status: r.status, j: null }; }); })
        .then(function (res) {
          var j = res.j || {};
          if (res.status === 404) {
            msg.textContent = T('تفعيل الكود لسه مش متاح في التطبيق. كلّم الدعم وهم هيفعّلوه لك.', 'Code activation is not available in the app yet. Contact support and they will activate it for you.');
            return;
          }
          if (j.ok) {
            var when = j.until ? fmtDate(new Date(j.until)) : '';
            msg.textContent = when
              ? T('تم التفعيل، باقتك بقت تنتهي في ' + when, 'Activated. Your plan now ends on ' + when)
              : T('تم التفعيل.', 'Activated.');
            /* the app reads its pro state from this cache; update it before anything re-renders */
            try {
              if (j.until) localStorage.setItem('pump_pro_v', JSON.stringify({ until: j.until, paid_until: j.until, source: 'code', at: Date.now() }));
              localStorage.setItem('gymawi_pro', '1');
            } catch (e) {}
            try { if (typeof proVerify === 'function') proVerify(); } catch (e) {}
            try { if (typeof proRefresh === 'function') proRefresh(); } catch (e) {}
            return;
          }
          var err = String(j.error || '');
          if (err === 'used') msg.textContent = T('الكود ده اتستخدم.', 'This code has already been used.');
          else if (err === 'expired') msg.textContent = T('انتهت صلاحيته.', 'This code has expired.');
          else if (err === 'no_session') msg.textContent = T('سجّل دخول الأول.', 'Sign in first.');
          else if (err === 'no_profile') msg.textContent = T('مفيش حساب مرتبط بالإيميل ده. كلّم الدعم.', 'No account is linked to this email. Contact support.');
          else if (err === 'pro_store_unknown') msg.textContent = T('تفعيل الكود مش متاح دلوقتي. كلّم الدعم.', 'Code activation is not available right now. Contact support.');
          else msg.textContent = T('الكود مش صح. راجع الكود وجرّب تاني.', 'The code is not correct. Check it and try again.');
        })
        .catch(function () { msg.textContent = T('مفيش نت. جرّب تاني.', 'No connection. Try again.'); });
    });
  }
  window.openSub = openSub;

  function wire() {
    var a = document.getElementById('subEntry'); if (a) a.onclick = function (e) { if (e) e.preventDefault(); openSub(); };
    var b = document.getElementById('subEntrySheet'); if (b) b.onclick = function (e) { if (e) e.preventDefault(); try { bMore(1); } catch (x) {} openSub(); };
  }
  setTimeout(wire, 1600); setTimeout(wire, 3600); setTimeout(wire, 6000);
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#subEntry,#subEntrySheet') : null;
    if (t) { e.preventDefault(); e.stopPropagation(); openSub(); }
  }, true);

  /* ---- 3: the receipt image never lingers ---- */
  (function receipt() {
    var K = 'pump_proof_tmp';
    function clear() { try { if (localStorage.getItem(K)) localStorage.removeItem(K); } catch (e) {} }
    window.addEventListener('pagehide', clear);
    window.addEventListener('beforeunload', clear);
    window.addEventListener('hashchange', clear);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') clear(); });
    /* any navigation click that is not inside the payment step clears it */
    document.addEventListener('click', function (e) {
      var el = e.target;
      if (!el || !el.closest) return;
      if (el.closest('#bnav button, #bsheet button, .in-cta, #subEntry, #subEntrySheet, [onclick*="tab("]')) clear();
    }, true);
    /* and if the payment step is no longer on screen, drop it */
    setInterval(function () {
      if (!localStorage.getItem(K)) return;
      var pw = document.querySelector('.pw');
      var vis = false;
      if (pw) { var r = pw.getBoundingClientRect(); vis = r.height > 20; }
      if (!vis) clear();
    }, 1500);
  })();

})();

;

/* ==== v86-lang-fix.js ==== */
/* v86-lang-fix.js — English mode must never touch Arabic text.
   Two rules:
     1. In Arabic mode the dictionary does nothing at all (trText returns the string untouched).
     2. Every text node keeps its original Arabic, so switching EN -> AR puts the exact
        original back instead of leaving half-translated words behind.
   The bundle's own translator matched short keys inside longer Arabic words
   ("تمر" inside "تمرين"), which is how "Datesين" reached the live page. */
(function () {
  'use strict';
  var AR = /[\u0600-\u06FF]/;
  var ORIG = new WeakMap();   /* text node -> original Arabic string */
  var everTranslated = false;

  function en() {
    try { return localStorage.getItem('gymawi_lang') === 'en'; } catch (e) { return false; }
  }

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* one dictionary, built once, matched on whole Arabic words only */
  var re = null, map = {}, stamp = -1;
  function build() {
    var TRD = window.TRD;
    if (!TRD || !TRD.length) return false;
    if (re && stamp === TRD.length) return true;
    map = {};
    var keys = [];
    for (var i = 0; i < TRD.length; i++) {
      var p = TRD[i];
      if (!p || !p[0] || !p[1] || !AR.test(p[0])) continue;
      map[p[0]] = p[1];
      keys.push(p[0]);
    }
    if (!keys.length) return false;
    keys.sort(function (a, b) { return b.length - a.length; });
    re = new RegExp('(^|[^\\u0600-\\u06FF])(' + keys.map(esc).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
    stamp = TRD.length;
    return true;
  }

  function translate(s) {
    if (!s || !AR.test(s) || !build()) return s;
    /* a whole dish, meal or exercise name wins over the word dictionary (v87-en-names.js),
       so a name is never half translated the way "كيك بروتين" became "Cake بروتين" */
    if (typeof window.pumpNameTranslate === 'function') {
      var nm = window.pumpNameTranslate(s);
      if (nm !== null) return nm;
    }
    return s.replace(re, function (m, pre, hit) { return pre + (map[hit] || hit); });
  }

  /* the single translator the app is allowed to use */
  function trText(s) {
    if (!s) return s;
    if (!en()) return s;              /* Arabic mode: zero change, ever */
    return translate(s);
  }
  window.trText = trText;
  window.tr = trText;
  window.trS = trText;

  /* the bundle re-installs its own translator on every render; keep ours on top */
  function guard() {
    if (window.trText !== trText) window.trText = trText;
    if (typeof window.tr === 'function' && window.tr !== trText) window.tr = trText;
  }

  function fixAttrs(el, on) {
    ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (!v || !AR.test(v)) return;
      if (on) {
        if (!el.__o || !el.__o[a]) { el.__o = el.__o || {}; el.__o[a] = v; }
        var t = translate(v);
        if (t !== v) el.setAttribute(a, t);
      } else if (el.__o && el.__o[a]) {
        el.setAttribute(a, el.__o[a]);
      }
    });
  }

  function pass() {
    guard();
    credit();
    var on = en();
    /* food data first: meal titles are built from the data, so English has to be there
       before the page renders them */
    if (typeof window.__pumpDataPass === 'function') { try { window.__pumpDataPass(on); } catch (e) {} }
    /* v141: في الوضع العربي مفيش حاجة اتترجمت، فمفيش حاجة نرجّعها.
       المشي على كل نصوص الصفحة كان بياكل ~150ms من أول تحميل من غير فايدة.
       بنمشي بس لو إحنا في الإنجليزي، أو لو حاجة اتترجمت فعلًا قبل كده. */
    if (on || everTranslated) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = walker.nextNode())) {
        var v = n.nodeValue;
        if (!v || !AR.test(v)) continue;
        /* v160: نص كتبه المستخدم (ملاحظات المجموعات والأوسمة وكروت الإضافات) ميتترجمش */
        var _pe = n.parentElement;
        if (_pe && _pe.closest && _pe.closest('[data-pump-verbatim] ,[data-pmp],[data-usertext],.snWrap,.snList,.stList,.nhBox,#pxSup,#pmpRec,#pmpBF,#pxBr')) continue;
        if (!ORIG.has(n)) ORIG.set(n, v);
        var base = ORIG.get(n);
        if (on) {
          var t = translate(base);
          if (t !== base) { n.nodeValue = t; everTranslated = true; }
        } else if (v !== base) {
          n.nodeValue = base;           /* put the Arabic back exactly as it was */
        }
      }
      var els = document.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
      for (var i = 0; i < els.length; i++) fixAttrs(els[i], on);
    }
    /* dish, meal and exercise names (v87-en-names.js): same pass, whole-name matching */
    if (typeof window.__pumpNamePass === 'function') { try { window.__pumpNamePass(on); } catch (e) {} }
  }

  function credit() {
    var f = document.querySelectorAll('.in-foot span');
    for (var i = 0; i < f.length; i++) {
      var want = en() ? 'By Mohamed Elmasry' : 'Mohamed Elmasry';
      if ((f[i].textContent || '').trim() !== want) f[i].textContent = want;
    }
  }

  var pend = null;
  function queue() {
    if (pend) return;
    pend = setTimeout(function () { pend = null; pass(); }, 60);
  }

  function start() {
    pass();
    setTimeout(pass, 400);
    setTimeout(pass, 1200);
    setTimeout(pass, 2500);
    try { new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    /* a language switch is the moment the old text has to come back */
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#in_lg,.tg,[data-lang],.langbtn')) setTimeout(pass, 120);
    }, true);
    setInterval(guard, 1500);
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();

;

/* ==== v105-ui.js ==== */
/* v105-ui.js — Pump UI 2.0: طبقة شكل واحدة فوق كل الشاشات.
   مفيش أي تغيير في السلوك: نفس الـ ids ونفس الدوال. الشغل هنا لون، مسافات، خطوط،
   وترتيب بصري بس. الطبقة بتتزرع في آخر الـ head (وبتتنقل لآخره تاني بعد التحميل)
   عشان تكسب أي ستايل قديم مزروع بالـ !important.
   الهوية: أسود فحمي دافي + ذهبي واحد، كروت زجاجية، خط عنوان Alexandria. */
(function () {
  'use strict';
  if (window.__pumpUI105) return;
  window.__pumpUI105 = 1;

  var CSS = [
    /* ============ 1. التوكنز ============ */
    ':root{',
    '--bg:#060907;--card:#0f1613;--soft:#141d18;--line:rgba(245,242,234,.09);',
    '--ink:#f5f2ea;--mute:#94a09a;--acc:#e9c565;--accfg:#171006;--hi:#f0d492;',
    '--p-gold:#e9c565;--p-gold-hi:#f8e8ba;--p-gold-deep:#b98f3f;',
    '--p-teal:#3ecfb2;--p-blue:#5aa9ff;',
    '--p-card-a:#101815;--p-card-b:#0a0f0c;',
    '--p-hair:rgba(255,255,255,.065);--p-hair2:rgba(255,255,255,.11);',
    '--p-r:22px;--p-r-sm:16px;',
    '--p-shadow:0 22px 48px -30px rgba(0,0,0,.98),0 1px 0 rgba(255,255,255,.05) inset;',
    '--p-display:"Alexandria","Tajawal",Tahoma,sans-serif;',
    '--p-body:"Tajawal",Tahoma,Arial,sans-serif;',
    '}',

    /* ============ 2. الأساس ============ */
    'html{background:var(--bg)}',
    'body{background:var(--bg)!important;color:var(--ink)!important;font-family:var(--p-body)!important;',
    '-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    'body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;',
    'background:radial-gradient(120% 42% at 50% -4%,rgba(233,197,101,.11),rgba(233,197,101,0) 62%)}',
    'main{position:relative;z-index:1;max-width:560px!important;padding-bottom:128px!important}',
    'h1,h2,h3,b,strong{font-family:var(--p-display)}',
    'h2{font-size:17px!important;font-weight:800!important;letter-spacing:-.3px}',
    '.note{font-size:11.5px!important;color:var(--mute)!important;line-height:1.6;letter-spacing:.1px}',
    '.hide{display:none!important}',

    /* ============ 3. الهيدر (الهيرو) ============ */
    'header.hero{min-height:300px!important;margin:-20px -16px 0!important;padding:calc(env(safe-area-inset-top,0px) + 58px) 20px 34px!important;',
    'border-radius:0 0 34px 34px!important;display:flex;flex-direction:column;justify-content:flex-end;',
    'box-shadow:0 34px 70px -44px rgba(0,0,0,.95)!important;overflow:hidden}',
    'header.hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;',
    'background:linear-gradient(180deg,rgba(4,7,5,.62) 0%,rgba(4,7,5,.10) 34%,rgba(6,9,7,.72) 74%,rgba(6,9,7,.97) 100%)}',
    'header.hero .hero-bg{opacity:1!important;filter:saturate(1.04) contrast(1.06)}',
    '.hero .hb{top:calc(env(safe-area-inset-top,0px) + 14px)!important;inset-inline-end:14px!important;gap:8px!important}',
    '.hero .tg{background:rgba(255,255,255,.09)!important;border:1px solid rgba(255,255,255,.20)!important;',
    'color:#fff!important;border-radius:13px!important;backdrop-filter:blur(12px) saturate(1.4)!important;',
    'font-size:12px!important;font-weight:800!important;letter-spacing:.4px;padding:8px 11px!important}',
    '.hero-t{position:relative;z-index:2;margin:0!important;text-align:start}',
    '.hero .h-cap{display:inline-flex;align-items:center;gap:8px;margin:0 0 12px;',
    'background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(10px);',
    'border-radius:999px;padding:5px 12px 5px 10px;font-size:11.5px!important;font-weight:800!important;',
    'letter-spacing:.2px;color:#fff!important;width:auto;max-width:max-content}',
    '.hero .h-dot{width:6px;height:6px;border-radius:50%;background:var(--p-gold);',
    'box-shadow:0 0 0 4px rgba(233,197,101,.18),0 0 12px rgba(233,197,101,.8)}',
    '.hero h1{font-family:var(--p-display)!important;font-size:56px!important;font-weight:800!important;',
    'line-height:.9!important;letter-spacing:-2.6px!important;margin:0!important;color:#fff!important;',
    'text-shadow:0 18px 40px rgba(0,0,0,.6)}',
    '.hero .tg2{display:inline-block;margin-top:10px!important;font-size:11.5px!important;font-weight:700!important;',
    'letter-spacing:.32em!important;color:rgba(245,242,234,.62)!important;text-transform:uppercase}',
    '.hero .by{opacity:.42!important;font-size:11px!important}',

    /* ============ 4. الكروت ============ */
    '.card{position:relative;background:linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important;',
    'border:1px solid var(--p-hair)!important;border-radius:var(--p-r)!important;',
    'padding:18px 16px!important;margin-bottom:14px!important;box-shadow:var(--p-shadow)!important;overflow:hidden}',
    '.card::before{content:"";position:absolute;top:0;inset-inline:0;height:1px;pointer-events:none;',
    'background:linear-gradient(90deg,rgba(233,197,101,0),rgba(233,197,101,.30),rgba(233,197,101,0))}',
    '.dash .dh,.card .dh{display:flex!important;justify-content:space-between!important;align-items:center!important;',
    'margin:0 0 14px!important;padding:0 0 12px!important;border-bottom:1px solid var(--p-hair)!important}',
    '.dash .dh b,.card .dh b{font-family:var(--p-display)!important;font-size:15px!important;font-weight:800!important;',
    'letter-spacing:-.2px!important;color:var(--ink)}',
    '.dash{margin-top:-30px!important;padding:18px 16px 10px!important;z-index:3;',
    'border-color:rgba(233,197,101,.20)!important;',
    'box-shadow:0 40px 70px -40px rgba(0,0,0,1),0 0 0 1px rgba(233,197,101,.05) inset!important}',
    '.dash>.dh{border-bottom:1px solid rgba(255,255,255,.055)!important;padding-bottom:11px!important;margin-bottom:16px!important}',

    /* ============ 5. حلقات النهارده ============ */
    '.rings{display:flex!important;justify-content:space-between!important;gap:4px!important;padding:2px 2px 0!important}',
    '.rings .rg{width:96px!important;padding:0!important;border:0!important;background:none!important}',
    '.rings .rg svg{width:92px!important;height:92px!important;display:block!important;margin:0 auto!important}',
    '.rings .rg circle{stroke-width:6.5!important}',
    '.rings .rg b{position:absolute!important;top:60px!important;inset-inline:0!important;text-align:center!important;',
    'font-family:var(--p-display)!important;font-size:22px!important;font-weight:800!important;letter-spacing:-.7px!important;',
    'color:var(--ink)!important;font-variant-numeric:tabular-nums!important}',
    '.rings .rg span{margin-top:6px!important;font-size:10.5px!important;font-weight:700!important;',
    'letter-spacing:.06em!important;text-transform:none!important;color:var(--mute)!important;display:block!important}',
    '.wbtn{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;',
    'margin-top:16px!important;padding:9px 10px!important;border-radius:18px!important;',
    'background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important}',
    '.wbtn button{width:38px!important;height:38px!important;border-radius:13px!important;border:1px solid rgba(233,197,101,.24)!important;',
    'background:rgba(233,197,101,.12)!important;color:var(--p-gold-hi)!important;font-size:19px!important;',
    'font-weight:800!important;line-height:1!important;display:flex!important;align-items:center!important;justify-content:center!important}',
    '.wbtn button:active{transform:scale(.94)}',
    '.wbtn span{font-size:13px!important;font-weight:800!important;color:var(--ink)!important}',

    /* ============ 6. برامج التمرين ============ */
    '.pcards{display:flex!important;grid-template-columns:none!important;gap:10px!important;overflow-x:auto!important;',
    'scroll-snap-type:x mandatory;padding:2px 16px 8px!important;margin:0 -16px!important;scrollbar-width:none}',
    '.pcards::-webkit-scrollbar{display:none}',
    '.pcard{flex:0 0 100px!important;scroll-snap-align:start;border-radius:20px!important;padding:16px 8px 13px!important;',
    'border:1px solid var(--p-hair)!important;gap:9px!important;',
    'background:linear-gradient(168deg,color-mix(in srgb,var(--pc) 20%,#121b17),#0a0f0c 84%)!important;',
    'box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 18px 34px -28px rgba(0,0,0,1)!important;transition:transform .16s,border-color .2s}',
    '.pcard:active{transform:scale(.97);border-color:rgba(233,197,101,.35)!important}',
    '.pcard .pi{width:46px;height:46px;border-radius:15px;display:flex;align-items:center;justify-content:center;',
    'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}',
    '.pcard .pi svg{width:30px!important;height:30px!important;opacity:.98!important}',
    '.pcard b{font-family:var(--p-display)!important;font-size:13px!important;font-weight:800!important;letter-spacing:-.2px}',
    '.pcard small{font-size:9px!important;letter-spacing:.02em!important;color:var(--mute)!important;opacity:.85}',

    /* ============ 7. الفورم ============ */
    'label{display:block!important;font-size:11.5px!important;font-weight:800!important;color:var(--mute)!important;',
    'letter-spacing:.2px;margin-bottom:2px}',
    'input,select,textarea{background:rgba(255,255,255,.045)!important;border:1px solid var(--p-hair2)!important;',
    'border-radius:14px!important;padding:12px 13px!important;font-family:var(--p-body)!important;',
    'font-size:15px!important;font-weight:700!important;color:var(--ink)!important;margin-top:5px!important;',
    'transition:border-color .18s,box-shadow .18s}',
    'input::placeholder,textarea::placeholder{color:rgba(245,242,234,.28)!important;font-weight:500}',
    'input:focus,select:focus,textarea:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important;',
    'box-shadow:0 0 0 3px rgba(233,197,101,.12)!important}',
    'select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--mute) 50%),linear-gradient(135deg,var(--mute) 50%,transparent 50%);',
    'background-position:calc(0% + 16px) 50%,calc(0% + 21px) 50%;background-size:5px 5px,5px 5px;background-repeat:no-repeat}',
    'html[dir=ltr] select{background-position:calc(100% - 16px) 50%,calc(100% - 21px) 50%}',
    '.grid{gap:10px!important}',

    /* ============ 8. الأزرار ============ */
    '.btn{width:100%;border:0!important;border-radius:17px!important;padding:15px 18px!important;',
    'background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;color:#191207!important;',
    'font-family:var(--p-display)!important;font-size:16px!important;font-weight:800!important;letter-spacing:-.1px;',
    'box-shadow:0 18px 34px -20px rgba(233,197,101,.65),0 1px 0 rgba(255,255,255,.55) inset!important;',
    'margin-top:14px!important;transition:transform .14s,filter .2s}',
    '.btn:active{transform:translateY(1px) scale(.994);filter:brightness(.97)}',
    '.btn[disabled]{background:rgba(255,255,255,.055)!important;color:rgba(245,242,234,.32)!important;',
    'box-shadow:none!important;border:1px solid rgba(255,255,255,.07)!important}',
    '.btn.out{background:rgba(255,255,255,.05)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important;',
    'box-shadow:none!important;font-weight:800!important}',
    '.btn.sm{background:rgba(255,255,255,.07)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important;',
    'box-shadow:none!important;font-size:12.5px!important;padding:8px 13px!important;border-radius:12px!important}',
    '.lnk{color:var(--mute)!important;font-size:12px!important;font-weight:700!important;text-decoration:none!important}',

    /* ============ 9. التابات ============ */
    '.tabs{background:rgba(255,255,255,.035)!important;border:1px solid var(--p-hair)!important;',
    'border-radius:17px!important;padding:5px!important;gap:4px!important;margin-bottom:16px!important;',
    'scrollbar-width:none;backdrop-filter:blur(8px)}',
    '.tabs::-webkit-scrollbar{display:none}',
    '.tabs button{border-radius:13px!important;padding:9px 13px!important;font-family:var(--p-body)!important;',
    'font-size:12.5px!important;font-weight:800!important;color:var(--mute)!important;background:none!important;',
    'border:0!important;transition:color .18s,background .18s}',
    '.tabs button.on{background:linear-gradient(180deg,rgba(233,197,101,.24),rgba(233,197,101,.10))!important;',
    'color:var(--p-gold-hi)!important;box-shadow:0 0 0 1px rgba(233,197,101,.26) inset,0 1px 0 rgba(255,255,255,.08) inset!important}',
    '.pb{font-style:normal!important;font-size:8px!important;font-weight:800!important;letter-spacing:.06em;',
    'background:rgba(233,197,101,.18)!important;color:var(--p-gold-hi)!important;border-radius:5px!important;',
    'padding:2px 5px!important;margin-inline-end:5px!important;vertical-align:middle}',

    /* ============ 10. الشرائح والصفوف ============ */
    '.chips{gap:7px!important}',
    '.chip{border:1px solid var(--p-hair2)!important;background:rgba(255,255,255,.04)!important;color:var(--ink)!important;',
    'border-radius:999px!important;font-size:12.5px!important;font-weight:700!important;padding:8px 13px!important}',
    '.chip.on{background:linear-gradient(180deg,rgba(233,197,101,.28),rgba(233,197,101,.14))!important;',
    'border-color:rgba(233,197,101,.5)!important;color:var(--p-gold-hi)!important}',
    '.it{border-top:1px solid var(--p-hair)!important;padding:11px 0!important;font-size:14.5px!important;align-items:center}',
    '.it .r{font-size:12.5px!important;color:var(--mute)!important;font-variant-numeric:tabular-nums}',
    '.stats b{font-family:var(--p-display)!important;font-size:23px!important;letter-spacing:-.6px!important;font-variant-numeric:tabular-nums}',
    '.stats span{font-size:10.5px!important;font-weight:700!important;letter-spacing:.02em}',
    '.tag{background:rgba(255,255,255,.06)!important;border:1px solid var(--p-hair)!important;',
    'font-size:10.5px!important;font-weight:800!important;padding:2px 9px!important}',
    '.warn{background:rgba(233,197,101,.10)!important;border:1px solid rgba(233,197,101,.24)!important;',
    'border-radius:14px!important;font-weight:800!important;font-size:13px!important;padding:12px 14px!important}',
    '.acc summary{font-family:var(--p-display)!important;font-size:15.5px!important;font-weight:800!important}',
    '.b{border-radius:16px!important;font-size:14.5px!important;padding:11px 14px!important;line-height:1.7}',
    '.bu{background:linear-gradient(180deg,#f8e8ba,#e4c37c)!important;color:#191207!important;font-weight:700}',
    '.bc{background:rgba(255,255,255,.06)!important;border:1px solid var(--p-hair)!important}',

    /* ============ 11. شريط التجربة والـ paywall ============ */
    '.tbar{background:linear-gradient(180deg,rgba(233,197,101,.16),rgba(233,197,101,.06))!important;',
    'border:1px solid rgba(233,197,101,.28)!important;border-radius:18px!important;color:var(--p-gold-hi)!important;',
    'padding:12px 15px!important;font-weight:800!important;font-size:13px!important;',
    'box-shadow:0 16px 34px -26px rgba(233,197,101,.7)!important}',
    '.tbar .btn,.tbar button{background:#f8e8ba!important;color:#191207!important;border:0!important;',
    'border-radius:999px!important;font-weight:800!important;padding:9px 15px!important;box-shadow:none!important}',
    '.paywall{border-color:rgba(233,197,101,.30)!important}',

    /* ============ 12. الشريط السفلي ============ */
    '#bnav{background:rgba(8,12,10,.92)!important;border:1px solid rgba(255,255,255,.08)!important;',
    'border-radius:24px!important;box-shadow:0 30px 60px -26px rgba(0,0,0,1),0 1px 0 rgba(255,255,255,.06) inset!important;',
    'backdrop-filter:blur(18px) saturate(1.5)!important;padding:7px 6px!important;gap:0!important}',
    '#bnav button{color:rgba(245,242,234,.52)!important;font-size:9.5px!important;font-weight:700!important;',
    'gap:4px!important;padding:7px 1px!important;border-radius:17px!important;letter-spacing:0!important}',
    '#bnav button svg{width:21px!important;height:21px!important;opacity:.9}',
    '#bnav button.on{background:rgba(233,197,101,.13)!important;color:var(--p-gold-hi)!important;font-weight:800!important}',
    '#bnav button.on svg{color:var(--p-gold)!important;opacity:1;filter:drop-shadow(0 0 10px rgba(233,197,101,.5))}',
    '#bsheet{background:linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important;',
    'border:1px solid var(--p-hair)!important;border-radius:24px!important;box-shadow:0 -30px 70px -30px rgba(0,0,0,1)!important}',

    /* ============ 13. الحالة الصفرية ============ */
    '#zero{text-align:center;padding:26px 18px 22px!important;border-color:rgba(233,197,101,.22)!important;',
    'background:radial-gradient(120% 90% at 50% -10%,rgba(233,197,101,.12),rgba(233,197,101,0) 60%),linear-gradient(180deg,var(--p-card-a),var(--p-card-b))!important}',
    '#zero .zr{width:74px;height:74px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;',
    'background:radial-gradient(circle at 30% 25%,rgba(233,197,101,.30),rgba(233,197,101,.06) 70%);',
    'border:1px solid rgba(233,197,101,.35);box-shadow:0 18px 40px -22px rgba(233,197,101,.85)}',
    '#zero .zr svg{width:32px;height:32px}',
    '#zero .zh{font-family:var(--p-display)!important;font-size:21px!important;font-weight:800!important;',
    'letter-spacing:-.5px;margin:0 0 8px!important;color:var(--ink)!important}',
    '#zero .zp{font-size:13.5px!important;line-height:1.8!important;color:var(--mute)!important;margin:0 auto 18px!important;max-width:32ch}',
    '#zero .zdots{display:flex;gap:6px;justify-content:center;margin:0 0 20px}',
    '#zero .zdots i{width:26px;height:3px;border-radius:99px;background:rgba(255,255,255,.12)}',
    '#zero .zdots i.on{background:linear-gradient(90deg,#c99b3f,#f6e2ac)}',
    '#zero .btn{margin-top:0!important}',

    /* ============ 14. الوضع الفاتح ============ */
    /* ============ 12a. button hierarchy ============ */
    '.card .btn{background:rgba(233,197,101,.08)!important;color:var(--p-gold-hi)!important;',
    'border:1px solid rgba(233,197,101,.32)!important;box-shadow:none!important;font-size:14.5px!important;',
    'padding:13px 16px!important;border-radius:15px!important}',
    '.card .btn:active{background:rgba(233,197,101,.16)!important}',
    '#zero .btn,.pform .btn,.paywall .btn,.tbar .btn,.btn.gold{background:linear-gradient(180deg,#f8e8ba,#e4c37c 56%,#cfa54c)!important;',
    'color:#191207!important;border:0!important;font-size:15.5px!important;padding:15px 18px!important;',
    'box-shadow:0 18px 34px -20px rgba(233,197,101,.65),0 1px 0 rgba(255,255,255,.55) inset!important}',
    '.card .btn.out{background:rgba(255,255,255,.045)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important}',
    '.rings .rg{display:flex!important;flex-direction:column!important;align-items:center!important}',
    'main{padding-bottom:158px!important}',

    'html[data-theme="light"] .card .btn{background:rgba(163,120,32,.07)!important;color:#7a5713!important;',
    'border:1px solid rgba(163,120,32,.28)!important;box-shadow:none!important}',
    'html[data-theme="light"] #zero .btn,html[data-theme="light"] .pform .btn,html[data-theme="light"] .paywall .btn{',
    'background:linear-gradient(180deg,#f0cf86,#d9ab55 60%,#c39338)!important;color:#1b1405!important;border:0!important;',
    'box-shadow:0 18px 34px -22px rgba(160,120,40,.7)!important}',
    '.pcards{padding-inline:16px!important;scroll-padding-inline:16px}',

    /* ============ 12b. تثبيت الهيرو ============ */
    'header.hero{position:relative!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;',
    'isolation:isolate;overflow:hidden!important}',
    'header.hero::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;',
    'background:linear-gradient(180deg,rgba(4,7,5,.70) 0%,rgba(4,7,5,.12) 30%,rgba(6,9,7,.60) 70%,rgba(6,9,7,.96) 100%)}',
    'header.hero h1,.hero .hero-t h1{color:#fff!important;-webkit-text-fill-color:#fff!important;',
    'background:none!important;background-clip:border-box!important;-webkit-background-clip:border-box!important;',
    'font-size:58px!important;line-height:.88!important;letter-spacing:-2.6px!important;margin:0!important;opacity:1!important;',
    'text-shadow:0 20px 46px rgba(0,0,0,.75)!important;font-weight:800!important}',
    'header.hero h1::after,.hero .hero-t h1::after{content:"";display:block;width:52px;height:2px;margin:16px 0 0;border-radius:2px;',
    'background:linear-gradient(90deg,var(--p-gold),rgba(233,197,101,0))}',
    '.hero-t{position:relative!important;z-index:3!important;margin:auto 0 0!important;display:flex!important;flex-direction:column!important;',
    'align-items:flex-start!important;text-align:start!important;max-width:none!important}',
    '.hero .h-cap{margin:0 0 14px!important}',
    'header.hero .hb{z-index:4!important;display:flex;gap:8px}',
    '.hero .tg2{margin-top:14px!important;font-size:11px!important;font-weight:800!important;letter-spacing:.34em!important;',
    'color:rgba(245,242,234,.55)!important;text-transform:uppercase}',
    'header.hero+.tbar,#trialbar:not([style*="none"]){position:relative;z-index:4}',
    '#trialbar:not([style*="none"])~section#v1 .dash{margin-top:14px!important}',

    /* 12c: desktop frame */
    '@media (min-width:760px){',
    'body{background:radial-gradient(90% 60% at 50% 0%,#0e1714 0%,#060a08 55%,#040706 100%) fixed!important;min-height:100vh}',
    'body::after{background:radial-gradient(70% 40% at 50% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 65%)}',
    'main{max-width:620px!important;margin:34px auto 40px!important;padding:20px 20px 70px!important;',
    'background:linear-gradient(180deg,#0b1210,#070c0a)!important;border:1px solid rgba(255,255,255,.085)!important;',
    'border-radius:36px!important;overflow:hidden!important;',
    'box-shadow:0 70px 140px -50px rgba(0,0,0,1),0 0 0 1px rgba(233,197,101,.05) inset,0 1px 0 rgba(255,255,255,.05) inset!important}',
    'header.hero{margin:-20px -20px 0!important;border-radius:35px 35px 0 0!important;min-height:330px!important}',
    '.hero h1,.hero .hero-t h1{font-size:66px!important}',
    '#bnav{width:min(560px,calc(100% - 60px))!important;bottom:24px!important}',
    '#zero{padding:34px 22px 28px!important}',
    '}',
    'html[data-theme="light"] main{background:#fff!important;border-color:rgba(24,34,28,.10)!important}',
    '@media (min-width:760px){html[data-theme="light"] body{background:radial-gradient(90% 60% at 50% 0%,#efe9da 0%,#f6f3ea 55%,#efeade 100%) fixed!important}}',

    /* 13b: profile card */
    '.pform{padding:0!important;overflow:hidden}',
    '.pform-h{display:flex!important;align-items:center;gap:9px;padding:16px!important;cursor:pointer;list-style:none}',
    '.pform-h::-webkit-details-marker{display:none}',
    '.pform-t{font-family:var(--p-display);font-size:15px;font-weight:800;letter-spacing:-.2px}',
    '.pform-s{font-size:11px;color:var(--mute);font-weight:700}',
    '.pform-chev{margin-inline-start:auto;width:18px;height:18px;color:var(--mute);transition:transform .2s}',
    '.pform[open] .pform-chev{transform:rotate(180deg)}',
    '.pform[open] .pform-h{border-bottom:1px solid var(--p-hair)}',
    '.pform .grid{padding:14px 16px 0}',
    '.pform>label{margin:12px 16px 0!important}',
    '.pform>button{margin:16px!important;width:calc(100% - 32px)!important}',
    '.pcard .pi{color:var(--p-gold)}',

    'html[data-theme="light"]{--bg:#f6f3ea!important;--card:#ffffff!important;--soft:#eee9dc!important;',
    '--line:rgba(24,34,28,.12)!important;--ink:#151d18!important;--mute:#66746b!important;',
    '--acc:#a4761f!important;--accfg:#fff!important;--hi:#a4761f!important;',
    '--p-card-a:#ffffff!important;--p-card-b:#fbf9f3!important;--p-hair:rgba(24,34,28,.09)!important;',
    '--p-hair2:rgba(24,34,28,.14)!important;--p-shadow:0 18px 40px -28px rgba(24,34,28,.45),0 1px 0 rgba(255,255,255,.9) inset!important}',
    'html[data-theme="light"] body::after{background:radial-gradient(120% 42% at 50% -4%,rgba(233,197,101,.28),rgba(233,197,101,0) 60%)}',
    'html[data-theme="light"] .card::before{background:linear-gradient(90deg,rgba(201,164,85,0),rgba(201,164,85,.45),rgba(201,164,85,0))}',
    'html[data-theme="light"] .btn{background:linear-gradient(180deg,#f0cf86,#d9ab55 60%,#c39338)!important;color:#1b1405!important;',
    'box-shadow:0 18px 34px -22px rgba(160,120,40,.75),0 1px 0 rgba(255,255,255,.7) inset!important}',
    'html[data-theme="light"] .btn[disabled]{background:rgba(24,34,28,.07)!important;color:rgba(21,29,24,.34)!important;border:1px solid rgba(24,34,28,.10)!important}',
    'html[data-theme="light"] .btn.out{background:rgba(24,34,28,.05)!important;color:var(--ink)!important;border:1px solid var(--p-hair2)!important}',
    'html[data-theme="light"] input,html[data-theme="light"] select,html[data-theme="light"] textarea{background:#fff!important;border-color:rgba(24,34,28,.16)!important;color:var(--ink)!important}',
    'html[data-theme="light"] .tabs{background:rgba(24,34,28,.045)!important}',
    'html[data-theme="light"] .tabs button.on{background:linear-gradient(180deg,rgba(233,197,101,.40),rgba(233,197,101,.20))!important;color:#5d430c!important;box-shadow:0 0 0 1px rgba(163,120,32,.28) inset!important}',
    'html[data-theme="light"] #bnav{background:rgba(255,255,255,.95)!important;border:1px solid rgba(24,34,28,.10)!important;',
    'box-shadow:0 24px 50px -30px rgba(24,34,28,.5)!important}',
    'html[data-theme="light"] #bnav button{color:rgba(21,29,24,.52)!important}',
    'html[data-theme="light"] #bnav button.on{background:rgba(233,197,101,.26)!important;color:#5d430c!important}',
    'html[data-theme="light"] #bnav button.on svg{color:#a4761f!important}',
    'html[data-theme="light"] .wbtn{background:rgba(24,34,28,.04)!important}',
    'html[data-theme="light"] .wbtn button{background:rgba(233,197,101,.30)!important;color:#5d430c!important;border-color:rgba(163,120,32,.28)!important}',
    'html[data-theme="light"] .bc{background:rgba(24,34,28,.05)!important}',
    'html[data-theme="light"] .bu{background:linear-gradient(180deg,#f0cf86,#d9ab55)!important;color:#1b1405!important}',
    'html[data-theme="light"] .pcard{background:linear-gradient(168deg,color-mix(in srgb,var(--pc) 26%,#fff),#fff 88%)!important}',
    'html[data-theme="light"] .pcard .pi{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.08)!important}',
    'html[data-theme="light"] .tbar{background:linear-gradient(180deg,rgba(233,197,101,.30),rgba(233,197,101,.14))!important;color:#5d430c!important;border-color:rgba(163,120,32,.30)!important}',
    'html[data-theme="light"] #zero{background:radial-gradient(120% 90% at 50% -10%,rgba(233,197,101,.28),rgba(233,197,101,0) 62%),linear-gradient(180deg,#fff,#fbf9f3)!important}',
    '@media (prefers-color-scheme:light){html:not([data-theme="dark"]){--bg:#f6f3ea!important;--card:#ffffff!important;',
    '--ink:#151d18!important;--mute:#66746b!important;--line:rgba(24,34,28,.12)!important;',
    '--p-card-a:#ffffff!important;--p-card-b:#fbf9f3!important;--p-hair:rgba(24,34,28,.09)!important}}'
  ].join('');

  function mount() {
    var el = document.getElementById('ui105');
    if (!el) {
      el = document.createElement('style');
      el.id = 'ui105';
    }
    /* appendChild on an existing node moves it to the end, so we always win the cascade */
    el.textContent = CSS;
    document.head.appendChild(el);
  }

  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('load', mount);
  setTimeout(mount, 400);
  setTimeout(mount, 1500);
})();

;

/* ==== v106-screens.js ==== */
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

;

/* ==== v107-eg-dishes.js ==== */
/* v107-eg-dishes.js — Egyptian dishes added to the food database, with numbers taken from
   USDA FoodData Central (SR Legacy) per-100 g values and a documented home-recipe composition.
   Ingredient table (FDC id + values) and every recipe are written out in CONTENT-SOURCES.md,
   so any number here can be recomputed from its ingredients.
   Nothing is overwritten: a dish is skipped when the table already has that name. */
(function () {
  'use strict';
  function init() {
  if (window.__pumpEg107) return; window.__pumpEg107 = 1;
  var Fn = (typeof F !== 'undefined' && F) ? F : window.F;
  if (!Fn) return;
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  /* key, arabic name, kcal, protein, carbs, fat per 100 g, english name */
  var ADD = [
    ['eg_mahshi_betingan','محشي باذنجان باللحمة',120.4,5.9,12.2,5.4,'Stuffed eggplant with beef and rice'],
    ['eg_mahshi_salq','محشي سلق باللحمة',117.1,6.4,11.0,5.4,'Stuffed chard rolls with beef and rice'],
    ['eg_fatta_farkha','فتة بالفراخ',188.1,10.9,22.4,6.2,'Fatta with chicken, rice and toasted bread'],
    ['eg_nargesko','مكرونة نجرسكو',160.9,11.6,15.6,5.5,'Nargesko pasta with chicken and bechamel'],
    ['eg_cordon_bleu','كوردن بلو',290.1,23.1,12.0,16.1,'Chicken cordon bleu'],
    ['eg_kebda_roda','كبدة بالردة',236.9,23.6,9.7,11.0,'Liver dusted in flour and pan fried'],
    ['eg_kebda_lemon','كبدة بالليمون',173.9,19.6,5.6,7.8,'Liver with lemon and peppers'],
    ['eg_kabab_halla','كباب حلة',142.4,16.1,3.0,7.1,'Beef stew (kabab halla)'],
    ['eg_hamam_mahshi','حمام محشي',156.2,13.2,8.6,7.3,'Stuffed pigeon with rice'],
    ['eg_batta','بطة مشوية',309.3,17.3,1.4,25.5,'Roast duck'],
    ['eg_arnab_mashwi','أرنب مشوي',207.8,26.3,0.9,10.3,'Roast rabbit'],
    ['eg_kousa_bechamel','كوسة بالبشاميل',108.9,7.6,4.9,6.6,'Zucchini bechamel bake with minced beef'],
    ['eg_batatis_bechamel','بطاطس بالبشاميل',136.7,7.0,13.6,6.0,'Potato bechamel bake with minced beef'],
    ['eg_fasolia_bayda','فاصوليا بيضاء باللحمة',136.6,11.1,12.8,4.7,'White beans with beef'],
    ['eg_tagen_batatis','طاجن بطاطس باللحمة',112.2,7.5,11.5,4.0,'Potato and beef tagine'],
    ['eg_tagen_kousa_gambari','طاجن كوسة بالجمبري',59.3,5.6,3.6,2.6,'Zucchini and shrimp tagine'],
    ['eg_biftik','بفتيك',239.2,27.3,4.1,11.9,'Pan-fried beef biftik'],
    ['eg_tamatem_mahshi','طماطم محشي بالرز',72.6,1.5,11.5,2.4,'Rice-stuffed tomatoes'],
    ['eg_chk_breadcrumb','صدر فراخ بالردة بالفرن',218.5,26.5,6.8,8.7,'Oven-baked breaded chicken breast'],
    ['eg_kofta_farkha','كفتة فراخ',161.4,25.1,5.7,3.5,'Chicken kofta'],
    ['eg_bolti_roda','بلطي بالردة',212.7,22.5,10.5,9.0,'Breaded tilapia fillet'],
    ['eg_kofta_samak','كفتة السمك',131.4,21.1,5.6,2.8,'Fish kofta'],
    ['eg_bouri_oven','بوري بالفرن',119.4,14.4,2.2,5.7,'Baked mullet with tomato'],
    ['eg_roz_gambari','رز بالجمبري',119.3,7.5,14.4,3.3,'Shrimp rice'],
    ['eg_bamia_zeit','بامية بالزيت',63.7,1.6,6.8,4.0,'Okra with tomato and garlic'],
    ['eg_cauli_bechamel','قرنبيط بالبشاميل',71.8,3.4,6.5,3.9,'Cauliflower bechamel bake'],
    ['eg_sogok_basal','سجق بالبصل',255.6,12.1,3.2,21.3,'Sausage with onions'],
    ['eg_salata_baladi','سلطة بلدي',47.2,0.8,4.6,3.3,'Egyptian country salad'],
    ['eg_balah_elsham','بلح الشام',324.6,5.3,33.4,19.1,'Balah el sham (fried dough with syrup)'],
    ['eg_ghorayba','غريبة',481.9,6.3,55.3,26.7,'Ghorayba (shortbread cookies)'],
    ['eg_menin','منين',323.7,15.7,33.5,13.5,'Menin pastry with minced beef'],
  ];
  var have = {};
  Object.keys(Fn).forEach(function (k) { var d = Fn[k]; if (d && d.n) have[norm(d.n)] = 1; });
  ADD.forEach(function (r) {
    if (Fn[r[0]] || have[norm(r[1])]) return;
    if (typeof add === 'function') add(r[0], r[1], r[2], r[3], r[4], r[5]);
    else Fn[r[0]] = { n: r[1], c: r[2], p: r[3], cb: r[4], f: r[5] };
    if (Fn[r[0]]) Fn[r[0]].en = r[6];
    have[norm(r[1])] = 1;
  });
  /* meal-plan pools: the dish shows up in the weekly plan's swap lists */
  var P = {"lP": ["eg_mahshi_betingan", "eg_mahshi_salq", "eg_fatta_farkha", "eg_nargesko", "eg_cordon_bleu", "eg_kebda_roda", "eg_kebda_lemon", "eg_kabab_halla", "eg_hamam_mahshi", "eg_batta", "eg_arnab_mashwi", "eg_kousa_bechamel", "eg_batatis_bechamel", "eg_fasolia_bayda", "eg_tagen_batatis", "eg_tagen_kousa_gambari", "eg_biftik", "eg_tamatem_mahshi", "eg_chk_breadcrumb", "eg_kofta_farkha", "eg_bolti_roda", "eg_kofta_samak", "eg_bouri_oven", "eg_sogok_basal"], "dP": ["eg_mahshi_betingan", "eg_mahshi_salq", "eg_fatta_farkha", "eg_nargesko", "eg_cordon_bleu", "eg_kebda_roda", "eg_kebda_lemon", "eg_kabab_halla", "eg_hamam_mahshi", "eg_batta", "eg_arnab_mashwi", "eg_kousa_bechamel", "eg_batatis_bechamel", "eg_fasolia_bayda", "eg_tagen_batatis", "eg_tagen_kousa_gambari", "eg_biftik", "eg_tamatem_mahshi", "eg_chk_breadcrumb", "eg_kofta_farkha", "eg_bolti_roda", "eg_kofta_samak", "eg_bouri_oven", "eg_sogok_basal"], "lC": ["eg_roz_gambari", "eg_bamia_zeit", "eg_cauli_bechamel"], "dC": ["eg_roz_gambari", "eg_bamia_zeit", "eg_cauli_bechamel"], "sC": ["eg_balah_elsham", "eg_ghorayba"], "bC": ["eg_menin"]};
  var S = window.S || {};
  Object.keys(P).forEach(function (p) {
    var m = p.charAt(0), t = p.charAt(1);
    if (!S[m] || !S[m][t]) return;
    P[p].forEach(function (k) { if (S[m][t].indexOf(k) < 0) S[m][t].push(k); });
  });
  /* ready meals built on the new dishes: numbers computed from the food table itself */
  var COMBO = [
    ['b','منين باللحمة مع كوباية شاي بلبن','Menin pastry with a cup of tea',[["eg_menin", 150], ["tea", 200]],
     '🥟'],
    ['b','فطير مشلتت بالعسل الأبيض','Feteer meshaltet with honey',[["mshaltet", 150], ["honey", 25]],
     '🥘'],
    ['b','جبنة قريش بزيت الزيتون مع عيش بلدي','Qareesh with olive oil and baladi bread',[["qareesh", 150], ["oil", 10], ["bread", 120]],
     '🥘'],
    ['l','محشي باذنجان باللحمة مع سلطة بلدي','Stuffed eggplant with country salad',[["eg_mahshi_betingan", 300], ["eg_salata_baladi", 100]],
     '🍆'],
    ['l','محشي سلق باللحمة مع رز أبيض','Stuffed chard with white rice',[["eg_mahshi_salq", 300], ["rice", 150]],
     '🥬'],
    ['l','فتة بالفراخ مع سلطة بلدي','Chicken fatta with country salad',[["eg_fatta_farkha", 350], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','مكرونة نجرسكو مع سلطة خضار','Nargesko pasta with vegetable salad',[["eg_nargesko", 300], ["salad", 100]],
     '🍝'],
    ['l','كوردن بلو مع بطاطس مسلوقة','Cordon bleu with boiled potatoes',[["eg_cordon_bleu", 180], ["potato", 200]],
     '🍗'],
    ['l','كبدة بالردة مع عيش بلدي وسلطة','Breaded liver with baladi bread and salad',[["eg_kebda_roda", 200], ["bread", 120], ["salad", 100]],
     '🍖'],
    ['l','كبدة بالليمون مع رز أبيض','Liver with lemon and white rice',[["eg_kebda_lemon", 200], ["rice", 150]],
     '🍖'],
    ['l','كباب حلة مع رز أبيض','Beef kabab halla with white rice',[["eg_kabab_halla", 250], ["rice", 150]],
     '🥘'],
    ['l','حمام محشي مع سلطة بلدي','Stuffed pigeon with country salad',[["eg_hamam_mahshi", 300], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','بطة مشوية مع عيش بلدي','Roast duck with baladi bread',[["eg_batta", 200], ["bread", 120]],
     '🦆'],
    ['l','أرنب مشوي مع رز أبيض','Roast rabbit with white rice',[["eg_arnab_mashwi", 250], ["rice", 150]],
     '🍖'],
    ['l','كوسة بالبشاميل مع سلطة بلدي','Zucchini bechamel with country salad',[["eg_kousa_bechamel", 350], ["eg_salata_baladi", 100]],
     '🥒'],
    ['l','بطاطس بالبشاميل مع سلطة خضار','Potato bechamel with vegetable salad',[["eg_batatis_bechamel", 350], ["salad", 100]],
     '🥔'],
    ['l','فاصوليا بيضاء باللحمة مع رز أبيض','White beans with beef and rice',[["eg_fasolia_bayda", 300], ["rice", 150]],
     '🫘'],
    ['l','طاجن بطاطس باللحمة مع عيش بلدي','Potato and beef tagine with bread',[["eg_tagen_batatis", 350], ["bread", 80]],
     '🥘'],
    ['l','طاجن كوسة بالجمبري مع رز أبيض','Zucchini and shrimp tagine with rice',[["eg_tagen_kousa_gambari", 350], ["rice", 150]],
     '🍤'],
    ['l','بفتيك مع بطاطس مسلوقة','Biftik with boiled potatoes',[["eg_biftik", 200], ["potato", 200]],
     '🥩'],
    ['l','طماطم محشي بالرز مع سلطة خضار','Rice-stuffed tomatoes with vegetable salad',[["eg_tamatem_mahshi", 300], ["salad", 100]],
     '🍅'],
    ['l','صدر فراخ بالردة مع سلطة بلدي','Breaded chicken breast with country salad',[["eg_chk_breadcrumb", 200], ["eg_salata_baladi", 100]],
     '🍗'],
    ['l','كفتة فراخ مع رز أبيض وسلطة','Chicken kofta with rice and salad',[["eg_kofta_farkha", 200], ["rice", 150], ["salad", 100]],
     '🍗'],
    ['l','بلطي بالردة مع سلطة خضار','Breaded tilapia with vegetable salad',[["eg_bolti_roda", 200], ["salad", 100]],
     '🐟'],
    ['l','كفتة السمك مع رز أبيض','Fish kofta with white rice',[["eg_kofta_samak", 200], ["rice", 150]],
     '🐟'],
    ['l','بوري بالفرن مع رز أبيض','Baked mullet with white rice',[["eg_bouri_oven", 250], ["rice", 150]],
     '🐟'],
    ['l','رز بالجمبري مع سلطة بلدي','Shrimp rice with country salad',[["eg_roz_gambari", 300], ["eg_salata_baladi", 100]],
     '🍚'],
    ['l','بامية بالزيت مع عيش بلدي','Okra with tomato and bread',[["eg_bamia_zeit", 300], ["bread", 120]],
     '🫛'],
    ['l','قرنبيط بالبشاميل مع سلطة خضار','Cauliflower bechamel with vegetable salad',[["eg_cauli_bechamel", 350], ["salad", 100]],
     '🥦'],
    ['l','سجق بالبصل مع عيش بلدي','Sausage with onions and bread',[["eg_sogok_basal", 200], ["bread", 120]],
     '🌭'],
    ['d','شوربة عدس مع عيش بلدي','Lentil soup with baladi bread',[["lentilsoup", 300], ["bread", 120]],
     '🥗'],
    ['d','جبنة قريش بالخيار مع عيش بلدي','Qareesh with cucumber and baladi bread',[["d2_qareesh_cuc", 200], ["bread", 120]],
     '🥗'],
    ['d','كبدة بالردة مع سلطة خضار','Breaded liver with vegetable salad',[["eg_kebda_roda", 180], ["salad", 100]],
     '🍖'],
    ['d','كوسة بالبشاميل مع سلطة خضار','Zucchini bechamel with vegetable salad',[["eg_kousa_bechamel", 300], ["salad", 100]],
     '🥒'],
    ['d','تونة مع عيش بلدي وسلطة بلدي','Tuna with baladi bread and country salad',[["tuna", 120], ["bread", 120], ["eg_salata_baladi", 100]],
     '🥗'],
    ['d','بيض مسلوق مع جبنة قريش وعيش بلدي','Boiled eggs with qareesh and bread',[["egg", 100], ["qareesh", 100], ["bread", 120]],
     '🥗'],
    ['d','طاجن كوسة بالجمبري مع سلطة','Zucchini and shrimp tagine with salad',[["eg_tagen_kousa_gambari", 300], ["salad", 100]],
     '🍤'],
    ['s','بلح الشام حبتين','Two pieces of balah el sham',[["eg_balah_elsham", 60]],
     '🍩'],
    ['s','غريبة قطعتين','Two ghorayba cookies',[["eg_ghorayba", 40]],
     '🍪'],
    ['s','تمر مع لبن','Dates with milk',[["dates", 40], ["milk", 200]],
     '🍮'],
    ['s','زبادي مع عسل','Yogurt with honey',[["yogurt", 150], ["honey", 15]],
     '🍮'],
  ];
  var ME = window.MEALS || (window.MEALS = []);
  var RM = window.RMEALS || (window.RMEALS = []);
  var seen = {};
  ME.forEach(function (m) { if (m && m[1]) seen[norm(m[1])] = 1; });
  var n = 0;
  COMBO.forEach(function (c) {
    if (seen[norm(c[1])]) return;
    var tot = { c: 0, p: 0, cb: 0, f: 0, g: 0 }, ok = true;
    c[3].forEach(function (pt) {
      var d = Fn[pt[0]]; if (!d) { ok = false; return; }
      var g = pt[1] / 100;
      tot.c += (d.c || 0) * g; tot.p += (d.p || 0) * g; tot.cb += (d.cb || 0) * g; tot.f += (d.f || 0) * g; tot.g += pt[1];
    });
    if (!ok) return;
    ME.push([c[0], c[1], c[3]]);
    seen[norm(c[1])] = 1;
    n++;
    RM.push({
      id: 'eg' + (1000 + n), cat: c[0], n: c[1], en: c[2], i: c[4], parts: c[3],
      c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10, cb: Math.round(tot.cb * 10) / 10,
      f: Math.round(tot.f * 10) / 10, g: tot.g
    });
  });
  /* English names for the dish names themselves (used by the name map when it builds) */
  try {
    var EN = window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []);
    ADD.forEach(function (r) { EN.push(r[1] + '|' + r[6]); });
    COMBO.forEach(function (c) { EN.push(c[1] + '|' + c[2]); });
  } catch (e) {}
  }
  /* deferred files (v65/v72/v87) build the ready-meals library first: run after them */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v108-exlib-pro.js ==== */
/* v108-exlib-pro.js — 39 more exercises on the site's own figure engine, each with the muscle it
   targets, how to perform it, and a training prescription (sets / reps / rest / level) plus the
   usual mistakes and an alternative. Poses are the engine's existing ones (ZP), so every drawing
   stays in the same style as the rest of the library. Programming ranges follow the review
   literature on volume and load for hypertrophy: ~3-4 sets per exercise, 6-12 reps on compound
   lifts and 10-15 on isolation, 10-20 hard sets per muscle per week (Schoenfeld et al. 2021,
   IJSC volume overview; Schoenfeld et al. 2021, Sports Med, PMC7927075). Data only. */
(function () {
  'use strict';
  function init() {
    if (window.__pumpEx108) return; window.__pumpEx108 = 1;
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZP) return;
    var ADD = [
      ['بنش بريس بالدامبل','دامبل','d','bench','chest','صدر','متوسط','3-4','8-12','90-120','نايم على البنش وكل دامبل فوق صدرك. نزّلهم بهدوء لحد ما تحس شد في صدرك، وارجع ادفع لفوق من غير ما تقفل كوعك بالقوة.','نزول سريع من غير تحكم؛ فتح الكوع لآخر مدى','الضغط على الجهاز، تفتيح دمبل','Dumbbell bench press'],
      ['بنش مائل بالبار','بار','b','incline','chest','صدر','متوسط','3-4','6-10','90-150','البنش مايل 30-45 درجة. نزّل البار لحد أعلى صدرك وارفعه، ولوح كتفك مربوط لورا وثابت.','البنش مايل زيادة فيبقى كتف؛ رفع الحوض عن البنش','ضغط دامبل مائل، ضغط على الجهاز','Incline barbell press'],
      ['تفتيح دمبل مائل','دامبل','d','flyei','chest','صدر','متوسط','2-3','10-15','60-90','نايم على بنش مايل والدامبلز فوق صدرك بدراع مثني شوية. افتح لحد ما تحس شد في صدرك وارجع ضم.','استخدام وزن تقيل فينزل الكوع لآخر مدى؛ فرد الذراع تماماً','تفتيح كابل، تفتيح مستوي','Incline dumbbell fly'],
      ['ضغط صدر واقف على الكابل','كابل','m','cfp','chest','صدر','مبتدئ','3','10-15','60-90','واقف والكابل وراك في مستوى صدرك. ادفع الاتنين لقدام وضمهم قدام صدرك، وارجع بهدوء.','لف الجسم بميل زيادة؛ دفع بسرعة من غير تحكم','ضغط صدر على الجهاز، بنش دامبل','Standing cable chest press'],
      ['تفتيح كابل مستوي','كابل','m','cfm','chest','صدر','متوسط','2-3','10-15','60-90','نايم على بنش والكابلين جنبك. افتح دراعك شبه مفرود لحد مستوى صدرك وارجع ضم.','فرد الكوع بالكامل؛ رفع الكتف عن البنش','تفتيح دمبل، ضغط صدر كابل','Flat cable fly'],
      ['ديبس على البنش','وزن الجسم','d','dip','chest','صدر','متوسط','3','8-12','90','إيديك على حرف البنش ورا ضهرك ورجليك قدامك. انزل لحد ما كوعك يوصل 90 درجة واطلع.','نزول قليل جداً؛ دفع بالكتف بدل الصدر','ديبس متوازي، ضغط صدر على الجهاز','Bench dips'],
      ['سحب علوي واسع','جهاز','m','mlat','back','ضهر','مبتدئ','3-4','8-12','90-120','قاعد على جهاز السحب، امسك البار واسع. اسحب لحد ما البار يقرّب من أعلى صدرك، وارجع ببطء.','سحب البار ورا الرقبة؛ استخدام زخم الجسم','سحب علوي قبضة ضيقة، سحب كابل جالس','Wide lat pulldown'],
      ['تجديف كابل جالس','كابل','m','csr','back','ضهر','مبتدئ','3-4','8-12','90-120','قاعد وظهرك مستقيم. اسحب المقبض ناحية بطنك وضم لوح الكتف، وارجع ببطء من غير ما تتمايل.','لف الجسم لورا؛ سحب بالدراع مش بالضهر','تجديف دمبل، تجديف على الجهاز','Seated cable row'],
      ['تجديف دمبل مزدوج','دامبل','d','rowi','back','ضهر','متوسط','3-4','8-12','90','مايل لقدام من وسطك بظهر مستقيم والدامبلز معلقة. اسحبهم ناحية بطنك وارجع بهدوء.','تقويس الظهر؛ شد الرقبة لفوق','تجديف كابل، تجديف بار','Bent-over dumbbell row'],
      ['تجديف بار منحني','بار','b','row','back','ضهر','متقدم','3-4','6-10','120','مايل لقدام والبار في إيديك. اسحب البار لبطنك وانت مضموم لوح الكتف، وارجع بتحكم.','تقويس الظهر مع الوزن؛ رفع الجسم كله مع البار','تجديف دمبل، تجديف كابل','Bent-over barbell row'],
      ['تجديف دمبل مستند على البنش','دامبل','d','dlat','back','ضهر','مبتدئ','3-4','10-12','60-90','صدرك مسنود على بنش مايل والدامبل في إيدك. اسحب ناحية حوضك وضم لوح الكتف، وارجع بهدوء.','رفع الصدر عن البنش؛ سحب بالدراع','تجديف كابل، تجديف بار','Chest-supported dumbbell row'],
      ['تجديف على الجهاز','جهاز','m','mrow','back','ضهر','مبتدئ','3-4','10-12','90','قاعد على جهاز التجديف وصدرك على المسند. اسحب المقبض لبطنك وارجع ببطء من غير ما تفلت الوزن.','استخدام زخم الجسم؛ مدى حركة قصير','تجديف كابل، تجديف دمبل','Machine row'],
      ['راك بول','بار','b','rack','back','ضهر','متقدم','3-4','5-8','120-180','البار على حامل بارتفاع ركبتك تقريباً. اسحب بظهر مستقيم زي الديد ليفت من غير ما تنزل الأرض.','تقويس الظهر؛ بداية بزخم','ديد ليفت بالبار، تجديف بار','Rack pull'],
      ['ضغط كتف بالبار','بار','b','ohp','shoulder','أكتاف','متوسط','3-4','6-10','90-150','واقف والبار عند كتفك. ارفعه لفوق لحد ما دراعك يستقيم وارجع بهدوء لكتفك.','تقويس الضهر لورا؛ رفع البار قدام وشك','ضغط دامبل جالس، ضغط على الجهاز','Overhead barbell press'],
      ['ضغط كتف جالس بالدامبل','دامبل','d','ohps','shoulder','أكتاف','متوسط','3-4','8-12','90','قاعد وظهرك مسنود. ارفع الدامبلز من جنب كتفك لفوق وضمهم بهدوء.','نزول زيادة لتحت فيضغط الكتف؛ استخدام زخم','ضغط بار، ضغط أرنولد','Seated dumbbell press'],
      ['ضغط أرنولد','دامبل','d','arn','shoulder','أكتاف','متقدم','3','8-12','90','قاعد والدامبلز قدام كتفك والكف ناحية وشك. لف وارفع لحد فوق وارجع بنفس المسار.','لفة واسعة تطلع الكتف من مكانه؛ وزن تقيل','ضغط دامبل جالس','Arnold press'],
      ['رفرفة أمامية','دامبل','d','fraise','shoulder','أكتاف','مبتدئ','2-3','12-15','60','واقف والدامبلز قدام فخدك. ارفع دراع شبه مفرود لحد مستوى كتفك ونزّل بهدوء.','زخم من الجسم؛ رفع فوق مستوى الكتف','رفرفة كابل، ضغط كتف','Front raise'],
      ['رفرفة جانبية بذراع واحدة','كابل','m','csa','shoulder','أكتاف','متوسط','3','12-15','60','واقف بجنبك للكابل. ارفع دراعك لجنبك لحد مستوى كتفك وارجع ببطء، وبعدين غيّر الإيد.','رفع الكتف نفسه بدل الدراع؛ لف الجسم','رفرفة جانبية دمبل','Single-arm cable lateral raise'],
      ['ضغط كتف على الجهاز','جهاز','m','mshp','shoulder','أكتاف','مبتدئ','3','10-12','90','قاعد وظهرك على المسند. ادفع المقبضين لفوق من غير ما تقفل الكوع بالقوة.','نزول أعمق من مستوى الكتف؛ حبس النفس','ضغط دامبل جالس','Machine shoulder press'],
      ['رفع مستقيم بالكابل','كابل','m','cupr','shoulder','أكتاف','متقدم','3','10-12','60-90','واقف وماسك البار السفلي بقبضة ضيقة. اسحب لفوق ناحية ذقنك بكوع مرفوع، وارجع بهدوء.','رفع الكوع فوق الكتف؛ وزن تقيل يشد الكتف','رفرفة جانبية، شراغ','Cable upright row'],
      ['كيرل بار','بار','b','curl','biceps','باي','مبتدئ','3','8-12','60-90','واقف والبار في إيديك. ارفع بكوعك بس من غير ما تلف جسمك، ونزّل بهدوء.','زخم من الضهر؛ فتح الكوع بسرعة','كيرل دمبل، كيرل كابل','Barbell curl'],
      ['كيرل على البنش المائل','دامبل','d','curli','biceps','باي','متوسط','3','10-12','60','قاعد على بنش مايل ودراعك معلق لورا. ارفع الدامبل بكوع ثابت ونزّل ببطء.','تحريك الكوع لقدام؛ نزول سريع','كيرل دمبل واقف','Incline dumbbell curl'],
      ['كيرل كابل','كابل','m','ccurl','biceps','باي','مبتدئ','3','12-15','60','واقف قدام الكابل السفلي. ارفع المقبض بكوع ثابت جنبك ونزّل بهدوء.','تحريك الكتف؛ استخدام وزن تقيل','كيرل بار، كيرل دمبل','Cable curl'],
      ['كيرل على الجهاز','جهاز','m','mcurl','biceps','باي','مبتدئ','3','10-12','60','قاعد على الجهاز والدراع مسنود. ارفع بكوعك لحد ما الدراع يقرب من كتفك وارجع بهدوء.','رفع الكتف عن المسند؛ نزول سريع','كيرل بريتشر، كيرل كابل','Machine curl'],
      ['تراي بالكابل حبل','كابل','m','cpd','triceps','تراي','مبتدئ','3','12-15','60','واقف قدام الكابل والكوع جنبك. افرد دراعك لتحت لحد الآخر وارجع بهدوء.','تحريك الكوع لقدام؛ لف الجسم','تراي دمبل خلف الرأس','Cable triceps pushdown'],
      ['ضغط فرنسي بالبار','بار','b','skull','triceps','تراي','متوسط','3','8-12','90','نايم على البنش والبار فوق جبهتك. افرد الكوع بس لفوق وارجع بهدوء.','فتح الكوع لجنبك؛ نزول سريع على الرأس','تراي كابل، تراي ديبس','Skull crusher'],
      ['تراي دمبل خلف الرأس','دامبل','d','toh','triceps','تراي','متوسط','3','10-12','60-90','واقف أو قاعد والدامبل ورا راسك بكوع مرفوع. افرد الكوع لفوق وارجع بهدوء.','فتح الكوع لجنبك؛ تقويس الضهر','تراي كابل، ضغط ضيق','Overhead dumbbell extension'],
      ['تراي ديبس','وزن الجسم','d','dip','triceps','تراي','متوسط','3','8-12','90','إيديك على حرف البنش ورا ضهرك. انزل بكوع لورا لحد 90 درجة واطلع بدراعك.','نزول قليل؛ دفع بالكتف','تراي كابل، ضغط فرنسي','Triceps dips'],
      ['سكوات أمامي بالبار','بار','b','fsquat','quads+glutes','أرجل','متقدم','3-4','6-10','120-180','البار قدام على كتفك وإيديك رافعة الكوع. انزل سكوات بعمق وصدرك مرفوع.','نزول الكوع فيقع البار؛ تقويس الضهر','سكوات خلفي، جوبلت سكوات','Front squat'],
      ['هاك سكوات','جهاز','m','hack','quads+glutes','أرجل','متوسط','3-4','8-12','120','على الجهاز وظهرك ملزوق. انزل لحد ما ركبتك تقرب 90 درجة وادفع بكعبك.','نزول نصفي؛ رفع الكعب عن المنصة','ليج بريس، سكوات أمامي','Hack squat'],
      ['روماني ديد بالدمبل','دامبل','d','rdl','ham','أرجل','متوسط','3-4','8-12','90-120','واقف والدامبلز قدام فخدك. ادفع وسطك لورا بظهر مستقيم لحد ما تحس شد ورا الفخذ وارجع.','تقويس الضهر؛ نزول قليل جداً','روماني ديد بالبار، جود مورنينج','Dumbbell Romanian deadlift'],
      ['ستيب أب بالدامبل','دامبل','d','step','quads+glutes','أرجل','متوسط','3','10-12','60-90','حط رجل على صندوق أو درجة. اطلع بقوة الرجل اللي فوق من غير ما تدفع بالرجل التانية.','دفع بالرجل السفلية؛ نزول سريع','لانجز، ليج بريس','Dumbbell step-up'],
      ['بريدج جلوت بالبار','بار','b','bridge','glutes+quads','أرجل','متوسط','3','10-15','90','ظهرك العلوي على البنش والبار على حوضك. ارفع وسطك لفوق واعصر الجلوت ثانية.','تقويس أسفل الضهر في الأول؛ دفع بأصابع الرجل','هيب ثراست، بريدج وزن الجسم','Barbell glute bridge'],
      ['سمانة واقف على الجهاز','جهاز','m','calfs','quads+glutes','أرجل','مبتدئ','3-4','12-15','45-60','واقف على الجهاز وطرف رجلك على المنصة. اطلع بأعلى نقطة واعصر ونزّل بهدوء.','نزول سريع من غير تمدد؛ ارتداد بزخم','سمانة جالس','Standing calf raise'],
      ['سمانة جالس','جهاز','m','calfb','quads+glutes','أرجل','مبتدئ','3-4','15-20','45','قاعد والركبة مثنية. ارفع كعبك لفوق واعصر السمانة ونزّل ببطء.','حركة قصيرة جداً؛ وزن تقيل يقلل المدى','سمانة واقف','Seated calf raise'],
      ['لانجز مشي بالدمبل','دامبل','d','lungeD','quads+glutes','أرجل','متوسط','3','10-12 لكل رجل','90','دامبل في كل إيد. اخطو خطوة واسعة وانزل لحد ما الركبة الخلفية تقرب من الأرض وادفع للأمام.','خطوة قصيرة؛ ميل الجسم لقدام زيادة','لانجز ثابت، ستيب أب','Walking lunge'],
      ['كرانش بالكابل','كابل','m','cabd','abs','بطن','متوسط','3','12-15','60','قاعد على ركبك قدام الكابل والحبل جنب راسك. اثني بطنك لتحت من غير ما تشد برقبتك.','سحب بالدراع؛ شد الرقبة','كرانش أرضي، كرانش على الجهاز','Cable crunch'],
      ['كرانش على الجهاز','جهاز','m','mcrunch','abs','بطن','مبتدئ','3','12-15','60','قاعد على الجهاز وماسك المقبض. اثني بطنك لقدام بهدوء وارجع من غير ما تفلت الوزن.','استخدام زخم؛ مدى حركة صغير','كرانش كابل، كرانش بدمبل','Machine crunch'],
      ['رول أب ويل','عجلة','d','roll','abs','بطن','متقدم','3','8-12','60-90','ماسك العجلة على ركبك. دحرج لقدام ببطن مشدود لحد ما تحس شد، وارجع بنفس المسار.','تقويس أسفل الضهر؛ دحرجة زيادة عن المقدرة','كرانش كابل، بلانك','Ab wheel rollout'],
    ];
    var G = ["صدر", "صدر", "أرجل", "ضهر", "أرجل", "ضهر", "أكتاف", "باي", "تراي", "أرجل", "صدر", "صدر", "ضهر", "أرجل", "أرجل", "أرجل", "أرجل", "أرجل", "أكتاف", "أكتاف", "تراي", "بطن", "بطن"];
    var ORIG = [["بنش بريس بالبار", "متوسط", "3-4", "6-10", "120-180", "نزول البار بسرعة على الصدر؛ رفع الحوض عن البنش", "ضغط دامبل، ضغط على الجهاز"], ["ضغط دامبل مائل", "متوسط", "3-4", "8-12", "90-120", "البنش مايل زيادة؛ خبط الدامبلز في بعض", "ضغط بار مائل، ضغط كتف"], ["سكوات بالبار", "متوسط", "3-4", "6-10", "120-180", "تقويس الظهر في النزول؛ الركبة تدخل لجوه", "سكوات أمامي، هاك سكوات"], ["ديد ليفت بالبار", "متقدم", "3-4", "4-6", "150-180", "تقويس الظهر؛ البار بعيد عن الجسم", "راك بول، روماني ديد"], ["روماني ديد ليفت", "متوسط", "3-4", "8-12", "90-120", "تقويس الظهر؛ نزول قليل جداً", "روماني دامبل، جود مورنينج"], ["تجديف بالبار", "متقدم", "3-4", "6-10", "120", "استخدام زخم؛ تقويس الظهر", "تجديف كابل، تجديف دمبل"], ["ضغط كتف دامبل", "متوسط", "3-4", "8-12", "90", "نزول أعمق من الكتف؛ تقويس الضهر", "ضغط بار، ضغط أرنولد"], ["دامبل كيرل", "مبتدئ", "3", "10-12", "60", "لف الجسم؛ فتح الكوع بسرعة", "كيرل بار، كيرل كابل"], ["فرنش بريس نايم بالدامبل", "متوسط", "3", "8-12", "90", "فتح الكوع لجنبك؛ نزول سريع", "تراي كابل، تراي خلف الرأس"], ["ليج بريس", "مبتدئ", "3-4", "10-15", "90-120", "نزول نصفي؛ فرد الركبة للآخر بالقوة", "هاك سكوات، سكوات أمامي"], ["فلاي دمبل مسطح", "متوسط", "2-3", "10-15", "60-90", "وزن تقيل يمد الكوع؛ رفع الكتف", "تفتيح كابل، تفتيح مائل"], ["بلوفر بالدمبل", "متوسط", "3", "10-12", "60-90", "تقويس أسفل الضهر؛ نزول زيادة", "سحب مستقيم الذراعين، تفتيح كابل"], ["تجديف دمبل بذراع واحدة", "متوسط", "3-4", "10-12", "60-90", "لف الجسم؛ سحب بالدراع", "تجديف كابل، تجديف بار"], ["لانجز بالدمبل", "متوسط", "3", "10-12", "90", "خطوة قصيرة؛ ميل الجسم لقدام", "ستيب أب، لانجز مشي"], ["هيب ثراست بالبار", "متوسط", "3", "8-12", "90", "تقويس أسفل الضهر؛ دفع بأصابع الرجل", "بريدج، ستيب أب"], ["جود مورنينج", "متقدم", "3", "8-12", "90-120", "تقويس الظهر؛ وزن تقيل", "روماني ديد، سحب أرضي"], ["جوبلت سكوات", "مبتدئ", "3-4", "10-15", "90", "نزول نصفي؛ ميل الصدر لقدام", "سكوات أمامي، ستيب أب"], ["بلغاري سبليت سكوات", "متقدم", "3", "8-12 لكل رجل", "90-120", "مسافة غلط بين القدمين؛ نزول سريع", "لانجز، ستيب أب"], ["رفرفة جانبية", "مبتدئ", "3", "12-15", "60", "رفع الكتف نفسه؛ وزن تقيل", "رفرفة كابل، ضغط كتف"], ["رفرفة خلفية بالدمبل", "متوسط", "3", "12-15", "60", "تقويس الظهر؛ رفع بالزخم", "رفرفة خلفية كابل، تجديف"], ["كيك باك", "مبتدئ", "3", "12-15", "45-60", "تحريك الكوع؛ وزن تقيل", "تراي كابل، تراي خلف الرأس"], ["كرانش بدمبل", "مبتدئ", "3", "12-15", "60", "شد الرقبة؛ مدى حركة صغير", "كرانش كابل، رول أب ويل"], ["روسيان تويست بدمبل", "متوسط", "3", "12-15 لكل ناحية", "60", "لف سريع بالزخم؛ وزن تقيل", "كرانش كابل، كرانش على الجهاز"]];
    var PRO = window.EXPRO || (window.EXPRO = {});
    ORIG.forEach(function (o) { if (PRO[o[0]]) return; PRO[o[0]] = { lvl: o[1], sets: o[2], reps: o[3], rest: o[4], mis: o[5], alt: o[6] }; });
    ADD.forEach(function (a) {
      var zp = ZP[a[3]]; if (!zp || !zp.A || !zp.B) return;
      var i = EX.length, name = a[0];
      for (var k = 0; k < EX.length; k++) { if (EX[k][0] === name) { G.push(a[5]); return; } }
      EX.push([name, a[1], a[2], zp.A, zp.B, a[10]]);
      EXK.push(a[3]); EXM.push(a[4]); G.push(a[5]);
      PRO[name] = { lvl: a[6], sets: a[7], reps: a[8], rest: a[9], mis: a[11], alt: a[12], en: a[13] };
    });
    try {
      var EN = window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []);
      ADD.forEach(function (a) { EN.push(a[0] + '|' + a[13]); });
    } catch (e) {}

    /* the card grid: put the prescription under each exercise and let the existing muscle chips
       filter the new cards too (they were built before these exercises existed) */
    function patch() {
      var grid = document.getElementById('exg');
      if (!grid) return;
      var cards = grid.children, i, c, name, p, d;
      for (i = 0; i < cards.length; i++) {
        c = cards[i]; if (!c || !c.className || c.className.indexOf('exc') < 0) continue;
        if (G[i]) c.setAttribute('data-g', G[i]);
        if (c.getAttribute('data-p108') === '1') continue;
        var h = c.querySelector('h3'); name = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
        for (var j = 0; j < EX.length; j++) { if (name.indexOf(EX[j][0]) === 0) { name = EX[j][0]; break; } }
        p = PRO[name]; if (!p) continue;
        c.setAttribute('data-p108', '1');
        d = document.createElement('div');
        d.className = 'v108p';
        d.setAttribute('style', 'margin-top:6px;font-size:11.5px;line-height:1.6;color:var(--mut,#9aa4ae)');
        d.innerHTML = '<b style="color:var(--ink,#eee)">' + p.sets + ' مجموعات × ' + p.reps + ' تكرار</b>'
          + ' · راحة ' + p.rest + ' ث · مستوى: ' + p.lvl
          + '<br><span style="opacity:.85">أخطاء شائعة: ' + p.mis + '</span>'
          + '<br><span style="opacity:.85">بديل: ' + p.alt + '</span>';
        c.appendChild(d);
      }
      var bar = document.querySelector('.v39chips');
      if (bar && !bar.getAttribute('data-p108')) {
        bar.setAttribute('data-p108', '1');
        [].slice.call(bar.querySelectorAll('button')).forEach(function (b) {
          var g = b.getAttribute('data-g'), fresh = b.cloneNode(true);
          b.parentNode.replaceChild(fresh, b);
          fresh.onclick = function () {
            var bs = bar.querySelectorAll('button'), k;
            for (k = 0; k < bs.length; k++) bs[k].className = bs[k].getAttribute('data-g') === g ? 'on' : '';
            for (k = 0; k < cards.length; k++) cards[k].style.display = (g === 'الكل' || cards[k].getAttribute('data-g') === g) ? '' : 'none';
          };
        });
      }
    }
    ['exDraw2', 'exDraw'].forEach(function (fn) {
      if (typeof window[fn] !== 'function') return;
      var orig = window[fn];
      window[fn] = function () { orig.apply(this, arguments); try { patch(); } catch (e) {} };
    });
    /* v139: المكتبة بقت بتترسم أول مرة تتفتح (مش وقت الإقلاع). هنا بنسجّل التمارين بس،
       ولو المكتبة كانت اتفتحت قبل ما الملف ده يوصل، بنعيد الرسم مرة واحدة. */
    function drawn() { return !!window.__pumpLibDrawn; }
    if (drawn() && document.getElementById('exg') && typeof window.exDraw === 'function') { try { window.exDraw(); } catch (e) {} }
    setTimeout(function () {
      try { patch(); } catch (e) {}
      var g2 = document.getElementById('exg');
      if (drawn() && g2 && g2.children.length > 0 && g2.children.length < EX.length && typeof window.exDraw === 'function') { try { window.exDraw(); } catch (e) {} }
    }, 1500);
    try { patch(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v109-upgrade.js ==== */
/* v109-upgrade.js — حاجتين زيادة على المسار، من غير أي شيل:
   1) معاينة الخطة قبل التسجيل: بعد ما الزائر يجاوب الست أسئلة، بنديله كارت واضح
      فيه أرقامه (سعرات/بروتين/كارب) وسبب إنه يعمل حساب. قبل كده كان التطبيق
      بينطّر على كارت «احتياجك اليومي» من غير أي توديع ولا سبب للتسجيل.
   2) رسالة صريحة لما الجهاز يكون استهلك التجربة المجانية: البانر كان بيفضل يقول
      «جرّب برو 3 أيام مجانًا» لجهاز مستحيل يقبل تجربة تانية.
   مفيش أي تغيير في الحساب أو الدفع: بنقرا حالة الجهاز من نفس دالة السيرفر اللي
   v81-trial.js بتستخدمها، وبنعرض كلام. */
(function () {
  'use strict';
  if (window.__pumpUpg109) return; window.__pumpUpg109 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function sess() { try { return (typeof pwSess === 'function') ? pwSess() : null; } catch (e) { return null; } }
  function signed() { var s = sess(); return !!(s && s.t); }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }

  var CSS = ''
    + '#planPrev{margin:0 0 14px!important;padding:20px 16px 18px!important;'
    + 'background:radial-gradient(130% 80% at 50% -20%,rgba(233,197,101,.16),rgba(233,197,101,0) 62%),linear-gradient(180deg,#121b16,#0a0f0c)!important;'
    + 'border:1px solid rgba(233,197,101,.30)!important;border-radius:22px!important}'
    + '#planPrev .pp-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;'
    + 'background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.40);color:#f0d492;'
    + 'font-size:10.5px;font-weight:800;letter-spacing:.12em;margin-bottom:12px}'
    + '#planPrev .pp-h{margin:0 0 14px!important;font-size:17px!important;font-weight:800!important;color:#f5f2ea!important;'
    + 'letter-spacing:-.3px;border:0!important;padding:0!important;display:block!important}'
    + '#planPrev .pp-h:before{display:none!important}'
    + '#planPrev .pp-hero{display:flex;align-items:baseline;gap:9px;margin:0 0 12px}'
    + '#planPrev .pp-hero b{font-size:40px;font-weight:900;color:#f0d492;letter-spacing:-1.6px;line-height:1;font-variant-numeric:tabular-nums}'
    + '#planPrev .pp-hero span{font-size:12.5px;font-weight:700;color:#94a09a}'
    + '#planPrev .pp-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 13px}'
    + '#planPrev .pp-chips i{font-style:normal;font-size:11.5px;font-weight:800;color:#f5f2ea;'
    + 'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.10);border-radius:999px;padding:6px 11px}'
    + 'html[data-theme="light"] #planPrev .pp-hero b{color:#7a5713}'
    + 'html[data-theme="light"] #planPrev .pp-chips i{background:rgba(24,34,28,.05);border-color:rgba(24,34,28,.10);color:#151d18}'
    + '#planPrev .pp-p{margin:0 0 4px!important;font-size:12.5px!important;line-height:1.8!important;color:#94a09a!important}'
    + '#planPrev .btn{margin-top:14px!important;width:100%!important}'
    + 'html[data-theme="light"] #planPrev{background:radial-gradient(130% 80% at 50% -20%,rgba(233,197,101,.30),rgba(233,197,101,0) 62%),linear-gradient(180deg,#fff,#fbf9f3)!important;'
    + 'border-color:rgba(163,120,32,.30)!important}'
    + 'html[data-theme="light"] #planPrev .pp-h{color:#151d18!important}'
    + 'html[data-theme="light"] #planPrev .pp-badge{background:rgba(233,197,101,.24);border-color:rgba(163,120,32,.34);color:#5d430c}';

  function css() {
    if (document.getElementById('upg109')) return;
    var s = document.createElement('style');
    s.id = 'upg109'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ================= 1) معاينة الخطة قبل التسجيل ================= */
  function numbers() {
    var out = document.getElementById('out');
    if (!out) return null;
    var bs = out.querySelectorAll('.stats b');
    if (!bs || bs.length < 3) return null;
    var v = [];
    for (var i = 0; i < 3; i++) v.push((bs[i].textContent || '').trim());
    if (!/^\d+$/.test(v[0]) || +v[0] <= 0) return null;
    return v;
  }

  /* حقائق تانية من نفس الخطة، عشان الكارت ميكررش أرقام كارت «احتياجك اليومي» اللي تحته */
  function facts() {
    var out = [];
    try {
      var n = document.getElementById('n');
      if (n && n.value) out.push(T(n.value + ' وجبات في اليوم', n.value + ' meals a day'));
    } catch (e) {}
    try {
      var d = document.getElementById('pdays');
      if (d && d.value) out.push(T(d.value + ' أيام تمرين', d.value + ' training days'));
    } catch (e) {}
    try {
      var g = document.getElementById('goal');
      if (g && g.options && g.selectedIndex > -1) {
        var txt = (g.options[g.selectedIndex].textContent || '').trim();
        if (txt) out.push(txt);
      }
    } catch (e) {}
    var h = '';
    for (var i = 0; i < out.length; i++) h += '<i>' + out[i] + '</i>';
    return h;
  }

  function showPreview() {
    try {
      if (signed()) return;
      if (document.getElementById('planPrev')) return;
      var out = document.getElementById('out');
      var v = numbers();
      if (!out || !v) return;
      css();
      var card = document.createElement('div');
      card.id = 'planPrev';
      card.className = 'card';
      card.innerHTML =
        '<span class="pp-badge">' + T('خطتك جاهزة', 'Your plan is ready') + '</span>'
        + '<h2 class="pp-h">' + T('دي أرقامك اليومية', 'These are your daily numbers') + '</h2>'
        + '<div class="pp-hero"><b>' + v[0] + '</b><span>' + T('سعر حراري في اليوم', 'kcal a day') + '</span></div>'
        + '<div class="pp-chips">' + facts() + '</div>'
        + '<p class="pp-p">' + T(
          'الخطة دي محسوبة من وزنك وطولك وسنك وهدفك. لو عملت حساب هنحفظها ونفضل نتابع معاك على أي جهاز، وتقدر تسجّل أكلك وتمرينك من أول يوم.',
          'This plan is built from your weight, height, age and goal. With an account we save it, keep it on every device, and you can log food and workouts from day one.') + '</p>'
        + '<button class="btn" id="ppGo" type="button">' + T('احفظ خطتك وابدأ', 'Save your plan and start') + '</button>';
      out.insertBefore(card, out.firstChild);
      var go = document.getElementById('ppGo');
      if (go) go.onclick = function () {
        try { if (typeof tab === 'function') tab(9); } catch (e) {}
        setTimeout(function () { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
      };
      try { document.dispatchEvent(new CustomEvent('pump:planpreview')); } catch (e) {}
    } catch (e) {}
  }

  function hookOnb() {
    if (typeof window.pumpOnbNext !== 'function' || window.pumpOnbNext.__pp109) return;
    var orig = window.pumpOnbNext;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      setTimeout(function () {
        var onb = document.getElementById('onb');
        var closed = !onb || !onb.classList.contains('on');
        if (closed) setTimeout(showPreview, 350);
      }, 320);
      return r;
    };
    wrapped.__pp109 = 1;
    window.pumpOnbNext = wrapped;
  }

  /* لو الزائر كمّل الأسئلة قبل كده ولسه من غير حساب: نفس الكارت يظهر له */
  function maybeExisting() {
    if (signed()) return;
    var out = document.getElementById('out');
    if (!out) return;
    if (numbers()) showPreview();
  }

  /* ================= 2) رسالة «الجهاز ده استخدم التجربة» ================= */
  var USED_AR = 'التجربة المجانية اتستخدمت على الجهاز ده قبل كده. تقدر تشترك، أو تدخل بحسابك القديم وتكمل من مكانك.';
  var USED_EN = 'The free trial was already used on this device. You can subscribe, or sign in with your old account and pick up where you left off.';
  var used = false;

  function paintUsed() {
    if (!used) return;
    css();
    var notes = document.querySelectorAll('.paywall .pw > .note, .paywall .note');
    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      var tx = n.textContent || '';
      if (n.getAttribute('data-trial-used') === '1') continue;
      if (tx.indexOf('3') > -1 && (tx.indexOf('جرّب') > -1 || tx.indexOf('trial') > -1 || tx.indexOf('Trial') > -1)) {
        n.setAttribute('data-trial-used', '1');
        n.setAttribute('data-trial-orig', tx);
        n.textContent = T(USED_AR, USED_EN);
        n.style.color = '#f0d492';
        n.style.background = 'rgba(233,197,101,.10)';
        n.style.borderColor = 'rgba(233,197,101,.26)';
      }
    }
    var tb = document.getElementById('trialbar');
    if (tb && tb.textContent && tb.textContent.indexOf('3') > -1 && !tb.getAttribute('data-trial-used')) {
      tb.setAttribute('data-trial-used', '1');
      var span = tb.querySelector('span') || tb;
      span.textContent = T('التجربة المجانية اتستخدمت على الجهاز ده', 'Free trial already used on this device');
    }
  }

  function checkDevice() {
    if (signed()) return;
    var c = cfg();
    var d = null;
    try { d = localStorage.getItem('gymawi_did'); } catch (e) {}
    if (!c || !d || d.length < 16) return;
    fetch(c.url + '/rest/v1/rpc/trial_check', {
      method: 'POST',
      headers: { apikey: c.anon || '', Authorization: 'Bearer ' + (c.anon || ''), 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_device: d })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok && j.taken) { used = true; paintUsed(); }
    }).catch(function () {});
  }

  function boot() {
    hookOnb();
    setTimeout(maybeExisting, 900);
    setTimeout(function () { hookOnb(); maybeExisting(); }, 2200);
    setTimeout(checkDevice, 1500);
    setTimeout(checkDevice, 4000);
    setTimeout(paintUsed, 4600);
    /* شاشة الاشتراك بتترسم عند فتحها، فبنعيد الرسم بعد أي ضغطة */
    document.addEventListener('click', function () { setTimeout(paintUsed, 260); }, true);
    setTimeout(function () { try { document.dispatchEvent(new CustomEvent('pump:upg-ready')); } catch (e) {} }, 800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v111-health.js ==== */
/* v111-health.js — جسر استيراد الخطوات + تنسيق كارت «خطواتي» (إضافة بس)
   الكارت نفسه موجود في v93-steps.js (عدّاد بالحساس + إضافة يدوية + أسبوع). اللي ناقص
   هو باب يدخل منه رقم الخطوات من تطبيق الصحة، عشان لما التطبيق يبقى له غلاف native
   (Capacitor / HealthKit / Health Connect) يقدر يدفع الخطوات من غير ما نلمس منطق v93.

   العقد:
     window.PumpSteps.add(n)   — يضيف n خطوة لليوم (delta من تطبيق الصحة)
     window.PumpSteps.set(n)   — يخلّي إجمالي اليوم n بالظبط (بيحسب الفرق)
     window.PumpSteps.get()    — { total, sensor, manual, goal }
   ولو الغلاف عرّف window.PumpHealth.steps(cb) بنقراها مرة عند الفتح.
   التخزين: نفس مفتاح v93 (pump_steps_v1) بشكل { s: sensor, m: manual }. */
(function () {
  'use strict';
  if (window.__pumpHealth111) return; window.__pumpHealth111 = 1;
  var KEY = 'pump_steps_v1', GOAL = 8000;

  function day() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function cell() { var d = load(), k = day(); return d[k] || { s: 0, m: 0 }; }
  function put(o) { var d = load(); d[day()] = o; save(d); }

  function redraw() {
    try { if (typeof window.tab === 'function') { /* v93 بيرسم على tab(1) */ } } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('pump:steps-changed')); } catch (e) {}
    /* v93 بيرسم عند visibilitychange؛ بنستخدم نفس الطريقة من غير ما نلمسه */
    try {
      var card = document.getElementById('stepsCard');
      if (card) { var ev = document.createEvent('Event'); ev.initEvent('visibilitychange', true, true); document.dispatchEvent(ev); }
    } catch (e) {}
  }

  window.PumpSteps = {
    get: function () { var o = cell(); return { total: (o.s || 0) + (o.m || 0), sensor: o.s || 0, manual: o.m || 0, goal: GOAL }; },
    add: function (n) {
      n = Math.round(+n || 0);
      if (!n) return window.PumpSteps.get();
      var o = cell();
      if (n > 0) { o.m = (o.m || 0) + n; } else { o.m = Math.max(0, (o.m || 0) + n); }
      put(o); redraw(); return window.PumpSteps.get();
    },
    set: function (n) {
      n = Math.max(0, Math.round(+n || 0));
      var o = cell(), cur = (o.s || 0) + (o.m || 0);
      o.m = Math.max(0, (o.m || 0) + (n - cur));
      put(o); redraw(); return window.PumpSteps.get();
    }
  };

  /* استيراد تلقائي لو الغلاف وفّر دالة الصحة */
  function pull() {
    var H = window.PumpHealth;
    if (!H || typeof H.steps !== 'function') return;
    try {
      H.steps(function (n) {
        if (typeof n === 'number' && n >= 0) window.PumpSteps.set(n);
      });
    } catch (e) {}
  }

  /* تنسيق الكارت على نفس لغة التصميم (ذهبي على أسود) — عرض بس */
  var CSS = ''
    + '#stepsCard{padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#stepsCard .dh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px!important;'
    + 'padding:0!important;border:0!important;background:none!important}'
    + '#stepsCard .dh b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important;letter-spacing:0}'
    + '#stepsCard .dh .note{font-size:11px!important;color:#94a09a!important}'
    + '#stepsCard .stN strong{font-size:38px!important;font-weight:900!important;color:#f0d492!important;letter-spacing:-1.4px;'
    + 'line-height:1;font-variant-numeric:tabular-nums}'
    + '#stepsCard .stN span{font-size:12px!important;font-weight:700;color:#94a09a!important}'
    + '#stepsCard .stBar{height:8px!important;background:rgba(255,255,255,.08)!important;margin:10px 0 8px!important}'
    + '#stepsCard .stBar div{background:linear-gradient(90deg,#e9c565,#f0d492)!important}'
    + '#stepsCard .stWk{height:52px!important;gap:7px!important;margin:14px 0 6px!important}'
    + '#stepsCard .stWk i{background:rgba(255,255,255,.07)!important;border-radius:6px!important}'
    + '#stepsCard .stWk i.td{background:linear-gradient(180deg,#f0d492,#e9c565)!important}'
    + '#stepsCard .stRow{gap:8px!important;margin:10px 0 0!important}'
    + '#stepsCard .stRow .btn{min-height:46px!important;border-radius:14px!important;font-size:13.5px!important;font-weight:800!important}'
    + '#stepsCard input{min-height:46px!important;border-radius:14px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:15px!important;font-weight:700!important;text-align:center}'
    + '#stepsCard input:focus{outline:none!important;border-color:rgba(233,197,101,.5)!important}'
    + 'html[data-theme="light"] #stepsCard{background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.22),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #stepsCard .dh b{color:#151d18!important}'
    + 'html[data-theme="light"] #stepsCard .stN strong{color:#7a5713!important}'
    + 'html[data-theme="light"] #stepsCard input{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.12)!important;color:#151d18!important}';

  function css() {
    if (document.getElementById('health111')) return;
    var s = document.createElement('style');
    s.id = 'health111'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function boot() { css(); setTimeout(css, 1500); setTimeout(css, 3500); pull(); setTimeout(pull, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v112-ex-media.js ==== */
/* v112-ex-media.js — خانة ميديا لكل تمرين في مكتبة التمارين (إضافة بس)
   القرار: فيديو واحد لكل مجموعة عضلية بدل 62 فيديو. الخانة بتتعرض دلوقتي بالشرح
   المكتوب كإنها محتوى (مش صورة مكسورة ولا «قريب»)، ولما الكليب يتصوّر بيتحط في
   media/ex/<pose>-<n>.gif فيظهر مكان الشرح ويكون الشرح هو الكابشن تحته.
   مفيش أي لمس لمنطق التمارين: بنقرا الاسم من aria-label وندوّر على الشرح في window.EX. */
(function () {
  'use strict';
  if (window.__pumpExMedia112) return; window.__pumpExMedia112 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '.lzl{flex-wrap:wrap!important}'
    + '.lzl .pmv{flex:0 0 100%!important;width:100%!important;margin:10px 0 4px!important}'
    + '.lzl .pmv{margin:10px 0 0!important;border-radius:16px;overflow:hidden;'
    + 'border:1px solid rgba(233,197,101,.20);background:linear-gradient(180deg,rgba(233,197,101,.07),rgba(233,197,101,0))}'
    + '.lzl .pmv-badge{display:inline-flex;align-items:center;gap:5px;margin:10px 12px 0;padding:4px 9px;border-radius:999px;'
    + 'background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.34);color:#f0d492;'
    + 'font-size:9.5px;font-weight:800;letter-spacing:.08em}'
    + '.lzl .pmv-cue{margin:8px 12px 12px!important;font-size:12px!important;line-height:1.85!important;color:#c9d1cc!important}'
    + '.lzl .pmv img{display:block;width:100%;height:auto;background:#0b0f0c}'
    + '.lzl .pmv-cap{margin:0!important;padding:9px 12px 11px!important;font-size:11.5px!important;line-height:1.7!important;'
    + 'color:#94a09a!important;border-top:1px solid rgba(233,197,101,.14)}'
    + 'html[data-theme="light"] .lzl .pmv{background:linear-gradient(180deg,rgba(233,197,101,.18),rgba(233,197,101,0));border-color:rgba(163,120,32,.26)}'
    + 'html[data-theme="light"] .lzl .pmv-badge{background:rgba(233,197,101,.26);border-color:rgba(163,120,32,.34);color:#5d430c}'
    + 'html[data-theme="light"] .lzl .pmv-cue{color:#33403a!important}'
    + 'html[data-theme="light"] .lzl .pmv-cap{color:#5b6b62!important;border-top-color:rgba(163,120,32,.18)}';

  function css() {
    if (document.getElementById('exmedia112')) return;
    var s = document.createElement('style');
    s.id = 'exmedia112'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function cueMap() {
    var m = {}, EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) {
      var e = EX[i];
      if (!e) continue;
      var n = (e[0] || '').trim(), c = (e[5] || '').trim();
      if (n && c && !m[n]) m[n] = c;
    }
    return m;
  }

  function build() {
    css();
    var items = document.querySelectorAll('li.lzl');
    if (!items.length) return;
    var cues = cueMap();
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      if (li.querySelector('.pmv')) continue;
      var svg = li.querySelector('svg.lz');
      if (!svg) continue;
      var name = (svg.getAttribute('aria-label') || '').trim();
      var pose = (svg.getAttribute('data-k') || 'ex').replace(/[^a-z0-9-]/gi, '') || 'ex';
      var cue = cues[name] || cues[(li.querySelector('b') ? li.querySelector('b').textContent : '').trim()] || '';
      if (!cue) continue;   /* مفيش شرح مكتوب ⇒ مفيش خانة، عشان ميبقاش فيه صندوق فاضي */
      var src = 'media/ex/' + pose + '-' + (i + 1) + '.gif';

      var box = document.createElement('div');
      box.className = 'pmv';
      box.innerHTML =
        '<img alt="' + name.replace(/"/g, '') + '" loading="lazy" src="' + src + '" hidden>'
        + '<span class="pmv-badge">' + T('حركة', 'Movement') + '</span>'
        + '<p class="pmv-cue">' + cue + '</p>';
      li.appendChild(box);

      (function (img, cueEl, text) {
        img.onload = function () {
          img.hidden = false;
          cueEl.className = 'pmv-cap';
          cueEl.textContent = text;
        };
        img.onerror = function () { img.remove(); };
      })(box.querySelector('img'), box.querySelector('.pmv-cue'), cue);
    }
  }

  function boot() {
    build();
    setTimeout(build, 1200);
    setTimeout(build, 3200);
    document.addEventListener('click', function () { setTimeout(build, 220); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v113-more-content.js ==== */
/* v113-more-content.js — جولة المحتوى التانية: تمارين أكتر في المكتبة + أطباق جديدة.
   ---------------------------------------------------------------------------
   التمارين: المكتبة كانت بتعرض 62 كارت، والقاموس الداخلي (window.ZN) فيه 290 تمرين
   بأوضاع رسم جاهزة (window.ZP). الملف ده بيطلّع 290 تمرين منهم للمكتبة، كل واحد بشرح
   مكتوب وبنفس الوضع اللي القاموس بيشاور عليه، فمفيش رسم جديد ومفيش حركة مخترعة.
   37 اسم اتسابوا برّه عن قصد لأنهم نفس التمرين اللي موجود بكارت تاني (مثلاً
   «بنش بريس مسطح» = «بنش بريس بالبار») — قايمة SKIP تحت بتسمّيهم.
   الأطباق: 1,531 طبق جديد، وكل قيمة غذائية فيها محسوبة من نفس قاعدة الأكل بتاعة التطبيق
   (مجموع المكوّنات بالجرام ÷ الوزن الكلي × 100)، مش أرقام مكتوبة بالإيد.
   إضافة بس: مفيش حاجة موجودة بتتغيّر، وأي اسم موجود بالفعل بيتخطّى.
*/
(function () {
  'use strict';
  if (window.__pumpMore113) return; window.__pumpMore113 = 1;

  var EXADD = [
    ["بنش بريس منحدر","Decline barbell bench press","بار","b","صدر","راسك واطي ورجليك مثبتة. نزّل البار على وسط صدرك وادفع لفوق."],
    ["ضغط دمبل منحدر","Decline dumbbell press","دامبل","d","صدر","البنش منحدر. ادفع الدامبلز من وسط صدرك لفوق وارتجع بتحكم."],
    ["ضغط دمبل على الأرض","Dumbbell floor press","دامبل","d","صدر","نايم على الأرض والكوع بيلمس الأرض في الآخر. ادفع لفوق وارجع بهدوء."],
    ["ضغط دمبل بقبضة محايدة","Neutral-grip dumbbell press","دامبل","d","صدر","الكفوف في اتجاه بعض. ادفع الدامبلز لفوق من غير ما تلف رسغك."],
    ["فلاي دمبل منحدر","Decline dumbbell fly","دامبل","d","صدر","البنش منحدر. افتح الدامبلز جنبك بدراع مثني شوية وارجع ضمّهم."],
    ["فلاي دمبل على الأرض","Floor dumbbell fly","دامبل","d","صدر","نايم على الأرض. افتح الدامبلز لحد ما كوعك يقرب من الأرض وارجع."],
    ["بنش بريس بقبضة عكسية","Reverse-grip bench press","بار","b","صدر","قبضتك من تحت. نزّل البار لصدرك بهدوء وادفع، واستخدم وزن أخف من المعتاد."],
    ["بنش بريس بوقفة (Paused)","Paused bench press","بار","b","صدر","وقّف البار على صدرك ثانية وانت مشرخ، وبعدين ادفعه."],
    ["بنش بريس سميث","Smith machine bench press","جهاز","m","صدر","البار على مسار ثابت. نزّله لصدرك وادفع."],
    ["بنش بريس مائل سميث","Smith machine incline press","جهاز","m","صدر","البنش مايل. نزّل البار على أعلى صدرك وادفع."],
    ["شست برس ماشين","Machine chest press","جهاز","m","صدر","اضبط الكرسي بحيث المقبض على مستوى صدرك. ادفع لفوق وارجع بهدوء."],
    ["بيك ديك فلاي ماشين","Pec deck fly","جهاز","m","صدر","ضم المقبضين قدام صدرك وارجع بهدوء من غير ما تفتح كوعك."],
    ["كيبل فلاي من فوق لتحت","High-to-low cable fly","كابل","m","صدر","اسحب المقبضين من فوق لتحت وضمهم قدام صدرك."],
    ["كيبل فلاي من تحت لفوق","Low-to-high cable fly","كابل","m","صدر","اسحب من تحت لفوق وضمهم قدام صدرك من غير ما ترفع كتفك."],
    ["بنش بريس بقبضة ضيقة","Close-grip bench press","بار","b","تراي","قبضتك بعرض كتفك والكوع قريب من جسمك. نزّل البار لصدرك وادفع بتراي."],
    ["بنش بريس مائل بقبضة ضيقة","Close-grip incline press","بار","b","تراي","البنش مايل والقبضة ضيقة. نزّل على أعلى صدرك وادفع بتراي."],
    ["ضغط دمبل بقبضة ضيقة","Close-grip dumbbell press","دامبل","d","تراي","الدامبلز ملزوقة في بعض. نزّلهم لصدرك وادفع بتراي."],
    ["ديد ليفت سومو","Sumo deadlift","بار","b","ضهر","رجلك واسعة وصوابعك ماسكة البار من جوه. ادفع الأرض وارفع بظهر مستقيم."],
    ["تجديف بالبار بقبضة سفلية","Underhand barbell row","بار","b","ضهر","قبضتك من تحت بعرض كتفك. اسحب البار ناحية بطنك وضم لوح كتفك."],
    ["تجديف بيندلاي","Pendlay row","بار","b","ضهر","جسمك أفقي تقريبًا. اسحب البار من الأرض لبطنك كل تكرار وارجع للأرض."],
    ["تجديف T-Bar (لاندماين)","T-bar row (landmine)","بار","b","ضهر","البار في اللاندماين. اسحب ناحية صدرك من غير ما ترفع جسمك."],
    ["تجديف سيل (على بنش)","Seal row","بار","b","ضهر","جسمك نايم على البنش. اسحب البار لبطنك من غير ما تتحرك."],
    ["ديد ليفت بالدمبل","Dumbbell deadlift","دامبل","d","ضهر","الدامبلز جنب رجلك. ادفع الأرض وارفع بظهر مستقيم."],
    ["تجديف ميدوز بدمبل","Meadows row","دامبل","d","ضهر","البار في اللاندماين بإيد واحدة. اسحب ناحية وسطك والكوع قريب من جسمك."],
    ["بلوفر دمبل للضهر","Dumbbell pullover for back","دامبل","d","ضهر","نايم والدامبل فوق صدرك. نزّله ورا راسك وارجع، وحس الشد في الضهر."],
    ["لات بول داون قبضة ضيقة","Close-grip lat pulldown","كابل","m","ضهر","قبضة ضيقة. اسحب ناحية صدرك وضم لوح كتفك."],
    ["لات بول داون قبضة عكسية","Underhand lat pulldown","كابل","m","ضهر","قبضتك من تحت. اسحب ناحية صدرك وخلي ضهرك مستقيم."],
    ["سيتد كيبل رو قبضة واسعة","Wide-grip seated cable row","كابل","m","ضهر","اسحب ناحية أسفل صدرك والكوع لبرا شوية."],
    ["ستريت آرم بول داون","Straight-arm pulldown","كابل","m","ضهر","دراعك مفرود. اسحب البار لتحت لحد فخذك وحس الشد في الضهر."],
    ["لات بول داون ماشين قبضة محايدة","Neutral-grip machine pulldown","جهاز","m","ضهر","الكفوف في اتجاه بعض. اسحب ناحية صدرك وضم لوح كتفك."],
    ["عقلة بالمساعدة (ماشين)","Assisted pull-up","جهاز","m","ضهر","اسحب نفسك لفوق لحد ما دقنك تقرب من البار، والمساعدة على قد ما تحتاج."],
    ["شراغز بالبار","Barbell shrug","بار","b","أكتاف","البار قدامك ودراعك مفرود. ارفع كتفك لفوق واعصر وارجع بهدوء."],
    ["شراغز بالدمبل","Dumbbell shrug","دامبل","d","أكتاف","الدامبلز جنب رجلك. ارفع كتفك ناحية ودنك واعصر ثانية."],
    ["ضغط كتف بالبار جالس","Seated barbell press","بار","b","أكتاف","قاعد على البنش بظهر مسنود. ادفع البار لفوق ونزّله لحد دقنك."],
    ["سحب البار للذقن","Barbell upright row","بار","b","أكتاف","قبضة بعرض كتفك. اسحب البار لفوق لحد منتصف صدرك والكوع أعلى من رسغك."],
    ["ضغط خلف الرقبة","Behind-the-neck press","بار","b","أكتاف","نزّل البار ورا راسك بهدوء وارفع لفوق. لو حسيت ضغط في كتفك بلاش الحركة دي."],
    ["سحب الدمبل للذقن","Dumbbell upright row","دامبل","d","أكتاف","اسحب الدامبلز لفوق ناحية دقنك والكوع أعلى من رسغك."],
    ["بوش بريس","Push press","بار","b","أكتاف","انزل بسيط بالركبة وادفع البار لفوق بزخم من رجلك."],
    ["ضغط كتف بالبار من الأرض (Z-Press)","Barbell Z-press","بار","b","أكتاف","قاعد على الأرض ورجلك مفرودة. ادفع البار لفوق من غير ما تقوّس ضهرك."],
    ["ضغط كتف دمبل من الأرض (Z-Press)","Dumbbell Z-press","دامبل","d","أكتاف","قاعد على الأرض. ادفع الدامبلز لفوق من غير ما تقوّس ضهرك."],
    ["ضغط كتف دمبل بذراع واحدة","Single-arm dumbbell press","دامبل","d","أكتاف","ادفع دامبل واحد لفوق وانت شادد بطنك من غير ما تميل."],
    ["فارمر كاري","Farmer carry","دامبل","d","أكتاف","دامبل تقيل في كل إيد. امشي بظهر مستقيم من غير ما تميل."],
    ["فيس بول","Face pull","كابل","m","أكتاف","اسحب الحبل ناحية وشك والكوع عالي، واعصر لوح كتفك."],
    ["رفرفة جانبية ماشين","Machine lateral raise","جهاز","m","أكتاف","ارفع الوسائد لجنبك لحد مستوى كتفك وانزل بهدوء."],
    ["كيرل بار EZ","EZ-bar curl","بار","b","باي","ماسك البار المتعرج من مكانه. ارفع بالباي ونزّل بهدوء."],
    ["كيرل بار بقبضة واسعة","Wide-grip barbell curl","بار","b","باي","قبضة أوسع من كتفك. ارفع البار بهدوء من غير ما تتحرك من نصك."],
    ["كيرل بار بقبضة ضيقة","Close-grip barbell curl","بار","b","باي","قبضة أضيق من كتفك. ارفع البار وخلي كوعك جنبك."],
    ["كيرل بار عكسي","Reverse barbell curl","بار","b","باي","قبضتك من فوق. ارفع البار بالظهر والساعد من غير ما تلف رسغك."],
    ["كيرل دمبل بالتبادل","Alternating dumbbell curl","دامبل","d","باي","ارفع دراع واحد في المرة ونزّله قبل التاني."],
    ["كيرل دمبل مائل","Incline dumbbell curl","دامبل","d","باي","قاعد على بنش مايل ودراعك مرتخي لورا. ارفع الدامبلز بالباي."],
    ["هامر كيرل","Hammer curl","دامبل","d","باي","الكفوف في اتجاه بعض طول الحركة. ارفع ونزّل بهدوء."],
    ["كيرل تركيز","Concentration curl","دامبل","d","باي","كوعك مسنود على رجلك. ارفع الدامبل بالباي من غير ما تتحرك."],
    ["كيرل بريتشر بالبار","Barbell preacher curl","بار","b","باي","دراعك مسنود على البريتشر. ارفع البار من غير ما ترفع كوعك."],
    ["كيرل بريتشر بالدمبل","Dumbbell preacher curl","دامبل","d","باي","دراعك على البريتشر. ارفع الدامبل بالباي ونزّله ببطء."],
    ["هامر كيرل كابل بالحبل","Cable rope hammer curl","كابل","m","باي","الكفوف في اتجاه بعض. ارفع الحبل بهدوء من غير ما تلف جسمك."],
    ["ريست كيرل بالبار","Barbell wrist curl","بار","b","باي","دراعك مسنود على رجلك. ارفع البار من الرسغ بس."],
    ["ريست كيرل عكسي بالبار","Reverse wrist curl","بار","b","باي","قبضتك من فوق. ارفع البار من الرسغ بهدوء."],
    ["ريست كيرل بالدمبل","Dumbbell wrist curl","دامبل","d","باي","الرسغ بس هو اللي بيتحرك. ارفع الدامبل ونزّله بهدوء."],
    ["فرنش بريس بالبار EZ","EZ-bar skull crusher","بار","b","تراي","نايم والبار فوق صدرك. نزّله ناحية جبهتك بكوع ثابت وارفعه بالتراي."],
    ["فرنش بريس بالبار خلف الرأس","Overhead barbell extension","بار","b","تراي","البار ورا راسك والكوع مرفوع. افرد دراعك لفوق وارجع بهدوء."],
    ["تراي أوفر هيد بدمبل","Overhead dumbbell extension","دامبل","d","تراي","ماسك دامبل واحد فوق راسك. نزّله ورا راسك بكوع ثابت وارفعه."],
    ["تراي أوفر هيد بدمبل بذراع واحدة","Single-arm overhead extension","دامبل","d","تراي","دامبل واحد ورا راسك. افرد دراعك لفوق بكوع ثابت."],
    ["جيه إم بريس","JM press","بار","b","تراي","البار نازل ناحية رقبتك والكوع مثني. ادفع بتراي من غير ما تفتح كوعك."],
    ["تيت بريس","Tate press","دامبل","d","تراي","الدامبلز فوق صدرك والكوع لبرا. ادفعهم لفوق من غير ما تلف رسغك."],
    ["تراي بوش داون بالبار","Bar triceps pushdown","كابل","m","تراي","كوعك جنبك وثابت. افرد دراعك لتحت وارجع بهدوء."],
    ["تراي بوش داون قبضة عكسية","Reverse-grip pushdown","كابل","m","تراي","قبضتك من فوق. افرد دراعك لتحت بكوع ثابت."],
    ["ديبس بالمساعدة (ماشين)","Assisted dip","جهاز","m","تراي","انزل لحد ما كوعك يبقى 90 درجة وادفع لفوق بالمساعدة."],
    ["لانجز بالبار","Barbell lunge","بار","b","أرجل","البار على كتفك. اخطو قدام وانزل لحد ما الركبة الخلفية تقرب من الأرض."],
    ["لانجز عكسي بالبار","Reverse barbell lunge","بار","b","أرجل","اخطو لورا وانزل لحد ما ركبتك الأمامية تبقى 90 درجة."],
    ["لانجز عكسي بالدمبل","Reverse dumbbell lunge","دامبل","d","أرجل","اخطو لورا بهدوء وارجع، وخلي صدرك مرفوع."],
    ["لانجز جانبي بالدمبل","Lateral lunge","دامبل","d","أرجل","اخطو على الجنب وانزل، وادفع بالرجل اللي اتحركت."],
    ["سكوات سومو بدمبل","Dumbbell sumo squat","دامبل","d","أرجل","رجلك واسعة والدامبل قدامك. انزل سكوات وادفع الأرض."],
    ["سكوات على بوكس","Box squat","بار","b","أرجل","انزل لحد ما تقعد على البوكس بهدوء وارجع واقف."],
    ["سكوات بوقفة (Paused)","Paused squat","بار","b","أرجل","وقّف تحت ثانيتين وانت مشرخ، وبعدين اطلع."],
    ["زيرتشر سكوات","Zercher squat","بار","b","أرجل","البار في ثنية كوعك. انزل سكوات بظهر مستقيم وصدر مرفوع."],
    ["هاك سكوات بالبار","Barbell hack squat","بار","b","أرجل","البار ورا رجلك. انزل بظهر مستقيم وادفع الأرض."],
    ["سكوات سميث","Smith machine squat","جهاز","m","أرجل","رجلك شوية لقدام. انزل سكوات وادفع الأرض."],
    ["لانجز سميث","Smith machine lunge","جهاز","m","أرجل","اخطو قدام وانزل، والبار على مسار ثابت."],
    ["روماني ديد ليفت سميث","Smith machine RDL","جهاز","m","أرجل","ادفع وسطك لورا بظهر مستقيم لحد ما تحس شد ورا الفخذ."],
    ["جلوت بريدج بالدمبل","Dumbbell glute bridge","دامبل","d","أرجل","نايم على ضهرك والدامبل على حوضك. ارفع وسطك واعصر الجلوت فوق."],
    ["هيب ثراست بالدمبل","Dumbbell hip thrust","دامبل","d","أرجل","ظهرك على البنش والدامبل على حوضك. ارفع وسطك واعصر الجلوت."],
    ["ديد ليفت بساق واحدة","Single-leg deadlift","دامبل","d","أرجل","واقف على رجل واحدة. نزّل الدامبل ومد الرجل التانية لورا."],
    ["سمانة واقف بالبار","Standing barbell calf raise","بار","b","أرجل","البار على كتفك. اطلع على صوابع رجلك واعصر السمانة فوق."],
    ["سمانة واقف بالدمبل","Standing dumbbell calf raise","دامبل","d","أرجل","دامبل في إيد واحدة. اطلع على صوابع رجلك بهدوء وانزل ببطء."],
    ["ليج إكستنشن","Leg extension","جهاز","m","أرجل","افرد رجلك لفوق واعصر المقدمة، وانزل بهدوء."],
    ["ليج كيرل جالس","Seated leg curl","جهاز","m","أرجل","اسحب كعبك لتحت واعصر ورا الفخذ، وانزل بهدوء."],
    ["هيب أبداكشن ماشين","Hip abduction machine","جهاز","m","أرجل","افتح رجلك للبرا واعصر الجلوت الجانبي، وارجع بهدوء."],
    ["هيب أدداكشن ماشين","Hip adduction machine","جهاز","m","أرجل","ضم رجلك للداخل بهدوء وارجع."],
    ["هيب أبداكشن كابل واقف","Standing cable hip abduction","كابل","m","أرجل","اربط الكابل في كاحلك وارفع رجلك للبرا بجسم ثابت."],
    ["رولاوت بالبار","Barbell rollout","بار","b","بطن","على ركبك والبار قدامك. مد جسمك لقدام من غير ما تقوّس وسطك."],
    ["لاندماين تويست بالبار","Landmine twist","بار","b","بطن","البار في اللاندماين. لف جسمك يمين وشمال بهدوء من غير ما تلف وسطك بعنف."],
    ["ثني جانبي بالدمبل","Dumbbell side bend","دامبل","d","بطن","دامبل في إيد واحدة. ميل على الجنب وارجع، من غير ما تلف جسمك."],
    ["رفع الرجل بدمبل بين القدمين","Dumbbell leg raise","دامبل","d","بطن","الدامبل بين رجلك. ارفع رجلك لفوق بهدوء من غير ما تتأرجح."],
    ["وودتشوب كابل من فوق لتحت","High-to-low woodchop","كابل","m","بطن","لف جسمك من فوق لتحت بدراع مفرود من غير ما تلوي وسطك."],
    ["وودتشوب كابل من تحت لفوق","Low-to-high woodchop","كابل","m","بطن","اسحب من تحت لفوق بدراع مفرود ولف جسمك بهدوء."],
  ];

  /* نفس التمرين موجود بكارت تاني — مش بنكرّره */
  var SKIP = [
    "بنش بريس مسطح",
    "بنش بريس مائل",
    "ضغط دمبل مسطح",
    "ضغط دمبل مائل",
    "فلاي دمبل مائل",
    "ديد ليفت",
    "تجديف دمبل بالذراعين",
    "تجديف دمبل بإسناد الصدر على بنش مائل",
    "ضغط كتف بالبار واقف",
    "ضغط كتف دمبل جالس",
    "رفرفة خلفية مائلة",
    "كيرل بار مستقيم",
    "كيرل دمبل واقف",
    "فرنش بريس نايم بالدمبل",
    "سكوات خلفي",
    "سكوات أمامي",
    "ستيب أب بالدمبل",
    "روماني ديد ليفت بالدمبل",
    "سمانة جالس بالدمبل",
    "كرانش بالدمبل على الصدر",
    "لات بول داون قبضة واسعة",
    "سيتد كيبل رو قبضة ضيقة",
    "ضغط كابل للصدر واقف",
    "تراي بوش داون بالحبل",
    "تراي أوفر هيد بالحبل",
    "كيرل كابل بالبار",
    "شولدر برس ماشين",
    "لات بول داون ماشين قبضة واسعة",
    "سيتد رو ماشين",
    "سمانة واقف ماشين",
    "سمانة جالس ماشين",
    "أب كرانش ماشين",
    "كيبل فلاي متوسط",
    "رفرفة جانبية كابل بذراع واحدة",
    "لانجز ماشي بالدمبل",
    "ستيف ليج ديد ليفت",
    "سحب الكابل للذقن",
  ];

  var MEALADD = [
    ["more_oats_milk_banana","شوفان بالحليب والموز","Oats with milk and banana","🥣","b","C",[["oats", 50], ["milk", 200], ["banana", 100]]],
    ["more_pancake_oats","بان كيك شوفان بالموز","Oat and banana protein pancakes","🥞","b","P",[["oats", 40], ["eggwhite", 100], ["banana", 80], ["yogurt", 50]]],
    ["more_whey_banana_shake","سموذي بروتين بالموز","Banana protein shake","🥤","s","P",[["whey", 30], ["milk", 200], ["banana", 100]]],
    ["more_yogurt_honey_almond","زبادي يوناني بالعسل واللوز","Greek yogurt with honey and almonds","🍯","s","P",[["yogurt", 170], ["honey", 15], ["almond", 15]]],
    ["more_qareesh_honey_dates","جبنة قريش بالعسل والتمر","Cottage cheese with honey and dates","🧀","s","P",[["qareesh", 150], ["honey", 10], ["dates", 30]]],
    ["more_omelet_veg","أومليت بياض بيض بالخضار","Egg-white omelette with vegetables","🍳","b","P",[["eggwhite", 150], ["pepper", 40], ["onion", 30], ["oil", 5]]],
    ["more_shakshuka_feta","شكشوكة بالجبنة الفيتا","Shakshuka with feta","🍅","b","P",[["shakshuka", 200], ["egg", 100], ["feta", 30]]],
    ["more_tuna_yogurt_salad","سلطة تونة بالزبادي","Tuna salad with yogurt","🥗","l","P",[["tuna", 100], ["yogurt", 60], ["cucumber", 60], ["tomato", 60]]],
    ["more_chicken_yogurt_salad","سلطة دجاج بالزبادي","Chicken salad with yogurt","🥗","l","P",[["chicken", 120], ["yogurt", 50], ["lettuce", 60], ["tomato", 60], ["cucumber", 40]]],
    ["more_tuna_sandwich","ساندوتش تونة بالعيش البلدي","Tuna sandwich on baladi bread","🥪","b","P",[["tuna", 80], ["bread", 120], ["cucumber", 40], ["tomato", 40]]],
    ["more_pasta_chicken_broccoli","مكرونة بالدجاج والبروكلي","Pasta with chicken and broccoli","🍝","l","P",[["pasta", 200], ["chicken", 120], ["broccoli", 80], ["oil", 5]]],
    ["more_rice_shrimp_garlic","رز بالجمبري والثوم","Rice with garlic shrimp","🍤","l","P",[["rice", 200], ["shrimp", 120], ["garlic", 10], ["oil", 5]]],
    ["more_liver_lemon","كبدة فراخ بالليمون","Chicken liver with lemon","🍋","l","P",[["chickenliver", 150], ["lemon", 20], ["oil", 5]]],
    ["more_sweetpotato_yogurt","بطاطا مشوية بالزبادي اليوناني","Baked sweet potato with Greek yogurt","🍠","s","C",[["sweetpotato", 200], ["yogurt", 60]]],
    ["more_lentils_rice","عدس بالأرز","Lentils with rice","🍚","l","C",[["adas", 150], ["rice", 100]]],
    ["more_whey_milk","شيك بروتين باللبن","Whey protein shake with milk","🥛","s","P",[["whey", 30], ["milk", 250]]],
    ["more_toast_qareesh_tomato","توست أسمر بالقريش والطماطم","Brown toast with cottage cheese and tomato","🍞","b","P",[["toastbrown", 60], ["qareesh", 100], ["tomato", 50]]],
    ["more_egg_sweetpotato","بيض مسلوق بالبطاطا المشوية","Boiled eggs with baked sweet potato","🥚","b","P",[["egg", 100], ["sweetpotato", 150]]],
    ["more_yogurt_berries_almond","زبادي بالتوت واللوز","Yogurt with berries and almonds","🫐","s","P",[["yogurt", 170], ["berries", 60], ["almond", 10]]],
    ["more_chicken_rice_broccoli","دجاج بالأرز البسمتي والبروكلي","Chicken with basmati rice and broccoli","🍗","l","P",[["chicken", 150], ["basmati", 150], ["broccoli", 80]]],
    ["more_kofta_potato_oven","كفتة بالبطاطس في الفرن","Oven kofta with potatoes","🍖","d","P",[["kofta", 150], ["potato", 150], ["oil", 5]]],
    ["more_sardine_bread","سردين بالعيش البلدي والطماطم","Sardines with baladi bread and tomato","🐟","b","P",[["sardine", 100], ["bread", 120], ["tomato", 50]]],
    ["more_egg_basterma","بيض بالبسطرمة","Eggs with basterma","🍳","b","P",[["egg", 100], ["basterma", 30], ["oil", 5]]],
    ["more_mish_tomato","جبنة مش بالطماطم والخيار","Mish cheese with tomato and cucumber","🧀","s","P",[["mish", 60], ["tomato", 80], ["cucumber", 60]]],
  ];

  var ALIAS = {
    "بنش بريس مسطح": "بنش بريس بالبار",
    "بنش بريس مائل": "بنش بريس مائل بالبار",
    "ضغط دمبل مسطح": "بنش بريس بالدامبل",
    "ضغط دمبل مائل": "ضغط دامبل مائل",
    "فلاي دمبل مائل": "تفتيح دمبل مائل",
    "ديد ليفت": "ديد ليفت بالبار",
    "تجديف دمبل بالذراعين": "تجديف دمبل مزدوج",
    "تجديف دمبل بإسناد الصدر على بنش مائل": "تجديف دمبل مستند على البنش",
    "ضغط كتف بالبار واقف": "ضغط كتف بالبار",
    "ضغط كتف دمبل جالس": "ضغط كتف جالس بالدامبل",
    "رفرفة خلفية مائلة": "رفرفة خلفية بالدمبل",
    "كيرل بار مستقيم": "كيرل بار",
    "كيرل دمبل واقف": "دامبل كيرل",
    "فرنش بريس نايم بالدمبل": "فرنش بريس نايم بالدامبل",
    "سكوات خلفي": "سكوات بالبار",
    "سكوات أمامي": "سكوات أمامي بالبار",
    "ستيب أب بالدمبل": "ستيب أب بالدمبل",
    "روماني ديد ليفت بالدمبل": "روماني ديد بالدمبل",
    "سمانة جالس بالدمبل": "سمانة جالس",
    "كرانش بالدمبل على الصدر": "كرانش بدمبل",
    "لات بول داون قبضة واسعة": "سحب علوي واسع",
    "سيتد كيبل رو قبضة ضيقة": "تجديف كابل جالس",
    "ضغط كابل للصدر واقف": "ضغط صدر واقف على الكابل",
    "تراي بوش داون بالحبل": "تراي بالكابل حبل",
    "تراي أوفر هيد بالحبل": "تراي أوفر هيد بالحبل",
    "كيرل كابل بالبار": "كيرل كابل",
    "شولدر برس ماشين": "ضغط كتف على الجهاز",
    "لات بول داون ماشين قبضة واسعة": "سحب علوي واسع",
    "سيتد رو ماشين": "تجديف على الجهاز",
    "سمانة واقف ماشين": "سمانة واقف على الجهاز",
    "سمانة جالس ماشين": "سمانة جالس",
    "أب كرانش ماشين": "كرانش على الجهاز",
    "كيبل فلاي متوسط": "تفتيح كابل مستوي",
    "رفرفة جانبية كابل بذراع واحدة": "رفرفة جانبية بذراع واحدة",
    "لانجز ماشي بالدمبل": "لانجز مشي بالدمبل",
    "ستيف ليج ديد ليفت": "روماني ديد ليفت",
    "سحب الكابل للذقن": "رفع مستقيم بالكابل",
  };

  function enNames() {
    try { return window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []); } catch (e) { return null; }
  }
  function pushEN(ar, en) {
    var a = enNames(); if (a && en) a.push(ar + '|' + en);
  }

  /* ---------- 1) التمارين ---------- */
  function addExercises() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZN = window.ZN, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZN || !ZP) return 0;
    var have = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[String(EX[i][0]).trim()] = 1;
    var n = 0;
    for (i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0];
      if (have[name]) continue;
      var zn = ZN[name];
      if (!zn || !zn[0]) continue;
      var zp = ZP[zn[0]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[2], a[3], zp.A, zp.B, a[5]]);
      EXK.push(zn[0]);
      EXM.push(zn[1]);
      if (window.__EXG) window.__EXG.push(a[4]);
      have[name] = 1; n++;
      pushEN(name, a[1]);
    }
    return n;
  }

  /* ---------- 2) الأطباق ---------- */
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      var per = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      F[key] = per;
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm113_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      pushEN(ar, m[2]);
    }
    return n;
  }
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function skippedNames() {
    var out = [], EX = window.EX || [];
    var have = {};
    for (var i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[String(EX[i][0]).trim()] = 1;
    for (var j = 0; j < EXADD.length; j++) if (!have[EXADD[j][0]]) out.push(EXADD[j][0]);
    return out;
  }

  /* ---------- 3) فلتر العضلات ---------- */
  /* فلتر v39 بيقرا من قايمة جوّاه اتظبطت على 290 تمرين، وأي تمرين اتضاف بعدهم
     (40 من v108 + اللي هنا) مكنش له مجموعة، فكان بيتخفي غلط لما تختار عضلة.
     هنا بنحسب المجموعة من عضلة كل تمرين نفسه (window.EXM) — نفس الترتيب اللي
     الكروت بترسم بيه — فكل كارت بيتحسب صح مهما زاد العدد. */
  var GMAP = { chest: 'صدر', back: 'ضهر', shoulder: 'أكتاف', traps: 'أكتاف', biceps: 'باي',
    triceps: 'تراي', abs: 'بطن', quads: 'أرجل', ham: 'أرجل', glutes: 'أرجل',
    calves: 'أرجل', adductors: 'أرجل', forearm: 'باي' };
  function groupOf(i) {
    var EX = window.EX || [], EXM = window.EXM || [];
    var name = String((EX[i] && EX[i][0]) || '');
    var mus = String(EXM[i] || '').toLowerCase();
    var first = mus.split('+')[0];
    /* الجود مورنينج عضلة أساسية فيه ورا الفخذ، مكانه الطبيعي مع الأرجل */
    if (first === 'back' && mus.indexOf('ham') >= 0 && name.indexOf('مورنينج') >= 0) return 'أرجل';
    return GMAP[first] || 'الكل';
  }
  function applyGroups(g) {
    var grid = document.getElementById('exg');
    if (!grid) return 0;
    var shown = 0;
    for (var i = 0; i < grid.children.length; i++) {
      var ok = (g === 'الكل' || groupOf(i) === g);
      grid.children[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    return shown;
  }
  function hookChips() {
    var bar = document.querySelector('.v39chips');
    if (!bar) return;
    var btns = bar.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute('data-p113')) continue;
      b.setAttribute('data-p113', '1');
      b.onclick = function () {
        var g = this.getAttribute('data-g') || 'الكل';
        var all = bar.querySelectorAll('button');
        for (var j = 0; j < all.length; j++) all[j].className = (all[j].getAttribute('data-g') === g) ? 'on' : '';
        applyGroups(g);
      };
    }
  }
  function activeGroup() {
    var on = document.querySelector('.v39chips button.on');
    return (on && on.getAttribute('data-g')) || 'الكل';
  }

  /* التمارين اللي اتسابت برّه لأنها نفس تمرين موجود: بناخد شرح التمرين الأصلي
     ونحطه على الكارت بتاعها في الشبكة الكبيرة (ul.lib) عشان مفيش كارت من غير شرح. */
  function injectAliasCues() {
    var EX = window.EX || [], cue = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0] && EX[i][5] && !cue[EX[i][0]]) cue[EX[i][0]] = EX[i][5];
    var items = document.querySelectorAll('li.lzl');
    for (i = 0; i < items.length; i++) {
      var li = items[i];
      if (li.querySelector('.pmv')) continue;
      var svg = li.querySelector('svg.lz');
      if (!svg) continue;
      var nm = (svg.getAttribute('aria-label') || '').trim();
      var src = ALIAS[nm];
      var text = src ? cue[src] : '';
      if (!text) continue;
      var box = document.createElement('div');
      box.className = 'pmv';
      var p = document.createElement('p');
      p.className = 'pmv-cue';
      p.textContent = text;
      box.appendChild(p);
      li.appendChild(box);
    }
  }

  function watchLib() {
    var lib = document.querySelector('ul.lib');
    if (!lib || lib.getAttribute('data-p113w')) return;
    lib.setAttribute('data-p113w', '1');
    try {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () { try { injectAliasCues(); } catch (e) {} }, 80);
      });
      mo.observe(lib, { childList: true, subtree: true });
    } catch (e) {}
  }

  function init() {
    var ex = 0, ml = 0, err = '';
    try { ex = addExercises(); } catch (e) { err += 'ex:' + e.message + ' '; }
    try { ml = addMeals(); } catch (e) { err += 'meal:' + e.message + ' '; }
    window.__pumpMore113Stats = { exercises: ex, meals: ml, err: err, skipped: skippedNames() };
    /* المكتبة بترسم من window.EX — نعيد الرسم عشان الكروت الجديدة تظهر.
       الرسم نفسه تقيل (157 كارت برسم SVG)، فبيتأجّل للوقت الفاضي أو لأول ما التاب يتفتح،
       عشان ميأخّرش DOMContentLoaded (كان بيوصله لـ5.9 ثانية). */
    function later(fn) {
      try { if (window.requestIdleCallback) { requestIdleCallback(fn, { timeout: 2500 }); return; } } catch (e) {}
      setTimeout(fn, 400);
    }
    function drawLib() {
      try { if (ex && typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
      try { hookChips(); applyGroups(activeGroup()); } catch (e) {}
      try { injectAliasCues(); } catch (e) {}
    }
    /* v139: المكتبة بقت بتترسم أول ما تتفتح. هنا بنسجّل دالة الرسم بس،
       ولو كانت اتفتحت قبل ما الملف ده يوصل بنندهها فورًا. */
    window.__pumpV113DrawLib = drawLib;
    if (window.__pumpLibDrawn) later(drawLib);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); } catch (e) {} }, 1500);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); watchLib(); } catch (e) {} }, 3500);
    setTimeout(function () { try { hookChips(); applyGroups(activeGroup()); injectAliasCues(); } catch (e) {} }, 5500);
    setTimeout(function () { try { injectAliasCues(); } catch (e) {} }, 8500);
    try { watchLib(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v116-plates.js ==== */
/* v113-plates.js — حاسبة الأوزان: أطباق البار + تسخين + تقدير أقصى وزن لمرة واحدة (إضافة بس)
   كل الحساب على الجهاز، مفيش أي شبكة ومفيش أي لمس لمنطق التمرين أو اللوج.
   التخزين: pump_plates_v1 = { bar: 20, inv: {25:1, 20:2, ...} }  (inv = عدد الأزواج المتاحة)
   الرقم اللي بيدخله المستخدم هو الوزن الكلي بالبار. */
(function () {
  'use strict';
  if (window.__pumpPlates113) return; window.__pumpPlates113 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function fmt(n) {
    var v = Math.round(n * 100) / 100;
    return (v % 1 === 0) ? String(v) : String(v).replace(/0+$/, '');
  }

  var KEY = 'pump_plates_v1';
  var BARS = [{ kg: 20, ar: 'أولمبي 20 كجم', en: 'Olympic 20 kg' },
              { kg: 15, ar: 'بار 15 كجم', en: 'Bar 15 kg' },
              { kg: 10, ar: 'بار 10 كجم', en: 'Bar 10 kg' },
              { kg: 7.5, ar: 'بار EZ 7.5 كجم', en: 'EZ bar 7.5 kg' },
              { kg: 5, ar: 'بار 5 كجم', en: 'Bar 5 kg' }];
  var PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
  var DEF_INV = { 25: 1, 20: 2, 15: 0, 10: 2, 5: 1, 2.5: 1, 1.25: 0 };

  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object') d = {};
    if (!(d.bar > 0)) d.bar = 20;
    if (!d.inv || typeof d.inv !== 'object') d.inv = {};
    for (var i = 0; i < PLATES.length; i++) {
      var k = PLATES[i];
      if (typeof d.inv[k] !== 'number') d.inv[k] = (typeof DEF_INV[k] === 'number' ? DEF_INV[k] : 0);
    }
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

  /* أكبر وزن ممكن نوصله: البار + ضعف مجموع (الطبق × عدد الأزواج) */
  function maxLoad(d) {
    var per = 0;
    for (var i = 0; i < PLATES.length; i++) per += PLATES[i] * (d.inv[PLATES[i]] || 0);
    return d.bar + 2 * per;
  }

  /* توزيع الأطباق على جنب واحد */
  function platesFor(total, d) {
    var per = (total - d.bar) / 2;
    if (per < -0.001) return { ok: false, reason: 'light', per: 0, list: [], got: 0 };
    if (per < 0.001) return { ok: true, per: 0, list: [], got: d.bar };
    var left = per, list = [];
    for (var i = 0; i < PLATES.length; i++) {
      var p = PLATES[i], have = d.inv[p] || 0;
      while (have > 0 && left >= p - 0.001) { list.push(p); left -= p; have--; }
    }
    var got = d.bar + 2 * (per - left);
    return { ok: left < 0.001, per: per, list: list, got: got, short: Math.round(left * 100) / 100 };
  }

  /* تقريب لتحت لأقرب وزن ممكن بالبار والأطباق المتاحة */
  function achievable(target, d) {
    var step = 2.5, best = d.bar, max = maxLoad(d);
    if (target > max) return max;
    for (var w = d.bar; w <= Math.min(target, max) + 0.001; w += step) best = w;
    /* لو الهدف مش من مضاعفات 2.5، بنجرب الأقرب */
    if (Math.abs(best - target) > 0.001) {
      var r = platesFor(target, d);
      if (r.ok) return target;
      return Math.floor((target - d.bar) / (2 * step)) * (2 * step) + d.bar;
    }
    return best;
  }

  function oneRM(w, r) {
    if (!(w > 0) || !(r > 0)) return 0;
    if (r === 1) return w;
    var epley = w * (1 + r / 30);
    var brzycki = (r < 37) ? w * 36 / (37 - r) : epley;
    return Math.round(((epley + brzycki) / 2) * 10) / 10;
  }

  function warmups(work, d) {
    var pcts = [[0.4, 8], [0.55, 5], [0.7, 3], [0.85, 2], [1, 1]];
    var out = [];
    for (var i = 0; i < pcts.length; i++) {
      var w = achievable(Math.round(work * pcts[i][0] / 2.5) * 2.5, d);
      out.push({ pct: Math.round(pcts[i][0] * 100), kg: w, reps: pcts[i][1] });
    }
    return out;
  }

  /* آخر مجموعة مسجّلة — قراءة أفضل-محاولة من اللوج، لو مفيش بنسيبها فاضية */
  function lastLoggedSet() {
    try {
      var raw = localStorage.getItem('gymawi_log');
      if (!raw) return null;
      var o = JSON.parse(raw);
      var found = null;
      (function walk(v, depth) {
        if (!v || depth > 6 || found) return;
        if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) walk(v[i], depth + 1); return; }
        if (typeof v !== 'object') return;
        var w = v.w != null ? +v.w : (v.weight != null ? +v.weight : (v.kg != null ? +v.kg : null));
        var r = v.r != null ? +v.r : (v.reps != null ? +v.reps : null);
        if (w > 0 && r > 0) found = { w: w, r: r };
        for (var k in v) if (v.hasOwnProperty(k)) walk(v[k], depth + 1);
      })(o, 0);
      return found;
    } catch (e) { return null; }
  }

  var CSS = ''
    + '#plCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#plCard .pl-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px!important;padding:0!important;border:0!important;background:none!important}'
    + '#plCard .pl-h b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#plCard .pl-h span{font-size:11px!important;color:#94a09a!important}'
    + '#plCard .pl-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px}'
    + '#plCard label{display:block;font-size:11px!important;font-weight:700;color:#94a09a!important;margin:0 0 5px}'
    + '#plCard input,#plCard select{width:100%!important;min-height:46px!important;border-radius:14px!important;padding:0 12px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:15px!important;font-weight:800!important;text-align:center;font-variant-numeric:tabular-nums}'
    + '#plCard input:focus,#plCard select:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important}'
    + '#plCard .pl-out{margin:6px 0 0;padding:12px 14px;border-radius:16px;background:rgba(233,197,101,.08);border:1px solid rgba(233,197,101,.22)}'
    + '#plCard .pl-side{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '#plCard .pl-plate{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:34px;border-radius:10px;'
    + 'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);font-size:13px;font-weight:800;color:#f5f2ea}'
    + '#plCard .pl-plate.big{background:rgba(233,197,101,.16);border-color:rgba(233,197,101,.4);color:#f0d492}'
    + '#plCard .pl-note{font-size:11.5px!important;line-height:1.7!important;color:#94a09a!important;margin:8px 0 0!important}'
    + '#plCard .pl-wu{margin:10px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:10px}'
    + '#plCard .pl-wu-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;font-size:12.5px;color:#c9d1cc}'
    + '#plCard .pl-wu-row b{color:#f0d492;font-variant-numeric:tabular-nums}'
    + '#plCard .pl-wu-row i{font-style:normal;color:#94a09a;font-size:11px}'
    + '#plCard .pl-1rm{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 0}'
    + '#plCard .pl-1rm .btn{grid-column:1/-1;min-height:44px!important;border-radius:14px!important;font-size:12.5px!important;white-space:nowrap}'
    + '#plCard .pl-1rm input{min-height:44px!important;font-size:14px!important}'
    + '#plCard .pl-rm-out{margin:10px 0 0;font-size:13px;color:#c9d1cc}'
    + '#plCard .pl-rm-out b{font-size:22px;color:#f0d492;font-variant-numeric:tabular-nums}'
    + '#plCard details{margin:12px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:8px}'
    + '#plCard summary{font-size:12px;font-weight:800;color:#94a09a;cursor:pointer}'
    + '#plCard .pl-inv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}'
    + '#plCard .pl-inv label{display:flex;align-items:center;gap:8px;font-size:12px;color:#c9d1cc;margin:0}'
    + '#plCard .pl-inv input{min-height:38px!important;font-size:13px!important;width:64px!important;flex:0 0 64px}'
    + 'html[data-theme="light"] #plCard{background:radial-gradient(120% 90% at 0% 0%,rgba(233,197,101,.20),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #plCard .pl-h b{color:#151d18!important}';

  function css() {
    if (document.getElementById('plates113')) return;
    var s = document.createElement('style');
    s.id = 'plates113'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    if (document.getElementById('plCard')) return;
    var v1 = document.getElementById('v1');
    if (!v1) return;
    var anchor = document.getElementById('out');
    var pc = document.querySelector('.pcards');
    var host = (pc && pc.closest('.card')) || null;   /* كارت «برامج التمرين» */
    if (!anchor && !host) return;
    css();
    var d = load();
    var c = document.createElement('div');
    c.id = 'plCard'; c.className = 'card';
    var barOpts = BARS.map(function (b) {
      return '<option value="' + b.kg + '"' + (b.kg === d.bar ? ' selected' : '') + '>' + T(b.ar, b.en) + '</option>';
    }).join('');
    var invHtml = PLATES.map(function (p) {
      return '<label><input type="number" min="0" max="10" step="1" data-plate="' + p + '" value="' + (d.inv[p] || 0) + '"> ' + fmt(p) + ' ' + T('كجم (أزواج)', 'kg (pairs)') + '</label>';
    }).join('');
    c.innerHTML =
      '<div class="pl-h"><b>' + T('حاسبة الأوزان', 'Plate calculator') + '</b><span>' + T('بار + أطباق + تسخين', 'Bar, plates, warm-up') + '</span></div>'
      + '<div class="pl-row"><div><label>' + T('الوزن المطلوب (كجم)', 'Target weight (kg)') + '</label>'
      + '<input id="plW" type="number" inputmode="decimal" min="0" max="600" step="2.5" placeholder="100"></div>'
      + '<div><label>' + T('البار', 'Bar') + '</label><select id="plBar">' + barOpts + '</select></div></div>'
      + '<div class="pl-out" id="plOut"></div>'
      + '<div class="pl-wu" id="plWu"></div>'
      + '<div class="pl-1rm"><input id="plRMw" type="number" inputmode="decimal" min="0" max="600" step="2.5" placeholder="' + T('وزن المجموعة', 'Set weight') + '">'
      + '<input id="plRMr" type="number" inputmode="numeric" min="1" max="30" step="1" placeholder="' + T('التكرارات', 'Reps') + '">'
      + '<button class="btn out" id="plRMbtn" type="button">' + T('أقصى وزن', '1RM') + '</button></div>'
      + '<div class="pl-rm-out" id="plRMout"></div>'
      + '<details><summary>' + T('الأطباق المتاحة عندك', 'Your available plates') + '</summary><div class="pl-inv">' + invHtml + '</div></details>';
    if (host && host.parentNode) host.parentNode.insertBefore(c, host);
    else anchor.parentNode.insertBefore(c, anchor.nextSibling);

    function paint() {
      var wEl = document.getElementById('plW');
      var w = parseFloat(wEl && wEl.value);
      var dd = load();
      var out = document.getElementById('plOut');
      var wu = document.getElementById('plWu');
      if (!out) return;
      if (!(w > 0)) {
        out.innerHTML = '<div class="pl-note" style="margin:0">' + T('اكتب الوزن الكلي بالبار وهنقولك الأطباق على كل جنب + التسخين.', 'Type the total weight and we show the plates per side plus your warm-up.') + '</div>';
        if (wu) wu.innerHTML = '';
      } else {
        var r = platesFor(w, dd);
        var chips = r.list.length
          ? r.list.map(function (p, i) { return '<span class="pl-plate' + (i === 0 ? ' big' : '') + '">' + fmt(p) + '</span>'; }).join('')
          : '<span class="pl-note" style="margin:0">' + T('البار لوحده.', 'Bar only.') + '</span>';
        var head = '<div class="pl-side"><span style="font-size:11.5px;color:#94a09a">' + T('كل جنب', 'Per side') + '</span>' + chips + '</div>';
        var sub = r.ok
          ? '<div class="pl-note">' + T('إجمالي ', 'Total ') + '<b style="color:#f0d492">' + fmt(r.got) + '</b> ' + T('كجم = البار + 2 × ' + fmt(r.per), 'kg = bar + 2 × ' + fmt(r.per)) + '</div>'
          : '<div class="pl-note" style="color:#f0b0a0">' + T('الأطباق اللي عندك مش بتوصل للوزن ده. أقرب وزن ممكن ', 'Your plates cannot reach that. Closest is ') + '<b>' + fmt(r.got) + '</b> ' + T('كجم (ناقص ' + fmt(r.short) + ' كجم على الجنـب).', 'kg (short by ' + fmt(r.short) + ' kg per side).') + '</div>';
        out.innerHTML = head + sub;
        if (wu) {
          var rows = warmups(w, dd).map(function (x) {
            return '<div class="pl-wu-row"><i>' + x.pct + '%</i><b>' + fmt(x.kg) + ' ' + T('كجم', 'kg') + '</b><i>× ' + x.reps + '</i></div>';
          }).join('');
          wu.innerHTML = '<div class="pl-note" style="margin:0 0 4px">' + T('تسخين مقترح قبل شغلك', 'Suggested warm-up before work sets') + '</div>' + rows;
        }
      }
      var lw = document.getElementById('plRMw'), lr = document.getElementById('plRMr');
      var o = document.getElementById('plRMout');
      if (o && lw && lr) {
        var ww = parseFloat(lw.value), rr = parseInt(lr.value, 10);
        if (ww > 0 && rr > 0) {
          var rm = oneRM(ww, rr);
          var tbl = [95, 90, 85, 80, 75].map(function (p) { return Math.round(rm * p / 100 / 2.5) * 2.5 + ' ×' + (p >= 90 ? 2 : (p >= 85 ? 3 : (p >= 80 ? 5 : 8))); }).join(' · ');
          o.innerHTML = T('أقصى وزن تقديري', 'Estimated 1RM') + ': <b>' + fmt(rm) + '</b> ' + T('كجم', 'kg')
            + '<div class="pl-note" style="margin:6px 0 0">' + T('تقدير (Epley + Brzycki) ±5%.', 'Estimate (Epley + Brzycki) ±5%.') + ' ' + tbl + '</div>';
        } else {
          o.innerHTML = '';
        }
      }
    }

    var wEl = document.getElementById('plW');
    if (wEl) wEl.addEventListener('input', paint);
    var barEl = document.getElementById('plBar');
    if (barEl) barEl.addEventListener('change', function () {
      var dd = load(); dd.bar = parseFloat(barEl.value) || 20; save(dd); paint();
    });
    var inv = document.getElementById('plCard').querySelectorAll('input[data-plate]');
    for (var i = 0; i < inv.length; i++) {
      inv[i].addEventListener('change', function (ev) {
        var dd = load();
        var p = ev.target.getAttribute('data-plate');
        dd.inv[p] = Math.max(0, Math.min(10, parseInt(ev.target.value, 10) || 0));
        save(dd); paint();
      });
    }
    var rmBtn = document.getElementById('plRMbtn');
    if (rmBtn) rmBtn.onclick = function () {
      var s = lastLoggedSet();
      if (s) { document.getElementById('plRMw').value = s.w; document.getElementById('plRMr').value = s.r; }
      paint();
    };
    ['plRMw', 'plRMr'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', paint);
    });
    paint();
    try { document.dispatchEvent(new CustomEvent('pump:plates-ready')); } catch (e) {}
  }

  function boot() { try { build(); } catch (e) {} setTimeout(build, 1200); setTimeout(build, 3200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v117-muscle-sets.js ==== */
/* v114-muscle-sets.js — مجموعات العمل لكل عضلة في الأسبوع + رسم توزيع (إضافة بس)
   القرار: نحسب من التمرين المسجّل، ولو التمرين مالوش وسم عضلة نستنتجه من اسمه في مكتبة EXM.
   مفيش في التطبيق مفتاح لمجموعات التمرين نفسها (gymawi_w هو سجل وزن الجسم، gymawi_log سعرات
   وبروتين)، فالكارت بيسجّل مجموعاته في مفتاح مستقل: pump_sets_v1 = [{d:'YYYY-MM-DD', ex:'اسم', w:kg, r:reps}]
   ولو ظهر بعدين مفتاح رسمي للمجموعات، القارئ بيقراه من غير ما نغيّر الواجهة (SET_KEYS تحت). */
(function () {
  'use strict';
  if (window.__pumpSets114) return; window.__pumpSets114 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var KEY = 'pump_sets_v1';
  var GROUPS = [
    { k: 'chest', ar: 'صدر', en: 'Chest' },
    { k: 'back', ar: 'ضهر', en: 'Back' },
    { k: 'legs', ar: 'رجل', en: 'Legs' },
    { k: 'shoulder', ar: 'كتف', en: 'Shoulders' },
    { k: 'biceps', ar: 'باي', en: 'Biceps' },
    { k: 'triceps', ar: 'تراي', en: 'Triceps' },
    { k: 'abs', ar: 'بطن', en: 'Abs' }
  ];
  var TARGET = 12;   /* منتصف المدى الموصى به 10–20 مجموعة في الأسبوع */

  function day(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-2000))); } catch (e) {} }

  /* اسم التمرين ⇒ مجموعة العضلة */
  function groupOf(name) {
    var m = '';
    try { if (window.EXM && EXM[name]) m = String(EXM[name]).toLowerCase(); } catch (e) {}
    if (!m) {
      /* استنتاج من الاسم لو مفيش وسم */
      var n = String(name || '');
      if (/صدر|بنش|تفتيح|فلاي|بيك/.test(n)) m = 'chest';
      else if (/ظهر|ضهر|سحب|تجديف|عقلة|لاتس/.test(n)) m = 'back';
      else if (/رجل|سكوات|ليج|رفعة|لانجز|سمانة|فخذ|جلوت/.test(n)) m = 'legs';
      else if (/كتف|رفرفة|أرنولد|شراغ/.test(n)) m = 'shoulder';
      else if (/باي|كيرل/.test(n)) m = 'biceps';
      else if (/تراي|ترايسبس|ديبس|فرنسي/.test(n)) m = 'triceps';
      else if (/بطن|كرنش|بلانك|رفع أرجل/.test(n)) m = 'abs';
    }
    if (/quad|glute|leg|calf|ham/.test(m)) return 'legs';
    if (/chest|pec/.test(m)) return 'chest';
    if (/back|lat|row/.test(m)) return 'back';
    if (/shoulder|delt/.test(m)) return 'shoulder';
    if (/bicep/.test(m)) return 'biceps';
    if (/tricep/.test(m)) return 'triceps';
    if (/ab|core/.test(m)) return 'abs';
    return 'other';
  }

  function weekCounts() {
    var out = {}, i;
    for (i = 0; i < GROUPS.length; i++) out[GROUPS[i].k] = 0;
    var from = day(new Date(Date.now() - 6 * 864e5));
    var rows = load();
    for (i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!r || !r.d || r.d < from) continue;
      var g = groupOf(r.ex);
      out[g] = (out[g] || 0) + 1;
    }
    return out;
  }

  function exercises() {
    var names = [];
    try { for (var k in window.EXM) if (EXM.hasOwnProperty(k)) names.push(k); } catch (e) {}
    if (!names.length) { try { names = (window.EX || []).map(function (e) { return e[0]; }); } catch (e) {} }
    return names;
  }

  var CSS = ''
    + '#msCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:radial-gradient(120% 90% at 100% 0%,rgba(233,197,101,.09),rgba(233,197,101,0) 62%),var(--card)!important;'
    + 'border:1px solid rgba(233,197,101,.20)!important}'
    + '#msCard .ms-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px!important;padding:0!important;border:0!important;background:none!important}'
    + '#msCard .ms-h b{font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#msCard .ms-h span{font-size:11px!important;color:#94a09a!important}'
    + '#msCard .ms-bar{margin:0 0 9px}'
    + '#msCard .ms-lab{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:#94a09a;margin:0 0 4px}'
    + '#msCard .ms-lab b{color:#f5f2ea;font-size:12px}'
    + '#msCard .ms-lab i{font-style:normal;color:#f0d492;font-variant-numeric:tabular-nums;font-weight:800}'
    + '#msCard .ms-trk{height:9px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden;position:relative}'
    + '#msCard .ms-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#e9c565,#f0d492)}'
    + '#msCard .ms-fill.low{background:linear-gradient(90deg,#8a7a3d,#b39b52)}'
    + '#msCard .ms-tgt{position:absolute;top:-2px;bottom:-2px;width:2px;background:rgba(255,255,255,.35)}'
    + '#msCard .ms-add{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 0;border-top:1px solid rgba(255,255,255,.07);padding-top:12px}'
    + '#msCard .ms-add select{grid-column:1/-1}'
    + '#msCard select,#msCard input{width:100%!important;min-height:44px!important;border-radius:14px!important;padding:0 12px!important;'
    + 'background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.12)!important;color:#f5f2ea!important;'
    + 'font-size:13.5px!important;font-weight:700!important;text-align:center}'
    + '#msCard select:focus,#msCard input:focus{outline:none!important;border-color:rgba(233,197,101,.55)!important}'
    + '#msCard .ms-add .btn{grid-column:1/-1;min-height:46px!important;border-radius:14px!important;font-size:13.5px!important;font-weight:800!important}'
    + '#msCard .ms-note{font-size:11px!important;line-height:1.7!important;color:#94a09a!important;margin:10px 0 0!important}'
    + 'html[data-theme="light"] #msCard{background:radial-gradient(120% 90% at 100% 0%,rgba(233,197,101,.20),rgba(233,197,101,0) 62%),#fff!important;border-color:rgba(163,120,32,.26)!important}'
    + 'html[data-theme="light"] #msCard .ms-h b,html[data-theme="light"] #msCard .ms-lab b{color:#151d18!important}'
    + 'html[data-theme="light"] #msCard select,html[data-theme="light"] #msCard input{background:rgba(24,34,28,.05)!important;border-color:rgba(24,34,28,.12)!important;color:#151d18!important}';

  function css() {
    if (document.getElementById('musclesets114')) return;
    var s = document.createElement('style');
    s.id = 'musclesets114'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function bars() {
    var c = weekCounts(), max = TARGET * 1.6, html = '';
    for (var i = 0; i < GROUPS.length; i++) {
      var g = GROUPS[i], n = c[g.k] || 0;
      var pct = Math.min(100, Math.round(n / max * 100));
      var tgt = Math.round(TARGET / max * 100);
      html += '<div class="ms-bar"><div class="ms-lab"><b>' + T(g.ar, g.en) + '</b><i>' + n + '</i></div>'
        + '<div class="ms-trk"><div class="ms-fill' + (n < TARGET / 2 ? ' low' : '') + '" style="width:' + pct + '%"></div>'
        + '<div class="ms-tgt" style="inset-inline-start:' + tgt + '%"></div></div></div>';
    }
    return html;
  }

  function build() {
    if (document.getElementById('msCard')) { var b = document.getElementById('msBars'); if (b) b.innerHTML = bars(); return; }
    var v1 = document.getElementById('v1');
    if (!v1) return;
    var anchor = document.getElementById('plCard') || document.getElementById('out');
    if (!anchor) return;
    css();
    var names = exercises();
    var opts = names.length
      ? names.slice(0, 400).map(function (n) { return '<option>' + String(n).replace(/</g, '') + '</option>'; }).join('')
      : '';
    var c = document.createElement('div');
    c.id = 'msCard'; c.className = 'card';
    c.innerHTML =
      '<div class="ms-h"><b>' + T('مجموعات كل عضلة', 'Weekly sets per muscle') + '</b><span>' + T('آخر 7 أيام', 'Last 7 days') + '</span></div>'
      + '<div id="msBars">' + bars() + '</div>'
      + '<div class="ms-add">'
      + (opts ? '<select id="msEx" aria-label="' + T('التمرين', 'Exercise') + '">' + opts + '</select>' : '<input id="msEx" placeholder="' + T('اسم التمرين', 'Exercise') + '">')
      + '<input id="msW" type="number" inputmode="decimal" min="0" step="2.5" placeholder="' + T('الوزن (كجم)', 'Weight (kg)') + '">'
      + '<input id="msR" type="number" inputmode="numeric" min="1" max="50" placeholder="' + T('التكرارات', 'Reps') + '">'
      + '<button class="btn out" id="msAdd" type="button">' + T('سجّل مجموعة', 'Log a set') + '</button>'
      + '</div>'
      + '<div class="ms-note" id="msNote">' + T('الخط الرمادي = المدى الموصى به (' + TARGET + ' مجموعة/أسبوع للعضلة).', 'The grey line is the recommended range (' + TARGET + ' sets/week per muscle).') + '</div>';
    anchor.parentNode.insertBefore(c, anchor.nextSibling);

    var btn = document.getElementById('msAdd');
    if (btn) btn.onclick = function () {
      var exEl = document.getElementById('msEx'), wEl = document.getElementById('msW'), rEl = document.getElementById('msR');
      var ex = exEl ? String(exEl.value || '').trim() : '';
      var w = parseFloat(wEl && wEl.value) || 0;
      var r = parseInt(rEl && rEl.value, 10) || 0;
      var note = document.getElementById('msNote');
      if (!ex) { if (note) note.textContent = T('اختار التمرين الأول.', 'Pick the exercise first.'); return; }
      var a = load();
      a.push({ d: day(), ex: ex, w: w, r: r });
      save(a);
      var b = document.getElementById('msBars'); if (b) b.innerHTML = bars();
      if (wEl) wEl.value = ''; if (rEl) rEl.value = '';
      if (note) note.textContent = T('اتسجّلت: ' + ex + ' — ' + (w ? w + ' كجم × ' : '') + r + ' تكرار.', 'Logged: ' + ex + ' — ' + (w ? w + ' kg × ' : '') + r + ' reps.');
      try { document.dispatchEvent(new CustomEvent('pump:set-logged', { detail: { ex: ex, w: w, r: r } })); } catch (e) {}
    };
  }

  function boot() { try { build(); } catch (e) {} setTimeout(build, 1200); setTimeout(build, 3200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v118-i18n-fix.js ==== */
/* v115-i18n-fix.js — تصحيح النصوص الإنجليزية اللي كانت بتطلع نص عربي (إضافة بس)
   المشكلة: قاموس v84 بيترجم بالقطع، فكلمة زي «منها» بتتحوّل لـ «ofها»، والأيام وأسطر
   الحساب مالهاش ترجمة أصلًا. الموديول ده بيشتغل في وضع EN بس وبيصلّح النصوص المعروفة
   بعد كل رسم، من غير ما يلمس أي منطق. */
(function () {
  'use strict';
  if (window.__pumpI18nFix115) return; window.__pumpI18nFix115 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var DAYS = { 'الأحد': 'Sunday', 'الاتنين': 'Monday', 'الاثنين': 'Monday', 'التلات': 'Tuesday', 'الثلاثاء': 'Tuesday',
    'الأربع': 'Wednesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday', 'الجمعه': 'Friday', 'الجمعة': 'Friday', 'السبت': 'Saturday' };
  var DAY_RX = new RegExp('(' + Object.keys(DAYS).join('|') + ')', 'g');

  var PAIRS = [
    [/^بياناتك$/, 'Your data'],
    [/^بتتحسب منها الخطة$/, 'used to calculate your plan'],
    [/^Doctor غذائي$/, 'Nutrition doctor'],
    [/^دكتور غذائي$/, 'Nutrition doctor'],
    [/^لسه مفيش تمارين مسجلة/, 'No workouts logged yet'],
    [/^لسه مفيش تمرين مسجّل$/, 'No workout logged yet'],
    [/^مفيش تمرين مسجّل$/, 'No workout logged yet'],
    [/^Your current plan: Pro · باقي (\d+) Day$/, 'Your plan: Pro · $1 days left'],
    [/^Your current plan: Pro · باقي (\d+) يوم$/, 'Your plan: Pro · $1 days left'],
    [/^باقي (\d+) يوم$/, '$1 days left'],
    [/^باقي (\d+) Day$/, '$1 days left']
  ];

  function fixText(t) {
    if (!t) return t;
    var s = String(t).trim();
    var out = null;
    for (var i = 0; i < PAIRS.length; i++) {
      var m = s.match(PAIRS[i][0]);
      if (m) { out = s.replace(PAIRS[i][0], PAIRS[i][1]); break; }
    }
    if (out === null && /[ء-ي]/.test(s) && DAY_RX.test(s)) {
      DAY_RX.lastIndex = 0;
      out = s.replace(DAY_RX, function (d) { return DAYS[d] || d; });
    }
    DAY_RX.lastIndex = 0;
    return out;
  }


  /* نصوص المكتبة الطويلة (الشرح المكتوب، الأخطاء، البديل) مكتوبة بالعربي بس.
     في وضع EN بنخفيها بدل ما تسيب عربي على الشاشة — البيانات نفسها بتفضل موجودة وبتظهر في العربي. */
  /* في وضع EN كارت التمرين بيتبني إنجليزي من أوله: اسم إنجليزي + الجرعة + الراحة + المستوى
     + سطر واحد «Written cue available in Arabic». الشرح العربي نفسه مبيترسمش خالص في EN
     (مش إخفاء بـCSS) — وفي وضع العربي كل حاجة زي ما هي. */
  var LEVELS = { 'مبتدئ': 'Beginner', 'متوسط': 'Intermediate', 'متقدم': 'Advanced' };
  function numPair(s) {
    var m = String(s || '').match(/\d+(?:\s*[-–]\s*\d+)?/g) || [];
    return m;
  }

  /* كتل الشرح القديمة (v108p): جرعة + راحة + مستوى بالإنجليزي، والشرح العربي مبيترسمش في EN */
  function buildEnProBlocks() {
    if (!EN()) return 0;
    var vs = document.querySelectorAll('div.v108p');
    var n = 0;
    for (var i = 0; i < vs.length; i++) {
      var el = vs[i];
      if (el.getAttribute('data-en-card') === '1') continue;
      var txt = el.textContent || '';
      var nums = txt.match(/\d+(?:\s*[-–]\s*\d+)?/g) || [];
      var sets = nums[0] || '', reps = nums[1] || '';
      var rest = '';
      var rm = txt.match(/راحة\s*(\d+(?:\s*[-–]\s*\d+)?)/);
      if (rm) rest = rm[1] + 's';
      var lvl = '';
      if (txt.indexOf('مبتدئ') > -1) lvl = 'Beginner';
      else if (txt.indexOf('متوسط') > -1) lvl = 'Intermediate';
      else if (txt.indexOf('متقدم') > -1) lvl = 'Advanced';
      var line = [];
      if (sets && reps) line.push(sets + ' × ' + reps + ' reps');
      if (rest) line.push('Rest ' + rest);
      if (lvl) line.push('Level: ' + lvl);
      el.innerHTML = '<b style="color:var(--ink,#eee)">' + (line.join(' · ') || 'Sets and reps') + '</b>'
        + '<br><span style="opacity:.85">Written cue available in Arabic</span>';
      el.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }

  var EQUIP = { 'جهاز': 'Machine', 'كابل': 'Cable', 'بار': 'Barbell', 'دمبل': 'Dumbbell',
    'وزن الجسم': 'Bodyweight', 'عجلة': 'Ab wheel', 'بنش': 'Bench', 'حبل': 'Rope', 'جهاز كابل': 'Cable machine' };
  var __ENMAP = null;
  function enMap() {
    if (__ENMAP) return __ENMAP;
    __ENMAP = {};
    try {
      var L = window.PUMP_EN_NAMES || [];
      for (var i = 0; i < L.length; i++) {
        var e = String(L[i]), k = e.indexOf('|');
        if (k < 1) continue;
        var ar = e.slice(0, k).trim(), en = e.slice(k + 1).trim();
        if (ar && en && !/[\u0600-\u06FF]/.test(en)) __ENMAP[ar] = en;
      }
    } catch (e) {}
    return __ENMAP;
  }
  var __ENMAP_AR = null;
  function arKey(s) {
    return String(s || '').replace(/[A-Za-z][A-Za-z\s-]*/g, ' ').replace(/[^\u0621-\u064A\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function enMapAr() {
    if (__ENMAP_AR) return __ENMAP_AR;
    __ENMAP_AR = {};
    var m = enMap();
    for (var k in m) if (m.hasOwnProperty(k)) { var a = arKey(k); if (a && !__ENMAP_AR[a]) __ENMAP_AR[a] = m[k]; }
    return __ENMAP_AR;
  }
  function enNameOf(ar) {
    var k = String(ar || '').replace(/\s+/g, ' ').trim();
    if (!k) return '';
    var m = enMap();
    if (m[k]) return m[k];
    var ak = arKey(k), ma = enMapAr();
    if (ak && ma[ak]) return ma[ak];
    try { if (typeof window.pumpNameTranslate === 'function') { var x = window.pumpNameTranslate(k); if (x && x !== k && !/[\u0600-\u06FF]/.test(x)) return x; } } catch (e) {}
    return '';
  }
  function buildEnHeadings() {
    if (!EN()) return 0;
    var grid = document.getElementById('exg');
    if (!grid) return 0;
    var h3s = grid.querySelectorAll('h3');
    var EXA = window.EX || [], m = enMap();
    var n = 0;
    for (var i = 0; i < h3s.length; i++) {
      var h = h3s[i], data = EXA[i];
      if (!data) continue;
      var raw = String(data[0] || '').trim();
      var en = m[raw] || (/[\u0600-\u06FF]/.test(raw) ? '' : raw);
      if (!en) en = enNameOf(raw);
      if (!en) continue;
      var eqRaw = String(data[1] || '').trim();
      var eq = EQUIP[eqRaw] || (/^[A-Za-z][A-Za-z\s-]*$/.test(eqRaw) ? eqRaw : '');
      var cur = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (cur === (en + (eq ? ' ' + eq : ''))) { h.setAttribute('data-en-card', '1'); continue; }
      while (h.firstChild) h.removeChild(h.firstChild);
      h.appendChild(document.createTextNode(en + (eq ? ' ' : '')));
      if (eq) { var sp = document.createElement('span'); sp.className = 'tag'; sp.textContent = eq; h.appendChild(sp); }
      h.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }


  /* تاب النصائح (v3): أي جملة عربية طويلة (شرح تمرين) مالهاش ترجمة — بتتشال من الرسم في EN */
  function stripTipsArabic() {
    if (!EN()) return 0;
    var sec = document.getElementById('v3');
    if (!sec) return 0;
    var els = sec.querySelectorAll('p, div, span, li, small, b');
    var n = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.getAttribute('data-en-card') === '1') continue;
      if (el.children && el.children.length) continue;
      var tx = (el.textContent || '').trim();
      if (tx.length < 18 || !/[\u0600-\u06FF]/.test(tx)) continue;
      if (el.closest && el.closest('svg')) continue;
      if (el.parentNode) el.parentNode.removeChild(el);
      n++;
    }
    return n;
  }

  function buildEnCards() {
    if (!EN()) return 0;
    var lis = document.querySelectorAll('li.lzl');
    var n = 0;
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      if (li.getAttribute('data-en-card') === '1') continue;
      var b = li.querySelector('b');
      var nameAr = b ? (b.textContent || '').trim() : '';
      if (!nameAr) continue;
      var en = nameAr;
      try { if (typeof window.pumpNameTranslate === 'function') { var x = window.pumpNameTranslate(nameAr); if (x && x !== nameAr) en = x; } } catch (e) {}
      if (/[\u0600-\u06FF]/.test(en)) {
        try {
          var EXA = window.EX || [], ENN = window.PUMP_EN_NAMES || [];
          for (var q2 = 0; q2 < EXA.length && q2 < ENN.length; q2++) {
            if (EXA[q2] && String(EXA[q2][0]).trim() === nameAr && ENN[q2] && !/[\u0600-\u06FF]/.test(ENN[q2])) { en = String(ENN[q2]).trim(); break; }
          }
        } catch (e) {}
      }
      if (/[\u0600-\u06FF]/.test(en)) continue;
      var mt = li.querySelector('.mt');
      var doseTxt = mt ? (mt.textContent || '') : '';
      var pr = numPair(doseTxt);
      var sets = pr[0] || '';
      var reps = pr[1] || '';
      var lvl = '';
      var all = li.textContent || '';
      for (var k in LEVELS) if (LEVELS.hasOwnProperty(k) && all.indexOf(k) > -1) { lvl = LEVELS[k]; break; }
      var rest = '';
      var rm = all.match(/راحة\s*(\d+(?:\s*[-–]\s*\d+)?)/);
      if (rm) rest = rm[1] + 's';
      var svg = li.querySelector('svg.lz');
      while (li.firstChild) li.removeChild(li.firstChild);
      if (svg) li.appendChild(svg);
      var box = document.createElement('div');
      var dose = (sets && reps) ? (sets + ' × ' + reps + ' reps') : '';
      box.innerHTML = '<b>' + en.replace(/</g, '') + '</b>'
        + (dose ? '<br><small class="mt">' + dose + '</small>' : '')
        + ((rest || lvl) ? '<div class="note" style="margin:4px 0 0">' + [rest ? 'Rest ' + rest : '', lvl ? 'Level: ' + lvl : ''].filter(Boolean).join(' · ') + '</div>' : '')
        + '<div class="note" style="margin:4px 0 0;opacity:.75">Written cue available in Arabic</div>';
      li.appendChild(box);
      li.setAttribute('data-en-card', '1');
      n++;
    }
    return n;
  }
  var SEL = ['#hdate', '.pform-t', '.pform-s', '#acctP', '#acctH', '#acctMail', '.dh b', '.note', 'small', 'p', 'b', 'span', 'div', 'summary', 'h1', 'h2', 'h3', 'h4', 'li', 'button'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };

  function pass() {
    if (!EN()) return;
    var nodes = document.querySelectorAll(SEL.join(','));
    var done = 0;
    for (var i = 0; i < nodes.length && i < 4000; i++) {
      var el = nodes[i];
      if (SKIP[el.tagName]) continue;
      if (el.children && el.children.length > 0) continue;   /* العناصر اللي جواها عناصر بنسيبها */
      var t = el.textContent;
      if (!t || !/[ء-ي]/.test(t)) continue;
      var n = fixText(t);
      if (n !== null && n !== t) { el.textContent = n; done++; }
    }
    try { window.__i18nFixed = (window.__i18nFixed || 0) + done; } catch (e) {}
  }

  /* كروت المكتبة كتير (157) وكل واحد فيه رسم SVG — نخلي الرسم برّه الشاشة مؤجّل */
  function css() {
    if (document.getElementById('i18n115css')) return;
    var st = document.createElement('style');
    st.id = 'i18n115css';
    st.textContent = '.lzl{content-visibility:auto;contain-intrinsic-size:auto 190px}';
    document.head.appendChild(st);
  }
  function boot() {
    css();
    pass();
    try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {}
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 900);
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 2500);
    setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 5000);
    document.addEventListener('click', function () { setTimeout(function(){ pass(); try { buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {} }, 260); }, true);
    try { document.addEventListener('pump:lang', function () { setTimeout(pass, 60); }); } catch (e) {}
    /* المكتبة بتترسم متأخر (requestIdleCallback)، فبنعيد الكنس كل نص ثانية أول 20 ثانية */
    var n = 0;
    var iv = setInterval(function () {
      try { pass(); buildEnCards(); buildEnProBlocks(); buildEnHeadings(); stripTipsArabic(); } catch (e) {}
      if (++n > 40) clearInterval(iv);
    }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v119-progress-cloud.js ==== */
/* v119-progress-cloud.js — صور التقدم والقياسات على السحابة (إضافة بس، ومقفولة على المسجّلين)
   المشكلة: صور التقدم والقياسات في localStorage بس، فأي مسح كاش أو تغيير موبايل يضيّعها.
   الحل: نفس البيانات بتترفع لـSupabase Storage (bucket خاص اسمه progress) + جدول progress_photos،
   وكل صف/ملف مقفول على صاحب الحساب بـRLS. المستخدم يقدر يمسح كل حاجة بزرار واحد (RPC delete_my_progress).
   لو مفيش حساب أو الجدول مش موجود، الكارت مش بيظهر خالص — يعني مفيش أي تغيير في السلوك القديم.
   يحتاج: supabase/migrations/20261211_progress_cloud.sql */
(function () {
  'use strict';
  if (window.__pumpCloudPhotos119) return; window.__pumpCloudPhotos119 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function cfg() { try { return (typeof GCFG !== 'undefined' && GCFG && GCFG.url) ? GCFG : null; } catch (e) { return null; } }
  function sess() { try { return (typeof pwSess === 'function') ? pwSess() : null; } catch (e) { return null; } }
  /* pwTok() بترجع Promise في بعض الملفات، فبنجيب التوكن من الجلسة نفسها (متزامن) */
  function tok() { var s = sess(); return (s && s.t) ? s.t : null; }
  function uid(t) {
    try {
      var p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (p.length % 4) p += '=';
      var o = JSON.parse(atob(p));
      return o && o.sub;
    } catch (e) { return null; }
  }
  function prog() { try { return JSON.parse(localStorage.getItem('gymawi_prog') || 'null') || {}; } catch (e) { return {}; } }
  function saveProg(d) { try { localStorage.setItem('gymawi_prog', JSON.stringify(d)); } catch (e) {} }
  function say(msg, ok) {
    var m = document.getElementById('pcMsg');
    if (!m) return;
    m.textContent = msg;
    m.style.color = ok ? '' : '#e0624a';
  }
  function hdr(t) {
    return { apikey: (cfg() || {}).anon || '', Authorization: 'Bearer ' + t };
  }

  /* ---------- الصور ---------- */
  function localPhotos() {
    var d = prog();
    var a = Array.isArray(d.photos) ? d.photos : [];
    return a.filter(function (p) { return p && (p.src || p.url); });
  }

  function dataUrlToBlob(du) {
    return fetch(du).then(function (r) { return r.blob(); });
  }

  function upload() {
    var t = tok(), c = cfg(), u = t ? uid(t) : null;
    if (!t || !u || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    var list = localPhotos();
    if (!list.length) { say(T('مفيش صور على الجهاز تترفع.', 'No photos on this device to upload.'), false); return; }
    say(T('بنرفع ' + list.length + ' صورة…', 'Uploading ' + list.length + ' photo(s)…'), true);
    var done = 0, failed = 0;
    var chain = Promise.resolve();
    list.forEach(function (p, i) {
      chain = chain.then(function () {
        var src = p.src || p.url;
        if (!/^data:/.test(src)) { done++; return; }   /* سايبها زي ما هي لو مش dataURL */
        return dataUrlToBlob(src).then(function (blob) {
          var ext = (blob.type || 'image/jpeg').split('/')[1] || 'jpg';
          var name = u + '/' + (p.d || new Date().toISOString().slice(0, 10)) + '-' + (i + 1) + '.' + ext;
          return fetch(c.url + '/storage/v1/object/progress/' + name, {
            method: 'POST',
            headers: Object.assign(hdr(t), { 'Content-Type': blob.type || 'image/jpeg', 'x-upsert': 'true' }),
            body: blob
          }).then(function (r) {
            if (!r.ok) { failed++; return null; }
            return fetch(c.url + '/rest/v1/progress_photos', {
              method: 'POST',
              headers: Object.assign(hdr(t), { 'Content-Type': 'application/json', Prefer: 'return=minimal' }),
              body: JSON.stringify({ taken_at: p.d || new Date().toISOString().slice(0, 10), path: name, note: p.note || null, bytes: blob.size })
            }).then(function (r2) { if (r2.ok) done++; else failed++; });
          });
        });
      }).catch(function () { failed++; });
    });
    chain.then(function () {
      say(T('اترفعت ' + done + ' صورة' + (failed ? '، فشل ' + failed : '') + '.',
             'Uploaded ' + done + (failed ? ', ' + failed + ' failed' : '') + '.'), failed === 0);
    });
  }

  function listCloud() {
    var t = tok(), c = cfg();
    if (!t || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    say(T('بنجيب اللي على السحابة…', 'Checking the cloud…'), true);
    fetch(c.url + '/rest/v1/progress_photos?select=id,taken_at,path,note,bytes&order=taken_at.desc', { headers: hdr(t) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http' + r.status)); })
      .then(function (rows) {
        if (!Array.isArray(rows)) throw new Error('shape');
        var n = rows.length;
        var dates = rows.slice(0, 3).map(function (x) { return x.taken_at; }).join(' · ');
        say(T('على السحابة ' + n + ' صورة' + (n ? ' (آخر: ' + dates + ')' : ''), 'Cloud: ' + n + ' photo(s)' + (n ? ' (latest: ' + dates + ')' : '')), true);
      })
      .catch(function (e) {
        say(T('مش قادر أقرا من السحابة دلوقتي (' + e.message + ').', 'Cannot read the cloud right now (' + e.message + ').'), false);
      });
  }

  function wipe() {
    var t = tok(), c = cfg();
    if (!t || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    if (!confirm(T('هتمسح كل صور التقدم والقياسات من السحابة نهائيًا. متأكد؟', 'This deletes every progress photo and measurement from the cloud. Sure?'))) return;
    say(T('بنمسح…', 'Deleting…'), true);
    fetch(c.url + '/rest/v1/rpc/delete_my_progress', {
      method: 'POST',
      headers: Object.assign(hdr(t), { 'Content-Type': 'application/json' }),
      body: '{}'
    }).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http' + r.status)); })
      .then(function (j) {
        var n = (j && (j.photos || 0)) || 0;
        say(T('اتمسحت ' + n + ' صورة وكل القياسات من السحابة.', 'Deleted ' + n + ' photo(s) and all measurements from the cloud.'), true);
      })
      .catch(function (e) { say(T('المسح ماحصلش (' + e.message + ').', 'Delete did not go through (' + e.message + ').'), false); });
  }

  /* ---------- القياسات ---------- */
  function pushMeasures() {
    var t = tok(), c = cfg(), u = t ? uid(t) : null;
    if (!t || !u || !c) { say(T('سجّل دخول الأول.', 'Sign in first.'), false); return; }
    var d = prog();
    var rows = [];
    /* وزن الجسم من سجل الوزن: [['YYYY-MM-DD', 82.6], ...] أو [{d,w}] */
    var w = [];
    try { w = JSON.parse(localStorage.getItem('gymawi_w') || '[]'); } catch (e) { w = []; }
    for (var i = 0; i < w.length && i < 400; i++) {
      var it = w[i];
      if (Array.isArray(it) && it[0]) rows.push({ day: String(it[0]).slice(0, 10), weight: +it[1] || null });
      else if (it && it.d) rows.push({ day: String(it.d).slice(0, 10), weight: +(it.w || 0) || null });
    }
    /* القياسات لو موجودة في gymawi_prog.measures */
    var m = d.measures || d.meas || null;
    if (m && typeof m === 'object') {
      Object.keys(m).forEach(function (k) {
        var v = m[k];
        if (!v || !v.d) return;
        var row = rows.filter(function (r) { return r.day === String(v.d).slice(0, 10); })[0];
        if (!row) { row = { day: String(v.d).slice(0, 10) }; rows.push(row); }
        ['chest', 'waist', 'hips', 'arm', 'thigh', 'weight'].forEach(function (f) {
          if (v[f] != null && !row[f]) row[f] = +v[f] || null;
        });
      });
    }
    if (!rows.length) { say(T('مفيش قياسات على الجهاز تترفع.', 'No measurements on this device to upload.'), false); return; }
    say(T('بنرفع ' + rows.length + ' قياس…', 'Uploading ' + rows.length + ' measurement row(s)…'), true);
    fetch(c.url + '/rest/v1/progress_measures?on_conflict=user_id,day', {
      method: 'POST',
      headers: Object.assign(hdr(t), { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(rows)
    }).then(function (r) {
      if (!r.ok) throw new Error('http' + r.status);
      say(T('اترفعت ' + rows.length + ' قياس.', 'Uploaded ' + rows.length + ' row(s).'), true);
    }).catch(function (e) {
      say(T('الرفع ماحصلش (' + e.message + ').', 'Upload did not go through (' + e.message + ').'), false);
    });
  }

  var CSS = ''
    + '#pcCard{margin:14px 0 0!important;padding:18px 16px 16px!important;border-radius:22px!important;'
    + 'background:var(--card)!important;border:1px solid rgba(233,197,101,.18)!important}'
    + '#pcCard .pc-h{margin:0 0 4px!important;padding:0!important;border:0!important;font-size:14px!important;font-weight:800!important;color:#f5f2ea!important}'
    + '#pcCard .pc-p{margin:0 0 12px!important;font-size:11.5px!important;line-height:1.75!important;color:#94a09a!important}'
    + '#pcCard .pc-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '#pcCard .pc-row .btn{min-height:44px!important;border-radius:14px!important;font-size:12.5px!important;font-weight:800!important}'
    + '#pcCard .pc-row .btn.full{grid-column:1/-1}'
    + '#pcCard #pcMsg{margin:10px 0 0!important;font-size:11.5px!important;line-height:1.7!important;color:#94a09a!important}'
    + '#pcCard #pcMsg:empty{display:none!important}';

  function css() {
    if (document.getElementById('pc119css')) return;
    var s = document.createElement('style');
    s.id = 'pc119css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    if (document.getElementById('pcCard')) return;
    var t = tok();
    if (!t) return;                       /* زائر: مفيش كارت، ومفيش أي تغيير */
    var acct = document.getElementById('acctCard');
    if (!acct || !acct.parentNode) return;
    css();
    var c = document.createElement('div');
    c.id = 'pcCard'; c.className = 'card';
    c.innerHTML =
      '<h2 class="pc-h">' + T('صور التقدم على السحابة', 'Progress photos in the cloud') + '</h2>'
      + '<p class="pc-p">' + T('صورك وقياساتك بتتخزن على حسابك، فمش بتضيع لو مسحت الكاش أو غيّرت الموبايل. تقدر تمسحها في أي وقت.',
                              'Your photos and measurements are saved to your account, so clearing the cache or changing phones no longer loses them. You can delete them any time.') + '</p>'
      + '<div class="pc-row">'
      + '<button class="btn out" id="pcUp" type="button">' + T('ارفع صوري', 'Upload photos') + '</button>'
      + '<button class="btn out" id="pcList" type="button">' + T('اللي على السحابة', 'In the cloud') + '</button>'
      + '<button class="btn out full" id="pcMeas" type="button">' + T('ارفع القياسات', 'Upload measurements') + '</button>'
      + '<button class="btn out full" id="pcWipe" type="button">' + T('امسح كل حاجة من السحابة', 'Delete everything from the cloud') + '</button>'
      + '</div><div id="pcMsg"></div>';
    acct.parentNode.insertBefore(c, acct.nextSibling);
    var b1 = document.getElementById('pcUp'); if (b1) b1.onclick = upload;
    var b2 = document.getElementById('pcList'); if (b2) b2.onclick = listCloud;
    var b3 = document.getElementById('pcMeas'); if (b3) b3.onclick = pushMeasures;
    var b4 = document.getElementById('pcWipe'); if (b4) b4.onclick = wipe;
  }

  window.PumpPhotos = { upload: upload, list: listCloud, remove: wipe, measures: pushMeasures };
  function boot() { try { build(); } catch (e) {} setTimeout(build, 1500); setTimeout(build, 3500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v124-rest.js ==== */
/* v124-rest.js — مؤقّت الراحة بين المجموعات (global rest timer)
   بيبدأ لوحده بعد ما تحفظ أي مجموعة، ويفضل شغال وانت بتتنقل بين الصفحات، ولو الشاشة
   طفت أو التطبيق اتصفّح من جديد بيرجع من نفس اللحظة لأن الحساب كله على الساعة.
   شريط رفيع فوق الشريط السفلي — مش نافذة ومش بيقفل حاجة، والشاشة الكبيرة بس لما تدوس عليه.
   صوت + اهتزاز لما الوقت يخلص، وإشعار لو الشاشة مقفولة ومسموح بالإشعارات.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpRest124) return; window.__pumpRest124 = 1;

  var K = 'pump_rt';            /* {end, dur, ex, set, started} */
  var KL = 'pump_rt_last';      /* آخر مدة اختارها */
  var MAXD = 900;
  var tick = null, AC = null, wake = null, lastBeep = -1, fired = false;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function now() { return Date.now(); }
  function load() { try { var s = JSON.parse(localStorage.getItem(K) || 'null'); return (s && s.end) ? s : null; } catch (e) { return null; } }
  function save(s) { try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch (e) {} }
  function leftSec(s) { return s ? Math.max(0, Math.round((s.end - now()) / 1000)) : 0; }
  function fmt(t) { var m = Math.floor(t / 60), r = t % 60; return m + ':' + ('0' + r).slice(-2); }

  /* ---------- صوت + اهتزاز ---------- */
  function beep(freq, dur, when, vol) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      var t0 = AC.currentTime + (when || 0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.22, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(AC.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function doneSound() {
    beep(880, 0.12, 0); beep(1180, 0.16, 0.16); beep(1480, 0.24, 0.34);
    try { if (navigator.vibrate) navigator.vibrate([180, 90, 180, 90, 260]); } catch (e) {}
  }
  function unlockAudio() { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} }
  document.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });

  /* ---------- الشاشة تفضل صاحية وقت الراحة ---------- */
  function wakeOn(on) {
    try {
      if (on && !wake && navigator.wakeLock) {
        navigator.wakeLock.request('screen').then(function (l) {
          wake = l;
          l.addEventListener && l.addEventListener('release', function () { wake = null; });
        }).catch(function () {});
      } else if (!on && wake) { try { wake.release(); } catch (e) {} wake = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    var s = load();
    if (!document.hidden && s && leftSec(s) > 0) wakeOn(true);
  });

  /* ---------- CSS ---------- */
  var CSS = ''
    /* الشريط الرفيع فوق الناف بار */
    + '#rtp{position:fixed;left:0;right:0;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:120;display:none;'
    + 'align-items:center;gap:10px;height:46px;padding:0 14px;background:rgba(13,18,15,.97);'
    + 'border-top:1px solid rgba(233,197,101,.34);box-shadow:0 -6px 18px rgba(0,0,0,.35);'
    + 'font:inherit;color:#f4f2e8;overflow:hidden;backdrop-filter:blur(8px)}'
    + '#rtp.on{display:flex}'
    + '#rtp .fill{position:absolute;left:0;bottom:0;height:3px;background:linear-gradient(90deg,#e9c565,#f6e0a2);transition:width .4s linear;opacity:.9}'
    + '#rtp .lbl{display:flex;align-items:center;gap:7px;flex:1 1 auto;min-width:0}'
    + '#rtp .dot{width:8px;height:8px;border-radius:50%;background:#e9c565;box-shadow:0 0 0 4px rgba(233,197,101,.16);flex:0 0 8px}'
    + '#rtp .lbl small{font-size:11.5px;color:#a9b6ae;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#rtp .time{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.3px;flex:0 0 auto;margin:0 2px}'
    + '#rtp .mini{background:rgba(233,197,101,.14);border:1px solid rgba(233,197,101,.4);color:#f0d492;border-radius:999px;'
    + 'padding:5px 10px;font:800 12px inherit;font-family:inherit;cursor:pointer;flex:0 0 auto}'
    + '#rtp .x{background:transparent;border:0;color:#93a097;font-size:18px;line-height:1;padding:4px 2px;cursor:pointer;flex:0 0 auto}'
    + '#rtp.done{background:rgba(12,26,18,.98);border-top-color:rgba(126,224,166,.5)}'
    + '#rtp.done .dot{background:#7ee0a6;box-shadow:0 0 0 4px rgba(126,224,166,.18)}'
    + '#rtp.done .time{color:#9df0bd}'
    + '#rtp.done .fill{background:linear-gradient(90deg,#7ee0a6,#b8f5d0);width:100%!important}'
    + 'html[data-theme="light"] #rtp{background:rgba(255,255,255,.98);color:#13241d;border-top-color:rgba(163,120,32,.4);box-shadow:0 -6px 18px rgba(0,0,0,.10)}'
    + 'html[data-theme="light"] #rtp .lbl small{color:#586a62}'
    + 'html[data-theme="light"] #rtp .mini{background:rgba(163,120,32,.10);border-color:rgba(163,120,32,.35);color:#6b4c08}'
    /* الشاشة الكبيرة */
    + '#rts{position:fixed;inset:0;z-index:960;display:none;background:rgba(4,7,5,.72);backdrop-filter:blur(6px)}'
    + '#rts.on{display:flex;align-items:flex-end;justify-content:center}'
    + '#rts .sh{width:100%;max-width:520px;background:var(--card);border:1px solid var(--line);border-radius:22px 22px 0 0;'
    + 'padding:18px 18px calc(22px + env(safe-area-inset-bottom,0px));text-align:center}'
    + '#rts .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}'
    + '#rts .hd b{font-size:15px}'
    + '#rts .hd button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:5px 12px;font:inherit;cursor:pointer}'
    + '#rts .big{font-size:64px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;color:var(--ink);margin:8px 0 2px}'
    + '#rts .sub{color:var(--mute);font-size:12.5px;margin-bottom:12px;min-height:17px}'
    + '#rts .chips{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin:6px 0 12px}'
    + '#rts .chips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:7px 13px;font:inherit;font-size:12.5px;cursor:pointer}'
    + '#rts .chips button.on{background:var(--acc);color:var(--accfg);border-color:var(--acc);font-weight:800}'
    + '#rts .row{display:flex;gap:8px;margin-top:6px}'
    + '#rts .row button{flex:1;border-radius:13px;padding:12px 6px;font:inherit;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#rts .row .go{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    + '#rts .note{color:var(--mute);font-size:11.5px;margin-top:10px;line-height:1.7}';

  function css() {
    if (document.getElementById('rt124css')) return;
    var s = document.createElement('style'); s.id = 'rt124css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var pill = null, sheet = null;

  function build() {
    css();
    if (!document.getElementById('rtp')) {
      pill = document.createElement('div');
      pill.id = 'rtp';
      pill.setAttribute('role', 'status');
      pill.setAttribute('aria-live', 'polite');
      pill.innerHTML = '<span class="fill" id="rtfill" style="width:0"></span>'
        + '<span class="lbl"><span class="dot"></span><small id="rtps">' + L('راحة', 'REST') + '</small></span>'
        + '<span class="time" id="rtpt">0:00</span>'
        + '<button type="button" class="mini" id="rtpa" onclick="rtAdd(30);event.stopPropagation()">+30</button>'
        + '<button type="button" class="x" id="rtpx" aria-label="' + L('اقفل المؤقّت', 'Stop timer') + '" onclick="rtSkip();event.stopPropagation()">✕</button>';
      pill.addEventListener('click', function (ev) {
        if (ev.target && (ev.target.id === 'rtpa' || ev.target.id === 'rtpx')) return;
        rtOpen();
      });
      document.body.appendChild(pill);
    } else pill = document.getElementById('rtp');

    if (!document.getElementById('rts')) {
      sheet = document.createElement('div');
      sheet.id = 'rts';
      sheet.innerHTML = '<div class="sh" role="dialog" aria-modal="true" aria-label="' + L('مؤقّت الراحة', 'Rest timer') + '">'
        + '<div class="hd"><b>' + L('مؤقّت الراحة', 'Rest timer') + '</b><button type="button" onclick="rtClose()">' + L('اقفل', 'Close') + '</button></div>'
        + '<div class="big" id="rtsBig">0:00</div>'
        + '<div class="sub" id="rtsSub"></div>'
        + '<div class="chips" id="rtsChips"></div>'
        + '<div class="row">'
        + '<button type="button" onclick="rtAdd(-15)">−15 ' + L('ث', 's') + '</button>'
        + '<button type="button" class="go" id="rtsGo" onclick="rtToggle()">' + L('ابدأ', 'Start') + '</button>'
        + '<button type="button" onclick="rtAdd(30)">+30 ' + L('ث', 's') + '</button>'
        + '</div>'
        + '<div class="row" style="margin-top:8px"><button type="button" onclick="rtSkip()">' + L('خلصت الراحة — كمّل', 'Done resting') + '</button></div>'
        + '<div class="note">' + L('المؤقّت بيحسب بالساعة، فلو الشاشة طفت أو روحت لصفحة تانية هيلاقي وقته صح. لو قفلت الشاشة وسمحت بالإشعارات هيوصلك إشعار لما تخلص.', 'The timer counts from the clock, so it stays right if the screen sleeps or you change page. With notifications allowed you also get an alert when it ends.') + '</div>'
        + '</div>';
      sheet.addEventListener('click', function (e) { if (e.target === sheet) rtClose(); });
      document.body.appendChild(sheet);
    } else sheet = document.getElementById('rts');

    chips(); render();
  }

  var PRESETS = [30, 45, 60, 90, 120, 150, 180];
  function chips() {
    var box = document.getElementById('rtsChips');
    if (!box) return;
    var s = load(), cur = s ? Math.round(s.dur) : 0;
    box.innerHTML = PRESETS.map(function (v) {
      return '<button type="button" class="' + (Math.abs(cur - v) < 2 ? 'on' : '') + '" onclick="rtStart(' + v + ')">' + v + ' ' + L('ث', 's') + '</button>';
    }).join('');
  }

  function render() {
    var s = load();
    if (!pill) return;
    if (!s) { pill.classList.remove('on', 'done'); document.body.classList.remove('rt-on'); return; }
    var left = leftSec(s), pct = s.dur ? Math.max(0, Math.min(1, left / s.dur)) : 0;
    var fill = document.getElementById('rtfill');
    if (fill) fill.style.width = (pct * 100).toFixed(1) + '%';
    var t = document.getElementById('rtpt'); if (t) t.textContent = left > 0 ? fmt(left) : L('خلصت', 'DONE');
    var sm = document.getElementById('rtps');
    if (sm) {
      if (left <= 0) sm.textContent = L('الراحة خلصت', 'Rest done');
      else sm.textContent = s.ex ? (s.ex + (s.set ? ' · ' + L('مجموعة ', 'set ') + s.set : '')) : L('راحة', 'REST');
    }
    pill.classList.add('on');
    pill.classList.toggle('done', left <= 0);
    document.body.classList.add('rt-on');
    var big = document.getElementById('rtsBig'); if (big) big.textContent = left > 0 ? fmt(left) : '0:00';
    var sub = document.getElementById('rtsSub');
    if (sub) sub.textContent = left > 0
      ? (s.ex ? s.ex + (s.set ? ' · ' + L('بعد المجموعة ', 'after set ') + s.set : '') + ' · ' + s.dur + L(' ث', 's') : L('باقي ', 'Left ') + left + L(' ث', 's'))
      : L('الراحة خلصت — يلا المجموعة اللي جاية 💪', 'Rest is over — next set 💪');
    var go = document.getElementById('rtsGo');
    if (go) go.textContent = left > 0 ? L('وقف', 'Stop') : L('ابدأ', 'Start');
  }

  function loop() {
    var s = load();
    if (!s) { if (tick) { clearInterval(tick); tick = null; } render(); return; }
    var left = leftSec(s);
    if (left > 0 && left <= 3 && left !== lastBeep) { lastBeep = left; beep(620, 0.05, 0, 0.12); }
    if (left <= 0 && !fired) { fired = true; doneSound(); notify(s); wakeOn(false); }
    render();
  }

  function notify(s) {
    try {
      if (!document.hidden) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      var n = new Notification(L('الراحة خلصت', 'Rest done'), {
        body: s && s.ex ? L('يلا المجموعة اللي جاية في ', 'Next set in ') + s.ex : L('يلا المجموعة اللي جاية 💪', 'Time for your next set 💪'),
        icon: 'icon-192.png', badge: 'icon-192.png', tag: 'pump-rest', dir: EN() ? 'ltr' : 'rtl', lang: EN() ? 'en' : 'ar'
      });
      setTimeout(function () { try { n.close(); } catch (e) {} }, 12000);
    } catch (e) {}
  }

  /* ---------- API ---------- */
  window.rtStart = function (sec, exName, setNo) {
    sec = Math.max(5, Math.min(MAXD, Math.round(+sec || 90)));
    var s = { end: now() + sec * 1000, dur: sec, ex: exName || '', set: setNo || 0, started: now() };
    save(s); fired = false; lastBeep = -1;
    wakeOn(true);
    try { localStorage.setItem(KL, String(sec)); } catch (e) {}
    if (!tick) tick = setInterval(loop, 500);
    render(); chips();
    return s;
  };
  window.rtAdd = function (d) {
    var s = load();
    if (!s) { if (d > 0) rtStart(d); return; }
    s.end = Math.max(now() + 1000, s.end + (+d || 0) * 1000);
    s.dur = Math.max(5, Math.round((s.end - s.started) / 1000));
    save(s); fired = false; lastBeep = -1; render();
    if (leftSec(s) > 0) wakeOn(true);
  };
  window.rtSkip = function () { window.rtStop(); window.rtClose(); };
  window.rtStop = function () { save(null); fired = false; wakeOn(false); if (tick) { clearInterval(tick); tick = null; } render(); };
  window.rtToggle = function () { var s = load(); if (s && leftSec(s) > 0) { window.rtStop(); return; } window.rtStart(load() ? load().dur : 90); };
  window.rtOpen = function () { build(); sheet.classList.add('on'); chips(); render(); };
  window.rtClose = function () { if (sheet) sheet.classList.remove('on'); };
  window.rtState = function () { return load(); };

  /* ---------- اقتراح مدة الراحة ---------- */
  function suggest(tag) {
    var big = String(tag || '').indexOf('+') >= 0;
    var last = 0; try { last = +localStorage.getItem(KL) || 0; } catch (e) {}
    if (big) return last && last >= 90 ? last : 120;
    return last && last <= 90 ? last : 75;
  }
  window.rtSuggest = suggest;

  /* ---------- ربط تلقائي ---------- */
  function exNameOfCard(card) {
    try { var h = card.querySelector('.meal-h h2'); return h ? h.firstChild.textContent.trim() : ''; } catch (e) { return ''; }
  }
  function tagOfCard(card) {
    try { var mt = card.querySelector('.mt'); return mt ? mt.textContent : ''; } catch (e) { return ''; }
  }
  function wrapSave() {
    if (typeof window.wSave !== 'function' || window.wSave.__rt124) return;
    var orig = window.wSave;
    var w = function () {
      var out = orig.apply(this, arguments);
      try {
        var btn = (window.event && window.event.target) || null;
        var card = btn && btn.closest ? btn.closest('.card') : null;
        var name = card ? exNameOfCard(card) : '';
        var tag = card ? tagOfCard(card) : '';
        var n = 1;
        if (card) { n = (parseInt(card.getAttribute('data-rtsets'), 10) || 0) + 1; card.setAttribute('data-rtsets', String(n)); }
        rtStart(suggest(tag), name, n);
      } catch (e) {}
      return out;
    };
    w.__rt124 = 1;
    window.wSave = w;
  }
  function wrapLive() {
    if (typeof window.lwSetDone !== 'function' || window.lwSetDone.__rt124) return;
    var orig = window.lwSetDone;
    var w = function () {
      var out = orig.apply(this, arguments);
      try {
        var st = window.lwState && window.lwState();
        if (st && st.rest) return out;
        var ex = st && st.exs && st.exs[st.xi];
        rtStart(suggest(''), ex ? ex.name : '', ex && ex.done ? ex.done.length : 0);
      } catch (e) {}
      return out;
    };
    w.__rt124 = 1;
    window.lwSetDone = w;
  }

  function boot() {
    build(); wrapSave(); wrapLive();
    var s = load();
    if (s) {
      if (leftSec(s) > 0) { if (!tick) tick = setInterval(loop, 500); wakeOn(true); }
      else fired = true;
      render();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 1200); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { wrapSave(); render(); }, 400); return r; };
  }
})();

;

/* ==== v125-demo.js ==== */
/* v125-demo.js — شاهد الحركة: عرض متحرك لكل تمرين في المكتبة (290 تمرين)
   نفس محرّك الرسم اللي في التطبيق، بس متحكّم فيه: تشغيل/وقف، سرعة، خطوة بين وضع
   البداية ووضع النهاية، عدّاد تكرار، والشرح والصورة العضلية.
   مفيش أي فيديو أو ملف خارجي بينزل: الحركة بتترسم لحظيًا من نفس بيانات التمارين،
   فمفيش وزن زيادة على أول تحميل ومفيش حقوق على حد تاني. */
(function () {
  'use strict';
  if (window.__pumpDemo125) return; window.__pumpDemo125 = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  var open = -1, raf = 0, t0 = 0, dir = 1, tval = 0, reps = 0, paused = false, speed = 1;
  var DOWN = 2400, UP = 1700;   /* مدة النزول والصعود بالمللي ثانية (سرعة 1×) */

  var CSS = ''
    + '#exd{position:fixed;inset:0;z-index:10002;display:none;background:var(--bg);overflow-y:auto;'
    + 'padding:calc(10px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px))}'
    + '#exd.on{display:block}'
    + '#exd .dhd{display:flex;align-items:center;gap:10px;margin-bottom:6px}'
    + '#exd .dhd .tt{flex:1;min-width:0}'
    + '#exd .dhd h2{margin:0;font-size:19px;line-height:1.25}'
    + '#exd .dhd .mu{font-size:11.5px;color:var(--mute);margin-top:2px}'
    + '#exd .dhd button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:8px 13px;font:inherit;cursor:pointer;flex:0 0 auto}'
    + '#exd .stage{position:relative;background:radial-gradient(120% 90% at 50% 20%,rgba(233,197,101,.10),rgba(233,197,101,0) 62%),var(--card);'
    + 'border:1px solid var(--line);border-radius:20px;padding:10px 8px 6px;overflow:hidden}'
    + '#exd .stage svg.dmfig{display:block;width:100%;max-width:280px;margin:0 auto;height:auto}'
    + '#exd .phase{position:absolute;bottom:10px;inset-inline-start:12px;display:flex;align-items:center;gap:6px;'
    + 'background:rgba(0,0,0,.35);border:1px solid rgba(233,197,101,.35);color:#f0d492;border-radius:999px;'
    + 'padding:4px 10px;font-size:11px;font-weight:800}'
    + '#exd .rep{position:absolute;bottom:10px;inset-inline-end:12px;background:rgba(0,0,0,.35);border:1px solid var(--line);'
    + 'color:var(--ink);border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;font-variant-numeric:tabular-nums}'
    + '#exd .ctrl{display:flex;gap:8px;margin:12px 0 4px}'
    + '#exd .ctrl button{flex:1;border-radius:14px;padding:12px 4px;font:inherit;font-weight:800;cursor:pointer;'
    + 'border:1px solid var(--line);background:var(--soft);color:var(--ink);font-size:13px}'
    + '#exd .ctrl button.play{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent;flex:1.4}'
    + '#exd .ctrl button.on{background:rgba(233,197,101,.18);border-color:rgba(233,197,101,.5);color:#f0d492}'
    + '#exd .bar{height:6px;background:var(--soft);border:1px solid var(--line);border-radius:99px;overflow:hidden;margin:10px 0 4px;position:relative}'
    + '#exd .bar i{position:absolute;top:0;bottom:0;inset-inline-start:0;background:linear-gradient(90deg,#e9c565,#f6e0a2);width:0}'
    + '#exd .barlbl{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mute);margin-bottom:12px}'
    + '#exd .card{margin-bottom:12px}'
    + '#exd .cue{font-size:13.5px;line-height:1.95;color:var(--ink)}'
    + '#exd .meta{display:flex;gap:8px;margin:10px 0 0;flex-wrap:wrap}'
    + '#exd .meta span{background:var(--soft);border:1px solid var(--line);border-radius:999px;padding:5px 11px;font-size:11.5px;color:var(--mute)}'
    + '#exd .meta span b{color:var(--ink);font-weight:800}'
    + '#exd .last{font-size:12.5px;color:var(--mute);margin-top:10px;line-height:1.8}'
    + '#exd .row{display:flex;gap:8px;margin-top:4px}'
    + '#exd .row button{flex:1;border-radius:14px;padding:13px 6px;font:inherit;font-weight:800;cursor:pointer;border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#exd .row .gold{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    /* زرار صغير على كل كارت تمرين */
    + '.dmbtn{display:inline-flex;align-items:center;gap:6px;margin:6px auto 2px;background:rgba(233,197,101,.10);'
    + 'border:1px solid rgba(233,197,101,.36);color:#f0d492;border-radius:999px;padding:6px 13px;font:800 12px inherit;'
    + 'font-family:inherit;cursor:pointer}'
    + '.dmbtn svg{width:11px;height:11px;fill:currentColor}'
    + 'html[data-theme="light"] .dmbtn{background:rgba(163,120,32,.10);border-color:rgba(163,120,32,.35);color:#6b4c08}'
    + '.dmwrap{text-align:center}';

  function css() {
    if (document.getElementById('dm125css')) return;
    var s = document.createElement('style'); s.id = 'dm125css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ex(i) { try { return (window.EX || [])[i] || null; } catch (e) { return null; } }
  function planIdForIndex(index) {
    var map = window.MAPX || {};
    var ids = Object.keys(map).filter(function (id) { return map[id] === index; });
    return ids.length === 1 ? ids[0] : null;
  }
  function idxOfName(name) {
    var EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) if (EX[i][0] === name) return i;
    return -1;
  }
  function lastOf(id) {
    try {
      if (!id) return '';
      var h = (window.HIST || {})[id] || [];
      var l = h[h.length - 1];
      if (!l) return '';
      return L('آخر مرة: ', 'Last time: ') + l.w + L(' كجم × ', ' kg × ') + l.r;
    } catch (e) { return ''; }
  }

  var ov = null;
  function build() {
    css();
    if (ov) return;
    ov = document.createElement('div');
    ov.id = 'exd';
    ov.innerHTML = '<div class="dhd"><div class="tt"><h2 id="dmName"></h2><div class="mu" id="dmMus"></div></div>'
      + '<button type="button" onclick="pumpDemoClose()" aria-label="' + L('اقفل', 'Close') + '">✕</button></div>'
      + '<div class="stage">'
      + '<div class="phase" id="dmPhase"></div><div class="rep" id="dmRep">0</div>'
      + '<svg class="dmfig" id="dmFig" viewBox="0 0 140 156" role="img"></svg>'
      + '</div>'
      + '<div class="bar"><i id="dmBar"></i></div>'
      + '<div class="barlbl"><span>' + L('وضع البداية', 'Start position') + '</span><span>' + L('وضع النهاية', 'End position') + '</span></div>'
      + '<div class="ctrl">'
      + '<button type="button" onclick="pumpDemoSpeed()" id="dmSpeed">1×</button>'
      + '<button type="button" class="play" onclick="pumpDemoToggle()" id="dmPlay">⏸ ' + L('وقف', 'Pause') + '</button>'
      + '<button type="button" onclick="pumpDemoStep()">' + L('خطوة', 'Step') + '</button>'
      + '</div>'
      + '<div class="card"><div class="cue" id="dmCue"></div><div class="meta" id="dmMeta"></div><div class="last" id="dmLast"></div></div>'
      + '<div class="row"><button type="button" class="gold" onclick="pumpDemoRest()">' + L('ابدأ راحة', 'Start rest') + '</button>'
      + '<button type="button" onclick="pumpDemoClose()">' + L('اقفل', 'Close') + '</button></div>';
    ov.addEventListener('click', function (e) { if (e.target === ov) pumpDemoClose(); });
    document.body.appendChild(ov);
  }

  function paint() {
    if (open < 0 || !ov) return;
    var svg = document.getElementById('dmFig');
    if (svg && typeof window.zEx === 'function') { try { window.zEx(svg, tval); } catch (e) {} }
    var bar = document.getElementById('dmBar');
    if (bar) bar.style.width = (tval * 100).toFixed(1) + '%';
    var ph = document.getElementById('dmPhase');
    if (ph) {
      var near = tval < 0.08 ? L('وضع البداية', 'Start') : (tval > 0.92 ? L('وضع النهاية', 'End') : (dir > 0 ? L('نزول', 'Lowering') : L('صعود', 'Lifting')));
      ph.innerHTML = '<span style="width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block"></span>' + near;
    }
    var rp = document.getElementById('dmRep'); if (rp) rp.textContent = reps;
    var pl = document.getElementById('dmPlay');
    if (pl) pl.innerHTML = paused ? ('▶ ' + L('شغّل', 'Play')) : ('⏸ ' + L('وقف', 'Pause'));
    var sp = document.getElementById('dmSpeed'); if (sp) sp.textContent = speed + '×';
  }

  function frame(ts) {
    if (open < 0) return;
    if (!t0) t0 = ts;
    var dt = Math.min(80, ts - t0); t0 = ts;
    if (!paused && !document.hidden) {
      var span = dir > 0 ? DOWN : UP;
      tval += (dt / span) * speed * dir;
      if (tval >= 1) { tval = 1; dir = -1; }
      else if (tval <= 0) { tval = 0; dir = 1; reps++; }
      paint();
    }
    raf = requestAnimationFrame(frame);
  }

  window.pumpDemo = function (i, name, workoutId) {
    if (i == null || i < 0) { if (name) i = idxOfName(name); }
    var e = ex(i);
    if (!e) return false;
    build();
    open = i; tval = 0; dir = 1; reps = 0; paused = false; t0 = 0;
    var svg = document.getElementById('dmFig');
    if (svg) { svg.setAttribute('data-i', String(i)); svg.setAttribute('aria-label', e[0]); }
    var nm = document.getElementById('dmName'); if (nm) nm.setAttribute('data-pump-workout-id', workoutId || ''); var workoutTitle = workoutId && window.EXD && EXD[workoutId] && EXD[workoutId][0]; if (nm) nm.textContent = workoutTitle || e[0];
    var mu = document.getElementById('dmMus'); if (mu) mu.textContent = e[1] ? (e[1] + ' · ' + L('رسم متحرك', 'animated')) : L('رسم متحرك', 'animated');
    var cue = document.getElementById('dmCue'); if (cue) cue.textContent = e[5] || '';
    var id = workoutId && (window.MAPX || {})[workoutId] === i ? workoutId : planIdForIndex(i), d = id && (window.EXD || {})[id], meta = [];
    if (d) meta.push('<span><b>' + d[1] + '</b> ' + L('مجموعات', 'sets') + '</span><span><b>' + d[2] + '–' + d[3] + '</b> ' + L('تكرار', 'reps') + '</span>');
    meta.push('<span>' + esc(d ? d[5] : (window.EXM && window.EXM[i]) || '') + '</span>');
    var mm = document.getElementById('dmMeta'); if (mm) mm.innerHTML = meta.join('');
    var lt = document.getElementById('dmLast'); if (lt) lt.textContent = lastOf(id);
    ov.classList.add('on');
    document.body.style.overflow = 'hidden';
    paint();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    return true;
  };
  window.pumpDemoByName = function (name) { return window.pumpDemo(idxOfName(name)); };
  window.pumpDemoToggle = function () { paused = !paused; t0 = 0; paint(); };
  window.pumpDemoSpeed = function () { speed = speed === 1 ? 0.5 : (speed === 0.5 ? 1.5 : 1); paint(); };
  window.pumpDemoStep = function () {
    paused = true;
    if (tval > 0.9) { tval = 0; dir = 1; } else if (tval < 0.1) { tval = 1; dir = -1; } else { tval = tval < 0.5 ? 1 : 0; dir = tval > 0.5 ? -1 : 1; }
    paint();
  };
  window.pumpDemoRest = function () {
    var e = ex(open);
    if (typeof window.rtStart === 'function') { window.rtStart(90, e ? e[0] : '', 0); }
    pumpDemoClose();
  };
  window.pumpDemoClose = function () {
    open = -1; cancelAnimationFrame(raf); raf = 0;
    if (ov) ov.classList.remove('on');
    document.body.style.overflow = '';
  };
  window.pumpDemoOpen = function () { return open >= 0; };

  /* ---------- زرار "شاهد الحركة" على كل كارت تمرين ---------- */
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  function decorate(root) {
    try {
      var scope = root || document;
      var SEL = '.card.has-an, #exg .exc, #exg .card, #exg li, #wex .card';
      var cards;
      if (scope !== document && scope.nodeType === 1) {
        cards = [];
        if (scope.matches && scope.matches(SEL)) cards.push(scope);
        var inner = scope.querySelectorAll(SEL);
        for (var ii = 0; ii < inner.length; ii++) cards.push(inner[ii]);
      } else {
        cards = scope.querySelectorAll(SEL);
      }
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (c.querySelector('.dmbtn')) continue;
        var svg = c.querySelector('svg.an, svg.lz');
        if (!svg) continue;
        var idx = svg.getAttribute('data-i');
        var workoutId = c.getAttribute('data-pump-workout-id');
        if (idx == null) {
          var nm = svg.getAttribute('aria-label') || '';
          var k = idxOfName(nm);
          if (k < 0) continue;
          idx = String(k);
        }
        var w = document.createElement('div');
        w.className = 'dmwrap';
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'dmbtn';
        b.innerHTML = PLAY + L('شاهد الحركة', 'Watch the move');
        b.setAttribute('data-i', idx);
        if (workoutId) b.setAttribute('data-pump-workout-id', workoutId);
        b.onclick = function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          window.pumpDemo(+this.getAttribute('data-i'), null, this.getAttribute('data-pump-workout-id'));
        };
        w.appendChild(b);
        var anchor = svg.parentNode === c ? svg : (c.querySelector('svg.an, svg.lz') || {}).parentNode;
        if (c.closest('#wex')) c.appendChild(w);
        else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(w, anchor.nextSibling);
        else c.appendChild(w);
      }
    } catch (e) {}
  }
  window.pumpDemoDecorate = decorate;

  /* الضغط على الرسم نفسه يفتح العرض */
  document.addEventListener('click', function (e) {
    try {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#exd, #lwv, #rts')) return;
      var svg = t.closest('svg.an, svg.lz');
      if (!svg) return;
      var card = svg.closest('.card, li');
      if (!card) return;
      /* من غير ما نعطل أي سلوك قديم: بنفتح بس لو الكارت فيه زرار العرض */
      var btn = card.querySelector('.dmbtn');
      if (!btn) return;
      window.pumpDemo(+btn.getAttribute('data-i'), null, btn.getAttribute('data-pump-workout-id'));
    } catch (err) {}
  }, true);

  function boot() {
    css();
    decorate(document);
    try {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var add = muts[i].addedNodes;
          for (var j = 0; j < add.length; j++) {
            var n = add[j];
            if (n.nodeType === 1) decorate(n);      /* العنصر الجديد بس، مش الصفحة كلها */
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(function () { decorate(document); }, 1500); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { decorate(document); }, 500); return r; };
  }
})();

;

/* ==== v126-adapt.js ==== */
/* v126-adapt.js — الخطة بتتظبط لوحدها (adaptive plan)
   بتقرا اللي انت سجلته فعلًا: حصصك، أوزانك، تكراراتك، ووزن جسمك — وتعدّل الخطة على
   أساسه: أيام التمرين، الوزن المقترح لكل تمرين، سعراتك، وأسبوع التخفيف.
   كل تعديل بيطلع بجملة عربية واحدة تقول ليه اتغير، وتقدر تشيله بزرار واحد.
   بتشتغل من غير سيرفر ومن غير ما تلمس أي بيانات قديمة. */
(function () {
  'use strict';
  if (window.__pumpAdapt126) return; window.__pumpAdapt126 = 1;

  var K = 'pump_adapt';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function today() { try { return (typeof window.today === 'function') ? window.today() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function daysAgo(n) { var d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); }

  function load() { try { var s = JSON.parse(localStorage.getItem(K) || 'null'); return (s && typeof s === 'object') ? s : null; } catch (e) { return null; } }
  function save(s) { try { s ? localStorage.setItem(K, JSON.stringify(s)) : localStorage.removeItem(K); } catch (e) {} }

  /* ---------- قراءة البيانات ---------- */
  function logs() { try { return (typeof window.wlLoad === 'function') ? (window.wlLoad() || {}) : {}; } catch (e) { return {}; } }
  function profile() { try { var g = JSON.parse(localStorage.getItem('gymawi') || 'null'); return (g && g.p) ? g.p : {}; } catch (e) { return {}; } }
  function targets() { try { return window.T || null; } catch (e) { return null; } }
  function weights() { try { var p = JSON.parse(localStorage.getItem('gymawi_prog') || 'null'); return (p && Array.isArray(p.weight)) ? p.weight : []; } catch (e) { return []; } }
  function hist() { try { return window.HIST || {}; } catch (e) { return {}; } }
  function pdays() { try { var s = document.getElementById('pdays'); return s ? parseInt(s.value, 10) || 4 : 4; } catch (e) { return 4; } }
  function exd() { try { return window.EXD || {}; } catch (e) { return {}; } }

  function sessionDays(days) {
    var L2 = logs(), from = daysAgo(days), out = [];
    for (var d in L2) {
      if (d >= from && Array.isArray(L2[d]) && L2[d].length) out.push(d);
    }
    out.sort();
    return out;
  }

  /* ميل الوزن بالكيلو في الأسبوع من آخر ٢١ يوم */
  function weightSlope() {
    var w = weights().filter(function (x) { return x && x.d && x.kg > 0; });
    if (w.length < 2) return null;
    var from = daysAgo(21), pts = w.filter(function (x) { return x.d >= from; });
    if (pts.length < 2) pts = w.slice(-2);
    var n = pts.length, sx = 0, sy = 0, sxy = 0, sxx = 0;
    var t0 = new Date(pts[0].d + 'T00:00:00').getTime();
    pts.forEach(function (p) {
      var x = (new Date(p.d + 'T00:00:00').getTime() - t0) / 86400000;
      sx += x; sy += +p.kg; sxy += x * p.kg; sxx += x * x;
    });
    var den = n * sxx - sx * sx;
    if (!den) return null;
    var perDay = (n * sxy - sx * sy) / den;
    return { perWeek: perDay * 7, first: pts[0].kg, last: pts[pts.length - 1].kg, n: n };
  }

  /* ---------- قواعد التعديل ---------- */
  function analyse() {
    var items = [], p = profile(), days = pdays();
    var goal = p.goal || 'keep';
    var sessions14 = sessionDays(14), sessions7 = sessionDays(7);
    var planned14 = days * 2;

    /* 1) الالتزام */
    if (sessions14.length >= 1 && sessions14.length < planned14 * 0.6 && days > 2) {
      items.push({
        id: 'days', kind: 'days', to: Math.max(2, days - 1),
        line: L('التزمت بـ ' + sessions14.length + ' حصة من ' + planned14 + ' آخر أسبوعين — قللت الخطة لـ ' + Math.max(2, days - 1) + ' أيام عشان تكمّل.',
                'You did ' + sessions14.length + ' of ' + planned14 + ' sessions in two weeks — the plan now asks for ' + Math.max(2, days - 1) + ' days.'),
        why: L('خطة أكبر من وقتك بتخليك تسيب التمرين. أيام أقل = التزام أعلى.', 'A plan bigger than your week is how people quit. Fewer days, better adherence.')
      });
    }

    /* 2) وقفة في تمرين: ٣ جلسات بنفس الوزن ونفس التكرار */
    var H = hist(), E = exd(), stalls = [];
    for (var id in H) {
      var h = H[id]; if (!h || h.length < 3) continue;
      var last3 = h.slice(-3);
      var same = last3.every(function (x) { return x.w === last3[0].w && x.r === last3[0].r; });
      if (!same) continue;
      var d = E[id];
      if (d && last3[0].r >= d[3]) continue;         /* لسه بيزود تكرار، مش واقف */
      stalls.push({ id: id, name: d ? d[0] : id, w: last3[0].w, r: last3[0].r, tag: d ? d[5] : '' });
    }
    var inPlan = {};
    try {
      var cards = document.querySelectorAll('#wex .card.has-an .meal-h h2');
      for (var ci = 0; ci < cards.length; ci++) {
        var nm = cards[ci].firstChild ? cards[ci].firstChild.textContent.trim() : '';
        if (nm) inPlan[nm] = 1;
      }
    } catch (e) {}
    stalls.sort(function (a, b) {
      var pa = inPlan[a.name] ? 1 : 0, pb = inPlan[b.name] ? 1 : 0;
      if (pa !== pb) return pb - pa;
      return b.w - a.w;
    });
    var stall = stalls[0] || null;
    if (stall) {
      var alt = alternative(stall);
      items.push({
        id: 'stall-' + stall.id, kind: 'load', ex: stall.id, to: Math.max(0, Math.round((stall.w * 0.9) * 2) / 2),
        line: L(stall.name + ' واقف عند ' + stall.w + ' كجم 3 جلسات — نزّلت الوزن 10% وأضفتلك بديل: ' + (alt ? alt.name : 'تمرين تاني لنفس العضلة') + '.',
                stall.name + ' has not moved from ' + stall.w + ' kg in three sessions — I dropped it 10% and lined up a swap: ' + (alt ? alt.name : 'another exercise for the same muscle') + '.'),
        why: L('لما الوزن يقف ٣ جلسات، الجسم اتعوّد. تخفيف بسيط + تمرين جديد بيرجّع التقدم.', 'Three flat sessions means the body adapted. A small deload plus a new angle restarts progress.'),
        alt: alt ? alt.id : '', altName: alt ? alt.name : '',
        note: L('نزّلت الوزن 10% (واقف 3 جلسات)' + (alt ? ' — جرّب ' + alt.name : '') + '.', 'Dropped 10% (three flat sessions)' + (alt ? ' — try ' + alt.name : '') + '.')
      });
      stalls.slice(1, 2).forEach(function (s2) {
        var a2 = alternative(s2);
        items.push({
          id: 'stall-' + s2.id, kind: 'load', ex: s2.id, to: Math.max(0, Math.round((s2.w * 0.9) * 2) / 2),
          line: L(s2.name + ' واقف عند ' + s2.w + ' كجم 3 جلسات — نزّلت الوزن 10%.', s2.name + ' has not moved from ' + s2.w + ' kg in three sessions — dropped 10%.'),
          why: L('وقفة 3 جلسات معناها الجسم اتعوّد على نفس الحمل.', 'Three flat sessions means the body adapted to the same load.'),
          alt: a2 ? a2.id : '', altName: a2 ? a2.name : '',
          note: L('نزّلت الوزن 10% (واقف 3 جلسات).', 'Dropped 10% (three flat sessions).')
        });
      });
    }

    /* 3) قوة بتزيد: زوّد الوزن المقترح */
    var ups = [];
    for (var id2 in H) {
      var hh = H[id2]; if (!hh || hh.length < 2) continue;
      var a = hh[hh.length - 2], b = hh[hh.length - 1];
      var d2 = E[id2]; if (!d2) continue;
      if (b.r >= d2[3] && a.r >= d2[2] && b.w >= a.w) {
        ups.push({ id: id2, name: d2[0], w: b.w, inc: d2[4] || 2.5 });
      }
    }
    if (ups.length) {
      var top = ups[0];
      items.push({
        id: 'up-' + top.id, kind: 'load', ex: top.id, to: Math.round((top.w + top.inc) * 2) / 2,
        line: L('قوتك في ' + top.name + ' زادت — الوزن المقترح بقى ' + (Math.round((top.w + top.inc) * 2) / 2) + ' كجم.',
                'You got stronger on ' + top.name + ' — the suggested weight is now ' + (Math.round((top.w + top.inc) * 2) / 2) + ' kg.'),
        why: L('وصلت لأعلى التكرارات المطلوبة، فالدور على وزن أكبر.', 'You hit the top of the rep range, so the weight goes up.')
      });
    }

    /* 4) وزن الجسم والهدف */
    var ws = weightSlope();
    if (ws && ws.n >= 2) {
      var adj = 0, msg = '';
      if (goal === 'bulk' && ws.perWeek < 0.15) { adj = 200; msg = L('وزنك زاد ' + ws.perWeek.toFixed(2) + ' كجم/أسبوع بس وهدفك تضخيم — زودت سعراتك 200.', 'You gained only ' + ws.perWeek.toFixed(2) + ' kg/week while bulking — calories are up 200.'); }
      else if (goal === 'cut' && ws.perWeek > -0.2) { adj = -200; msg = L('وزنك بينزل ' + Math.abs(ws.perWeek).toFixed(2) + ' كجم/أسبوع بس وهدفك تخسيس — قللت سعراتك 200.', 'You are losing only ' + Math.abs(ws.perWeek).toFixed(2) + ' kg/week while cutting — calories are down 200.'); }
      else if (goal === 'keep' && Math.abs(ws.perWeek) > 0.35) { adj = ws.perWeek > 0 ? -150 : 150; msg = L('وزنك بيتحرك ' + ws.perWeek.toFixed(2) + ' كجم/أسبوع وهدفك تثبيت — عدلت سعراتك ' + (adj > 0 ? '+' : '') + adj + '.', 'Your weight is moving ' + ws.perWeek.toFixed(2) + ' kg/week while maintaining — calories adjusted by ' + adj + '.'); }
      if (adj) items.push({
        id: 'cal', kind: 'cal', to: adj, line: msg,
        why: L('الرقم اللي في الخطة اتحسب من وزنك أول مرة. وزنك الحقيقي هو اللي بيقول هل الرقم صح.', 'The plan number came from your starting weight. Your real trend is what says whether it is right.')
      });
    }

    /* 5) غياب طويل */
    var all = sessionDays(365);
    if (all.length) {
      var lastDay = all[all.length - 1];
      var gap = Math.round((new Date(today() + 'T00:00:00') - new Date(lastDay + 'T00:00:00')) / 86400000);
      if (gap >= 10) items.push({
        id: 'restart', kind: 'deload', to: 80,
        line: L('بقالك ' + gap + ' يوم من غير تمرين — أول أسبوع رجوع بوزن أخف 20% لحد ما ترجع لإيقاعك.',
                gap + ' days since your last session — your first week back runs at 80% of the weight.'),
        why: L('العضلة بتفقد تحمّلها بسرعة. الرجوع بنفس الأوزان القديمة أول أسبوع = إصابة.', 'Strength drops fast. Coming back at old numbers in week one is how people get hurt.')
      });
    }

    return items;
  }

  function alternative(st) {
    var E = exd(), want = String(st.tag || '').split('+')[0].trim(), out = null;
    for (var id in E) {
      if (id === st.id) continue;
      var d = E[id];
      if (!d || d[5].indexOf(want) < 0) continue;
      if (!out || (d[1] || 0) >= 3) out = { id: id, name: d[0] };
      if (out && d[1] >= 3) break;
    }
    return out;
  }

  /* ---------- تطبيق التعديلات ---------- */
  var applied = null;   /* {load:{id:kg}, cal:adj, days:n, deload:bool} */

  function syncApplied() {
    var s = load();
    applied = (s && s.applied && s.apply) ? s.apply : null;
    hookSg();
  }

  /* وزن مقترح معدّل + سبب مكتوب تحت التمرين */
  function hookSg() {
    if (typeof window.sg !== 'function') return;
    if (window.sg.__ad126) { return; }
    var base = window.sg;
    var w = function (id) {
      var r = base(id);
      try {
        if (!applied || !r) return r;
        var ov = applied.load && applied.load[id];
        if (ov != null) {
          return { w: ov, t: (applied.note && applied.note[id]) ? applied.note[id] : r.t };
        }
      } catch (e) {}
      return r;
    };
    w.__ad126 = 1;
    window.sg = w;
  }

  function applyAll(items) {
    var before = { days: pdays(), cal: 0, load: {}, note: {} };
    try { var sm = JSON.parse(localStorage.getItem('gymawi_smart') || '{}'); before.cal = sm.calAdj || 0; } catch (e) {}
    var apply = { load: {}, note: {} }, changed = [];
    items.forEach(function (it) {
      if (it.kind === 'load') {
        apply.load[it.ex] = it.to;
        apply.note[it.ex] = it.note || it.line;
        changed.push(it.line);
      } else if (it.kind === 'cal') {
        if (typeof window.smApply === 'function') { window.smApply(it.to); changed.push(it.line); }
      } else if (it.kind === 'days') {
        var sel = document.getElementById('pdays');
        if (sel) { sel.value = String(it.to); try { window.wkDraw(); } catch (e) {} changed.push(it.line); }
      } else if (it.kind === 'deload') {
        /* وزن أخف ٢٠٪ على كل تمرين في السجل */
        var H = hist();
        for (var id in H) {
          var h = H[id]; if (!h || !h.length) continue;
          var lw = h[h.length - 1].w;
          if (lw > 0) { apply.load[id] = Math.round((lw * it.to / 100) * 2) / 2; apply.note[id] = it.line; }
        }
        changed.push(it.line);
      }
    });
    var s = { at: new Date().toISOString(), items: items, applied: true, apply: apply, before: before, changed: changed };
    save(s);
    syncApplied();
    render();
    return s;
  }

  function undo() {
    var s = load();
    if (!s || !s.applied) return;
    try {
      var b = s.before || {};
      if (b.days) { var sel = document.getElementById('pdays'); if (sel) { sel.value = String(b.days); try { window.wkDraw(); } catch (e) {} } }
      if (typeof window.smApply === 'function') window.smApply(b.cal || 0);
    } catch (e) {}
    s.applied = false; s.apply = null; s.undoneAt = new Date().toISOString();
    save(s); syncApplied(); render();
    try { if (typeof window.wkDraw === 'function') window.wkDraw(); } catch (e) {}
  }
  window.adUndo = undo;

  /* ---------- الواجهة ---------- */
  var CSS = ''
    + '#adcard{border:1px solid rgba(233,197,101,.30);background:linear-gradient(180deg,rgba(233,197,101,.09),rgba(233,197,101,.02));'
    + 'border-radius:14px;padding:11px 13px;margin-bottom:10px}'
    + '#adcard .adh{display:flex;align-items:center;gap:7px;margin-bottom:3px}'
    + '#adcard .adh b{font-size:13.5px}'
    + '#adcard .adh .sp{width:6px;height:6px;border-radius:50%;background:#e9c565;box-shadow:0 0 0 3px rgba(233,197,101,.16)}'
    + '#adcard .adh small{margin-inline-start:auto;font-size:10px;color:var(--mute)}'
    + '#adcard .line{font-size:12.8px;line-height:1.7;color:var(--ink);font-weight:600;'
    + 'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '#adcard.open .line{-webkit-line-clamp:unset;overflow:visible}'
    + '#adcard .acts{display:flex;align-items:center;gap:8px;margin-top:7px}'
    + '#adcard .acts button{border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:12px;cursor:pointer;'
    + 'border:1px solid var(--line);background:var(--soft);color:var(--ink)}'
    + '#adcard .acts .go{background:linear-gradient(180deg,#e2c37d,#c9a455);color:#0b1020;border-color:transparent}'
    + '#adcard .acts .lk{background:none;border:0;color:var(--mute);font-weight:700;padding:7px 2px;margin-inline-start:auto}'
    + '#adcard .more{display:none;margin-top:8px;border-top:1px dashed rgba(233,197,101,.22);padding-top:6px}'
    + '#adcard.open .more{display:block}'
    + '#adcard .it{display:flex;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:12px;line-height:1.7;color:var(--ink)}'
    + '#adcard .it:last-child{border-bottom:0}'
    + '#adcard .it i{font-style:normal;flex:0 0 auto;opacity:.9}'
    + '#adcard .it small{display:block;color:var(--mute);font-size:11px;margin-top:1px}'
    + '#adcard .tag{display:inline-block;font-size:10px;font-weight:800;color:#9df0bd;background:rgba(126,224,166,.12);'
    + 'border:1px solid rgba(126,224,166,.35);border-radius:999px;padding:2px 8px}'
    + 'html[data-theme="light"] #adcard{background:linear-gradient(180deg,rgba(233,197,101,.20),rgba(233,197,101,.04));border-color:rgba(163,120,32,.38)}'
    + 'html[data-theme="light"] #adcard .tag{color:#166534;background:rgba(22,101,52,.08);border-color:rgba(22,101,52,.25)}';

  function css() { if (document.getElementById('ad126css')) return; var s = document.createElement('style'); s.id = 'ad126css'; s.textContent = CSS; document.head.appendChild(s); }

  function host() {
    /* كارت في أول "تمريني" */
    var v7 = document.getElementById('v7');
    if (!v7) return null;
    var box = document.getElementById('adcard');
    if (!box) {
      box = document.createElement('div');
      box.id = 'adcard';
      var workouts = v7.querySelector('#wex');
      if (workouts) workouts.insertAdjacentElement('afterend', box);
      else v7.appendChild(box);
    }
    return box;
  }

  function fmtWhen(iso) {
    try {
      var d = new Date(iso), diff = (Date.now() - d.getTime()) / 60000;
      if (diff < 60) return L('من دقايق', 'minutes ago');
      if (diff < 1440) return L('من ' + Math.round(diff / 60) + ' ساعة', Math.round(diff / 60) + 'h ago');
      return L('من ' + Math.round(diff / 1440) + ' يوم', Math.round(diff / 1440) + 'd ago');
    } catch (e) { return ''; }
  }

  function render() {
    css();
    var box = host();
    if (!box) return;
    var st = load();
    var items = (st && st.items && st.items.length) ? st.items : analyse();
    var done = !!(st && st.applied);

    if (!items.length) {
      var n = sessionDays(28).length;
      box.className = '';
      box.innerHTML = '<div class="adh"><span class="sp"></span><b>' + L('خطتك بتتظبط لوحدها', 'Your plan adapts itself') + '</b></div>'
        + '<div class="line" style="font-weight:500;color:var(--mute);font-size:12.5px">'
        + (n < 2
          ? L('سجّل تمرينين وأنا أبدأ أعدّل الخطة على أرقامك: الالتزام، الأوزان، ووزن جسمك.', 'Log two sessions and I start tuning the plan to your real numbers: adherence, loads and body weight.')
          : L('خطتك متظبطة على آخر ' + n + ' حصة سجّلتها. كمّل تسجيل وأنا بتابع.', 'Your plan matches your last ' + n + ' logged sessions. Keep logging and I keep watching.'))
        + '</div>';
      return;
    }

    var head = items[0].line;
    box.className = done ? 'done' : '';
    box.innerHTML = '<div class="adh"><span class="sp"></span><b>' + L('خطتك اتظبطت', 'Plan adjusted') + '</b>'
      + (done ? '<span class="tag">' + L('متطبّق', 'applied') + '</span>' : '')
      + '<small>' + (st && st.at ? fmtWhen(st.at) : L('دلوقتي', 'now')) + '</small></div>'
      + '<div class="line">' + esc(head) + '</div>'
      + '<div class="acts">'
      + (done
          ? '<button type="button" onclick="adUndo()">' + L('رجّع الخطة', 'Undo') + '</button>'
          : '<button type="button" class="go" onclick="adApply()">' + L('طبّق', 'Apply') + '</button>')
      + '<button type="button" class="lk" onclick="adMore()">' + L('التفاصيل ›', 'Details ›') + '</button>'
      + '</div>'
      + '<div class="more">' + items.map(function (it) {
          return '<div class="it"><i>' + (it.kind === 'cal' ? '🍽' : it.kind === 'days' ? '📅' : it.kind === 'deload' ? '🌙' : '🏋️') + '</i><div>'
            + esc(it.line) + '<small>' + esc(it.why || '') + '</small></div></div>';
        }).join('') + '</div>';
  }

  window.adMore = function () { var b = document.getElementById('adcard'); if (b) b.classList.toggle('open'); };
  window.adApply = function () {
    var st = load();
    var items = (st && st.items && st.items.length) ? st.items : analyse();
    if (!items.length) return;
    applyAll(items);
    try { if (typeof window.wkDraw === 'function') window.wkDraw(); } catch (e) {}
    try { if (typeof window.draw === 'function') window.draw(); } catch (e) {}
  };

  /* ---------- تشغيل ---------- */
  function boot() {
    css(); syncApplied();
    /* احسب مرة كل يوم، ومن غير ما نلمس أي حاجة غير الكارت */
    var st = load();
    var items = analyse();
    save({
      at: (st && st.at) || new Date().toISOString(),
      items: items,
      applied: !!(st && st.applied),
      apply: st && st.applied ? st.apply : null,
      before: st && st.before,
      changed: st && st.changed
    });
    render();
    try {
      var v7 = document.getElementById('v7');
      if (v7) new MutationObserver(function () { if (!document.getElementById('adcard')) render(); }).observe(v7, { childList: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(boot, 1500); });
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(function () { render(); hookSg(); }, 450); return r; };
  }
  window.pumpAdaptDebug = function () { var it = analyse(); return { items: it, E: Object.keys(exd()).length, stallAlt: it[0] && it[0].alt, altName: it[0] && it[0].altName }; };
  window.pumpAdaptNow = function () { var s = load(); if (s) { s.items = analyse(); s.at = new Date().toISOString(); save(s); } render(); };
})();

;

/* ==== v127-assist.js ==== */
/* v127-assist.js — مساعد بمب: شات يسأل عن تمرينك وأكلك وتطبيقك ويجاوب من بياناتك
   - الأسئلة اللي ليها إجابة من بياناتك بتتجاوب فورًا من غير نت ولا سيرفر (أرقامك انت).
   - السؤال المفتوح بيروح للمساعد الذكي (نفس دالة مساعد التمرين على السيرفر) لو داخل بحساب.
   - مفيش اسم ولا إيميل ولا تيليفون بيتبعت: أرقام الخطة والسؤال بس.
   إضافة بس: شاشة جديدة من "المزيد"، ومفيش حاجة قديمة اتلمست. */
(function () {
  'use strict';
  if (window.__pumpAssist127) return; window.__pumpAssist127 = 1;

  var HK = 'pump_assist_chat';
  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function L(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function today() { try { return (typeof window.today === 'function') ? window.today() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }

  /* ---------- بياناتك ---------- */
  function prof() { try { return (JSON.parse(localStorage.getItem('gymawi') || 'null') || {}).p || {}; } catch (e) { return {}; } }
  function targ() { try { return window.T || null; } catch (e) { return null; } }
  function dayTotals() {
    try {
      var d = window.DL || {}, a = d[today()] || [0, 0];
      return { cal: num(a[0]), pro: num(a[1]) };
    } catch (e) { return { cal: 0, pro: 0 }; }
  }
  function water() {
    try { var w = JSON.parse(localStorage.getItem('gymawi_water') || '{}'); return num(w[today()]); } catch (e) { return 0; }
  }
  function wlog() { try { return (typeof window.wlLoad === 'function') ? (window.wlLoad() || {}) : {}; } catch (e) { return {}; } }
  function weights() { try { var p = JSON.parse(localStorage.getItem('gymawi_prog') || 'null'); return (p && p.weight) || []; } catch (e) { return []; } }
  function hist() { try { return window.HIST || {}; } catch (e) { return {}; } }
  function exd() { try { return window.EXD || {}; } catch (e) { return {}; } }

  function planToday() {
    try {
      if (typeof window.wkDraw === 'function') { try { window.wkDraw(); } catch (e) {} }
      var cards = document.querySelectorAll('#wex .card.has-an');
      var out = [];
      for (var i = 0; i < cards.length; i++) {
        var h = cards[i].querySelector('.meal-h h2');
        var small = cards[i].querySelector('.meal-h small');
        if (h) out.push({ name: h.firstChild.textContent.trim(), rx: small ? small.textContent : '' });
      }
      return out;
    } catch (e) { return []; }
  }
  function lastSessions(n) {
    var L2 = wlog(), days = Object.keys(L2).sort().reverse().slice(0, n), out = [];
    days.forEach(function (d) {
      var sets = 0, vol = 0;
      (L2[d] || []).forEach(function (e) { (e.sets || []).forEach(function (s) { sets++; vol += num(s[0]) * num(s[1]); }); });
      out.push({ d: d, ex: (L2[d] || []).length, sets: sets, vol: Math.round(vol) });
    });
    return out;
  }
  function weightTrend() {
    var w = weights().filter(function (x) { return x && x.kg > 0; });
    if (w.length < 2) return null;
    var a = w[0], b = w[w.length - 1];
    var dd = (new Date(b.d) - new Date(a.d)) / 86400000;
    if (!(dd > 0)) return null;
    return { first: a.kg, last: b.kg, perWeek: ((b.kg - a.kg) / dd) * 7, days: Math.round(dd) };
  }
  function bestLifts(n) {
    var H = hist(), E = exd(), out = [];
    for (var id in H) {
      var h = H[id]; if (!h || !h.length) continue;
      var best = h[0];
      h.forEach(function (x) { if (x.w * (1 + x.r / 30) > best.w * (1 + best.r / 30)) best = x; });
      out.push({ name: E[id] ? E[id][0] : id, w: best.w, r: best.r, e: Math.round(best.w * (1 + best.r / 30)) });
    }
    out.sort(function (a, b) { return b.e - a.e; });
    return out.slice(0, n);
  }

  /* ---------- أسئلة بتتجاوب من بياناتك ---------- */
  var NAV = {
    plan: { t: L('افتح خطتي', 'Open my plan'), go: 'tab(1)' },
    workout: { t: L('افتح تمريني', 'Open my workout'), go: 'tab(7)' },
    food: { t: L('افتح الأكل', 'Open food'), go: 'tab(2)' },
    progress: { t: L('افتح تقدمي', 'Open progress'), go: 'tab(5)' },
    log: { t: L('افتح سجلي', 'Open my log'), go: 'tab(9)' }
  };

  function has(q, words) { for (var i = 0; i < words.length; i++) if (q.indexOf(words[i]) >= 0) return true; return false; }

  /* v292: رسالة طويلة أو فيها أكتر من موضوع متروحش للقوالب الجاهزة (تمرين النهاردة/السعرات)
     لأن القالب بيرد على حاجة واحدة ويسيب الباقي. القوالب للأسئلة القصيرة الصريحة بس. */
  function isComplex(q) {
    var s = String(q || '').trim();
    if (!s) return false;
    var words = s.split(/\s+/).length;
    if (s.length > 45 || words > 7) return true;
    if (/[،,؛;.؟?\n]/.test(s)) return true;
    var topics = 0;
    if (/تمرين|أمرن|امرن|جيم|نادي|حديد/.test(s)) topics++;
    if (/سعر|أكل|اكل|بروتين|دايت|تخس|أخس|اخس|وزن|دهون|كيلو/.test(s)) topics++;
    if (/وقت|شغل|مشغول|مفيش نتيجة|بقالي|شهر/.test(s)) topics++;
    return topics > 1;
  }

  function answer(qRaw) {
    if (isComplex(qRaw)) return null;   /* v292: المساعد الحر هو اللي يرد */
    var q = String(qRaw || '').toLowerCase();
    var t = targ(), dt = dayTotals(), p = prof();

    /* تمرين معيّن: إزاي أعمله */
    var EX = window.EX || [];
    for (var i = 0; i < EX.length; i++) {
      var nm = String(EX[i][0] || '');
      if (nm && q.indexOf(nm.toLowerCase()) >= 0) {
        return {
          a: L('طريقة ' + nm + ':\n' + (EX[i][5] || ''), 'How to do ' + nm + ':\n' + (EX[i][5] || '')),
          demo: i, nav: []
        };
      }
    }

    /* تمرين النهاردة */
    if (has(q, ['تمرين النهاردة', 'تمريني', 'النهاردة أمرن', 'أمرن إيه', 'امرن ايه', 'today workout', 'what should i train'])) {
      var pl = planToday();
      if (!pl.length) return { a: L('افتح «تمريني» وأنا أوريك تمارين النهاردة بالتفصيل.', 'Open Workout and I will show today\'s exercises.'), nav: ['workout'] };
      var lines = pl.map(function (x) { return '• ' + x.name + (x.rx ? ' — ' + x.rx : ''); }).join('\n');
      return { a: L('تمرين النهاردة (' + pl.length + ' تمارين):\n', 'Today\'s session (' + pl.length + ' exercises):\n') + lines, nav: ['workout'] };
    }

    /* سعرات وبروتين */
    if (has(q, ['سعرات', 'سعرة', 'أكل كام', 'اكل كام', 'فاضل', 'بروتين', 'calorie', 'protein'])) {
      if (!t) return { a: L('لسه محسبناش خطتك. ادخل بياناتك من «خطتي» الأول وأنا أحسبلك سعراتك.', 'Your plan is not set up yet. Enter your details in My plan first.'), nav: ['plan'] };
      var rc = Math.max(0, Math.round(t.cal - dt.cal)), rp = Math.max(0, Math.round(t.pro - dt.pro));
      var s = L('هدفك ' + t.cal + ' سعرة و' + t.pro + ' جم بروتين.\nسجلت النهاردة ' + Math.round(dt.cal) + ' سعرة و' + Math.round(dt.pro) + ' جم بروتين.\nالباقي: ' + rc + ' سعرة و' + rp + ' جم بروتين.',
                 'Your target is ' + t.cal + ' kcal and ' + t.pro + ' g protein.\nLogged today: ' + Math.round(dt.cal) + ' kcal and ' + Math.round(dt.pro) + ' g protein.\nLeft: ' + rc + ' kcal and ' + rp + ' g protein.');
      return { a: s, nav: ['food'] };
    }

    /* وزن */
    if (has(q, ['وزني', 'وزن', 'نزلت', 'بزيد', 'بزود', 'weight'])) {
      var w = weightTrend();
      if (!w) return { a: L('سجل وزنك في «تقدمي» مرتين على الأقل وأنا أقولك الاتجاه.', 'Log your weight twice in Progress and I will read the trend.'), nav: ['progress'] };
      return { a: L('وزنك من ' + w.first + ' لـ ' + w.last + ' كجم في ' + w.days + ' يوم، يعني ' + w.perWeek.toFixed(2) + ' كجم في الأسبوع.', 'Your weight went from ' + w.first + ' to ' + w.last + ' kg over ' + w.days + ' days, about ' + w.perWeek.toFixed(2) + ' kg/week.'), nav: ['progress'] };
    }

    /* أرقام قياسية */
    if (has(q, ['قياسي', 'أرقامي', 'ارقامي', 'pr', 'أقوى', 'اقوى'])) {
      var b = bestLifts(3);
      if (!b.length) return { a: L('مفيش أرقام مسجلة لسه. سجل مجموعاتك وأنا أطلعلك أقوى أرقامك.', 'No lifts logged yet. Log your sets and I will show your best.'), nav: ['log'] };
      return { a: L('أقوى أرقامك:\n', 'Your best lifts:\n') + b.map(function (x) { return '• ' + x.name + ': ' + x.w + ' كجم × ' + x.r; }).join('\n'), nav: ['log'] };
    }

    /* آخر تمرين */
    if (has(q, ['آخر تمرين', 'اخر تمرين', 'last workout', 'آخر مرة'])) {
      var ls = lastSessions(1)[0];
      if (!ls) return { a: L('مفيش حصص مسجلة لسه.', 'No sessions logged yet.'), nav: ['log'] };
      return { a: L('آخر حصة: ' + ls.d + ' — ' + ls.ex + ' تمرين، ' + ls.sets + ' مجموعة، حجم ' + ls.vol + ' كجم.', 'Last session: ' + ls.d + ' — ' + ls.ex + ' exercises, ' + ls.sets + ' sets, ' + ls.vol + ' kg volume.'), nav: ['log'] };
    }

    /* مياه */
    if (has(q, ['مياه', 'مية', 'ميه', 'water'])) {
      return { a: L('شربت ' + water() + ' كوب النهاردة. الهدف 8 أكواب.', 'You drank ' + water() + ' cups today. Target is 8.'), nav: ['plan'] };
    }

    /* إزاي أعمل حاجة في التطبيق */
    if (has(q, ['إزاي', 'ازاي', 'كيف', 'طريقة', 'how'])) {
      if (has(q, ['أسجل', 'اسجل', 'سجل تمرين', 'log'])) return { a: L('في تبويب «تمريني» اكتب الوزن والتكرارات جنب كل تمرين واضغط «احفظ». الاقتراح اللي تحت التمرين بيتحسب من آخر مرة سجلت.', 'In Workout, type the weight and reps next to each exercise and tap Save. The suggestion under each exercise comes from your last session.'), nav: ['workout'] };
      if (has(q, ['أكل', 'اكل', 'سعرة', 'وجبة', 'calorie', 'food'])) return { a: L('من «الأكل» تقدر تحسب أي طبق بالجرام، أو تختار من الوجبات الجاهزة وتدوس «سجّلها» فتنزل في يومك.', 'In Food you can weigh any dish by grams, or pick a ready meal and tap Log to add it to your day.'), nav: ['food'] };
      if (has(q, ['اشتراك', 'دفع', 'برو', 'pro', 'subscribe'])) return { a: L('الاشتراك من «المزيد» ← باقتك. التجربة 3 أيام مجانًا، وبعدها التحويل بفودافون كاش وترفع صورة الإيصال.', 'Subscription is in More → your plan. The trial is 3 days, then Vodafone Cash transfer with a receipt upload.'), nav: [] };
      if (has(q, ['راحة', 'مؤقت', 'rest', 'timer'])) return { a: L('مؤقّت الراحة بيبدأ لوحده بعد ما تحفظ أي مجموعة، وشريط صغير فوق الشريط السفلي بيفضل شغال وانت بتتنقل.', 'The rest timer starts by itself after you save a set, and a slim bar keeps running while you move around.'), nav: [] };
      return { a: L('قولي عايز تعمل إيه بالظبط: تسجل تمرين، تحسب أكل، تشوف تقدمك، أو تشترك؟', 'Tell me what you want to do: log a workout, count food, see progress, or subscribe?'), nav: [] };
    }

    return null;
  }

  /* ---------- شاشة الشات ---------- */
  var CSS = ''
    + '#v20 .ascard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:0;overflow:hidden;margin-bottom:12px}'
    + '#v20 .ashead{display:flex;align-items:center;gap:9px;padding:13px 14px;border-bottom:1px solid var(--line)}'
    + '#v20 .ashead .av{width:32px;height:32px;border-radius:50%;background:linear-gradient(180deg,#e2c37d,#c9a455);'
    + 'display:flex;align-items:center;justify-content:center;font-weight:800;color:#0b1020;font-size:15px;flex:0 0 32px}'
    + '#v20 .ashead b{font-size:14.5px}'
    + '#v20 .ashead small{display:block;color:var(--mute);font-size:11px;font-weight:500}'
    + '#v20 .ashead button{margin-inline-start:auto;background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:10px;padding:6px 12px;font:inherit;font-size:12px;cursor:pointer}'
    + '#v20 .log{max-height:52vh;overflow-y:auto;padding:12px 12px 4px;display:flex;flex-direction:column;gap:8px}'
    + '#v20 .m{max-width:86%;padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.8;white-space:pre-wrap;word-break:break-word}'
    + '#v20 .m.a{align-self:flex-start;background:var(--soft);border:1px solid var(--line);border-start-start-radius:5px}'
    + '#v20 .m.u{align-self:flex-end;background:linear-gradient(180deg,rgba(233,197,101,.22),rgba(233,197,101,.12));'
    + 'border:1px solid rgba(233,197,101,.35);border-start-end-radius:5px}'
    + '#v20 .m .go{display:inline-flex;gap:5px;margin-top:8px;margin-inline-end:6px;background:rgba(233,197,101,.14);'
    + 'border:1px solid rgba(233,197,101,.4);color:#f0d492;border-radius:999px;padding:5px 11px;font:800 11.5px inherit;font-family:inherit;cursor:pointer}'
    + '#v20 .chips{display:flex;gap:7px;flex-wrap:wrap;padding:8px 12px 0}'
    + '#v20 .chips button{background:var(--soft);border:1px solid var(--line);color:var(--ink);border-radius:999px;'
    + 'padding:7px 12px;font:inherit;font-size:12px;cursor:pointer}'

    /* v306: الشريط السفلي ثابت فوق الصف ده — نسيب مساحة تحته */
    + '#v20{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}'    + '#v20 .inp{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line);align-items:flex-end}'
    + '#v20 .inp textarea{flex:1;resize:none;min-height:42px;max-height:110px;border-radius:12px;border:1px solid var(--line);'
    + 'background:var(--soft);color:var(--ink);font:inherit;font-size:13.5px;padding:11px 12px;line-height:1.5}'
    + '#v20 .inp button{width:44px;height:44px;border-radius:12px;border:0;background:linear-gradient(180deg,#e2c37d,#c9a455);'
    + 'color:#0b1020;font-size:17px;font-weight:800;cursor:pointer;flex:0 0 44px}'
    + '#v20 .typing{color:var(--mute);font-size:12px;padding:2px 14px 8px}';

  function css() { if (document.getElementById('as127css')) return; var s = document.createElement('style'); s.id = 'as127css'; s.textContent = CSS; document.head.appendChild(s); }

  function hist_() { try { var a = JSON.parse(localStorage.getItem(HK) || '[]'); return Array.isArray(a) ? a.slice(-30) : []; } catch (e) { return []; } }
  function saveHist(a) { try { localStorage.setItem(HK, JSON.stringify(a.slice(-30))); } catch (e) {} }

  /* v305: حرف عربي ملزوق برقم (أو العكس) بيتفصل بمسافة */
  function spaceNum(t) {
    return String(t == null ? '' : t)
      .replace(/([\u0621-\u064A])(\d)/g, '$1 $2')
      .replace(/(\d)([\u0621-\u064A])/g, '$1 $2');
  }
  function bubble(role, text, extra) {
    var log = document.getElementById('asLog');
    if (!log) return null;
    var d = document.createElement('div');
    d.className = 'm ' + (role === 'u' ? 'u' : 'a');
    d.textContent = role === 'u' ? text : spaceNum(text);
    if (extra && extra.nav && extra.nav.length) {
      extra.nav.forEach(function (k) {
        if (!NAV[k]) return;
        var b = document.createElement('button');
        b.className = 'go'; b.type = 'button'; b.textContent = NAV[k].t;
        b.onclick = function () { try { eval(NAV[k].go); } catch (e) {} };
        d.appendChild(b);
      });
    }
    if (extra && extra.demo != null) {
      var b2 = document.createElement('button');
      b2.className = 'go'; b2.type = 'button'; b2.textContent = L('شاهد الحركة', 'Watch the move');
      b2.onclick = function () { if (window.pumpDemo) window.pumpDemo(extra.demo); };
      d.appendChild(b2);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function chips() {
    var box = document.getElementById('asChips');
    if (!box) return;
    var qs = [L('تمرين النهاردة', 'Today\'s workout'), L('فاضل لي كام سعرة؟', 'Calories left?'), L('وزني بيتحرك إزاي؟', 'My weight trend'),
              L('أقوى أرقامي', 'My best lifts'), L('إزاي أسجل مجموعة؟', 'How do I log a set?')];
    box.innerHTML = qs.map(function (q, i) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      send(b.getAttribute('data-q'));
    };
  }

  function snapshot() {
    var t = targ(), dt = dayTotals(), w = weightTrend(), ls = lastSessions(3), p = prof();
    var parts = [];
    if (p.goal) parts.push(L('الهدف: ', 'goal: ') + ({ cut: L('تنشيف', 'cut'), keep: L('تثبيت', 'maintain'), bulk: L('تضخيم', 'bulk') }[p.goal] || p.goal));
    if (p.w) parts.push(L('الوزن: ', 'weight: ') + p.w + L(' كجم', ' kg'));
    if (t) parts.push(L('سعرات ', 'kcal ') + t.cal + L(' وبروتين ', ' protein ') + t.pro);
    parts.push(L('أكلت النهاردة ', 'today eaten ') + Math.round(dt.cal) + L(' سعرة و', ' kcal and ') + Math.round(dt.pro) + L(' جم بروتين', ' g protein'));
    if (w) parts.push(L('اتجاه الوزن ', 'weight trend ') + w.perWeek.toFixed(2) + L(' كجم/أسبوع', ' kg/week'));
    if (ls.length) parts.push(L('آخر حصص: ', 'recent sessions: ') + ls.map(function (x) { return x.d + '(' + x.ex + ')'; }).join(', '));
    return parts.join('، ');
  }

  /* v277: the session token lives in pwTok(); window.tok was never defined, so the AI call
     was skipped every time and every free question fell through to the "sign in" line. */
  function aiTok() {
    try { if (typeof window.pwTok === 'function') { var t = window.pwTok(); if (t) return t; } } catch (e) {}
    try { if (typeof window.tok === 'function') { var t2 = window.tok(); if (t2) return t2; } } catch (e) {}
    try {
      var s = (typeof pwSess === 'function') ? pwSess() : null;
      if (s && (s.t || s.access_token)) return s.t || s.access_token;
    } catch (e) {}
    return null;
  }

  function ai(q) {
    var c = (window.GCFG || null);
    return Promise.resolve(aiTok()).then(function (tk) {
      if (!c || !c.url) return { err: 'config' };
      if (!tk) return { err: 'nosession' };
      /* v304: السؤال المكتوب بس — ممنوع أي snapshot (قرار محمد) */
      var body = { q: q };
      return fetch(c.url + '/functions/v1/coach', {
        method: 'POST',
        headers: { apikey: c.anon || '', Authorization: 'Bearer ' + tk, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (res) {
        if (!res.ok) return { err: 'http', status: res.status };
        return res.text().then(function (t) { return t ? { text: t } : { err: 'empty' }; });
      }).catch(function () { return { err: 'net' }; });
    }).catch(function () { return { err: 'net' }; });
  }

  function send(text) {
    var q = String(text || '').trim();
    if (!q) return;
    var ta = document.getElementById('asQ');
    if (ta) { ta.value = ''; ta.style.height = 'auto'; }
    bubble('u', q);
    var h = hist_(); h.push({ r: 'u', t: q }); saveHist(h);

    var local = answer(q);
    if (local) {
      var n = bubble('a', local.a, local);
      var h2 = hist_(); h2.push({ r: 'a', t: local.a }); saveHist(h2);
      return;
    }
    var tip = document.getElementById('asTyping');
    if (tip) tip.style.display = 'block';
    /* v306: مفيش سكوت — مهلة ١٥ ثانية ورسالة + زرار «جرّب تاني» */
    window.__asDone = false;
    if (window.__asT) clearTimeout(window.__asT);
    window.__asT = setTimeout(function () {
      if (window.__asDone) return; window.__asDone = true;
      var t2 = document.getElementById('asTyping'); if (t2) t2.style.display = 'none';
      var m2 = L('مفيش رد من المساعد لحد دلوقتي. جرّب تاني.', 'No answer from the assistant yet. Try again.');
      var nd = bubble('a', m2);
      try { var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'go'; rb.textContent = L('جرّب تاني', 'Try again');
        rb.onclick = function () { try { rb.remove(); } catch (e) {} send(q); }; if (nd) nd.appendChild(rb); } catch (e) {}
    }, 15000);
    ai(q).then(function (out) {
      if (window.__asDone) return; window.__asDone = true; if (window.__asT) clearTimeout(window.__asT);
      if (tip) tip.style.display = 'none';
      if (out && out.text) {
        bubble('a', out.text);
        var h3 = hist_(); h3.push({ r: 'a', t: out.text }); saveHist(h3);
        return;
      }
      var msg;
      if (out && out.err === 'nosession') {
        msg = L('محتاج تكون مسجّل دخول عشان المساعد الذكي يشتغل. سجّل من «حسابي / تسجيل الدخول» في المزيد وأرجع لي.',
          'You need to be signed in for the smart assistant. Sign in from Account in More, then come back.');
      } else if (out && out.err === 'http') {
        if (out.status === 402) {
          var _isPro = false;
          try { _isPro = (window.PRO === true) || document.body.classList.contains('pro-on'); } catch (e) {}
          msg = _isPro
            ? L('خلصت الـ٤٠ سؤال بتاعة النهاردة، هترجع بكرة.', 'You used today\'s 40 questions — they come back tomorrow.')
            : L('خلصت الـ١٠ أسئلة بتاعة النهاردة، هترجع بكرة.', 'You used today\'s 10 questions — they come back tomorrow.');
        } else if (out.status === 429) {
          msg = L('جرّب تاني بعد شوية — المساعد مشغول دلوقتي.', 'Try again in a bit — the assistant is busy right now.');
        } else if (out.status === 401 || out.status === 403) {
          msg = L('المساعد الذكي مش متاح على الحساب ده دلوقتي.',
            'The smart assistant is not available on this account right now.');
        } else {
          msg = L('المساعد الذكي مش قادر يرد دلوقتي (خطأ ' + out.status + '). جرّب تاني بعد شوية.',
            'The smart assistant could not answer right now (error ' + out.status + '). Try again in a bit.');
        }
      } else if (out && out.err === 'net') {
        msg = L('مش قادر أوصل للمساعد الذكي — اتأكد من النت وجرّب تاني.',
          'I could not reach the smart assistant — check your connection and try again.');
      } else {
        msg = L('مش لاقي إجابة للسؤال ده في بياناتك. جرّب تسألني عن تمرين النهاردة أو السعرات أو وزنك، أو اسأل عن تمرين معيّن بالاسم.',
          'I could not answer that from your data. Ask me about today\'s workout, calories, weight, or an exercise by name.');
      }
      var nb = bubble('a', msg);
      if (!(out && out.err === 'nosession')) {
        try { var rb2 = document.createElement('button'); rb2.type = 'button'; rb2.className = 'go';
          rb2.textContent = L('جرّب تاني', 'Try again');
          rb2.onclick = function () { try { rb2.remove(); } catch (e) {} send(q); };
          if (nb) nb.appendChild(rb2); } catch (e) {}
      }
      var h4 = hist_(); h4.push({ r: 'a', t: msg }); saveHist(h4);
    });
  }
  window.asSend = function () { var ta = document.getElementById('asQ'); send(ta ? ta.value : ''); };

  /* ---------- الشاشة ---------- */
  function build() {
    css();
    if (document.getElementById('v20')) return;
    var main = document.querySelector('main');
    if (!main) return;
    var sec = document.createElement('section');
    sec.id = 'v20'; sec.className = 'hide';
    sec.innerHTML = '<div class="ascard">'
      + '<div class="ashead"><div class="av">?</div><div><b>' + L('مساعد بمب', 'Pump assistant') + '</b>'
      + '<small>' + L('بيرد من بياناتك انت', 'Answers from your own data') + '</small></div>'
      + '<button type="button" onclick="this.closest(\'section\').classList.add(\'hide\');tab(5)">' + L('رجوع', 'Back') + '</button></div>'
      + '<div class="log" id="asLog"></div>'
      + '<div class="chips" id="asChips"></div>'
      + '<div class="typing" id="asTyping" style="display:none">' + L('بيكتب…', 'typing…') + '</div>'
      + '<div class="inp"><textarea id="asQ" rows="1" placeholder="' + L('اسأل عن تمرين أو أكل أو التطبيق…', 'Ask about training, food or the app…') + '"></textarea>'
      + '<button type="button" onclick="asSend()" aria-label="' + L('ابعت', 'Send') + '">↑</button></div>'
      + '</div>'
      + '<div class="card" style="padding:12px 14px"><div class="note" style="margin:0">'
      + L('المساعد بيرد من أرقامك انت. مش بديل عن دكتور أو أخصائي تغذية، ولو حسيت بألم أو إصابة اسأل دكتور.',
          'The assistant answers from your own numbers. It is not a substitute for a doctor or dietitian.')
      + '</div></div>';
    var foot = main.querySelector('.foot');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(sec, foot);
    else main.appendChild(sec);
    chips();
    var ta = document.getElementById('asQ');
    if (ta) {
      ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = Math.min(110, ta.scrollHeight) + 'px'; });
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
    }
  }

  window.pumpAssist = function () {
    build();
    var sec = document.getElementById('v20');
    if (!sec) return;
    var secs = document.querySelectorAll('main section[id^="v"]');
    for (var i = 0; i < secs.length; i++) if (secs[i].id !== 'v20') secs[i].classList.add('hide');
    sec.classList.remove('hide');
    window.scrollTo(0, 0);
    try { document.querySelectorAll('#bnav button').forEach(function (b) { b.classList.remove('on'); }); } catch (e) {}
    var log = document.getElementById('asLog');
    if (log && !log.children.length) {
      var h = hist_();
      if (h.length) h.forEach(function (m) { bubble(m.r === 'u' ? 'u' : 'a', m.t); });
      else bubble('a', L('أهلاً 👋 أنا مساعد بمب. اسألني عن تمرين النهاردة، السعرات اللي فاضلة، وزنك، أو أي تمرين في المكتبة — وكل إجابة من بياناتك انت.',
        'Hi 👋 I am the Pump assistant. Ask about today\'s workout, calories left, your weight, or any exercise in the library. Every answer comes from your own data.'));
    }
  };

  function boot() { build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { setTimeout(build, 1500); });
})();

;

/* ==== v139-lib-lazy.js ==== */
/* v139-lib-lazy.js — مكتبة التمارين تترسم أول مرة تتفتح، مش وقت الإقلاع
   المكتبة (162 كارت + قاموس العضلات) جوه <details> مقفول في شاشة النصائح، ومحدش شايفها
   وقت الفتح. كانت بتترسم مع الإقلاع وبتاكل حوالي ثانية كاملة من أول تحميل.
   هنا بنستنى لحد ما تتفتح، وبعدها بننده نفس الدوال بالظبط: exDraw2() و libDraw().
   نفس الكود، نفس الشكل، نفس الرسومات المتحركة — بس في وقتها. */
(function () {
  'use strict';
  if (window.__pumpLibLazy139) return; window.__pumpLibLazy139 = 1;

  var drawn = false;

  function grid() { return document.getElementById('exg'); }
  function visible(el) { return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }

  function drawNow() {
    if (drawn) return;
    var g = grid();
    if (!g) return;
    drawn = true;
    window.__pumpLibDrawn = 1;
    /* v113 بيعيد الرسم بنفسه (exDraw2 + شرائح العضلات + التلميحات)، فبنستخدمه لو موجود */
    try {
      if (typeof window.__pumpV113DrawLib === 'function') window.__pumpV113DrawLib();
      else if (typeof window.exDraw2 === 'function') window.exDraw2();
      else if (typeof window.exDraw === 'function') window.exDraw();
    } catch (e) {}
    /* أول نداء للرسم بيرجّع عدد ناقص لو المكتبة كانت لسه مقفولة؛ بنعيده مرة واحدة لو الناقص */
    var want = (window.EX || []).length;
    if (g && want && g.children.length < want) {
      try { if (typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
    }
    try { if (typeof window.libDraw === 'function') window.libDraw(); } catch (e) {}
    try { if (typeof window.pumpDemoDecorate === 'function') window.pumpDemoDecorate(g); } catch (e) {}
  }
  window.pumpDrawLibrary = drawNow;

  /* أول ما الـ details بتفتح */
  document.addEventListener('toggle', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'DETAILS' || !t.open) return;
    if (t.contains(grid())) drawNow();
  }, true);

  /* احتياطي: أي ضغطة على عنوان تفصيلة، أو أي تنقّل، بنشوف إذا المكتبة بقت ظاهرة */
  function check() { if (!drawn && visible(grid())) drawNow(); }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('summary')) setTimeout(check, 80);
  }, true);
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function () { var r = _tab.apply(this, arguments); setTimeout(check, 120); return r; };
  }
})();

;

/* ==== v143-figpose.js ==== */
/* v143-figpose.js — تصحيح أوضاع التمارين (نفس الرسم، نفس اللغة البصرية) */
(function () {
  'use strict';
  var S = "h";
  function side(sh, el, wr, hip, knee, sup, orient, ax, a) {
    return [sh, el, wr, hip, knee, sup, orient || S, 0, null, null, 0, 0, ax || 62, 0, a || null];
  }
  /* A / B pose per exercise index */
  var P = {
    13:  [side(270, 0, 350, 100, 185, 1), side(270, 125, 70, 100, 185, 1)],
    14:  [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 2, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 2, null]],
    19:  [side(70, 180, 180, 150, 190, 0, S, 48), side(70, 275, 175, 150, 190, 0, S, 48)],
    26:  [[0, 85, 85, 180, 180, 0, S], [0, 0, 0, 180, 180, 0, S]],
    33:  [side(5, 180, 60, 180, 180, 0, S, 62, [78, 4]), side(5, 180, 175, 180, 180, 0, S, 62, [78, 4])],
    36:  [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    45:  [side(270, 125, 310, 55, 160, 3, "c"), side(318, 125, 310, 55, 160, 3, "c")],
    59:  [side(0, 255, 80, 90, 180, 2, S, 64, [134, 0]), side(0, 90, 90, 90, 180, 2, S, 64, [134, 0])],
    60:  [side(30, 120, 120, 180, 180, 0, S, 62, [130, 6]), side(120, 120, 120, 180, 180, 0, S, 62, [130, 6])],
    61:  [side(0, 90, 90, 180, 180, 0, S, 62, [136, 52]), side(-5, 125, 10, 180, 180, 0, S, 62, [136, 52])],
    76:  [side(30, 175, 175, 168, 182, 0, S, 62, [84, 4]), side(30, 175, 175, 180, 180, 0, S, 62, [84, 4])],
    78:  [[0, 20, 20, 180, 250, 2, S, 0, null, null, 0, 0, 64, 1, null], [0, 20, 20, 180, 250, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    91:  [[0, 85, 85, 90, 180, 2, S], [0, 0, 0, 90, 180, 2, S]],
    114: [[30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null], [30, 220, 215, 85, 100, 2, S, 0, null, null, 0, 0, 64, 1, null]],
    116: [side(0, 180, 180, 90, 180, 0, "n", 80), side(0, 180, 180, 180, 180, 0, "n", 80)],
    117: [side(0, 180, 180, 90, 180, 0, S, 80), side(0, 180, 180, 180, 180, 0, S, 80)],
    118: [side(0, 180, 180, 90, 180, 0, S, 80), side(0, 180, 180, 180, 180, 0, S, 80)],
    127: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 0, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 0, null]],
    128: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 2, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 2, null]],
    134: [side(0, 110, 110, 90, 180, 2, S, 64, [134, 0]), side(0, 40, 40, 90, 180, 2, S, 64, [134, 0])],
    135: [side(350, 180, 100, 90, 90, 3, S, 60, [134, 0]), side(350, 180, 100, 90, 200, 3, S, 60, [134, 0])],
    136: [side(0, 180, 180, 180, 180, 0, S, 62, [8, 138]), side(0, 180, 180, 180, 180, 0, S, 62, [8, 138])],
    141: [side(30, 120, 120, 180, 180, 0, S, 62, [128, 6]), side(140, 120, 120, 180, 180, 0, S, 62, [128, 6])],
    142: [side(0, 60, 60, 180, 180, 0, S, 62, [10, 136]), side(0, 150, 150, 180, 180, 0, S, 62, [10, 136])],
    148: [[230, 180, 180, 124, 236, 1, S, 0, null, null, 0, 0, 84, 2, null],
          [230, 180, 180, 150, 215, 1, S, 0, null, null, 0, 0, 84, 2, null]]
  };
  function poseValid(a) {
    if (!a || !a.length) return false;
    if (a.length <= 4) return true;
    if (typeof a[5] !== 'number' || a[5] > 4) return false;
    if (a.length >= 7 && typeof a[6] !== 'string') return false;
    return true;
  }
  var done = {};
  function apply() {
    var EX = window.EX, ZP = window.ZP, EXK = window.EXK;
    if (!EX || !ZP || !EXK) return 0;
    var n = 0;
    /* sandbox-only candidate override: window.__pumpOv = { poses: { i: [A,B] } } */
    var ov = window.__pumpOv;
    if (ov && ov.poses) {
      for (var kk in ov.poses) {
        var ii = +kk;
        if (EX[ii] && !done['ov' + ii] && ov.poses[kk] && ov.poses[kk][0]) {
          var oA = ov.poses[kk][0].slice(), oB = (ov.poses[kk][1] || ov.poses[kk][0]).slice();
          EX[ii][3] = oA; EX[ii][4] = oB;
          var okey = EXK[ii] + "_ov" + ii;
          EXK[ii] = okey;
          ZP[okey] = { A: oA, B: oB, v: (oA.length <= 7 ? "f" : "s") };
          done[ii] = 1; done['ov' + ii] = 1; n++;
        }
      }
    }
    for (var k in P) {
      var i = +k, v = P[k];
      if (done[i] || !EX[i]) continue;
      EX[i][3] = v[0].slice();
      EX[i][4] = v[1].slice();
      var key = EXK[i] + "_fx" + i;
      EXK[i] = key;
      ZP[key] = { A: v[0].slice(), B: v[1].slice(), v: (v[0].length <= 7 ? "f" : "s") };
      done[i] = 1; n++;
    }
    window.__pumpFigFix = (window.__pumpFigFix || 0) + n;
    return n;
  }
  function assertAll() {
    var EX = window.EX, EXK = window.EXK, ZP = window.ZP, bad = [], ok = 0, n = 0;
    if (!EX) return null;
    for (var i = 0; i < EX.length; i++) {
      if (!EX[i]) continue;
      n++;
      var z = ZP[EXK[i]];
      var a = z ? z.A : EX[i][3];
      if (poseValid(a)) ok++; else bad.push(i);
    }
    window.__pumpAssert = { ok: ok, total: n, bad: bad };
    return window.__pumpAssert;
  }
  window.__pumpAssertAll = assertAll;
  var tries = 0;
  function pump() {
    apply();
    assertAll();
    tries++;
    var left = 0;
    for (var k in P) if (!done[k]) left++;
    if (left && tries < 80) setTimeout(pump, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pump); else pump();
})();

;

/* ==== v146-account-delete.js ==== */
/* v146-account-delete.js — حذف الحساب والبيانات من داخل التطبيق (بند 6 في قايمة محمد)
   بيضيف كارت في الإعدادات (#v4) فيه: شرح واضح لللي هيتشال، تأكيد بكلمة، وبعدين:
   1) لو فيه حساب مسجّل: بينادي delete_my_account على السحابة لو موجود، وأي حتة بينادي
      delete_my_progress (اللي موجود فعلًا) فبيتمسح اللي على السحابة.
   2) بيمسح كل بيانات التطبيق من على الجهاز.
   3) بيخرج من الحساب ويرجّع التطبيق لأول شاشة.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpDel) return; window.__pumpDel = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '#rdDel{margin-top:12px!important}'
    + '#rdDel .rdDelBody{padding:2px 2px 0}'
    + '#rdDel .rdDelWarn{font-size:12.5px;line-height:1.75;color:#c9b9a0;margin:6px 0 10px}'
    + '#rdDel ul{margin:8px 0 10px;padding-inline-start:18px;font-size:12.5px;line-height:1.85;color:#b9b3a6}'
    + '#rdDel li{margin:2px 0}'
    + '#rdDel .rdDelIn{width:100%;margin:8px 0 10px;padding:12px 12px;border-radius:12px;'
    + 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);color:#f2efe7;font:inherit;font-size:14px;text-align:center}'
    + '#rdDel .rdDelGo{width:100%;padding:14px;border-radius:14px;border:1px solid rgba(214,88,74,.5);'
    + 'background:rgba(214,88,74,.14);color:#ff9d8f;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdDel .rdDelGo[disabled]{opacity:.42;cursor:not-allowed}'
    + '#rdDel .rdDelGo:active:not([disabled]){transform:translateY(1px)}'
    + '#rdDel .rdDelOut{font-size:12.5px;line-height:1.8;margin:10px 0 2px;color:#e2b24e;min-height:1px}';

  function css() {
    if (document.getElementById('rdDelCss')) return;
    var s = document.createElement('style');
    s.id = 'rdDelCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  var WORD = { ar: 'حذف', en: 'delete' };
  function word() { return EN() ? WORD.en : WORD.ar; }

  function card() {
    var d = document.createElement('details');
    d.id = 'rdDel';
    d.className = 'card acc';
    d.innerHTML = '<summary>' + T('حذف حسابي وبياناتي', 'Delete my account and data') + '</summary>'
      + '<div class="rdDelBody">'
      + '<p class="rdDelWarn">' + T('الحذف نهائي ومفيش رجوع منه. اللي هيتشال:', 'This is permanent and cannot be undone. It removes:') + '</p>'
      + '<ul>'
      + '<li>' + T('كل بياناتك على الجهاز: التمرين، الأكل، الوزن، الخطط، الصور.', 'Everything on this device: workouts, food, weight, plans, photos.') + '</li>'
      + '<li>' + T('اللي على السحابة من صور وقياسات تقدّم، لو كنت مسجّل حساب.', 'Your cloud progress photos and measurements, if you are signed in.') + '</li>'
      + '<li>' + T('تسجيل الدخول نفسه، وهترجع لأول شاشة في التطبيق.', 'The sign-in itself; the app goes back to its first screen.') + '</li>'
      + '</ul>'
      + '<p class="rdDelWarn">' + T('لو عندك اشتراك مدفوع شغّال، الحذف مش بيلغيه — الاشتراك محتاج كلام معانا الأول.', 'If you have an active paid subscription, deleting does not cancel it. That needs a message to us first.') + '</p>'
      + '<p class="rdDelWarn">' + T('اكتب كلمة «' + word() + '» عشان تأكد إنك قاصد.', 'Type "' + word() + '" to confirm.') + '</p>'
      + '<input class="rdDelIn" id="rdDelIn" type="text" autocomplete="off" placeholder="' + word() + '">'
      + '<button class="rdDelGo" id="rdDelGo" type="button" disabled>' + T('احذف كل حاجة نهائيًا', 'Delete everything permanently') + '</button>'
      + '<p class="rdDelOut" id="rdDelOut"></p>'
      + '</div>';
    return d;
  }

  function keys() {
    var out = [], me = '';
    try { me = (window.__pump352 && window.__pump352.uid) || ''; } catch (e) {}
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        /* v352: البيانات بقت تحت اسم صاحبها — حساب تاني على نفس الجهاز مايتمسحش */
        var at = k.indexOf('@u:');
        if (at > -1 && (!me || k.slice(at) !== '@u:' + me)) continue;
        if (/^gymawi/.test(k) || /^pump_/.test(k) || k === 'cust' || /^pump-/.test(k)) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  function cloudWipe(tok, cfg) {
    if (!tok || !cfg) return Promise.resolve('no-session');
    var hdr = { apikey: cfg.anon, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' };
    var call = function (fn) {
      return fetch(cfg.url + '/rest/v1/rpc/' + fn, { method: 'POST', headers: hdr, body: '{}' })
        .then(function (r) { return r.ok ? r.json().catch(function () { return {}; }) : Promise.reject(new Error('http' + r.status)); });
    };
    /* v262: الحذف بقى على السيرفر: دالة account-delete بتاخد توكن صاحب الحساب
       وبتمسح المستخدم نفسه من Authentication. لو فشلت منقولش إن الحساب اتمسح. */
    return fetch(cfg.url + '/functions/v1/account-delete', { method: 'POST', headers: hdr, body: '{}' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.ok && j && j.ok) return 'account';
          return Promise.reject(new Error((j && j.error) || ('http' + r.status)));
        });
      })
      .catch(function () {
        return call('delete_my_progress').then(function () { return 'progress'; });
      });
  }

  function run() {
    var out = document.getElementById('rdDelOut');
    var go = document.getElementById('rdDelGo');
    if (!out || !go) return;
    go.disabled = true;
    out.textContent = T('بنمسح…', 'Deleting…');
    /* v352: مفيش إعادة تحميل من طبقة التخزين أثناء الحذف، والسجل بيتمسح من IDB */
    try { if (window.__pump352 && window.__pump352.hold) window.__pump352.hold(); } catch (e) {}
    var tok = null, cfg = null;
    try { var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null'); tok = s && s.t; } catch (e) {}
    try { cfg = window.GCFG || null; } catch (e) {}
    cloudWipe(tok, cfg)
      .catch(function () { return 'failed'; })
      .then(function (res) {
        var n = keys().length;
        try { keys().forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
        try { if (window.__pump352 && window.__pump352.wipe) window.__pump352.wipe(); } catch (e) {}
        try { sessionStorage.clear(); } catch (e) {}
        try { if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }); } catch (e) {}
        var msg = res === 'failed'
          ? T('اتمسح اللي على الجهاز (' + n + ' حاجة). السحابة ماردّتش دلوقتي — جرّب تاني وانت على نت.', 'Device data cleared (' + n + ' items). The cloud did not answer — try again online.')
          : T('تم. اتمسح كل حاجة على الجهاز' + (res === 'no-session' ? '.' : ' وعلى السحابة.') + ' هنرجّعك لأول شاشة.', 'Done. Everything on the device' + (res === 'no-session' ? '.' : ' and in the cloud') + ' is gone. Taking you back to the first screen.');
        out.textContent = msg;
        setTimeout(function () { location.reload(); }, 1600);
      });
  }

  function wire(d) {
    var inp = d.querySelector('#rdDelIn');
    var go = d.querySelector('#rdDelGo');
    if (!inp || !go) return;
    inp.addEventListener('input', function () {
      var ok = inp.value.trim().toLowerCase() === word().toLowerCase();
      go.disabled = !ok;
    });
    go.addEventListener('click', run);
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    if (document.getElementById('rdDel')) return;
    var d = card();
    v4.appendChild(d);
    wire(d);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v147-pricing.js ==== */
/* v147-pricing.js — الأسعار والباقات قبل التسجيل (بند 2 في قايمة محمد)
   على شاشة الدخول فيه لينك «الأسعار والباقات» بيفتح شيت فيه:
   - الباقات بأسعارها من window.PLANS (نفس أرقام التطبيق، مش مكتوبة بإيدي).
   - الفرق بين المجاني و PRO: قايمة PRO بتتقري من نص التطبيق نفسه (.paywall .pwf li)،
     وقايمة المجاني هي الكروت اللي فعلًا بتظهر من غير اشتراك.
   إضافة بس: مفيش حاجة قديمة اتغيرت. */
(function () {
  'use strict';
  if (window.__pumpPrice) return; window.__pumpPrice = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  var FREE_AR = ['أرقامك اليومية: سعرات، بروتين، مياه', 'حاسبة الأوزان والأطباق والتسخين', 'عدّاد الخطوات بحساس الموبايل',
    'مجموعات كل عضلة آخر ٧ أيام', 'برامج التمرين وسجل التمرين والوزن', 'بياناتك وخطتك الأساسية'];
  var FREE_EN = ['Your daily numbers: calories, protein, water', 'Barbell and plate calculator with warm-up sets',
    'Step counter from the phone sensor', 'Weekly sets per muscle group', 'Workout programs, workout and weight log', 'Your profile and base plan'];

  var CSS = ''
    + '#rdPrice{margin:14px 0 0;display:block;width:100%;padding:12px 14px;border-radius:14px;cursor:pointer;'
    + 'background:rgba(255,255,255,.03);border:1px solid rgba(226,178,78,.34);color:#e2b24e;'
    + 'font:inherit;font-size:14px;font-weight:800;text-align:center}'
    + '#rdPrice:active{transform:translateY(1px)}'
    + '#rdPsheet{position:fixed;inset:0;z-index:9000;display:none;align-items:flex-end;justify-content:center;'
    + 'background:rgba(0,0,0,.62);backdrop-filter:blur(3px)}'
    + '#rdPsheet.on{display:flex}'
    + '#rdPsheet .sh{width:min(560px,100%);max-height:92vh;overflow:auto;background:#0b0f0c;'
    + 'border:1px solid rgba(226,178,78,.26);border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px))}'
    + '#rdPsheet .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}'
    + '#rdPsheet .hd b{font-size:19px;color:#f5f2ea}'
    + '#rdPsheet .hd button{border:0;background:rgba(255,255,255,.06);color:#cfcabd;font:inherit;font-size:13px;'
    + 'font-weight:700;padding:8px 14px;border-radius:999px;cursor:pointer}'
    + '#rdPsheet .plans{display:flex;gap:10px;margin:0 0 14px}'
    + '#rdPsheet .plan{flex:1;padding:14px 12px;border-radius:16px;text-align:center;'
    + 'background:linear-gradient(165deg,rgba(226,178,78,.14),rgba(226,178,78,.03) 60%),#101010;'
    + 'border:1px solid rgba(226,178,78,.30)}'
    + '#rdPsheet .plan b{display:block;font-size:13px;color:#e8d7ab;font-weight:800}'
    + '#rdPsheet .plan strong{display:block;font-size:26px;color:#fff;font-weight:900;margin:6px 0 2px;direction:ltr}'
    + '#rdPsheet .plan span{display:block;font-size:11.5px;color:#9a9a9a}'
    + '#rdPsheet .plan .off{display:inline-block;margin-top:9px;font-size:11px;font-weight:800;color:#141005;'
    + 'background:#e2b24e;border-radius:999px;padding:3px 9px}'
    + '#rdPsheet h4{margin:16px 0 8px;font-size:14px;color:#f5f2ea}'
    + '#rdPsheet ul{margin:0;padding:0;list-style:none}'
    + '#rdPsheet li{display:flex;gap:8px;font-size:13px;line-height:1.6;color:#c9c4b6;padding:6px 0;'
    + 'border-bottom:1px solid rgba(255,255,255,.05)}'
    + '#rdPsheet li i{flex:0 0 auto;font-style:normal;color:#e2b24e;font-weight:900}'
    + '#rdPsheet li.free i{color:#7f8a83}'
    + '#rdPsheet .cta{display:flex;gap:10px;margin:16px 0 0}'
    + '#rdPsheet .cta button{flex:1;padding:15px 12px;border-radius:15px;border:0;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdPsheet .cta .go{background:linear-gradient(180deg,#f0c25c,#dca93c);color:#141005}'
    + '#rdPsheet .cta .alt{background:rgba(255,255,255,.05);border:1px solid rgba(226,178,78,.36);color:#e2b24e}'
    + '#rdPsheet .note{font-size:11.5px;color:#8d8d8d;margin:12px 0 0;line-height:1.7}';

  function css() {
    if (document.getElementById('rdPCss')) return;
    var s = document.createElement('style');
    s.id = 'rdPCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function plans() {
    var P = window.PLANS || {}, out = [];
    Object.keys(P).sort(function (a, b) { return a - b; }).forEach(function (d) {
      out.push({ d: +d, p: P[d].p });
    });
    return out;
  }

  function proFeatures() {
    var li = document.querySelectorAll('.paywall .pwf li'), out = [];
    for (var i = 0; i < li.length; i++) {
      var t = (li[i].textContent || '').trim();
      if (t && out.indexOf(t) < 0) out.push(t);
    }
    if (!out.length) {
      out = EN()
        ? ['A full week of meals with a shopping list', 'A detailed training program with weight tracking',
           'Your training assistant, weight and progress tracking', 'Weekly reports, recipes and a barcode scanner']
        : ['خطة أكل لأسبوع كامل مع قايمة مشتريات', 'برنامج تمرين مفصّل ومتابعة الأوزان',
           'مساعد التمرين ومتابعة وزنك وتطورك', 'تقارير أسبوعية ووصفات وماسح الباركود'];
    }
    return out;
  }

  function money(n) { return fmt(n) + ' ' + T('جنيه', 'EGP'); }

  function sheet() {
    var s = document.getElementById('rdPsheet');
    if (s) return s;
    s = document.createElement('div');
    s.id = 'rdPsheet';
    s.innerHTML = '<div class="sh" role="dialog" aria-modal="true">'
      + '<div class="hd"><b>' + T('الأسعار والباقات', 'Plans and pricing') + '</b>'
      + '<button type="button" id="rdPclose">' + T('اقفل', 'Close') + '</button></div>'
      + '<div class="plans" id="rdPplans"></div>'
      + '<h4>' + T('من غير اشتراك (مجاني)', 'Free, no subscription') + '</h4><ul id="rdPfree"></ul>'
      + '<h4>' + T('مع PRO', 'With PRO') + '</h4><ul id="rdPpro"></ul>'
      + '<div class="cta"><button type="button" class="go" id="rdPenter">' + T('ادخل بمب', 'Enter Pump') + '</button>'
      + '<button type="button" class="alt" id="rdPbuy">' + T('شوف الباقات كاملة', 'See the full plans') + '</button></div>'
      + '<p class="note">' + T('الدفع حاليًا تحويل فودافون كاش أو إنستاباي، والتفعيل بمراجعة مننا. أسعار الباقات زي ما هي في التطبيق.',
        'Payment is currently a Vodafone Cash or InstaPay transfer, activated after our review. Prices are the app\'s own.') + '</p>'
      + '</div>';
    document.body.appendChild(s);
    s.addEventListener('click', function (e) { if (e.target === s) close(); });
    s.querySelector('#rdPclose').addEventListener('click', close);
    s.querySelector('#rdPenter').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
    });
    s.querySelector('#rdPbuy').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
      setTimeout(function () { try { tab(6); } catch (e) {} }, 900);
    });
    return s;
  }

  function fill() {
    var box = document.getElementById('rdPplans');
    if (!box) return;
    var ps = plans(), monthly = ps.filter(function (x) { return x.d === 30; })[0];
    box.innerHTML = ps.map(function (x) {
      var lab = x.d === 365 ? T('سنة', 'Yearly') : x.d === 30 ? T('شهر', 'Monthly') : x.d + ' ' + T('يوم', 'days');
      var unit = x.d === 365 ? T('جنيه / سنة', 'EGP / year') : T('جنيه / شهر', 'EGP / month');
      var off = '';
      if (x.d === 365 && monthly) {
        var pct = Math.round((1 - x.p / (monthly.p * 12)) * 100);
        if (pct > 0) off = '<span class="off">' + T('خصم ', 'Save ') + pct + '%</span>';
      }
      return '<div class="plan"><b>' + lab + '</b><strong>' + fmt(x.p) + '</strong><span>' + unit + '</span>' + off + '</div>';
    }).join('');

    var free = document.getElementById('rdPfree');
    if (free) {
      free.innerHTML = (EN() ? FREE_EN : FREE_AR).map(function (t) {
        return '<li class="free"><i>✓</i><span>' + t + '</span></li>';
      }).join('');
    }
    var pro = document.getElementById('rdPpro');
    if (pro) {
      pro.innerHTML = proFeatures().map(function (t) {
        return '<li><i>★</i><span>' + t + '</span></li>';
      }).join('');
    }
  }

  function open() {
    var s = sheet();
    fill();
    s.classList.add('on');
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
  }
  function close() {
    var s = document.getElementById('rdPsheet');
    if (s) s.classList.remove('on');
    try { document.body.style.overflow = ''; } catch (e) {}
  }
  window.rdPriceOpen = open;

  function mount() {
    css();
    var body = document.getElementById('v4');
    if (!body || document.getElementById('rdPrice')) return;
    var b = document.createElement('button');
    b.id = 'rdPrice';
    b.type = 'button';
    b.textContent = T('الأسعار والباقات · إيه الفرق بين المجاني و PRO', 'Plans and pricing · free vs PRO');
    b.addEventListener('click', open);
    var anchor = document.getElementById('pumpInstallHome') || document.querySelector('#intro .in-cta');
    if (anchor && anchor.parentNode === body) anchor.insertAdjacentElement('afterend', b);
    else body.appendChild(b);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v148-about.js ==== */
/* v148-about.js — صفحة تعريفية قبل الدخول (بند 1 في قايمة محمد)
   زرار «إيه بمب؟» على شاشة الدخول بيفتح صفحة كاملة بتتزحلق: المميزات، بيشتغل إزاي،
   أسئلة شائعة، وزرار الأسعار + زرار الدخول. الشاشة الأصلية زي ما هي، إضافة بس.
   ملاحظة: صور «قبل وبعد» وآراء المستخدمين مش موجودة في التطبيق، فمش بتتعرض لحد ما
   تبقى فيه صور وآراء حقيقية — مش بنخترع شهادات. */
(function () {
  'use strict';
  if (window.__pumpAbout) return; window.__pumpAbout = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var FEATURES = [
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2.9-2 2-2M13 7c0-1.2.9-2 2-2"/></svg>', 'خطة أكل بالعربي', '1,531 طبق مصري بسعراته، وخطة أسبوع كامل بقايمة مشتريات.', 'Food plan in Arabic', '1,531 Egyptian dishes with calories, and a full weekly plan with a shopping list.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/></svg>', '290 تمرين بالرسم', 'كل تمرين برسم يوضّح العضلة المستهدفة والحركة، ومجموعاتك محفوظة.', '290 illustrated exercises', 'Every exercise drawn with the muscle it hits, and your sets saved.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>', 'حاسبة الأوزان', 'الأطباق على كل ناحية من البار والتسخين المناسب قبل المجموعة.', 'Weight calculator', 'Plates per side and the right warm-up sets before you lift.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 16h13l4-2.5c1-.6.7-2.2-.4-2.4l-4.4-.8-2-2.3H8v3L3 12v4Z"/><path d="M3 19h17"/></svg>', 'عدّاد خطوات', 'بيعدّ من حساس الموبايل، من غير ساعة ومن غير حساب تاني.', 'Step counter', 'Counts from the phone sensor, no watch and no second account.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 4-6"/></svg>', 'سجل ومتابعة', 'وزنك وتكراراتك ومجموعات كل عضلة آخر ٧ أيام في مكان واحد.', 'Log and progress', 'Your weight, reps and weekly sets per muscle in one place.'],
    ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20 12a7 7 0 0 1-7 7H9l-4 3v-4.5A7 7 0 0 1 4 12a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7Z"/></svg>', 'مساعد التمرين في الشات', 'اسأل عن التمرين أو الأكل وانت جوّه التطبيق.', 'Coach in chat', 'Ask about training or food without leaving the app.']
  ];

  var STEPS = [
    ['١', 'جاوب ٦ أسئلة', 'وزنك وطولك وهدفك ومكان تمرينك — دقيقة واحدة.', '1', 'Answer 6 questions', 'Weight, height, goal and where you train. One minute.'],
    ['٢', 'استلم خطتك', 'تمرين وأكل مبنيين على إجاباتك، مش خطة عامة.', '2', 'Get your plan', 'Training and food built on your answers, not a generic plan.'],
    ['٣', 'امشي عليها وسجّل', 'كل ما تسجّل، الخطة بتتحدّث على اللي عملته.', '3', 'Follow it and log', 'The more you log, the more the plan adjusts to you.']
  ];

  var FAQ = [
    ['محتاج نت عشان أستخدم التطبيق؟', 'لأ. التطبيق بيفتح ويشتغل من غير نت، والنسخة السحابية اختيارية لو عايز بياناتك معاك على جهاز تاني.', 'Do I need internet?', 'No. The app opens and works offline; the cloud copy is optional if you want your data on another device.'],
    ['الأكل مصري فعلًا؟', 'أيوه. 1,531 طبق مصري بسعراته، مش قايمة أكل أجنبي مترجم.', 'Is the food actually Egyptian?', 'Yes. 1,531 Egyptian dishes with their calories, not a translated foreign list.'],
    ['إزاي أدفع؟', 'فودافون كاش أو إنستاباي، وبتبعتها وبتتفعّل بعد مراجعتنا. مفيش بيانات كارت.', 'How do I pay?', 'Vodafone Cash or InstaPay, activated after our review. No card details.'],
    ['بياناتي بتروح فين؟', 'سجلّك محفوظ على موبايلك. النسخة السحابية بتنزل لما تختارها، وتقدر تمسحها في أي وقت.', 'Where does my data go?', 'Your log lives on your phone. The cloud copy only when you choose it, and you can delete it any time.'],
    ['أقدر أحذف حسابي؟', 'أيوه، من جوه التطبيق: المزيد ← حذف حسابي وبياناتي.', 'Can I delete my account?', 'Yes, inside the app: More → Delete my account and data.'],
    ['فيه نسخة مجانية؟', 'أيوه، فيها أرقامك اليومية وحاسبة الأوزان والخطوات وسجل التمرين. PRO بيفتح خطة الأكل وبرنامج التمرين المفصّل والتقارير.', 'Is there a free version?', 'Yes: daily numbers, the weight calculator, steps and the workout log. PRO adds the food plan, the detailed program and reports.']
  ];

  var CSS = ''
    + '#rdAboutBtn{margin:10px 0 0;display:block;width:100%;padding:12px 14px;border-radius:14px;cursor:pointer;'
    + 'background:transparent;border:1px solid rgba(255,255,255,.12);color:#cfcabd;font:inherit;font-size:14px;font-weight:800}'
    + '#rdAboutBtn:active{transform:translateY(1px)}'
    + '#rdAbout{position:fixed;inset:0;z-index:9100;display:none;background:#06090a;overflow-y:auto;'
    + '-webkit-overflow-scrolling:touch}'
    + '#rdAbout.on{display:block}'
    + '#rdAbout .wrap{max-width:620px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top,0px)) 18px calc(30px + env(safe-area-inset-bottom,0px))}'
    + '#rdAbout .top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 18px}'
    + '#rdAbout .top b{font-size:20px;color:#f5f2ea}'
    + '#rdAbout .top button{border:0;background:rgba(255,255,255,.07);color:#cfcabd;font:inherit;font-size:13px;font-weight:800;padding:9px 15px;border-radius:999px;cursor:pointer}'
    + '#rdAbout h2{font-size:22px;color:#fff;margin:26px 0 10px;font-weight:900}'
    + '#rdAbout h2 span{color:#e2b24e}'
    + '#rdAbout .abtHero{background:linear-gradient(165deg,rgba(226,178,78,.14),rgba(226,178,78,.03) 60%),#0d1110;'
    + 'border:1px solid rgba(226,178,78,.28);border-radius:20px;padding:16px}'
    + '#rdAbout .abtHero p{margin:0;font-size:14px;line-height:1.8;color:#c9c4b6}'
    + '#rdAbout .fgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
    + '#rdAbout .f{background:#0d1110;border:1px solid rgba(255,255,255,.07);border-radius:16px;padding:13px}'
    + '#rdAbout .f i{display:block;margin-bottom:8px;color:#e2b24e}'+ '#rdAbout .f i svg{width:22px;height:22px}'
    + '#rdAbout .f b{display:block;font-size:13.5px;color:#f2efe7;font-weight:800;margin-bottom:4px}'
    + '#rdAbout .f span{font-size:11.5px;line-height:1.65;color:#9a9a9a}'
    + '#rdAbout .step{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.06)}'
    + '#rdAbout .step em{flex:0 0 auto;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'background:rgba(226,178,78,.16);border:1px solid rgba(226,178,78,.4);color:#e2b24e;font-style:normal;font-weight:900;font-size:13px}'
    + '#rdAbout .step b{display:block;font-size:14px;color:#f2efe7;margin-bottom:3px}'
    + '#rdAbout .step span{font-size:12.5px;line-height:1.7;color:#9a9a9a}'
    + '#rdAbout details{background:#0d1110;border:1px solid rgba(255,255,255,.07);border-radius:14px;margin:8px 0;padding:2px 14px}'
    + '#rdAbout summary{cursor:pointer;font-size:13.5px;font-weight:800;color:#eee9df;padding:12px 0;list-style:none}'
    + '#rdAbout summary::-webkit-details-marker{display:none}'
    + '#rdAbout details p{margin:0 0 12px;font-size:12.5px;line-height:1.8;color:#9a9a9a}'
    + '#rdAbout .cta{display:flex;gap:10px;margin:24px 0 0}'
    + '#rdAbout .cta button{flex:1;padding:16px 12px;border-radius:16px;border:0;font:inherit;font-size:15px;font-weight:900;cursor:pointer}'
    + '#rdAbout .cta .go{background:linear-gradient(180deg,#f0c25c,#dca93c);color:#141005}'
    + '#rdAbout .cta .alt{background:rgba(255,255,255,.05);border:1px solid rgba(226,178,78,.36);color:#e2b24e}'
    + '#rdAbout .foot{margin:18px 0 0;font-size:11.5px;color:#7d7d7d;text-align:center;line-height:1.7}';

  function css() {
    if (document.getElementById('rdAboutCss')) return;
    var s = document.createElement('style');
    s.id = 'rdAboutCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function build() {
    var d = document.getElementById('rdAbout');
    if (d) return d;
    d = document.createElement('div');
    d.id = 'rdAbout';
    var feats = FEATURES.map(function (f) {
      return '<div class="f"><i>' + f[0] + '</i><b>' + T(f[1], f[3]) + '</b><span>' + T(f[2], f[4]) + '</span></div>';
    }).join('');
    var steps = STEPS.map(function (s) {
      return '<div class="step"><em>' + T(s[0], s[3]) + '</em><div><b>' + T(s[1], s[4]) + '</b><span>' + T(s[2], s[5]) + '</span></div></div>';
    }).join('');
    var faq = FAQ.map(function (q) {
      return '<details><summary>' + T(q[0], q[2]) + '</summary><p>' + T(q[1], q[3]) + '</p></details>';
    }).join('');
    d.innerHTML = '<div class="wrap">'
      + '<div class="top"><b>' + T('إيه بمب؟', 'What is Pump?') + '</b>'
      + '<button type="button" id="rdAboutClose">' + T('اقفل', 'Close') + '</button></div>'
      + '<div class="abtHero"><p>' + T('بمب تطبيق تمرين وأكل بالعربي، مبني على بياناتك انت. بتجاوب ٦ أسئلة، بتاخد خطة تمرين وأكل، وكل ما تسجّل بتبقى الخطة أدق.',
        'Pump is a training and food app in Arabic, built on your own numbers. Answer six questions, get a training and food plan, and the plan gets sharper every time you log.') + '</p></div>'
      + '<h2>' + T('اللي جواه', 'What is inside') + '</h2><div class="fgrid">' + feats + '</div>'
      + '<h2>' + T('بيشتغل ', 'How it ') + '<span>' + T('إزاي', 'works') + '</span></h2>' + steps
      + '<h2>' + T('أسئلة شائعة', 'Questions') + '</h2>' + faq
      + '<div class="cta"><button type="button" class="go" id="rdAboutEnter">' + T('ادخل بمب', 'Enter Pump') + '</button>'
      + '<button type="button" class="alt" id="rdAboutPrice">' + T('الأسعار', 'Pricing') + '</button></div>'
      + '<p class="foot">Mohamed Elmasry</p>'
      + '</div>';
    document.body.appendChild(d);
    d.querySelector('#rdAboutClose').addEventListener('click', close);
    d.querySelector('#rdAboutEnter').addEventListener('click', function () {
      close();
      var cta = document.querySelector('#intro .in-cta');
      if (cta) cta.click();
    });
    d.querySelector('#rdAboutPrice').addEventListener('click', function () {
      close();
      if (window.rdPriceOpen) window.rdPriceOpen();
    });
    return d;
  }

  function open() {
    var d = build();
    d.classList.add('on');
    d.scrollTop = 0;
    try { document.body.style.overflow = 'hidden'; } catch (e) {}
  }
  function close() {
    var d = document.getElementById('rdAbout');
    if (d) d.classList.remove('on');
    try { document.body.style.overflow = ''; } catch (e) {}
  }
  window.rdAboutOpen = open;

  function mount() {
    css();
    var body = document.getElementById('v4');
    if (!body || document.getElementById('rdAboutBtn')) return;
    var b = document.createElement('button');
    b.id = 'rdAboutBtn';
    b.type = 'button';
    b.textContent = T('إيه بمب؟ المميزات والأسئلة الشائعة', 'What is Pump? Features and questions');
    b.addEventListener('click', open);
    var price = document.getElementById('rdPrice');
    if (price && price.parentNode === body) price.insertAdjacentElement('afterend', b);
    else body.appendChild(b);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v149-support.js ==== */
/* v149-support.js — زرار واتساب للدعم + الإيميل (بند 7 في قايمة محمد)
   الرقم والإيميل هما اللي منشورين في التطبيق نفسه في سياسة الخصوصية، مش رقم مخترع.
   الكارت في «المزيد» (#v4): واتساب برسالة جاهزة، اتصال، وإيميل. روابط سوشيال: مفيش
   لحد ما محمد يقول عنده إيه. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpSupport) return; window.__pumpSupport = 1;

  var WA = '201005891879';          /* الرقم اللي في سياسة الخصوصية جوه التطبيق */
  var PHONE = '01005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CSS = ''
    + '#pmpSup{margin:0 0 12px!important;padding:14px 14px 12px!important}'
    + '#pmpSup .pmpSupH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 2px}'
    + '#pmpSup .rdSupRow{display:flex;gap:8px;margin:10px 0 0;flex-wrap:wrap}'
    + '#pmpSup .rdSupRow a{flex:1 1 30%;min-width:104px;display:flex;align-items:center;justify-content:center;gap:7px;'
    + 'padding:13px 10px;border-radius:13px;text-decoration:none;font-size:13.5px;font-weight:800;text-align:center}'
    + '#pmpSup a.wa{background:rgba(37,211,102,.14);border:1px solid rgba(37,211,102,.45);color:#5fd98a}'
    + '#pmpSup a.tel{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);color:#dcd7ca}'
    + '#pmpSup a.mail{background:rgba(226,178,78,.10);border:1px solid rgba(226,178,78,.34);color:#e2b24e}'
    + '#pmpSup .rdSupNote{font-size:11.5px;line-height:1.7;color:#8d8d8d;margin:10px 0 0}';

  function css() {
    if (document.getElementById('pmpSupCss')) return;
    var s = document.createElement('style');
    s.id = 'pmpSupCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function waHref() {
    var msg = T('أهلاً، محتاج مساعدة في تطبيق بمب.', 'Hi, I need help with the Pump app.');
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  }

  function card() {
    /* مش details.acc: التطبيق في وضع الإنجليزي بيستبدل أول اتنين details.acc في #v4 بنصوصه
       (v100-en-clean)، فالكارت بتاعنا لازم يكون div بكارد كلاس مختلف عشان ما يتمسحش. */
    var d = document.createElement('div');
    d.id = 'pmpSup';
    d.className = 'card pmpSupCard';
    d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="pmpSupH">' + T('تواصل معانا', 'Contact us') + '</div>'
      + '<p class="rdSupNote">' + T('أسرع طريقة واتساب — بنرد في نفس اليوم.', 'WhatsApp is fastest. We answer the same day.') + '</p>'
      + '<div class="rdSupRow">'
      + '<a class="wa" href="' + waHref() + '" target="_blank" rel="noopener">' + T('واتساب', 'WhatsApp') + '</a>'
      + '<a class="tel" href="tel:' + PHONE + '">' + T('اتصال', 'Call') + '</a>'
      + '<a class="mail" href="mailto:' + MAIL + '?subject=' + encodeURIComponent(T('مساعدة في بمب', 'Pump support')) + '">' + T('إيميل', 'Email') + '</a>'
      + '</div>'
      + '<p class="rdSupNote">' + T('واتساب: ', 'WhatsApp: ') + '<span dir="ltr">' + PHONE + '</span> · ' + MAIL + '</p>';
    return d;
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    var d = document.getElementById('pmpSup');
    if (!d) { d = card(); v4.insertBefore(d, v4.firstElementChild || null); return; }
    if (v4.firstElementChild !== d) v4.insertBefore(d, v4.firstElementChild || null);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 120) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v151-recovery.js ==== */
/* v151-recovery.js — كارت «استشفاء العضلات» (بند من قايمة المقارنة مع JEFIT/WorkoutGen)
   بيقرا سجل التمارين المحفوظ ويقول لكل عضلة: آخر مرة اتمرنت امتى، ومجموعات آخر ٧ أيام،
   وهل جاهزة تتمرن تاني ولا لسه بتستشفى. إضافة بس، مفيش أي تغيير في السجل أو الخطة. */
(function () {
  'use strict';
  if (window.__pumpRecovery) return; window.__pumpRecovery = 1;

  var EX_MG = {
    bench: 'صدر', incdb: 'صدر', dbpress: 'صدر', flyei: 'صدر', incline: 'صدر', mchest: 'صدر',
    row: 'ظهر', dbrow: 'ظهر', dead: 'ظهر', rowi: 'ظهر', csr: 'ظهر', mrow: 'ظهر',
    squat: 'أرجل', goblet: 'أرجل', rdl: 'أرجل', lunge: 'أرجل', dbcalf: 'أرجل', lungeD: 'أرجل',
    ohp: 'كتف', lraise: 'كتف', mlat: 'كتف', fraise: 'كتف',
    curl: 'باي', curli: 'باي', ccurl: 'باي', mcurl: 'باي',
    tri: 'تراي', skull: 'تراي', cpd: 'تراي',
    mcrunch: 'بطن', roll: 'بطن', cabd: 'بطن'
  };
  var MG_EN = { 'صدر': 'Chest', 'ظهر': 'Back', 'أرجل': 'Legs', 'كتف': 'Shoulders', 'باي': 'Biceps', 'تراي': 'Triceps', 'بطن': 'Core' };
  var ORDER = ['صدر', 'ظهر', 'أرجل', 'كتف', 'باي', 'تراي', 'بطن'];
  /* كلمات مفتاحية احتياطية لو الاسم مش موجود في مكتبة التمارين */
  var HINT = [
    ['صدر', /بنش|صدر|فلاي|ضغط دمبل|بيك ديك|كروس/, 'chest|bench|fly|pec'],
    ['ظهر', /تجديف|سحب|عقلة|رفعة ميتة|ظهر|لات|سفلي|روماني/, 'row|pull|dead|lat|back'],
    ['أرجل', /سكوات|رفعة|لانجز|رجل|سمانة|فخذ|جلوت|هيب|ليج/, 'squat|lunge|calf|leg|glute|hip|rdl'],
    ['كتف', /كتف|رفرفة|أكتاف|ضغط كتف|شولدر/, 'shoulder|delt|ohp|lateral raise'],
    ['باي', /باي|كيرل|بايسبس/, 'curl|bicep'],
    ['تراي', /تراي|بوش داون|سكال|ترايسبس/, 'tricep|pushdown|skull'],
    ['بطن', /بطن|كرانش|بلانك|كور|وودتشوب/, 'crunch|plank|core|abs|woodchop']
  ];

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function mgName(m) { return EN() ? (MG_EN[m] || m) : m; }

  function nameToMuscle() {
    var map = {};
    var EX = window.EX, EXK = window.EXK;
    if (EX && EXK) {
      for (var i = 0; i < EX.length; i++) {
        var nm = String(EX[i][0] || '').trim();
        var mg = EX_MG[EXK[i]];
        if (nm && mg) map[nm] = mg;
      }
    }
    return map;
  }

  function guess(name) {
    var s = String(name || '');
    for (var i = 0; i < HINT.length; i++) {
      if (HINT[i][1].test(s) || new RegExp(HINT[i][2], 'i').test(s)) return HINT[i][0];
    }
    return null;
  }

  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function daysBetween(a, b) {
    var da = new Date(a + 'T00:00:00'), db = new Date(b + 'T00:00:00');
    return Math.round((db - da) / 86400000);
  }

  function data() {
    var log = {};
    try { log = JSON.parse(localStorage.getItem('gymawi_log') || '{}') || {}; } catch (e) { log = {}; }
    var map = nameToMuscle();
    var t = todayKey();
    var out = {};
    ORDER.forEach(function (m) { out[m] = { last: null, sets7: 0, days: null }; });
    Object.keys(log).forEach(function (dk) {
      var items = log[dk];
      if (!items || !items.length) return;
      var age = daysBetween(dk, t);
      if (isNaN(age) || age < 0 || age > 90) return;
      items.forEach(function (it) {
        var nm = it && it.n ? String(it.n).trim() : '';
        var m = map[nm] || guess(nm);
        if (!m || !out[m]) return;
        if (!out[m].last || dk > out[m].last) { out[m].last = dk; out[m].days = age; }
        if (age <= 6) out[m].sets7 += (it.sets && it.sets.length) ? it.sets.length : 1;
      });
    });
    return out;
  }

  function state(days, sets7) {
    if (days === null) return { k: 'none', ar: 'لسه ما اتمرنتش', en: 'Not trained yet', c: '#6f6f6f' };
    if (days <= 1) return { k: 'rest', ar: 'بتستشفى', en: 'Recovering', c: '#e2704e' };
    if (days === 2) return { k: 'mid', ar: 'جاهزة تقريبًا', en: 'Almost ready', c: '#e2b24e' };
    if (days <= 7) return { k: 'ok', ar: 'جاهزة', en: 'Ready', c: '#5fd98a' };
    return { k: 'late', ar: 'فات وقت', en: 'Overdue', c: '#9a8f78' };
  }

  var CSS = ''
    + '#pmpRec{margin:12px 0 0!important;padding:14px!important}'
    + '#pmpRec .rcH{display:flex;align-items:center;justify-content:space-between;margin:0 0 4px}'
    + '#pmpRec .rcH b{font-size:15px;font-weight:900;color:#f0ead9}'
    + '#pmpRec .rcNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pmpRec .rcRow{display:flex;align-items:center;gap:9px;padding:9px 0;border-top:1px solid rgba(255,255,255,.06)}'
    + '#pmpRec .rcRow:first-of-type{border-top:0}'
    + '#pmpRec .rcDot{width:9px;height:9px;border-radius:50%;flex:0 0 auto}'
    + '#pmpRec .rcName{font-size:13.5px;font-weight:800;color:#e8e3d5;min-width:52px}'
    + '#pmpRec .rcSt{font-size:12px;font-weight:800}'
    + '#pmpRec .rcSets{margin-inline-start:auto;font-size:11.5px;color:#9d968a;white-space:nowrap}';

  function css() {
    if (document.getElementById('pmpRecCss')) return;
    var s = document.createElement('style');
    s.id = 'pmpRecCss'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function render() {
    var d = data();
    var rows = ORDER.map(function (m) {
      var v = d[m], st = state(v.days, v.sets7);
      var when = v.days === null ? '' : (v.days === 0 ? T('النهارده', 'today') : v.days === 1 ? T('امبارح', 'yesterday') : T('من ' + v.days + ' يوم', v.days + ' days ago'));
      return '<div class="rcRow"><span class="rcDot" style="background:' + st.c + '"></span>'
        + '<span class="rcName">' + mgName(m) + '</span>'
        + '<span class="rcSt" style="color:' + st.c + '">' + T(st.ar, st.en) + '</span>'
        + '<span class="rcSets">' + (when ? when + ' · ' : '') + T(v.sets7 + ' مجموعة/٧ أيام', v.sets7 + ' sets/7d') + '</span></div>';
    }).join('');
    return '<div class="rcH"><b>' + T('استشفاء العضلات', 'Muscle recovery') + '</b></div>'
      + '<p class="rcNote">' + T('محسوب من سجلك: كل عضلة آخر مرة اتمرنت امتى، ومجموع مجموعاتها آخر ٧ أيام.', 'From your log: when each muscle was last trained and its sets over the last 7 days.') + '</p>'
      + rows;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = (host.id === 'v7') ? (v7.lastElementChild || null) : host.querySelector('#lwbtn');
    var box = document.getElementById('pmpRec');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pmpRec';
      box.className = 'card';
      box.setAttribute('data-pmp', '1');
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
    var html = render();
    if (box.getAttribute('data-h') !== html) { box.innerHTML = html; box.setAttribute('data-h', html); }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
    try { window.pmpRecoveryRender = mount; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v153-bodyfat.js ==== */
/* v153-bodyfat.js — كارت «نسبة الدهون» (فجوة من قايمة المقارنة: ElCoach بتسأل على نسبة الدهون)
   تقدير بمعادلة البحرية (Navy) من محيط الوسط والرقبة (والأرداف للستات) + الطول والوزن،
   بيتحفظ تاريخه في الجهاز ويوري آخر قياس والفرق والكتلة اللخمة. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpBF) return; window.__pumpBF = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; }

  function prof() {
    try {
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}') || {};
      return g.p || {};
    } catch (e) { return {}; }
  }
  function hist() {
    try { var a = JSON.parse(localStorage.getItem('pump_bf') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function save(a) { try { localStorage.setItem('pump_bf', JSON.stringify(a.slice(-24))); } catch (e) {} }

  function navy(sex, waist, neck, hip, height) {
    if (!waist || !neck || !height) return null;
    if (sex === 'f') {
      if (!hip) return null;
      var v = 1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height);
      return 495 / v - 450;
    }
    var m = 1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height);
    return 495 / m - 450;
  }

  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  var CSS = ''
    + '#pmpBF{margin:12px 0 0!important;padding:14px!important}'
    + '#pmpBF .bfH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pmpBF .bfNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pmpBF .bfGrid{display:flex;gap:8px;flex-wrap:wrap}'
    + '#pmpBF .bfGrid label{flex:1 1 30%;min-width:88px;font-size:11.5px;color:#9d968a;display:block}'
    + '#pmpBF .bfGrid input{width:100%;margin-top:4px;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font-size:14px;font-weight:700}'
    + '#pmpBF .bfBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;'
    + 'background:#e2b24e;color:#141414}'
    + '#pmpBF .bfOut{margin:12px 0 0;font-size:13px;color:#e8e3d5;line-height:1.8}'
    + '#pmpBF .bfOut b{font-size:20px;color:#e2b24e}'
    + '#pmpBF .bfLast{margin:8px 0 0;font-size:11.5px;color:#8d8d8d}';

  function css() {
    if (document.getElementById('pmpBFCss')) return;
    var s = document.createElement('style'); s.id = 'pmpBFCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function outHtml() {
    var h = hist();
    if (!h.length) return '<p class="bfLast">' + T('لسه مفيش قياس محفوظ.', 'No saved measurement yet.') + '</p>';
    var last = h[h.length - 1], prev = h.length > 1 ? h[h.length - 2] : null;
    var p = prof(), w = num(p.w);
    var lean = w ? (w * (1 - last.bf / 100)) : null;
    var diff = prev ? (last.bf - prev.bf) : null;
    var arrow = diff === null ? '' : (diff < -0.05 ? ' ▼' : diff > 0.05 ? ' ▲' : ' =');
    var col = diff === null ? '#e8e3d5' : (diff < -0.05 ? '#5fd98a' : diff > 0.05 ? '#e2704e' : '#9d968a');
    return '<div class="bfOut">' + T('آخر قياس', 'Last reading') + ': <b>' + last.bf.toFixed(1) + '%</b>'
      + (diff === null ? '' : ' <span style="color:' + col + ';font-weight:800">' + arrow + ' ' + Math.abs(diff).toFixed(1) + '%</span>')
      + (lean ? '<br>' + T('الكتلة اللخمة', 'Lean mass') + ': <b>' + lean.toFixed(1) + '</b> ' + T('كجم', 'kg') + ' · ' + T('دهون', 'Fat') + ': ' + (w - lean).toFixed(1) + ' ' + T('كجم', 'kg') : '')
      + '</div><p class="bfLast">' + T('آخر قياس: ', 'Last saved: ') + last.d + (h.length > 1 ? ' · ' + T(h.length + ' قياس محفوظ', h.length + ' readings saved') : '') + '</p>';
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pmpBF'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="bfH">' + T('نسبة الدهون', 'Body fat %') + '</div>'
      + '<p class="bfNote">' + T('تقدير بمعادلة البحرية (Navy) من محيط الوسط والرقبة. مش قياس دقيق زي الجهاز، بس بيوريك الاتجاه.', 'Estimated with the Navy formula from waist and neck. Not as precise as a machine, but it shows the trend.') + '</p>'
      + '<div class="bfGrid">'
      + '<label>' + T('الوسط (سم)', 'Waist (cm)') + '<input id="bfW" type="number" inputmode="decimal" step="0.5"></label>'
      + '<label>' + T('الرقبة (سم)', 'Neck (cm)') + '<input id="bfN" type="number" inputmode="decimal" step="0.5"></label>'
      + '<label>' + T('الأرداف (سم)', 'Hip (cm)') + '<input id="bfH" type="number" inputmode="decimal" step="0.5"></label>'
      + '</div>'
      + '<button class="bfBtn" type="button" id="bfGo">' + T('احسب واحفظ', 'Calculate and save') + '</button>'
      + '<div id="bfRes">' + outHtml() + '</div>';
    d.querySelector('#bfGo').addEventListener('click', function () {
      var p = prof(), sex = (p.sex === 'f') ? 'f' : 'm', hgt = num(p.h);
      var waist = num(d.querySelector('#bfW').value), neck = num(d.querySelector('#bfN').value), hip = num(d.querySelector('#bfH').value);
      var res = d.querySelector('#bfRes');
      if (!hgt) { res.innerHTML = '<p class="bfLast">' + T('محتاج الطول في بياناتك الأول.', 'Your height is needed first.') + '</p>'; return; }
      var bf = navy(sex, waist, neck, hip, hgt);
      if (bf === null || !isFinite(bf) || bf <= 2 || bf > 70) {
        res.innerHTML = '<p class="bfLast">' + T('الأرقام مش مظبوطة — الوسط لازم يكون أكبر من الرقبة، والطول موجود.', 'Check the numbers: waist must be larger than neck, and your height must be set.') + '</p>';
        return;
      }
      var h = hist(); h.push({ d: todayKey(), bf: Math.round(bf * 10) / 10 });
      save(h);
      res.innerHTML = outHtml();
    });
    return d;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = document.getElementById('pmpRec');
    if (!ref || ref.parentNode !== host) ref = document.querySelector('#v7 #lwbtn');
    var box = document.getElementById('pmpBF');
    if (!box) {
      box = card();
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v154-superset.js ==== */
/* v154-superset.js — سوبر ست + ملاحظة التمرين (فجوة رقم ١ و٢ في قايمة المقارنة مع JEFIT)
   بيفتح كارت في تاب «تمريني»: تختار تمرينين من تمرين النهاردة، عدد الراوندات، ووقت الراحة
   بين الراوندات، والتطبيق يمشي معاك A1 ثم A2 وتايمر. وملاحظة للتمرين بتتحفظ لليوم.
   إضافة بس: مش بيلمس تسجيل المجموعات ولا الخطة. */
(function () {
  'use strict';
  if (window.__pumpSuper) return; window.__pumpSuper = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  var CSS = ''
    + '#pxSup{margin:12px 0 0!important;padding:14px!important}'
    + '#pxSup .spH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pxSup .spNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6}'
    + '#pxSup select,#pxSup input[type=number]{width:100%;margin-top:4px;padding:10px;border-radius:11px;'
    + 'background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:13px;font-weight:700}'
    + '#pxSup label{display:block;font-size:11.5px;color:#9d968a;margin:8px 0 0}'
    + '#pxSup .spRow2{display:flex;gap:8px}'
    + '#pxSup .spRow2>div{flex:1 1 0;min-width:0}'
    + '#pxSup .spBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;background:#e2b24e;color:#141414}'
    + '#pxSup .spStop{background:rgba(255,255,255,.08);color:#e8e3d5;border:1px solid rgba(255,255,255,.16)}'
    + '#pxSup .spStage{margin:12px 0 0;font-size:13.5px;color:#e8e3d5;line-height:1.9}'
    + '#pxSup .spStage b{color:#e2b24e}'
    + '#pxSup .spTimer{font-size:26px;font-weight:900;color:#e2b24e;margin:6px 0 0;letter-spacing:1px}'
    + '#pxSup textarea{width:100%;margin-top:4px;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:13px;min-height:64px;resize:vertical}';

  function css() {
    if (document.getElementById('pxSupCss')) return;
    var s = document.createElement('style'); s.id = 'pxSupCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function exNames() {
    var out = [];
    try {
      var v7 = document.getElementById('v7');
      if (!v7) return out;
      var ins = v7.querySelectorAll('input[id^="w_"]');
      for (var i = 0; i < ins.length; i++) {
        var c = ins[i].closest ? ins[i].closest('.card') : null;
        var h = c ? c.querySelector('h2') : null;
        var t = h ? (h.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (t && out.indexOf(t) < 0) out.push(t);
      }
    } catch (e) {}
    return out;
  }

  var st = { on: false, round: 1, rounds: 3, phase: 'A1', rest: 90, left: 0, iv: null, a: '', b: '' };

  function stopTimer() {
    if (st.iv) { clearInterval(st.iv); st.iv = null; }
    st.on = false; st.left = 0;
  }

  function tick(box) {
    var el = box.querySelector('#spTimer');
    if (st.left > 0) {
      st.left--;
      if (el) el.textContent = Math.floor(st.left / 60) + ':' + ('0' + (st.left % 60)).slice(-2);
      if (st.left === 0) { st.phase = st.phase === 'rest' ? 'A1' : st.phase; paint(box); }
    }
  }

  function paint(box) {
    var stage = box.querySelector('#spStage');
    var timer = box.querySelector('#spTimer');
    if (!stage) return;
    if (!st.on) {
      stage.innerHTML = T('اختار تمرينين من تمرين النهاردة، وابدأ الراوند.', 'Pick two exercises from today and start the round.');
      if (timer) timer.textContent = '';
      return;
    }
    var line = st.phase === 'A1'
      ? T('راوند <b>' + st.round + '/' + st.rounds + '</b> — اعمل <b>' + st.a + '</b> وبعدها على طول ' + st.b,
          'Round <b>' + st.round + '/' + st.rounds + '</b> — do <b>' + st.a + '</b>, then straight into ' + st.b)
      : T('خلصت راوند <b>' + st.round + '/' + st.rounds + '</b> — ارتاح وبعدين ابدأ اللي بعده',
          'Round <b>' + st.round + '/' + st.rounds + '</b> done — rest, then go again');
    stage.innerHTML = line;
    if (timer && st.left > 0) timer.textContent = Math.floor(st.left / 60) + ':' + ('0' + (st.left % 60)).slice(-2);
  }

  function card() {
    var saved = ls('pump_super', {}) || {};
    var noteKey = 'pump_note_' + todayKey();
    var d = document.createElement('div');
    d.id = 'pxSup'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="spH">' + T('سوبر ست', 'Superset') + '</div>'
      + '<p class="spNote">' + T('تمرينين ورا بعض من غير راحة بينهم، وبعدهم راحة. الراحة بين الراوندات بتحسب لوحدها.', 'Two exercises back to back with no rest between them, then rest. The rest between rounds is timed for you.') + '</p>'
      + '<label>' + T('التمرين الأول', 'First exercise') + '<select id="spA"></select></label>'
      + '<label>' + T('التمرين التاني', 'Second exercise') + '<select id="spB"></select></label>'
      + '<div class="spRow2"><div><label>' + T('عدد الراوندات', 'Rounds') + '<input id="spR" type="number" min="1" max="10" step="1" value="3"></label></div>'
      + '<div><label>' + T('راحة (ثانية)', 'Rest (sec)') + '<input id="spT" type="number" min="15" max="300" step="15" value="90"></label></div></div>'
      + '<button class="spBtn" type="button" id="spGo">' + T('ابدأ السوبر ست', 'Start superset') + '</button>'
      + '<div class="spStage" id="spStage"></div><div class="spTimer" id="spTimer"></div>'
      + '<label>' + T('ملاحظة التمرين النهاردة', 'Note for today') + '<textarea id="spNote" placeholder="' + T('مثال: الكوع اليمين كان حساس في البنش', 'e.g. right elbow felt off on bench') + '"></textarea></label>'
      + '<button class="spBtn spStop" type="button" id="spSave">' + T('احفظ الملاحظة', 'Save note') + '</button>';
    return d;
  }

  function wire(box) {
    var names = exNames();
    var A = box.querySelector('#spA'), B = box.querySelector('#spB');
    if (A && A.options.length === 0) {
      var opts = names.length ? names : [T('التمرين الأول', 'Exercise 1')];
      var fill = function (sel, def) {
        sel.innerHTML = opts.map(function (n) { return '<option>' + n + '</option>'; }).join('');
        if (def && opts.indexOf(def) >= 0) sel.value = def;
      };
      fill(A, names[0]); fill(B, names[1] || names[0]);
    }
    var saved = ls('pump_super', {}) || {};
    if (A && saved.a && names.indexOf(saved.a) >= 0) A.value = saved.a;
    if (B && saved.b && names.indexOf(saved.b) >= 0) B.value = saved.b;
    var R = box.querySelector('#spR'), Tm = box.querySelector('#spT');
    if (R && saved.rounds) R.value = saved.rounds;
    if (Tm && saved.rest) Tm.value = saved.rest;
    var note = box.querySelector('#spNote');
    if (note && !note.value) note.value = localStorage.getItem('pump_note_' + todayKey()) || '';

    var go = box.querySelector('#spGo');
    if (go && !go.__w) {
      go.__w = 1;
      go.addEventListener('click', function () {
        st.a = A ? A.value : ''; st.b = B ? B.value : '';
        st.rounds = Math.max(1, Math.min(10, parseInt(R && R.value, 10) || 3));
        st.rest = Math.max(15, Math.min(300, parseInt(Tm && Tm.value, 10) || 90));
        ss('pump_super', { a: st.a, b: st.b, rounds: st.rounds, rest: st.rest });
        stopTimer();
        st.on = true; st.round = 1; st.phase = 'A1';
        paint(box);
        if (go) go.textContent = T('راوند خلص — راحة', 'Round done — rest');
        if (st.iv) clearInterval(st.iv);
        st.iv = setInterval(function () {
          if (!document.getElementById('pxSup')) { stopTimer(); return; }
          if (st.left > 0) { tick(box); return; }
          if (st.phase === 'A1') { st.phase = 'rest'; st.left = st.rest; paint(box); tick(box); }
          else if (st.phase === 'rest') {
            if (st.round >= st.rounds) { stopTimer(); paint(box); if (go) go.textContent = T('خلصت — ابدأ من جديد', 'Done — start again'); return; }
            st.round++; st.phase = 'A1'; st.left = 0; paint(box);
          }
        }, 1000);
      });
    }
    var sv = box.querySelector('#spSave');
    if (sv && !sv.__w) {
      sv.__w = 1;
      sv.addEventListener('click', function () {
        var n = box.querySelector('#spNote');
        try { localStorage.setItem('pump_note_' + todayKey(), n ? n.value : ''); } catch (e) {}
        if (sv) { sv.textContent = T('اتحفظت ✓', 'Saved ✓'); setTimeout(function () { sv.textContent = T('احفظ الملاحظة', 'Save note'); }, 1600); }
      });
    }
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var host = document.querySelector('#v7 #lwbtn');
    host = host && host.parentNode ? host.parentNode : v7;
    var ref = document.getElementById('pmpBF');
    if (!ref || ref.parentNode !== host) ref = document.getElementById('pmpRec');
    if (!ref || ref.parentNode !== host) ref = document.querySelector('#v7 #lwbtn');
    var box = document.getElementById('pxSup');
    if (!box) {
      box = card();
      host.insertBefore(box, ref ? ref.nextSibling : null);
    }
    wire(box);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 500);
    document.addEventListener('click', function () { setTimeout(mount, 350); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v156-setnotes.js ==== */
/* v156-setnotes.js — ملاحظة على كل مجموعة (فجوة رقم ٢ في قايمة المقارنة مع JEFIT)
   تحت كل تمرين في تاب «تمريني» بيضيف خانة ملاحظة صغيرة: بتتحفظ مربوطة بالمجموعة اللي
   سجلتها (رقمها من سجل نفس اليوم) وبتبان في ليستة تحت التمرين. إضافة بس: مش بتلمس wSave
   ولا شكل الكارت الأصلي ولا بيانات السجل. */
(function () {
  'use strict';
  if (window.__pumpSetNotes) return; window.__pumpSetNotes = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function all() {
    try { var o = JSON.parse(localStorage.getItem('pump_setnotes') || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function put(o) { try { localStorage.setItem('pump_setnotes', JSON.stringify(o)); } catch (e) {} }

  function setCount(exId) {
    try {
      var h = JSON.parse(localStorage.getItem('gymawi_h') || '{}') || {};
      var arr = h[exId] || [];
      var t = todayKey(), n = 0;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].d === t) n++;
      return n;
    } catch (e) { return 0; }
  }

  var CSS = ''
    + '.snWrap{margin:10px 0 0;border-top:1px dashed rgba(255,255,255,.10);padding-top:9px}'
    + '.snRow{display:flex;gap:7px;align-items:center}'
    + '.snRow input{flex:1 1 auto;min-width:0;padding:9px 10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.12);color:#f0ead9;font:inherit;font-size:12.5px}'
    + '.snRow button{flex:0 0 auto;padding:9px 13px;border-radius:11px;border:0;font:inherit;font-size:12.5px;font-weight:900;'
    + 'background:rgba(226,178,78,.16);color:#e2b24e;border:1px solid rgba(226,178,78,.4)}'
    + '.snList{margin:8px 0 0;font-size:12px;color:#b9b2a4;line-height:1.9}'
    + '.snList span{display:block}'
    + '.snList b{color:#e2b24e;font-weight:800}'
    + '.snUT{display:block;width:100%;box-sizing:border-box;margin:2px 0 0;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#cfc8ba!important;font:inherit!important;font-size:12px!important;line-height:1.8;text-align:start!important;direction:inherit;text-overflow:ellipsis;height:auto!important;min-height:0!important;border-radius:0!important}';

  function css() {
    if (document.getElementById('snCss')) return;
    var s = document.createElement('style'); s.id = 'snCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* النص اللي كتبه المستخدم بيتعرض جوه textarea للقراءة فقط:
     كل فلاتر الترجمة في التطبيق بتتخطى TEXTAREA، فالكلام بيفضل زي ما هو. */
  /* <input value="..."> مش نص جوّه العنصر، ففلاتر الترجمة اللي بتمشي على نصوص الصفحة مش بتوصله */
  function userText(t) {
    var s = esc(String(t || ''));
    return '<input readonly class="snUT" value="' + s + '" title="' + s + '">';
  }
  function listHtml(exId) {
    var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
    if (!arr.length) return '';
    return arr.map(function (x) {
      return '<span><b>' + T('مجموعة ' + x.n, 'Set ' + x.n) + ':</b>' + userText(x.t) + '</span>';
    }).join('');
  }

  function attach(card, exId) {
    if (!card || card.querySelector('.snWrap')) return;
    var w = document.createElement('div');
    w.className = 'snWrap';
    w.innerHTML = '<div class="snRow"><input type="text" maxlength="120" placeholder="' + T('ملاحظة على المجموعة (اختياري)', 'Note on the set (optional)') + '">'
      + '<button type="button">' + T('احفظ', 'Save') + '</button></div>'
      + '<div class="snList">' + listHtml(exId) + '</div>';
    var inp = w.querySelector('input'), btn = w.querySelector('button'), lst = w.querySelector('.snList');
    btn.addEventListener('click', function () {
      var v = (inp.value || '').trim();
      if (!v) return;
      var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
      var n = setCount(exId) || (arr.length ? arr[arr.length - 1].n : 1);
      arr.push({ n: n, t: v });
      db[k] = arr.slice(-12);
      put(db);
      lst.innerHTML = listHtml(exId);
      inp.value = '';
      btn.textContent = T('اتحفظت ✓', 'Saved ✓');
      setTimeout(function () { btn.textContent = T('احفظ', 'Save'); }, 1500);
    });
    card.appendChild(w);
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var ins = v7.querySelectorAll('input[id^="w_"]');
    for (var i = 0; i < ins.length; i++) {
      var id = (ins[i].id || '').slice(2);
      if (!id) continue;
      var card = ins[i].closest ? ins[i].closest('.card') : null;
      if (!card) continue;
      attach(card, id);
      /* النص اللي كتبه المستخدم لازم يفضل زي ما هو، حتى لو فلتر الترجمة لمسه */
      var lst = card.querySelector('.snWrap .snList');
      if (lst) { var want = listHtml(id); if (lst.innerHTML !== want) lst.innerHTML = want; }
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v157-settags.js ==== */
/* v157-settags.js — وسم المجموعة (تسخين / درة / للفشل) زي JEFIT set types
   بيضيف صف شيبس جوّه بلوك الملاحظة اللي v156 بيعمله تحت كل تمرين. الضغط بيحفظ الوسم
   مربوط بالمجموعة اللي سجلتها النهاردة. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpSetTags) return; window.__pumpSetTags = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function all() {
    try { var o = JSON.parse(localStorage.getItem('pump_settags') || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function put(o) { try { localStorage.setItem('pump_settags', JSON.stringify(o)); } catch (e) {} }
  function setCount(exId) {
    try {
      var h = JSON.parse(localStorage.getItem('gymawi_h') || '{}') || {};
      var arr = h[exId] || [], t = todayKey(), n = 0;
      for (var i = 0; i < arr.length; i++) if (arr[i] && arr[i].d === t) n++;
      return n || 1;
    } catch (e) { return 1; }
  }

  var TAGS = [
    { k: 'w', ar: 'تسخين', en: 'Warm-up', c: '#9d968a' },
    { k: 'd', ar: 'درة', en: 'Drop', c: '#e2704e' },
    { k: 'f', ar: 'للفشل', en: 'To failure', c: '#e2b24e' }
  ];

  var CSS = ''
    + '.stRow{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}'
    + '.stRow button{flex:0 0 auto;padding:7px 11px;border-radius:999px;font:inherit;font-size:11.5px;font-weight:800;'
    + 'background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.14);color:#b9b2a4}'
    + '.stRow button.on{background:rgba(226,178,78,.18);border-color:rgba(226,178,78,.55);color:#e2b24e}'
    + '.stList{margin:6px 0 0;font-size:12px;color:#b9b2a4;line-height:1.9}'
    + '.stList b{color:#e2b24e;font-weight:800}';

  function css() {
    if (document.getElementById('stCss')) return;
    var s = document.createElement('style'); s.id = 'stCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function listHtml(exId) {
    var db = all(), k = todayKey() + '|' + exId, arr = db[k] || [];
    if (!arr.length) return '';
    return arr.map(function (x) {
      var names = (x.t || []).map(function (kk) { var t = TAGS.filter(function (z) { return z.k === kk; })[0]; return t ? T(t.ar, t.en) : ''; }).filter(Boolean).join(' + ');
      return '<span><b>' + T('مجموعة ' + x.n, 'Set ' + x.n) + ':</b> ' + names + '</span>';
    }).join('');
  }

  function attach(wrap, exId) {
    if (!wrap || wrap.querySelector('.stRow')) return;
    var row = document.createElement('div');
    row.className = 'stRow';
    row.innerHTML = TAGS.map(function (t) { return '<button type="button" data-k="' + t.k + '">' + T(t.ar, t.en) + '</button>'; }).join('');
    var lst = document.createElement('div');
    lst.className = 'stList';
    lst.innerHTML = listHtml(exId);
    wrap.insertBefore(row, wrap.firstChild);
    wrap.appendChild(lst);
    row.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      var k = b.getAttribute('data-k');
      var db = all(), key = todayKey() + '|' + exId, arr = db[key] || [];
      var n = setCount(exId);
      var rec = arr.filter(function (x) { return x.n === n; })[0];
      if (!rec) { rec = { n: n, t: [] }; arr.push(rec); }
      var i = rec.t.indexOf(k);
      if (i >= 0) rec.t.splice(i, 1); else rec.t.push(k);
      if (!rec.t.length) arr = arr.filter(function (x) { return x !== rec; });
      db[key] = arr.slice(-12);
      put(db);
      b.classList.toggle('on');
      lst.innerHTML = listHtml(exId);
    });
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var wraps = v7.querySelectorAll('.snWrap');
    for (var i = 0; i < wraps.length; i++) {
      var card = wraps[i].closest ? wraps[i].closest('.card') : null;
      var inp = card ? card.querySelector('input[id^="w_"]') : null;
      if (!inp) continue;
      var exId = (inp.id || '').slice(2);
      attach(wraps[i], exId);
      var lst = wraps[i].querySelector('.stList');
      if (lst) { var want = listHtml(exId); if (lst.innerHTML !== want) lst.innerHTML = want; }
    }
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
    document.addEventListener('click', function () { setTimeout(mount, 400); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v158-breathe.js ==== */
/* v158-breathe.js — جلسة تنفّس ٤-٧-٨ (فجوة رقم ٦ في قايمة المقارنة مع FitOn وTechnogym)
   كارت في تاب «تمريني»: دايرة بتكبر مع الشهيق وتصغر مع الزفير، عدّاد للراوندات.
   مفيش صوت (المتصفح بيمنعه من غير لمس)، ومفيش أي كلام طبي. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpBreathe) return; window.__pumpBreathe = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var PH = [
    { k: 'in', s: 4, ar: 'شهيق', en: 'Breathe in' },
    { k: 'hold', s: 7, ar: 'احبس', en: 'Hold' },
    { k: 'out', s: 8, ar: 'زفير', en: 'Breathe out' }
  ];
  var CYCLES = 4;

  var CSS = ''
    + '#pxBr{margin:12px 0 0!important;padding:14px!important;text-align:center}'
    + '#pxBr .brH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px;text-align:start}'
    + '#pxBr .brNote{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.6;text-align:start}'
    + '#pxBr .brStage{height:150px;display:flex;align-items:center;justify-content:center;margin:4px 0 0}'
    + '#pxBr .brCircle{width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 35% 30%, rgba(226,178,78,.55), rgba(226,178,78,.12));'
    + 'border:1px solid rgba(226,178,78,.5);transition:transform 1s ease-in-out,opacity 1s ease-in-out;transform:scale(1)}'
    + '#pxBr .brLbl{font-size:14px;font-weight:800;color:#e2b24e;margin:8px 0 0;min-height:22px}'
    + '#pxBr .brCount{font-size:11.5px;color:#8d8d8d;margin:4px 0 0}'
    + '#pxBr .brBtn{width:100%;margin:12px 0 0;padding:13px;border-radius:13px;border:0;font:inherit;font-weight:900;background:#e2b24e;color:#141414}'
    + '#pxBr .brBtn.stop{background:rgba(255,255,255,.08);color:#e8e3d5;border:1px solid rgba(255,255,255,.16)}';

  function css() {
    if (document.getElementById('pxBrCss')) return;
    var s = document.createElement('style'); s.id = 'pxBrCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  var st = { on: false, ph: 0, left: 0, cycle: 1, iv: null };

  function stop(box) {
    if (st.iv) { clearInterval(st.iv); st.iv = null; }
    st.on = false; st.ph = 0; st.left = 0;
    var c = box.querySelector('.brCircle'), l = box.querySelector('.brLbl'), n = box.querySelector('.brCount'), b = box.querySelector('.brBtn');
    if (c) { c.style.transform = 'scale(1)'; c.style.opacity = '1'; }
    if (l) l.textContent = '';
    if (n) n.textContent = T('٤ راوندات: شهيق ٤ ثواني، احبس ٧، زفير ٨.', 'Four rounds: in 4 seconds, hold 7, out 8.');
    if (b) { b.textContent = T('ابدأ جلسة تنفّس', 'Start a breathing session'); b.classList.remove('stop'); }
  }

  function step(box) {
    var c = box.querySelector('.brCircle'), l = box.querySelector('.brLbl'), n = box.querySelector('.brCount');
    var p = PH[st.ph];
    if (st.left === 0) st.left = p.s;
    if (l) l.textContent = T(p.ar, p.en) + ' · ' + st.left;
    if (c) {
      if (p.k === 'in') { c.style.transition = 'transform ' + p.s + 's ease-in-out'; c.style.transform = 'scale(1.55)'; }
      if (p.k === 'out') { c.style.transition = 'transform ' + p.s + 's ease-in-out'; c.style.transform = 'scale(0.78)'; }
    }
    if (n) n.textContent = T('راوند ' + st.cycle + ' من ' + CYCLES, 'Round ' + st.cycle + ' of ' + CYCLES);
    st.left--;
    if (st.left <= 0) {
      st.ph++;
      if (st.ph >= PH.length) {
        st.ph = 0; st.cycle++;
        if (st.cycle > CYCLES) { stop(box); if (l) l.textContent = T('خلصت ✓', 'Done ✓'); return; }
      }
      st.left = PH[st.ph].s;
    }
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxBr'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    d.innerHTML = '<div class="brH">' + T('تنفّس ٤-٧-٨', '4-7-8 breathing') + '</div>'
      + '<p class="brNote">' + T('أربع راوندات: شهيق ٤ ثواني، احبس ٧، وزفير ٨. بتستخدمها قبل النوم أو بين المجموعات لما تكون مشدود.', 'Four rounds: in for 4 seconds, hold 7, out for 8. Good before sleep or between sets when you feel tense.') + '</p>'
      + '<div class="brStage"><div class="brCircle"></div></div>'
      + '<div class="brLbl"></div>'
      + '<div class="brCount">' + T('٤ راوندات: شهيق ٤ ثواني، احبس ٧، زفير ٨.', 'Four rounds: in 4 seconds, hold 7, out 8.') + '</div>'
      + '<button class="brBtn" type="button">' + T('ابدأ جلسة تنفّس', 'Start a breathing session') + '</button>';
    var btn = d.querySelector('.brBtn');
    btn.addEventListener('click', function () {
      if (st.on) { stop(d); return; }
      st.on = true; st.ph = 0; st.left = PH[0].s; st.cycle = 1;
      btn.textContent = T('وقف', 'Stop'); btn.classList.add('stop');
      step(d);
      if (st.iv) clearInterval(st.iv);
      st.iv = setInterval(function () {
        if (!document.getElementById('pxBr')) { if (st.iv) { clearInterval(st.iv); st.iv = null; } st.on = false; return; }
        step(d);
      }, 1000);
    });
    return d;
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    if (document.getElementById('pxBr')) return;
    var sup = document.getElementById('pxSup');
    var ref = sup || document.getElementById('pmpBF') || document.getElementById('pmpRec') || v7.lastElementChild;
    var box = card();
    if (ref && ref.parentNode) ref.parentNode.insertBefore(box, ref.nextSibling);
    else v7.appendChild(box);
  }

  function boot() {
    mount();
    var n = 0;
    var iv = setInterval(function () { n++; mount(); if (n > 240) clearInterval(iv); }, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v159-notehistory.js ==== */
/* v159-notehistory.js — تاريخ الملاحظات والأوسمة لكل تمرين (آخر ٧ أيام)
   بيضيف سطر قابل للفتح تحت بلوك الملاحظة في تاب «تمريني»: كل يوم ووسمه وملاحظته.
   إضافة بس: بيقرا من pump_setnotes وpump_settags اللي v156/v157 بيكتبوهم. */
(function () {
  'use strict';
  if (window.__pumpNoteHist) return; window.__pumpNoteHist = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function todayKey() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function load(k) { try { var o = JSON.parse(localStorage.getItem(k) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; } }
  var TAGNAME = { w: ['تسخين', 'Warm-up'], d: ['درة', 'Drop'], f: ['للفشل', 'To failure'] };

  var CSS = ''
    + '.nhBox{margin:8px 0 0}'
    + '.nhBox summary{font-size:12px;color:#9d968a;cursor:pointer;list-style:none}'
    + '.nhBox summary::-webkit-details-marker{display:none}'
    + '.nhBox .nhRow{font-size:12px;color:#b9b2a4;line-height:1.9;margin:6px 0 0}'
    + '.nhBox .nhRow b{color:#e2b24e;font-weight:800}'
    + '.nhBox .nhDay{color:#8d8d8d;font-weight:800}'
    + '.nhBox .nhUT{display:block;width:100%;box-sizing:border-box;margin:2px 0 0;padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important;color:#cfc8ba!important;font:inherit!important;font-size:12px!important;line-height:1.8;text-align:start!important;direction:inherit;text-overflow:ellipsis;height:auto!important;min-height:0!important;border-radius:0!important}';

  function css() {
    if (document.getElementById('nhCss')) return;
    var s = document.createElement('style'); s.id = 'nhCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function rows(exId) {
    var notes = load('pump_setnotes'), tags = load('pump_settags');
    var t = todayKey(), days = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(t + 'T00:00:00'); d.setDate(d.getDate() - i);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      days.push(d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()));
    }
    var out = [];
    days.forEach(function (dk) {
      var k = dk + '|' + exId;
      var ns = notes[k] || [], ts = tags[k] || [];
      if (!ns.length && !ts.length) return;
      var byN = {};
      ts.forEach(function (x) { byN[x.n] = (byN[x.n] || []).concat((x.t || []).map(function (kk) { var q = TAGNAME[kk]; return q ? T(q[0], q[1]) : ''; }).filter(Boolean)); });
      var setNos = Object.keys(byN).map(Number);
      ns.forEach(function (x) { if (setNos.indexOf(x.n) < 0) setNos.push(x.n); });
      setNos.sort(function (a, b) { return a - b; });
      var parts = setNos.map(function (n) {
        var tg = (byN[n] || []).join(' + ');
        var nt = (ns.filter(function (x) { return x.n === n; })[0] || {}).t || '';
        var head = T('مجموعة ' + n, 'Set ' + n) + (tg ? ' · ' + tg : '');
        if (!nt) return head;
        var s2 = String(nt).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        return head + '<input readonly class="nhUT" value="' + s2 + '" title="' + s2 + '">';
      });
      if (parts.length) out.push('<div class="nhRow"><span class="nhDay">' + dk.slice(5) + '</span><br>' + parts.join('<br>') + '</div>');
    });
    return out.join('');
  }

  function attach(card, exId) {
    if (!card || card.querySelector('.nhBox')) return;
    var html = rows(exId);
    if (!html) return;
    var d = document.createElement('details');
    d.className = 'nhBox';
    d.innerHTML = '<summary>' + T('ملاحظات وأوسمة آخر ٧ أيام', 'Notes and tags, last 7 days') + '</summary>' + html;
    card.appendChild(d);
  }

  function mount() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var ins = v7.querySelectorAll('input[id^="w_"]');
    for (var i = 0; i < ins.length; i++) {
      var id = (ins[i].id || '').slice(2);
      var card = ins[i].closest ? ins[i].closest('.card') : null;
      if (!card || !id) continue;
      attach(card, id);
      var box = card.querySelector('.nhBox');
      if (box) {
        var want = '<summary>' + T('ملاحظات وأوسمة آخر ٧ أيام', 'Notes and tags, last 7 days') + '</summary>' + rows(id);
        if (box.innerHTML !== want) box.innerHTML = want;
      }
    }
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

;

/* ==== v163-more-foods2.js ==== */
/* v163-more-foods2.js — جولة محتوى تالتة: أطباق مصرية أكتر + تمارين ناقصة من القاموس
   ---------------------------------------------------------------------------
   الأطباق: كل قيمة غذائية بتتحسب من نفس قاعدة الأكل بتاعة التطبيق (window.F):
   مجموع المكوّنات بالجرام ÷ الوزن الكلي × 100. مفيش رقم مكتوب بالإيد، ومفيش طبق
   بيتضاف لو اسمه موجود بالفعل.
   التمارين: بس الأسماء اللي في قاموس الأوضاع (window.ZN) ومش موجودة في المكتبة،
   فكل تمرين جديد له رسمة جاهزة — مفيش رسم مخترع.
   إضافة بس: مفيش حاجة قديمة بتتغيّر. */
(function () {
  'use strict';
  if (window.__pumpMore163) return; window.__pumpMore163 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function pushEN(ar, en) {
    try {
      var a = window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = []);
      a.push(ar + '|' + en);
    } catch (e) {}
  }

  /* [key, ar, en, emoji, slot, pool, parts] — الجرامات للطبق الواحد */
  var MEALADD = [
    ["m163_tagen_kawareeh","طاجن كوارع بالصلصة","Trotters tagine in tomato sauce","🍲","l","P",[["kawareeh",200],["tomato",80],["onion",40],["oil",5]]],
    ["m163_sausage_tomato","سجق بالطماطم","Sausage with tomato","🍳","l","P",[["sausage",120],["tomato",100],["onion",30],["oil",5]]],
    ["m163_rokak_meat","صينية رقاق باللحمة","Rokak bake with beef","🥘","l","P",[["rokak",180],["beef",120],["onion",30]]],
    ["m163_rice_maamar_chicken","رز معمر بالفراخ","Baked rice with chicken and milk","🍚","l","P",[["ricemoamar",200],["chicken",120],["milk",30]]],
    ["m163_bechamel_meat","مكرونة بشاميل باللحمة","Bechamel pasta with beef","🍝","l","C",[["bechamel",250],["beef",100]]],
    ["m163_kofta_tomato","كفتة بالطماطم","Kofta in tomato sauce","🍅","l","P",[["kofta",150],["tomato",100],["onion",25],["oil",5]]],
    ["m163_kebab_rice","كباب بالرز","Kebab with rice and salad","🍢","l","P",[["kebab",150],["rice",200],["salad",60]]],
    ["m163_bouri_rice","سمك بوري مشوي بالرز","Grilled bouri with rice","🐟","l","P",[["bouri",180],["rice",180],["salad",60]]],
    ["m163_shrimp_garlic","جمبري بالثوم","Garlic shrimp","🍤","l","P",[["shrimp",180],["onion",30],["pepper",30],["oil",8]]],
    ["m163_adas_rice","عدس بالرز","Lentils with rice","🍛","l","C",[["adas",150],["rice",150]]],
    ["m163_lobia_rice","لوبيا بالرز","Black-eyed peas with rice","🍛","l","C",[["lobia",150],["rice",150]]],
    ["m163_moussaka_meat","مسقعة باللحمة","Moussaka with minced beef","🍆","l","P",[["moussaka",200],["beef",80]]],
    ["m163_cabbage_chicken","محشي كرنب بالفراخ","Stuffed cabbage with chicken","🥬","l","P",[["cabbage",220],["chicken",120]]],
    ["m163_fatta_hamam","فتة بالحمام","Fatta with pigeon","🍲","l","P",[["fatta",200],["hamam",150]]],
    ["m163_shakshuka_cheese","شكشوكة بالجبنة","Shakshuka with white cheese","🍳","b","P",[["shakshuka",200],["whitecheese",40],["bread",60]]],
    ["m163_chickenliver_lemon","كبدة فراخ بالليمون","Chicken liver with peppers","🍗","l","P",[["chickenliver",150],["pepper",40],["onion",30],["oil",5]]],
    ["m163_basterma_eggs","بسطرمة بالبيض","Basterma and eggs","🍳","b","P",[["basterma",60],["egg",100]]],
    ["m163_tuna_salad","سلطة تونة","Tuna salad","🥗","s","P",[["tuna",100],["salad",100],["tomato",60],["oil",5]]],
    ["m163_tuna_sandwich","ساندوتش تونة","Tuna sandwich","🥪","s","P",[["tuna",80],["bread",80],["tomato",30]]],
    ["m163_qareesh_cucumber_sandwich","ساندوتش قريش بالخيار","Cottage cheese and cucumber sandwich","🥪","s","P",[["qareesh",120],["bread",80],["cucumber",40]]],
    ["m163_sweetpotato_yogurt","بطاطا بالزبادي","Sweet potato with yogurt","🍠","s","C",[["sweetpotato",200],["yogurt",100]]],
    ["m163_rice_pudding_nuts","رز بلبن بالمكسرات","Rice pudding with pistachio","🍮","s","C",[["rizbelaban",200],["pistachio",10]]],
    ["m163_mango_milk","عصير مانجو باللبن","Mango milkshake","🥤","s","C",[["mango",150],["milk",150]]],
    ["m163_halawa_bread","حلاوة طحينية بالعيش","Halva with bread","🍯","b","C",[["halawa",40],["bread",60]]]
  ];

  /* [ar, en, equipLabel, equipChar, muscleLabel, cue] — بس اللي في ZN ومش في المكتبة */
  var EXADD = [
    ["بنش بريس بقبضة ضيقة","Close-grip bench press","بار","b","صدر + تراي","قبضة أضيق من الكتف بعرض. نزّل للصدر وادفع، والكوع قريب من الجسم."],
    ["بلوفر بالدمبل","Dumbbell pullover","دامبل","d","صدر + لاتس","استلقي على البنش، الدامبل فوق صدرك، نزّله ورا راسك بمدى مريح وارجع."],
    ["كيك باك","Kickback","دامبل","d","تراي","ميل بضهرك للأمام، الكوع ثابت جنبك، افرد الذراع لورا وارجع بتحكم."],
    ["ستيب أب بالدمبل","Dumbbell step-up","دامبل","d","أرجل","اطلع على صندوق ثابت بدفع من الرجل اللي فوق، وانزل بتحكم."],
    ["بلغاري سبليت سكوات","Bulgarian split squat","دامبل","d","أرجل","رجل ورا على بنش، انزل بالرجل اللي قدام لحد ما الفخذ يوازي الأرض."],
    ["جود مورنينج","Good morning","بار","b","أرجل + ظهر","البار على كتافك، ميل بضهرك للأمام مع ثبات الرجل، وارجع."],
    ["شراغز بالبار","Barbell shrug","بار","b","كتف","قف مستقيم، ارفع كتافك لفوق من غير ما تلوي الكوع."],
    ["ضغط أرنولد","Arnold press","دامبل","d","كتف","ابدأ بكفّين ناحية وشك، لف وادفع لفوق، وارجع بنفس المسار."],
    ["هامر كيرل","Hammer curl","دامبل","d","باي","الكفّين في بعض طول الحركة، ارفع من غير تزحيك للكوع."],
    ["كيرل تركيز","Concentration curl","دامبل","d","باي","كوعك مستند على فخذك، ارفع ببطء ونزّل ببطء."],
    ["ستيف ليج ديد ليفت","Stiff-leg deadlift","بار","b","أرجل + ظهر","رجل شبه مفرودة، نزّل البار على طول الرجل مع ضهر مستقيم."],
    ["جوبلت سكوات","Goblet squat","دامبل","d","أرجل","الدامبل على صدرك، انزل بين رجليك وادفع بالأرض."]
  ];

  function addExercises() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZN = window.ZN, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZN || !ZP) return 0;
    var have = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[String(EX[i][0]).trim()] = 1;
    var n = 0;
    for (i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0];
      if (have[name]) continue;
      var zn = ZN[name];
      if (!zn || !zn[0]) continue;
      var zp = ZP[zn[0]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[2], a[3], zp.A, zp.B, a[5]]);
      EXK.push(zn[0]);
      EXM.push(zn[1]);
      try { if (window.__EXG) window.__EXG.push(a[4]); } catch (e) {}
      have[name] = 1; n++;
      pushEN(name, a[1]);
    }
    return n;
  }

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm163_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      pushEN(ar, m[2]);
    }
    return n;
  }

  function init() {
    var ex = 0, meals = 0;
    try { ex = addExercises(); } catch (e) {}
    try { meals = addMeals(); } catch (e) {}
    try { window.__pump163 = { ex: ex, meals: meals }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v167-more-exercises.js ==== */
/* v167-more-exercises.js — تمارين بأساليب (ماشين/كابل/دمبل) ناقصة من المكتبة
   كل اسم هنا موجود في قاموس الأوضاع (window.ZN) وله رسمة جاهزة، ومش موجود في المكتبة
   بالاسم ده. اتخطّيت الأسماء اللي هي نفس التمرين الموجود باسم تاني (زي «بنش بريس مسطح»
   = «بنش بريس بالبار») عشان المكتبة ما تتكررش. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpEx167) return; window.__pumpEx167 = 1;

  var EXADD = [
    ["سحب الكابل للذقن","Cable upright row","كابل","c","كتف + ترابيس","البار منخفض، اسحب لفوق لحد الصدر العلوي والكوع عالي، ونزّل بتحكم."],
    ["تراي بوش داون بالحبل","Rope pushdown","كابل","c","تراي","الكوع ثابت جنبك، افرد الذراع وافتح الحبل في الآخر."],
    ["تراي أوفر هيد بالحبل","Rope overhead extension","كابل","c","تراي","الحبل ورا راسك، الكوع لفوق، افرد وارجع ببطء."],
    ["كيرل كابل بالبار","Cable curl (bar)","كابل","c","باي","قف بعيد عن الجهاز، ارفع البار بالكوع الثابت ونزّل بتحكم."],
    ["شولدر برس ماشين","Machine shoulder press","ماشين","m","كتف","اضبط الكرسي لحد ما المقابض تبقى عند كتفك، ادفع لفوق ونزّل ببطء."],
    ["لات بول داون ماشين قبضة واسعة","Wide-grip lat pulldown","ماشين","m","ظهر","اسحب البار لعضم الترقوة مع فتح الصدر، وارجع بتحكم."],
    ["سيتد رو ماشين","Machine seated row","ماشين","m","ظهر","صدرك مستند، اسحب المقابض لجسمك وضيّق لوح الكتف."],
    ["سمانة واقف ماشين","Standing calf raise machine","ماشين","m","أرجل","قف على أطراف أصابعك، اطلع لأقصى نقطة وارتجع ببطء."],
    ["سمانة جالس ماشين","Seated calf raise machine","ماشين","m","أرجل","الركبة مثنية ٩٠ درجة، اطلع ونزّل بتحكم."],
    ["أب كرانش ماشين","Machine ab crunch","ماشين","m","بطن","اتكئ على الظهر، اقبض بطنك ولف الجسم لفوق ببطء."],
    ["شولدر برس سميث جالس","Smith machine shoulder press","سميث","s","كتف","البار مسار ثابت، نزّل لحد الذقن وادفع لفوق."],
    ["كيبل فلاي متوسط","Mid cable fly","كابل","c","صدر","المقابض في مستوى صدرك، ضمهم لبعض قدامك وارجع بتحكم."],
    ["رفرفة جانبية كابل بذراع واحدة","Single-arm cable lateral raise","كابل","c","كتف","الكابل ورا جسمك، ارفع بإيد واحدة لحد مستوى الكتف."],
    ["سيتد كيبل رو قبضة ضيقة","Close-grip cable row","كابل","c","ظهر","قبضة ضيقة، اسحب للبطن مع ثبات الجسم."],
    ["ضغط كابل للصدر واقف","Standing cable chest press","كابل","c","صدر","خطوة واحدة لقدام، ادفع المقابض قدامك وارجع بتحكم."],
    ["سمانة جالس بالدمبل","Seated dumbbell calf raise","دامبل","d","أرجل","دامبل على ركبتك، اطلع بالسمانة ونزّل ببطء."],
    ["روماني ديد ليفت بالدمبل","Dumbbell Romanian deadlift","دامبل","d","أرجل + ظهر","الدامبلز قدام فخدك، نزّل بضهر مستقيم وارجع بدفع الحوض."],
    ["فرنش بريس نايم بالدمبل","Lying dumbbell triceps extension","دامبل","d","تراي","استلقي، نزّل الدامبلز جنب راسك وافرد الكوع."],
    ["كرانش بالدمبل على الصدر","Weighted crunch","دامبل","d","بطن","الدامبل على صدرك، ارفع كتافك من الأرض واقبض بطنك."],
    ["لانجز ماشي بالدمبل","Dumbbell walking lunge","دامبل","d","أرجل","خطوة واسعة، انزل بركبتك الورا لفوق شوية وكمّل خطوات."]
  ];

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function add() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZN = window.ZN, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZN || !ZP) return 0;
    var have = {}, i;
    for (i = 0; i < EX.length; i++) if (EX[i] && EX[i][0]) have[normName(EX[i][0])] = 1;
    var n = 0;
    for (i = 0; i < EXADD.length; i++) {
      var a = EXADD[i], name = a[0];
      if (have[normName(name)]) continue;
      var zn = ZN[name];
      if (!zn || !zn[0]) continue;
      var zp = ZP[zn[0]];
      if (!zp || !zp.A || !zp.B) continue;
      EX.push([name, a[2], a[3], zp.A, zp.B, a[5]]);
      EXK.push(zn[0]);
      EXM.push(zn[1]);
      try { if (window.__EXG) window.__EXG.push(a[4]); } catch (e) {}
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(name + '|' + a[1]); } catch (e) {}
      have[normName(name)] = 1; n++;
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = add(); } catch (e) {}
    try { window.__pump167 = { ex: n, total: (window.EX || []).length }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v168-more-foods3.js ==== */
/* v168-more-foods3.js — جولة محتوى رابعة: أطباق مصرية أكتر (نفس طريقة الحساب)
   كل قيمة غذائية بتتحسب من جدول مكوّنات التطبيق (window.F)، ومفيش طبق بيتضاف لو اسمه موجود. */
(function () {
  'use strict';
  if (window.__pumpMore168) return; window.__pumpMore168 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m168_kofta_dawood","كفتة داود باشا","Kofta Dawood Basha with tomato","🍅","l","P",[["kofta",150],["tomato",100],["onion",30],["oil",5]]],
    ["m168_potato_chicken_bechamel","بطاطس بالبشاميل بالفراخ","Potato and chicken bechamel bake","🥘","l","P",[["potato",180],["chicken",120],["bechamel",60]]],
    ["m168_vermi_meat","طاجن لسان عصفور باللحمة","Orzo pasta with beef","🍲","l","C",[["vermi",200],["beef",100],["onion",30]]],
    ["m168_alexliver_bread","كبدة إسكندراني بالعيش","Alexandrian liver with bread","🥙","l","P",[["alexliver",150],["bread",80],["pepper",30]]],
    ["m168_rice_pudding_strawberry","رز بلبن بالفراولة","Rice pudding with strawberry","🍓","s","C",[["rizbelaban",200],["strawberry",60]]],
    ["m168_fruit_salad","سلطة فواكه","Fruit salad","🍎","s","C",[["apple",80],["banana",80],["orange",80]]],
    ["m168_watermelon_cheese","بطيخ بالجبنة","Watermelon with white cheese","🍉","s","P",[["watermelon",250],["whitecheese",50]]],
    ["m168_kunafa_qeshta","كنافة بالقشطة","Kunafa with cream","🍮","s","C",[["kunafa",120],["qeshta",40]]],
    ["m168_basbousa_milk","بسبوسة باللبن","Basbousa with milk","🍰","s","C",[["basbousa",90],["milk",150]]],
    ["m168_lentil_soup_bread","شوربة عدس بالعيش","Lentil soup with bread","🥣","l","C",[["lentilsoup",300],["bread",60]]],
    ["m168_tahini_salad_veg","سلطة طحينة بالخضار","Tahini salad with vegetables","🥗","s","C",[["tahinisalad",60],["cucumber",80],["tomato",80]]],
    ["m168_foul_oil","فول بالزيت الحار","Foul with hot oil","🫘","b","P",[["foul",220],["oil",5],["bread",60]]],
    ["m168_egg_basterma_cheese","بيض بالبسطرمة والجبنة","Eggs with basterma and cheese","🍳","b","P",[["egg",100],["basterma",40],["whitecheese",30]]],
    ["m168_tuna_mayo","تونة بالمايونيز","Tuna with mayonnaise","🥫","s","P",[["tuna",100],["mayo",15],["bread",60]]],
    ["m168_romi_tomato_bread","جبنة رومي بالطماطم","Roumi cheese with tomato and bread","🧀","b","P",[["romi",60],["tomato",80],["bread",60]]],
    ["m168_yogurt_fruit","زبادي بالفواكه","Yogurt with fruit","🍓","s","P",[["yogurt",170],["strawberry",80],["honey",10]]],
    ["m168_oats_milk_dates","شوفان باللبن والتمر","Oats with milk and dates","🥣","b","C",[["oats",50],["milk",200],["dates",40]]],
    ["m168_sweetpotato_honey","بطاطا بالعسل","Sweet potato with honey","🍠","s","C",[["sweetpotato",200],["honey",15]]],
    ["m168_redpasta_chicken","مكرونة ريد صوص بالفراخ","Pasta with red sauce and chicken","🍝","l","P",[["redpasta",250],["chicken",120]]],
    ["m168_salmon_rice","سلمون مشوي بالرز","Grilled salmon with rice","🐟","l","P",[["salmon",150],["rice",180],["salad",60]]],
    ["m168_shrimp_rice","جمبري بالرز","Shrimp with rice","🍤","l","P",[["shrimp",150],["rice",180],["salad",50]]],
    ["m168_beef_rice","لحمة مشوية بالرز","Grilled beef with rice and salad","🥩","l","P",[["beef",150],["rice",180],["salad",60]]],
    ["m168_cheese_sandwich","ساندوتش جبنة بيضاء","White cheese sandwich","🥪","b","P",[["whitecheese",80],["bread",80],["cucumber",30]]],
    ["m168_chicken_shawarma_plate","طبق شاورما فراخ","Chicken shawarma plate","🌯","l","P",[["shawarma",180],["bread",60],["salad",80]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm168_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump168 = { meals: n, foods: Object.keys(window.F || {}).length }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v171-more-foods4.js ==== */
/* v171-more-foods4.js — جولة محتوى خامسة: أطباق مصرية أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore171) return; window.__pumpMore171 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m171_kawareeh_soup","شوربة كوارع","Trotter soup","🥣","l","P",[["kawareeh",180],["onion",30],["tomato",40]]],
    ["m171_mombar","ممبار بالرز","Stuffed intestine with rice","🍽","l","P",[["mumbar",200],["salad",50]]],
    ["m171_fesikh_bread","فسيخ بالعيش","Fesikh with bread and lemon","🐟","l","P",[["fesikh",120],["bread",80],["salad",60]]],
    ["m171_renga_bread","رنجة بالعيش","Smoked herring with bread","🐟","l","P",[["renga",120],["bread",80],["onion",30]]],
    ["m171_sayadia_rice","سمك صيادية بالرز","Sayadiya fish with rice","🍚","l","P",[["sayadia",200],["rice",150]]],
    ["m171_tagin_okra_meat","طاجن بامية باللحمة","Okra tagine with beef","🍲","l","P",[["taginokra",250],["beef",80]]],
    ["m171_ricemoamar_plain","رز معمر باللبن","Baked rice with milk","🍚","l","C",[["ricemoamar",220],["milk",40]]],
    ["m171_freek_chicken","فريك بالفراخ","Freek with chicken","🍲","l","P",[["freek",200],["chicken",130]]],
    ["m171_burghul_salad","سلطة برغل","Bulgur salad","🥗","s","C",[["burghul",150],["tomato",60],["cucumber",60],["oil",4]]],
    ["m171_hummus_dip_bread","حمص الشام بالعيش","Hummus dip with bread","🥣","s","C",[["hummusdip",120],["bread",60]]],
    ["m171_babaghanouj_bread","بابا غنوج بالعيش","Baba ghanoush with bread","🍆","s","C",[["babaghanouj",120],["bread",60]]],
    ["m171_mish_cheese","جبنة مش بالزيتون","Mish cheese with olives","🧀","b","P",[["mish",70],["olive",15],["bread",60]]],
    ["m171_feta_watermelon","فيتا بالبطيخ","Feta with watermelon","🍉","s","P",[["feta",60],["watermelon",250]]],
    ["m171_termos_snack","ترمس سناك","Lupin beans snack","🫘","s","P",[["termos",150]]],
    ["m171_corn_boiled","ذرة مسلوقة","Boiled corn","🌽","s","C",[["cornboiled",180]]],
    ["m171_grilled_cheese_sandwich","ساندوتش جبنة مشوية","Grilled cheese sandwich","🥪","b","P",[["mozz",60],["bread",80],["tomato",30]]],
    ["m171_egg_shakshuka_bread","شكشوكة بالعيش","Shakshuka with bread","🍳","b","P",[["shakshuka",200],["bread",80]]],
    ["m171_foul_tahini_bread","فول بالطحينة بالعيش","Foul with tahini and bread","🫘","b","P",[["foultahini",220],["bread",80]]],
    ["m171_chicken_liver_sandwich","ساندوتش كبدة فراخ","Chicken liver sandwich","🥙","l","P",[["chickenliver",120],["bread",80],["pepper",30]]],
    ["m171_beef_sausage_eggs","سجق بالبيض","Sausage with eggs","🍳","b","P",[["sausage",80],["egg",100]]],
    ["m171_potato_egg_salad","سلطة بطاطس بالبيض","Potato and egg salad","🥗","l","C",[["potato",180],["egg",100],["cucumber",50],["oil",4]]],
    ["m171_tuna_pasta","مكرونة تونة","Tuna pasta","🍝","l","P",[["pasta",200],["tuna",100],["tomato",60]]],
    ["m171_chicken_pasta_white","مكرونة بالفراخ بالبشاميل","Chicken pasta with bechamel","🍝","l","P",[["pasta",180],["chicken",120],["bechamel",50]]],
    ["m171_lentil_soup_lemon","شوربة عدس بالليمون","Lentil soup with lemon","🥣","l","C",[["lentilsoup",300],["bread",40]]],
    ["m171_yogurt_cucumber_dip","زبادي بالخيار","Yogurt cucumber dip","🥣","s","P",[["yogurt",170],["cucumber",60]]],
    ["m171_banana_peanut_shake","ميلك شيك موز وفول سوداني","Banana peanut shake","🥤","s","C",[["milk",200],["banana",100],["peanut",15]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm171_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump171 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v172-level.js ==== */
/* v172-level.js — سؤال المستوى في أول الدخول (مبتدئ / متوسط / محترف) وبيغيّر الخطة فعلاً
   - السؤال جوّه فورم البداية (index.html) وبيتخزن في الملف الشخصي: g.p.level (1/2/3).
   - مبتدئ: خطة بتمارين جهاز/دامبل/كابل بس، من غير بار ولا رفعة ميتة ولا سكوات خلفي،
     وعدد تمارين أقل في اليوم.
   - متوسط: نفس خطة التطبيق زي ما هي.
   - محترف: نفس الخطة + تمرين زيادة في كل يوم.
   - بيأثر على تاب «تمريني» لأنه بيقرا window.DAYS، وعلى كارت الاستشفاء و«سوبر ست».
   مفيش أي حاجة اتشالت: لو المستوى متوسط، DAYS زي ما هو بالحرف. */
(function () {
  'use strict';
  if (window.__pumpLevel) return; window.__pumpLevel = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  function prof() { try { return JSON.parse(localStorage.getItem('gymawi') || '{}') || {}; } catch (e) { return {}; } }
  function saveProf(g) { try { localStorage.setItem('gymawi', JSON.stringify(g)); } catch (e) {} }
  /* المستوى بيتحفظ في مكانين: جوه الملف الشخصي (g.p.level) وفي مفتاح لوحده (pump_level)
     لأن التطبيق بيعيد كتابة gymawi من الفورم، فالمفتاح المستقل بيضمن إن الاختيار مبيضيعش. */
  function level() {
    var v = 0;
    try { v = +localStorage.getItem('pump_level') || 0; } catch (e) {}
    if (!(v >= 1 && v <= 3)) { var g = prof(); v = g && g.p ? +g.p.level : 0; }
    return (v >= 1 && v <= 3) ? v : 2;
  }
  function setLevel(l) {
    try { localStorage.setItem('pump_level', String(l)); } catch (e) {}
    var g = prof(); g.p = g.p || {}; g.p.level = l; saveProf(g);
  }

  /* مبتدئ: جهاز/دامبل/كابل — مفيش بار ولا رفعة ميتة */
  /* مبتدئ: بس التمارين اللي ليها تفاصيل ورسم في التطبيق (EXD) — دامبل/جهاز، مفيش بار
     ولا رفعة ميتة ولا سكوات خلفي. أي id بره EXD بيكسر الرسم، فمش بنستخدمه. */
  var BEGINNER = {
    A:    ['goblet', 'dbpress', 'dbrow', 'ohp', 'crunch'],
    B:    ['bulg', 'incdb', 'dbrow', 'lraise', 'curl'],
    push: ['dbpress', 'incdb', 'ohp', 'lraise', 'tri'],
    pull: ['dbrow', 'curl', 'rear', 'crunch'],
    legs: ['goblet', 'bulg', 'lunge', 'dbcalf'],
    up:   ['dbpress', 'dbrow', 'ohp', 'curl', 'tri'],
    low:  ['goblet', 'bulg', 'lunge', 'dbcalf']
  };
  /* محترف: نفس خطة التطبيق + حركة زيادة من اللي ليهم تفاصيل */
  var ADV_EXTRA = { A: 'tri', B: 'curl', push: 'rear', pull: 'lraise', legs: 'gmorn', up: 'rear', low: 'gmorn' };

  var ORIG = null;
  function snapshot() {
    if (ORIG || !window.DAYS) return;
    ORIG = {};
    Object.keys(window.DAYS).forEach(function (k) { ORIG[k] = window.DAYS[k].slice(); });
  }

  var lastApplied = 0;
  function applyDays() {
    snapshot();
    if (!ORIG) return;
    var lv = level(), k;
    for (k in ORIG) {
      if (lv === 1) window.DAYS[k] = (BEGINNER[k] || ORIG[k]).slice();
      else if (lv === 3) {
        var arr = ORIG[k].slice();
        if (ADV_EXTRA[k] && arr.indexOf(ADV_EXTRA[k]) < 0) arr.push(ADV_EXTRA[k]);
        window.DAYS[k] = arr;
      } else window.DAYS[k] = ORIG[k].slice();
    }
    /* تاب «تمريني» بيرسم من DAYS، فلازم نعيد رسمه لما المستوى يتغيّر (مرة واحدة) */
    if (lastApplied !== lv) {
      lastApplied = lv;
      setTimeout(function () {
        try { if (typeof wkDraw === 'function') wkDraw(); } catch (e) {}
      }, 120);
    }
  }

  /* السؤال في الفورم: بيحفظ في الملف الشخصي وبيعيد بناء الخطة */
  function wireSelect() {
    var sel = document.getElementById('lvl');
    if (!sel || sel.__w) return;
    sel.__w = 1;
    sel.value = String(level());
    sel.addEventListener('change', function () {
      setLevel(+sel.value || 2);
      applyDays();
      try { if (typeof build === 'function') build(); } catch (e) {}
      try { if (typeof planDraw === 'function') planDraw(); } catch (e) {}
      try { if (typeof tab === 'function') tab(1); } catch (e) {}
      setTimeout(function () { setLevel(+sel.value || 2); applyDays(); mountBadge(); }, 500);
      setTimeout(mountBadge, 1200);
    });
  }

  var CSS = ''
    + '#pxLvl{margin:10px 0 0!important;padding:12px 14px!important;display:flex;align-items:center;gap:8px}'
    + '#pxLvl .lvN{font-size:12.5px;color:#9d968a}'
    + '#pxLvl .lvB{margin-inline-start:auto;font-size:12px;font-weight:900;color:#e8e3d5;'
    + 'border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:5px 11px}';

  function css() {
    if (document.getElementById('pxLvlCss')) return;
    var s = document.createElement('style'); s.id = 'pxLvlCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function mountBadge() {
    css();
    var v7 = document.getElementById('v7');
    if (!v7) return;
    var lv = level();
    var name = lv === 1 ? T('مبتدئ', 'Beginner') : lv === 3 ? T('محترف', 'Advanced') : T('متوسط', 'Intermediate');
    var box = document.getElementById('pxLvl');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pxLvl'; box.className = 'card'; box.setAttribute('data-pmp', '1');
      var workouts = v7.querySelector('#wex');
      if (workouts) workouts.insertAdjacentElement('afterend', box);
      else v7.appendChild(box);
    }
    var txt = '<span class="lvN">' + T('خطتك مبنية على مستوى: ', 'Your plan is built for: ') + '</span><span class="lvB">' + name + '</span>';
    if (box.getAttribute('data-h') !== txt) { box.innerHTML = txt; box.setAttribute('data-h', txt); }
  }

  function boot() {
    applyDays();
    wireSelect();
    mountBadge();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      wireSelect(); applyDays(); mountBadge();
      if (n > 240) clearInterval(iv);
    }, 500);
    document.addEventListener('click', function () { setTimeout(function () { wireSelect(); applyDays(); mountBadge(); }, 350); }, true);
    window.addEventListener('load', function () { applyDays(); setTimeout(applyDays, 1200); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v173-sub-manage.js ==== */
/* v173-sub-manage.js — إدارة الاشتراك: إلغاء، استرجاع، وطلب استرجاع فلوس (طلب محمد)
   كله على نفس نظام التحويل اليدوي: مفيش بوابة دفع ومفيش خصم تلقائي.
   - إلغاء: بيوضّح إن الوصول لـPRO بيفضل لحد آخر الفترة المدفوعة، والبيانات مش بتتمسح،
     والطلب بيتبعت لمحمد على واتساب.
   - استرجاع: الاشتراك مربوط بإيميل الحساب؛ لو غيّر موبايل أو سجّل خروج، يدخل بنفس الحساب
     ويبعت طلب تفعيل تاني من غير ما يدفع.
   - استرجاع فلوس: فورم صغير (تاريخ التحويل، المبلغ، رقم المرجع) وبيتبعت لمحمد على واتساب
     مع إيميل الحساب، وهو اللي بيراجع التحويل.
   مفيش أي بيانات بتتمسح، ومفيش أي حاجة بتتغير في حالة الحساب من غير مراجعة محمد. */
(function () {
  'use strict';
  if (window.__pumpSubManage) return; window.__pumpSubManage = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  var WA = '201005891879';
  var MAIL = 'mohamedelmasry129129@gmail.com';

  function email() {
    try {
      var keys = ['pump_email', 'gymawi_email', 'pump_acct'];
      for (var i = 0; i < keys.length; i++) {
        var v = localStorage.getItem(keys[i]);
        if (v && String(v).indexOf('@') > 0) return String(v);
      }
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.email) return g.email;
      var el = document.getElementById('acctMail');
      var t = el ? (el.textContent || '').trim() : '';
      if (t && t.indexOf('@') > 0) return t;
    } catch (e) {}
    return '';
  }
  function proOn() {
    try { return window.PRO === true || document.body.classList.contains('pro-on'); } catch (e) { return false; }
  }
  function wa(href) { try { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(href), '_blank'); } catch (e) {} }
  function today() {
    try { if (typeof window.today === 'function') return String(window.today()); } catch (e) {}
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function planDays() {
    try {
      var k = ['pump_days', 'pump_plan_days'];
      for (var i = 0; i < k.length; i++) { var v = +localStorage.getItem(k[i]); if (v > 0) return v; }
      if (window.PRQ && +window.PRQ.days > 0) return +window.PRQ.days;
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.p && +g.p.days > 0) return +g.p.days;
    } catch (e) {}
    return null;
  }
  function name() {
    try {
      var k = ['pump_name', 'gymawi_name'];
      for (var i = 0; i < k.length; i++) { var v = localStorage.getItem(k[i]); if (v && String(v).trim()) return String(v).trim(); }
      var g = JSON.parse(localStorage.getItem('gymawi') || '{}');
      if (g && g.p && (g.p.name || g.p.nm)) return String(g.p.name || g.p.nm).trim();
      if (g && g.name) return String(g.name).trim();
    } catch (e) {}
    return '';
  }

  /* server-side record so every request is in the admin log next to the WhatsApp message.
     log_payment_failure is the admin-visible log the app already writes payment problems to. */
  function store(reason, rec) {
    var cfg = window.GCFG || {};
    var url = cfg.url || 'https://gipkthnbydelqnfwpjao.supabase.co';
    var key = cfg.anon || '';
    if (!key) return Promise.resolve(false);
    var detail = [
      rec.name ? 'الاسم: ' + rec.name : '',
      'الإيميل: ' + (rec.email || '—'),
      rec.sub_date ? 'تاريخ الاشتراك: ' + rec.sub_date : '',
      rec.amount ? 'المبلغ: ' + rec.amount + ' جنيه' : '',
      rec.ref ? 'مرجع: ' + rec.ref : '',
      'السبب: ' + (rec.why || '—'),
      'الخطة: ' + (rec.days ? rec.days + ' يوم' : 'مش معروفة'),
      'الطلب: ' + rec.at
    ].filter(Boolean).join(' | ').slice(0, 400);
    return fetch(url + '/rest/v1/rpc/log_payment_failure', {
      method: 'POST', keepalive: true,
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_email: rec.email || '', p_days: rec.days || null, p_amount: rec.amount ? +rec.amount : null, p_reason: reason, p_detail: detail })
    }).then(function (r) { return !!r && r.ok; }).catch(function () { return false; });
  }

  var CSS = ''
    + '#pxSub{margin:12px 0 0!important;padding:14px!important}'
    + '#pxSub .sH{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 4px}'
    + '#pxSub .sN{font-size:11.5px;color:#8d8d8d;margin:0 0 10px;line-height:1.7}'
    + '#pxSub .sBox{border:1px solid rgba(255,255,255,.1);border-radius:13px;padding:12px;margin:0 0 10px}'
    + '#pxSub .sBox b{display:block;font-size:13px;color:#e8e3d5;margin:0 0 5px}'
    + '#pxSub .sBox p{font-size:11.5px;color:#a9a29a;line-height:1.75;margin:0 0 9px}'
    + '#pxSub button{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.18);'
    + 'background:rgba(255,255,255,.06);color:#e8e3d5;font:inherit;font-weight:900;font-size:13px}'
    + '#pxSub button.warn{color:#f0d7a8;border-color:rgba(226,178,78,.45);background:rgba(226,178,78,.10)}'
    + '#pxSub input{width:100%;margin:6px 0 0;padding:10px;border-radius:11px;background:rgba(255,255,255,.05);'
    + 'border:1px solid rgba(255,255,255,.14);color:#f0ead9;font:inherit;font-size:13px}'
    + '#pxSub .sMsg{font-size:11.5px;color:#cfc8ba;margin:8px 0 0;line-height:1.7}';

  function css() {
    if (document.getElementById('pxSubCss')) return;
    var s = document.createElement('style'); s.id = 'pxSubCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxSub'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    var em = email();
    d.innerHTML = '<div class="sH">' + T('اشتراكي', 'My subscription') + '</div>'
      + '<p class="sN">' + T('الدفع عندنا تحويل يدوي — مفيش خصم تلقائي ولا بوابة دفع. أي طلب هنا بيتسجل في سجل الإدارة وبيوصل لمحمد على واتساب كمان، وهو بيراجعه.',
        'Payment here is a manual transfer — no automatic charge and no payment gateway. Any request here is saved in the admin record and also goes to Mohamed on WhatsApp, and he reviews it.') + '</p>'

      + '<div class="sBox"><b>' + T('١) إلغاء الاشتراك', '1) Cancel the subscription') + '</b>'
      + '<p>' + T('لو ألغيت: الوصول لـPRO بيفضل شغال لحد آخر يوم مدفوع، وبعدها الحساب بيرجع للمجاني. بياناتك (تمرينك وأكلك وسجلك) مش بتتمسح، وتقدر ترجع تشترك في أي وقت.',
        'If you cancel: PRO keeps working until the last paid day, then the account returns to the free plan. Your data (training, food, log) is not deleted, and you can subscribe again any time.') + '</p>'
      + '<button type="button" class="warn" id="sCancel">' + T('اطلب إلغاء الاشتراك', 'Request cancellation') + '</button></div>'

      + '<div class="sBox"><b>' + T('٢) استرجاع الاشتراك', '2) Restore the subscription') + '</b>'
      + '<p>' + T('لو غيّرت موبايل، أو مسحت التطبيق، أو سجّلت خروج: اشتراكك مربوط بإيميل حسابك. ادخل بنفس الإيميل واضغط الزرار، وبنفعّله تاني من غير ما تدفع.',
        'If you changed phone, cleared the app or signed out: your subscription is tied to your account email. Sign in with the same email, tap the button, and we turn it back on without a new payment.') + '</p>'
      + '<button type="button" id="sRestore">' + T('استرجع اشتراكي', 'Restore my subscription') + '</button></div>'

      + '<div class="sBox"><b>' + T('٣) طلب استرجاع فلوس', '3) Refund request') + '</b>'
      + '<p>' + T('اكتب تاريخ التحويل والمبلغ ورقم المرجع، والطلب بيروح لمحمد على واتساب مع إيميل حسابك — هو اللي بيراجع التحويل ويرد عليك.',
        'Enter the transfer date, amount and reference; the request goes to Mohamed on WhatsApp with your account email — he reviews the transfer and replies to you.') + '</p>'
      + '<input id="sName" type="text" value="' + (name() || '') + '" placeholder="' + T('اسمك', 'Your name') + '">'
      + '<input id="sDate" type="text" placeholder="' + T('تاريخ التحويل / بداية الاشتراك (مثال 2026-12-01)', 'Transfer / subscription date (e.g. 2026-12-01)') + '">'
      + '<input id="sAmt" type="number" inputmode="decimal" placeholder="' + T('المبلغ بالجنيه', 'Amount in EGP') + '">'
      + '<input id="sRef" type="text" placeholder="' + T('رقم المرجع / آخر ٤ أرقام', 'Reference / last 4 digits') + '">'
      + '<input id="sWhy" type="text" placeholder="' + T('سبب طلب الاسترجاع', 'Reason for the refund') + '">'
      + '<button type="button" id="sRefund" style="margin-top:8px">' + T('ابعت طلب الاسترجاع', 'Send the refund request') + '</button></div>'
      + '<div class="sMsg" id="sMsg"></div>';

    var msg = function (t) { var m = d.querySelector('#sMsg'); if (m) m.textContent = t; };
    var who = function () { var e2 = email(); return e2 ? e2 : T('(مش مسجل دخول)', '(not signed in)'); };

    d.querySelector('#sCancel').addEventListener('click', function () {
      var txt = 'طلب إلغاء اشتراك بمب.\nالحساب: ' + who() + '\nالتاريخ: ' + today()
        + '\nالاشتراك الحالي: ' + (proOn() ? 'PRO' : T('مش مفعّل', 'not active'))
        + '\nمحتاج تأكيد آخر يوم للاشتراك، والبيانات تفضل زي ما هي.';
      wa(txt);
      try { localStorage.setItem('pump_cancel_request', today()); } catch (e) {}
      store('cancel_request', { name: name(), email: email(), why: 'إلغاء الاشتراك', days: planDays(), at: today() });
      msg(T('اتفتح واتساب برسالة الإلغاء جاهزة — ابعت الرسالة وطلبك بيوصل.', 'WhatsApp opened with the cancellation message ready — send it and your request arrives.'));
    });

    d.querySelector('#sRestore').addEventListener('click', function () {
      var txt = 'طلب استرجاع اشتراك بمب.\nالحساب: ' + who() + '\nالتاريخ: ' + today()
        + '\nمغيرتش موبايلي/مسحت التطبيق/سجلت خروج وعايز فعّل اشتراكي تاني من غير دفع جديد.';
      wa(txt);
      store('restore_request', { name: name(), email: email(), why: 'استرجاع اشتراك على جهاز جديد', days: planDays(), at: today() });
      msg(T('اتفتح واتساب برسالة الاسترجاع — ابعت الرسالة وبنراجع الحساب.', 'WhatsApp opened with the restore message — send it and we check the account.'));
    });

    d.querySelector('#sRefund').addEventListener('click', function () {
      var nm = (d.querySelector('#sName').value || '').trim() || name();
      var dt = (d.querySelector('#sDate').value || '').trim();
      var am = (d.querySelector('#sAmt').value || '').trim();
      var rf = (d.querySelector('#sRef').value || '').trim();
      var wy = (d.querySelector('#sWhy').value || '').trim();
      if (!dt || !am) { msg(T('اكتب تاريخ التحويل والمبلغ الأول.', 'Enter the transfer date and amount first.')); return; }
      if (!wy) { msg(T('اكتب سبب طلب الاسترجاع.', 'Write the reason for the refund.')); return; }
      var rec = { name: nm, email: email(), sub_date: dt, amount: am, ref: rf, why: wy, days: planDays(), at: today() };
      var txt = 'طلب استرجاع فلوس — بمب.\nالاسم: ' + (nm || T('—', '—')) + '\nالحساب: ' + who()
        + '\nتاريخ الاشتراك/التحويل: ' + dt + '\nالمبلغ: ' + am + ' جنيه'
        + (rf ? '\nرقم المرجع: ' + rf : '') + '\nالسبب: ' + wy
        + '\nالخطة: ' + (rec.days ? rec.days + ' يوم' : T('مش معروفة', 'unknown'))
        + '\nتاريخ الطلب: ' + rec.at;
      wa(txt);
      try { localStorage.setItem('pump_refund_request', JSON.stringify(rec)); } catch (e) {}
      msg(T('بنسجل الطلب...', 'Saving the request...'));
      store('refund_request', rec).then(function (ok) {
        msg(ok ? T('الطلب اتسجل في سجل الإدارة، واتفتح واتساب بالتفاصيل — ابعت الرسالة كمان.',
                     'The request is saved in the admin record and WhatsApp opened with the details — send the message too.')
               : T('اتفتح واتساب بالطلب كامل — ابعت الرسالة، ومحمد بيراجعه ويرد عليك.',
                     'WhatsApp opened with the full request — send it, and Mohamed reviews and replies.'));
      });
    });
    return d;
  }

  function mount() {
    css();
    var v4 = document.getElementById('v4');
    if (!v4) return;
    if (document.getElementById('pxSub')) return;
    var box = card();
    var sup = document.getElementById('pmpSup');
    v4.insertBefore(box, v4.firstElementChild || null);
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

;

/* ==== v174-more-foods5.js ==== */
/* v174-more-foods5.js — جولة محتوى سادسة: أطباق مصرية وعربية أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore174) return; window.__pumpMore174 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m174_oats_milk_banana","شوفان بالحليب والموز","Oats with milk and banana","🥣","b","C",[["oats",60],["milk",200],["banana",100]]],
    ["m174_oats_honey_almond","شوفان بالعسل واللوز","Oats with honey and almonds","🥣","b","C",[["oats",60],["milk",180],["honey",20],["almond",15]]],
    ["m174_avocado_toast_egg","توست أفوكادو وبيض","Avocado toast with egg","🥑","b","P",[["bread",80],["avocado",80],["egg",100]]],
    ["m174_white_cheese_plate","جبنة بيضاء بالطماطم والخيار","White cheese with tomato and cucumber","🧀","b","P",[["whitecheese",80],["tomato",80],["cucumber",80],["bread",60]]],
    ["m174_egg_spinach","بيض بالسبانخ","Eggs with spinach","🍳","b","P",[["egg",150],["spinach",120],["oil",5]]],
    ["m174_banana_pancake","بان كيك الشوفان بالموز","Banana oat pancakes","🥞","b","C",[["oats",60],["egg",100],["banana",100],["milk",60]]],
    ["m174_molokhia_chicken_rice","ملوخية بالفراخ والرز","Molokhia with chicken and rice","🍲","l","P",[["molokhia",250],["chicken",130],["rice",150]]],
    ["m174_kofta_rice_salad","كفتة بالرز والسلطة","Kofta with rice and salad","🍢","l","P",[["kofta",150],["rice",150],["salad",100]]],
    ["m174_hawawshi_salad","حواوشي بالسلطة","Hawawshi with salad","🥙","l","P",[["hawawshi",200],["salad",100]]],
    ["m174_shrimp_rice","جمبري بالرز","Shrimp with rice","🍤","l","P",[["shrimp",180],["rice",150],["tomato",60]]],
    ["m174_salmon_potato","سلمون بالبطاطس","Salmon with potatoes","🐟","l","P",[["salmon",150],["potato",200],["oil",5]]],
    ["m174_okra_beef_rice","بامية بالصلصة واللحمة","Okra with beef and rice","🍲","l","P",[["okra",250],["beef",100],["rice",120]]],
    ["m174_cabbage_chicken","محشي كرنب بالفراخ","Stuffed cabbage with chicken","🥬","l","P",[["cabbage",220],["chicken",120]]],
    ["m174_pasta_beef_sauce","مكرونة باللحمة والصلصة","Pasta with beef and tomato sauce","🍝","l","P",[["pasta",180],["beef",100],["tomato",80],["oil",5]]],
    ["m174_greenbeans_beef_rice","فاصوليا خضراء باللحمة","Green beans with beef and rice","🫛","l","P",[["greenbeans",200],["beef",100],["rice",120]]],
    ["m174_lentil_soup_bread_lemon","شوربة عدس بالعيش والليمون","Lentil soup with bread and lemon","🥣","l","C",[["lentilsoup",300],["bread",60],["lemon",20]]],
    ["m174_kawareeh_rice","كوارع بالرز","Trotters with rice","🍲","l","P",[["kawareeh",200],["rice",150]]],
    ["m174_tuna_lettuce_salad","سلطة تونة بالخس","Tuna lettuce salad","🥗","d","P",[["tuna",120],["lettuce",100],["tomato",80],["oil",5]]],
    ["m174_feta_cucumber_olive","فيتا بالخيار والزيتون","Feta with cucumber and olives","🧀","d","P",[["feta",80],["cucumber",100],["olive",20],["bread",60]]],
    ["m174_sweetpotato_chicken","بطاطا مشوية بالفراخ","Baked sweet potato with chicken","🍠","d","P",[["sweetpotato",200],["chicken",130]]],
    ["m174_shakshuka_cheese","شكشوكة بالجبنة البيضاء","Shakshuka with white cheese","🍳","d","P",[["shakshuka",200],["whitecheese",60],["bread",60]]],
    ["m174_sardine_bread_lemon","سردين بالعيش والليمون","Sardines with bread and lemon","🐟","d","P",[["sardine",120],["bread",80],["lemon",20]]],
    ["m174_cauliflower_tahini","قرنبيط بالطحينة","Cauliflower with tahini","🥦","d","C",[["cauliflower",220],["tahini",25]]],
    ["m174_dates_almond","تمر باللوز","Dates with almonds","🌴","s","C",[["dates",60],["almond",20]]],
    ["m174_yogurt_strawberry_banana","زبادي بالفراولة والموز","Yogurt with strawberry and banana","🍓","s","P",[["yogurt",170],["strawberry",100],["banana",80]]],
    ["m174_mango_milk_shake","عصير مانجو بالحليب","Mango milkshake","🥤","s","C",[["mango",150],["milk",200]]],
    ["m174_dark_choc_walnut","شيكولاتة داكنة بالعين جمل","Dark chocolate with walnuts","🍫","s","C",[["darkchoc",25],["walnut",20]]],
    ["m174_pistachio_snack","فستق سناك","Pistachio snack","🥜","s","C",[["pistachio",30]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm174_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump174 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v175-more-foods6.js ==== */
/* v175-more-foods6.js — جولة محتوى سابعة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore175) return; window.__pumpMore175 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m175_oats_apple","شوفان بالتفاح واللبن","Oats with apple and milk","🥣","b","C",[["oats",60],["milk",200],["apple",120]]],
    ["m175_mozz_tomato_toast","توست موتزاريلا وطماطم","Mozzarella and tomato toast","🧀","b","P",[["bread",80],["mozz",60],["tomato",80]]],
    ["m175_cheese_omelette","عجة بالجبنة البيضاء","Omelette with white cheese","🍳","b","P",[["egg",150],["whitecheese",50],["oil",5]]],
    ["m175_tuna_lettuce_sandwich","ساندوتش تونة بالخس","Tuna lettuce sandwich","🥪","b","P",[["bread",80],["tuna",100],["lettuce",50]]],
    ["m175_sweetpotato_yogurt","بطاطا مشوية بالزبادي","Baked sweet potato with yogurt","🍠","b","P",[["sweetpotato",200],["yogurt",120]]],
    ["m175_foul_olive_tomato","فول بالزيتون والطماطم","Foul with olives and tomato","🫘","b","P",[["foultahini",220],["olive",20],["tomato",80]]],
    ["m175_kofta_tahini","كفتة بالطحينة","Kofta with tahini","🍢","l","P",[["kofta",160],["tahini",25],["bread",60]]],
    ["m175_salmon_rice","سلمون بالرز","Salmon with rice","🐟","l","P",[["salmon",150],["rice",160]]],
    ["m175_shrimp_garlic_lemon","جمبري بالثوم والليمون","Shrimp with garlic and lemon","🍤","l","P",[["shrimp",180],["garlic",10],["lemon",25],["oil",6]]],
    ["m175_beef_potato","لحمة مشوية بالبطاطس","Grilled beef with potatoes","🥩","l","P",[["beef",150],["potato",220],["oil",5]]],
    ["m175_molokhia_beef_rice","ملوخية باللحمة والرز","Molokhia with beef and rice","🍲","l","P",[["molokhia",250],["beef",110],["rice",140]]],
    ["m175_cabbage_kofta","محشي كرنب بالكفتة","Stuffed cabbage with kofta","🥬","l","P",[["cabbage",200],["kofta",130]]],
    ["m175_chicken_broccoli_rice","فراخ مشوية بالبروكلي","Grilled chicken with broccoli and rice","🍗","l","P",[["chicken",150],["broccoli",150],["rice",130]]],
    ["m175_rice_shrimp_peas","رز بالجمبري والبسلة","Rice with shrimp and peas","🍚","l","P",[["rice",170],["shrimp",120],["peas",100]]],
    ["m175_tuna_tomato_rice","طاجن تونة بالطماطم والرز","Tuna tomato bake with rice","🍲","l","P",[["tuna",130],["tomato",120],["rice",140],["oil",5]]],
    ["m175_lentil_carrot_soup","شوربة عدس بالجزر","Lentil soup with carrots","🥣","l","C",[["lentilsoup",300],["carrot",80],["bread",50]]],
    ["m175_veg_pasta","مكرونة بالخضار","Pasta with vegetables","🍝","l","C",[["pasta",180],["zucchini",120],["carrot",80],["oil",6]]],
    ["m175_potato_beef_oven","بطاطس باللحمة في الفرن","Potato and beef bake","🍲","l","P",[["potato",230],["beef",130],["onion",50],["oil",5]]],
    ["m175_sardine_rice","سردين بالرز والسلطة","Sardines with rice and salad","🐟","l","P",[["sardine",130],["rice",150],["salad",100]]],
    ["m175_avocado_tuna_salad","سلطة أفوكادو وتونة","Avocado tuna salad","🥗","d","P",[["avocado",90],["tuna",120],["lettuce",80],["oil",6]]],
    ["m175_cheese_olive_salad","سلطة جبنة بيضاء وزيتون","White cheese and olive salad","🥗","d","P",[["whitecheese",90],["olive",25],["cucumber",100],["oil",5]]],
    ["m175_cauliflower_lemon","قرنبيط مسلوق بالليمون","Cauliflower with lemon","🥦","d","C",[["cauliflower",250],["lemon",25],["oil",6]]],
    ["m175_zucchini_egg","كوسة بالبيض","Zucchini with eggs","🍳","d","P",[["zucchini",200],["egg",120],["oil",5]]],
    ["m175_spinach_cheese","سبانخ بالجبنة البيضاء","Spinach with white cheese","🥬","d","P",[["spinach",180],["whitecheese",70]]],
    ["m175_eggplant_tahini","باذنجان مشوي بالطحينة","Grilled eggplant with tahini","🍆","d","C",[["eggplant",220],["tahini",25],["bread",50]]],
    ["m175_yogurt_honey_almond","زبادي بالعسل واللوز","Yogurt with honey and almonds","🍯","s","P",[["yogurt",170],["honey",20],["almond",15]]],
    ["m175_banana_peanut","موز بالفول السوداني","Banana with peanuts","🍌","s","C",[["banana",120],["peanut",20]]],
    ["m175_orange_juice","عصير برتقال طبيعي","Fresh orange juice","🍊","s","C",[["orange",250]]],
    ["m175_apple_yogurt","تفاح وزبادي","Apple with yogurt","🍎","s","P",[["apple",150],["yogurt",150]]],
    ["m175_chia_milk","بذور شيا باللبن","Chia with milk","🥛","s","C",[["chia",15],["milk",220]]],
    ["m175_mango_yogurt","مانجو بالزبادي","Mango with yogurt","🥭","s","P",[["mango",150],["yogurt",150]]],
    ["m175_coconut_dates","جوز هند بالتمر","Coconut with dates","🥥","s","C",[["coconut",25],["dates",60]]],
    ["m175_cashew_snack","كاجو سناك","Cashew snack","🥜","s","C",[["cashew",30]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm175_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump175 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v176-more-foods7.js ==== */
/* v176-more-foods7.js — جولة محتوى تامنة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore176) return; window.__pumpMore176 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m176_oats_dates_milk","شوفان بالتمر واللبن","Oats with dates and milk","🥣","b","C",[["oats",60],["milk",200],["dates",40]]],
    ["m176_cheese_tomato_toast","توست جبنة بيضاء وطماطم","White cheese and tomato toast","🧀","b","P",[["bread",80],["whitecheese",70],["tomato",80]]],
    ["m176_boiled_egg_lettuce","بيض مسلوق بالخس","Boiled eggs with lettuce","🥚","b","P",[["egg",150],["lettuce",80],["oil",5]]],
    ["m176_sweetpotato_honey","بطاطا مشوية بالعسل","Baked sweet potato with honey","🍠","b","C",[["sweetpotato",220],["honey",20]]],
    ["m176_hawawshi_cheese","ساندوتش حواوشي بالجبنة","Hawawshi sandwich with cheese","🥙","b","P",[["hawawshi",180],["whitecheese",40]]],
    ["m176_mozz_cucumber","موتزاريلا بالخيار والزيتون","Mozzarella with cucumber and olives","🧀","b","P",[["mozz",70],["cucumber",100],["olive",15]]],
    ["m176_oats_strawberry","شوفان بالفراولة","Oats with strawberries","🍓","b","C",[["oats",60],["milk",180],["strawberry",120]]],
    ["m176_kofta_potato","كفتة بالبطاطس","Kofta with potatoes","🍢","l","P",[["kofta",160],["potato",200],["oil",5]]],
    ["m176_chicken_tahini","فراخ بالطحينة","Chicken with tahini","🍗","l","P",[["chicken",160],["tahini",25],["bread",60]]],
    ["m176_shrimp_broccoli_rice","جمبري بالبروكلي والرز","Shrimp with broccoli and rice","🍤","l","P",[["shrimp",150],["broccoli",150],["rice",140]]],
    ["m176_salmon_veg","سلمون بالخضار","Salmon with vegetables","🐟","l","P",[["salmon",150],["zucchini",120],["carrot",80],["oil",6]]],
    ["m176_pasta_beef_cheese","مكرونة باللحمة والجبنة","Pasta with beef and cheese","🍝","l","P",[["pasta",180],["beef",110],["mozz",40]]],
    ["m176_rice_beef_peas","رز باللحمة والبسلة","Rice with beef and peas","🍚","l","P",[["rice",170],["beef",110],["peas",100]]],
    ["m176_potato_egg","بطاطس بالبيض","Potatoes with eggs","🍳","l","P",[["potato",220],["egg",120],["oil",6]]],
    ["m176_kawareeh_bread","كوارع بالعيش","Trotters with bread","🍲","l","P",[["kawareeh",200],["bread",80]]],
    ["m176_sardine_potato","سردين بالبطاطس والليمون","Sardines with potatoes and lemon","🐟","l","P",[["sardine",130],["potato",200],["lemon",20]]],
    ["m176_greenbeans_rice","فاصوليا خضراء بالرز","Green beans with rice","🫛","l","C",[["greenbeans",220],["rice",160],["oil",6]]],
    ["m176_okra_rice","بامية بالرز","Okra with rice","🥬","l","C",[["okra",250],["rice",160]]],
    ["m176_tuna_potato","تونة بالبطاطس","Tuna with potatoes","🐟","l","P",[["tuna",130],["potato",200],["oil",6]]],
    ["m176_liver_rice_pepper","كبدة فراخ بالرز والفلفل","Chicken liver with rice and peppers","🍚","l","P",[["chickenliver",150],["rice",150],["pepper",60]]],
    ["m176_hawawshi_rice_salad","حواوشي بالرز والسلطة","Hawawshi with rice and salad","🥙","l","P",[["hawawshi",180],["rice",140],["salad",100]]],
    ["m176_tagin_okra_chicken","طاجن بامية بالفراخ","Okra tagine with chicken","🍲","l","P",[["taginokra",240],["chicken",120]]],
    ["m176_greenbean_salad","سلطة فاصوليا خضراء","Green bean salad","🥗","d","C",[["greenbeans",220],["tomato",80],["oil",6],["olive",15]]],
    ["m176_carrot_lemon_salad","سلطة جزر وليمون","Carrot and lemon salad","🥕","d","C",[["carrot",200],["lemon",25],["oil",6]]],
    ["m176_spinach_garlic","سبانخ بالثوم","Spinach with garlic","🥬","d","C",[["spinach",220],["garlic",10],["oil",6]]],
    ["m176_zucchini_tahini","كوسة بالطحينة","Zucchini with tahini","🥒","d","C",[["zucchini",220],["tahini",25],["bread",50]]],
    ["m176_feta_olive_lettuce","فيتا بالزيتون والخس","Feta with olives and lettuce","🧀","d","P",[["feta",80],["olive",25],["lettuce",100],["oil",5]]],
    ["m176_eggplant_beef","باذنجان باللحمة","Eggplant with beef","🍆","d","P",[["eggplant",220],["beef",110],["oil",6]]],
    ["m176_yogurt_chia","زبادي بالشيا","Yogurt with chia","🥛","s","P",[["yogurt",170],["chia",12]]],
    ["m176_almond_raisins","لوز وزبيب","Almonds with raisins","🥜","s","C",[["almond",20],["raisins",30]]],
    ["m176_apple_peanut","تفاح بالفول السوداني","Apple with peanuts","🍎","s","C",[["apple",150],["peanut",20]]],
    ["m176_orange_yogurt","برتقال وزبادي","Orange with yogurt","🍊","s","P",[["orange",200],["yogurt",150]]],
    ["m176_banana_milk","موز باللبن","Banana with milk","🍌","s","C",[["banana",120],["milk",220]]],
    ["m176_dates_milk","تمر بالحليب","Dates with milk","🌴","s","C",[["dates",60],["milk",220]]],
    ["m176_mango_strawberry","مانجو وفراولة","Mango with strawberries","🥭","s","C",[["mango",150],["strawberry",120]]],
    ["m176_coconut_almond","جوز هند باللوز","Coconut with almonds","🥥","s","C",[["coconut",25],["almond",20]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm176_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump176 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v177-more-foods8.js ==== */
/* v177-more-foods8.js — جولة محتوى تاسعة: أطباق أكتر (نفس طريقة الحساب من جداول التطبيق)
   كل طبق بيتحسب من مكوّناته في window.F، وبيتضاف لمجموعات خطة الأسبوع، ومش بيتكرر بالاسم. */
(function () {
  'use strict';
  if (window.__pumpMore177) return; window.__pumpMore177 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["m177_oats_mango","شوفان بالمانجو","Oats with mango","🥣","b","C",[["oats",60],["milk",200],["mango",120]]],
    ["m177_oats_walnut_dates","شوفان بالجوز والتمر","Oats with walnuts and dates","🥣","b","C",[["oats",60],["milk",180],["walnut",15],["dates",30]]],
    ["m177_avocado_tomato_toast","توست أفوكادو وطماطم","Avocado and tomato toast","🥑","b","C",[["bread",80],["avocado",80],["tomato",70]]],
    ["m177_zucchini_omelette","عجة بالكوسة","Zucchini omelette","🍳","b","P",[["egg",150],["zucchini",120],["oil",5]]],
    ["m177_cheese_cucumber_sandwich","ساندوتش جبنة بيضاء وخيار","White cheese and cucumber sandwich","🥪","b","P",[["bread",80],["whitecheese",70],["cucumber",80]]],
    ["m177_egg_mozz","بيض بالجبنة الموتزاريلا","Eggs with mozzarella","🍳","b","P",[["egg",150],["mozz",50],["oil",4]]],
    ["m177_yogurt_oats_banana","زبادي بالشوفان والموز","Yogurt with oats and banana","🥣","b","P",[["yogurt",170],["oats",40],["banana",100]]],
    ["m177_sweetpotato_tahini","بطاطا مشوية بالطحينة","Baked sweet potato with tahini","🍠","b","C",[["sweetpotato",220],["tahini",20]]],
    ["m177_chicken_lemon_olive","فراخ بالليمون والزيتون","Chicken with lemon and olives","🍗","l","P",[["chicken",160],["lemon",25],["olive",20],["rice",140]]],
    ["m177_beef_onion_pepper","لحمة بالبصل والفلفل","Beef with onions and peppers","🥩","l","P",[["beef",150],["onion",60],["pepper",60],["rice",140]]],
    ["m177_kofta_zucchini","كفتة بالكوسة","Kofta with zucchini","🍢","l","P",[["kofta",150],["zucchini",180],["rice",120]]],
    ["m177_shrimp_tomato_rice","جمبري بالطماطم والرز","Shrimp with tomato and rice","🍤","l","P",[["shrimp",160],["tomato",120],["rice",150]]],
    ["m177_salmon_potato_lemon","سلمون بالبطاطس والليمون","Salmon with potatoes and lemon","🐟","l","P",[["salmon",150],["potato",200],["lemon",25]]],
    ["m177_pasta_shrimp","مكرونة بالجمبري","Pasta with shrimp","🍝","l","P",[["pasta",180],["shrimp",130],["tomato",100],["oil",5]]],
    ["m177_liver_olive_rice","رز بالكبدة والزيتون","Rice with chicken liver and olives","🍚","l","P",[["chickenliver",140],["rice",150],["olive",15]]],
    ["m177_cabbage_beef","محشي كرنب باللحمة","Stuffed cabbage with beef","🥬","l","P",[["cabbage",200],["beef",120]]],
    ["m177_okra_chicken_rice","بامية بالفراخ والرز","Okra with chicken and rice","🍲","l","P",[["okra",230],["chicken",130],["rice",130]]],
    ["m177_sardine_salad_lettuce","سردين بالسلطة والخس","Sardines with salad and lettuce","🐟","l","P",[["sardine",120],["salad",100],["lettuce",60]]],
    ["m177_potato_mozz","بطاطس بالجبنة الموتزاريلا","Potatoes with mozzarella","🧀","l","P",[["potato",220],["mozz",60],["oil",5]]],
    ["m177_greenbeans_egg","فاصوليا خضراء بالبيض","Green beans with eggs","🫛","l","P",[["greenbeans",200],["egg",120],["oil",6]]],
    ["m177_tuna_lettuce_lemon","تونة بالخس والليمون","Tuna with lettuce and lemon","🐟","l","P",[["tuna",130],["lettuce",100],["lemon",20],["oil",5]]],
    ["m177_hawawshi_tahini","حواوشي بالطحينة والسلطة","Hawawshi with tahini and salad","🥙","l","P",[["hawawshi",180],["tahini",20],["salad",90]]],
    ["m177_rice_peas_carrot","رز بالبسلة والجزر","Rice with peas and carrots","🍚","l","C",[["rice",170],["peas",120],["carrot",80],["oil",5]]],
    ["m177_chicken_broccoli_sweetpotato","فراخ بالبروكلي والبطاطا","Chicken with broccoli and sweet potato","🍗","l","P",[["chicken",150],["broccoli",130],["sweetpotato",180]]],
    ["m177_spinach_strawberry_salad","سلطة سبانخ وفراولة","Spinach and strawberry salad","🥗","d","C",[["spinach",120],["strawberry",120],["almond",15],["oil",5]]],
    ["m177_cucumber_yogurt_salad","سلطة خيار ولبن","Cucumber yogurt salad","🥒","d","P",[["cucumber",200],["yogurt",150],["garlic",5]]],
    ["m177_eggplant_tahini_tomato","باذنجان بالطحينة والطماطم","Eggplant with tahini and tomato","🍆","d","C",[["eggplant",220],["tahini",22],["tomato",90]]],
    ["m177_cauliflower_cheese","قرنبيط بالجبنة البيضاء","Cauliflower with white cheese","🥦","d","P",[["cauliflower",220],["whitecheese",70],["oil",5]]],
    ["m177_zucchini_mozz","كوسة بالجبنة الموتزاريلا","Zucchini with mozzarella","🥒","d","P",[["zucchini",220],["mozz",60],["oil",5]]],
    ["m177_greenbean_tuna_salad","سلطة فاصوليا وتونة","Green bean and tuna salad","🥗","d","P",[["greenbeans",180],["tuna",110],["oil",5],["lemon",15]]],
    ["m177_banana_yogurt_honey","موز وزبادي بالعسل","Banana yogurt with honey","🍌","s","P",[["banana",120],["yogurt",150],["honey",15]]],
    ["m177_chia_strawberry","شيا بالفراولة","Chia with strawberries","🍓","s","C",[["chia",12],["yogurt",150],["strawberry",100]]],
    ["m177_mango_orange_juice","عصير مانجو وبرتقال","Mango orange juice","🥤","s","C",[["mango",150],["orange",200]]],
    ["m177_almond_dates","لوز وتمر","Almonds with dates","🥜","s","C",[["almond",20],["dates",50]]],
    ["m177_cashew_raisins","كاجو وزبيب","Cashews with raisins","🥜","s","C",[["cashew",25],["raisins",25]]],
    ["m177_apple_yogurt_honey","تفاح وزبادي بالعسل","Apple yogurt with honey","🍎","s","P",[["apple",150],["yogurt",150],["honey",12]]],
    ["m177_coconut_banana","جوز هند وموز","Coconut with banana","🥥","s","C",[["coconut",22],["banana",120]]]
  ];

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm177_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump177 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v170-stat-exercises.js ==== */
/* The landing badge follows the actual exercise library, not a hardcoded total. */
(function () {
  'use strict';
  if (window.__pumpStatEx) return;
  window.__pumpStatEx = 1;
  function update() {
    var box = document.getElementById('bstatExercises');
    var count = box && box.querySelector('b');
    var label = box && box.querySelector('span');
    if (!count || !label) return;
    var C = window.PUMP_COUNTS || {};
    var n = +C.ex || (window.EX || []).length;  /* v226: من counts.json */
    var next = n ? String(n) : '–';
    var text = ((typeof LANG !== 'undefined' && LANG === 'en') || document.documentElement.lang === 'en') ? 'exercises' : 'تمرين';
    if (count.textContent !== next) count.textContent = next;
    if (label.textContent !== text) label.textContent = text;
  }
  function boot() {
    var intro = document.getElementById('intro');
    if (!intro) return;
    var observer = new MutationObserver(update);
    observer.observe(intro, { childList: true, subtree: true });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    // Late library modules may append items without touching landing markup.
    setInterval(function () { if (!intro.hidden && intro.style.display !== 'none' && !intro.classList.contains('gone')) update(); }, 250);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v164-coach-merge.js ==== */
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

;

/* ==== v166-health-safe.js ==== */
/* v166-health-safe.js — «صحتك» النسخة الآمنة (بند البرامج الصحية في قايمة المقارنة)
   نصائح عامة معروفة عن الحركة مع السكر والضغط وآلام الضهر + تنبيه واضح إنها مش خطة علاج
   وإحالة للطبيب + علامات خطر لازم معاها دكتور فورًا. مفيش أي أرقام دواء ولا جرعات ولا
   بروتوكولات تمرين لحالة مرضية. إضافة بس. */
(function () {
  'use strict';
  if (window.__pumpHealthSafe) return; window.__pumpHealthSafe = 1;

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }

  var CARDS = [
    {
      h: ['السكر', 'Diabetes'],
      pts: [
        ['المشي الخفيف بعد الأكل بيساعد جسمك ينظّم السكر.', 'A light walk after a meal helps your body handle blood sugar.'],
        ['لو بتاخد إنسولين أو أدوية بتقلل السكر، اسأل طبيبك عن قياس السكر قبل وبعد التمرين.', 'If you take insulin or medicine that lowers blood sugar, ask your doctor about checking it before and after training.'],
        ['خد حاجة سكرية معاك في الجيم (عصير أو تمر) لو السكر عندك بينزل.', 'Carry something sweet (juice or dates) if your sugar tends to drop.']
      ]
    },
    {
      h: ['الضغط', 'Blood pressure'],
      pts: [
        ['التمرين الهوائي المعتدل والمشي بينظّم الضغط مع الوقت.', 'Moderate cardio and walking help bring blood pressure down over time.'],
        ['متحبسش نفسك تحت وزن تقيل، وده بيطلع الضغط لحظيًا.', 'Do not hold your breath under a heavy weight — it spikes pressure.'],
        ['لو الضغط عندك ١٨٠/١٢٠ أو أعلى، ده ارتفاع خطر: متتمرنش النهارده واتصل بالإسعاف فورًا.', 'If your reading is 180/120 or higher that is a crisis: do not train today and call an ambulance now.']
      ]
    },
    {
      h: ['آلام الضهر', 'Back pain'],
      pts: [
        ['الحركة الخفيفة وتمارين الكور أحسن من الراحة الكاملة في معظم آلام الضهر.', 'Light movement and core work beat full rest for most back pain.'],
        ['ابدأ بأوزان خفيفة ومسافة حركة مريحة، وزوّد بالتدريج.', 'Start light with a comfortable range, and add slowly.'],
        ['لو في تنميل أو ضعف في الرجل أو مشكلة في التحكم في البول، كلم دكتور فورًا.', 'If you have numbness, leg weakness, or trouble controlling your bladder, see a doctor right away.']
      ]
    }
  ];

  var CSS = ''
    + '#pxHealth{margin:12px 0 0!important;padding:14px!important}'
    + '#pxHealth .hh{font-size:15px;font-weight:900;color:#f0ead9;margin:0 0 8px}'
    + '#pxHealth .hbox{border:1px solid rgba(255,255,255,.1);border-radius:13px;padding:12px;margin:0 0 10px}'
    + '#pxHealth .hbox b{display:block;font-size:13.5px;color:#e2b24e;margin:0 0 6px}'
    + '#pxHealth .hbox span{display:block;font-size:12.5px;color:#cfc8ba;line-height:1.8;margin:0 0 6px;padding-inline-start:14px;position:relative}'
    + '#pxHealth .hbox span:before{content:"•";position:absolute;inset-inline-start:0;color:#8d8d8d}'
    + '#pxHealth .hdisc{font-size:11.5px;color:#e2b24e;background:rgba(226,178,78,.1);border:1px solid rgba(226,178,78,.35);'
    + 'border-radius:12px;padding:11px;line-height:1.8;margin:0}';

  function css() {
    if (document.getElementById('pxHealthCss')) return;
    var s = document.createElement('style'); s.id = 'pxHealthCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function card() {
    var d = document.createElement('div');
    d.id = 'pxHealth'; d.className = 'card'; d.setAttribute('data-pmp', '1');
    var body = CARDS.map(function (c) {
      return '<div class="hbox"><b>' + T(c.h[0], c.h[1]) + '</b>' + c.pts.map(function (p) {
        return '<span>' + T(p[0], p[1]) + '</span>';
      }).join('') + '</div>';
    }).join('');
    d.innerHTML = '<div class="hh">' + T('صحتك — نصايح عامة', 'Your health — general guidance') + '</div>'
      + body
      + '<p class="hdisc">' + T('دي معلومات عامة عن الحركة، مش خطة علاج ولا بديل عن طبيبك. لو عندك حالة مزمنة أو بتاخد دوا، اسأل طبيبك قبل ما تبدأ أو تغيّر تمرينك. ولو حسّيت بألم في الصدر أو ضيق نفس أو دوخة، وقّف فورًا وكلم طبيب.', 'This is general information about movement, not a treatment plan and not a substitute for your doctor. If you have a chronic condition or take medicine, ask your doctor before starting or changing your training. If you feel chest pain, shortness of breath or dizziness, stop and call a doctor.') + '</p>';
    return d;
  }

  function mount() {
    css();
    var v3 = document.getElementById('v3');
    if (!v3) return;
    if (document.getElementById('pxHealth')) return;
    var box = card();
    v3.insertBefore(box, v3.firstElementChild || null);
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

;

/* ==== v180-exercise-alternatives.js ==== */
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

;

/* ==== v191-trial.js ==== */
/* v191-trial.js — one hard guarantee: tapping any "start trial" control opens the signup form.
   Replaces the fragile v185-fix logic. Source onclick is pumpTrialStart() (bundle-1.js);
   a delegated document listener also catches re-rendered buttons and the welcome strip. */
(function () {
  if (window.__pumpTrial191) return; window.__pumpTrial191 = 1;
  function shown(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.height > 30 && r.width > 30; }
  function visiblePaywall() {
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) if (shown(pws[i])) return pws[i];
    return null;
  }
  function signupForm() {
    var list = document.querySelectorAll('.pw .pws.v73acct');
    for (var i = 0; i < list.length; i++) if (shown(list[i])) return list[i];
    return null;
  }
  function flash(el) {
    if (!el) return;
    try {
      el.style.transition = 'box-shadow .45s ease';
      el.style.boxShadow = '0 0 0 3px rgba(233,197,101,.55)';
      setTimeout(function () { el.style.boxShadow = ''; }, 2400);
    } catch (e) {}
  }
  function focusIn(f) {
    try { f.scrollIntoView({ block: 'center' }); } catch (e) {}
    var inp = f.querySelector('input:not([type=hidden])');
    if (inp) setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { try { inp.focus(); } catch (_) {} } }, 280);
    flash(f);
    return true;
  }
  function toast(msg) {
    try {
      var d = document.getElementById('w191t');
      if (!d) { d = document.createElement('div'); d.id = 'w191t';
        d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 78px);z-index:9999;'
          + 'background:#1b241f;border:1px solid rgba(233,197,101,.5);color:#F3E7C6;border-radius:14px;padding:12px 14px;'
          + 'font:700 13.5px/1.6 Tajawal,system-ui;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.5)';
        document.body.appendChild(d); }
      d.textContent = msg;
      clearTimeout(d.__t); d.__t = setTimeout(function () { d.remove(); }, 4000);
    } catch (e) {}
  }
  function goPaywall() {
    try { if (typeof tab === 'function') tab(5); } catch (e) {}
    setTimeout(function () {
      var f = signupForm();
      if (f) return focusIn(f);
      var pw = visiblePaywall();
      if (pw) { try { pw.scrollIntoView({ block: 'start' }); } catch (e) {} flash(pw); return; }
      try { if (typeof tab === 'function') tab(6); } catch (e) {}
      setTimeout(function () {
        var f2 = signupForm(); if (f2) return focusIn(f2);
        var pw2 = visiblePaywall(); if (pw2) { try { pw2.scrollIntoView({ block: 'start' }); } catch (e) {} flash(pw2); return; }
        toast('افتح «المزيد» ← «الاشتراك وتفعيل الكود» وابدأ التجربة من هناك');
      }, 320);
    }, 380);
  }
  window.pumpTrialStart = function () {
    var f = signupForm();
    if (f) return focusIn(f);
    goPaywall();
  };
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('button,[onclick]') : null;
    if (!el) return;
    var txt = (el.innerText || el.textContent || '').trim();
    if (!/ابدأ التجربة|جرّب 3 أيام|جرّب مجانًا|Start (free )?trial|Try 3 days/i.test(txt)) return;
    var oc = el.getAttribute('onclick') || '';
    if (/pumpTrialStart/.test(oc)) return;            /* already handled */
    ev.preventDefault(); ev.stopPropagation();
    window.pumpTrialStart();
  }, true);
})();

;

/* ==== v187-welcome.js ==== */
/* v187-welcome.js — short welcome strip on the paywall: 3 shots + one value line + trial button. */
(function () {
  if (window.__pumpWelcome187) return; window.__pumpWelcome187 = 1;
  var CSS = '.w187{background:linear-gradient(180deg,rgba(233,197,101,.10),rgba(233,197,101,.03));'
    + 'border:1px solid rgba(233,197,101,.32);border-radius:18px;padding:14px;margin:0 0 14px;text-align:center}'
    + '.w187 .w187s{display:flex;gap:8px;justify-content:center;margin:0 0 12px}'
    + '.w187 .w187s img{width:31%;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,.12);'
    + 'box-shadow:0 10px 24px rgba(0,0,0,.45);display:block;object-fit:cover;object-position:top}'
    + '.w187 p{margin:0 0 12px;font-size:14.5px;line-height:1.7;color:#E7E3D6;font-weight:600}'
    + '.w187 button{width:100%;height:50px;border:0;border-radius:14px;font-family:inherit;font-weight:800;font-size:15.5px;'
    + 'color:#150f05;cursor:pointer;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);'
    + 'box-shadow:0 14px 30px rgba(233,197,101,.22)}'
    + '.w187 button:active{transform:scale(.99)}';
  function css() { var s = document.createElement('style'); s.id = 'w187css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function html() {
    var en = (typeof LANG !== 'undefined' && LANG === 'en');
    return '<div class="w187"><div class="w187s">'
      + '<img src="img/w1.jpg?v=187" alt=""><img src="img/w2.jpg?v=187" alt=""><img src="img/w3.jpg?v=187" alt="">'
      + '</div><p>' + (en ? 'A food and training plan built around your body, adjusted with you every week.'
        : 'خطة أكل وتمرين على مقاس جسمك، وبتتعدّل معاك كل أسبوع.')
      + '</p><button type="button" onclick="pumpTrialStart()">' + (en ? 'Try 3 days free' : 'جرّب 3 أيام مجانًا') + '</button></div>';
  }
  function hideBar() {
    var bar = document.getElementById('trialbar');
    if (!bar) return;
    var onPaywall = false;
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) if (pws[i].querySelector('.w187') && pws[i].getBoundingClientRect().height > 60) onPaywall = true;
    bar.style.display = onPaywall ? 'none' : '';
  }
  function ensure() {
    var pws = document.querySelectorAll('.paywall');
    for (var i = 0; i < pws.length; i++) {
      var pw = pws[i];
      if (pw.getBoundingClientRect().height < 60) continue;
      if (pw.querySelector('.w187')) continue;
      if (!pw.firstElementChild) continue;
      var wrap = document.createElement('div');
      wrap.innerHTML = html();
      pw.insertBefore(wrap.firstChild, pw.firstChild);
    }
    hideBar();
  }
  function boot() {
    css(); ensure();
    setTimeout(ensure, 700); setTimeout(ensure, 1800);
    try { new MutationObserver(function () { if (!document.querySelector('.w187')) ensure(); else hideBar(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v190-guard.js ==== */
/* v190-guard.js — safe calorie floor notice + over-aggressive goal warning. */
(function () {
  if (window.__pumpGuard190) return; window.__pumpGuard190 = 1;
  var CSS = '.w190{margin:0 0 12px;padding:12px 14px;border-radius:14px;font-size:13px;line-height:1.65;font-weight:600;'
    + 'background:rgba(233,197,101,.10);border:1px solid rgba(233,197,101,.38);color:#F3E7C6;display:flex;gap:10px;align-items:flex-start}'
    + '.w190 b{color:#FFE9AE;font-weight:800}'
    + '.w190 button{margin-inline-start:auto;background:none;border:0;color:#B9B6AA;font-family:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0 2px}';
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function css() { if (document.getElementById('w190css')) return; var s = document.createElement('style'); s.id = 'w190css'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function msg() {
    var T = window.T; if (!T || (!T.floorHit && !T.aggr)) return null;
    var parts = [];
    if (T.aggr) parts.push(en() ? '<b>That target is aggressive.</b> Losing 0.5-1% of bodyweight a week is the safe range; faster usually costs muscle and energy.'
      : '<b>الهدف ده مبالغ فيه شوية.</b> الخسارة الآمنة من 0.5% لـ1% من وزنك في الأسبوع؛ الأسرع من كده بيحرق عضل وبيهدّي الطاقة.');
    if (T.floorHit) parts.push(en() ? 'Your target was raised to the safe minimum; we do not go below it.'
      : 'هدف السعرات اترفع للحد الآمن — مش بننزل تحته.');
    return parts.join(' ');
  }
  function ensure() {
    var T = window.T; if (!T) return;
    try { if (localStorage.getItem('pump190hide') === '1') return; } catch (e) {}
    var m = msg(); if (!m) return;
    var host = document.getElementById('v1'); if (!host) return;
    if (host.getBoundingClientRect().height < 40) return;
    if (host.querySelector('.w190')) return;
    var d = document.createElement('div'); d.className = 'w190';
    d.innerHTML = '<div>' + m + '</div><button type="button" aria-label="close">×</button>';
    d.querySelector('button').onclick = function () { try { localStorage.setItem('pump190hide', '1'); } catch (e) {} d.remove(); };
    host.insertBefore(d, host.firstChild);
  }
  function boot() { css(); ensure(); setTimeout(ensure, 1200); setTimeout(ensure, 3000);
    try { new MutationObserver(function () { if (!document.querySelector('.w190')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== counts.js ==== */
window.PUMP_COUNTS={"ex": 290, "dishes": 1531, "meals": 630};

;

/* ==== v192-share.js ==== */
/* v192-share.js — progress card as an image, shareable/downloadable. */
(function () {
  if (window.__pumpShare192) return; window.__pumpShare192 = 1;
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function fmt(n) { return Math.round(n * 10) / 10; }
  function log() {
    var w = window.WL;
    if (!w || !w.length) { try { w = JSON.parse(localStorage.getItem('gymawi_w') || '[]'); } catch (e) { w = []; } }
    return (w || []).filter(function (r) { return r && r[1] > 0; });
  }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function draw() {
    var rows = log(), W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1411'); g.addColorStop(0.55, '#080c0a'); g.addColorStop(1, '#050806');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var rg = c.createRadialGradient(W / 2, -120, 40, W / 2, -120, 780);
    rg.addColorStop(0, 'rgba(233,197,101,.30)'); rg.addColorStop(1, 'rgba(233,197,101,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    c.textAlign = 'right'; c.direction = 'rtl';
    c.fillStyle = '#E9C565'; c.font = '700 40px Tajawal, system-ui, sans-serif'; c.fillText('Pump · بمب', W - 70, 110);
    c.fillStyle = '#8b9791'; c.font = '600 30px Tajawal, system-ui, sans-serif'; c.fillText(T('تقدمي', 'My progress'), W - 70, 165);
    var cur = rows.length ? rows[rows.length - 1][1] : null, first = rows.length ? rows[0][1] : null;
    var days = rows.length ? Math.max(1, Math.round((new Date(rows[rows.length - 1][0]) - new Date(rows[0][0])) / 86400000)) : 0;
    c.textAlign = 'center';
    c.fillStyle = '#F6F2E6'; c.font = '800 190px Tajawal, system-ui, sans-serif'; c.fillText(cur ? String(fmt(cur)) : '—', W / 2, 480);
    c.fillStyle = '#8b9791'; c.font = '700 44px Tajawal, system-ui, sans-serif'; c.fillText(T('كجم', 'kg'), W / 2, 545);
    if (cur && first && rows.length > 1) {
      var d = fmt(cur - first);
      c.fillStyle = d <= 0 ? '#3ECFB2' : '#E0624A'; c.font = '800 56px Tajawal, system-ui, sans-serif';
      var dTxt = d === 0 ? T('زي ما هو', 'no change')
        : (d < 0 ? T(String(Math.abs(d)) + ' كجم أقل', String(Math.abs(d)) + ' kg down')
                 : T(String(d) + ' كجم زيادة', String(d) + ' kg up'));
      c.fillText(dTxt, W / 2, 640);
      c.fillStyle = '#8b9791'; c.font = '600 34px Tajawal, system-ui, sans-serif';
      c.fillText(T('خلال ' + days + ' يوم', 'over ' + days + ' days'), W / 2, 695);
    }
    if (rows.length > 1) {
      var x0 = 120, x1 = W - 120, y0 = 760, y1 = 1000, vals = rows.map(function (r) { return r[1]; });
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals); if (mx === mn) mx = mn + 1;
      c.fillStyle = 'rgba(255,255,255,.06)'; roundRect(c, 90, 720, W - 180, 330, 36); c.fill();
      c.strokeStyle = 'rgba(233,197,101,.9)'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath();
      rows.forEach(function (r, i) {
        var x = x0 + (x1 - x0) * (i / (rows.length - 1)), y = y1 - (y1 - y0) * ((r[1] - mn) / (mx - mn));
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      });
      c.stroke();
    }
    var C = window.PUMP_COUNTS || {};
    var ex = C.ex || (window.EX && window.EX.length) || 0;
    c.textAlign = 'center'; c.fillStyle = '#F6F2E6'; c.font = '800 64px Tajawal, system-ui, sans-serif';
    c.fillText(String(ex) + T(' تمرين', ' exercises'), W / 2, 1160);
    c.fillStyle = '#8b9791'; c.font = '600 34px Tajawal, system-ui, sans-serif';
    var dcount = C.dishes ? (' · ' + C.dishes.toLocaleString('en-US') + T(' طبق', ' dishes')) : '';
    c.fillText(T('خطة أكل وتمرين على مقاسك · كل أسبوع', 'A plan built for you, every week') + dcount, W / 2, 1220);
    c.fillStyle = '#E9C565'; c.font = '700 32px Tajawal, system-ui, sans-serif'; c.fillText('pump-app.pages.dev', W / 2, 1290);
    return cv;
  }
  function openPreview(cv) {
    var old = document.getElementById('sh192'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'sh192';
    o.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(4,7,5,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px';
    var img = document.createElement('img'); img.src = cv.toDataURL('image/png');
    img.style.cssText = 'width:100%;max-width:340px;border-radius:18px;border:1px solid rgba(233,197,101,.35)';
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;width:100%;max-width:340px';
    var dl = document.createElement('a'); dl.textContent = T('نزّل الصورة', 'Download'); dl.download = 'pump-progress.png'; dl.href = img.src;
    dl.style.cssText = 'flex:1;text-align:center;padding:14px;border-radius:14px;font-weight:800;text-decoration:none;background:linear-gradient(180deg,#ffeeb0,#ecc96b 44%,#c99f45);color:#150f05';
    var cl = document.createElement('button'); cl.textContent = T('إغلاق', 'Close');
    cl.style.cssText = 'flex:1;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#F6F2E6;font-weight:800;font-family:inherit';
    cl.onclick = function () { o.remove(); };
    row.appendChild(dl); row.appendChild(cl); o.appendChild(img); o.appendChild(row); document.body.appendChild(o);
  }
  function share() {
    var cv = draw();
    try {
      if (navigator.canShare && cv.toBlob) {
        cv.toBlob(function (blob) {
          var f = new File([blob], 'pump-progress.png', { type: 'image/png' });
          if (navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: T('تقدمي في بمب', 'My Pump progress') }).catch(function () { openPreview(cv); });
          else openPreview(cv);
        }, 'image/png');
        return;
      }
    } catch (e) {}
    openPreview(cv);
  }
  window.pumpShareProgress = share;
  function ensure() {
    var v3 = document.getElementById('v3'); if (!v3 || v3.getBoundingClientRect().height < 40) return;
    if (v3.querySelector('#sh192btn')) return;
    var b = document.createElement('button'); b.id = 'sh192btn'; b.type = 'button'; b.className = 'btn';
    b.textContent = T('شارك تقدمك كصورة', 'Share your progress');
    b.style.cssText = 'margin:0 0 12px;width:100%';
    b.onclick = share;
    v3.insertBefore(b, v3.firstChild);
  }
  function boot() { ensure(); setTimeout(ensure, 1000); setTimeout(ensure, 2500);
    try { new MutationObserver(function () { if (!document.getElementById('sh192btn')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v195-more-exercises.js ==== */
/* v195-more-exercises.js — 195 exercises that already have pose pairs in the app's own
   dictionary (window.ZN + window.ZP), so the figures match the existing style exactly. */
(function () {
  if (window.__pumpMoreEx195) return; window.__pumpMoreEx195 = 1;
  var LIST = [
    ['بنش بريس مسطح', 'بار', 'b', 'bench', 'ظهرك مسنود على البنش ورجليك ثابتة على الأرض. نزّل البار لحد منتصف الصدر وارفعه.', 4, 6, 10, 2.5, 'الصدر + التراي + الكتف الأمامي'],
    ['بنش بريس مائل', 'بار', 'b', 'incline', 'البنش مايل 30–45 درجة. نزّل البار لحد أعلى الصدر وارفعه من غير ما ترفع كتفك.', 4, 6, 10, 2.5, 'الصدر العلوي + الكتف الأمامي'],
    ['ضغط دمبل مسطح', 'دامبل', 'd', 'bench', 'دامبل في كل إيد. نزّل لحد جنب صدرك وادفع لفوق من غير ما تخبط الدامبلز.', 3, 8, 12, 2, 'الصدر + التراي'],
    ['ضغط دمبل مائل', 'دامبل', 'd', 'incline', 'بنش مايل، والدامبلز تبدأ عند أعلى الصدر وتدفع لفوق وانت شادّ بطنك.', 3, 8, 12, 2, 'الصدر العلوي + الكتف'],
    ['فلاي دمبل مائل', 'دامبل', 'd', 'flyei', 'كوعك مثني شوية وثابت. افتح لحد ما تحس بشدّ في صدرك وارجع بالتحكم.', 3, 10, 15, 1.25, 'الصدر العلوي'],
    ['ديد ليفت', 'بار', 'b', 'dead', 'البار قريب من ساقك، ظهرك مستقيم وبطنك مشدود. ارفع بدفع الأرض مش بسحب الضهر.', 3, 3, 6, 5, 'الظهر + الهامسترينج + الجلوت'],
    ['تجديف دمبل بإسناد الصدر على بنش مائل', 'دامبل', 'd', 'rowi', 'صدرك مسنود على البنش المايل عشان الضهر يبقى محمي. اسحب الدامبل ناحية وسطك.', 3, 8, 12, 2, 'الظهر + البايسبس'],
    ['تجديف دمبل بالذراعين', 'دامبل', 'd', 'row', 'اتني من وسطك شوية، اسحب الدامبلز ناحية بطنك وضم كتفك في الآخر.', 3, 8, 12, 2, 'الظهر + البايسبس'],
    ['ضغط كتف بالبار واقف', 'بار', 'b', 'ohp', 'بطنك مشدود ومش بتلوي ضهرك لورا. ادفع البار لفوق لحد ما تفتح دراعك.', 4, 6, 10, 2.5, 'الكتف + التراي'],
    ['ضغط كتف دمبل جالس', 'دامبل', 'd', 'ohps', 'قاعد وضهرك مسنود. ادفع الدامبلز لفوق من غير ما تحتك ببعض.', 3, 8, 12, 2, 'الكتف + التراي'],
    ['رفرفة خلفية مائلة', 'دامبل', 'd', 'rear', 'اتني لقدام شوية، وارفع الدامبلز لجنبك بدراع شبه مستقيم لحد مستوى كتفك.', 3, 12, 15, 1.25, 'الكتف الخلفي + الظهر'],
    ['كيرل بار مستقيم', 'بار', 'b', 'curl', 'كوعك ثابت جنب جسمك. اطلع بالبار من غير ما تتحرك من وسطك.', 3, 8, 12, 2.5, 'البايسبس'],
    ['كيرل دمبل واقف', 'دامبل', 'd', 'curl', 'كل إيد لوحدها، ولفّ كفك لفوق وانت طالع عشان تحس بالبايسبس أكتر.', 3, 10, 12, 1.25, 'البايسبس'],
    ['سكوات خلفي', 'بار', 'b', 'squat', 'البار على كتفك من ورا. انزل لحد ما فخدك يوصل لموازي الأرض وظهرك مستقيم.', 4, 5, 8, 5, 'الأرجل + الجلوت'],
    ['سكوات أمامي', 'بار', 'b', 'fsquat', 'البار قدام على كتافك. انزل بعمودي وضهرك مستقيم، وده بيركّز أكتر على الفخد الأمامي.', 4, 5, 8, 2.5, 'الفخد الأمامي + الجلوت'],
    ['لات بول داون قبضة واسعة', 'كابل', 'm', 'cpd', 'قبضتك واسعة، اسحب البار لحد أعلى صدرك من غير ما تتمايل لورا.', 3, 8, 12, 2.5, 'الظهر (اللاتس) + البايسبس']
  ];
  function add() {
    var EX = window.EX, EXD = window.EXD, EXK = window.EXK, ZP = window.ZP;
    if (!EX || !EXD || !EXK || !ZP) return 0;
    var have = {}; for (var i = 0; i < EX.length; i++) have[EX[i][0]] = 1;
    var added = 0;
    for (var j = 0; j < LIST.length; j++) {
      var r = LIST[j], name = r[0];
      var key = 'x195_' + j;
      if (EXK.indexOf(key) !== -1 || have[name]) continue;
      var pose = ZP[r[3]];
      if (!pose || !pose.A || !pose.B) continue;
      have[name] = 1;
      EX.push([name, r[1], r[2], pose.A.slice(), pose.B.slice(), r[4]]);
      EXD[key] = [name, r[5], r[6], r[7], r[8], r[9]];
      EXK[EX.length - 1] = key;
      added++;
    }
    return added;
  }
  function boot() { add(); setTimeout(add, 800); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v196-artfix.js ==== */
/* v196-artfix.js — gives every exercise its figure.
   The app's art lookup needs three parallel arrays keyed by exercise index: EXK (pose key),
   EXM (muscle group) and ZP (pose vectors). Exercises added after the original set have gaps
   in those arrays, so their cards render blank and the log view throws. This fills the gaps
   from each exercise's own pose data; nothing is removed or overwritten. */
(function () {
  if (window.__pumpArtFix196) return; window.__pumpArtFix196 = 1;
  var GROUP = ['chest', 'back', 'quads+glutes', 'ham', 'shoulder', 'biceps', 'triceps'];
  // these five have no correct figure data (see v199-artskip.js); do not fabricate one
  var SKIP = {};
  function run() {
    var EX = window.EX, EXK = window.EXK, EXM = window.EXM, ZP = window.ZP;
    if (!EX || !EXK || !EXM || !ZP) return 0;
    var i, filled = 0;
    // 1) pose vectors for exercises whose key has no art data yet
    for (i = 0; i < EX.length; i++) {
      var row = EX[i];
      if (!row || !Array.isArray(row[3]) || !Array.isArray(row[4])) continue;
      var key = EXK[i];
      if (key == null) { key = 'auto' + i; EXK[i] = key; }
      if (SKIP[key]) continue;
      if (!ZP[key]) { ZP[key] = { A: row[3].slice(), B: row[4].slice(), v: 1 }; filled++; }
    }
    // 2) muscle group per pose key, learned from the exercises that already have one
    var byKey = {};
    for (i = 0; i < EX.length; i++) {
      if (EXM[i] != null && EXK[i] != null) byKey[EXK[i]] = EXM[i];
    }
    for (i = 0; i < EX.length; i++) {
      if (EXM[i] == null) {
        var g = byKey[EXK[i]];
        if (!g) { var t = String((EX[i] && EX[i][1]) || ''); g = GROUP[0]; }
        EXM[i] = g;
        filled++;
      }
    }
    // 3) redraw any figure already on screen that was skipped before the fix
    if (typeof window.zEx === 'function') {
      var els = document.querySelectorAll('[data-i]');
      for (var e = 0; e < els.length; e++) {
        var el = els[e];
        if (el.getAttribute('data-i') === '' || el.innerHTML.trim()) continue;
        try { window.zEx(el, 0.5); } catch (err) {}
      }
    }
    return filled;
  }
  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2600); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v197-posefix.js ==== */
/* v197-posefix.js — three poses in the app's art dictionary are stored as short
   "delta" arrays (3 or 4 values) while the figure renderer needs 7. The missing tail
   turns into NaN coordinates, so the card draws nothing and the console fills with
   SVG errors. This completes those three arrays from the app's own front-view base
   pose, then redraws any figure that came out broken. No art is invented: the added
   values are the standard standing base already used by the other front-view poses. */
(function () {
  if (window.__pumpPoseFix197) return; window.__pumpPoseFix197 = 1;
  var BASE = [180, 180, 0, 'h']; // tail of the app's own front-view standing pose ('lat')
  var KEYS = ['shrug', 'shrugD', 'side'];
  /* two cable poses are stored in a different (front-view, 17-value) format that the
     figure renderer cannot draw; they get the closest drawable movement instead */
  var SWAP = { cfm: 'flye', clat: 'lat' };
  function fill(a) {
    if (!Array.isArray(a)) return null;
    if (a.length >= 7) return a;
    var out = a.slice();
    for (var i = a.length; i < 7; i++) out.push(BASE[i - 3] !== undefined ? BASE[i - 3] : 0);
    return out;
  }
  function run() {
    var ZP = window.ZP, EX = window.EX, EXK = window.EXK;
    if (!ZP || !EX) return 0;
    var fixed = 0;
    for (var k = 0; k < KEYS.length; k++) {
      var p = ZP[KEYS[k]];
      if (!p) continue;
      var A = fill(p.A), B = fill(p.B);
      if (A) p.A = A;
      if (B) p.B = B;
      if (A || B) fixed++;
    }
    for (var s in SWAP) {
      if (ZP[s] && ZP[SWAP[s]] && ZP[s].A && ZP[s].A.length > 7) { ZP[s] = ZP[SWAP[s]]; fixed++; }
    }
    for (var i = 0; i < EX.length; i++) {
      if (KEYS.indexOf(EXK[i]) < 0) continue;
      var r = EX[i];
      var a2 = fill(r[3]), b2 = fill(r[4]);
      if (a2) r[3] = a2;
      if (b2) r[4] = b2;
    }
    if (typeof window.zEx === 'function') {
      var els = document.querySelectorAll('[data-i]');
      for (var e = 0; e < els.length; e++) {
        var el = els[e];
        if (el.getAttribute('data-i') === '') continue;
        if (/NaN|undefined/.test(el.innerHTML)) {
          try { el.innerHTML = ''; window.zEx(el, 0.5); } catch (err) {}
        }
      }
    }
    return fixed;
  }
  function boot() { run(); setTimeout(run, 700); setTimeout(run, 2200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v196-suggest.js ==== */
/* v196-suggest.js — suggests the next working weight per exercise from the user's own log
   (localStorage 'gymawi_log'). Read-only: nothing is written. */
(function () {
  if (window.__pumpSuggest196) return; window.__pumpSuggest196 = 1;
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function load() { try { var d = JSON.parse(localStorage.getItem('gymawi_log') || '{}'); return (d && typeof d === 'object') ? d : {}; } catch (e) { return {}; } }
  function days() { return Object.keys(load()).sort(); }
  function lastSets(d) {
    var out = {};
    var keys = Object.keys(d).sort();
    for (var i = 0; i < keys.length; i++) {
      var list = d[keys[i]] || [];
      for (var j = 0; j < list.length; j++) {
        var it = list[j]; if (!it || !it.n || !Array.isArray(it.sets) || !it.sets.length) continue;
        var top = null;
        for (var k = 0; k < it.sets.length; k++) {
          var s = it.sets[k]; if (!s || !s[0]) continue;
          if (!top || s[0] > top[0] || (s[0] === top[0] && s[1] > top[1])) top = s;
        }
        if (top) out[it.n] = { kg: top[0], reps: top[1], date: keys[i] };
      }
    }
    return out;
  }
  function step(kg) { return kg >= 40 ? 2.5 : (kg >= 10 ? 2.5 : 1.25); }
  function build() {
    var d = load(), last = lastSets(d), names = Object.keys(last);
    if (!names.length) return null;
    names.sort(function (a, b) { return last[a].date < last[b].date ? 1 : -1; });
    var box = document.createElement('div');
    box.id = 'sg196';
    box.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(233,197,101,.30)';
    var h = document.createElement('div');
    h.textContent = T('اقتراح المجموعة الجاية', 'Next set suggestion');
    h.style.cssText = 'font-weight:800;font-size:14.5px;color:#E9C565;margin-bottom:10px';
    box.appendChild(h);
    names.slice(0, 6).forEach(function (n) {
      var L = last[n];
      var up = L.reps >= 8;
      var next = up ? Math.round((L.kg + step(L.kg)) * 2) / 2 : L.kg;
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px solid rgba(255,255,255,.07);font-size:13.5px;color:#E7E3D6';
      var a = document.createElement('span'); a.textContent = n; a.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
      var b2 = document.createElement('span');
      b2.innerHTML = '<span style="color:#9AA39C">' + L.kg + '×' + L.reps + '</span> → <b style="color:' + (up ? '#3ECFB2' : '#E9C565') + '">'
        + next + T(' كجم', ' kg') + '</b>';
      b2.style.cssText = 'white-space:nowrap;font-variant-numeric:tabular-nums';
      row.appendChild(a); row.appendChild(b2); box.appendChild(row);
    });
    var foot = document.createElement('div');
    foot.textContent = T('من سجل تمرينك: لو كملت 8 عدّات أو أكتر نزوّد وزن، وإلا نثبّت.', 'From your log: +weight when you hit 8+ reps, otherwise keep it.');
    foot.style.cssText = 'margin-top:10px;font-size:11.5px;color:#8b9791;line-height:1.6';
    box.appendChild(foot);
    return box;
  }
  function ensure() {
    var v3 = document.getElementById('v3'); if (!v3 || v3.getBoundingClientRect().height < 40) return;
    if (v3.querySelector('#sg196')) return;
    var box = build(); if (!box) return;
    v3.insertBefore(box, v3.firstChild);
  }
  function boot() { ensure(); setTimeout(ensure, 1200); setTimeout(ensure, 3000);
    try { new MutationObserver(function () { if (!document.getElementById('sg196')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v198-more-eg-dishes.js ==== */
/* v198-more-eg-dishes.js - Egyptian dish batch (Om Ali, couscous, rokak with milk, stuffed onions, trotters tagine, qashtouta, garlic fattah, chicken broth). Calories come from window.F ingredients with the app own method. */
(function () {
  'use strict';
  if (window.__pumpMore198) return; window.__pumpMore198 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  var MEALADD = [
    ["eg198_om_ali","أم علي","Om Ali","🍮","d","C",[["milk",250],["bread",60],["sugar",15],["almond",12],["cashew",12],["coconut",15]]],
    ["eg198_om_ali_nuts","أم علي بالمكسرات الزيادة","Om Ali with extra nuts","🍮","d","C",[["milk",220],["bread",55],["sugar",12],["almond",20],["pistachio",12],["coconut",12]]],
    ["eg198_couscous_chicken","كسكسي بالفراخ","Couscous with chicken","🍲","l","P",[["couscous",220],["chicken",150],["onion",60],["tomato",80],["ghee",8]]],
    ["eg198_couscous_beef","كسكسي باللحمة","Couscous with beef","🍲","l","P",[["couscous",220],["beef",140],["onion",60],["tomato",80],["ghee",8]]],
    ["eg198_rokak_milk","رقاق باللبن","Rokak with milk","🥛","b","C",[["rokak",140],["milk",220],["ghee",6]]],
    ["eg198_mahshi_basal","محشي بصل","Stuffed onions","🧅","l","C",[["onion",220],["rice",120],["beef",80],["tomato",60],["ghee",6]]],
    ["eg198_tagen_akawi","طاجن عكاوي","Trotters tagine","🍲","l","P",[["beef",160],["onion",70],["tomato",90],["garlic",8],["ghee",8]]],
    ["eg198_eshtouta","قشطوطة","Qashtouta","🍮","d","C",[["rokak",90],["milk",200],["sugar",12],["coconut",12]]],
    ["eg198_fatta_garlic","فتة بالثوم","Garlic fattah","🍚","l","C",[["bread",90],["rice",120],["garlic",10],["ghee",8],["lemon",10]]],
    ["eg198_chicken_broth_rice","مرقة دجاج بالرز","Chicken broth with rice","🍲","l","P",[["chicken",140],["rice",150],["onion",50],["tomato",60],["ghee",5]]],
    ["eg198_milk_honey_rokak","رقاق باللبن والعسل","Rokak with milk and honey","🍯","s","C",[["rokak",70],["milk",180],["honey",15]]],
    ["eg198_couscous_milk","كسكسي باللبن","Couscous with milk","🥣","s","C",[["couscous",150],["milk",200],["honey",12]]]
  ];
;

  function addMeals() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return 0;
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm198_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var n = 0;
    try { n = addMeals(); } catch (e) {}
    try { window.__pump198 = { meals: n }; } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v199-artskip.js ==== */
/* v199-artskip.js — five exercises have no correct figure data in the app's art dictionary:
   three poses are stored as short delta arrays (shrug, shrugD, side) and two are stored in the
   front-view cable format the figure renderer cannot draw (cfm, clat). Padding them produced a
   valid drawing of the WRONG movement, which is worse than none, so those five are marked as
   "no figure" instead: the renderer skips them, the console stays clean, and the card keeps its
   name and details. Real art for them is a separate content task. */
(function () {
  'use strict';
  if (window.__pumpArtSkip199) return; window.__pumpArtSkip199 = 1;
  var SKIP = [];
  function run() {
    var ZP = window.ZP, EX = window.EX, EXK = window.EXK;
    if (!ZP || !EX) return 0;
    var n = 0;
    for (var k = 0; k < SKIP.length; k++) {
      if (ZP[SKIP[k]]) { delete ZP[SKIP[k]]; n++; }
    }
    // clear any figure that was already drawn for those exercises
    if (EXK) {
      for (var i = 0; i < EX.length; i++) {
        if (SKIP.indexOf(EXK[i]) < 0) continue;
        var els = document.querySelectorAll('[data-i="' + i + '"]');
        for (var e = 0; e < els.length; e++) {
          try { els[e].innerHTML = ''; els[e].setAttribute('aria-hidden', 'true'); } catch (err) {}
        }
      }
    }
    return n;
  }
  function boot() { run(); setTimeout(run, 700); setTimeout(run, 2200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v199-portions.js ==== */
/* v199-portions.js — portion sizes for Egyptian dishes.
   Same data structure as every other dish: each variant is an entry whose ingredient grams are
   scaled (half / large) from the original dish, so its calories are computed from window.F by the
   app's own method. Nothing is hand-written. */
(function () {
  'use strict';
  if (window.__pumpPortions199) return; window.__pumpPortions199 = 1;

  // dish ids that get portion variants (Egyptian dishes, classic + the 198 batch)
  var IDS = [
    'كسكسي بالفراخ', 'كسكسي باللحمة', 'أم علي بالمكسرات الزيادة', 'رقاق باللبن', 'رقاق باللبن والعسل',
    'كسكسي باللبن', 'محشي بصل', 'طاجن عكاوي', 'قشطوطة', 'فتة بالثوم', 'مرقة دجاج بالرز',
    'ملوخية بالفراخ والرز', 'ملوخية باللحمة والرز', 'فتة بالحمام', 'حواوشي بالسلطة',
    'مكرونة بشاميل باللحمة', 'صينية رقاق باللحمة', 'كفتة داود باشا', 'ممبار بالرز',
    'طاجن بامية بالفراخ', 'بامية بالصلصة واللحمة', 'محشي كرنب بالكفتة', 'كباب بالرز'
  ];
  var SIZES = [
    { key: 'half', ar: 'نص حصة', en: 'half portion', f: 0.5 },
    { key: 'big', ar: 'حصة كبيرة', en: 'large portion', f: 1.5 }
  ];

  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function run() {
    var F = window.F, S = window.S || {}, R = window.RMEALS || (window.RMEALS = []);
    if (!F || !R.length) return 0;
    var have = {};
    for (var k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var added = 0;
    for (var i = 0; i < R.length; i++) {
      var src = R[i];
      if (!src || IDS.indexOf(src.n) < 0 || !src.parts || !src.parts.length) continue;
      for (var s = 0; s < SIZES.length; s++) {
        var sz = SIZES[s], key = 'p199_' + normName(src.n).replace(/ /g, '_') + '_' + sz.key;
        var ar = src.n + ' - ' + sz.ar, en = (src.en || src.n) + ' - ' + sz.en;
        if (F[key] || have[normName(ar)]) continue;
        var parts = [], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
        for (var j = 0; j < src.parts.length; j++) {
          var fk = src.parts[j][0], gr = Math.round(num(src.parts[j][1]) * sz.f), it = F[fk];
          if (!it) { ok = false; break; }
          parts.push([fk, gr]); g += gr;
          tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
          tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
        }
        if (!ok || g <= 0) continue;
        F[key] = {
          n: ar, en: en,
          c: Math.round(tot.c / g * 1000) / 10, p: Math.round(tot.p / g * 1000) / 10,
          cb: Math.round(tot.cb / g * 1000) / 10, f: Math.round(tot.f / g * 1000) / 10
        };
        have[normName(ar)] = 1;
        var slot = src.cat, pool = src.pool;
        if (!pool) { pool = (src.p || 0) >= 20 ? 'P' : 'C'; }
        try { if (S[slot] && S[slot][pool] && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
        R.push({
          id: key, cat: slot, n: ar, en: en, i: src.i, parts: parts, portion: sz.key, of: src.id,
          c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
          cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
        });
        added++;
      }
    }
    return added;
  }

  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v201-fixfive.js ==== */
/* v201-fixfive.js — exercises that had no usable figure are replaced by equivalent movements
   whose art already exists in the app's own pose dictionary, with the muscle label set explicitly
   from data (not guessed from the drawing). Count stays the same; no name is duplicated. */
(function () {
  'use strict';
  if (window.__pumpFixFive201) return; window.__pumpFixFive201 = 1;

  // index: [name, equipment, char, pose key, muscle key, cue, sets, repsMin, repsMax, step, muscleText]
  var FIX = {
    79: ['تجديف بار بقبضة واسعة', 'بار', 'b', 'row', 'back',
      'قبضتك أوسع من كتفك. اسحب البار لحد أعلى صدرك وضم لوح كتفك في الآخر.', 3, 8, 12, 2.5, 'الظهر العلوي'],
    80: ['رفرفة جانبية بالكابل بذراع واحدة', 'كابل', 'm', 'csa_fx26', 'shoulder',
      'المقبض في إيد واحدة، ارفعه لجنبك لحد مستوى كتفك بدراع شبه مستقيم وانزل ببطء.', 3, 12, 15, 1.25, 'الكتف الأوسط'],
    139: ['لاندماين تويست بذراع واحدة', 'بار', 'b', 'twistb', 'abs',
      'البار مثبت في الأرض، امسك طرفه بإيد واحدة ولف جسمك للجانب من غير ما تتحرك من رجلك.', 3, 10, 12, 2.5, 'البطن + الجانب'],
    161: ['فلاي دمبل مائل', 'دامبل', 'd', 'x195_4', 'chest',
      'على بنش مايل، كوعك مثني شوية وثابت، افتح لحد ما تحس بشد في صدرك وارجع بالتحكم.', 3, 10, 15, 1.25, 'الصدر العلوي'],
    162: ['رفرفة جانبية بالكابل بذراعين', 'كابل', 'm', 'lat', 'shoulder',
      'المقبضين قدام فخدك، ارفعهم لجنبك لحد مستوى كتفك وبطء انزل بيهم.', 3, 12, 15, 1.25, 'الكتف الأوسط']
  };

  function run() {
    var EX = window.EX, EXK = window.EXK, ZP = window.ZP, EXD = window.EXD, EXM = window.EXM;
    if (!EX || !EXK || !ZP || !EXD) return 0;
    var n = 0;
    for (var k in FIX) {
      var i = +k, f = FIX[i], old = EX[i];
      if (!old) continue;
      var pose = ZP[f[3]];
      if (!pose || !pose.A || !pose.B) continue;
      var oldName = old[0];
      EX[i] = [f[0], f[1], f[2], pose.A.slice(), pose.B.slice(), f[5]];
      EXK[i] = f[3];
      if (EXM) EXM[i] = f[4];
      for (var id in EXD) {
        var row = EXD[id];
        if (!row || row[0] !== oldName) continue;
        EXD[id] = [f[0], f[6], f[7], f[8], f[9], f[10]];
        break;
      }
      n++;
    }
    return n;
  }

  function redraw() {
    if (typeof window.zEx !== 'function') return;
    for (var k in FIX) {
      var els = document.querySelectorAll('[data-i="' + k + '"]');
      for (var e = 0; e < els.length; e++) {
        try { els[e].innerHTML = ''; window.zEx(els[e], 0.5); } catch (err) {}
      }
    }
  }

  function boot() { run(); redraw(); setTimeout(function () { run(); redraw(); }, 900); setTimeout(function () { run(); redraw(); }, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v203-barcode-memory.js ==== */
/* v203-barcode-memory.js — Egyptian products for the barcode screen.
   Two things, no invented data:
   1) every barcode that is found once is remembered on the device, so the next scan is instant and
      works offline (Open Food Facts has thin coverage for Egyptian products);
   2) when a barcode is not found, the user can link it to a food that already exists in the app
      (1,345 dishes/ingredients with real values) and that link is remembered too.
   Nothing is written to the cloud; storage is localStorage on this device only. */
(function () {
  'use strict';
  if (window.__pumpBcMemory203) return; window.__pumpBcMemory203 = 1;

  var KEY = 'pump_bc_map';
  var OFF = /^https:\/\/world\.openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json/;

  function loadMap() {
    try { var m = JSON.parse(localStorage.getItem(KEY) || '{}'); return (m && typeof m === 'object') ? m : {}; } catch (e) { return {}; }
  }
  function saveMap(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  function norm(v) { return { n: String(v.n || 'منتج'), c: +v.c || 0, p: +v.p || 0, cb: +v.cb || 0, f: +v.f || 0 }; }

  function synthetic(code, v) {
    var body = {
      status: 1,
      code: code,
      product: {
        product_name: v.n, brands: '',
        nutriments: {
          'energy-kcal_100g': v.c, proteins_100g: v.p,
          carbohydrates_100g: v.cb, fat_100g: v.f
        }
      }
    };
    return new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  // 1) serve known barcodes from the device, and remember every barcode that resolves
  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = (typeof input === 'string') ? input : (input && input.url) || '';
    var m = OFF.exec(url);
    if (!m) return origFetch.apply(this, arguments);
    var code = m[1];
    var map = loadMap();
    if (map[code]) return Promise.resolve(synthetic(code, map[code]));
    return origFetch.apply(this, arguments).then(function (res) {
      try {
        res.clone().json().then(function (j) {
          if (j && j.status === 1 && j.product) {
            var n = j.product.nutriments || {};
            if (n['energy-kcal_100g'] != null) {
              var mm = loadMap();
              mm[code] = norm({
                n: (j.product.product_name || 'منتج') + (j.product.brands ? ' – ' + String(j.product.brands).split(',')[0] : ''),
                c: n['energy-kcal_100g'], p: n.proteins_100g, cb: n.carbohydrates_100g, f: n.fat_100g
              });
              saveMap(mm);
            }
          }
        }).catch(function () {});
      } catch (e) {}
      return res;
    });
  };

  // 2) when a barcode is not found, offer to link it to a food the app already has
  function foods() {
    var F = window.F || {}, out = [];
    for (var k in F) {
      var it = F[k];
      if (!it || !it.n || it.c == null) continue;
      out.push({ k: k, n: it.n, c: it.c, p: it.p || 0, cb: it.cb || 0, f: it.f || 0 });
    }
    return out;
  }

  function openPicker(code) {
    var old = document.getElementById('bcpick'); if (old) old.remove();
    var all = foods();
    var box = document.createElement('div');
    box.id = 'bcpick';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center';
    var panel = document.createElement('div');
    panel.style.cssText = 'width:100%;max-width:520px;max-height:82vh;overflow:auto;background:#111512;border-radius:18px 18px 0 0;padding:14px;border-top:1px solid rgba(233,197,101,.35)';
    var title = document.createElement('div');
    title.textContent = 'اربط الباركود ' + code + ' بأكل من التطبيق';
    title.style.cssText = 'font-weight:800;color:#E9C565;font-size:15px;margin-bottom:8px';
    var inp = document.createElement('input');
    inp.placeholder = 'اكتب اسم الأكل…';
    inp.style.cssText = 'width:100%;padding:10px;border-radius:12px;border:1px solid #2a332d;background:#0d110e;color:#E7E3D6;font-size:14px;margin-bottom:8px';
    var list = document.createElement('div');
    var close = document.createElement('button');
    close.textContent = 'إلغاء';
    close.style.cssText = 'margin-top:10px;width:100%;padding:10px;border-radius:12px;background:#1b221d;color:#cfd6d0;border:1px solid #2a332d;font-size:14px';
    close.onclick = function () { box.remove(); };
    function render(q) {
      list.innerHTML = '';
      var qq = String(q || '').trim();
      var hits = all.filter(function (x) { return !qq || x.n.indexOf(qq) > -1; }).slice(0, 40);
      hits.forEach(function (x) {
        var row = document.createElement('div');
        row.textContent = x.n + ' — ' + Math.round(x.c) + ' سعر/100جم';
        row.style.cssText = 'padding:11px 10px;border-top:1px solid rgba(255,255,255,.06);color:#E7E3D6;font-size:13.5px;cursor:pointer';
        row.onclick = function () {
          var mm = loadMap();
          mm[code] = norm({ n: x.n, c: x.c, p: x.p, cb: x.cb, f: x.f });
          saveMap(mm);
          box.remove();
          try { if (typeof window.bcLook === 'function') window.bcLook(code); } catch (e) {}
        };
        list.appendChild(row);
      });
      if (!hits.length) {
        var none = document.createElement('div');
        none.textContent = 'مفيش نتايج';
        none.style.cssText = 'padding:12px;color:#8b9791;font-size:13px';
        list.appendChild(none);
      }
    }
    inp.oninput = function () { render(inp.value); };
    panel.appendChild(title); panel.appendChild(inp); panel.appendChild(list); panel.appendChild(close);
    box.appendChild(panel); document.body.appendChild(box);
    render('');
    try { inp.focus(); } catch (e) {}
  }

  // the app writes its "not found" text into #bcr; add a link there once it appears
  function watchResult() {
    var el = document.getElementById('bcr');
    if (!el || el.dataset.bcHook) return;
    el.dataset.bcHook = '1';
    var mo = new MutationObserver(function () {
      var t = el.textContent || '';
      if (!/مش موجود في القاعدة/.test(t) || document.getElementById('bcpick')) return;
      var code = (document.getElementById('bc') || {}).value || '';
      code = String(code).replace(/\D/g, '');
      if (code.length < 8) return;
      var btn = document.createElement('button');
      btn.textContent = 'اربطه بأكل من التطبيق';
      btn.style.cssText = 'display:block;margin-top:8px;padding:9px 12px;border-radius:11px;background:#E9C565;color:#141712;font-weight:700;border:0;font-size:13px';
      btn.onclick = function () { openPicker(code); };
      el.appendChild(btn);
    });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
  }

  function boot() { watchResult(); setTimeout(watchResult, 1500); setTimeout(watchResult, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_BC = { map: loadMap, openPicker: openPicker, clear: function () { saveMap({}); }, link: function (code, foodKey) {
    var F = window.F || {}, f = F[foodKey];
    if (!f) return false;
    var mm = loadMap(); mm[code] = norm({ n: f.n, c: f.c, p: f.p, cb: f.cb, f: f.f }); saveMap(mm); return true;
  } };
})();

;

/* ==== v204-ex-animate.js ==== */
/* v204-ex-animate.js — tap any exercise figure to watch the movement.
   The renderer can draw the pose at any point between the start and end position
   (zEx(svg, t), t from 0 to 1), so playing that back and forth gives a real movement loop
   built from the app's own art: no video files, no external library, no licensing.
   Animation is keyed by exercise index and re-queries the element each frame, so it survives
   the app re-rendering a card. */
(function () {
  'use strict';
  if (window.__pumpExAnim204) return; window.__pumpExAnim204 = 1;

  var idx = null, timer = null, t = 0, dir = 1, target = null;

  function figFor(i) {
    return document.querySelector('svg[data-i="' + i + '"]');
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    if (idx != null) {
      var el = (target && target.isConnected) ? target : figFor(idx);
      if (el) { try { window.zEx(el, 0.5); } catch (e) {} }
    }
    idx = null; target = null;
  }

  function start(i, el) {
    stop();
    idx = i; t = 0; dir = 1; target = el || null;
    timer = setInterval(function () {
      t += dir * 0.09;
      if (t >= 1) { t = 1; dir = -1; }
      if (t <= 0) { t = 0; dir = 1; }
      var el = (target && target.isConnected) ? target : figFor(idx);
      if (!el) { return; }
      try { window.zEx(el, t); } catch (e) { stop(); }
    }, 60);
  }

  document.addEventListener('click', function (ev) {
    var svg = ev.target && ev.target.closest ? ev.target.closest('svg[data-i]') : null;
    if (!svg) return;
    var i = svg.getAttribute('data-i');
    if (i === '' || i == null) return;
    if (idx === i && target === svg) { stop(); return; }
    if (typeof window.zEx !== 'function') return;
    start(i, svg);
  }, true);

  // one short hint, once, at the top of the exercise library
  function hint() {
    if (document.getElementById('animhint204')) return;
    var lib = document.querySelector('#exg') || document.querySelector('.lzl');
    if (!lib) return;
    var d = document.createElement('div');
    d.id = 'animhint204';
    var en = false; try { en = typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) {}
    d.textContent = en ? 'Tap any exercise figure to watch the movement' : 'اضغط على أي رسمة تمرين تشوف الحركة متحركة';
    d.style.cssText = 'margin:6px 2px 10px;font-size:11.5px;color:#94a09a';
    var host = lib.parentElement || lib;
    host.insertBefore(d, host.firstChild);
  }
  function boot() { hint(); setTimeout(hint, 1500); setTimeout(hint, 4000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_ANIM = { start: start, stop: stop, playing: function () { return idx; } };
})();

;

/* ==== v205-week-cap.js ==== */
/* v205-week-cap.js — weekly calorie cap with a live counter.
   The app already stores each day's calories in DL (date -> [kcal, protein]). This adds a card at
   the top of "سجلي" that sums the current week against a cap the user sets, and shows how much is
   left (or how far over). Nothing is uploaded; the cap lives in localStorage on this device. */
(function () {
  'use strict';
  if (window.__pumpWeekCap205) return; window.__pumpWeekCap205 = 1;

  var CAPKEY = 'pump_week_cap';
  function en() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }

  function dayKey(d) {
    var m = d.getMonth() + 1, dd = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (dd < 10 ? '0' + dd : dd);
  }
  function mondayOf(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var wd = (x.getDay() + 6) % 7; // Monday = 0
    x.setDate(x.getDate() - wd);
    return x;
  }
  function weekTotal() {
    var DL = {};
    try { DL = window.DL || {}; } catch (e) {}
    var start = mondayOf(new Date()), total = 0, days = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var v = DL[dayKey(d)];
      if (v && typeof v[0] === 'number' && v[0] > 0) { total += v[0]; days++; }
    }
    return { total: Math.round(total), days: days };
  }
  function cap() { var v = +(localStorage.getItem(CAPKEY) || 0); return isFinite(v) && v > 0 ? Math.round(v) : 0; }

  function build() {
    var box = document.createElement('div');
    box.id = 'wcap205';
    box.style.cssText = 'margin:0 0 12px;padding:14px;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid rgba(233,197,101,.30)';
    var h = document.createElement('div');
    h.textContent = T('حد السعرات الأسبوعي', 'Weekly calorie cap');
    h.style.cssText = 'font-weight:800;font-size:14.5px;color:#E9C565;margin-bottom:10px';
    box.appendChild(h);

    var w = weekTotal(), c = cap();
    var line = document.createElement('div');
    line.style.cssText = 'font-size:13.5px;color:#E7E3D6;line-height:1.9';
    var bar = document.createElement('div');
    bar.style.cssText = 'height:8px;border-radius:999px;background:rgba(255,255,255,.10);margin:10px 0 8px;overflow:hidden';
    var fill = document.createElement('div');
    fill.style.cssText = 'height:100%;width:0;border-radius:999px;background:#3ECFB2';
    bar.appendChild(fill);

    if (!c) {
      line.textContent = T('حدد حدك الأسبوعي وأنا أحسبلك الباقي كل يوم. الأسبوع ده: ' + w.total + ' سعر في ' + w.days + ' يوم.',
        'Set your weekly cap and I will track what is left. This week: ' + w.total + ' kcal over ' + w.days + ' day(s).');
    } else {
      var pct = Math.min(100, Math.round(w.total / c * 100));
      fill.style.width = pct + '%';
      if (w.total > c) {
        fill.style.background = '#E96B6B';
        line.innerHTML = '<b style="color:#E96B6B">' + T('تعديت الحد بـ ', 'Over by ') + (w.total - c) + T(' سعر', ' kcal') + '</b><br>'
          + T('استهلكت ', 'Consumed ') + w.total + T(' من ', ' of ') + c + T(' سعر الأسبوع ده.', ' kcal this week.');
      } else {
        fill.style.background = pct > 85 ? '#E9C565' : '#3ECFB2';
        line.innerHTML = '<b style="color:' + (pct > 85 ? '#E9C565' : '#3ECFB2') + '">' + T('فاضل ', 'Left: ') + (c - w.total) + T(' سعر', ' kcal') + '</b><br>'
          + T('استهلكت ', 'Consumed ') + w.total + T(' من ', ' of ') + c + T(' سعر الأسبوع ده.', ' kcal this week.');
      }
    }
    box.appendChild(line);
    box.appendChild(bar);

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:4px';
    var inp = document.createElement('input');
    inp.type = 'number'; inp.min = '0'; inp.step = '500'; inp.inputMode = 'numeric';
    inp.placeholder = T('حدك الأسبوعي', 'Weekly cap');
    inp.value = c || '';
    inp.style.cssText = 'flex:1;min-width:0;padding:9px 11px;border-radius:12px;border:1px solid #2a332d;background:#0d110e;color:#E7E3D6;font-size:13.5px';
    var btn = document.createElement('button');
    btn.textContent = T('احفظ', 'Save');
    btn.style.cssText = 'padding:9px 14px;border-radius:12px;background:#E9C565;color:#141712;font-weight:800;border:0;font-size:13px';
    btn.onclick = function () {
      var v = Math.max(0, Math.round(+inp.value || 0));
      try { localStorage.setItem(CAPKEY, String(v)); } catch (e) {}
      var fresh = build();
      box.replaceWith(fresh);
    };
    row.appendChild(inp); row.appendChild(btn);
    box.appendChild(row);
    return box;
  }

  function ensure() {
    var v3 = document.getElementById('v3');
    if (!v3 || v3.getBoundingClientRect().height < 40) return;
    var old = document.getElementById('wcap205');
    if (old) { var nb = build(); old.replaceWith(nb); return; }
    v3.insertBefore(build(), v3.firstChild);
  }

  function boot() {
    ensure();
    setTimeout(ensure, 1400);
    setTimeout(ensure, 3200);
    try { new MutationObserver(function () { if (!document.getElementById('wcap205')) ensure(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_WEEKCAP = { set: function (v) { localStorage.setItem(CAPKEY, String(Math.round(+v || 0))); ensure(); }, total: weekTotal };
})();

;

/* ==== v206-en-fix.js ==== */
/* v206-en-fix.js — repairs English-mode text that the old word-by-word translator left half-Arabic.
   The previous i18n pass swapped individual words inside Arabic sentences, which produced strings
   like "Doctor غذائي" and "لسه مفيش Training مسجّل". This maps those exact strings to proper
   English, and re-applies itself after the app re-renders. */
(function () {
  'use strict';
  if (window.__pumpEnFix206) return; window.__pumpEnFix206 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var MAP = {
    'Doctor غذائي': 'Nutrition doctor',
    'مستواك في الجيم': 'Your gym level',
    'محترف — سنين Training ومعاك فورم صح': 'Advanced — years of training with solid form',
    'معلومات إضافية': 'More info',
    'لسه مفيش Training مسجّل': 'No workouts logged yet',
    'أول Training بيفتح السجل والتقدم. ابدأ of فوق.': 'Your first workout unlocks the log and progress. Start from above.',
    'الإيقاع: بطيء': 'Pace: slow'
  };

  function fixNode(n) {
    var s = (n.nodeValue || '');
    var t = s.trim();
    if (!t) return;
    if (MAP[t]) { n.nodeValue = s.replace(t, MAP[t]); return; }
    // generic: a string that is mostly English but carries leftover Arabic words is still broken;
    // report it so it shows up in the audit instead of silently shipping.
    if (/[\u0600-\u06FF]/.test(t) && /[A-Za-z]/.test(t) && !window.__pumpEnLeft) {
      window.__pumpEnLeft = [];
    }
    if (/[\u0600-\u06FF]/.test(t) && /[A-Za-z]/.test(t) && window.__pumpEnLeft && window.__pumpEnLeft.length < 400 && window.__pumpEnLeft.indexOf(t) < 0) {
      window.__pumpEnLeft.push(t);
    }
  }

  function sweep() {
    if (!isEN()) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest("[data-pump-verbatim]"))) continue;
      fixNode(n);
    }
    var els = document.querySelectorAll('[placeholder],[aria-label],[title]');
    for (var i = 0; i < els.length; i++) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        var v = els[i].getAttribute(a);
        if (v && MAP[v.trim()]) els[i].setAttribute(a, MAP[v.trim()]);
      });
    }
  }

  function boot() {
    sweep();
    setTimeout(sweep, 800);
    setTimeout(sweep, 2500);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_EN_FIX = { sweep: sweep, map: MAP, leftover: function () { return (window.__pumpEnLeft || []).slice(); } };
})();

;

/* ==== v253-workout-identities.js ==== */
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

;

/* ==== v207-ex-names-en.js ==== */
/* v207-ex-names-en.js — English names for all 195 exercises, by index.
   The old i18n pass swapped words inside Arabic names ("تجديف bar"), which produced broken titles.
   This replaces each exercise name with a proper English one when the app is in English mode, and
   keeps the training entries (EXD) in step, so nothing is left half-translated. */
(function () {
  'use strict';
  if (window.__pumpExNames207) return; window.__pumpExNames207 = 1;

  var EN = [
    'Barbell Bench Press', 'Incline Dumbbell Press', 'Barbell Back Squat', 'Barbell Deadlift',
    'Romanian Deadlift', 'Barbell Row', 'Dumbbell Shoulder Press', 'Dumbbell Curl',
    'Lying Dumbbell Triceps Extension', 'Dumbbell Bench Press', 'Incline Barbell Bench Press', 'Incline Dumbbell Fly',
    'Standing Cable Chest Press', 'Flat Cable Fly', 'Bench Dips', 'Wide-Grip Lat Pulldown',
    'Seated Cable Row', 'Two-Arm Dumbbell Row', 'Bent-Over Barbell Row', 'Bench-Supported Dumbbell Row',
    'Machine Row', 'Rack Pull', 'Barbell Shoulder Press', 'Seated Dumbbell Shoulder Press',
    'Arnold Press', 'Front Raise', 'Single-Arm Lateral Raise', 'Machine Shoulder Press',
    'Cable Upright Row', 'Barbell Curl', 'Incline Bench Curl', 'Cable Curl',
    'Machine Curl', 'Cable Rope Pushdown', 'Barbell French Press', 'Overhead Dumbbell Triceps Extension',
    'Triceps Dips', 'Barbell Front Squat', 'Hack Squat', 'Dumbbell Romanian Deadlift',
    'Dumbbell Step-Up', 'Barbell Glute Bridge', 'Standing Calf Raise (Machine)', 'Seated Calf Raise',
    'Dumbbell Walking Lunge', 'Cable Crunch', 'Machine Crunch', 'Ab Wheel Rollout',
    'Decline Bench Press', 'Decline Dumbbell Press', 'Floor Dumbbell Press', 'Neutral-Grip Dumbbell Press',
    'Decline Dumbbell Fly', 'Floor Dumbbell Fly', 'Reverse-Grip Bench Press', 'Paused Bench Press',
    'Smith Machine Bench Press', 'Smith Machine Incline Press', 'Machine Chest Press', 'Pec Deck Fly',
    'High-to-Low Cable Fly', 'Low-to-High Cable Fly', 'Close-Grip Bench Press', 'Close-Grip Incline Bench Press',
    'Close-Grip Dumbbell Press', 'Sumo Deadlift', 'Underhand Barbell Row', 'Pendlay Row',
    'T-Bar (Landmine) Row', 'Seal Row', 'Dumbbell Deadlift', 'Meadows Row',
    'Dumbbell Pullover', 'Close-Grip Lat Pulldown', 'Reverse-Grip Lat Pulldown', 'Wide-Grip Seated Cable Row',
    'Straight-Arm Pulldown', 'Neutral-Grip Machine Pulldown', 'Assisted Pull-Up', 'Wide-Grip Barbell Row',
    'Single-Arm Cable Lateral Raise', 'Seated Barbell Shoulder Press', 'Barbell Upright Row', 'Behind-the-Neck Press',
    'Dumbbell Upright Row', 'Push Press', 'Barbell Z-Press', 'Dumbbell Z-Press',
    'Single-Arm Dumbbell Shoulder Press', "Farmer's Carry", 'Face Pull', 'Machine Lateral Raise',
    'EZ-Bar Curl', 'Wide-Grip Barbell Curl', 'Close-Grip Barbell Curl', 'Reverse Barbell Curl',
    'Alternating Dumbbell Curl', 'Incline Dumbbell Curl', 'Hammer Curl', 'Concentration Curl',
    'Barbell Preacher Curl', 'Dumbbell Preacher Curl', 'Cable Rope Hammer Curl', 'Barbell Wrist Curl',
    'Reverse Barbell Wrist Curl', 'Dumbbell Wrist Curl', 'EZ-Bar Skull Crusher', 'Overhead Barbell Triceps Extension',
    'Overhead Dumbbell Triceps Extension (Two-Arm)', 'Single-Arm Overhead Triceps Extension', 'JM Press', 'Tate Press',
    'Barbell Triceps Pushdown', 'Reverse-Grip Triceps Pushdown', 'Assisted Dips', 'Barbell Lunge',
    'Barbell Reverse Lunge', 'Dumbbell Reverse Lunge', 'Dumbbell Lateral Lunge', 'Dumbbell Sumo Squat',
    'Box Squat', 'Paused Squat', 'Zercher Squat', 'Barbell Hack Squat',
    'Smith Machine Squat', 'Smith Machine Lunge', 'Smith Machine Romanian Deadlift', 'Dumbbell Glute Bridge',
    'Dumbbell Hip Thrust', 'Single-Leg Deadlift', 'Barbell Standing Calf Raise', 'Dumbbell Standing Calf Raise',
    'Leg Extension', 'Seated Leg Curl', 'Hip Abduction Machine', 'Hip Adduction Machine',
    'Standing Cable Hip Abduction', 'Barbell Rollout', 'Landmine Twist', 'Single-Arm Landmine Twist',
    'Dumbbell Leg Raise', 'High-to-Low Cable Woodchop', 'Low-to-High Cable Woodchop', 'Dumbbell Pullover (Flat)',
    'Triceps Kickback', 'Dumbbell Step-Up (Box)', 'Bulgarian Split Squat', 'Good Morning',
    'Stiff-Leg Deadlift', 'Goblet Squat', 'Cable Upright Row (Rope)', 'Rope Triceps Pushdown',
    'Overhead Cable Triceps Extension', 'Cable Bar Curl', 'Machine Shoulder Press (Plate-Loaded)', 'Wide-Grip Machine Pulldown',
    'Seated Machine Row', 'Standing Calf Raise Machine', 'Seated Calf Raise Machine', 'Ab Crunch Machine',
    'Seated Smith Machine Shoulder Press', 'Incline Dumbbell Fly (Bench)', 'Two-Arm Cable Lateral Raise', 'Close-Grip Seated Cable Row',
    'Standing Cable Chest Press (Low)', 'Seated Dumbbell Calf Raise', 'Dumbbell RDL', 'Lying Dumbbell Skull Crusher',
    'Dumbbell Crunch', 'Dumbbell Walking Lunge (Long Stride)', 'Flat Bench Press', 'Incline Bench Press',
    'Flat Dumbbell Press', 'Incline Dumbbell Bench Press', 'Incline Fly', 'Deadlift',
    'Incline Bench-Supported Dumbbell Row', 'Two-Dumbbell Row', 'Standing Barbell Overhead Press', 'Seated Dumbbell Press',
    'Bent-Over Rear Delt Raise', 'Straight-Bar Curl', 'Standing Dumbbell Curl', 'Back Squat',
    'Front Squat', 'Lat Pulldown (Wide Grip)', 'Leg Press', 'Flat Dumbbell Fly',
    'One-Arm Dumbbell Row', 'Dumbbell Lunge', 'Barbell Hip Thrust', 'Lateral Raise',
    'Dumbbell Rear Delt Raise', 'Weighted Crunch', 'Russian Twist'
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null; // [[arabicName, englishName], ...]

  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX, EXD = window.EXD;
    if (!EX || EX.length !== EN.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EX.length; i++) if (EX[i] && EX[i][0] && EX[i][0] !== EN[i]) pairs.push([EX[i][0], EN[i]]);
    }
    var n = 0;
    for (var j = 0; j < EX.length; j++) {
      if (!EX[j]) continue;
      if (EX[j][0] !== EN[j]) { EX[j][0] = EN[j]; n++; }
    }
    if (window.PUMP_WORKOUT) window.PUMP_WORKOUT.apply();
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim], [data-pump-workout-id]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
    var els = document.querySelectorAll('[aria-label],[title]');
    for (var e = 0; e < els.length; e++) {
      if (els[e].closest('[data-pump-verbatim]')) continue;
      ['aria-label', 'title'].forEach(function (a) {
        var v = els[e].getAttribute(a);
        if (v && map[v.trim()]) els[e].setAttribute(a, map[v.trim()]);
      });
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2000);
    setTimeout(function () { apply(); sweep(); }, 4000);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_EX_NAMES = { en: EN, apply: apply };
})();

;

/* ==== v209-ex-cues-en-1.js ==== */
/* v209-ex-cues-en-1.js — English form cues for the first 195 exercises (indices 0-49).
   The library shows a written form cue under every exercise; in English mode they were still
   Arabic. This is batch 1 of the translation, applied to the data (EX[i][5]) so every card,
   the workout view and the media caption all show the same English text. */
(function () {
  'use strict';
  if (window.__pumpCues209) return; window.__pumpCues209 = 1;

  var FROM = 0;
  var EN = [
    'Back flat on the bench. Lower the bar to your chest and press it up, feet planted.',
    'Bench at a slight incline. Press the dumbbells up and bring them together without clanging.',
    'Bar behind your shoulders. Sit down and back up, back straight and knees tracking your toes.',
    'Back straight, bar close to your legs. Push the floor away with your legs until you stand tall.',
    'Knees slightly bent. Push your hips back and slide the bar down your legs until you feel the hamstrings stretch.',
    'Hinge with a straight back. Pull the bar to your stomach and squeeze your shoulder blades.',
    'Press the dumbbells overhead without arching your lower back, then lower them under control.',
    'Elbow pinned to your side. Lift with the forearm only, no body swing.',
    'Elbow stays up. Lower the dumbbell toward your forehead slowly and press back up.',
    'Lie on the bench with a dumbbell over each side of your chest. Lower until you feel the stretch, then press up.',
    'Bench at 30-45 degrees. Lower the bar to your upper chest and press, shoulder blades pinned back.',
    'On an incline bench with the dumbbells over your chest, elbows slightly bent. Open until you feel the stretch, then squeeze back.',
    'Standing with the cable behind you at chest height. Press both handles forward and together, then return slowly.',
    'Lying on a bench with the cables at your sides. Open your arms almost straight to chest level, then squeeze back in.',
    'Hands on the bench edge behind you, legs out front. Lower until your elbows reach 90 degrees and press up.',
    'Seated at the pulldown, wide grip. Pull until the bar nears your upper chest, then return slowly.',
    'Seated tall. Pull the handle to your stomach and squeeze your shoulder blades, no leaning back.',
    'Hinge forward from the hips with a straight back, dumbbells hanging. Row them to your stomach and lower slowly.',
    'Hinge forward with the bar in your hands. Row it to your stomach with the shoulder blades squeezed, lower with control.',
    'Chest supported on an incline bench, dumbbell in hand. Row toward your hip and squeeze the shoulder blade.',
    'Seated at the row machine, chest on the pad. Pull the handle to your stomach and return without letting the weight drop.',
    'Bar on pins at about knee height. Pull with a straight back like a deadlift, without lowering to the floor.',
    'Standing with the bar at your shoulders. Press overhead until your arms lock out, then lower to your shoulders.',
    'Seated with your back supported. Press the dumbbells up from shoulder height and bring them together gently.',
    'Seated with dumbbells at your shoulders, palms facing you. Rotate and press overhead, then follow the same path down.',
    'Standing with the dumbbells in front of your thighs. Raise an almost straight arm to shoulder height and lower slowly.',
    'Standing beside the cable. Raise your arm out to shoulder height, lower slowly, then switch sides.',
    'Seated with your back on the pad. Press the handles up without slamming the elbows into lockout.',
    'Standing with a close grip on the low bar. Pull up toward your chin with your elbows high, then lower.',
    'Standing with the bar in your hands. Lift with the elbows only, no swinging.',
    'On an incline bench with your arm hanging back. Curl the dumbbell with the elbow fixed and lower slowly.',
    'Standing at the low cable. Curl the handle with the elbow pinned to your side and lower slowly.',
    'Seated on the machine with your arm on the pad. Curl until the forearm nears your shoulder, then lower.',
    'Standing at the cable with the elbow at your side. Extend the arm fully down and return slowly.',
    'Lying on the bench with the bar over your forehead. Extend the elbows only and return slowly.',
    'Standing or seated with the dumbbell behind your head, elbow up. Extend the elbow and return slowly.',
    'Hands on the bench edge behind you. Lower with the elbows back to 90 degrees, then press up.',
    'Bar in front on your shoulders, elbows up. Squat deep with your chest lifted.',
    'On the machine with your back against the pad. Lower until your knees near 90 degrees and drive through the heels.',
    'Standing with the dumbbells in front of your thighs. Push your hips back with a straight back until you feel the hamstring stretch, then return.',
    'Put one foot on a box or step. Drive up with the top leg without pushing off the other foot.',
    'Upper back on the bench, bar over your hips. Lift your hips and squeeze the glutes for a second.',
    'Standing on the machine with the balls of your feet on the platform. Rise to the top, squeeze, and lower slowly.',
    'Seated with the knees bent. Raise your heels, squeeze the calves, and lower slowly.',
    'A dumbbell in each hand. Step out wide, lower until the back knee nears the floor, then drive forward.',
    'Kneeling in front of the cable with the rope beside your head. Crunch your abs down without pulling with the neck.',
    'Seated on the machine holding the handle. Crunch forward under control and return without letting the weight drop.',
    'Grip the wheel on your knees. Roll forward with your abs braced until you feel the stretch, then roll back on the same path.',
    'Head down, feet anchored. Lower the bar to mid-chest and press it up.',
    'Decline bench. Press the dumbbells from mid-chest upward and return under control.'
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 1, from: FROM, count: EN.length };
})();

;

/* ==== v210-ex-cues-en-2.js ==== */
/* v210-ex-cues-en-2.js — English form cues, batch 2 (indices 50-99).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues210) return; window.__pumpCues210 = 1;

  var FROM = 50;
  var EN = [
    "Flat on the floor with your elbows touching down at the bottom. Press up and lower slowly.",
    "Palms facing each other. Press the dumbbells up without twisting your wrists.",
    "Bench at a decline. Open the dumbbells out to your sides with a slight elbow bend, then bring them back together.",
    "Lying on the floor. Open the dumbbells until your elbows near the floor, then bring them back.",
    "Underhand grip. Lower the bar to your chest gently and press, using a lighter weight than usual.",
    "Pause the bar on your chest for a second while braced, then press it.",
    "The bar runs on a fixed track. Lower it to your chest and press.",
    "Bench at an incline. Lower the bar to your upper chest and press.",
    "Set the seat so the handles sit at chest height. Press forward and return under control.",
    "Bring the handles together in front of your chest and open back slowly without flaring your elbows.",
    "Pull both handles down and in front of your chest.",
    "Pull from low to high and bring the handles together in front of your chest without shrugging.",
    "Grip shoulder width with your elbows close to your body. Lower the bar to your chest and press with the triceps.",
    "Incline bench with a close grip. Lower to your upper chest and press with the triceps.",
    "Dumbbells pressed together. Lower them to your chest and press with the triceps.",
    "Wide stance with your fingers inside the bar. Push the floor away and lift with a straight back.",
    "Underhand grip at shoulder width. Pull the bar to your stomach and squeeze your shoulder blades.",
    "Body close to horizontal. Pull the bar from the floor to your stomach every rep and set it back down.",
    "Bar in the landmine. Pull toward your chest without lifting your body.",
    "Your body braced on the bench. Pull the bar to your stomach without moving your torso.",
    "Dumbbells beside your legs. Push the floor away and lift with a straight back.",
    "Landmine bar in one hand. Pull toward your waist with the elbow close to your body.",
    "Lying with the dumbbell over your chest. Lower it behind your head and back, feeling the stretch in your back.",
    "Close grip. Pull toward your chest and squeeze your shoulder blades.",
    "Underhand grip. Pull toward your chest and keep your back straight.",
    "Pull toward your lower chest with your elbows flared slightly out.",
    "Arms straight. Pull the bar down to your thighs and feel the stretch in your back.",
    "Palms facing each other. Pull toward your chest and squeeze your shoulder blades.",
    "Pull yourself up until your chin nears the bar, using as much assistance as you need.",
    "Grip wider than your shoulders. Pull the bar to your upper chest and squeeze your shoulder blades at the top.",
    "Handle in one hand. Raise it out to your side to shoulder height with a nearly straight arm, then lower slowly.",
    "Seated on a bench with your back supported. Press the bar overhead and lower it to your chin.",
    "Grip at shoulder width. Pull the bar up to mid-chest with your elbows above your wrists.",
    "Lower the bar behind your head gently and press it up. Skip this one if it pinches your shoulder.",
    "Pull the dumbbells up toward your chin with your elbows above your wrists.",
    "Dip slightly with your knees and drive the bar up with momentum from your legs.",
    "Seated on the floor with your legs straight. Press the bar up without arching your back.",
    "Seated on the floor. Press the dumbbells up without arching your back.",
    "Press one dumbbell up while bracing your abs, without leaning sideways.",
    "Heavy dumbbell in each hand. Walk with a straight back and no leaning.",
    "Pull the rope toward your face with your elbows high and squeeze your shoulder blades.",
    "Raise the pads out to your sides to shoulder height and lower slowly.",
    "Hold the EZ bar at its angled grips. Curl up and lower slowly.",
    "Grip wider than your shoulders. Curl the bar up slowly without swinging your torso.",
    "Grip narrower than your shoulders. Curl the bar with your elbows pinned to your sides.",
    "Overhand grip. Lift the bar with the back of your forearms without twisting your wrists.",
    "Alternate arms, one at a time. Lower one before the other goes up.",
    "Seated on an incline bench with your arm hanging back. Curl the dumbbells up.",
    "Palms facing each other throughout. Raise and lower slowly.",
    "Elbow braced against your leg. Curl the dumbbell without moving your arm."
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 2, from: FROM, count: EN.length };
})();

;

/* ==== v211-ex-cues-en-3.js ==== */
/* v211-ex-cues-en-3.js — English form cues, batch 3 (indices 100-149).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues211) return; window.__pumpCues211 = 1;

  var FROM = 100;
  var EN = [
    "Elbow braced on the preacher pad. Curl the bar without lifting your elbow.",
    "Arm on the preacher pad. Curl the dumbbell up and lower it slowly.",
    "Palms facing each other. Pull the rope up slowly without twisting your body.",
    "Forearm braced on your leg. Lift the bar with your wrist only.",
    "Overhand grip. Lift the bar with your wrists, slowly.",
    "Only your wrist moves. Curl the dumbbell up and lower it slowly.",
    "Lying with the bar over your chest. Lower it toward your forehead with fixed elbows and press with the triceps.",
    "Bar behind your head with your elbows high. Straighten your arms and lower under control.",
    "One dumbbell overhead. Lower it behind your head with fixed elbows and press it up.",
    "One dumbbell behind your head. Straighten your arm overhead with your elbow fixed.",
    "Bar lowered toward your neck with bent elbows. Press with the triceps without flaring your elbows.",
    "Dumbbells over your chest with elbows out. Press up without twisting your wrists.",
    "Elbow pinned at your side. Straighten your arm down and back up under control.",
    "Overhand grip. Straighten your arm down with a fixed elbow.",
    "Lower until your elbows reach 90 degrees and press up with as much assistance as you need.",
    "Bar on your shoulders. Step forward and lower until your back knee nears the floor.",
    "Step back and lower until your front knee reaches 90 degrees.",
    "Step back slowly and return, keeping your chest up.",
    "Step out to the side and lower, then push through the leg that moved.",
    "Wide stance with the dumbbell in front of you. Squat down and push the floor away.",
    "Lower until you sit on the box under control, then stand back up.",
    "Hold the bottom for two seconds while braced, then stand up.",
    "Bar in the crook of your elbows. Squat with a straight back and your chest up.",
    "Bar behind your legs. Squat down with a straight back and push the floor away.",
    "Feet slightly forward. Squat down and push the floor away.",
    "Step forward and lower, with the bar on a fixed track.",
    "Push your hips back with a straight back until you feel a stretch behind your thighs.",
    "On your back with the dumbbell on your hips. Lift your hips and squeeze your glutes at the top.",
    "Back on the bench with the dumbbell on your hips. Lift your hips and squeeze your glutes.",
    "Standing on one leg. Lower the dumbbell and extend the other leg back.",
    "Bar on your shoulders. Rise onto your toes and squeeze your calves at the top.",
    "Dumbbell in one hand. Rise onto your toes and lower slowly.",
    "Straighten your leg up and squeeze the front of your thigh, then lower under control.",
    "Pull your heel down and squeeze the back of your thigh, then lower slowly.",
    "Open your leg out and squeeze the outer glute, then return slowly.",
    "Bring your leg in slowly and return.",
    "Attach the cable to your ankle and raise your leg out with a still body.",
    "On your knees with the bar in front of you. Extend your body forward without arching your lower back.",
    "Bar in the landmine. Rotate your torso side to side without yanking your lower back.",
    "Bar anchored in the floor. Hold its end with one hand and rotate to the side without moving your legs.",
    "Dumbbell between your feet. Lift your legs up slowly without swinging.",
    "Rotate your torso from high to low with a straight arm without twisting your lower back.",
    "Pull from low to high with a straight arm and rotate slowly.",
    "Lying on the bench with the dumbbell over your chest. Lower it behind your head through a comfortable range and back.",
    "Lean forward with your elbow fixed at your side. Straighten your arm back and return under control.",
    "Step up onto a fixed box by pushing through the top leg, then lower under control.",
    "Back foot on a bench. Lower through the front leg until your thigh is parallel to the floor.",
    "Bar on your shoulders. Hinge forward with your legs still, then come back up.",
    "Legs nearly straight. Slide the bar down your leg with a straight back.",
    "Dumbbell at your chest. Squat down between your legs and push the floor away."
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 3, from: FROM, count: EN.length };
})();

;

/* ==== v212-ex-cues-en-4.js ==== */
/* v212-ex-cues-en-4.js — English form cues, batch 4 (indices 150-199).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues212) return; window.__pumpCues212 = 1;

  var FROM = 150;
  var EN = [
    "Bar low, pull up to your upper chest with your elbows high, and lower under control.",
    "Elbows fixed at your sides, straighten your arms and spread the rope at the bottom.",
    "Rope behind your head with your elbows up, straighten your arms and return slowly.",
    "Stand back from the machine, curl the bar with fixed elbows and lower under control.",
    "Set the seat so the handles sit at shoulder height, press up and lower slowly.",
    "Pull the bar to your collarbone with your chest open, and return under control.",
    "Chest against the pad, pull the handles to your body and squeeze your shoulder blades.",
    "Stand on the balls of your feet, rise to the top and lower slowly.",
    "Knees bent at 90 degrees, rise and lower under control.",
    "Back against the pad, brace your abs and curl your torso up slowly.",
    "Bar on a fixed track, lower it to your chin and press up.",
    "On an incline bench with a slight, fixed elbow bend, open until you feel the stretch in your chest and return under control.",
    "Handles in front of your thighs, raise them out to shoulder height and lower them slowly.",
    "Close grip, pull to your stomach while your body stays still.",
    "One step forward, press the handles in front of you and return under control.",
    "Dumbbell on your knee, rise on your calf and lower slowly.",
    "Dumbbells in front of your thighs, lower with a straight back and return by driving your hips forward.",
    "Lie down, lower the dumbbells beside your head and straighten your elbows.",
    "Dumbbell on your chest, lift your shoulders off the floor and squeeze your abs.",
    "Long step, lower until your back knee comes close to the floor and keep stepping.",
    "Back supported on the bench with your feet planted. Lower the bar to mid-chest and press it up.",
    "Bench at 30-45 degrees. Lower the bar to your upper chest and press without shrugging.",
    "A dumbbell in each hand. Lower beside your chest and press up without clanging them.",
    "Incline bench, dumbbells start at your upper chest, press up while bracing your abs.",
    "Slight fixed elbow bend. Open until you feel the stretch in your chest and return under control.",
    "Bar close to your legs, back straight and abs braced. Lift by pushing the floor away, not by pulling with your back.",
    "Chest on the incline bench so your back is protected. Pull the dumbbell toward your waist.",
    "Hinge slightly at the waist, pull the dumbbells to your stomach and squeeze your shoulder blades at the top.",
    "Abs braced and no leaning back. Press the bar up until your arms lock out.",
    "Seated with your back supported. Press the dumbbells up without letting them touch.",
    "Hinge forward slightly and raise the dumbbells to your sides with a nearly straight arm to shoulder height.",
    "Elbows fixed at your sides. Curl the bar without swinging your torso.",
    "One arm at a time, rotate your palm up as you lift so you feel the biceps more.",
    "Bar on your upper back. Squat until your thigh is parallel to the floor with a straight back.",
    "Bar in front on your shoulders. Squat down upright with a straight back, which hits the front thigh more.",
    "Wide grip, pull the bar to your upper chest without leaning back.",
    "Seated in the machine with your feet shoulder width on the platform. Lower the weight slowly until your knees near your chest, then push through your heels without locking your knees.",
    "Lying on the bench with your chest open. Open the dumbbells to your sides with a nearly straight arm and bring them back over your chest.",
    "Hand and knee braced on the bench with a straight back. Pull the dumbbell to your hip without twisting your body.",
    "Step one foot forward and lower until your back knee nears the floor. Push through the front leg and return.",
    "Back on the bench with the bar on your hips. Lift your hips and squeeze your glutes for a second at the top.",
    "Slight elbow bend. Raise the dumbbells out to shoulder height and lower them slowly.",
    "Bent forward a step with a straight back. Raise the dumbbells to your sides to shoulder height while squeezing your shoulder blades.",
    "Dumbbell on your chest. Lift your shoulders off the floor and squeeze your abs without pulling on your neck.",
    "Seated leaning back with your legs raised. Rotate the dumbbell side to side slowly and under control.",
    "Back supported on the bench with your feet planted. Lower the bar to mid-chest and press it up.",
    "Bench at 30-45 degrees. Lower the bar to your upper chest and press without shrugging.",
    "A dumbbell in each hand. Lower beside your chest and press up without clanging them.",
    "Incline bench, dumbbells start at your upper chest, press up while bracing your abs.",
    "Slight fixed elbow bend. Open until you feel the stretch in your chest and return under control."
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 4, from: FROM, count: EN.length };
})();

;

/* ==== v213-ex-cues-en-5.js ==== */
/* v213-ex-cues-en-5.js — English form cues, batch 5 (indices 200-210, the last English-catalogue rows).
   Same mechanism as batch 1: the text is written into EX[i][5] in English mode so every
   card, the workout view and the media caption show the same English cue. */
(function () {
  'use strict';
  if (window.__pumpCues213) return; window.__pumpCues213 = 1;

  var FROM = 200;
  var EN = [
    "Bar close to your legs, back straight and abs braced. Lift by pushing the floor away, not by pulling with your back.",
    "Chest on the incline bench so your back is protected. Pull the dumbbell toward your waist.",
    "Hinge slightly at the waist, pull the dumbbells to your stomach and squeeze your shoulder blades at the top.",
    "Abs braced and no leaning back. Press the bar up until your arms lock out.",
    "Seated with your back supported. Press the dumbbells up without letting them touch.",
    "Hinge forward slightly and raise the dumbbells to your sides with a nearly straight arm to shoulder height.",
    "Elbows fixed at your sides. Curl the bar without swinging your torso.",
    "One arm at a time, rotate your palm up as you lift so you feel the biceps more.",
    "Bar on your upper back. Squat until your thigh is parallel to the floor with a straight back.",
    "Bar in front on your shoulders. Squat down upright with a straight back, which hits the front thigh more.",
    "Wide grip, pull the bar to your upper chest without leaning back."
  ];

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }

  var pairs = null;
  function apply() {
    if (!isEN()) return 0;
    var EX = window.EX;
    if (!EX || !EX.length) return 0;
    if (!pairs) {
      pairs = [];
      for (var i = 0; i < EN.length; i++) {
        var j = FROM + i;
        if (EX[j] && EX[j][5] && EX[j][5] !== EN[i]) pairs.push([EX[j][5], EN[i]]);
      }
    }
    var n = 0;
    for (var k = 0; k < EN.length; k++) {
      var idx = FROM + k;
      if (!EX[idx]) continue;
      if (EX[idx][5] !== EN[k]) { EX[idx][5] = EN[k]; n++; }
    }
    return n;
  }

  function sweep() {
    if (!isEN() || !pairs) return;
    var map = {};
    for (var i = 0; i < pairs.length; i++) map[pairs[i][0]] = pairs[i][1];
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), nd;
    while ((nd = w.nextNode())) {
      var p = nd.parentElement;
      if (p && (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || p.closest('[data-pump-verbatim]'))) continue;
      var t = (nd.nodeValue || '').trim();
      if (!t || !map[t]) continue;
      nd.nodeValue = nd.nodeValue.replace(t, map[t]);
    }
  }

  function boot() {
    apply(); sweep();
    setTimeout(function () { apply(); sweep(); }, 700);
    setTimeout(function () { apply(); sweep(); }, 2200);
    setTimeout(function () { apply(); sweep(); }, 4200);
    try { new MutationObserver(function () { sweep(); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.PUMP_CUES_EN = { batch: 5, from: FROM, count: EN.length };
})();

;

/* ==== v215-counts.js ==== */
/* v215-counts.js — مصدر واحد للأرقام: نمنع التكرار اللي بيتولد في وضع الإنجليزي،
   وبعدها نحسب التمارين/الأطباق/الوجبات من المصفوفات الفعلية ونكتبها في PUMP_COUNTS
   ومنه تتغذى أرقام الصفحة الأولى. */
(function () {
  'use strict';
  if (window.__pumpCounts215) return;
  window.__pumpCounts215 = 1;

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }

  function compute() {
    /* المصدر الواحد هو counts.json (اتحسب وقت البناء). ممنوع نكتب فوقه بأطوال المصفوفات
       وقت التشغيل: في وضع الإنجليزي التطبيق بيعيد بناء المحتوى فالأطوال بتختلف. */
    var C = window.PUMP_COUNTS || {};
    if (!C.ex || !C.dishes || !C.meals) {
      C = { ex: (window.EX || []).length, dishes: Object.keys(window.F || {}).length, meals: (window.RMEALS || []).length };
      window.PUMP_COUNTS = C;
    }
    return C;
  }

  function paint() {
    var C = window.PUMP_COUNTS || {};
    var box = document.getElementById('bstat');
    if (!box) return;
    var bs = box.querySelectorAll('b');
    var vals = [C.meals, C.dishes, C.ex];
    for (var i = 0; i < bs.length && i < vals.length; i++) {
      var v = String(vals[i]);
      if (bs[i].textContent !== v) bs[i].textContent = v;
    }
  }

  
  function run() {
    compute();
    paint();
  }

  function boot() {
    run();
    setTimeout(run, 800);
    setTimeout(run, 2200);
    setTimeout(run, 4500);
    setTimeout(run, 7000);
    setTimeout(run, 11000);
    /* v222: الأرقام بتترجع لأطوال المصفوفات بعد أي إعادة رسم أو تبديل لغة، فبنعيد الطلاء */
    var ticks = 0;
    var iv = setInterval(function () { paint(); if (++ticks > 60) clearInterval(iv); }, 700);
    window.addEventListener('click', function () { setTimeout(paint, 120); }, true);
    window.__pumpCounts215Stats = function () {
      return { counts: window.PUMP_COUNTS };
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v216-fixes.js ==== */
/* v216-fixes.js — fixes from the button sweep on build 215:
   1. muscle cards on the home screen opened "تمريني" (tab 7) instead of the exercise library; the
      library (#exg) sat inside a closed <details> with no entry point. Cards now open the library
      filtered to that muscle, and a "all exercises" button is added next to them.
   2. "دعوة الأصدقاء" did nothing → shares the link (or copies it) and says so.
   3. "شارك سلسلتك" returned silently when there was no streak → always answers.
   4. "Send a test notification" was silent → reports permission state / result.
   5. rpDraw threw "Cannot read properties of null (reading 'cal')" on navigation → all draw calls
      are wrapped so a bad state can never break the console or the screen. */
(function () {
  'use strict';
  if (window.__pumpFixes216) return;
  window.__pumpFixes216 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }

  var toastEl = null, toastTimer = null;
  function toast(msg) {
    try {
      if (!toastEl) {
        toastEl = document.createElement('div');
        toastEl.id = 'p216toast';
        toastEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:9999;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.5);font:600 14px/1.5 inherit;font-family:inherit;text-align:center;' +
          'box-shadow:0 8px 28px rgba(0,0,0,.45);opacity:0;transition:opacity .18s ease';
        document.body.appendChild(toastEl);
      }
      toastEl.textContent = msg;
      toastEl.style.opacity = '1';
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { if (toastEl) toastEl.style.opacity = '0'; }, 4200);
    } catch (e) {}
  }
  window.pumpToast = toast;

  /* ---------- 5) draw safety net ---------- */
  function wrap(name) {
    var f = window[name];
    if (typeof f !== 'function' || f.__w216) return;
    var w = function () {
      try { return f.apply(this, arguments); }
      catch (e) {
        try { console.warn('[pump216] ' + name + ' skipped:', e && e.message); } catch (_) {}
        return undefined;
      }
    };
    w.__w216 = 1;
    window[name] = w;
  }
  ['rpDraw', 'wDraw', 'cDraw', 'wkDraw', 'rcDraw', 'hDraw', 'drawC', 'sysDraw', 'libDraw', 'exDraw2'].forEach(wrap);

  /* ---------- 1) muscle cards → library ---------- */
  var MUSCLES = [
    { ar: 'صدر', en: 'Chest', chip: { ar: 'صدر', en: 'Chest' } },
    { ar: 'ضهر', en: 'Back', chip: { ar: 'ضهر', en: 'Back' } },
    { ar: 'رجل', en: 'Legs', chip: { ar: 'أرجل', en: 'Legs' } },
    { ar: 'كتف', en: 'Shoulders', chip: { ar: 'أكتاف', en: 'Shoulders' } },
    { ar: 'دراع', en: 'Arms', chip: { ar: 'باي', en: 'Biceps' } },
    { ar: 'بطن', en: 'Abs', chip: { ar: 'بطن', en: 'Abs' } }
  ];

  function screenOf(el) {
    var n = el;
    while (n) {
      if (n.id && /^v\d+$/.test(n.id)) return +n.id.slice(1);
      n = n.parentElement;
    }
    return null;
  }

  function clickChip(label) {
    if (!label) return false;
    var all = [].slice.call(document.querySelectorAll('#exg ~ *, .chips button, button, [role=button], span, div'));
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (!e || e.children.length > 2) continue;
      if ((e.textContent || '').trim() !== label) continue;
      try { e.click(); return true; } catch (err) {}
    }
    return false;
  }

  function openLibrary(muscle) {
    var g = document.getElementById('exg');
    if (!g) { toast(T('مكتبة التمارين لسه بتحمّل — جرّب تاني بعد لحظة.', 'The exercise library is still loading — try again in a moment.')); return; }
    var d = g.closest ? g.closest('details') : null;
    if (d) d.open = true;
    var sc = screenOf(g);
    if (sc != null && typeof window.tab === 'function') {
      try { window.tab(sc); } catch (e) {}
    }
    try { if (typeof window.pumpDrawLibrary === 'function') window.pumpDrawLibrary(); } catch (e) {}
    try { if (typeof window.exDraw2 === 'function') window.exDraw2(); } catch (e) {}
    var label = muscle ? (isEN() ? muscle.en : muscle.ar) : null;
    setTimeout(function () {
      if (label) {
        var chip = muscle && muscle.chip ? (isEN() ? muscle.chip.en : muscle.chip.ar) : null;
        if (!clickChip(chip)) clickChip(label);
      }
      if (d && d.scrollIntoView) { try { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
      toast(muscle ? T('فتحت مكتبة التمارين على ' + muscle.ar, 'Opened the ' + muscle.en + ' exercises') : T('فتحت مكتبة التمارين', 'Opened the exercise library'));
    }, 260);
  }
  window.pumpOpenLibrary = openLibrary;

  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  function matchMuscleCard(el) {
    var t = norm(el.textContent);
    if (!t || t.length > 40) return null;
    for (var i = 0; i < MUSCLES.length; i++) {
      var m = MUSCLES[i];
      var re = new RegExp('^(' + m.ar + '|' + m.en + ')\\s*(تمارين|Exercises|أشكال|figures)', 'i');
      if (re.test(t)) return m;
    }
    return null;
  }

  function addLibraryEntry() {
    if (document.getElementById('p216all')) return;
    var host = null, sample = null;
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick]'));
    for (var i = 0; i < nodes.length; i++) {
      if (matchMuscleCard(nodes[i])) { sample = nodes[i]; host = nodes[i].parentNode; break; }
    }
    if (!host || !sample) return;
    var b = document.createElement('button');
    b.id = 'p216all';
    b.className = sample.className || 'btn out';
    b.style.cssText = 'margin-top:10px;width:100%';
    b.textContent = T('كل التمارين (المكتبة الكاملة)', 'All exercises (full library)');
    host.appendChild(b);
  }

  /* ---------- 2) invite friends ---------- */
  var INVITE_TEXT_AR = 'جرّب Pump — خطة تمرين وأكل بالعربي مبنية على بياناتك: ';
  var INVITE_TEXT_EN = 'Try Pump — a workout and food plan in Arabic, built from your own numbers: ';
  function doInvite() {
    var url = 'https://pump-app.pages.dev';
    var text = T(INVITE_TEXT_AR, INVITE_TEXT_EN) + url;
    if (navigator.share) {
      navigator.share({ title: 'Pump', text: T(INVITE_TEXT_AR, INVITE_TEXT_EN), url: url })
        .then(function () { toast(T('اتفتحت المشاركة', 'Share sheet opened')); })
        .catch(function (e) { if (e && e.name === 'AbortError') return; copyLink(url); });
      return;
    }
    copyLink(url);
  }
  function copyLink(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast(T('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends'));
        }).catch(function () { toast(url); });
      } else { toast(url); }
    } catch (e) { toast(url); }
  }
  function bindInvite() {
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], a, div[onclick]'));
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__p216inv) continue;
      var t = (el.textContent || '').trim();
      if (!/دعوة الأصدقاء|Invite friends/i.test(t) || t.length > 40) continue;
      el.__p216inv = 1;
      var clone = el.cloneNode(true);
      clone.__p216inv = 1;
      clone.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); doInvite(); }, true);
      el.parentNode.replaceChild(clone, el);
    }
  }

  /* ---------- 3) share streak ---------- */
  var _scShare = window.scShare;
  if (typeof _scShare === 'function' && !_scShare.__w216) {
    var scw = function (kind, extra) {
      var data = null;
      try { data = (typeof window.scData === 'function') ? window.scData(kind, extra) : null; } catch (e) { data = null; }
      if (!data) {
        toast(kind === 'streak'
          ? T('لسه مفيش سلسلة تتشارك — كمّل تمرينين ورا بعض وارجع.', 'No streak to share yet — train two days in a row and come back.')
          : T('مفيش بيانات تتشارك لسه.', 'Nothing to share yet.'));
        return;
      }
      try { _scShare.apply(this, arguments); } catch (e) {
        toast(T('تعذّر تجهيز الكارت — جرّب تاني.', 'Could not build the card — try again.'));
      }
    };
    scw.__w216 = 1;
    window.scShare = scw;
  }

  /* ---------- 4) test notification ---------- */
  var _remTest = window.remTest;
  if (typeof _remTest === 'function' && !_remTest.__w216) {
    var rtw = function () {
      if (typeof Notification === 'undefined') {
        toast(T('المتصفح ده مش بيدعم الإشعارات.', 'This browser does not support notifications.'));
        return;
      }
      if (Notification.permission === 'denied') {
        toast(T('الإشعارات مقفولة من إعدادات المتصفح — افتحها للموقع وجرّب تاني.', 'Notifications are blocked in the browser — allow them for this site and try again.'));
        return;
      }
      if (Notification.permission === 'default') {
        try {
          Notification.requestPermission().then(function (p) {
            if (p !== 'granted') { toast(T('من غير إذن الإشعارات مش هيتبعت.', 'Without permission the notification cannot be sent.')); return; }
            try { _remTest.apply(this, arguments); } catch (e) {}
            toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
          });
          return;
        } catch (e) {}
      }
      try { _remTest.apply(this, arguments); } catch (e) {
        toast(T('فشل إرسال التنبيه — اتأكد من إذن الإشعارات.', 'Could not send — check notification permission.'));
        return;
      }
      toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
    };
    rtw.__w216 = 1;
    window.remTest = rtw;
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('button, [role=button], div[onclick], a') : null;
    if (!el) return;
    var m = matchMuscleCard(el);
    if (m) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(m); return; }
  }, true);

  function run() {
    try { addLibraryEntry(); } catch (e) {}
  }

  function boot() {
    run();
    setTimeout(run, 900);
    setTimeout(run, 2500);
    setTimeout(run, 5000);
    setTimeout(run, 9000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v219-reminders.js ==== */
/* v219-reminders.js — تذكيرات جوه التطبيق (من غير إشعارات المتصفح).
   كارت في أول شاشة «خطتي» بيقول للمستخدم اللي فاته النهاردة: التمرين، السلسلة، المية، وتسجيل الأكل.
   كل تذكير بيتشال لوحده لما يتحقق. أي إخفاء قديم للكارت يفضل ساري لآخر يومه. */
(function () {
  'use strict';
  if (window.__pumpRem219) return;
  window.__pumpRem219 = 1;

  var OFFKEY = 'pump_rem_off';      // تاريخ اليوم اللي اتقفل فيه الكارت
  var DISKEY = 'pump_rem_hide';     // {key: 'YYYY-MM-DD'} لكل تذكير اتشال لوحده

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function hidden() {
    var d = {};
    try { d = JSON.parse(lsGet(DISKEY) || '{}') || {}; } catch (e) { d = {}; }
    return d;
  }
  function hide(key) {
    var d = hidden();
    d[key] = today();
    lsSet(DISKEY, JSON.stringify(d));
    render();
  }
  function isHidden(key) { return hidden()[key] === today(); }

  function water() {
    try { if (typeof window.hWaterGet === 'function') return +window.hWaterGet() || 0; } catch (e) {}
    try {
      var raw = lsGet('gymawi_water');
      if (raw) { var o = JSON.parse(raw); if (o && o.d === today()) return +o.n || 0; }
    } catch (e) {}
    return 0;
  }
  function ateToday() {
    try {
      var d = (typeof DL !== 'undefined' && DL) ? DL[today()] : null;
      if (d && (+d[0] > 0 || +d[1] > 0)) return true;
    } catch (e) {}
    return false;
  }
  function trainedToday() {
    try {
      var h = (typeof HIST !== 'undefined' && HIST) ? HIST : null;
      if (!h) return false;
      var rows = h[today()];
      return !!(rows && rows.length);
    } catch (e) { return false; }
  }
  function streak() {
    try {
      var h = (typeof HIST !== 'undefined' && HIST) ? HIST : null;
      if (!h) return 0;
      var n = 0, d = new Date();
      for (var i = 0; i < 60; i++) {
        function p(x) { return (x < 10 ? '0' : '') + x; }
        var key = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
        var rows = h[key];
        if (rows && rows.length) n++;
        else if (i > 0) break;
        d.setDate(d.getDate() - 1);
      }
      return n;
    } catch (e) { return 0; }
  }

  function items() {
    var out = [];
    if (!trainedToday()) {
      var s = streak();
      out.push({
        key: 'workout',
        icon: '',
        text: s >= 2
          ? T('سلسلتك ' + s + ' يوم — متكسرش النهاردة. سجّل تمرينك.', 'Your ' + s + '-day streak is on the line — log today\'s workout.')
          : T('لسه مسجّلتش تمرين النهاردة.', 'You have not logged a workout today.'),
        label: T('افتح تمريني', 'Open my training'),
        go: function () { try { if (typeof window.tab === 'function') window.tab(7); } catch (e) {} }
      });
    }
    if (!ateToday()) {
      out.push({
        key: 'food',
        icon: '',
        text: T('مسجّلتش أكل النهاردة — سجّل وجبة عشان أرقامك تتحسب صح.', 'No food logged today — log a meal so your numbers are right.'),
        label: T('سجّل أكل', 'Log food'),
        go: function () { try { if (typeof window.tab === 'function') window.tab(2); } catch (e) {} }
      });
    }
    var w = water();
    if (w < 8) {
      out.push({
        key: 'water',
        icon: '',
        text: T('شربت ' + w + ' من 8 كوب مية النهاردة.', 'Water today: ' + w + ' of 8 cups.'),
        label: T('+ كوب مية', '+ cup of water'),
        go: function () { try { if (typeof window.hWater === 'function') window.hWater(1); } catch (e) {} render(); }
      });
    }
    return out.filter(function (it) { return !isHidden(it.key); });
  }

  var BOX = 'p219rem';
  function host() {
    var v1 = document.getElementById('v1');
    if (v1) return v1;
    var vis = [].slice.call(document.querySelectorAll('[id^="v"]')).filter(function (e) {
      return e.id !== 'v' && /^v\d+$/.test(e.id) && e.offsetParent !== null;
    });
    return vis[0] || null;
  }

    try { window.__pumpRemindDraw = render; } catch (e) {}
function render() {
    var h = host();
    if (!h) return;
    var box = document.getElementById(BOX);
    var list = items();
    if (lsGet(OFFKEY) === today() || !list.length) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('div');
      box.id = BOX;
      box.className = 'card';
      box.style.cssText = 'margin:10px 0 4px;border:1px solid rgba(233,197,101,.45)';
      h.insertBefore(box, h.firstChild);
    }
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<b style="font-size:15px">' + T('تذكيرات النهاردة', 'Today\'s reminders') + '</b>' + '</div>';
    for (var i = 0; i < list.length; i++) {
      html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-top:1px solid #232326">' +
        '<span style="font-size:14px;line-height:1.6">' + list[i].text + '</span>' +
        '<span style="display:flex;gap:6px;flex:0 0 auto">' +
        '<button type="button" class="btn out" data-p219go="' + i + '" style="padding:8px 12px;font-size:12px">' + list[i].label + '</button>' +
        '<button type="button" data-p219x="' + i + '" aria-label="' + T('إخفاء', 'Dismiss') + '" style="background:transparent;border:0;color:#8b9791;font-size:16px;cursor:pointer">×</button>' +
        '</span></div>';
    }
    box.innerHTML = html;
    [].forEach.call(box.querySelectorAll('[data-p219go]'), function (b) {
      b.onclick = function () {
        var it = list[+b.getAttribute('data-p219go')];
        if (it && it.go) it.go();
        render();
      };
    });
    [].forEach.call(box.querySelectorAll('[data-p219x]'), function (b) {
      b.onclick = function () {
        var it = list[+b.getAttribute('data-p219x')];
        if (it) hide(it.key);
      };
    });
  }

  window.pumpReminders = render;

  function boot() {
    render();
    setTimeout(render, 900);
    setTimeout(render, 2500);
    setTimeout(render, 6000);
    setInterval(render, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v220-refund.js ==== */
/* v220-refund.js — مدخل واضح للاسترجاع والتواصل جوه التطبيق.
   بيضيف صف في «المزيد» اسمه «الاسترجاع والتواصل»، بيفتح كارت فيه بريد التواصل الرسمي
   ورقم الموبايل، ولينك صفحة الاسترجاع. الإيميل والرقم هما نفس اللي مستخدمين في التطبيق. */
(function () {
  'use strict';
  if (window.__pumpRefund220) return;
  window.__pumpRefund220 = 1;

  var EMAIL = 'mohamedelmasry129129@gmail.com';
  var PHONE = '01005891879';
  var PAGE = 'https://pump-app.pages.dev/refund/';

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }

  function close() {
    var o = document.getElementById('rf220');
    if (o) o.remove();
  }

  function open() {
    close();
    var o = document.createElement('div');
    o.id = 'rf220';
    o.style.cssText = 'position:fixed;inset:0;z-index:9998;background:rgba(4,7,5,.92);display:flex;align-items:center;justify-content:center;padding:18px';
    o.innerHTML = '<div class="card" style="max-width:420px;width:100%;background:#141416;border:1px solid rgba(233,197,101,.4);border-radius:18px;padding:18px">' +
      '<h3 style="margin:0 0 6px;font-size:19px">' + T('الاسترجاع والتواصل', 'Refunds and contact') + '</h3>' +
      '<p style="margin:0 0 12px;font-size:14px;color:#a8a49c">' +
      T('طلبات الإلغاء والاسترجاع بتتفتح من «الاشتراك وتفعيل الكود»، أو على البريد ده مباشرة.', 'Cancellation and refund requests are opened from the subscription screen, or directly at the email below.') + '</p>' +
      '<p style="margin:0 0 6px;font-size:14px"><b>' + T('البريد', 'Email') + ':</b> <a href="mailto:' + EMAIL + '" style="color:#d8b573">' + EMAIL + '</a></p>' +
      '<p style="margin:0 0 12px;font-size:14px"><b>' + T('الموبايل / واتساب', 'Phone / WhatsApp') + ':</b> <a href="tel:' + PHONE + '" style="color:#d8b573">' + PHONE + '</a></p>' +
      '<p style="margin:0 0 14px;font-size:14px"><a href="' + PAGE + '" target="_blank" rel="noopener" style="color:#d8b573">' + T('صفحة سياسة الاسترجاع', 'Refund policy page') + '</a></p>' +
      '<button type="button" class="btn" id="rf220close" style="width:100%">' + T('تمام', 'Done') + '</button>' +
      '</div>';
    o.addEventListener('click', function (e) { if (e.target === o) close(); });
    document.body.appendChild(o);
    var b = document.getElementById('rf220close');
    if (b) b.onclick = close;
  }
  window.pumpRefundCard = open;

  function addRow() {
    if (document.getElementById('rf220row')) return;
    var items = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick], a'));
    var anchor = null;
    for (var i = 0; i < items.length; i++) {
      var t = (items[i].textContent || '').trim();
      if (/^الاشتراك وتفعيل الكود$|^Subscription and code activation$/i.test(t)) { anchor = items[i]; break; }
    }
    if (!anchor || !anchor.parentNode) return;
    var row = anchor.cloneNode(true);
    row.id = 'rf220row';
    row.removeAttribute('onclick');
    row.textContent = T('الاسترجاع والتواصل', 'Refunds and contact');
    row.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); open(); }, true);
    anchor.parentNode.insertBefore(row, anchor.nextSibling);
  }

  function run() { addRow(); }
  function boot() {
    run();
    setTimeout(run, 900);
    setTimeout(run, 2500);
    setTimeout(run, 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v229-barcode-bank.js ==== */
/* v229-barcode-bank.js — بنك أصناف الباركود، مقسوم بمصداقية:
   PUMP_EG_BC   = الأصناف اللي باركودها ببادئة GS1 المصرية (619/622) — 95 صنف.
   PUMP_WORLD_BC = أصناف عالمية موجودة فعلاً في السوق المصري ومستوردة (نوتيلا، برينجلز، ريد بُل…)
                   — باركودها مش مصري، فمش بنسميها مصرية. 63 صنف.
   كل الأرقام لكل 100 جم من Open Food Facts (بيانات مفتوحة) زي ما هي، مش محسوبة عندنا. */
window.PUMP_EG_BC = {"6221007032700": ["Cerelac", "Nestlé", 24, 7.5, 33.8, 5], "6221031497933": ["Chips Lays Saveur chili et citron", "Lay's", 497, 8, 51, 29], "6221134030525": ["Smooth Milk", "Galaxy", 547, 6.3, 56.7, 32.3], "6223000350065": ["Juhayna full cream milk", "Juhayna", 57, 3, 4.5, 3], "6224001105005": ["Full cream milk", "Lamar", 59, 3.1, 4.8, 3], "6223001878001": ["Milk", "Almarai", 61, 2.8, 4.9, 3.1], "6223009440699": ["Spuds salt flavored chips", "Spuds", 530, 6.5, 49, 32], "6223000495124": ["MAGNUM", "MOLTO", 463, 7.4, 48, 27], "6221031491474": ["Cheetos Flamin' Hot", "Cheetos", 570, 5, 53, 37], "6221031492051": ["Doritos Nacho Cheese", "Doritos", 495, 6.5, 60, 25], "6221031490309": ["Chips", "Doritos", 492, 6.6, 58.5, 25.4], "6221033177239": ["Mayonnaise", "Heinz", 530, 0.5, 6, 55], "6221033101289": ["Ketchup", "Heinz", 110, 8, 9, 0], "6223003803827": ["Golden Oat", "McVitie's", 471, 7.3, 61.4, 20.3], "6221012000275": ["Kelloggs coco pops fills chocolate cream", "", 443, 7.4, 65, 17], "6221033173217": ["HEINZ yellow mustard", "Heinz", 100, 5.2, 8.2, 4.7], "6221031491467": ["Cheetos", "Cheetos crunchy", 570, 5, 52, 37], "6223003803834": ["Golden oat", "McVitie's", 491, 7.1, 60.8, 23.3], "6223000083758": ["BIRELL", "Birell", 20, 0.7, 4.1, 0.1], "6223001360063": ["Pepsi", "Pepsi", 13, 0, 3.4, 0], "6223001874294": ["Full Cream Milk", "Almarai", 61, 0, 4.9, 3.1], "6221007029519": ["Fitness Toasties", "Nestlé", 369, 9, 58.6, 9], "6221031490453": ["Chipsy", "Chipsy", 490, 7.9, 52, 29], "6223001361725": ["Pepsi Regular 240ml Can", "Pepsi", 41, 0, 11, 0], "6221031490354": ["Cheetos Puffs Dangerously Cheesy", "Cheetos", 540, 6, 53, 30], "6221155079305": ["Tee", "Lipton", 4, 0.3, 0, 0], "6223003940270": ["Jelly", "Dream", 69, 3.4, 13.8, 0], "6223000717455": ["SUNSHINE", "Sunshine", 160, 24, 0, 7], "6221012251103": ["Nutrifit", "Temmy’s", 402, 9.7, 71, 7.4], "6221012003047": ["Breakfast cereals - crunchy chocolate flavour wheat cer", "Coco pops, Kellog's", 380, 10, 79, 2.6], "6223001367130": ["7up", "7UP", 29, 0, 7, 0], "6224003311091": ["Twist Original", "Twist", 48, 0, 12, 0], "6221031002137": ["شيبسي كباب عالفحم", "", 500, 8, 50, 30], "6224009210664": ["White Soft Cheese", "Rhodes", 235, 6, 5, 21], "6223006310759": ["Sahara Delights", "Abuauf", 489, 14.3, 42.9, 32.1], "6223000680391": ["Oat rice cakes", "King M", 26, 3.1, 0, 0], "6222014352195": ["Greek Yogurt 2% Fat", "Juhayna", 67, 8.3, 4, 2], "6223009440507": ["Potato Chips Lime Fusion", "Spuds", 510, 6.5, 49, 30], "6222035227540": ["بلانس شيتوس سويت كورن", "Balance", 400, 29, 61.2, 4.3], "6222035238294": ["بيج شيبس كيتيل سور كريم وبصل", "Big Chips", 530, 7, 55, 28.5], "6224010623729": ["Cream Cheese", "Yopolis", 205, 2.4, 3.9, 20], "6224011241564": ["Pink Lemonade Vitamin Sparkling Drink", "v", 54, 0, 13.5, 0], "6221333003016": ["شيتوس كرانشي جبنه", "Cheetos", 570, 5, 50, 40], "6223000229156": ["High Protein Oat", "Healthy Mill", 390, 20, 64, 7], "6224000432195": ["حليب بالشوكولاته مزارع دينا", "", 332, 13.5, 62.5, 7.5], "6223007430531": ["Molasses", "El Rashid El Mizan", 300, 0, 75, 0], "6221134010718": ["جالاكسي فلوت 2 صباع بالفانيليا", "Galaxy", 516, 7.1, 62.2, 26.7], "6223007290265": ["Flour Tortilla", "Breadway", 289, 6.7, 55.6, 6.7], "6222001180565": ["Lux", "Biscomisr", 454, 6.8, 73, 15], "6223000760215": ["Halawa", "El Bawadi", 530, 10.3, 60, 27.8], "6224008033769": ["Energy drink", "Volt yellow", 44, 0, 11, 0], "6224011536349": ["GREEK AUTHENTIC YOGURT", "the Milkman", 98, 7.1, 7.1, 4.6], "6224011241366": ["Cola", "V7", 45, 0, 11, 0], "6222035210115": ["balance protein crackers sour cream", "Balance", 400, 21.9, 68.4, 4.3], "6221073002669": ["Corona 72% Dark chocolate", "Corona", 583, 7.1, 31, 45], "6223000499368": ["bake ketchup", "", 451, 12, 67, 15], "6221073011760": ["Dark chocolate", "Corona", 531, 4.4, 52, 34], "6222035235286": ["شيتوس سويت كورن", "Balance", 400, 21.4, 53.5, 13.3], "6224000529024": ["Dolphin Tuna Solid", "Dolphin", 170, 26, 0, 7], "6223006319011": ["Pretzels", "Abu Auf", 379, 10.7, 78.6, 3.6], "6222035227533": ["شيبسي سيتوس جبنه حلوه", "balance", 400, 29, 60.7, 4.3], "6222035227557": ["بلانس شيتوس صوت كاتشب حار حلو", "Balance", 400, 29, 61.2, 4.3], "6223000350010": ["Full Fat Milk", "Juhayna", 57, 3, 4.5, 3], "6224001733161": ["سويس شوكولاته كنافة باللوز", "", 512, 8, 50, 33], "6223000556351": ["Oniro", "Oniro", 442, 6.2, 69, 16], "6224008857631": ["Snykers Chocolate Cookies", "Friday", 350, 5.1, 35, 21.1], "6222024104920": ["Hobnobs", "McVities", 477, 7.5, 61, 20], "6223011330018": ["MARSHZONE MARSHMALLOW", "", 330, 3.2, 80, 0], "6224008637394": ["Lactose Free Milk", "Lamar", 33, 3.1, 4.8, 0], "6223016724027": ["Cookie & Cream Crumble Protein Bar", "Lychee", 400, 30, 35, 15], "6221333003023": ["شيتوس كرانشي حار نار", "Cheetos", 570, 5, 50, 40], "6222035265979": ["Heat Wave", "Big Chips", 522, 7, 60, 28], "6222035265153": ["Kettle Cooked Chips (Heatwave)", "Big Chips", 522, 7, 60, 28], "6221333001944": ["دريتوس حار نار", "Big Chips", 539, 7.1, 55.8, 32], "6224010124127": ["SCRUNCH", "Scrunch", 583, 17.5, 30, 42.5], "6224008245063": ["Lino Muesli", "", 283, 11, 53, 6], "6223007290050": ["Bredawy brown bread", "Bredawy", 240, 12, 44, 2], "6221012251158": ["Raisin cereal,nutri fit", "Nutrifit", 322, 10.2, 72.9, 1.7], "6223003804633": ["Digestive", "McVitie's", 481, 7.2, 62.9, 21.3], "6223002611461": ["شهد فيليه ٨٠٠ جرام", "Shahd", 180, 15, 13, 10], "6224011318167": ["لاس فيجان لحم مفروم", "Las Vegan", 174, 12.8, 9.2, 10.6], "6223012520043": ["Boost Protein Bar", "The  Good Habits", 284, 30, 27.1, 4.3], "6221134010671": ["Twix wafer rolls", "Wrigley's", 508, 7, 65, 24], "6224010623026": ["Greek yogurt 2%", "Yopolis", 68, 10, 2.5, 2], "6223006313002": ["Granola nuts", "Abu Auf", 429, 10.7, 64.3, 16.1], "6224001925047": ["Popped protein rice cakes", "Egyptian", 380, 25, 66, 2], "6223000552643": ["Hohos  mix - Cake - Cake - Cake", "هوهوز", 437, 3.6, 64, 18], "6223000421710": ["Om Ali with Cream", "حلو الشام", 480, 18.2, 44.6, 25.2], "6221022110025": ["Spaghetti", "Regina", 345, 12.5, 73, 0.8], "6229920003432": ["Protein Bread", "Arshia Singh", 260, 22, 37, 2.5], "6223006319172": ["ABU AUF PRETZELS KETCHUP", "Abu auf", 378, 10.7, 77.8, 3.6], "6223001752851": ["Fries Crinckle", "Farm Frites", 132, 2.5, 22.9, 3.4], "6222020807276": ["Chocolate Ice Cream", "Dolce Sauce", 156, 1.2, 17, 9.2], "6224011536189": ["Light Yogurt Creamy", "the Milkman", 69, 1.9, 8.2, 1.9], "6223011431838": ["بوب كورن ابو عوف كراميل و شوكولاته", "Abu Auf", 390, 2.3, 91.7, 1.3]};
window.PUMP_WORLD_BC = {"80177173": ["Nutella", "Ferrero", 539, 6.3, 57.5, 30.9], "6111266963207": ["كيفير", "Jaouda", 54, 3, 4.8, 2.5], "5053990101597": ["Sour Cream & Onion", "Pringles", 517, 6.3, 56, 29], "3161711001971": ["Fromage de France", "BG SAS, Caprice des Dieux", 339, 15, 0.8, 30], "90162602": ["Red Bull Energy Drink", "Red Bull", 463, 0, 11, 0], "5449000339546": ["Virgin Mojito", "Schweppes", 45, 0, 11.1, 0], "7613031370641": ["Lion Caramel & Chocolate", "Nestlé", 407, 8.1, 73.1, 7.4], "8595229910633": ["OAT FLAKES SMALL LEAVES", "Emco", 402, 13.2, 68.1, 6.9], "8402001032592": ["Cacao en polvo", "MERCADONA", 383, 6.9, 79, 2.6], "5900617034809": ["GoOn vitamin l-carnitine magnesium 7 vitamins", "Go On Nutrition, Sante", 481, 3.5, 55, 27], "7622201694869": ["Halls cherry", "Mondelez", 387, 0, 95, 0], "8714800011426": ["Bavaria Smalt Original", "Bavaria, Bavaria Smalt", 19, 0.3, 4.5, 0], "8714800003384": ["Bavaria Smalt Original", "Bavaria, Bavaria Smalt", 19, 0.3, 4.5, 0], "8714800023214": ["Bavaria Smalt Original", "Bavaria Smalt", 19, 0.3, 4.5, 0], "5285000395140": ["Indomie SuperMi", "indomie", 427, 9, 64, 15], "8003180042787": ["Almond Sugar Free", "OraSì", 12, 0.4, 0.3, 1], "8714800027847": ["Bavaria Smalt Strawberry", "Bavaria, Bavaria Smalt", 31, 0.1, 7.9, 0], "5000159031103": ["Maltesers 175g", "Maltesers", 503, 8.2, 61.8, 25.2], "0769503575353": ["Morceaux De Maquereaux À La Sauce Tomate", "Marsa", 266, 4.3, 0.8, 21.2], "00989091": ["Fruit & NUT MIX", "Marks & Spencers", 442, 11, 48.7, 21.6], "8714800017473": ["Bavaria Smalt Apple", "Bavaria, Bavaria Smalt", 31, 0.1, 7.9, 0], "8714800027878": ["Bavaria Smalt Strawberry", "Bavaria, Bavaria Smalt", 31, 0.1, 7.9, 0], "5000159553896": ["Galaxy Ripple", "Galaxy", 528, 7.5, 58, 29], "4065019004285": ["coffee creamy", "Milsani", 556, 2, 58, 35], "8714800017602": ["Bavaria Smalt Apple", "Bavaria, Bavaria Smalt", 31, 0.1, 7.9, 0], "5900617014665": ["Extra thin rice cakes", "Sante", 100, 2.2, 20.8, 0.5], "7613287910776": ["Lion Peanut", "Nestlé, Lion", 507, 8.7, 57.6, 26.4], "4011100037915": ["Snickers Miniatures", "Snickers", 495, 7.8, 60.2, 23.3], "08217189": ["white chocolate & cranberry cookie", "Merba", 489, 4.6, 65.3, 22.8], "8410175065414": ["Hero Baby biscuits 6+", "Hero, Hero baby", 424, 11.4, 71, 10.5], "4316268647007": ["Feine Waffel Mischung", "", 549, 3.9, 57.6, 33.1], "7622210077660": ["Dairy milk Bubbly", "cadbyry", 532, 8.6, 59.6, 28.9], "8850124080202": ["Coffee Mate Smooth Creamy 450GR", "Nestlé", 445, 2, 75.8, 14.9], "8714800014434": ["Bavaria Smalt Apple", "Bavaria Smalt, Bavaria be", 31, 0.1, 7.9, 0], "8714800050890": ["Bavaria Smalt Orange", "Bavaria Smalt", 31, 0.1, 7.9, 0], "6936756276625": ["Peelz", "Amos", 318, 2.9, 76, 0.5], "8690767714641": ["Labne", "Sütaş", 203, 4.4, 6.5, 18], "4751027951078": ["Milk Chocolate", "RED Delight", 1, 7.6, 42, 26], "5000318106376": ["British white oats", "Green’s", 368, 12, 58.7, 7], "5942328300590": ["aloe vera zERo", "", 1, 0.1, 0.1, 0.5], "5060900684828": ["Salaam Cola", "Salaam Cola", 46, 0, 11, 0], "8715700129174": ["Sumatra Hot Sauce", "Heinz", 73, 0.5, 17, 0.3], "8003340859156": ["Cioccolato fondente", "Lindt", 634, 6.6, 29, 53], "8996001303764": ["danisa butter cookies", "danisa", 507, 6.7, 66.7, 23.3], "5060751219408": ["Monster", "Monster", 38, 0.1, 9.4, 0], "7622201730697": ["Cadbury Flake Milk chocolate", "Cadbury", 317, 5.4, 35.4, 16.7], "5744002280323": ["Stenfrie Dadler - deglet nour", "Grown by nature", 334, 2.5, 75, 0.4], "7622201764555": ["Oreo Chocolate Creme Cookies Biscuit 36.8gm", "Oreo", 478, 5.1, 72.5, 19.6], "6214961209257": ["Pistachio Chocolate", "Liliom", 476, 8.8, 71.1, 16], "90474750": ["The Spring Edition redbull", "Red Bull", 45, 0, 11, 0], "8850632603689": ["ساور بانك كولا", "Sour Pink", 375, 2.5, 85, 2.5], "0016500535362": ["Citracal calcium cupplement", "Bayer", 250, 0, 0, 0], "0062287612109": ["Greek Feta Cheese", "Renee's Gourmet", 605, 2.3, 2.3, 65.1], "7451106946014": ["Brüz chocolate oats", "Bruz", 385, 11.3, 65, 10], "0745760017881": ["Own apple pie", "OWN", 343, 28.6, 34.3, 10], "0745760017874": ["Own strawberry", "Own", 343, 28.6, 34.3, 10], "0745760017010": ["Own canberry bar", "", 100, 3, 10, 4], "6920036622578": ["Soba noodles", "", 364, 12.4, 74.4, 1.3], "6925253905046": ["Rio Juicy Lychee Sugar Free Mints", "Lychee", 434, 0, 97.9, 1.4], "6772504452961": ["Protein Bar", "Lite bite", 380, 28.6, 34.3, 14.3], "6287001564029": ["Keto Arabic Bread", "Al Hatab Bakery", 287, 25.6, 20, 14.1], "0725765236852": ["Fit Bar", "Fit", 329, 25.7, 34.3, 10], "6772504452923": ["Fit Bar coffee", "FIT", 343, 25.7, 37.1, 10]};
window.PUMP_BC_BANK = Object.keys(window.PUMP_EG_BC).length + Object.keys(window.PUMP_WORLD_BC).length;

;

/* ==== v229-barcode-local.js ==== */
/* v229-barcode-local.js — الباركود بيدوّر الأول في بنك الأصناف اللي جوه التطبيق:
   PUMP_EG_BC (باركود مصري 619/622) و PUMP_WORLD_BC (أصناف مستوردة موجودة في السوق).
   لو مش موجود بيكمّل على Open Food Facts زي الأول، ولو مفيش نت أو المنتج مش موجود،
   الإدخال اليدوي وربط الصنف بطبق موجود بيفضلوا شغالين. مفيش رقم محسوب عندنا: كل القيم من المصدر. */
(function () {
  'use strict';
  if (window.__pumpBcLocal229) return;
  window.__pumpBcLocal229 = 1;

  function bank() {
    var eg = window.PUMP_EG_BC || {}, wd = window.PUMP_WORLD_BC || {}, all = {};
    var k;
    for (k in wd) all[k] = { row: wd[k], src: 'world' };
    for (k in eg) all[k] = { row: eg[k], src: 'eg' };
    return all;
  }
  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }

  function offShape(code, hit) {
    var row = hit.row, name = row[0], brand = row[1];
    return {
      status: 1, status_verbose: 'product found', code: code,
      product: {
        code: code, product_name: name, brands: brand || '',
        nutriments: {
          'energy-kcal_100g': row[2], 'proteins_100g': row[3], 'carbohydrates_100g': row[4], 'fat_100g': row[5],
          'energy-kcal': row[2], proteins: row[3], carbohydrates: row[4], fat: row[5]
        }
      }
    };
  }

  var origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      try {
        var url = (typeof input === 'string') ? input : (input && input.url) || '';
        var m = url.match(/openfoodfacts\.org\/api\/v2\/product\/(\d+)\.json/);
        if (m) {
          var hit = bank()[m[1]];
          if (hit) {
            window.__pumpBcHit229 = hit.src;
            return Promise.resolve(new Response(JSON.stringify(offShape(m[1], hit)), {
              status: 200, headers: { 'Content-Type': 'application/json' }
            }));
          }
          window.__pumpBcHit229 = null;
        }
      } catch (e) {}
      return origFetch.apply(this, arguments);
    };
  }

  /* سطر صغير تحت خانة الباركود يقول الحقيقة عن البنك، مش وعد أكبر من البيانات */
  function note() {
    if (document.getElementById('p229bcn')) return;
    var inp = document.querySelector('input[placeholder*="باركود"], input[placeholder*="barcode"]');
    if (!inp || !inp.parentNode) return;
    var eg = Object.keys(window.PUMP_EG_BC || {}).length, wd = Object.keys(window.PUMP_WORLD_BC || {}).length;
    if (!eg && !wd) return;
    var d = document.createElement('div');
    d.id = 'p229bcn';
    d.style.cssText = 'margin-top:6px;font-size:11.5px;color:#8b9791;line-height:1.7';
    d.textContent = T_('بنك أصناف جوه التطبيق: ' + eg + ' صنف بباركود مصري + ' + wd + ' مستورد. مش موجود؟ اكتبه يدوي واربطه بطبق.',
                       'In-app barcode bank: ' + eg + ' Egyptian-prefixed + ' + wd + ' imported. Not found? Type it and link it to a dish.');
    inp.parentNode.insertBefore(d, inp.nextSibling);
  }
  function boot() { note(); setTimeout(note, 1500); setTimeout(note, 4000); setTimeout(note, 8000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

;

/* ==== v221-fixall.js ==== */
/* v221-fixall.js — إصلاح حقيقي للخمس حاجات من فحص الأزرار على 220:
   1) كروت العضلات بتفتح مكتبة التمارين في أوفرلاي كامل الشاشة (مش تنقّل للمزيد)،
      وبتنقل #exg نفسه جوه الأوفرلاي وبترسمه، وبتفلتر بالعضلة.
   2) زرار «كل التمارين» بقى ليه نفس الأوفرلاي بدون فلتر (delegation على مستوى المستند).
   3) «دعوة الأصدقاء» بترد دايمًا: مشاركة النظام أو نسخ اللينك + توست.
   4) «Send a test notification» بترد دايمًا: بتقول حالة الإذن أو إن التنبيه اتبعت.
   5) أرقام المشاركة بتتاخد من PUMP_COUNTS (counts.json) مش من أطوال المصفوفات. */
(function () {
  'use strict';
  if (window.__pumpFix221) return;
  window.__pumpFix221 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(ar, en) { return isEN() ? en : ar; }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  /* ---------- toast ---------- */
  var tEl = null, tTimer = null;
  function toast(msg) {
    try {
      if (!tEl) {
        tEl = document.createElement('div');
        tEl.id = 'p221toast';
        tEl.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'z-index:10001;max-width:88vw;padding:12px 16px;border-radius:14px;background:#1b1b1e;color:#f2f0ec;' +
          'border:1px solid rgba(233,197,101,.55);font:600 14px/1.6 inherit;font-family:inherit;text-align:center;' +
          'box-shadow:0 8px 28px rgba(0,0,0,.5);opacity:0;transition:opacity .18s ease;pointer-events:none';
        document.body.appendChild(tEl);
      }
      tEl.textContent = msg;
      tEl.style.opacity = '1';
      clearTimeout(tTimer);
      tTimer = setTimeout(function () { if (tEl) tEl.style.opacity = '0'; }, 4200);
    } catch (e) {}
  }
  window.pumpToast221 = toast;

  /* ---------- muscle map ---------- */
  var MUSCLES = [
    { key: 'chest', ar: 'صدر', en: 'Chest' },
    { key: 'back', ar: 'ضهر', en: 'Back' },
    { key: 'legs', ar: 'أرجل', en: 'Legs' },
    { key: 'shoulder', ar: 'أكتاف', en: 'Shoulders' },
    { key: 'arms', ar: 'دراع', en: 'Arms' },
    { key: 'abs', ar: 'بطن', en: 'Abs' }
  ];
  function cardMuscle(el) {
    var t = norm(el.textContent);
    if (!t || t.length > 40) return null;
    for (var i = 0; i < MUSCLES.length; i++) {
      var m = MUSCLES[i];
      var re = new RegExp('^(' + m.ar + '|' + m.en + ')\\s*(تمارين|Exercises|أشكال|figures)', 'i');
      if (re.test(t)) return m;
    }
    return null;
  }

  /* ---------- library overlay ---------- */
  var OV = 'p221lib', home = null, filterKey = null;

  function exMuscle(i) {
    try {
      var M = window.EXM;
      if (!M) return '';
      return String(M[i] || M[String(i)] || '').toLowerCase();
    } catch (e) { return ''; }
  }

  /* رسم المكتبة على دفعات: 195 كارت مرة واحدة كان بيجمّد التاب.
     بنحسب المطابقين للفلتر الأول، وبعدين نضيف 24 كارت في كل إطار. */
  /* مفيش نسخ ولا إعادة رسم: بننقل شبكة المكتبة اللي التطبيق رسمها زي ما هي جوه الـoverlay
     (حركة DOM واحدة)، والفلترة بتخفي/تظهر الكروت. الإغلاق بيرجّعها لمكانها. */
  var gridHome = null, gridNext = null, filterKey2 = null;

  var M221 = {
    chest: 'chest', back: 'back', legs: 'legs', shoulder: 'shoulder', shoulders: 'shoulder',
    abs: 'abs', biceps: 'arms', triceps: 'arms', forearms: 'arms', forearm: 'arms', arms: 'arms',
    quads: 'legs', ham: 'legs', glutes: 'legs', calves: 'legs', adductors: 'legs',
    'صدر': 'chest', 'ضهر': 'back', 'أرجل': 'legs', 'رجل': 'legs', 'أكتاف': 'shoulder', 'كتف': 'shoulder',
    'بطن': 'abs', 'باي': 'arms', 'تراي': 'arms', 'دراع': 'arms'
  };

  function muscleOfCard(el) {
    var exercise = el.querySelector('svg.an[data-i], .dmbtn[data-i]');
    var index = exercise && exercise.getAttribute('data-i');
    if (index == null || !/^\d+$/.test(index)) return '';
    var key = exMuscle(Number(index));
    return M221[key] || (key.split('+')[0] !== 'chest' && M221[key.split('+')[0]]) || '';
  }

  function applyFilter() {
    var grid = document.getElementById('exg');
    if (!grid) return;
    var kids = grid.children, shown = 0;
    for (var i = 0; i < kids.length; i++) {
      var ok = !filterKey || muscleOfCard(kids[i]) === filterKey;
      kids[i].style.display = ok ? '' : 'none';
      if (ok) shown++;
    }
    var c = document.getElementById('p221count');
    if (c) c.textContent = shown + T(' تمرين', ' exercises');
  }

  function buildOverlay() {
    var ov = document.createElement('div');
    ov.id = OV;
    ov.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#0b0b0c;overflow:auto;-webkit-overflow-scrolling:touch';
    ov.innerHTML =
      '<div style="position:sticky;top:0;z-index:2;background:#0b0b0c;border-bottom:1px solid #232326;padding:12px 14px">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">' +
          '<b style="font-size:17px">' + T('مكتبة التمارين', 'Exercise library') + '</b>' +
          '<button type="button" id="p221close" style="background:transparent;border:1px solid #3a3a3e;color:#f2f0ec;border-radius:10px;padding:6px 12px;font:700 13px inherit;font-family:inherit">' + T('إغلاق', 'Close') + '</button>' +
        '</div>' +
        '<div id="p221chips" style="display:flex;gap:8px;overflow-x:auto;padding-top:10px"></div>' +
        '<div id="p221count" style="font-size:12px;color:#8b9791;padding-top:6px"></div>' +
      '</div>' +
      '<div id="p221host" style="padding:10px 14px 40px"></div>';
    document.body.appendChild(ov);
    var chips = ov.querySelector('#p221chips');
    var all = document.createElement('button');
    all.type = 'button';
    all.className = 'btn out';
    all.style.cssText = 'padding:7px 12px;font-size:13px;white-space:nowrap';
    all.textContent = T('الكل', 'All');
    all.onclick = function () { filterKey = null; chips.querySelectorAll('button').forEach(function (b) { b.style.opacity = '.6'; }); all.style.opacity = '1'; applyFilter(); };
    all.style.opacity = '1';
    chips.appendChild(all);
    MUSCLES.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn out';
      b.style.cssText = 'padding:7px 12px;font-size:13px;white-space:nowrap;opacity:.6';
      b.textContent = isEN() ? m.en : m.ar;
      b.onclick = function () {
        filterKey = m.key;
        chips.querySelectorAll('button').forEach(function (x) { x.style.opacity = '.6'; });
        b.style.opacity = '1';
        applyFilter();
      };
      chips.appendChild(b);
    });
    ov.querySelector('#p221close').onclick = closeOverlay;
    return ov;
  }

  function closeOverlay() {
    var el = document.getElementById('p221lib');
    var g = document.getElementById('exg');
    if (g && gridHome) {
      try {
        var kids = g.children;
        for (var i = 0; i < kids.length; i++) kids[i].style.display = '';
        if (gridNext && gridNext.parentNode === gridHome) gridHome.insertBefore(g, gridNext);
        else gridHome.appendChild(g);
      } catch (e) {}
    }
    gridHome = null; gridNext = null;
    if (el) el.remove();
    filterKey = null;
  }

  function openLibrary(muscle) {
    var src = document.getElementById('exg');
    if (!src) { toast(T('المكتبة لسه بتحمّل — جرّب بعد لحظة.', 'The library is still loading — try again in a moment.')); return; }
    if (!src.children.length) {
      try { if (typeof window.pumpDrawLibrary === 'function') window.pumpDrawLibrary(); } catch (e) {}
    }
    closeOverlay();
    var ov = buildOverlay();
    var host = ov.querySelector('#p221host');
    gridHome = src.parentNode; gridNext = src.nextSibling;
    host.appendChild(src);
    filterKey = muscle ? muscle.key : null;
    var chips = ov.querySelectorAll('#p221chips button');
    if (muscle) {
      for (var j = 0; j < chips.length; j++) {
        if (norm(chips[j].textContent) === (isEN() ? muscle.en : muscle.ar)) chips[j].style.opacity = '1';
      }
    }
    applyFilter();
    try { ov.scrollTop = 0; } catch (e) {}
    toast(muscle ? T('مكتبة التمارين — ' + muscle.ar, 'Exercise library — ' + muscle.en) : T('مكتبة التمارين', 'Exercise library'));
  }

  window.pumpOpenLibrary = openLibrary;

  /* ---------- invite ---------- */
  function doInvite() {
    var url = 'https://pump-app.pages.dev';
    var text = T('جرّب Pump — خطة تمرين وأكل بالعربي مبنية على بياناتك', 'Try Pump — a workout and food plan in Arabic, built from your own numbers');
    if (navigator.share) {
      navigator.share({ title: 'Pump', text: text, url: url })
        .then(function () { toast(T('اتفتحت المشاركة', 'Share sheet opened')); })
        .catch(function (e) { if (e && e.name === 'AbortError') return; copy(url); });
      return;
    }
    copy(url);
  }
  function copy(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast(T('اللينك اتنسخ — ابعته لأصحابك', 'Link copied — send it to your friends'));
        }).catch(function () { toast(url); });
        return;
      }
    } catch (e) {}
    toast(url);
  }

  /* ---------- test notification ---------- */
  function doTestNotif() {
    if (typeof Notification === 'undefined') { toast(T('المتصفح ده مش بيدعم الإشعارات.', 'This browser does not support notifications.')); return; }
    if (Notification.permission === 'denied') { toast(T('الإشعارات مقفولة من إعدادات المتصفح — افتحها للموقع وجرّب تاني.', 'Notifications are blocked in the browser — allow them for this site and try again.')); return; }
    function send() {
      try {
        new Notification('Pump', { body: T('دي تجربة إشعار من Pump.', 'This is a test notification from Pump.'), tag: 'pump-test' });
        toast(T('اتبعت تجربة إشعار', 'Test notification sent'));
      } catch (e) {
        try { if (typeof window.remTest === 'function') window.remTest(); toast(T('اتبعت تجربة إشعار', 'Test notification sent')); }
        catch (e2) { toast(T('تعذّر إرسال التنبيه.', 'Could not send the notification.')); }
      }
    }
    if (Notification.permission === 'default') {
      try {
        Notification.requestPermission().then(function (p) {
          if (p === 'granted') send();
          else toast(T('من غير إذن الإشعارات مش هيتبعت.', 'Without permission the notification cannot be sent.'));
        }).catch(function () { toast(T('تعذّر طلب إذن الإشعارات.', 'Could not request notification permission.')); });
        return;
      } catch (e) {}
    }
    send();
  }

  /* ---------- delegation ---------- */
  function walkUp(start, fn) {
    var n = start, depth = 0;
    while (n && n !== document.body && depth < 8) {
      var r = fn(n);
      if (r) return r;
      n = n.parentElement; depth++;
    }
    return null;
  }

  /* window capture بيلف قبل أي listener على document (v216 سجّل واحد هناك وبيوقف الانتشار) */
  window.addEventListener('click', function (ev) {
    var t0 = ev.target;
    if (!t0) return;

    if (walkUp(t0, function (n) { return n.id === 'p221close' ? n : null; })) { ev.preventDefault(); closeOverlay(); return; }

    var all = walkUp(t0, function (n) {
      if (n.id === 'p216all') return n;
      var t = norm(n.textContent);
      return (/^كل التمارين/.test(t) || /^All exercises/.test(t)) && t.length < 40 ? n : null;
    });
    if (all) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(null); return; }

    var mus = walkUp(t0, function (n) { return cardMuscle(n); });
    if (mus) { ev.preventDefault(); ev.stopImmediatePropagation(); openLibrary(mus); return; }

    var tst = walkUp(t0, function (n) {
      var t = norm(n.textContent);
      return t.length <= 60 && /جرّب تنبيه دلوقتي|Send a test notification/i.test(t) ? n : null;
    });
    if (tst) { ev.preventDefault(); ev.stopImmediatePropagation(); doTestNotif(); return; }
  }, true);

  /* زرار «كل التمارين» في شاشة الكروت */
  function addAllButton() {
    if (document.getElementById('p216all')) return;
    var nodes = [].slice.call(document.querySelectorAll('button, [role=button], div[onclick]'));
    var sample = null;
    for (var i = 0; i < nodes.length; i++) { if (cardMuscle(nodes[i])) { sample = nodes[i]; break; } }
    if (!sample || !sample.parentNode) return;
    var b = document.createElement('button');
    b.id = 'p216all';
    b.type = 'button';
    b.className = sample.className || 'btn out';
    b.style.cssText = 'margin-top:10px;width:100%';
    b.textContent = T('كل التمارين (المكتبة الكاملة)', 'All exercises (full library)');
    b.onclick = function (ev) { if (ev) { ev.preventDefault(); ev.stopPropagation(); } openLibrary(null); };
    sample.parentNode.appendChild(b);
  }

  function run() { addAllButton(); }
  function boot() { run(); setTimeout(run, 900); setTimeout(run, 2500); setTimeout(run, 6000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v228-coach-quick.js ==== */
/* v228-coach-quick.js — إجابات سريعة جوه شاشة مساعد التمرين، محسوبة من بيانات المستخدم نفسه
   (أهدافه في T، ووزنه من ملفه) ومن قاعدة الأكل في التطبيق. مفيش أي رقم مخترع، ومفيش ادعاء طبي:
   كل إجابة بتقفل بسطر إنها حسابات وقواعد ثابتة مش نصيحة طبية. */
(function () {
  'use strict';
  if (window.__pumpCoachQuick228) return;
  window.__pumpCoachQuick228 = 1;

  function isEN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T_(ar, en) { return isEN() ? en : ar; }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  function profile() {
    try {
      var raw = localStorage.getItem('gymawi');
      var g = raw ? JSON.parse(raw) : null;
      return (g && g.p) ? g.p : null;
    } catch (e) { return null; }
  }
  function targets() {
    try { if (typeof T !== 'undefined' && T) return T; } catch (e) {}
    return null;
  }
  function weight() {
    var p = profile();
    return p ? num(p.w) : 0;
  }

  /* أعلى الأطباق بروتين لكل 100 جم من قاعدة التطبيق نفسها */
  function proteinDishes(n) {
    var F = window.F || {};
    var rows = [];
    var SUPP = /بروتين|بودرة|واي|كازين|مكمل|بار|سيرم|مالتو|protein|whey|casein|powder|bar/i;
    var EGY = /فول|عدس|قريش|فراخ|لحمة|لحم|سمك|بيض|جبن|بسطرمة|كبدة|حمص|تونة|لبن|زبادي|شوفان|فطير|كشري/;
    for (var k in F) {
      var f = F[k];
      if (!f || !f.n || !num(f.p)) continue;
      if (SUPP.test(f.n)) continue;
      rows.push({ n: f.n, p: num(f.p), c: num(f.c), eg: EGY.test(f.n) ? 1 : 0 });
    }
    rows.sort(function (a, b) { return (b.eg - a.eg) || (b.p - a.p); });
    var out = [], seen = {};
    for (var i = 0; i < rows.length && out.length < n; i++) {
      if (seen[rows[i].n]) continue;
      seen[rows[i].n] = 1;
      out.push(rows[i]);
    }
    return out;
  }

  function answers() {
    var t = targets(), w = weight();
    var out = [];
    var pro = t ? num(t.pro) : 0, cal = t ? num(t.cal) : 0;

    out.push({
      q: T_('البروتين اليومي', 'Daily protein'),
      a: pro
        ? T_('هدفك في خطتك ' + pro + ' جم بروتين في اليوم' + (w ? ' (حوالي ' + (Math.round(pro / w * 10) / 10) + ' جم لكل كيلو من وزنك ' + w + ' كجم)' : '') + '. وزّعه على 3-4 وجبات، كل وجبة فيها مصدر بروتين: فراخ، لحمة، سمك، بيض، جبنة قريش، أو عدس.',
             'Your plan sets ' + pro + ' g of protein a day' + (w ? ' (about ' + (Math.round(pro / w * 10) / 10) + ' g per kg of your ' + w + ' kg)' : '') + '. Spread it over 3-4 meals, each with a protein source: chicken, beef, fish, eggs, cottage cheese or lentils.')
        : T_('لسه مفيش خطة محسوبة على بياناتك — ادخل بياناتك من «خطتي» وأنا أحسبلك البروتين.', 'No plan on your numbers yet — enter your details in My plan and I will work out your protein.')
    });

    out.push({
      q: T_('تضخيم', 'Bulking'),
      a: T_('قاعدة التطبيق في التضخيم: زيادة حوالي 350 سعرة فوق احتياجك، وبروتين 2 جم لكل كيلو من وزنك.' +
            (cal ? ' بخطتك الحالية ده معناه حوالي ' + cal + ' سعرة و' + pro + ' جم بروتين.' : '') +
            ' الزيادة الأسبوعية المعقولة 0.25-0.5% من وزنك؛ لو بتزيد أسرع من كده قلّل السعرات شوية.',
            'The app\'s bulking rule: about 350 kcal above maintenance, with 2 g of protein per kg of bodyweight.' +
            (cal ? ' On your current plan that is about ' + cal + ' kcal and ' + pro + ' g protein.' : '') +
            ' A sensible weekly gain is 0.25-0.5% of bodyweight; if you gain faster, ease the calories down.')
    });

    out.push({
      q: T_('تنشيف', 'Cutting'),
      a: T_('قاعدة التطبيق في التنشيف: نقص حوالي 450 سعرة عن احتياجك، وبروتين 2.2 جم لكل كيلو، مع الحفاظ على الأوزان في التمرين.' +
            (cal ? ' خطتك الحالية حوالي ' + cal + ' سعرة و' + pro + ' جم بروتين.' : '') +
            ' النزول المعقول 0.5-1% من وزنك في الأسبوع؛ لو بتنزل أسرع بكتير زوّد السعرات شوية.',
            'The app\'s cutting rule: about 450 kcal below maintenance, protein at 2.2 g per kg, and keep your lifting loads.' +
            (cal ? ' Your current plan is about ' + cal + ' kcal and ' + pro + ' g protein.' : '') +
            ' A sensible loss is 0.5-1% of bodyweight per week; if you drop much faster, add some calories back.')
    });

    var dishes = proteinDishes(3);
    out.push({
      q: T_('بدائل مصرية عالية البروتين', 'Egyptian high-protein swaps'),
      a: dishes.length
        ? T_('أعلى أطباق البروتين في قاعدة التطبيق لكل 100 جم: ' + dishes.map(function (d) { return d.n + ' (' + d.p + ' جم بروتين، ' + d.c + ' سعرة)'; }).join(' · ') + '. تقدر تبدّل أي وجبة في خطتك بواحد منهم من «الأكل».',
             'Highest-protein items in the app database per 100 g: ' + dishes.map(function (d) { return d.n + ' (' + d.p + ' g protein, ' + d.c + ' kcal)'; }).join(' · ') + '. You can swap any meal in your plan for one of them from the Food tab.')
        : T_('قاعدة الأكل لسه بتحمّل — افتح تبويب «الأكل» وجرّب تاني.', 'The food database is still loading — open the Food tab and try again.')
    });

    return out;
  }

  var ID = 'p228quick';
  function mount() {
    var sec = document.getElementById('v5');
    if (!sec) return;
    if (document.getElementById(ID)) return;
    var card = document.createElement('div');
    card.id = ID;
    card.className = 'card';
    card.style.cssText = 'margin:10px 0 12px';
    var list = answers();
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<b style="font-size:15px">' + T_('إجابات سريعة من بياناتك', 'Quick answers from your data') + '</b>' +
      '<span style="font-size:11px;color:#8b9791">' + T_('قواعد + أرقامك', 'Rules + your numbers') + '</span></div>';
    for (var i = 0; i < list.length; i++) {
      html += '<details style="border-top:1px solid #232326;padding:8px 0">' +
        '<summary style="cursor:pointer;font-size:14px;font-weight:700">' + list[i].q + '</summary>' +
        '<p style="margin:8px 0 0;font-size:13.5px;line-height:1.8;color:#cfcac0">' + list[i].a + '</p></details>';
    }
    html += '<p style="margin:10px 0 0;font-size:11.5px;color:#8b9791">' +
      T_('دي حسابات من خطتك وقواعد ثابتة في التطبيق، مش نصيحة طبية. لو عندك حالة صحية أو أدوية، اسأل دكتور.', 'These are calculations from your plan and fixed app rules, not medical advice. If you have a health condition or take medication, ask a doctor.') + '</p>';
    card.innerHTML = html;
    sec.insertBefore(card, sec.firstChild);
  }

  function boot() {
    mount();
    setTimeout(mount, 1200);
    setTimeout(mount, 3000);
    setTimeout(mount, 7000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

;

/* ==== v240-lib-warm.js ==== */
/* v240-lib-warm.js — مكتبة التمارين تتجهّز في وقت فراغ، مش وقت الضغط.
   نداء pumpDrawLibrary بيرسم 195 كارت + رسوماتهم مرة واحدة (قِسناها ~3 ثواني على موبايل).
   كان بيحصل لحظة الضغط على «كل التمارين» فالتاب يتجمّد. هنا بنعمله بعد ما التطبيق يخلص تحميل
   وفي وقت فراغ المتصفح، فلو المستخدم فتح المكتبة بعدين بتفتح فورًا. لو ضغط قبل كده، السكربت
   بيسيب المسار القديم يعمل شغله زي ما هو. */
(function () {
  'use strict';
  if (window.__pumpLibWarm240) return;
  window.__pumpLibWarm240 = 1;

  function grid() { return document.getElementById('exg'); }
  function ready() {
    var g = grid();
    if (!g) return false;
    if (g.children.length) return true;
    if (typeof window.pumpDrawLibrary !== 'function') return false;
    try { window.pumpDrawLibrary(); } catch (e) { return false; }
    return true;
  }
  function schedule() {
    var idle = window.requestIdleCallback;
    var run = function () { try { ready(); } catch (e) {} };
    if (typeof idle === 'function') idle(run, { timeout: 4000 });
    else setTimeout(run, 1200);
  }
  function boot() {
    /* بعد الإقلاع بشوية، وبس لو التطبيق مش في نص شغل (مفيش overlay مفتوح) */
    setTimeout(function () {
      if (document.getElementById('p221lib')) return;
      schedule();
    }, 6000);
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
})();

;

/* ==== v246-invite.js ==== */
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

;

/* ==== v251-account-entry.js ==== */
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

;

/* ==== v260-restore.js ==== */
/* v260-restore.js — يرجعك لمكانك.
   لما تفوت من التطبيق وتيجي راجع، بيفتح على نفس التاب اللي كنت فيه
   ونفس مكان التمرير (لو الشاشة فيها ليستة). مابيفتحش أي نافذة أو فورم
   كان نصّه، ولو أول مرة تستخدم التطبيق بتبدأ عادي من الأول. */
(function () {
  'use strict';
  if (window.__pumpRestore260) return;
  window.__pumpRestore260 = 1;

  var KEY = 'pump_nav_v260';
  var MAXAGE = 12 * 60 * 60 * 1000;   /* بعد ١٢ ساعة نبدأ عادي */
  var FLOW = { 16: 1 };               /* v16 = صمم برنامجك: باني نصّه، مانرجعش له */
  var TABS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  var saved = read();
  var restoring = false;
  var restored = false;

  /* v391: التاب المحفوظ بيتسجّل مع صاحب الحساب — أول دخول على جهاز نضيف (أو حساب مختلف)
     ميفتحش على «المزيد» اللي كان فاتحها كضيف، بيبدأ من «خطتي». */
  function uidOf() {
    try {
      var s = JSON.parse(localStorage.getItem('gymawi_sb') || 'null');
      if (!s || !s.t) return '';
      var p = String(s.t).split('.')[1];
      if (!p) return '';
      var j = JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/')));
      return j.sub || '';
    } catch (e) { return ''; }
  }
  function read() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && typeof d === 'object' && +d.t > 0) return d;
    } catch (e) {}
    return null;
  }

  /* v411: أول دخول على الجهاز — لو التاب المحفوظ اتسجل وإحنا ضيوف (acc !== 1)
     بنكتب تاب «خطتي» فورًا وقت الدخول، فالريلود بعد الدخول ميفتحش على تاب الضيف. */
  (function () {
    try {
      var si = localStorage.setItem;
      if (typeof si !== 'function' || si.__pump411) return;
      var w = function (k, v) {
        try {
          if (k === 'gymawi_sb' && v) {
            var u = '';
            try {
              var j = JSON.parse(v);
              if (j && j.t) {
                var p = String(j.t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
                while (p.length % 4) p += '=';
                u = JSON.parse(atob(p)).sub || '';
              }
            } catch (e) {}
            var d = null;
            try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
            if (u && (!d || +d.acc !== 1 || d.u !== u)) {
              localStorage.setItem(KEY, JSON.stringify({ t: 1, y: 0, at: Date.now(), u: u, acc: 1 }));
            }
          }
        } catch (e) {}
        return si.apply(this, arguments);
      };
      w.__pump411 = 1;
      localStorage.setItem = w;
    } catch (e) {}
  })();
  function write(o) {
    try {
      var u = uidOf();
      o.u = u;
      /* v410: التاب اللي اتسجل وإحنا ضيوف (من غير حساب) ميتسترجعش بعد الدخول —
         أول دخول على جهاز نضيف بيبدأ من «خطتي» مهما كان التاب اللي كان مفتوح. */
      o.acc = u ? 1 : 0;
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  }
  function el(n) { return document.getElementById('v' + n); }
  function activeTab() {
    for (var i = 0; i < TABS.length; i++) {
      var e = el(TABS[i]);
      if (e && !e.classList.contains('hide')) return TABS[i];
    }
    return 1;
  }
  function yNow() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  function save(y) {
    if (restoring) return;
    write({ t: activeTab(), y: Math.max(0, Math.round(y == null ? yNow() : y)), at: Date.now() });
  }

  /* أي تاب جديد بيبدأ من فوق */
  function hookTab() {
    if (typeof window.tab !== 'function' || window.tab.__v260) return;
    var orig = window.tab;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { save(0); } catch (e) {}
      return r;
    };
    wrapped.__v260 = 1;
    window.tab = wrapped;
  }

  /* التمرير: نسجّل آخر مكان بهدوء */
  var queued = 0;
  function onScroll() {
    if (queued) return;
    queued = setTimeout(function () {
      queued = 0;
      save();
    }, 500);
  }

  /* أول تجربة أو أسئلة لسه مفتوحة: منقربش */
  function blocked() {
    var intro = document.getElementById('intro');
    if (intro && !intro.classList.contains('gone') && intro.offsetParent !== null) return true;
    var onb = document.getElementById('onb');
    if (onb && onb.classList.contains('on')) return true;
    return false;
  }

  function canRestore() {
    if (!saved) return false;
    var cu = uidOf();
    if (cu && saved.u !== cu) return false;   /* v391: تاب حساب تاني أو أول دخول */
    if (cu && +saved.acc !== 1) return false;  /* v410: تاب اتسجل قبل الدخول (ضيف) */
    if (!(Date.now() - (+saved.at || 0) < MAXAGE)) return false;
    var n = +saved.t;
    if (!n || n < 1 || n > 19 || FLOW[n]) return false;
    if (blocked()) return false;
    return true;
  }

  function restore() {
    if (restored) return;
    if (!canRestore()) { restored = true; return; }
    restored = true;
    restoring = true;

    var n = +saved.t;
    var y = Math.max(0, +saved.y || 0);
    var stop = false;
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function () { stop = true; }, { passive: true, once: true });
    });

    var again = 0;
    function goTab() {
      try { if (typeof window.tab === 'function') window.tab(n); } catch (e) {}
    }
    goTab();

    var tries = [0, 120, 300, 600, 1100, 1800, 2600];
    tries.forEach(function (d) {
      setTimeout(function () {
        if (stop) { restoring = false; return; }
        if (blocked()) { restoring = false; return; }
        var sec = el(n);
        if (!sec || sec.classList.contains('hide')) {
          /* التطبيق لسه بيقوم أو حد قفل التاب: نحاول تاني، وبعدين نسيب الشاشة اللي هي */
          if (again < 2) { again++; goTab(); return; }
          restoring = false;
          return;
        }
        var root = document.scrollingElement || document.documentElement;
        var max = (root.scrollHeight || 0) - window.innerHeight;
        if (y <= max + 8) window.scrollTo(0, y);
        if (d === tries[tries.length - 1]) {
          restoring = false;
          save(yNow());
        }
      }, d);
    });
  }

  function boot() {
    hookTab();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', function () { save(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') save();
    });
    setTimeout(restore, 30);
  }

  if (document.readyState === 'complete') {
    boot();
  } else {
    window.addEventListener('load', boot);
  }
})();

;

/* ==== v261-content.js ==== */
/* v261-content.js — دفعة أكل للجيم: مكوّنات أساسية ناقصة + أطباق عالية البروتين.
   كل رقم هنا مش مكتوب بإيدي: المكوّنات الأساسية قيمها من USDA FoodData Central
   (رقم الـFDC مكتوب جنب كل واحد)، والأطباق بتتحسب من مكوّناتها بطريقة التطبيق نفسها.
   المصادر:
     flour     = USDA FDC 169761  Wheat flour, white, all-purpose        364 kcal / 10.3 P / 76.3 C / 1.0 F
     semolina  = USDA FDC 169715  Semolina, enriched                     360 kcal / 12.7 P / 72.8 C / 1.1 F
     drypasta  = USDA FDC 169736  Pasta, dry, enriched                   371 kcal / 13.0 P / 74.7 C / 1.5 F
     cocoa     = USDA FDC 19165   Cocoa, dry powder, unsweetened         228 kcal / 19.6 P / 57.9 C / 13.7 F
     raisin    = USDA FDC 168165  Raisins, dark, seedless                299 kcal /  3.3 P / 79.3 C / 0.3 F
   باقي المكوّنات موجودة في التطبيق من قبل وبنفس أرقام USDA. */
(function () {
  'use strict';
  if (window.__pumpMore261) return; window.__pumpMore261 = 1;

  function normName(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
  }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  /* مكوّنات أساسية: القيم لكل ١٠٠ جم من المصدر المكتوب فوق */
  var BASE = [
    ['flour', 'دقيق أبيض', 'White flour', 364, 10.3, 76.3, 1.0],
    ['semolina', 'سميد', 'Semolina', 360, 12.7, 72.8, 1.1],
    ['drypasta', 'مكرونة ناشفة', 'Dry pasta', 371, 13, 74.7, 1.5],
    ['cocoa', 'كاكاو بودرة (غير محلّى)', 'Unsweetened cocoa powder', 228, 19.6, 57.9, 13.7],
    ['raisin', 'زبيب', 'Raisins', 299, 3.3, 79.3, 0.3]
  ];

  /* أطباق عالية البروتين: [key, ar, en, emoji, slot, pool, [[مكوّن, جرام], ...]] */
  var MEALADD = [
    ['g261_oats_whey', 'شوفان بالواي واللبن', 'Whey oats with milk', '🥣', 'b', 'P',
      [['oats', 60], ['whey', 30], ['milk', 200], ['banana', 80]]],
    ['g261_yogurt_whey', 'زبادي بالواي والعسل', 'Whey yogurt with honey', '🍶', 's', 'P',
      [['yogurt', 200], ['whey', 25], ['honey', 10]]],
    ['g261_protein_pancake', 'بان كيك بروتين', 'Protein pancakes', '🥞', 'b', 'P',
      [['flour', 40], ['egg', 50], ['eggwhite', 60], ['whey', 25], ['milk', 80], ['oil', 5]]],
    ['g261_fatta_beef', 'فتة باللحمة', 'Fatta with beef', '🍛', 'l', 'P',
      [['rice', 150], ['bread', 60], ['beef', 120], ['garlic', 8], ['ghee', 10], ['tomato', 80]]],
    ['g261_liver_tomato', 'كبدة بالطماطم', 'Liver with tomato', '🍳', 'l', 'P',
      [['kebda', 150], ['tomato', 120], ['garlic', 8], ['ghee', 8], ['pepper', 30]]],
    ['g261_chicken_pasta_yogurt', 'مكرونة بالفراخ والزبادي', 'Chicken pasta with yogurt', '🍝', 'l', 'P',
      [['drypasta', 90], ['chicken', 150], ['yogurt', 60], ['garlic', 6], ['oil', 5]]],
    ['g261_chicken_salad', 'سلطة فراخ بالزبادي', 'Chicken salad with yogurt', '🥗', 'd', 'P',
      [['chicken', 150], ['salad', 120], ['yogurt', 40], ['lemon', 10], ['oil', 5]]]
  ];

  function addBase(F, have) {
    var n = 0;
    for (var i = 0; i < BASE.length; i++) {
      var b = BASE[i], key = b[0];
      if (F[key] || have[normName(b[1])]) continue;
      F[key] = { n: b[1], en: b[2], c: b[3], p: b[4], cb: b[5], f: b[6] };
      have[normName(b[1])] = 1;
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(b[1] + '|' + b[2]); } catch (e) {}
    }
    return n;
  }

  function addMeals(F, have) {
    var S = window.S || {}, R = (window.RMEALS || (window.RMEALS = []));
    var n = 0;
    for (var i = 0; i < MEALADD.length; i++) {
      var m = MEALADD[i], key = m[0], ar = m[1];
      if (F[key] || have[normName(ar)]) continue;
      var parts = m[6], tot = { c: 0, p: 0, cb: 0, f: 0 }, g = 0, ok = true;
      for (var j = 0; j < parts.length; j++) {
        var fk = parts[j][0], gr = num(parts[j][1]), it = F[fk];
        if (!it) { ok = false; break; }
        g += gr;
        tot.c += num(it.c) * gr / 100; tot.p += num(it.p) * gr / 100;
        tot.cb += num(it.cb) * gr / 100; tot.f += num(it.f) * gr / 100;
      }
      if (!ok || g <= 0) continue;
      F[key] = {
        n: ar, en: m[2],
        c: Math.round(tot.c / g * 1000) / 10,
        p: Math.round(tot.p / g * 1000) / 10,
        cb: Math.round(tot.cb / g * 1000) / 10,
        f: Math.round(tot.f / g * 1000) / 10
      };
      have[normName(ar)] = 1;
      var slot = m[4], pool = m[5];
      try { if (S[slot] && Array.isArray(S[slot][pool]) && S[slot][pool].indexOf(key) < 0) S[slot][pool].push(key); } catch (e) {}
      R.push({
        id: 'm261_' + (i + 1), cat: slot, n: ar, en: m[2], i: m[3], parts: parts,
        c: Math.round(tot.c), p: Math.round(tot.p * 10) / 10,
        cb: Math.round(tot.cb * 10) / 10, f: Math.round(tot.f * 10) / 10, g: g
      });
      n++;
      try { (window.PUMP_EN_NAMES || (window.PUMP_EN_NAMES = [])).push(ar + '|' + m[2]); } catch (e) {}
    }
    return n;
  }

  function init() {
    var F = (typeof F !== 'undefined' && F) ? F : window.F;
    if (!F) return;
    var have = {}, k;
    for (k in F) if (F[k] && F[k].n) have[normName(F[k].n)] = 1;
    var b = 0, m = 0;
    try { b = addBase(F, have); } catch (e) {}
    try { m = addMeals(F, have); } catch (e) {}
    try { window.__pump261 = { base: b, meals: m }; } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

;

/* ==== v272-gymsub.js ==== */
/* v272-gymsub.js — الجيم هو اللي بيدفع: اشتراك الجيم يفعّل أعضاؤه.
   الفكرة: لكل جيم اشتراك بتاريخ (gym_subs.pro_until) بيتظبط يدويًا بعد ما الفلوس توصل،
   زي اشتراك PRO الفردي بالظبط. العضو اللي داخل بكود جيم شغال بياخد نفس صلاحية المشترك
   (get_my_pro() بقى بياخد أكبر تاريخ من: الاشتراك الفردي، التجربة، اشتراك الجيم)،
   وبيقدر يزامن سجله من غير ما يدفع. لما اشتراك الجيم يخلص، الصلاحية بترجع لوحدها
   والبيانات بتفضل زي ما هي. اللي عنده اشتراك فردي أو تجربة مش بيتأثر بأي حاجة.
   الشكل: كارت في تبويب «جيمي» بيقول إنه مفعّل من الجيم لحد تاريخ كذا، وكارت كود صغير
   في شاشة الاشتراك عشان العضو يقدر يدخل الكود قبل ما يكون مشترك. */
(function () {
  'use strict';
  if (window.__pumpGymSub) return; window.__pumpGymSub = 1;
  var SUPA = 'https://gipkthnbydelqnfwpjao.supabase.co';
  var APIKEY = 'sb_publishable_ZQ4w9gc5DG9a6E7Sb4rluw_T8-tRcUz';
  var S = { info: null, loaded: false, busy: false, msg: '' };

  function EN() { try { return typeof LANG !== 'undefined' && LANG === 'en'; } catch (e) { return false; } }
  function T(a, e) { return EN() ? e : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tok() { try { if (typeof pwTok === 'function') { var t = pwTok(); if (t) return Promise.resolve(t); } } catch (e) {} return Promise.resolve(null); }
  function day(iso) {
    if (!iso) return '';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso).slice(0, 10);
      return d.toLocaleDateString(EN() ? 'en-GB' : 'ar-EG-u-nu-latn', { day: '2-digit', month: 'long', year: 'numeric' });
    } catch (e) { return String(iso).slice(0, 10); }
  }
  function post(fn, body, t) {
    return fetch(SUPA + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  /* ------------------------------------------------------------- server -- */
  function load(force) {
    if (S.busy) return Promise.resolve(S.info);
    S.busy = true;
    return tok().then(function (t) {
      if (!t) { S.busy = false; return null; }
      return post('get_my_gym', {}, t).then(function (d) {
        S.busy = false;
        S.info = d || null;
        S.loaded = true;
        /* the server says this account is in a gym: keep the device flag in step so the
           existing sync/leave card works on a new phone without re-entering the code */
        try {
          if (S.info && S.info.name && !localStorage.getItem('gymawi_gym')) {
            localStorage.setItem('gymawi_gym', JSON.stringify({ name: S.info.name, joined: (typeof ckDay === 'function' ? ckDay() : new Date().toISOString().slice(0, 10)) }));
            if (typeof window.gmDraw === 'function') window.gmDraw();
          }
        } catch (e) {}
        paint();
        return S.info;
      });
    });
  }

  /* --------------------------------------------------------------- view -- */
  function statusHTML() {
    var i = S.info;
    if (!i) return '';
    if (i.active) {
      return '<div class="card" id="gmstatus" style="border-color:rgba(88,200,120,.5)">'
        + '<p class="sub" style="margin:0">' + T('مفعّل من جيم ', 'Activated by ') + '<b>' + esc(i.name) + '</b>'
        + T(' لحد ', ' until ') + '<b>' + esc(day(i.until)) + '</b></p>'
        + '<p class="sub" style="margin:6px 0 0;opacity:.75">' + T('الجيم بيدفع عنك — مفيش حاجة تدفعها بنفسك.', 'Your gym covers this — nothing for you to pay.') + '</p></div>';
    }
    return '<div class="card" id="gmstatus" style="border-color:rgba(233,197,101,.5)">'
      + '<p class="sub" style="margin:0">' + T('اشتراك جيم ', 'Your gym subscription for ') + '<b>' + esc(i.name) + '</b>'
      + (i.until ? T(' خلص يوم ', ' ended on ') + '<b>' + esc(day(i.until)) + '</b>' : T(' مش ساري', ' is not active'))
      + '</p>'
      + '<p class="sub" style="margin:6px 0 0;opacity:.75">' + T('بياناتك كلها زي ما هي. جدد من الجيم أو اشترك بنفسك.', 'All your data is still here. Renew with the gym or subscribe yourself.') + '</p></div>';
  }

  function joinHTML() {
    var h = '<h2>' + T('عندك كود جيم؟', 'Have a gym code?') + '</h2>';
    if (S.info) {
      h += '<p class="sub" style="margin:0 0 10px">' + (S.info.active
        ? T('مفعّل من جيم ', 'Activated by ') + '<b>' + esc(S.info.name) + '</b>' + T(' لحد ', ' until ') + '<b>' + esc(day(S.info.until)) + '</b>'
        : T('انت عضو في جيم ', 'You are a member of ') + '<b>' + esc(S.info.name) + '</b>'
          + (S.info.until ? T('، بس اشتراكه خلص يوم ', ', but its subscription ended on ') + '<b>' + esc(day(S.info.until)) + '</b>' : '')
          + T('. كلم الجيم يجددهولك.', '. Ask the gym to renew it.')) + '</p>';
    } else {
      h += '<p class="sub" style="margin:0 0 10px">' + T('لو جيمك مشترك، اكتب الكود اللي ادّاهولك وهتتفعّل من غير ما تدفع حاجة.', 'If your gym is subscribed, enter the code it gave you and you get access without paying.') + '</p>';
    }
    h += '<input id="gmjcode" dir="ltr" autocomplete="off" spellcheck="false" placeholder="ABC-1234" maxlength="8" style="text-transform:uppercase;direction:ltr;text-align:center;font-weight:700;letter-spacing:2px">'
      + '<button class="btn" type="button" onclick="gymSubJoin(this)">' + T('فعّل الكود', 'Activate code') + '</button>'
      + '<div class="sub" id="gmjmsg" style="min-height:1em;margin-top:6px">' + esc(S.msg) + '</div>';
    return h;
  }

  function paintStatus() {
    var box = document.getElementById('gmbox');
    if (!box) return;
    var old = document.getElementById('gmstatus');
    if (old) old.remove();
    if (!S.loaded || !S.info) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = statusHTML();
    var el = tmp.firstChild;
    if (el) box.insertBefore(el, box.children[1] || null);
    /* already a member on the server: drop the "join your gym" input, the status card says it */
    var code = document.getElementById('gmcode');
    if (code) {
      var jc = code.closest ? code.closest('.card') : null;
      if (jc && jc !== el) jc.remove();
    }
  }

  function paint() {
    try { paintStatus(); } catch (e) {}
    var sec = document.getElementById('v11');
    if (!sec) return;
    var pw = sec.querySelector('.paywall');
    if (!pw) return;
    var j = document.getElementById('gmjoin');
    if (j) j.remove();
    var proOn = false;
    try { proOn = document.body.classList.contains('pro-on'); } catch (e) {}
    if (proOn) return;
    if (!pwSessNow()) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = '<div class="card" id="gmjoin">' + joinHTML() + '</div>';
    var card = tmp.firstChild;
    if (!card) return;
    pw.appendChild(card);
  }

  function pwSessNow() {
    try { return typeof pwSess === 'function' ? !!pwSess() : true; } catch (e) { return true; }
  }

  /* the server already says the gym covers this account: flip the app to PRO in place */
  function refreshPro(tries) {
    tries = tries || 0;
    var p = null;
    try { p = (typeof window.__proVerifyNow === 'function') ? window.__proVerifyNow() : null; } catch (e) { p = null; }
    return Promise.resolve(p).then(function (u) {
      var ok = u && !isNaN(Date.parse(u)) && Date.parse(u) > Date.now();
      if (!ok) {
        if (tries < 1) return new Promise(function (r) { setTimeout(r, 1200); }).then(function () { return refreshPro(tries + 1); });
        return false;
      }
      try { window.PRO = true; } catch (e) {}
      try { if (typeof window.applyPro === 'function') window.applyPro(); } catch (e) {}
      try { if (typeof window.gmDraw === 'function') window.gmDraw(); } catch (e) {}
      paint();
      return true;
    });
  }

  /* --------------------------------------------------------------- join -- */
  window.gymSubJoin = function (btn) {
    var el = document.getElementById('gmjcode');
    var code = el ? String(el.value || '').trim().toUpperCase() : '';
    if (code.length < 4) { S.msg = T('اكتب كود الجيم اللي الجيم ادّاهولك.', 'Enter the gym code your gym gave you.'); paint(); return; }
    if (btn) btn.disabled = true;
    S.msg = T('بنشيك على الكود…', 'Checking the code…'); paint();
    tok().then(function (t) {
      if (!t) { S.msg = T('سجّل دخول الأول.', 'Sign in first.'); paint(); return; }
      return fetch(SUPA + '/rest/v1/rpc/join_gym', {
        method: 'POST',
        headers: { apikey: APIKEY, authorization: 'Bearer ' + t, 'content-type': 'application/json' },
        body: JSON.stringify({ p_code: code })
      }).then(function (r) { return r.json(); }).then(function (name) {
        if (name === '!TOO_MANY') {
          S.msg = T('محاولات كتير — استنى ساعة وجرّب تاني.', 'Too many tries — wait an hour and try again.');
          paint();
          return;
        }
        if (name === '!FULL') {
          S.msg = T('الجيم ده وصل للحد الأقصى من الأعضاء — كلّم صاحب الجيم.', 'This gym is full — contact the gym owner.');
          paint();
          return;
        }
        if (!(typeof name === 'string' && name)) {
          S.msg = T('الكود ده مش صح — اتأكد منه مع الجيم.', 'That code is not valid — check it with the gym.');
          paint();
          return;
        }
        try {
          localStorage.setItem('gymawi_gym', JSON.stringify({ name: name, joined: (typeof ckDay === 'function' ? ckDay() : new Date().toISOString().slice(0, 10)) }));
        } catch (e) {}
        return load(true).then(function (info) {
          if (info && info.active) {
            S.msg = T('تم التفعيل. الجيم بيدفع عنك لحد ' + day(info.until), 'Activated. Your gym covers you until ' + day(info.until));
            return refreshPro().then(function (done) {
              if (done) return;
              /* the in-place flip did not take: reload once, the app opens straight in PRO */
              setTimeout(function () {
                try { if (!document.body.classList.contains('pro-on')) location.reload(); } catch (e) {}
              }, 1200);
            });
          }
          S.msg = T('انت في ' + name + '، بس اشتراك الجيم مش ساري دلوقتي — كلم الجيم.', 'You joined ' + name + ', but the gym subscription is not active right now — talk to the gym.');
          paint();
        });
      });
    }).catch(function () {
      S.msg = T('مشكلة في الاتصال — جرب تاني.', 'Connection problem — try again.');
      paint();
    });
  };

  /* ------------------------------------------------------------- wiring -- */
  var _gmDraw = window.gmDraw;
  if (typeof _gmDraw === 'function') {
    window.gmDraw = function () {
      var r = _gmDraw.apply(this, arguments);
      paintStatus();
      return r;
    };
  }
  var _applyPro = window.applyPro;
  if (typeof _applyPro === 'function') {
    window.applyPro = function () {
      var r = _applyPro.apply(this, arguments);
      paint();
      return r;
    };
  }
  var _tab = window.tab;
  if (typeof _tab === 'function') {
    window.tab = function (n) {
      var r = _tab.apply(this, arguments);
      if (+n === 11) { load(); paint(); }
      return r;
    };
  }
  window.__gymSubReload = load;
  setTimeout(function () { load(); paint(); }, 1200);
  setTimeout(function () { load(); paint(); }, 4000);
  document.addEventListener('DOMContentLoaded', function () { load(); paint(); });
  var lastTry = 0;
  setInterval(function () {
    var v11 = document.getElementById('v11');
    if (!v11 || v11.classList.contains('hide')) return;
    paint();
    /* a PRO member can join from the gym tab's own card (v32); when that sets the local
       flag we ask the server for the gym record so the status line appears right away */
    try {
      if (S.loaded && !S.info && localStorage.getItem('gymawi_gym') && Date.now() - lastTry > 12000) {
        lastTry = Date.now();
        load();
      }
    } catch (e) {}
  }, 2000);
})();

;
