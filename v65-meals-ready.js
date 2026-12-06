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
