/**
 * 2026/12 沖繩 5天4夜自駕行程資料庫
 * 行程名稱：2026/12沖繩
 * 行程來源：去趣 ChicTrip（敏感連結已加密保護）
/**
 * 2026/12 沖繩航線航班資訊庫 (CHINA AIRLINES 華航, STARLUX 星宇, EVA AIR 長榮)
 * 台北 ⇄ 沖繩那霸 (TPE ⇄ OKA)
 */
const OKINAWA_FLIGHTS = [
  // ==================== 中華航空 CHINA AIRLINES (CI) ====================
  {
    id: "ci-oka-morning-roundtrip",
    airline: "中華航空",
    airlineEn: "China Airlines",
    airlineCode: "CI",
    airlineColor: "#a31d24",
    airlineLogo: "🌸",
    name: "中華航空 · 早去午回 (經典早班首選)",
    routeType: "tpe-oka",
    badge: "早去午回 · 首日玩滿",
    badgeClass: "badge-primary",
    tag: "長輩早班機",
    outbound: {
      flightNo: "CI120",
      airline: "中華航空",
      from: "TPE 桃園 (T2)",
      to: "OKA 那霸 (國際線)",
      airportCode: "OKA",
      depTime: "08:15",
      arrTime: "10:45",
      duration: "1小時30分"
    },
    inbound: {
      flightNo: "CI121",
      airline: "中華航空",
      from: "OKA 那霸 (國際線)",
      to: "TPE 桃園 (T2)",
      airportCode: "OKA",
      depTime: "11:55",
      arrTime: "12:35",
      duration: "1小時40分"
    },
    notes: "上午 10:45 準時抵達沖繩，通關取車後中午直接享用道地午餐或採買，首日擁有完整的下午自駕時段。"
  },
  {
    id: "ci-oka-afternoon-roundtrip",
    airline: "中華航空",
    airlineEn: "China Airlines",
    airlineCode: "CI",
    airlineColor: "#a31d24",
    airlineLogo: "🌸",
    name: "中華航空 · 午去晚回 (免早起血拼玩滿)",
    routeType: "tpe-oka",
    badge: "午去晚回 · 採買滿載",
    badgeClass: "badge-secondary",
    tag: "免起大早",
    outbound: {
      flightNo: "CI122",
      airline: "中華航空",
      from: "TPE 桃園 (T2)",
      to: "OKA 那霸 (國際線)",
      airportCode: "OKA",
      depTime: "16:15",
      arrTime: "18:45",
      duration: "1小時30分"
    },
    inbound: {
      flightNo: "CI123",
      airline: "中華航空",
      from: "OKA 那霸 (國際線)",
      to: "TPE 桃園 (T2)",
      airportCode: "OKA",
      depTime: "19:45",
      arrTime: "20:25",
      duration: "1小時40分"
    },
    notes: "免受清晨趕赴機場之苦，下午從容登機；Day 5 晚間 19:45 起飛，最後一天可在那霸市區與小祿採買至傍晚。"
  },

  // ==================== 星宇航空 STARLUX (JX) ====================
  {
    id: "starlux-oka-roundtrip",
    airline: "星宇航空",
    airlineEn: "STARLUX Airlines",
    airlineCode: "JX",
    airlineColor: "#c5a059",
    airlineLogo: "⭐",
    name: "星宇航空 · 早去午回精品航空 (極致舒適體驗)",
    routeType: "tpe-oka",
    badge: "精品航空 · 時段宜人",
    badgeClass: "badge-success",
    tag: "星宇特調",
    outbound: {
      flightNo: "JX870",
      airline: "星宇航空",
      from: "TPE 桃園 (T1)",
      to: "OKA 那霸 (國際線)",
      airportCode: "OKA",
      depTime: "09:30",
      arrTime: "12:05",
      duration: "1小時35分"
    },
    inbound: {
      flightNo: "JX871",
      airline: "星宇航空",
      from: "OKA 那霸 (國際線)",
      to: "TPE 桃園 (T1)",
      airportCode: "OKA",
      depTime: "13:15",
      arrTime: "13:50",
      duration: "1小時35分"
    },
    notes: "09:30 出發免起大早，機上享受精緻餐點與特調；中午 12:05 抵達沖繩，取車後正好展開南部行程。"
  },

  // ==================== 長榮航空 EVA AIR (BR) ====================
  {
    id: "eva-oka-early-roundtrip",
    airline: "長榮航空",
    airlineEn: "EVA Air",
    airlineCode: "BR",
    airlineColor: "#007a3d",
    airlineLogo: "🌲",
    name: "長榮航空 · 早去早回 (超早鳥衝刺型)",
    routeType: "tpe-oka",
    badge: "超早鳥 · 09:15抵達",
    badgeClass: "badge-info",
    tag: "最早抵達",
    outbound: {
      flightNo: "BR112",
      airline: "長榮航空",
      from: "TPE 桃園 (T2)",
      to: "OKA 那霸 (國際線)",
      airportCode: "OKA",
      depTime: "06:45",
      arrTime: "09:15",
      duration: "1小時30分"
    },
    inbound: {
      flightNo: "BR113",
      airline: "長榮航空",
      from: "OKA 那霸 (國際線)",
      to: "TPE 桃園 (T2)",
      airportCode: "OKA",
      depTime: "10:15",
      arrTime: "10:55",
      duration: "1小時40分"
    },
    notes: "清晨 06:45 起飛，上午 09:15 即落地那霸！10:15 完成取車手續，首日玩樂時間全日最為充裕。"
  },
  {
    id: "eva-oka-afternoon-roundtrip",
    airline: "長榮航空",
    airlineEn: "EVA Air",
    airlineCode: "BR",
    airlineColor: "#007a3d",
    airlineLogo: "🌲",
    name: "長榮航空 · 午去晚回 (晚班回台玩好玩滿)",
    routeType: "tpe-oka",
    badge: "午去晚回 · 晚班回台",
    badgeClass: "badge-warning",
    tag: "血拼晚歸",
    outbound: {
      flightNo: "BR186",
      airline: "長榮航空",
      from: "TPE 桃園 (T2)",
      to: "OKA 那霸 (國際線)",
      airportCode: "OKA",
      depTime: "15:55",
      arrTime: "18:25",
      duration: "1小時30分"
    },
    inbound: {
      flightNo: "BR185",
      airline: "長榮航空",
      from: "OKA 那霸 (國際線)",
      to: "TPE 桃園 (T2)",
      airportCode: "OKA",
      depTime: "19:25",
      arrTime: "20:05",
      duration: "1小時40分"
    },
    notes: "下午 15:55 起飛，Day 5 晚間 19:25 起飛返台，最後一天可在小祿 AEON 或國際通痛快採買至下午 17:00。"
  }
];

const DEFAULT_OKINAWA_FLIGHT_ID = "ci-oka-morning-roundtrip";

const SENSITIVE_VAULT = {
  version: 1,
  salt: "ok26-ot-v1-9f3c7e2a4b81d056",
  iterations: 2000,
  ciphertext: "4749744b791bd41375592c22462b420f083fb927a631c1ede71a5bdd01b610cdde57c56f4c76448bcfbb9648c1fbf13c10fc02eabb15cb2dbb9699691198dd662d613715df56756ec5f494c5f604cb0c873444f0ba145fdd81f5b3561f5711c7108692de69ca1e7edf016281b40153a5f41eeaa0bae802288a0428c40da6f07fcc9b3f4e3798e8ab9e899f36b4bbf4fa7635b04e15c5c402ec2f597bb97de5a85d888bbd70f714455a6d4161f6c991bdb7ab5fe5d809252fb1f0eb75954527f584f50777ee162579c778ac7283a09f226c8538467ca98d14877e7cd0b257691cf6a8171ce3162a3fb7fbb93f69b9295d7f30d3411f3d0c8bcda91e6e40bbf62c70d50a39c695c690debe17c0ca5b6f9fbcd4be30baecc0a58ea3bf4d85441d2c5fd845cddbf53dbbe05e3bcbc43bc2e8b23882d54881c4148c0e7cbe8d5f0d5408866d579d734a6e137b45d10b9a6f69f93616111989e63ec88822df6f12fa6667899b72c9e4618325868ee9ae222bfa7ba7934d6a1b861e97adc308a42cb7eac262908c0e16ceb6aed5bcda86cdcfd991e3638568e13800aa6042760cebefa1d3c02b713b68d89dc87e268ca2afb74c24ea36d8574a4cae57b175315c065e23bff0dade08680345ffa88e39eda23edbd96688a0f5a7d804d4cab09689dc70f2dc7684bdfa7886e5db64a9af3fd84f42759d2ee86cd1e5b9d59569e0d53047206d8f591ee484b01d3fab7ef7ce09f0c2633e752a7996a1c7aecafe05598bd0b8a475658d73a03e40a5889386e3219b7f491ba74ce7a3",
  tag: "a3ddc66410ed81162adbe47121a458f38857f9af2082fa023a2bef22f7d1ab74"
};

const TRIP_METADATA = {
  "id": "okinawa-2026-12",
  "title": "2026/12 沖繩冬日海風自由行",
  "subTitle": "OKINAWA 5-DAY ROAD TRIP & GOURMET TOUR",
  "originalTitle": "2026/12沖繩",
  "dateRange": "2026/12/12 (六) - 2026/12/16 (三)",
  "daysCount": 5,
  "nightsCount": 4,
  "departureDate": "2026-12-12T11:00:00+09:00",
  "chictripUrl": "",
  "baseLocation": {
    "name": "Ocean Tree (海之樹)",
    "description": "旅程核心下榻別墅/公寓，位於沖繩南部，臨海環境優美，做為每日出發與歸營的安心港灣。",
    "address": "沖縄県糸満市（敏感資訊已鎖定，請輸入密碼解鎖）",
    "lat": 26.136,
    "lng": 127.678
  },
  "stats": {
    "totalScheduleEvents": 36,
    "uniqueSpots": 33,
    "totalShopping": 10,
    "totalFood": 7,
    "totalAttraction": 5,
    "totalTransitHotel": 14
  },
  "themeHighlights": [
    {
      "title": "北谷美國村 × 南城好市多",
      "icon": "🇺🇸",
      "desc": "一下飛機即直奔北谷美濱美國村漫步海濱商店街，傍晚入住海之樹後前進南城好市多大採購。"
    },
    {
      "title": "週日雨備全室內：DFS 免稅 × かつ乃屋 × Sports Depo × 漁民食堂",
      "icon": "💎",
      "desc": "順應週日 80% 降雨＋航空祭封街，直攻新都心 100% 室內免稅逛吃，傍晚返糸滿大啖避開週二公休的奶油香煎魚。"
    },
    {
      "title": "週一低人潮避雨：達磨寺 × 敘敘苑 × PARCO CITY 5H × 小やじ豬排",
      "icon": "🛍️",
      "desc": "週一雨天商場人最少！敘敘苑海景午間和牛燒肉接 PARCO CITY 狂逛 5 小時，晚餐職人低溫阿古豬炸豬排。"
    },
    {
      "title": "週二 0mm 晴天精華：魚市場 × 波上宮 × 國際通 NAKAMA 13:00 × 瀨長島",
      "icon": "☀️",
      "desc": "鎖定全趟唯一 0.0mm 無雨轉晴日！早吃魚市場生魚片、波上宮看海、13:00 NAKAMA 阿古豬涮涮鍋、傍晚瀨長島金黃落日。"
    },
    {
      "title": "道之驛小農 × AEON採買 × 通堂拉麵",
      "icon": "🍜",
      "desc": "豐崎道之驛伴手禮、小祿AEON最後補貨、通堂經典男人麵/女人麵為旅途劃下完美句點。"
    }
  ]
};

const DAY_SUMMARIES = [
  {
    "day": 1,
    "date": "2026/12/12",
    "dayOfWeek": "星期六",
    "title": "首日啟程・北谷美國村漫遊・南城好市多採購",
    "tagline": "自駕首航直奔北谷美濱美國村，入住海之樹後前進好市多大採買",
    "themeColor": "#0284c7",
    "stopsCount": 6
  },
  {
    "day": 2,
    "date": "2026/12/13",
    "dayOfWeek": "星期日",
    "title": "DFS 免稅・Main Place 豬排＆美妝・Sports Depo・糸滿漁民食堂",
    "tagline": "週日雨備全室內避開航空祭塞車！新都心購物享美食，晚上大啖避開週二公休的奶油煎魚",
    "themeColor": "#0891b2",
    "stopsCount": 7
  },
  {
    "day": 3,
    "date": "2026/12/14",
    "dayOfWeek": "星期一",
    "title": "敘敘苑海景燒肉・PARCO CITY 狂逛 5 小時・Workman・小やじ阿古豬",
    "tagline": "週一雨天最低人潮直進室內停車棟！海景和牛配 250 間專櫃買到手軟（敘敘苑訂位請改 12/14）",
    "themeColor": "#2563eb",
    "stopsCount": 8
  },
  {
    "day": 4,
    "date": "2026/12/15",
    "dayOfWeek": "星期二",
    "title": "糸滿魚市場・波上宮・國際通＆NAKAMA(13:00)・牧志市場・瀨長島夕陽",
    "tagline": "JMA 官方 0.0mm 無雨轉晴日全戶外制霸！生魚片早餐、懸崖神社、阿古豬涮涮鍋到小希臘日落",
    "themeColor": "#7c3aed",
    "stopsCount": 9
  },
  {
    "day": 5,
    "date": "2026/12/16",
    "dayOfWeek": "星期三",
    "title": "豐崎道之驛小農・AEON最後補貨・通堂拉麵經典・還車返台",
    "tagline": "滿載而歸！特產採購衝刺、傳奇通堂拉麵與機場溫馨道別",
    "themeColor": "#d97706",
    "stopsCount": 6
  }
];

const SCHEDULE_ITEMS = [
  {
    "id": "d1-1",
    "spotId": "spot-toyota",
    "image": "images/spots/spot-toyota.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg/960px-Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg",
    "imageCaption": "Toyota 租車營業所・沖繩右駕自駕取還車基地實景",
    "day": 1,
    "date": "2026/12/12",
    "time": "11:00",
    "name": "Toyota Rental Car Naha Airport Branch",
    "nameZh": "Toyota租車 沖繩那霸機場店",
    "nameJa": "トヨタレンタカー 那覇空港店",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "transport",
    "categoryLabel": "交通取車",
    "icon": "🚗",
    "lat": 26.1915,
    "lng": 127.659,
    "address": "沖縄県那覇市赤嶺2丁目13-1",
    "mapCode": "33 064 577*55",
    "googleQuery": "Toyota Rental Car Naha Airport Branch",
    "tags": [
      "自駕首站",
      "機場接駁",
      "右駕手續"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆極低 (<500步)",
        "walkingScore": "green",
        "seatingRest": "營業所設有寬敞冷氣候車沙發與茶水機，無需站立等候",
        "foodHighlights": "備有常溫及冰熱飲水機、周邊有便利商店可買熱茶",
        "cultureShopping": "提供中文版日本交通規則手冊與右駕注意事項，資訊安心透明",
        "keyTip": "搭乘免費專屬低底盤接駁車從航廈直達，後車廂寬大免手提大行李，長輩在沙發休息由年輕人辦理交車手續"
      },
      "young": {
        "photoSpot": "嶄新豐田休旅/油電車交車出發合影，記錄沖繩自駕啟程",
        "trendyFood": "車載手機連線即時導航，準備直接北上北谷美國村",
        "shoppingNightlife": "免去排隊等待，快速電子化驗車與加購安心全險(NOC)",
        "vibe": "高科技、高效率、現代化自駕探索起點",
        "keyTip": "確認車載藍牙連線成功、連接CarPlay/Android Auto，出發前設定好北谷 Depo Island D 停車場 MapCode"
      },
      "harmony": {
        "score": 9.8,
        "advice": "年輕人負責櫃台簽約與車況錄影檢查；長輩在候車室安坐歇息喝茶，省去排隊勞頓。",
        "splitMeetingPoint": "那霸機場營業所一樓冷氣大廳沙發區"
      }
    },
    "desc": "抵達那霸機場後搭乘豐田專屬免費接駁巴士直達營業所。辦理取車手續、出示台灣駕照正本與日文譯本、確認加保安心免責險(NOC)、詳細檢查車體外觀並熟悉右駕按鍵與車載GPS導航，隨即北上前往北谷美國村。",
    "tips": "取車時務必繞車一圈錄影或拍照記錄微小刮痕；熟悉右側方向燈撥桿與雨刷位置；設定好首站停車場導航。"
  },
  {
    "id": "d1-2",
    "spotId": "spot-depo-island-parking",
    "image": "images/spots/spot-depo-island-parking.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Depot_Island_-_panoramio.jpg/960px-Depot_Island_-_panoramio.jpg",
    "imageCaption": "北谷美濱 Depot Island 商業區與免費公共停車場實景",
    "day": 1,
    "date": "2026/12/12",
    "time": "12:44",
    "name": "Depo Island D Parking Lot",
    "nameZh": "Depo Island D 停車場 (北谷美國村)",
    "nameJa": "デポアイランド D 駐車場",
    "duration": "停留 00時10分",
    "durationMinutes": 10,
    "category": "transport",
    "categoryLabel": "免費停車",
    "icon": "🅿️",
    "lat": 26.315879,
    "lng": 127.754634,
    "address": "沖縄県中頭郡北谷町美浜9-1",
    "mapCode": "33 525 445*72",
    "googleQuery": "Depo Island D Parking Lot Chatan",
    "tags": [
      "免費停車",
      "緊鄰美國村",
      "無障礙直通",
      "電話098-926-3322"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩下車點 (<200步直達商圈)",
        "walkingScore": "green",
        "seatingRest": "緊鄰海濱廣場與洗手間，停妥車即可平緩進入商圈餐廳歇腳",
        "foodHighlights": "停車場旁即有海景咖啡座與多國料理餐廳，下船般的度假感馬上就到",
        "cultureShopping": "免收停車費的寬敞平面停車區，對長輩上下車與開啟車門相當友善",
        "keyTip": "停好車記得拍照記下停車格位置與周邊建築顏色，回程取車一秒定位不迷路"
      },
      "young": {
        "photoSpot": "下車抬頭即是 Depot Island 繽紛美式彩色建築群，瞬間進入沖繩西海岸街拍模式",
        "trendyFood": "步行 2 分鐘直通海濱早午餐、咖啡館與美式漢堡餐廳",
        "shoppingNightlife": "位於北谷美國村核心地段，方便隨時回車上放置採購戰利品",
        "vibe": "便利零費率、美式街區入口、說走就走",
        "keyTip": "若車機無法辨識個別小區 MapCode，亦可直接輸入北谷町公共免費停車場導航或電話 098-926-3322"
      },
      "harmony": {
        "score": 9.7,
        "advice": "自駕首日最貼心的免費大型停靠站，距離海濱商圈僅步行數分鐘，長輩免長途步行即可開始享受美食與海風。",
        "splitMeetingPoint": "Depo Island D 棟海濱廣場轉角"
      }
    },
    "desc": "自駕直達北谷美濱美國村核心區「Depo Island D 停車場」！提供免費停放空間，停妥車輛後步行數分鐘即可銜接充滿美式海港風情的商店區、海岸步道與咖啡餐廳。",
    "tips": "美國村周邊公共與商城停車場大多免費；週末中午人潮較多，可依現場指示牌彈性停靠鄰近海濱車位。"
  },
  {
    "id": "d1-3",
    "spotId": "spot-american-village",
    "image": "images/spots/spot-american-village.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Mihama_Town_Resort_American_Village_20160720.jpg/960px-Mihama_Town_Resort_American_Village_20160720.jpg",
    "imageCaption": "北谷美濱美國村（Mihama American Village）繽紛海濱街景",
    "day": 1,
    "date": "2026/12/12",
    "time": "13:01",
    "name": "美國村",
    "nameZh": "北谷美濱 美國村 (Mihama American Village)",
    "nameJa": "美浜アメリカンビレッジ",
    "duration": "停留 02時00分",
    "durationMinutes": 120,
    "category": "attraction",
    "categoryLabel": "美式海濱商城",
    "icon": "🇺🇸",
    "lat": 26.317376,
    "lng": 127.756969,
    "address": "沖縄県中頭郡北谷町美浜",
    "mapCode": "33 526 452*52",
    "googleQuery": "Mihama American Village Chatan Okinawa",
    "tags": [
      "美式露天商場",
      "海濱步道與咖啡廳",
      "午後逛街美食",
      "西海岸風光"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩街道與海邊步道 (1200~1800步)",
        "walkingScore": "yellow",
        "seatingRest": "海濱木棧道與露天中庭設有大量陽傘桌椅，咖啡廳隨時可入座避風吹海風",
        "foodHighlights": "沖繩豬肉蛋飯糰（PoTama 北谷店）、海景露台手沖咖啡與多國風格輕食午餐",
        "cultureShopping": "欣賞昔日美軍基地轉型而成的跨文化海濱商業區，感受陽光、棕櫚樹與南國海風",
        "keyTip": "午後海邊陽光充足且色彩繽紛，建議挑一間海景第一排咖啡廳歇腳看海，年輕人則在周邊逛街拍照"
      },
      "young": {
        "photoSpot": "Depot Island 彩色塗鴉牆、復古美式街牌、Boardwalk 無敵海景木棧道大片",
        "trendyFood": "PoTama 現做沖繩飯糰、海景早午餐舒芙蕾、Blue Seal 冰淇淋、美式和牛漢堡",
        "shoppingNightlife": "美式古著服飾、沖繩限定文創潮T、雜貨選物店與海濱咖啡廳探店",
        "vibe": "加州陽光美式街區、繽紛度假氛圍、攝影拍不停",
        "keyTip": "停留整整 2 小時最剛好，先吃午餐或飯店飯糰補充體力，再沿著海濱步道逐棟打卡拍照"
      },
      "harmony": {
        "score": 9.6,
        "advice": "色彩鮮豔好拍又好逛！長輩在海景咖啡廳吹海風品茶休憩，年輕人穿梭美式街區採購美食拍照，午後時光愜意無比。",
        "splitMeetingPoint": "Depot Island 海濱木棧道中央鐘樓廣場"
      }
    },
    "desc": "美式風格的大型露天商場，有許多商店和餐廳進駐，並設有海濱步道與咖啡廳。午後兩小時可悠閒享用午餐美食、沿著西海岸海濱木棧道散步吹海風，並在繽紛街道間盡情拍照尋寶！",
    "tips": "午後海風吹拂體感較涼，記得隨手攜帶薄防風外套；知名飯糰與海景咖啡建議於非整點用餐時間購買較免排隊。"
  },
  {
    "id": "d1-4",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 1,
    "date": "2026/12/12",
    "time": "15:49",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (海之樹 旅宿Check-in)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "hotel",
    "categoryLabel": "旅宿休整",
    "icon": "🏡",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "行程基地",
      "海景旅宿",
      "寄存行李"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備稍晚前往好市多採購派對美食與 Orion 生啤酒",
        "shoppingNightlife": "先卸下大件行李與美國村戰利品，輕裝出門大採購最輕鬆",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "確認好門鎖密碼與分房安排後，備妥台灣 Costco 會員卡出發前往南城好市多"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩安靜休整，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "結束美國村午後漫遊後南下抵達核心基地 Ocean Tree！辦理入住登記、卸下大件行李、分配房間並換穿輕便衣物，稍作休息後準備前往南城好市多採購。",
    "tips": "確認房門密碼鎖及停車位位置；檢查隨身攜帶台灣好市多實體會員卡。"
  },
  {
    "id": "d1-5",
    "spotId": "spot-costco-nanjo",
    "image": "images/spots/spot-costco-nanjo.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Costco_Kadoma.jpg/960px-Costco_Kadoma.jpg",
    "imageCaption": "Costco 好市多沖繩南城倉庫店（附設加油站）實景",
    "day": 1,
    "date": "2026/12/12",
    "time": "17:19",
    "name": "COSTCO好市多 沖繩店",
    "nameZh": "COSTCO 好市多 沖繩南城倉庫店",
    "nameJa": "コストコホールセール 沖縄南城倉庫店",
    "duration": "停留 02時30分",
    "durationMinutes": 150,
    "category": "shopping",
    "categoryLabel": "巨型量販",
    "icon": "🛍️",
    "lat": 26.155482,
    "lng": 127.786975,
    "address": "沖縄県南城市つきしろ1071-1",
    "mapCode": "232 509 780*14",
    "googleQuery": "Costco Wholesale Okinawa Nanjo",
    "tags": [
      "沖繩首間好市多",
      "限定美食",
      "量販雜貨電器"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩大空間 (1500~2000步)",
        "walkingScore": "yellow",
        "seatingRest": "熟食用餐區設有大量桌椅；全館無任何階梯門檻，推車好推",
        "foodHighlights": "熟食區招牌熱蛤蜊濃湯（濃郁暖胃）、石垣牛燒肉片、整盒當季日本草莓",
        "cultureShopping": "沖繩產黑糖特產大包裝、日本產健康養生堅果、深海魚油保健食品",
        "keyTip": "走道寬敞不擁擠；建議長輩挑選好生鮮水果後先至熟食區喝熱湯享用晚餐休息"
      },
      "young": {
        "photoSpot": "沖繩首間好市多美式巨型貨架背景、巨型泰迪熊、大披薩打卡照",
        "trendyFood": "沖繩限定口味熟食披薩、特大牛肉捲、吉拿棒、派對特大壽司拼盤",
        "shoppingNightlife": "超值進口零食、整箱Orion啤酒、電子產品與露營戶外用品挖寶",
        "vibe": "美式大採購狂歡、晚餐熟食與宵夜一次補齊",
        "keyTip": "台灣Costco實體會員卡全球通用；可同時採買未來幾天早餐鮮奶、水果與宵夜派對熟食"
      },
      "harmony": {
        "score": 9.4,
        "advice": "年輕人負責推車穿梭選購雜貨與派對食材，長輩在熟食區享用熱騰騰蛤蜊濃湯與披薩晚餐小憩，互不拖累。",
        "splitMeetingPoint": "好市多熟食餐飲用餐區（近收銀台處）"
      }
    },
    "desc": "僅供會員購買商品的倉庫，販售量販雜貨、電子產品等各種商品。身為沖繩首間好市多，除各類美式與日系高CP值好物外，更有沖繩黑糖點心、石垣牛肉排、當季草莓與熟食區熱披薩濃湯，一次買齊旅程補給與首日晚餐宵夜！",
    "tips": "台灣好市多實體會員卡全球通用（需實體卡或驗證）；離場前也可順便在附設好市多加油站確認油價與備油需求。"
  },
  {
    "id": "d1-6",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 1,
    "date": "2026/12/12",
    "time": "20:18",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (夜宿歸營)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "hotel",
    "categoryLabel": "旅宿晚安",
    "icon": "🌙",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "首日圓滿",
      "好市多宵夜",
      "養精蓄銳"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可加熱好市多購買的熟食與沖泡熱茶",
        "cultureShopping": "夜晚聽著海風聲安心入眠，充分恢復第一天搭機體力",
        "keyTip": "早些盥洗休息，明早不用奔波，從民宿出發約6分鐘就能到糸滿魚市場吃新鮮早餐"
      },
      "young": {
        "photoSpot": "好市多戰利品戰果大開箱、客廳歡聚微醺乾杯紀念照",
        "trendyFood": "好市多派對壽司、牛肉捲、熱濃湯與宵夜 Orion 生啤酒微醺時光",
        "shoppingNightlife": "寬敞客廳適合整理戰利品、分裝冰鎮飲品與分享當日美照",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "將生鮮水果與飲品放入民宿冰箱冰鎮；明早準備空腹迎接糸滿魚市場海鮮早餐"
      },
      "harmony": {
        "score": 9.9,
        "advice": "第一天晚間 20:18 即可回到民宿吃好市多美食慶祝！行程從容不趕夜車，長輩早睡年輕人小酌聊天皆大歡喜。",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "帶著好市多的滿滿食材與戰利品返回 Ocean Tree！在寬敞客廳享用現成美食與沖繩 Orion 啤酒，放鬆暢聊第一天的精彩回憶，養精蓄銳準備明天造訪糸滿魚市場與週日國際通。",
    "tips": "設定明晨鬧鐘，留好胃口迎接第二天的現剖生魚片與海鮮熱湯！"
  },
  {
    "id": "d2-1",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 2,
    "date": "2026/12/13",
    "time": "09:00",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (晨起準備)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 00時30分",
    "durationMinutes": 30,
    "category": "hotel",
    "categoryLabel": "晨間出發",
    "icon": "🌅",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "早安南國",
      "雨天備案已切換",
      "內陸避塞新都心",
      "備妥護照"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備前往那霸新都心：DFS、Main Place かつ乃屋豬排＋晚間糸滿漁民食堂",
        "shoppingNightlife": "攜帶護照與回程班機資訊於 DFS 登記機場提貨，整日室內吹暖氣完全免淋雨",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "週日避開國際通與航空祭國道 331，走內陸線直攻 DFS 超順暢"
      },
      "harmony": {
        "score": 9.9,
        "advice": "氣象廳預報週日雨量最明顯，改成新都心室內購物＋漁民食堂晚餐，長輩與寶寶零淋雨最輕鬆！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "因應日本氣象廳 12/13 週日降雨率 80%（全天有雨），今天全面執行方案 B「新都心 100% 全室內精品美食日」！09:00 悠閒整裝並確認隨身攜帶「護照與回程航班資訊」，去程避開那霸基地航空祭易塞的西岸國道 331 號，改走內陸縣道 7 號 → 國道 329/330 號前往新都心 DFS，10:00 開門首批進室內免費車庫。",
    "tips": "去回程皆避開西岸國道 331 號（航空祭散場塞車）與國際通主幹道（12–18 時封街）；務必攜帶護照正本與回程班機電子機票供 DFS 辦理免稅手續！"
  },
  {
    "id": "d2-2",
    "spotId": "spot-dfs-okinawa",
    "image": "images/spots/spot-dfs-okinawa.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/DFS_Galleria_Okinawa_20150316.JPG/960px-DFS_Galleria_Okinawa_20150316.JPG",
    "imageCaption": "T 廣場 by DFS 沖繩那霸店・日本唯一路面免稅旗艦店",
    "day": 2,
    "date": "2026/12/13",
    "time": "10:00",
    "name": "迪斐世 沖繩那霸店",
    "nameZh": "T 廣場 by DFS 沖繩那霸店",
    "nameJa": "Tギャラリア 沖縄 by DFS",
    "duration": "停留 02時00分",
    "durationMinutes": 120,
    "category": "shopping",
    "categoryLabel": "免稅精品",
    "icon": "💎",
    "lat": 26.2229,
    "lng": 127.6976,
    "address": "沖縄県那覇市おもろまち4-1",
    "mapCode": "33 188 296*33",
    "googleQuery": "T Galleria by DFS Okinawa",
    "tags": [
      "手提包香水免稅",
      "全室內免費停車",
      "2F帶鎖獨立育嬰室",
      "週日雨天首選"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "室內平坦 (1000~1500步)",
        "walkingScore": "yellow",
        "seatingRest": "全日本唯一境內路面免稅旗艦，各專櫃設有頂級皮質沙發與VIP休息區",
        "foodHighlights": "2F美食廣場與精品咖啡座，提供精緻花草茶、養生果汁與點心",
        "cultureShopping": "頂級專櫃保養品（SK-II、雅詩蘭黛、資生堂）、手提包、香水免稅大幅折讓",
        "keyTip": "購買之免稅品多數直接於返台當天「那霸機場管制區」提貨，旅途中「完全不用手提重物」，對長輩極大減負！"
      },
      "young": {
        "photoSpot": "各大國際一線精品旗艦門面奢華造景、時尚都會街拍",
        "trendyFood": "精品咖啡廳、限定甜品",
        "shoppingNightlife": "手提包、香水、美妝保養與 Chanel、LV、Gucci、Dior 一線精品齊聚，免稅超划算",
        "vibe": "奢華血拼、路面免稅挖寶、機場輕鬆提貨",
        "keyTip": "記得備妥回程航班代碼與護照，結帳即發送提貨券，第 5 天出境直接領取"
      },
      "harmony": {
        "score": 9.5,
        "advice": "機場免稅提貨機制讓長輩逛得輕鬆優雅免提袋；館內咖啡沙發舒適，長輩坐沙發品咖啡，年輕人盡情選購手提包與香水。",
        "splitMeetingPoint": "DFS 2F 中央精品鐘錶區旁服務台沙發"
      }
    },
    "desc": "販售手提包、香水等多款免稅商品的全日本唯一境內路面免稅旗艦店！提前於 Day 2（距離 Day 5 返台班機 18:15 充足充裕）辦好機場免稅提貨完全不用手提重物，雨天直接駛入大型室內免費車庫，2F 更有超豪華帶鎖獨立授乳室（含熱水機與微波爐）！",
    "tips": "10:00 開門第一批停車位最空！購買之商品於 Day 5 那霸機場管制區提貨櫃台領取即可；完全符合 DFS 規定（出發前 30 天內皆可購買）。"
  },
  {
    "id": "d2-3",
    "spotId": "spot-katsunoya",
    "image": "images/spots/spot-katsunoya.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Tonkatsu_teishoku_of_Katsuraku.jpg/960px-Tonkatsu_teishoku_of_Katsuraku.jpg",
    "imageCaption": "現炸金黃酥脆里肌炸豬排定食與現磨白芝麻實景",
    "day": 2,
    "date": "2026/12/13",
    "time": "12:05",
    "name": "Katsunoya Naha Main Place",
    "nameZh": "かつ乃屋 那霸 Main Place 店 (午餐＋逛 Cosme Kitchen)",
    "nameJa": "かつ乃屋 那覇メインプレイス店",
    "duration": "停留 01時50分",
    "durationMinutes": 110,
    "category": "food",
    "categoryLabel": "酥脆日式炸豬排",
    "icon": "🍱",
    "lat": 26.2238,
    "lng": 127.6948,
    "address": "沖縄県那覇市おもろまち4丁目4-9 (那霸Main Place 1F)",
    "mapCode": "33 188 560*22",
    "googleQuery": "かつ乃屋 那覇メインプレイス店",
    "tags": [
      "新都心Main Place",
      "熟成厚切豬排",
      "1F Cosme Kitchen",
      "1F/2F雙育嬰室"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "商場室內平坦 (<300步)",
        "walkingScore": "green",
        "seatingRest": "那霸Main Place商場1F，寬敞舒適皮質沙發卡座，桌距大無壓迫感",
        "foodHighlights": "現磨白芝麻香氣高雅、熟成豬排金黃酥脆不油膩，越光米白飯、熱味噌湯與爽脆高麗菜絲免費續加",
        "cultureShopping": "日式連鎖精緻豬排文化，服務親切有禮，長輩吃得飽足舒心",
        "keyTip": "商場地下附設超大型室內免費停車場，搭乘電梯直達1F餐廳，免除戶外日曬風雨"
      },
      "young": {
        "photoSpot": "卡滋作響的黃金厚切炸豬排特寫、現磨白芝麻香氣蒸騰、大碗堆疊高麗菜絲",
        "trendyFood": "酥脆金黃日式熟成炸豬排、特製甘口/辛口雙醬汁、越光米白飯無限吃到飽",
        "shoppingNightlife": "位於新都心Main Place內，吃飽可順逛商場San-A超市與日系專櫃",
        "vibe": "日式家庭溫馨、經典酥脆豬排饗宴",
        "keyTip": "現磨芝麻混合特製豬排醬蘸著吃最道地；白飯與味噌湯皆可續加，大胃王年輕人首選"
      },
      "harmony": {
        "score": 9.7,
        "advice": "室內停車直通免受風雨，沙發寬大舒適，酥脆好咬的熟成豬排全家皆喜愛，飯後順道逛商場消食。",
        "splitMeetingPoint": "那霸Main Place 1F かつ乃屋門口"
      }
    },
    "desc": "從 DFS 過馬路（車程 2 分鐘／步行 5 分鐘）直抵新都心 SAN-A 那霸 Main Place！先在 1F「かつ乃屋」吃現炸熟成炸豬排（白飯、味噌湯與高麗菜絲免費續添），餐後同棟直逛全沖繩唯一 1F「Cosme Kitchen」（可先巡 SNIDEL BEAUTY、有機美妝）與 SAN-A 大型超市＋2F 雙育嬰室！",
    "tips": "建議把車直接停進 Main Place 免費室內立體／地下停車場（避開週日午後地表排隊）；2F 育嬰室設有多台穩定調乳熱水機。"
  },
  {
    "id": "d2-4",
    "spotId": "spot-sports-depo",
    "image": "images/spots/spot-sports-depo.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Sports_Depo_Barajima_20260607.jpg/960px-Sports_Depo_Barajima_20260607.jpg",
    "imageCaption": "Sports Depo 大型運動戶外用品專賣店外觀實景",
    "day": 2,
    "date": "2026/12/13",
    "time": "14:05",
    "name": "Sports Depo Ameku",
    "nameZh": "Sports Depo 天久店 (超大運動用品專賣)",
    "nameJa": "スポーツデポ 天久店",
    "duration": "停留 01時25分",
    "durationMinutes": 85,
    "category": "shopping",
    "categoryLabel": "戶外運動",
    "icon": "👟",
    "lat": 26.2307,
    "lng": 127.6922,
    "address": "沖縄県那覇市天久1-2-1 (天久樂市內)",
    "mapCode": "33 218 074*74",
    "googleQuery": "Sports Depo Ameku Naha",
    "tags": [
      "露營登山香料",
      "堀西白松露香檬",
      "同場UNIQLO",
      "大型免費停車"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩大賣場 (<1200步)",
        "walkingScore": "green",
        "seatingRest": "試鞋區設有大量軟皮試穿長凳，隨時可坐下休息；走道寬平防滑",
        "foodHighlights": "商場周邊附設平價美食小吃與飲料機",
        "cultureShopping": "挑選極致減震超輕量健走鞋（Skechers、Hoka、Asics）、長輩防風排汗薄夾克，免稅超值",
        "keyTip": "全館平面單層，挑雙好走的日本健走鞋，接下來行程腳步輕盈無負擔"
      },
      "young": {
        "photoSpot": "超大規模露營帳篷展示區、日線限定球鞋展示牆",
        "trendyFood": "商場周邊美食與咖啡",
        "shoppingNightlife": "The North Face 紫標與日線山系服飾、Coleman 戶外露營裝備免稅特賣、限量球鞋",
        "vibe": "山系Outdoor潮流、裝備控天堂、超大運動賣場",
        "keyTip": "免稅手續於專屬免稅收銀台統一辦理，戶外露營用品價格約為台灣專櫃 6-7 折"
      },
      "harmony": {
        "score": 9.5,
        "advice": "長輩在舒適鞋區試穿好走慢跑鞋，年輕人探索潮流露營裝備，全家在同一商場各取所需，附免費大型停車場。",
        "splitMeetingPoint": "Sports Depo 入口服務台旁休息椅"
      }
    },
    "desc": "同處新都心商圈車程僅 3 分鐘的天久樂市旗艦店！週日下午繼續在室內掃貨戶外露營迷最愛的「堀西白松露金瓶／沖繩限定香檬香料」，並順逛 The North Face、Coleman 裝備、超輕量健走鞋與旁側 UNIQLO 天久樂市店（同提供免稅服務）。",
    "tips": "15:30 離開新都心返回糸滿時，記得同樣走內陸國道 329／330 號（古波藏 → 真玉橋 → 縣道 7 號），完美錯開 15:00–17:00 那霸基地航空祭西岸國道 331 散場大塞車！"
  },
  {
    "id": "d2-5",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 2,
    "date": "2026/12/13",
    "time": "16:05",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (回宿卸貨小憩)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 00時55分",
    "durationMinutes": 55,
    "category": "hotel",
    "categoryLabel": "中場休息",
    "icon": "🏡",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "放戰利品",
      "寶寶洗沐換裝",
      "準備晚餐"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備稍晚前往好市多採購派對美食與 Orion 生啤酒",
        "shoppingNightlife": "先卸下大件行李與美國村戰利品，輕裝出門大採購最輕鬆",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "確認好門鎖密碼與分房安排後，備妥台灣 Costco 會員卡出發前往南城好市多"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩安靜休整，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "15:30 走內陸避塞路線返抵 Ocean Tree 卸下新都心戰利品並休息近 1 小時，幫寶寶在專屬浴室洗淨換穿尿布與喝奶，接著輕鬆出發 7 分鐘車程外的糸滿漁民食堂！",
    "tips": "切記：糸滿漁民食堂每週二公休（火曜日定休），因此安排在週日（今天）晚上品嚐是最完美決定！"
  },
  {
    "id": "d2-6",
    "spotId": "spot-itoman-gyomin",
    "image": "images/spots/spot-itoman-gyomin.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Fried_Gurukun_at_Yumenoya.jpg/960px-Fried_Gurukun_at_Yumenoya.jpg",
    "imageCaption": "沖繩南部經典酥炸雙帶烏尾鮗（グルクン唐揚げ）海鮮料理",
    "day": 2,
    "date": "2026/12/13",
    "time": "17:15",
    "name": "糸滿漁民食堂",
    "nameZh": "糸滿漁民食堂 (神級奶油香煎鮮魚)",
    "nameJa": "糸満漁民食堂",
    "duration": "停留 01時30分",
    "durationMinutes": 90,
    "category": "food",
    "categoryLabel": "名店晚餐",
    "icon": "🐟",
    "lat": 26.1472,
    "lng": 127.6656,
    "address": "沖縄県糸満市西崎町4丁目22-7",
    "mapCode": "232 484 797*30",
    "googleQuery": "糸満漁民食堂 Itoman Gyomin Shokudo",
    "tags": [
      "週日照常營業",
      "蒜香奶油煎魚",
      "石牆木屋裝潢",
      "避開週二公休"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平坦極短 (<200步)",
        "walkingScore": "green",
        "seatingRest": "室內日式榻榻米與木質桌椅，環境典雅安靜，排煙除味佳",
        "foodHighlights": "招牌時令鮮魚定食：肉質細嫩清甜、附濃郁鮮魚味噌湯與3道開胃小菜，營養少油",
        "cultureShopping": "石牆與木頭擺設的小木屋裝潢，蘊含琉球匠人傳統質感與溫度",
        "keyTip": "鮮魚刺少肉嫩，極為適合長輩牙口；蒜香奶油煎魚亦可依口味搭配海苔或清爽風味"
      },
      "young": {
        "photoSpot": "石牆與木頭裝潢小木屋外觀、鐵板端上桌滋滋作響的奶油香煎鮮魚特寫",
        "trendyFood": "神級蒜香奶油香煎魚（魚のバター焼き）與各式島嶼特色海味定食，排隊人氣名店",
        "shoppingNightlife": "品嚐沖繩在地島嶼風味料理與特產調味料，吃飽 6 分鐘就能輕鬆回宿",
        "vibe": "石牆木屋溫馨氛圍、排隊神級美食",
        "keyTip": "17:12 抵達時間極佳，趁晚間尖峰前即刻登記入座，享受完美島嶼海味晚餐"
      },
      "harmony": {
        "score": 9.8,
        "advice": "離民宿超近的人氣餐廳！石牆木屋氣氛佳，熱騰騰鮮魚定食長輩與年輕人都吃得滿意又無負擔。",
        "splitMeetingPoint": "糸滿漁民食堂候位門廳"
      }
    },
    "desc": "【特別提醒：本店每週二公休，留在週日晚間吃剛剛好！】石牆與木頭擺設的質感小木屋餐廳，招牌鐵板蒜香奶油香煎時令鮮魚外皮金黃酥脆、肉汁鮮甜飽滿，搭配溫熱鮮魚味噌湯與三品小菜，暖胃無比！",
    "tips": "17:15 先至門口登記排隊趁 18:00 晚間開門第一輪入座；因店內空間精巧無尿布台，已先於 Ocean Tree 處理好寶寶再過來。"
  },
  {
    "id": "d2-7",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 2,
    "date": "2026/12/13",
    "time": "19:00",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (夜宿歸營)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 02時00分",
    "durationMinutes": 120,
    "category": "hotel",
    "categoryLabel": "旅宿晚安",
    "icon": "🌙",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "妥善收DFS提貨單",
      "早早回宿",
      "準備Day 3 PARCO"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備稍晚前往好市多採購派對美食與 Orion 生啤酒",
        "shoppingNightlife": "先卸下大件行李與美國村戰利品，輕裝出門大採購最輕鬆",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "確認好門鎖密碼與分房安排後，備妥台灣 Costco 會員卡出發前往南城好市多"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩安靜休整，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "吃飽只需 7 分鐘即返抵 Ocean Tree 休息！收妥今日在 DFS 登記的機場免稅提貨單與護照，充電休息迎接明日 Day 3 敘敘苑與 PARCO CITY 狂逛 5 小時！",
    "tips": "明日 Day 3（週一）預報同樣多雲偶雨且上午有飄雨，穿輕便好走運動鞋直進 PARCO 室內車庫最舒服。"
  },
  {
    "id": "d3-1",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "09:00",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (晨起出發)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 00時30分",
    "durationMinutes": 30,
    "category": "hotel",
    "categoryLabel": "晨間出發",
    "icon": "🌅",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "週一商場低人潮",
      "95%室內避雨",
      "公車道避時段"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "敘敘苑海景和牛午間燒肉 ＋ 7-11 鮮奶茶＆砂糖樹 ＋ 晚餐小やじ阿古豬炸豬排",
        "shoppingNightlife": "週一低人潮制霸 PARCO CITY（SNIDEL / Biodance / UNIQLO / Loft）＆ Workman Plus",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "週一人潮遠比假日與週五少，PARCO CITY 2F 退稅中心與敘敘苑皆更輕鬆好逛"
      },
      "harmony": {
        "score": 9.9,
        "advice": "把 95% 全室內商場排在降雨 80% 且人最少的週一，寶寶在 1F–3F 五星級育嬰室吹暖氣完全不淋雨！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "因應日本氣象廳 12/14 週一那霸降雨率 80%（上午較明顯・午後強風），今日調整為「敘敘苑海景燒肉 ＋ PARCO CITY 5 小時全室內狂逛日」！09:00 後才上路剛好完美錯過那霸平日 07:30–09:00 早尖峰公車專用道管制。",
    "tips": "⚠️ 重要提醒：原訂週二（12/15）的「敘敘苑 PARCO CITY 店」訂位請確認改期至今日 12/14（週一）11:15！另若上午首里雨勢偏大，可彈性略過達磨寺直往 7-11 與 PARCO。"
  },
  {
    "id": "d3-2",
    "spotId": "spot-daruma-temple",
    "image": "images/spots/spot-daruma-temple.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Sairai-in%2C_Naha.jpg/960px-Sairai-in%2C_Naha.jpg",
    "imageCaption": "首里達摩寺（西來院）莊嚴寺院本堂實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "10:00",
    "name": "西來院 (達磨寺)",
    "nameZh": "西來院 達磨寺 (視上午雨勢彈性參拜)",
    "nameJa": "西来院 達磨寺 (だるまでら)",
    "duration": "停留 00時25分",
    "durationMinutes": 25,
    "category": "attraction",
    "categoryLabel": "私房開運",
    "icon": "🎎",
    "lat": 26.2185,
    "lng": 127.7225,
    "address": "沖縄県那覇市首里赤田町1丁目5",
    "mapCode": "33 162 768*41",
    "googleQuery": "西来院 達磨寺 首里",
    "tags": [
      "開運達摩",
      "紅不倒翁牆",
      "求安產祈願",
      "首里秘境"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩小庭院 (<400步)",
        "walkingScore": "green",
        "seatingRest": "禪宗寺院環境肅穆幽靜，主殿前設有木質歇腳長椅，清風徐徐",
        "foodHighlights": "自備溫熱開水，享受寺廟古木間的寧靜禪意",
        "cultureShopping": "首里古道歷史禪寺，祈求安產、長壽、闔家平安與諸願成就；開運不倒翁加持",
        "keyTip": "隱密私房景點，無大型遊覽車喧嘩；階梯僅數階且有平緩扶手，長輩參拜非常舒服"
      },
      "young": {
        "photoSpot": "數百尊大大小小紅色開運達摩不倒翁祈願牆、日式石庭院、萌感達摩排排坐特寫",
        "trendyFood": "在達摩身上親自點睛許願、購買迷你可愛達摩御守",
        "shoppingNightlife": "深度私房小眾景點、拍出與眾不同的日式文化感文青照",
        "vibe": "神秘清幽、紅色達摩震撼視覺、開運祈福",
        "keyTip": "買一個開運不倒翁，心中默念願望並親手畫上左眼，待日後願望實現再補點右眼"
      },
      "harmony": {
        "score": 9.8,
        "advice": "鬧中取靜的祈福秘境，步數極少，長輩求健康平安、年輕人拍照許願，全家同獲吉祥好兆頭！",
        "splitMeetingPoint": "達磨寺山門入口古鐘前"
      }
    },
    "desc": "鄰近首里城古道的悠久禪宗名剎！參拜滿滿開運紅色達磨不倒翁祈求全家安產順心。因屬半露天庭院且今日（12/14 週一）上午可能有陣雨，建議快速參拜祈福 20 分鐘；若當下風雨較大，長輩與寶寶可直接跳過本點直往 7-11 與 PARCO 室內停車棟！",
    "tips": "2026/11/23 令和首里城正殿剛復元開館，平日 09:30–11:30 首里山城周邊車潮較多，請最晚 10:45 前離開首里赴 PARCO 敘敘苑！"
  },
  {
    "id": "d3-3",
    "spotId": "spot-seven-eleven-shuri",
    "image": "images/spots/spot-seven-eleven-shuri.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Seven_eleven_Kakogawa_Shikata_store.JPG/960px-Seven_eleven_Kakogawa_Shikata_store.JPG",
    "imageCaption": "日本 7-Eleven 便利商店與寬敞自駕停車空間實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "10:30",
    "name": "7-Eleven Shuri Castle Town JA Okinawa",
    "nameZh": "7-Eleven 首里城下町JA沖繩店",
    "nameJa": "セブン-イレブン 首里城下町JAおきなわ店",
    "duration": "停留 00時15分",
    "durationMinutes": 15,
    "category": "shopping",
    "categoryLabel": "便利小憩",
    "icon": "🏪",
    "lat": 26.2162,
    "lng": 127.7185,
    "address": "沖縄県那覇市首里当蔵町2丁目",
    "mapCode": "33 161 685*00",
    "googleQuery": "セブン-イレブン 首里城下町JAおきなわ店",
    "tags": [
      "小七補給",
      "首里城門市",
      "特色冷飲"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "極低 (<100步)",
        "walkingScore": "green",
        "seatingRest": "門市設有洗手間與室內外簡單休憩座位",
        "foodHighlights": "熱騰騰日式黑輪（關東煮）、熱焙茶、熱美式咖啡",
        "cultureShopping": "融入首里琉球城下町古樸風貌的傳統瓦頂特色門市",
        "keyTip": "自駕途中的黃金中繼歇腳點，伸展腿部筋骨、使用洗手間，避免長輩久坐僵硬"
      },
      "young": {
        "photoSpot": "琉球紅瓦風貌7-11店面打卡、沖繩限定商品合照",
        "trendyFood": "現打冰沙機特色思慕昔、沖繩香檸冰棒、自駕提神冰拿鐵",
        "shoppingNightlife": "限定零食補給、日本7-11限定保養品（雪肌粹）",
        "vibe": "快速便利、城下町特色建築",
        "keyTip": "15分鐘迅速快閃，補充足夠水分與提神飲料，準備直奔浦添PARCO CITY"
      },
      "harmony": {
        "score": 9.7,
        "advice": "自駕途中最貼心的中途如廁與伸展點，長輩上洗手間暖胃，年輕人買冰沙，精神奕奕繼續出發。",
        "splitMeetingPoint": "7-Eleven 門口停車場"
      }
    },
    "desc": "融入首里琉球城下町瓦頂風貌的特色 7-Eleven！快速下車 15 分鐘買杯招牌鮮奶茶，並直接在零食架掃貨 7-11 限定「砂糖樹夾心餅乾・楓糖布蕾口味（3入輕巧袋）」，隨後經國道 330／西岸北上 20 分鐘進駐 PARCO CITY！",
    "tips": "可順便補充嬰兒常溫水或請店員協助加注熱開水進保溫瓶，10:45 準時發車確保趕上 11:15 敘敘苑午間開門入座。"
  },
  {
    "id": "d3-4",
    "spotId": "spot-jojoen",
    "image": "images/spots/spot-jojoen.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Jojoen_Yakiniku_Restaurant_01.jpg/960px-Jojoen_Yakiniku_Restaurant_01.jpg",
    "imageCaption": "敘敘苑（叙々苑）頂級日本和牛燒肉名店實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "11:15",
    "name": "敘敘苑 沖繩浦添PARCO CITY店",
    "nameZh": "敘敘苑 燒肉 浦添 PARCO CITY 店 (請改期週一 11:15)",
    "nameJa": "叙々苑 沖縄浦添パルコシティ店",
    "duration": "停留 01時05分",
    "durationMinutes": 65,
    "category": "food",
    "categoryLabel": "頂級海景燒肉",
    "icon": "🥩",
    "lat": 26.2589,
    "lng": 127.6972,
    "address": "沖縄県浦添市西洲3-1-1 サンエー浦添西海岸 PARCO CITY 3F",
    "mapCode": "33 339 024*42",
    "googleQuery": "叙々苑 沖縄浦添パルコシティ店",
    "tags": [
      "⚠️訂位改12/14",
      "海景第一排",
      "午間超值套餐",
      "步出即3F育嬰室"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "商場室內平坦直達 (<300步)",
        "walkingScore": "green",
        "seatingRest": "落地窗海景高檔皮質包廂沙發，下吸式無煙烤爐，完全無油煙味",
        "foodHighlights": "油花均勻柔嫩的和牛燒肉、招牌特製敘敘苑沙拉、海帶芽清湯、爽口泡菜與餐後冰淇淋",
        "cultureShopping": "享受西海岸海景第一排尊榮用餐體驗，肉質軟嫩多汁完全不費牙力",
        "keyTip": "中午限定超值套餐CP值極高；肉品油花細膩軟嫩，長輩吃得驚喜讚不絕口"
      },
      "young": {
        "photoSpot": "無敵西海岸蔚藍落地窗海景配頂級燒肉同框大片、油花粉嫩牛五花與牛舌特寫",
        "trendyFood": "東京燒肉王者之尊、招牌特選和牛牛五花、薄切蔥鹽牛舌、餐後愛心造型冰淇淋",
        "shoppingNightlife": "頂級奢華味蕾享受、社群打卡必爆人氣話題",
        "vibe": "奢華尊榮、無敵海景、極致美味",
        "keyTip": "海景窗邊席位極度熱門，建議11:00開門即前往排隊候位，或提早透過官網預約"
      },
      "harmony": {
        "score": 9.9,
        "advice": "海景頂級燒肉老少皆陶醉！長輩坐在無煙海景包廂享受入口即化軟嫩和牛，全家同享最奢華午餐時光。",
        "splitMeetingPoint": "PARCO CITY 3F 敘敘苑餐廳門口"
      }
    },
    "desc": "⚠️【訂位變更備忘】因晴雨調整將 PARCO 日移至今日（12/14 週一），請務必確認「敘敘苑」訂位已同步改為 12/14（一）11:15！坐在 3F 面朝西海岸的無煙落地窗席品嚐入口即化和牛午間套餐，步出餐廳 1 分鐘即達 3F 育嬰室（含 70°C 給湯器）！",
    "tips": "車子直接停進 PARCO CITY 免費室內立體停車棟（建議停 Orange 或 Green 區近電梯），直上 3F 全程零淋雨。"
  },
  {
    "id": "d3-5",
    "spotId": "spot-parco-city",
    "image": "images/spots/spot-parco-city.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/SAN-A_URASOE_WEST_COAST_PARCO_CITY.jpg/960px-SAN-A_URASOE_WEST_COAST_PARCO_CITY.jpg",
    "imageCaption": "SAN-A 浦添西海岸 PARCO CITY 臨海大型購物商城實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "12:20",
    "name": "SAN-A浦添西海岸 PARCO CITY",
    "nameZh": "SAN-A 浦添西海岸 PARCO CITY (週一暢逛 5 小時)",
    "nameJa": "サンエー浦添西海岸 PARCO CITY",
    "duration": "停留 04時50分",
    "durationMinutes": 290,
    "category": "shopping",
    "categoryLabel": "沖繩最大購物旗艦",
    "icon": "🛍️",
    "lat": 26.262531,
    "lng": 127.698662,
    "address": "沖縄県浦添市西洲3-1-1",
    "mapCode": "33 339 024*42",
    "googleQuery": "サンエー浦添西海岸 PARCO CITY",
    "tags": [
      "停留5小時",
      "250間店鋪",
      "Loft/3COINS",
      "無敵海景商城",
      "退稅服務中心"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩寬闊 (依體力自由調整 1500~2500步)",
        "walkingScore": "yellow",
        "seatingRest": "沖繩最大海景商場，每層樓面海側皆設有超大軟皮觀海休憩沙發區，冷氣恆溫舒適",
        "foodHighlights": "美食廣場有道地沖繩料理、熱湯麵、和風綠茶甜點，餐飲選擇超豐富",
        "cultureShopping": "無印良品全沖繩最大旗艦店、特色沖繩產物館、精緻生活雜貨",
        "keyTip": "停留5小時的秘訣：長輩在海景沙發區坐看西海岸波光放鬆，或在無印良品慢步，完全不累"
      },
      "young": {
        "photoSpot": "全落地海景商場廊道、超大潮流店鋪打卡、夕陽西海岸金黃光影",
        "trendyFood": "A&W美式漢堡、一風堂、貢茶、限定甜品手搖飲",
        "shoppingNightlife": "250間名店瘋狂血拼！Loft、3COINS+plus、ABC-MART GRAND STAGE限定鞋、BEAMS、ZARA",
        "vibe": "全沖繩最大最齊全潮流商場、退稅中心一站搞定、5小時買到手軟",
        "keyTip": "2F設有外國旅客退稅中心，統一辦理各店退稅；1F設有免費大型置物櫃可寄存大包小包"
      },
      "harmony": {
        "score": 9.6,
        "advice": "「分流不走散」的最佳示範：長輩在海景沙發喝茶看海或逛無印良品，年輕人衝潮流服飾，約定90分鐘會合一次！",
        "splitMeetingPoint": "PARCO CITY 2F 海景觀景沙發區（退稅櫃台旁）"
      }
    },
    "desc": "週一平日人潮最低、全沖繩規模最大（250 間專櫃）的海濱室內巨型商場！外頭就算刮風下雨裡面照樣吹恆溫空調狂買：2F「Fruit GATHERING」收 SNIDEL BEAUTY 眼頰盤、Loft／藥妝區掃 Biodance 眼膜與開架彩妝、UNIQLO 旗艦店試穿磨毛寬褲，還有 1F–3F 滿分育嬰室＋2F 阿卡將補給！",
    "tips": "2F 設有外國旅客退稅中心可統整多間店鋪一次退稅；長輩逛累可在每層海景落地窗軟皮沙發看海休息。"
  },
  {
    "id": "d3-6",
    "spotId": "spot-workman-plus",
    "image": "images/spots/spot-workman-plus.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/WORKMAN_GIRL_Maebashi_Yoshioka_store.jpg/960px-WORKMAN_GIRL_Maebashi_Yoshioka_store.jpg",
    "imageCaption": "Workman 機能服飾與戶外裝備專門店外觀實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "17:30",
    "name": "Workman Plus Urasoe Kyozuka",
    "nameZh": "WORKMAN Plus 浦添經塚店",
    "nameJa": "ワークマンプラス 浦添経塚店",
    "duration": "停留 00時40分",
    "durationMinutes": 40,
    "category": "shopping",
    "categoryLabel": "機能工裝神店",
    "icon": "🧥",
    "lat": 26.241,
    "lng": 127.7208,
    "address": "沖縄県浦添市字前田1064-1 (經塚站周邊)",
    "mapCode": "33 253 456*11",
    "googleQuery": "WORKMAN Plus 浦添経塚店",
    "tags": [
      "防風防潑水必買",
      "日系機能工裝",
      "高CP值"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩小量販 (<600步)",
        "walkingScore": "green",
        "seatingRest": "店內通道平整，門口即有專屬平面停車場，下車直通",
        "foodHighlights": "周邊有超商與自動販賣機",
        "cultureShopping": "日本國民級平價機能神牌！一件輕便防潑水保暖外套僅1900-2900円，防滑耐磨健走鞋只要1500円",
        "keyTip": "價格便宜到不可思議，長輩挑選防風防雨保暖衣物毫無心理負擔，買得極有成就感"
      },
      "young": {
        "photoSpot": "Urban Outdoor工裝風穿搭鏡前照、超酷機能登山防潑水服飾特寫",
        "trendyFood": "商場周邊美食",
        "shoppingNightlife": "日本爆紅山系潮流穿搭、露營防風外套、超輕工裝機能褲、防水背包",
        "vibe": "平價極致機能、山系穿搭挖寶神店",
        "keyTip": "版型與尺寸容易缺貨，看到合適尺碼建議立即下手；價格是專櫃戶外品牌的四分之一"
      },
      "harmony": {
        "score": 9.6,
        "advice": "高性價比的實用購物點，長輩買防風保暖衣，年輕人買工裝山系潮服，45分鐘滿意結帳。",
        "splitMeetingPoint": "Workman Plus 門口收銀台旁"
      }
    },
    "desc": "從 PARCO CITY 出發約 12 分鐘抵達日本爆紅平價機能神店！入手超強性價比的防潑水風衣、保暖中層衣與耐磨鞋履（¥1,900–¥2,900 起），剛好替明天週二瀨長島吹海風預先補齊保暖戰袍！",
    "tips": "17:30–19:00 適逢那霸與浦添下班尖峰，前往小やじ豬排請避開國道 58 號最左側「公車專用道」（違規罰 ¥6,000）。"
  },
  {
    "id": "d3-7",
    "spotId": "spot-tonkatsu-koyaji",
    "image": "images/spots/spot-tonkatsu-koyaji.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tonkatsu_of_Kimukatsu.jpg/960px-Tonkatsu_of_Kimukatsu.jpg",
    "imageCaption": "厚切低溫慢炸熟成阿古豬炸豬排金黃酥脆實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "18:30",
    "name": "沖繩豬排小やじ 那霸店",
    "nameZh": "豚かつ 小やじ 那霸店 (阿古豬炸豬排 · L.O. 19:00)",
    "nameJa": "豚かつ 小やじ (Tonkatsu Koyaji)",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "food",
    "categoryLabel": "私房職人豬排",
    "icon": "🥢",
    "lat": 26.2148,
    "lng": 127.6912,
    "address": "沖縄県那覇市牧志",
    "mapCode": "33 158 544*77",
    "googleQuery": "豚かつ 小やじ 那覇",
    "tags": [
      "週一有營業至20:00",
      "純種阿古豬",
      "低溫慢炸熟成",
      "附備選EIBUN麵"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "短街巷弄 (<300步)",
        "walkingScore": "green",
        "seatingRest": "日式居酒屋精巧原木桌位，溫馨寧靜，環境乾淨雅致",
        "foodHighlights": "嚴選沖繩頂級純種阿古豬，以「低溫慢炸熟成工法」烹調，肉質軟嫩無筋無腥味，油脂清甜化口不油膩",
        "cultureShopping": "體驗沖繩職人對阿古豬的最高敬意與料理極致追求",
        "keyTip": "不同於高溫硬脆炸豬排，低溫慢炸保留了肉質的細嫩水份，非常適合長輩牙口品嚐"
      },
      "young": {
        "photoSpot": "夢幻粉嫩肉質玫瑰色橫切面、日式精緻居酒屋暖簾打卡、阿古豬特上定食全景",
        "trendyFood": "沖繩排隊老饕口袋名單、極品阿古豬特上炸豬排、蘸沖繩海鹽與現磨山葵、沖繩Orion生啤酒",
        "shoppingNightlife": "居酒屋微醺氛圍、隱藏版美食朝聖、夜晚小酌首選",
        "vibe": "職人低溫料理、老饕私藏秘店、微醺溫暖夜",
        "keyTip": "座位較精巧，建議提早於晚餐開始前抵達，推薦搭配一杯沖繩在地生啤酒共度美食之夜"
      },
      "harmony": {
        "score": 9.6,
        "advice": "沖繩最頂級的阿古豬體驗，低溫粉嫩肉質讓長輩驚艷軟嫩，年輕人享受老饕朝聖的儀式感。",
        "splitMeetingPoint": "豚かつ 小やじ 店門口日式暖簾前"
      }
    },
    "desc": "老饕必朝聖的沖繩頂級純種阿古豬專賣店！採用低溫慢炸熟成工法鎖住粉嫩肉汁，口感極致軟嫩化口。因「かつ乃屋 Main Place」已於 Day 2 中午吃過，今晚專心享受職人阿古豬豬排！（註：平日營業至 20:00、L.O. 19:00，建議 18:30 前入座；若想喝熱湯亦可改訪同樣營業至 20:00 的鄰近名店「沖繩麵 EIBUN」！）",
    "tips": "⚠️ 請務必於 19:00 最後點餐前入座；牧志周邊巷弄店無車位與尿布台，建議先在周邊收費場停好車並於 PARCO 出發前幫寶寶換好尿布。"
  },
  {
    "id": "d3-8",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 3,
    "date": "2026/12/14",
    "time": "19:55",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (夜宿歸營)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "hotel",
    "categoryLabel": "旅宿晚安",
    "icon": "🌙",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "週一商場戰利品",
      "準備週二晴天戶外日"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備稍晚前往好市多採購派對美食與 Orion 生啤酒",
        "shoppingNightlife": "先卸下大件行李與美國村戰利品，輕裝出門大採購最輕鬆",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "確認好門鎖密碼與分房安排後，備妥台灣 Costco 會員卡出發前往南城好市多"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩安靜休整，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "帶著滿滿 PARCO CITY 與阿古豬美饌回憶返宿休整！明天 Day 4（12/15 週二）將迎接全趟最乾爽、日本氣象廳預報 0.0mm 無雨且轉晴的「魚市場 × 波上宮 × 國際通 NAKAMA × 瀨長島夕陽」黃金日！",
    "tips": "明早 08:45 準備迎接太陽出門吃糸滿魚市場現剖生魚片！請幫寶寶和長輩備妥明天海邊用的輕便防風外套。"
  },
  {
    "id": "d4-1",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "08:45",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (迎向晴天出發)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 00時15分",
    "durationMinutes": 15,
    "category": "hotel",
    "categoryLabel": "晨間出發",
    "icon": "☀️",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "JMA全天0.0mm晴日",
      "戶外海景總動員",
      "平日低人潮"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "把握今天全趟最乾爽無雨的好天氣，長輩輕鬆拍美照吹海風，晚上回程只需 10 分鐘返宿"
      },
      "young": {
        "photoSpot": "南國蔚藍晨光出發、波上宮藍天海崖、瀨長島無雲夕陽飛機全景",
        "trendyFood": "上午糸滿魚市場生魚片＋13:00 島しゃぶしゃぶ NAKAMA 阿古豬涮涮鍋＋瀨長島幸福鬆餅",
        "shoppingNightlife": "週二國際通不封街好停車＋MaxValu 24H 超市掃貨 6 大調味料",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "請於 13:00 準時抵達縣廳北口「島しゃぶしゃぶ NAKAMA」（午餐 L.O. 14:00）！"
      },
      "harmony": {
        "score": 9.9,
        "advice": "將所有露天海景與戶外吃喝完美集中在這唯一 0.0mm 大晴天，搭配 13:00 舒適用鍋，節奏剛剛好！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "恭喜迎來日本氣象廳官方認定「30% 信賴度 A・全天 0.0mm 無雨且傍晚轉晴」的黃金平日週二！今天依序攻略糸滿魚市場海鮮早餐、波上宮藍天懸崖、國際通商店街＋13:00 預約「島しゃぶしゃぶ NAKAMA」、牧志公設市場與瀨長島金黃落日！",
    "tips": "週二全天無降雨但海邊有約 28–30 km/h 東北風（涼爽），記得幫寶寶與長輩隨車帶件輕便防風外套；今早魚市場只要 6 分鐘車程就能開吃。"
  },
  {
    "id": "d4-2",
    "spotId": "spot-itoman-fish",
    "image": "images/spots/spot-itoman-fish.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Roadside-Station_Itoman.jpg/960px-Roadside-Station_Itoman.jpg",
    "imageCaption": "糸滿漁業協同組合 お魚センター 海鮮市場實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "09:06",
    "name": "糸滿魚市場",
    "nameZh": "糸滿魚市場 (道之驛糸滿魚市中心)",
    "nameJa": "糸満漁業協同組合 お魚センター",
    "duration": "停留 01時04分",
    "durationMinutes": 64,
    "category": "food",
    "categoryLabel": "老饕海味",
    "icon": "🍣",
    "lat": 26.138137,
    "lng": 127.661397,
    "address": "沖縄県糸満市西崎町4丁目19",
    "mapCode": "232 484 136*85",
    "googleQuery": "糸満漁業協同組合 お魚センター",
    "tags": [
      "現剖生魚片",
      "焗烤海膽龍蝦",
      "週二攤位齊全",
      "0.0mm晴天早餐"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平坦短距離 (<600步)",
        "walkingScore": "green",
        "seatingRest": "戶外遮陽用餐區設有百餘個長桌木椅，洗手台與衛生設施近在咫尺",
        "foodHighlights": "產地直送厚切生魚片、清甜魚骨味噌熱湯（300円超暖胃）、現蒸甜蝦、熟食海鮮煎餅",
        "cultureShopping": "沖繩南部漁港道地風情、隔壁農產物產館可買當季小農蔬果",
        "keyTip": "全室內單層魚市平整防滑，生魚片每盒僅300-500円，鮮度無敵且高蛋白少油膩，長輩早餐第一名"
      },
      "young": {
        "photoSpot": "滿滿海膽杯、焗烤龍蝦斷面秀、特大海生蠔鮮嫩特寫、海鮮珠寶盒合影",
        "trendyFood": "超浮誇整隻焗烤明太子海膽龍蝦、大生蠔佐檸檬、海膽鮭魚卵雙拼杯",
        "shoppingNightlife": "痛風餐拍照發限動吸睛度破表、現點現剖極致性價比",
        "vibe": "熱鬧喧騰、極致鮮美、在地老饕市集",
        "keyTip": "建議自備純水濕紙巾；各攤位可使用現金與多數電子支付，各挑一盒拼成豪華海鮮大餐"
      },
      "harmony": {
        "score": 9.9,
        "advice": "戶外座位充足，長輩先入座等候；年輕人穿梭各攤位挑選焗烤龍蝦與生魚片，全家同桌享用豐盛海味早餐！",
        "splitMeetingPoint": "魚市場大門口正對面遮陽木桌用餐區"
      }
    },
    "desc": "全趟天氣最乾爽舒適的海鮮早餐！週二糸滿魚市場（全年無休・相較偶有攤休的週一，週二更齊全）全天無雨，半露天用餐區終於不用躲雨搶位置，現點現吃 300–500 円厚切生魚片、鮮甜干貝、大生蠔與焗烤海膽龍蝦！",
    "tips": "抓緊 1 小時悠閒吃完海鮮（別吃太撐，留點胃口給 13:00 的 NAKAMA 涮涮鍋！），旁側「道之驛情報館」有完整授乳室與深槽洗屁屁台。"
  },
  {
    "id": "d4-3",
    "spotId": "spot-naminoue-shrine",
    "image": "images/spots/spot-naminoue-shrine.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Naha_Naminoue_Beach_%26_Naminoue-gu_33.jpg/960px-Naha_Naminoue_Beach_%26_Naminoue-gu_33.jpg",
    "imageCaption": "波上宮・佇立於珊瑚礁斷崖之上的琉球八社之首實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "10:35",
    "name": "波上宮",
    "nameZh": "波上宮 (沖繩總鎮守・懸崖海景神社)",
    "nameJa": "波上宮 (なみのうえぐう)",
    "duration": "停留 00時45分",
    "durationMinutes": 45,
    "category": "attraction",
    "categoryLabel": "琉球八社之首",
    "icon": "⛩️",
    "lat": 26.22056,
    "lng": 127.671136,
    "address": "沖縄県那覇市若狭1丁目25-11",
    "mapCode": "33 185 023*22",
    "googleQuery": "波上宮 Naminoue Shrine Okinawa",
    "tags": [
      "藍天朱紅鳥居",
      "珊瑚崖海景",
      "小學生書包御守",
      "平日少人好拍"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩小斜坡 (<800步)",
        "walkingScore": "green",
        "seatingRest": "境內設有遮蔭長椅，洗手間整潔；避開正門石階可走側邊平緩斜坡直達本殿",
        "foodHighlights": "參拜後至波之上海灘旁茶亭小歇，吹海風品茶",
        "cultureShopping": "琉球八社之首，沖繩總鎮守！最經典紀念品為精緻紅黑「小學生書包交通御守」，送孫兒首選",
        "keyTip": "歷史悠久香火鼎盛，長輩祈求家族世代興旺；走側邊斜坡免爬階梯非常輕鬆"
      },
      "young": {
        "photoSpot": "波之上臨海大橋回望「矗立在懸崖上的朱紅神社」明信片奇蹟視角、神社朱紅廊柱",
        "trendyFood": "紅黑兩色超萌小書包御守打卡、祈求戀愛良緣御守",
        "shoppingNightlife": "懸崖下波之上海灘踏浪、蔚藍大海與神社同框之攝影大景",
        "vibe": "壯麗海崖神社、沖繩最具代表性地標",
        "keyTip": "停留 1 小時充裕拍照與求御守，可步行至若狹海濱大橋拍下懸崖神社全景大作"
      },
      "harmony": {
        "score": 9.7,
        "advice": "長輩由無障礙緩坡至殿前虔誠參拜求御守；年輕人可至海濱大橋抓拍懸崖全景照，時間充裕不趕行程。",
        "splitMeetingPoint": "波上宮本殿前右側御守販售處旁長椅"
      }
    },
    "desc": "在完全無雨且多雲漸晴的週二上午造訪沖繩總鎮守！佇立於珊瑚礁斷崖之上的朱紅本殿搭配波之上海灘蔚藍海岸，拍出最標準的沖繩明信片大景，還能輕鬆走側邊無障礙緩坡參拜與買經典紅黑書包御守。",
    "tips": "從波上宮開往國際通西口停車場（#01 縣民廣場地下或 #06 縣廳前第 1）僅約 6 分鐘車程，非常順路！"
  },
  {
    "id": "d4-4",
    "spotId": "spot-kokusai-dori",
    "image": "images/spots/spot-kokusai-dori.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Kokusai-dori08s3s4440.jpg/960px-Kokusai-dori08s3s4440.jpg",
    "imageCaption": "那霸國際通商店街「奇蹟的一英哩」繁華街景",
    "day": 4,
    "date": "2026/12/15",
    "time": "11:35",
    "name": "那霸國際通商店街",
    "nameZh": "那霸國際通商店街 (週二平日不封街好逛買)",
    "nameJa": "那覇国際通り商店街",
    "duration": "停留 01時15分",
    "durationMinutes": 75,
    "category": "shopping",
    "categoryLabel": "奇蹟一英哩・藥妝土產",
    "icon": "🚶",
    "lat": 26.216,
    "lng": 127.6875,
    "address": "沖縄県那覇市牧志",
    "mapCode": "33 157 382*41",
    "googleQuery": "那覇国際通り商店街 Kokusai Dori",
    "tags": [
      "平日免封街好停",
      "札幌藥妝8VC",
      "塩屋雪鹽",
      "步行直達NAKAMA"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "街道漫步 (1500~2200步，可隨時進店休憩)",
        "walkingScore": "yellow",
        "seatingRest": "週日部分時段設有行人徒步區座椅與活動看台；平和通與市場周邊皆有室內遮雨拱廊與茶座",
        "foodHighlights": "御菓子御殿現烤紅芋塔、老字號純手工柴燒黑糖糕、週日街頭特色小吃攤與清涼酸橘飲",
        "cultureShopping": "琉球傳統漆器、風獅爺手作陶器、三線琴民謠彈唱街頭表演、古法泡盛專賣",
        "keyTip": "週日限定步行者天國讓車輛淨空（一般為12:00-18:00），馬路寬敞平緩好走、街頭藝文表演熱鬧非凡"
      },
      "young": {
        "photoSpot": "國際通週日封街步行者天國大景、街頭Eisa太鼓舞或三線琴演出、Blue Seal 霓虹招牌",
        "trendyFood": "Blue Seal 紅芋海鹽冰淇淋、波上宮/牧志街頭飯糰、週日限定路邊小吃攤、串燒與啤酒",
        "shoppingNightlife": "唐吉訶德驚安殿堂、文青潮牌選物店、Calbee+現炸薯條與屋台村微醺小飲",
        "vibe": "週日限定活力嘉年華、街頭藝人獻藝、奇蹟一英哩全制霸",
        "keyTip": "週日封街時間汽車不得駛入國際通主幹道，建議將車停放在國際通外側（如牧志、壺屋或縣廳前）收費停車場再步行逛街"
      },
      "harmony": {
        "score": 9.4,
        "advice": "剛好遇上 12/13 星期日！長輩欣賞熱鬧的傳統街頭表演與伴手禮試吃，年輕人逛潮店買驚安殿堂，14:30 再一同漫步轉入牧志公設市場。",
        "splitMeetingPoint": "國際通與平和通商店街拱廊交界處"
      }
    },
    "desc": "週二國際通全段不封街、車輛可正常駛入縣廳北口周邊大停車場！推薦停放 **#01 縣民廣場地下駐車場（200 格全室內）** 或 **#06 Apple Park 沖繩縣廳前第 1（82 格）**，步行 1 分鐘即達國際通西口！先逛「札幌藥妝 國際通店」買齊 8VC 維他命 C・小林製藥・津村藥湯・足跟滾珠與塩屋雪鹽，12:50 將戰利品放回車上，步行 1–2 分鐘準時赴 13:00 NAKAMA！",
    "tips": "先逛西口周邊把藥妝伴手禮放回車上再兩手空空吃 13:00 涮涮鍋（平和通與牧志市場留待飯後 14:35 慢慢逛）；如需換尿布或 70°C 熱水調乳，對面 Ryubo 百貨 7F/8F 即是滿分育嬰室！"
  },
  {
    "id": "d4-5",
    "image": "images/spots/spot-shabu-nakama.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8_Naha_%E5%AE%89%E9%87%8C%E5%AE%B6_Asatoya_ShabuShabu_Hotpot_Restaurant_%E5%AE%89%E9%87%8C1%E4%B8%81%E7%9B%AE_3%E2%88%9213_MK_February_2026_N13P_110.jpg/960px-JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8_Naha_%E5%AE%89%E9%87%8C%E5%AE%B6_Asatoya_ShabuShabu_Hotpot_Restaurant_%E5%AE%89%E9%87%8C1%E4%B8%81%E7%9B%AE_3%E2%88%9213_MK_February_2026_N13P_110.jpg",
    "imageCaption": "沖繩那霸極品阿古豬與和牛涮涮鍋（島しゃぶしゃぶ）豐盛上桌實景",
    "name": "Shima Shabu-shabu NAKAMA",
    "nameZh": "島しゃぶしゃぶ NAKAMA 國際通本店（✅已確定預約 13:00 · 8位：大人7/小孩1）",
    "nameJa": "島しゃぶしゃぶ NAKAMA 国際通り店",
    "category": "food",
    "categoryLabel": "沖繩阿古豬涮涮鍋",
    "icon": "🍲",
    "lat": 26.214323,
    "lng": 127.681957,
    "address": "沖縄県那覇市久茂地3-3-1 ニューサンパルコビル B1F",
    "mapCode": "33 157 211*14",
    "googleQuery": "島しゃぶしゃぶ NAKAMA 国際通り",
    "tags": [
      "✅已確定預約 12/15 13:00",
      "8位（大人7·小孩1）",
      "已備註8個月寶寶座敷席",
      "電話 098-917-1529"
    ],
    "desc": "✅ **已確定預約：2026/12/15（週二）13:00 · 共 8 位（大人 7 位、小孩 1 位）**！位於縣廳北口交叉口旁 1 分鐘（ニューサンパルコビル B1F・電話 `098-917-1529` · 官網 shabushabu-nakama.com），已備註 8 個月寶寶同行並優先申請座敷席（畳席）！距離午間 L.O. 14:00 有充裕 60 分鐘從容點餐享用頂級阿古豬與石垣牛涮涮鍋。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩無障 (<250步)",
        "walkingScore": "green",
        "seatingRest": "備有寬敞座敷和室與掘式暖桌半個室、亦有舒適桌席；距 #01 縣民廣場＆#06 縣廳前停車場僅步行 1–3 分鐘",
        "foodHighlights": "嚴選沖繩純血阿古豬薄片清涮、昆布清湯暖胃零油膩、豐富島嶼新鮮時蔬盤，肉質嫩甜好咀嚼",
        "cultureShopping": "國際通核心久茂地位置，午餐吃飽可慢步逛平和通＆第一牧志公設市場",
        "keyTip": "清湯涮煮無燒烤油煙，長輩喝熱湯配軟嫩阿古豬極受歡迎；13:00 離峰時段入座更從容"
      },
      "young": {
        "photoSpot": "整盤排列如花朵般的沖繩阿古豬肉片＋石垣牛雪花、冒煙昆布鍋物特寫與 Orion 生啤酒乾杯",
        "trendyFood": "招牌沖繩縣產阿古豬五花／里肌涮涮鍋、石垣牛涮肉套餐、佐沖繩酸橘醬與雪鹽超銷魂",
        "shoppingNightlife": "樓上即是國際通西口鬧區，吃飽步行可續逛札幌藥妝、塩屋雪鹽與平和通拱廊",
        "vibe": "和風質感鍋物、避開尖峰優雅享用、親子友好",
        "keyTip": "午間最後點餐時間為 14:00（營業至 15:00），13:00 準時入場點完主鍋與加點剛剛好；換尿布與熱水調乳步行 1 分鐘對面即「Ryubo 百貨 7F/8F」"
      },
      "harmony": {
        "score": 9.8,
        "advice": "週二 13:00 錯開午餐尖峰最舒適！有兒童椅與半個室空間，長輩爽喝清甜熱湯吃軟嫩阿古豬，寶寶也可安心入座。",
        "splitMeetingPoint": "ニューサンパルコビル 1F 入口（縣廳北口交叉口旁）"
      }
    },
    "spotId": "spot-shabu-nakama",
    "day": 4,
    "date": "2026/12/15",
    "time": "13:00",
    "duration": "停留 01時30分",
    "durationMinutes": 90,
    "tips": "✅ 預約摘要：12/15(二) 13:00 · 大人7＋小孩1（已註記8個月寶寶盼安排座敷席；店家電話 098-917-1529，午間 L.O. 14:00 / 營業至 15:00）。距 #01 縣民廣場地下＆#06 縣廳前停車場僅 1–3 分鐘步行，換尿布調乳可至對面 Ryubo 百貨 7F/8F。"
  },
  {
    "id": "d4-6",
    "spotId": "spot-makishi-market",
    "image": "images/spots/spot-makishi-market.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Fish_of_Okinawa_sold_in_Makishi_First_Public_Market.JPG/960px-Fish_of_Okinawa_sold_in_Makishi_First_Public_Market.JPG",
    "imageCaption": "那霸市第一牧志公設市場・沖繩當地鮮魚與食材市集實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "14:35",
    "name": "那霸市第一牧志公設市場",
    "nameZh": "那霸市第一牧志公設市場 (沖繩人的廚房)",
    "nameJa": "第一牧志公設市場",
    "duration": "停留 01時30分",
    "durationMinutes": 90,
    "category": "attraction",
    "categoryLabel": "沖繩廚房市場",
    "icon": "🏮",
    "lat": 26.214689,
    "lng": 127.688207,
    "address": "沖縄県那覇市松尾2丁目10-1",
    "mapCode": "33 157 264*54",
    "googleQuery": "第一牧志公設市場",
    "tags": [
      "全新改建空調館",
      "邊銀辣椒油",
      "平和通伴手禮",
      "2F育嬰室"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "室內空調寬敞動線 (<700步，備有電梯與無障礙廁所)",
        "walkingScore": "green",
        "seatingRest": "2023 年全新重建落成！全棟冷氣恆溫、電梯與手扶梯齊全，2F 美食食堂區設有寬敞座椅",
        "foodHighlights": "現煮夜光貝與熱炒海菜、阿古豬肉羹湯、沖繩風花生豆腐、溫熱沙翁甜甜圈（開口笑）",
        "cultureShopping": "近距離認識沖繩特有的彩色鮮魚、阿古豬肉攤、海葡萄與島嶼醃菜文化",
        "keyTip": "改建後地板乾燥明亮、動線寬大且設有電梯，完全擺脫老市場擁擠陰暗感，長輩逛起來舒適新奇"
      },
      "young": {
        "photoSpot": "七彩繽紛的南洋熱帶鮮魚攤、沖繩阿古豬特色招牌、1樓挑魚2樓現炒體驗",
        "trendyFood": "一樓現挑「夜光貝、龍蝦或沖繩魚類」由二樓食堂代客烹調（持上げ系統）、道地豬腳與苦瓜炒豆腐",
        "shoppingNightlife": "市場周邊窄巷藏有多家百年點心與咖啡小店、步出市場即達平和通",
        "vibe": "在地庶民美食博物館、鮮活熱鬧、體驗沖繩食文化核心",
        "keyTip": "就在國際通步行轉入的平和通內，無須重新取車；附近也有高人氣肉蛋飯糰與田舍巷弄美食"
      },
      "harmony": {
        "score": 9.7,
        "advice": "全新落成的牧志公設市場兼具懷舊市集人情味與現代商場無障礙環境！1F 逛攤位看奇魚、2F 吹冷氣坐著吃小點喝茶，老少咸宜。",
        "splitMeetingPoint": "第一牧志公設市場 1F 中央手扶梯入口"
      }
    },
    "desc": "14:30 飽足吃完阿古豬涮涮鍋後，沿著平緩的國際通＆遮頂平和通商店街散步消食約 1 小時 30 分，直抵 2023 年全新落成的第一牧志公設市場（順便於周邊わしたショップ與市場通補齊邊銀食堂石垣島辣椒油與傳統海葡萄點心）。",
    "tips": "市場 2F 設有新落成的授乳室與無障礙尿布台；16:05 結束散步回西口取車，16:15 準時走海空隧道南下瀨長島迎 17:40 日落剛好避開 17:30 下班公車專用道。"
  },
  {
    "id": "d4-7",
    "spotId": "spot-senagajima",
    "image": "images/spots/spot-senagajima.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Ryukyu_Onsen_Senagajima_Hotel_02.JPG/960px-Ryukyu_Onsen_Senagajima_Hotel_02.JPG",
    "imageCaption": "瀨長島琉球溫泉飯店與蔚藍海岸風光實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "16:35",
    "name": "瀨長島",
    "nameZh": "瀨長島 Umikaji Terrace (沖繩小希臘)",
    "nameJa": "瀬長島ウミカジテラス",
    "duration": "停留 01時15分",
    "durationMinutes": 75,
    "category": "attraction",
    "categoryLabel": "浪漫落日",
    "icon": "🌅",
    "lat": 26.176388,
    "lng": 127.640405,
    "address": "沖縄県豊見城市字瀬長174-6",
    "mapCode": "33 002 602*06",
    "googleQuery": "瀨長島 Umikaji Terrace",
    "tags": [
      "0.0mm絕美夕陽",
      "JMA預報18點晴朗",
      "飛機低空掠頂",
      "幸福鬆餅"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "階梯步道有平緩坡道替代 (800~1200步)",
        "walkingScore": "yellow",
        "seatingRest": "地中海純白階梯各層均設有海景露天陽傘座位，底層步道平坦開闊",
        "foodHighlights": "露台餐廳熱花草茶、清涼當地鮮果汁、現烤甜點與舒芙蕾鬆餅",
        "cultureShopping": "景緻遼闊的海濱地帶，夕陽灑落海面並伴隨飛機降落奇景，極致悠閒放鬆",
        "keyTip": "階梯旁設有無障礙坡道可繞行；若長輩不想爬階梯，坐在最下層海景第一排露天座位視野最開闊"
      },
      "young": {
        "photoSpot": "沖繩小希臘純白階梯建築、16:30–17:30 夕陽黃金時刻飛機低空掠頂特寫",
        "trendyFood": "人氣露台名店「幸福鬆餅（幸せのパンケーキ）」、當地水果冰淇淋聖代與精釀飲品",
        "shoppingNightlife": "海濱文創露天小店、當地水果與特色甜點商店、黃昏海景微醺時光",
        "vibe": "小希臘地中海風、浪漫夕陽景觀、航空客機絕景",
        "keyTip": "16:30 抵達剛好銜接 12 月中旬日落黃昏（約 17:35-17:45），天色從蔚藍轉成粉橘金黃最迷人"
      },
      "harmony": {
        "score": 9.8,
        "advice": "趕在夕陽前 16:30 抵達！長輩在露台餐廳坐看海景與飛機起降，年輕人點當地水果甜點與鬆餅拍照，共享暮色絕景。",
        "splitMeetingPoint": "Umikaji Terrace 下層觀海木平台休息椅"
      }
    },
    "desc": "把這趟最需要好天氣的「沖繩小希臘」如願鎖定在乾爽週二傍晚！日本氣象廳 GSM 預報 12/15 18:00 轉為晴朗無雲（0.0mm 零降雨），16:35 抵達正好趕上 17:35–17:45 粉橘海平線夕陽與那霸機場客機降落奇景，邊吹海風邊品嚐幸福鬆餅與鮮果茶！（註：對調空出的熱門文青店「沖繩麵 EIBUN」保留於景點庫，若下午想微調可自由點選加入。）",
    "tips": "12 月中旬海島傍晚日落時海風約 28–30 km/h，請記得幫長輩與寶寶披上昨日在 Workman/自備的防風外套；1F–3F 多目的廁所皆有尿布台。"
  },
  {
    "id": "d4-8",
    "spotId": "spot-maxvalu",
    "image": "images/spots/spot-maxvalu.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8%E5%B8%82_Naha_City_%E6%B2%96%E7%B9%A9_Okinawa_%E6%9D%BE%E5%B1%B1%E9%80%9A_Matsuyama_outdoor_carpark_n_AEON_MaxValu_Store_February_2026_N13P_02.jpg/960px-JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8%E5%B8%82_Naha_City_%E6%B2%96%E7%B9%A9_Okinawa_%E6%9D%BE%E5%B1%B1%E9%80%9A_Matsuyama_outdoor_carpark_n_AEON_MaxValu_Store_February_2026_N13P_02.jpg",
    "imageCaption": "AEON MaxValu 24小時大型超市與平面停車場實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "18:05",
    "name": "美思佰樂 豐見城店",
    "nameZh": "MaxValu 豐見城店 (24小時大型超市)",
    "nameJa": "マックスバリュ 豊見城店",
    "duration": "停留 00時50分",
    "durationMinutes": 50,
    "category": "shopping",
    "categoryLabel": "大型生鮮超市",
    "icon": "🛒",
    "lat": 26.1668,
    "lng": 127.671,
    "address": "沖縄県豊見城市字田頭155-1",
    "mapCode": "33 034 656*33",
    "googleQuery": "MaxValu Tomigusuku 豊見城",
    "tags": [
      "24小時不打烊",
      "6款主婦調味料",
      "抹茶與蘆筍餅",
      "離宿僅10分"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平緩商場超市 (<800步)",
        "walkingScore": "green",
        "seatingRest": "入口與周邊商場設有休息座椅，推車順手平整，附設藥妝與百圓店可同區逛逛",
        "foodHighlights": "新鮮日本產蜜柑、草莓、熱熟食、低糖高鈣鮮乳、無糖綠茶與隔日早餐食材",
        "cultureShopping": "日本在地永旺集團生活超市，價格透明平民化，輕鬆備妥晚餐、隔夜點心與禮盒",
        "keyTip": "時間充裕且順路回民宿！若無另外外食計劃，可直接在此挑選生鮮熟食、壽司便當或周邊餐點帶回 Villa"
      },
      "young": {
        "photoSpot": "晚間熟食折扣專區、琳瑯滿目的沖繩限定泡麵、調味料與零食牆",
        "trendyFood": "熟食炸物、現捏壽司、限定泡盛 Chu-hi 調酒、季節限定日本布丁甜點",
        "shoppingNightlife": "生活雜貨、伴手禮小包零食與飲品一站補齊，性價比極高",
        "vibe": "在地生活超市、傍晚熟食尋寶樂趣",
        "keyTip": "傍晚 18:00 後生鮮熟食櫃常陸續出現優惠貼紙；距離 Ocean Tree 僅約 10 分鐘車程"
      },
      "harmony": {
        "score": 9.6,
        "advice": "距離民宿超近的綜合補給站，大家不慌不忙挑選晚餐熟食、水果與隔日早餐，19:50 從容返宿。",
        "splitMeetingPoint": "超市收銀台旁服務區"
      }
    },
    "desc": "距離瀨長島僅 8 分鐘車程的永旺 24 小時大超市！趁著最後一晚大舉掃貨 6 款日本主婦神級調味料（Daisho、桃屋蒜片、塩部長、KEWPIE 煙燻美乃滋）、AGF 抹茶拿鐵、明治濃抹茶夾心與 Ginbis 雙重巧克力蘆筍餅，並輕鬆採買今晚宵夜與日本草莓！",
    "tips": "備妥瓶裝／醬料緩衝袋方便回民宿直接裝進託運行李箱；19:00 左右出發僅 10 分鐘即回到 Ocean Tree。"
  },
  {
    "id": "d4-9",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 4,
    "date": "2026/12/15",
    "time": "19:10",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (最後夜宿打包)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "hotel",
    "categoryLabel": "旅宿晚安",
    "icon": "🌙",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "打包行李秤重",
      "戰利品核對",
      "最後一晚"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨與黃昏推開窗欣賞海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，進房先泡杯熱茶舒緩搭機疲勞"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "準備稍晚前往好市多採購派對美食與 Orion 生啤酒",
        "shoppingNightlife": "先卸下大件行李與美國村戰利品，輕裝出門大採購最輕鬆",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "確認好門鎖密碼與分房安排後，備妥台灣 Costco 會員卡出發前往南城好市多"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩安靜休整，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "比原行程早 2 小時以上從容返回 Ocean Tree 最後一夜！輕鬆打包這四天累積的伴手禮、藥妝、調味料與衣物，檢查明日 Day 5 拿去機場領取「Day 2 DFS 免稅提貨單」與護照正本。",
    "tips": "液體類（邊銀辣椒油、津村藥湯 650ml、桃屋蒜醬、防曬油、泡盛）務必全部鎖入大行李箱託運，切勿放進手提包過安檢！"
  },
  {
    "id": "d5-1",
    "spotId": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "08:00",
    "name": "Ocean Tree",
    "nameZh": "Ocean Tree (退房手續・告別海之樹)",
    "nameJa": "オーシャンツリー",
    "duration": "停留 02時00分",
    "durationMinutes": 120,
    "category": "hotel",
    "categoryLabel": "退房告別",
    "icon": "🧳",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "googleQuery": "沖縄県糸満市",
    "tags": [
      "2小時打包退房",
      "海景道別",
      "全車上行李"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨推開窗欣賞晨曦海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，早起長輩可在陽台享受海風晨運"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "好市多派對美食開箱、宵夜Orion生啤酒微醺時光",
        "shoppingNightlife": "寬敞客廳適合夜晚開箱戰利品、投影機看電影或分享當日美照",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "衛浴分離設備極佳，多人梳洗化妝不排隊；客廳音響連線撥放海島Chill音樂"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩早睡不被干擾，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    },
    "desc": "最後一天早晨！預留充足的2小時悠閒享受旅宿最後的海景晨光、拍照留念、徹底檢查房間有無遺漏充電線或衣物，辦理Check-out將行李全數上車，開啟最終日採購與美食之旅。",
    "tips": "檢查後車廂空間分配；隨身攜帶日幣零錢與加油收據準備午後還車。"
  },
  {
    "id": "d5-2",
    "spotId": "spot-toyosaki-roadside",
    "image": "images/spots/spot-toyosaki-roadside.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Roadside_station_Toyosaki.JPG/960px-Roadside_station_Toyosaki.JPG",
    "imageCaption": "道之驛豐崎（道の駅豊崎）農特產直賣所與休息站實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "10:08",
    "name": "道之驛 豐崎",
    "nameZh": "道之驛 豐崎 (日本最西端道之驛)",
    "nameJa": "道の駅 豊崎 (菜々色畑)",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "shopping",
    "categoryLabel": "小農伴手禮",
    "icon": "🥭",
    "lat": 26.157484,
    "lng": 127.655523,
    "address": "沖縄県豊見城市字豊崎3-39",
    "mapCode": "232 544 195*55",
    "googleQuery": "道の駅 豊崎 Roadside Station Toyosaki",
    "tags": [
      "日本最西端道の駅",
      "小農生鮮",
      "手作黑糖",
      "地產地消"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平坦單層小市集 (<500步)",
        "walkingScore": "green",
        "seatingRest": "館內附設觀光情報中心，設有冷氣休憩桌椅與茶水設備",
        "foodHighlights": "日本最西端之道之驛！農夫清晨現摘新鮮蔬果、柴燒古法黑糖、沖繩海藻、特產小農調味料",
        "cultureShopping": "長輩最愛的「地產地消」在地小農市集，天然純黑糖與手作果醬送禮自用兩相宜",
        "keyTip": "物美價廉，價格遠比市區免稅店親民，清晨新鮮採摘，長輩在此挑選天然食材格外興奮"
      },
      "young": {
        "photoSpot": "日本最西端「道の駅」紀念立牌合影打卡、在地特色小農包裝商品特寫",
        "trendyFood": "現挖沖繩芒果雪酪冰淇淋、道之驛限定手工黑糖小餅乾",
        "shoppingNightlife": "特色地方文創貼紙、道之驛紀念章收集、手作辣油伴手禮",
        "vibe": "質樸在地小農風、日本最西端紀念打卡點",
        "keyTip": "館內設有觀光導覽中心，可免費蓋上日本最西端道之驛紀念戳章留念"
      },
      "harmony": {
        "score": 9.7,
        "advice": "最後一天返台前採買天然小農特產的私房寶地，長輩挑純手工柴燒黑糖，年輕人蓋紀念章吃冰淇淋，收穫豐富。",
        "splitMeetingPoint": "道之驛「菜々色畑」大門入口木造休息區"
      }
    },
    "desc": "獲認證為日本最西端之道之驛！館內「菜菜色畑」販售沖繩南部農家清晨現採的新鮮蔬果、手工柴燒黑糖、芒果乾、紅芋脆片與特產調味料，是挑選道地小農伴手禮的絕佳私房寶地。",
    "tips": "附設觀光情報中心，可拿取最新沖繩旅遊地圖與機場最新指引資訊。"
  },
  {
    "id": "d5-3",
    "spotId": "spot-aeon-naha",
    "image": "images/spots/spot-aeon-naha.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/%C3%86ON_Naha_shopping_center.JPG/960px-%C3%86ON_Naha_shopping_center.JPG",
    "imageCaption": "AEON 那霸店（小祿站直結）大型百貨商場外觀實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "11:20",
    "name": "永旺 那霸店",
    "nameZh": "永旺 那霸店 (AEON 那霸小祿店)",
    "nameJa": "イオン那覇店 (AEON Naha Store)",
    "duration": "停留 03時00分",
    "durationMinutes": 180,
    "category": "shopping",
    "categoryLabel": "最後採買衝刺",
    "icon": "🛒",
    "lat": 26.1965,
    "lng": 127.6668,
    "address": "沖縄県那覇市金城5丁目10-2 (單軌小祿站直通)",
    "mapCode": "33 095 154*14",
    "googleQuery": "イオン那覇店 AEON Naha",
    "tags": [
      "直通小祿站",
      "專屬免稅櫃台",
      "沖繩伴手禮總匯",
      "大型超市"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "大型綜合商場 (1200~1800步)",
        "walkingScore": "yellow",
        "seatingRest": "各樓層走道設有沙發座椅，全棟無障礙坡道與直通電梯齊全",
        "foodHighlights": "B1F超大型超市生鮮區，當季日本水果、熟食壽司便當、日式綠茶與保健飲品",
        "cultureShopping": "沖繩名產總匯專區：雪鹽金楚糕、辣蝦餅、黑糖塊、泡盛酒一站購齊，附專屬免稅打包服務",
        "keyTip": "直通單軌小祿站，且備有室內大型免費停車場；推車可直接推至後車廂裝箱，免搬重物"
      },
      "young": {
        "photoSpot": "滿坑滿谷的沖繩伴手禮陳列牆、限定日系零食展示",
        "trendyFood": "超市特大草莓盒、日系甜甜圈、特色飲料、生鮮熟食",
        "shoppingNightlife": "免稅藥妝店最後大掃貨、整箱日系泡麵零食帶回台灣、大創百圓店",
        "vibe": "返台前最終伴手禮大衝刺、一站式購足",
        "keyTip": "專屬外國人退稅櫃台辦理速度快，免稅專用透明袋打包整齊，直接裝進行李箱託運"
      },
      "harmony": {
        "score": 9.8,
        "advice": "返台前最後一站採購，室內停車場不怕風吹日曬，長輩與年輕人把所有送親朋好友的伴手禮在此全數搞定！",
        "splitMeetingPoint": "AEON 那霸店 1F 沖繩特產免稅專區服務台"
      }
    },
    "desc": "與單軌小祿站直通的超大型「AEON 永旺 那霸店」！離機場僅約8分鐘車程，擁有專屬免稅櫃台，可一口氣掃購雪鹽餅乾、辣蝦餅、黑糖、泡盛、藥妝與各款限定商品，作返台前最後的大衝刺！",
    "tips": "地下1F設有大型超市與伴手禮專區；館內室內停車場車位充足不怕日曬。"
  },
  {
    "id": "d5-4",
    "spotId": "spot-tondo-ramen",
    "image": "images/spots/spot-tondo-ramen.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E9%82%A3%E9%9C%B8_Naha_%E7%90%89%E7%90%83%E6%96%B0%E9%BA%BA_Ryukyu_Shinmen_%E9%80%9A%E5%A0%82_Tondo_Orokuhonten_January_2025_R12S_01.jpg/960px-JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E9%82%A3%E9%9C%B8_Naha_%E7%90%89%E7%90%83%E6%96%B0%E9%BA%BA_Ryukyu_Shinmen_%E9%80%9A%E5%A0%82_Tondo_Orokuhonten_January_2025_R12S_01.jpg",
    "imageCaption": "琉球新麵 通堂（小祿本店）沖繩傳奇拉麵名店實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "14:23",
    "name": "琉球新麵 通堂 小祿本店",
    "nameZh": "琉球新麵 通堂 小祿本店 (男人麵・女人麵)",
    "nameJa": "琉球新麺 通堂 小禄本店",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "food",
    "categoryLabel": "拉麵傳奇收尾",
    "icon": "🍜",
    "lat": 26.1973,
    "lng": 127.6675,
    "address": "沖縄県那覇市金城5-4-6 (AEON那霸店斜對面)",
    "mapCode": "33 095 245*88",
    "googleQuery": "琉球新麺 通堂 小禄本店",
    "tags": [
      "沖繩第一拉麵",
      "男味濃豚骨",
      "女味清鹽雞湯",
      "無限免費辣豆芽"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平坦極短 (<100步)",
        "walkingScore": "green",
        "seatingRest": "店內日式桌席座位舒適，出餐神速翻桌快，免去漫長等待",
        "foodHighlights": "招牌「女人麵（おんな味）」：採用久米島天然海鹽與老母雞高湯精心熬煮，金黃清澈甘醇完全不油膩，細麵滑順；桌上無限量特製醃漬辣豆芽爽脆開胃",
        "cultureShopping": "沖繩拉麵界始祖名店，體驗日本拉麵的溫暖職人精神",
        "keyTip": "女人麵的鹽味雞湯清雅甘潤，完全打破長輩對日本拉麵太鹹太油的刻板印象，長輩讚不絕口"
      },
      "young": {
        "photoSpot": "通堂經典招牌雙碗對比、投幣式食券機點餐特寫、滿桌無限量享用辣豆芽小菜罐",
        "trendyFood": "招牌「男人麵（おとこ味）」：黑蒜濃郁豚骨高湯香氣爆棚、溏心蛋、炙燒叉燒肉大口過癮",
        "shoppingNightlife": "就在AEON那霸店斜對面，吃飽直接前往機場還車，動線完美順暢",
        "vibe": "傳奇拉麵雙重奏、濃郁與清爽的完美對決",
        "keyTip": "投幣式食券機可點餐加料；桌上的涼拌辣豆芽是全沖繩拉麵界最著名的小菜，免費無限續加"
      },
      "harmony": {
        "score": 9.9,
        "advice": "男女雙麵設計是跨世代拉麵的完美解法！長輩享用清爽女人麵，年輕人大啖濃醇男人麵，為旅途劃下完美句點！",
        "splitMeetingPoint": "通堂拉麵小祿本店門口長凳"
      }
    },
    "desc": "沖繩最具代表性的傳奇拉麵名店！就在AEON那霸店斜對面。招牌「男味」濃郁黑蒜豚骨高湯搭配特選叉燒，「女味」則是以久米島天然海鹽熬煮的清雅金黃雞湯；桌上無限量享用的特製辣豆芽爽脆開胃，為沖繩美食之旅畫下完美句點！",
    "tips": "門口採投幣式食券機點餐；若遇排隊通常翻桌率極快，15-20分鐘即可入座。"
  },
  {
    "id": "d5-5",
    "spotId": "spot-toyota",
    "image": "images/spots/spot-toyota.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg/960px-Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg",
    "imageCaption": "Toyota 租車營業所・沖繩右駕自駕取還車基地實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "15:27",
    "name": "Toyota租車沖繩那霸機場店（還車處）",
    "nameZh": "Toyota租車 那霸機場店 (還車處)",
    "nameJa": "トヨタレンタカー 那覇空港店 (返却)",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "transport",
    "categoryLabel": "還車手續",
    "icon": "⛽",
    "lat": 26.1915,
    "lng": 127.659,
    "address": "沖縄県那覇市赤嶺2丁目13-1",
    "mapCode": "33 064 577*55",
    "googleQuery": "Toyota Rental Car Naha Airport Branch Return",
    "tags": [
      "加滿油歸還",
      "出示加油單據",
      "免費機場接駁車"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "極低 (<200步)",
        "walkingScore": "green",
        "seatingRest": "營業所設有寬敞冷氣候車室與洗手間，沙發充足舒適",
        "foodHighlights": "候車室提供熱茶與常溫水",
        "cultureShopping": "工作人員熱情協助提搬大件行李上專屬接駁巴士，服務體貼溫馨",
        "keyTip": "緊鄰指定ENEOS加油站，加滿油（Regular）後50公尺直接進場，還車驗車5分鐘搞定"
      },
      "young": {
        "photoSpot": "自駕完結儀表板里程數拍照、滿油收據確認、豐田租車站合影",
        "trendyFood": "自駕旅程圓滿完工的輕鬆感",
        "shoppingNightlife": "搭乘免費冷氣接駁巴士直達國際線航廈出發層",
        "vibe": "高效率還車、平安滿載而歸",
        "keyTip": "保留加油發票供查驗；檢查座位前後、副駕手套箱與車門置物槽避免遺留隨身手機充電線"
      },
      "harmony": {
        "score": 9.9,
        "advice": "年輕人處理驗車與油單核對，長輩坐在冷氣候車室稍事休息，隨後一同搭乘接駁車直達航廈門口。",
        "splitMeetingPoint": "豐田租車還車營業所接駁巴士乘車處"
      }
    },
    "desc": "自駕行程順利返抵豐田租車那霸機場店。鄰近加油站依約加滿汽油（出示加油發票或收據供工作人員查驗），檢查車廂座位有無遺落行李，完成驗車後搭乘免費專車接駁至那霸機場國際線航廈。",
    "tips": "店舖旁即有ENEOS加油站，加滿油（油種：レギュラー Regular）並保留完整收據。"
  },
  {
    "id": "d5-6",
    "spotId": "spot-naha-airport",
    "image": "images/spots/spot-naha-airport.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Naha_Airport_Domestic_Passenger_Terminal_Building_20150318-2.JPG/960px-Naha_Airport_Domestic_Passenger_Terminal_Building_20150318-2.JPG",
    "imageCaption": "那霸機場（OKA）航廈外觀與高架車道實景",
    "day": 5,
    "date": "2026/12/16",
    "time": "16:50",
    "name": "那霸機場",
    "nameZh": "那霸機場 國際線航廈 (返程返台)",
    "nameJa": "那覇空港 国際線ターミナル (OKA)",
    "duration": "停留 01時00分",
    "durationMinutes": 60,
    "category": "transport",
    "categoryLabel": "登機返台",
    "icon": "✈️",
    "lat": 26.2065,
    "lng": 127.6465,
    "address": "沖縄県那覇市鏡水150",
    "mapCode": "33 123 279*00",
    "googleQuery": "Naha Airport International Terminal OKA",
    "tags": [
      "國際線託運",
      "DFS免稅提貨",
      "機場最後買伴手禮",
      "旅途平安返台"
    ],
    "generation": {
      "senior": {
        "walkingLoad": "平坦航廈動線 (800~1200步)",
        "walkingScore": "green",
        "seatingRest": "國際線出發大廳與登機候機區設有大量視野極佳的觀景軟椅，無障礙電梯便利",
        "foodHighlights": "機場管制區內茶座、免稅糕點試吃、溫熱熱茶",
        "cultureShopping": "管制區內DFS免稅提貨櫃台「一鍵領取」第3天採購的精品，免隨車搬運；免稅店補買Royce生巧與紅芋塔",
        "keyTip": "動線簡單清晰，各處均有繁體中文標示，長輩推著隨身小行李悠閒登機，平安返台"
      },
      "young": {
        "photoSpot": "候機大廳大片玻璃窗前停機坪客機打卡、登機證與蔚藍跑道合影、滿滿免稅提袋開箱",
        "trendyFood": "自動販賣機最後喝一瓶沖繩香檸氣泡水、Blue Seal最後一支冰淇淋",
        "shoppingNightlife": "免稅店最後衝刺補貨、提領DFS精品戰利品、退稅清點",
        "vibe": "依依不捨的南國蔚藍回憶、滿載而歸的成就感",
        "keyTip": "國際線請於起飛前2至2.5小時抵達；DFS提貨櫃台出示提貨券迅速領貨"
      },
      "harmony": {
        "score": 9.8,
        "advice": "留足2小時從容通關，長輩在登機門前坐著看飛機起降休息，年輕人提領免稅品，全家平平安安快樂返台！",
        "splitMeetingPoint": "那霸機場國際線出發大廳中央服務台"
      }
    },
    "desc": "抵達那霸機場辦理航空公司登機報到與行李託運手續。通關後至DFS免稅提貨櫃台領取第3天採購的免稅商品，候機期間可在機場免稅店補買Royce生巧克力、沖繩紅芋塔，帶著滿滿戰利品與蔚藍回憶登機返台！",
    "tips": "國際線建議於起飛前2小時至2.5小時完成報到；托運行李注意重量限制。"
  }
];

const PACKING_CHECKLIST_DATA = [
  { id: "p1", category: "documents", categoryName: "重要證件與金融", text: "台灣駕照正本 (自駕不可或缺，千萬不可忘記！)", essential: true },
  { id: "p2", category: "documents", categoryName: "重要證件與金融", text: "日文譯本 (監理所申辦有效期限內，非國際駕照！)", essential: true },
  { id: "p3", category: "documents", categoryName: "重要證件與金融", text: "護照 (有效期需6個月以上)", essential: true },
  { id: "p4", category: "documents", categoryName: "重要證件與金融", text: "日本Visit Japan Web入境QR Code截圖備存", essential: true },
  { id: "p5", category: "documents", categoryName: "重要證件與金融", text: "信用卡 (回饋高/免海外手續費卡片至少2張)", essential: true },
  { id: "p6", category: "documents", categoryName: "重要證件與金融", text: "日圓現金 (部分小吃、神社御守與停車場需現金)", essential: true },
  { id: "p7", category: "documents", categoryName: "重要證件與金融", text: "台灣好市多Costco實體會員卡 (第1天採購必備)", essential: true },
  
  { id: "p8", category: "electronics", categoryName: "3C電器與自駕", text: "日本eSIM卡或實體漫遊網卡 (網路通暢最重要)", essential: true },
  { id: "p9", category: "electronics", categoryName: "3C電器與自駕", text: "行動電源 (需隨身攜帶上飛機，禁止托運)", essential: true },
  { id: "p10", category: "electronics", categoryName: "3C電器與自駕", text: "車用手機支架 (自駕導航看Google Maps極度實用)", essential: false },
  { id: "p11", category: "electronics", categoryName: "3C電器與自駕", text: "Type-C / Lightning充電線與車用點菸器轉接頭", essential: false },
  { id: "p12", category: "electronics", categoryName: "3C電器與自駕", text: "便攜式行李電子秤 (最後兩天血拼秤重必備)", essential: false },

  { id: "p13", category: "clothing", categoryName: "衣物穿搭", text: "防風連帽薄外套 (12月沖繩海風強勁、早晚偏涼)", essential: true },
  { id: "p14", category: "clothing", categoryName: "衣物穿搭", text: "洋蔥式好穿脫長袖/短袖上衣、舒適長褲", essential: true },
  { id: "p15", category: "clothing", categoryName: "衣物穿搭", text: "好走運動布鞋 (PARCO CITY逛5小時與市場走路必備)", essential: true },
  { id: "p16", category: "clothing", categoryName: "衣物穿搭", text: "抗UV太陽眼鏡 (白天海島駕車與陽光海景必備)", essential: false },

  { id: "p17", category: "convenience", categoryName: "便利好物與生活", text: "折疊大容量購物袋/行李軟袋 (好市多與商場戰利品)", essential: true },
  { id: "p18", category: "convenience", categoryName: "便利好物與生活", text: "隨身純水濕紙巾 (海鮮魚市場與路邊小吃必備)", essential: false },
  { id: "p19", category: "convenience", categoryName: "便利好物與生活", text: "個人常備藥品 (胃腸藥、止痛藥、暈車藥、OK繃)", essential: false },
  { id: "p20", category: "convenience", categoryName: "便利好物與生活", text: "晴雨兩用摺疊傘 (應對偶發海島陣雨)", essential: false }
];

const TRAVEL_TIPS = {
  "weather": {
    "tempRange": "16°C ~ 22°C",
    "season": "初冬海島乾爽涼爽氣候",
    "clothing": "早晚海風大，白天天氣晴朗舒適。推薦「洋蔥式穿法」：短袖或薄長袖內搭，外加一件輕便防風外套，兼顧室內商場暖氣與海邊海風。",
    "highlights": [
      "12月是沖繩乾季，降雨天數遠少於夏季颱風季，是自駕旅遊的好時節。",
      "海風吹拂時體感溫度會稍低3-4度，尤其在美國村海濱、波上宮海崖及瀨長島務必穿防風外套。",
      "冬季海水偏涼不建議下水游泳，但沙灘漫步與看飛機視野極佳。"
    ]
  },
  "driving": {
    "side": "日本左側通行 (右駕)",
    "essentials": "台灣旅客需同時備齊「台灣有效駕照正本」與「日文譯本正本」（監理所申辦，非國際駕照！）。",
    "rules": [
      {
        "title": "轉彎口訣",
        "desc": "牢記「左小轉、右大轉」；右轉時必須在路口中心等候，禮讓對向直行車輛全部通過後方能轉彎。"
      },
      {
        "title": "方向燈與雨刷",
        "desc": "日系車方向燈撥桿在右手邊，雨刷在左手邊。初期容易誤刷雨刷，放慢動作即可。"
      },
      {
        "title": "行人絕對優先",
        "desc": "無號誌或綠燈路口，若有行人踏上斑馬線，必須完全靜止停下等待行人通過。"
      },
      {
        "title": "導航 MapCode",
        "desc": "本網站每站皆已標記專屬 MapCode，上車輸入車機即可精準導航，亦可搭配 Google Maps。"
      },
      {
        "title": "還車滿油規定",
        "desc": "最後一天還車前，必須在營業所附近指定加油站加滿油（滿タン，Regular汽油），保留發票核對。"
      }
    ]
  },
  "foodBucketList": [
    {
      "name": "島しゃぶしゃぶ NAKAMA 阿古豬涮涮鍋",
      "desc": "已確定預約 12/15(二) 13:00（8位：大人7/小孩1・已備註寶寶座敷席）！沖繩純血阿古豬與石垣牛清涮",
      "icon": "🍲"
    },
    {
      "name": "現剖生魚片與焗烤龍蝦",
      "desc": "Day 4 糸滿魚市場晴天海味早餐！300–500円爽吃甜蝦、海膽與現開大生蠔",
      "icon": "🍣"
    },
    {
      "name": "敘敘苑海景午間燒肉",
      "desc": "Day 3 PARCO CITY 3F 落地窗賞西海岸海景，頂級牛舌與和牛五花（記得改期 12/14）",
      "icon": "🥩"
    },
    {
      "name": "奶油香煎時令鮮魚",
      "desc": "Day 2 糸滿漁民食堂（避開週二公休）鐵板奶油蒜香煎魚，外皮酥脆魚肉鮮嫩",
      "icon": "🐟"
    },
    {
      "name": "沖繩阿古豬炸豬排雙吃",
      "desc": "Day 2 かつ乃屋（Main Place）與 Day 3 豚かつ小やじ（牧志）低溫粉嫩阿古豬",
      "icon": "🍱"
    },
    {
      "name": "琉球新麵 通堂",
      "desc": "Day 5 小祿本店男味黑蒜豚骨與女味天然鹽味雞湯，滿桌免費辣豆芽",
      "icon": "🍜"
    },
    {
      "name": "南城好市多限定熟食",
      "desc": "Day 1 沖繩首店限定風味美式熱狗披薩與牛肉捲派對補給",
      "icon": "🍕"
    },
    {
      "name": "沖繩麵 EIBUN（自由替換選單）",
      "desc": "壺屋文青排隊名店，已保留於景點庫可隨時加入 Day 3 晚餐或 Day 4 彈性替換",
      "icon": "🥢"
    }
  ]
};


// ============================================================================
// SPOTS CATALOG (Comprehensive Unique Spots for Itinerary Planning)
// ============================================================================
const SPOTS_CATALOG = [
  {
    "id": "spot-toyota",
    "image": "images/spots/spot-toyota.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg/960px-Toyota_Rent-A-Lease_center_in_Kyoto%2C_Japan_%282019%29_-_260.jpg",
    "imageCaption": "Toyota 租車營業所・沖繩右駕自駕取還車基地實景",
    "name": "Toyota Rental Car Naha Airport Branch",
    "nameZh": "Toyota租車 沖繩那霸機場店",
    "nameJa": "トヨタレンタカー 那覇空港店",
    "category": "transport",
    "categoryLabel": "自駕租還",
    "icon": "🚗",
    "lat": 26.1915,
    "lng": 127.659,
    "address": "沖縄県那覇市赤嶺2丁目13-1",
    "mapCode": "33 064 577*55",
    "defaultDurationMinutes": 60,
    "tags": [
      "機場接駁",
      "右駕取車",
      "保險加保"
    ],
    "desc": "那霸機場專屬免費接駁巴士直達，辦理右駕交車手續與導航確認。",
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆極低 (<500步)",
        "walkingScore": "green",
        "seatingRest": "營業所設有寬敞冷氣候車沙發與茶水機，無需站立等候",
        "foodHighlights": "備有常溫及冰熱飲水機、周邊有便利商店可買熱茶",
        "cultureShopping": "提供中文版日本交通規則手冊與右駕注意事項，資訊安心透明",
        "keyTip": "搭乘免費專屬低底盤接駁車從航廈直達，後車廂寬大免手提大行李，長輩在沙發休息由年輕人辦理交車手續"
      },
      "young": {
        "photoSpot": "嶄新豐田休旅/油電車交車出發合影，記錄沖繩自駕啟程",
        "trendyFood": "車載手機連線即時導航，準備前往第一站美食",
        "shoppingNightlife": "免去排隊等待，快速電子化驗車與加購安心全險(NOC)",
        "vibe": "高科技、高效率、現代化自駕探索起點",
        "keyTip": "確認車載藍牙連線成功、連接CarPlay/Android Auto，出發前設定首站MapCode"
      },
      "harmony": {
        "score": 9.8,
        "advice": "年輕人負責櫃台簽約與車況錄影檢查；長輩在候車室安坐歇息喝茶，省去排隊勞頓。",
        "splitMeetingPoint": "那霸機場營業所一樓冷氣大廳沙發區"
      }
    }
  },
  {
    "id": "spot-san-a-shiozaki",
    "image": "images/spots/spot-san-a-shiozaki.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/SAN-A_GINOWAN_CONVENTION_CITY.jpg/960px-SAN-A_GINOWAN_CONVENTION_CITY.jpg",
    "imageCaption": "沖繩在地大型連鎖購物中心 SAN-A 商場外觀實景",
    "name": "San-A Shiozaki City",
    "nameZh": "SAN-A 潮崎購物城 (San-A Shiozaki)",
    "nameJa": "サンエー しおざきシティ",
    "category": "shopping",
    "categoryLabel": "量販補給",
    "icon": "🛒",
    "lat": 26.1305,
    "lng": 127.671,
    "address": "沖縄県糸満市潮崎町2丁目2",
    "mapCode": "232 425 447*88",
    "defaultDurationMinutes": 60,
    "tags": [
      "南部超大型超市",
      "隨車補給",
      "日本水果"
    ],
    "desc": "南部在地人最信賴的連鎖大型綜合商場，採購當季水果、茶飲、零食與日常物資。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩輕鬆 (<1000步)",
        "walkingScore": "green",
        "seatingRest": "全平面單層動線無樓梯門檻，附設休息座椅與乾淨洗手間",
        "foodHighlights": "日本產地直送草莓、青森蜜柑、無糖Sanpin茶、現烤日式米餅",
        "cultureShopping": "在地沖繩長壽食材、天然海鹽、隨身常備喉糖與健康飲品",
        "keyTip": "平面超大型免費停車場，下車直接推推車進入，長輩挑選當季水果極為開心"
      },
      "young": {
        "photoSpot": "各色日本零食飲料陳列牆、沖繩限定風味餅乾",
        "trendyFood": "沖繩限定Orion風味微醺沙瓦、限定黑糖洋芋片、冰滴咖啡",
        "shoppingNightlife": "藥妝採購、隨身防曬噴霧、護唇膏、車用充電小物",
        "vibe": "道地日本生活感量販、隨車零食採購站",
        "keyTip": "採買隨車礦泉水、大包裝零食與宵夜飲料，價格比超商便宜30%"
      },
      "harmony": {
        "score": 9.6,
        "advice": "自駕首日補給站，長輩挑健康水果與熱茶，年輕人挑潮流零食，30-45分鐘迅速完成全車補給。",
        "splitMeetingPoint": "商場入口生鮮超市烘焙坊休息區"
      }
    }
  },
  {
    "id": "spot-ocean-tree",
    "image": "images/spots/spot-ocean-tree.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg",
    "imageCaption": "沖繩南部糸滿海岸線與海濱渡假區蔚藍海景實景",
    "name": "Ocean Tree Okinawa",
    "nameZh": "Ocean Tree (海之樹 旅宿基地)",
    "nameJa": "オーシャンツリー",
    "category": "hotel",
    "categoryLabel": "海景旅宿",
    "icon": "🏡",
    "lat": 26.136,
    "lng": 127.678,
    "address": "沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）",
    "mapCode": "🔒 密碼保護",
    "defaultDurationMinutes": 60,
    "tags": [
      "核心基地",
      "面海別墅",
      "舒適客廳",
      "放鬆身心"
    ],
    "desc": "旅程核心下榻別墅，位於沖繩南部臨海優美環境，早晚享受溫柔南國海風。",
    "generation": {
      "senior": {
        "walkingLoad": "輕鬆無負擔",
        "walkingScore": "green",
        "seatingRest": "海景客廳軟墊沙發、戶外觀海休閒椅、獨立安靜長輩主臥",
        "foodHighlights": "具備完整廚房設備，可燒煮熱水、沖泡日式煎茶或清淡熱湯",
        "cultureShopping": "清晨推開窗欣賞晨曦海景、遠離都市喧囂，身心完全放鬆",
        "keyTip": "門口專屬停車位直通玄關免搬運行李爬坡，早起長輩可在陽台享受海風晨運"
      },
      "young": {
        "photoSpot": "南國蔚藍海景落地窗大片陽光美照、溫馨客廳自拍、陽台黃昏打卡",
        "trendyFood": "好市多派對美食開箱、宵夜Orion生啤酒微醺時光",
        "shoppingNightlife": "寬敞客廳適合夜晚開箱戰利品、投影機看電影或分享當日美照",
        "vibe": "渡假Villa風、私密自在、極致放鬆",
        "keyTip": "衛浴分離設備極佳，多人梳洗化妝不排隊；客廳音響連線撥放海島Chill音樂"
      },
      "harmony": {
        "score": 9.9,
        "advice": "作為每日出發歸營基地，獨立臥室讓長輩早睡不被干擾，客廳空間讓年輕人自在暢聊，世代共融滿分！",
        "splitMeetingPoint": "Ocean Tree 海景大客廳"
      }
    }
  },
  {
    "id": "spot-costco-nanjo",
    "image": "images/spots/spot-costco-nanjo.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Costco_Kadoma.jpg/960px-Costco_Kadoma.jpg",
    "imageCaption": "Costco 好市多沖繩南城倉庫店（附設加油站）實景",
    "name": "Costco Wholesale Okinawa Nanjo",
    "nameZh": "COSTCO 好市多 沖繩南城倉庫店",
    "nameJa": "コストコホールセール 沖縄南城倉庫店",
    "category": "shopping",
    "categoryLabel": "巨型美式量販",
    "icon": "🛍️",
    "lat": 26.155482,
    "lng": 127.786975,
    "address": "沖縄県南城市つきしろ1071-1",
    "mapCode": "232 509 780*14",
    "defaultDurationMinutes": 120,
    "tags": [
      "沖繩首店",
      "熟食熱濃湯",
      "石垣牛烤肉",
      "限定特產"
    ],
    "desc": "2024全新開幕沖繩首間好市多！採買派對美食、沖繩黑糖點心、石垣牛肉排與限定商品。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩大空間 (1500~2000步)",
        "walkingScore": "yellow",
        "seatingRest": "熟食用餐區設有大量桌椅；全館無任何階梯門檻，推車好推",
        "foodHighlights": "熟食區招牌熱蛤蜊濃湯（濃郁暖胃）、石垣牛燒肉片、整盒當季日本草莓",
        "cultureShopping": "沖繩產黑糖特產大包裝、日本產健康養生堅果、深海魚油保健食品",
        "keyTip": "2024全新南城倉庫店，走道極寬不擁擠；建議長輩先至熟食區喝熱湯休息，避免逛太久"
      },
      "young": {
        "photoSpot": "沖繩首間好市多美式巨型貨架背景、巨型泰迪熊、大披薩打卡照",
        "trendyFood": "沖繩限定口味熟食披薩、特大牛肉捲、吉拿棒、派對特大壽司拼盤",
        "shoppingNightlife": "超值進口零食、整箱Orion啤酒、露營戶外用品超划算",
        "vibe": "美式大採購狂歡、社群開箱好物爆棚",
        "keyTip": "台灣Costco實體會員卡全球通用；熟食區免會員卡亦可由外側自助點餐機購買"
      },
      "harmony": {
        "score": 9.4,
        "advice": "年輕人負責推車穿梭快速選購派對食材，長輩在熟食區享用熱騰騰蛤蜊濃湯小憩，互不拖累。",
        "splitMeetingPoint": "好市多熟食餐飲用餐區（近收銀台處）"
      }
    }
  },
  {
    "id": "spot-american-village",
    "image": "images/spots/spot-american-village.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Mihama_Town_Resort_American_Village_20160720.jpg/960px-Mihama_Town_Resort_American_Village_20160720.jpg",
    "imageCaption": "北谷美濱美國村（Mihama American Village）繽紛海濱街景",
    "name": "Mihama American Village",
    "nameZh": "北谷美濱 美國村 (Mihama American Village)",
    "nameJa": "美浜アメリカンビレッジ",
    "category": "attraction",
    "categoryLabel": "美式海濱商城",
    "icon": "🇺🇸",
    "lat": 26.317376,
    "lng": 127.756969,
    "address": "沖縄県中頭郡北谷町美浜",
    "mapCode": "33 526 452*52",
    "defaultDurationMinutes": 120,
    "tags": [
      "美式露天商場",
      "海濱步道與咖啡廳",
      "Depot Island街區",
      "西海岸風景"
    ],
    "desc": "美式風格的大型露天商場，有許多商店和餐廳進駐，並設有海濱步道與咖啡廳，白天好逛夜拍亦美。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩街道與海邊步道 (1200~1800步)",
        "walkingScore": "yellow",
        "seatingRest": "海濱木棧道與露天中庭設有大量陽傘桌椅，咖啡廳隨時可入座避風吹海風",
        "foodHighlights": "沖繩豬肉蛋飯糰（PoTama 北谷店）、海景露台手沖咖啡與多國風格輕食午餐",
        "cultureShopping": "欣賞昔日美軍基地轉型而成的跨文化海濱商業區，感受陽光、棕櫚樹與南國海風",
        "keyTip": "建議挑一間海景第一排咖啡廳歇腳看海，年輕人則在周邊逛街拍照，節奏自在"
      },
      "young": {
        "photoSpot": "Depot Island 彩色塗鴉牆、復古美式街牌、Boardwalk 無敵海景木棧道大片",
        "trendyFood": "PoTama 現做沖繩飯糰、海景早午餐舒芙蕾、Blue Seal 冰淇淋、美式和牛漢堡",
        "shoppingNightlife": "美式古著服飾、沖繩限定文創潮T、雜貨選物店與海濱咖啡廳探店",
        "vibe": "加州陽光美式街區、繽紛度假氛圍、攝影拍不停",
        "keyTip": "可順路停放 Depo Island 免費停車場，先吃飯補充體力再沿著海濱步道拍遍彩色建築"
      },
      "harmony": {
        "score": 9.6,
        "advice": "色彩鮮豔好拍又好逛！長輩在海景咖啡廳吹海風品茶休憩，年輕人穿梭美式街區採購美食拍照。",
        "splitMeetingPoint": "Depot Island 海濱木棧道中央鐘樓廣場"
      }
    }
  },
  {
    "id": "spot-itoman-fish",
    "image": "images/spots/spot-itoman-fish.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Roadside-Station_Itoman.jpg/960px-Roadside-Station_Itoman.jpg",
    "imageCaption": "糸滿漁業協同組合 お魚センター 海鮮市場實景",
    "name": "Itoman Fish Market",
    "nameZh": "糸滿魚市場 (道之驛糸滿魚市中心)",
    "nameJa": "糸満漁業協同組合 お魚センター",
    "category": "food",
    "categoryLabel": "產地現剖海鮮",
    "icon": "🍣",
    "lat": 26.138137,
    "lng": 127.661397,
    "address": "沖縄県糸満市西崎町4丁目19",
    "mapCode": "232 484 136*85",
    "defaultDurationMinutes": 90,
    "tags": [
      "現剖生魚片",
      "清甜魚湯",
      "焗烤海膽龍蝦",
      "大生蠔"
    ],
    "desc": "南部海鮮朝聖地！厚切生魚片、特大生蠔、海膽杯與現烤龍蝦，產地直送銅板價！",
    "generation": {
      "senior": {
        "walkingLoad": "平坦短距離 (<600步)",
        "walkingScore": "green",
        "seatingRest": "戶外遮陽用餐區設有百餘個長桌木椅，洗手台與衛生設施近在咫尺",
        "foodHighlights": "產地直送厚切生魚片、清甜魚骨味噌熱湯（300円超暖胃）、現蒸甜蝦、熟食海鮮煎餅",
        "cultureShopping": "沖繩南部漁港道地風情、隔壁農產物產館可買當季小農蔬果",
        "keyTip": "全室內單層魚市平整防滑，生魚片每盒僅300-500円，鮮度無敵且高蛋白少油膩，長輩早餐第一名"
      },
      "young": {
        "photoSpot": "滿滿海膽杯、焗烤龍蝦斷面秀、特大海生蠔鮮嫩特寫、海鮮珠寶盒合影",
        "trendyFood": "超浮誇整隻焗烤明太子海膽龍蝦、大生蠔佐檸檬、海膽鮭魚卵雙拼杯",
        "shoppingNightlife": "痛風餐拍照發限動吸睛度破表、現點現剖極致性價比",
        "vibe": "熱鬧喧騰、極致鮮美、在地老饕市集",
        "keyTip": "建議自備純水濕紙巾；各攤位可使用現金與多數電子支付，各挑一盒拼成豪華海鮮大餐"
      },
      "harmony": {
        "score": 9.9,
        "advice": "戶外座位充足，長輩先入座等候；年輕人穿梭各攤位挑選焗烤龍蝦與生魚片，全家同桌享用豐盛海味早餐！",
        "splitMeetingPoint": "魚市場大門口正對面遮陽木桌用餐區"
      }
    }
  },
  {
    "id": "spot-iias-toyosaki",
    "image": "images/spots/spot-iias-toyosaki.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Iias_Okinawa_Toyosaki_202006.jpg/960px-Iias_Okinawa_Toyosaki_202006.jpg",
    "imageCaption": "iias 沖繩豐崎海濱大型購物中心外觀實景",
    "name": "iias Okinawa Toyosaki",
    "nameZh": "iias 沖繩豐崎 (大型海濱休閒商城)",
    "nameJa": "イーアス沖縄豊崎",
    "category": "shopping",
    "categoryLabel": "海濱巨型商城",
    "icon": "🏬",
    "lat": 26.157467,
    "lng": 127.650595,
    "address": "沖縄県豊見城市字豊崎3-35",
    "mapCode": "232 543 400*25",
    "defaultDurationMinutes": 150,
    "tags": [
      "Uniqlo大型店",
      "Loft生活雜貨",
      "2F海景露台",
      "免稅合併"
    ],
    "desc": "沖繩南部最新型海濱購物中心！集結時尚服飾、Loft雜貨、KOJIMA電器與海景沙發露台。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩商場 (<1500步，可隨時休息)",
        "walkingScore": "green",
        "seatingRest": "全棟無障礙、電梯多且寬敞，2F海景露台設有超舒適真皮軟沙發",
        "foodHighlights": "美食街有多家和風定食、烏龍麵熱湯、綠茶甜品、清淡日式便當",
        "cultureShopping": "Uniqlo/GU超大平價門市買防風機能衣、大國藥妝買長輩痠痛貼布與保健品",
        "keyTip": "2020年全新落成，空調舒適不悶熱，長輩在海景沙發看海喝咖啡，完全不累"
      },
      "young": {
        "photoSpot": "頂樓恐龍戶外主題海景園區、海景星巴克露天座位、透明無邊際打卡感",
        "trendyFood": "Eggs 'n Things夏威夷大鬆餅、日式排隊甜點、特色手搖飲",
        "shoppingNightlife": "Loft文具雜貨、KOJIMA Bic Camera免稅電器、日系流行服裝專櫃",
        "vibe": "現代時尚海濱巨城、血拼休閒一把抓",
        "keyTip": "館內各免稅專櫃可合併退稅，服務中心專人辦理；逛街與水族館一站雙享"
      },
      "harmony": {
        "score": 9.7,
        "advice": "約定於2F海景沙發露台為集合點，長輩看海休憩品茗，年輕人盡情血拼，90分鐘後會合，各得其所。",
        "splitMeetingPoint": "iias 2F 面海觀景露台（星巴克旁）"
      }
    }
  },
  {
    "id": "spot-dmm-aquarium",
    "image": "images/spots/spot-dmm-aquarium.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/DMM_Kariyushi_Aquarium_202006.jpg/960px-DMM_Kariyushi_Aquarium_202006.jpg",
    "imageCaption": "DMM Kariyushi 水族館（iias 沖繩豐崎館外實景）",
    "name": "DMM Kariyushi Aquarium",
    "nameZh": "DMM Kariyushi水族館 (光影沉浸水族)",
    "nameJa": "DMMかりゆし水族館",
    "category": "attraction",
    "categoryLabel": "沉浸科技水族",
    "icon": "🐠",
    "lat": 26.156325,
    "lng": 127.650706,
    "address": "沖縄県豊見城市字豊崎3-35 (iias內2F)",
    "mapCode": "232 543 400*25",
    "defaultDurationMinutes": 45,
    "tags": [
      "數位光影",
      "透明玻璃步道",
      "近距離企鵝",
      "全室內平緩"
    ],
    "desc": "尖端光影科技與海洋生態結合，腳踏懸空透明玻璃俯視熱帶魚群，水母圓柱光影療癒。",
    "generation": {
      "senior": {
        "walkingLoad": "全室內平緩 (<800步)",
        "walkingScore": "green",
        "seatingRest": "水母光影展區與大型水槽前設有多處觀景座椅，可坐著靜心觀賞",
        "foodHighlights": "館內附設海島咖啡吧，提供熱花茶與清爽香檸氣泡水",
        "cultureShopping": "沉浸式琉球海洋生態，近距離觀察溫馴的熱帶魚與企鵝，節奏安詳療癒",
        "keyTip": "展館精緻緊湊（全程約30-45分鐘），全館無上下階梯（皆有無障礙坡道/電梯），長輩走起來零負擔"
      },
      "young": {
        "photoSpot": "腳下透明強化玻璃水槽懸空步道（俯視鯊魚魟魚）、夢幻變色水母柱、光影雨林",
        "trendyFood": "水族館限定海洋藍冰淇淋、企鵝造型點心",
        "shoppingNightlife": "觸摸池近距離摸海星海參、樹獺與大嘴鳥近距拍攝、數位互動APP集章",
        "vibe": "光影科技美學、新世代沉浸藝術、IG美拍神館",
        "keyTip": "腳下玻璃步道需脫鞋入內，手機拍照開啟超廣角俯拍，視覺張力極具未來感"
      },
      "harmony": {
        "score": 9.8,
        "advice": "場館小巧精美、動線流暢，長輩不會體力透支，年輕人拍出科技感美照，是跨世代滿意度最高景點之一！",
        "splitMeetingPoint": "水族館出口紀念品旗艦店前休息區"
      }
    }
  },
  {
    "id": "spot-chura-sun-beach",
    "image": "images/spots/spot-chura-sun-beach.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Toyosaki_Chura-Sun_Beach_and_Toyosaki_Seaside_Park.JPG/960px-Toyosaki_Chura-Sun_Beach_and_Toyosaki_Seaside_Park.JPG",
    "imageCaption": "豐崎美麗SUN海灘（Chura Sun Beach）潔白沙灘與碧海",
    "name": "Toyosaki Seaside Park Chura-SUN Beach",
    "nameZh": "豐崎海濱公園 美麗SUN海灘",
    "nameJa": "豊崎美らSUNビーチ",
    "category": "attraction",
    "categoryLabel": "白沙觀機海灘",
    "icon": "🏖️",
    "lat": 26.155855,
    "lng": 127.650777,
    "address": "沖縄県豊見城市字豊崎5-1",
    "mapCode": "232 542 328*33",
    "defaultDurationMinutes": 45,
    "tags": [
      "700米白沙",
      "看客機起降",
      "遮陽涼亭",
      "防風慢步"
    ],
    "desc": "南部最寬廣人工白沙灘，漫步平坦步道，近距離仰望那霸機場客機劃過海空的震撼景象。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦防滑海濱步道 (<800步)",
        "walkingScore": "green",
        "seatingRest": "沿岸設有多座遮陽涼亭與木製長椅，坐在亭下遠眺碧海藍天非常愜意",
        "foodHighlights": "自備保溫瓶熱茶，漫步海邊深呼吸南國清新海風",
        "cultureShopping": "沖繩南部最大型整建海濱公園，視野極其寬廣，心情豁然開朗",
        "keyTip": "就在iias商場正前方，車輛可停商場或公園；初冬海風略強，提醒長輩披上防風薄外套"
      },
      "young": {
        "photoSpot": "700米純白細沙灘漫步背影、那霸機場降落客機低空掠過海天的大景攝影",
        "trendyFood": "海灘咖啡小吧、香檸果汁、夕陽剪影特寫",
        "shoppingNightlife": "寬闊海景無遮蔽，落日時分粉紫金黃晚霞色彩變幻極美",
        "vibe": "放鬆純白沙灘、航空迷與攝影迷天堂",
        "keyTip": "客機每隔5-10分鐘就有一架掠過頭頂降落，手機連拍即可捕捉飛機與海灘同框神作"
      },
      "harmony": {
        "score": 9.6,
        "advice": "行程時間約30-40分鐘，涼亭下長輩吹風看海聊天，年輕人沙灘走走拍飛機起降，悠閒自在。",
        "splitMeetingPoint": "美麗SUN海灘中央管理棟前觀景涼亭"
      }
    }
  },
  {
    "id": "spot-itoman-gyomin",
    "image": "images/spots/spot-itoman-gyomin.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Fried_Gurukun_at_Yumenoya.jpg/960px-Fried_Gurukun_at_Yumenoya.jpg",
    "imageCaption": "沖繩南部經典酥炸雙帶烏尾鮗（グルクン唐揚げ）海鮮料理",
    "name": "Itoman Gyomin Shokudo",
    "nameZh": "糸滿漁民食堂 (神級奶油香煎鮮魚)",
    "nameJa": "糸満漁民食堂",
    "category": "food",
    "categoryLabel": "石灰岩排隊名店",
    "icon": "🐟",
    "lat": 26.1472,
    "lng": 127.6656,
    "address": "沖縄県糸満市西崎町4丁目22-7",
    "mapCode": "232 484 797*30",
    "defaultDurationMinutes": 75,
    "tags": [
      "奶油香煎魚",
      "琉球石灰岩建築",
      "鮮魚定食",
      "熱魚湯"
    ],
    "desc": "在地老饕首選！招牌鐵板滋滋作響的時令奶油香煎鮮魚，外皮酥脆肉質細嫩，附鮮甜魚湯。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦極短 (<200步)",
        "walkingScore": "green",
        "seatingRest": "室內日式榻榻米與木質桌椅，環境典雅安靜，排煙除味佳",
        "foodHighlights": "招牌時令鮮魚定食：肉質細嫩清甜、附濃郁鮮魚味噌湯與3道開胃小菜，營養少油",
        "cultureShopping": "琉球石灰岩傳統工藝堆砌外觀，極具文化底蘊與建築美感",
        "keyTip": "鮮魚刺少肉嫩，極為適合長輩牙口；蒜香或海苔奶油可依長輩喜好選擇清淡海苔風味"
      },
      "young": {
        "photoSpot": "鐵板端上桌時滋滋作響的熱氣升騰、金黃酥脆鮮魚外皮、石灰岩建築網美打卡",
        "trendyFood": "神級鐵板奶油香煎魚（魚のバター焼き），外皮酥脆香濃、魚肉多汁爆漿，排隊名店",
        "shoppingNightlife": "品嚐沖繩在地小農調味料、泡盛調味魚湯、社群狂讚朝聖店",
        "vibe": "排隊神級美食、職人手作溫暖氛圍",
        "keyTip": "晚間經常大排長龍，建議17:00前抵達或由年輕人先下車登記候位，長輩在車內等候叫號"
      },
      "harmony": {
        "score": 9.7,
        "advice": "熱騰騰現煎鮮魚定食老少咸宜，長輩吃得健康溫暖，年輕人嚐到極品奶油香氣，排隊登記分工更貼心。",
        "splitMeetingPoint": "糸滿漁民食堂候位門廳"
      }
    }
  },
  {
    "id": "spot-gokoku-shrine",
    "image": "images/spots/spot-gokoku-shrine.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Okinawaken_Gokoku_Shrine_haiden.jpg/960px-Okinawaken_Gokoku_Shrine_haiden.jpg",
    "imageCaption": "奧武山公園・沖繩縣護國神社本殿與開闊參道實景",
    "name": "Okinawa Gokoku Shrine",
    "nameZh": "沖繩縣護國神社",
    "nameJa": "沖縄県護国神社",
    "category": "attraction",
    "categoryLabel": "神社林蔭祈願",
    "icon": "⛩️",
    "lat": 26.203263,
    "lng": 127.675996,
    "address": "沖縄県那覇市奥武山町44",
    "mapCode": "33 126 127*41",
    "defaultDurationMinutes": 40,
    "tags": [
      "奧武山公園",
      "巨大紅色鳥居",
      "闔家平安御守",
      "平緩清幽"
    ],
    "desc": "坐落奧武山綠意林蔭間，巨大朱紅鳥居與開闊平緩參道，晨間清幽祈福求平安。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩林蔭參道 (<800步)",
        "walkingScore": "green",
        "seatingRest": "參道兩旁古木參天，林蔭遮陽，境內設有石椅可歇腳",
        "foodHighlights": "自備熱茶，在清新綠意森林芬多精中晨行",
        "cultureShopping": "祈求闔家平安、健康長壽、子孫行車平安御守，莊嚴清幽",
        "keyTip": "坐落奧武山公園內，參道平坦無陡峭階梯，附設免費平面停車場，下車直通神社"
      },
      "young": {
        "photoSpot": "巨大朱紅鳥居仰角構圖、日系傳統洗手舍（手水舍）淨手特寫、綠蔭石燈籠街道",
        "trendyFood": "抽特色神籤（御神籤）、收藏精美刺繡御守",
        "shoppingNightlife": "沉靜日系底片風格街拍，洗滌都市喧囂的心靈角落",
        "vibe": "莊嚴祥和、日系傳統美學、晨間心靈沉澱",
        "keyTip": "參拜禮儀為「二禮、二拍手、一禮」；紅色大鳥居前拍攝全家合照視野極佳"
      },
      "harmony": {
        "score": 9.8,
        "advice": "晨間空氣清新怡人，步調舒緩放鬆，長輩虔誠祈願求平安，年輕人拍攝日系大片，全家同沐神恩。",
        "splitMeetingPoint": "護國神社本殿前方參道廣場"
      }
    }
  },
  {
    "id": "spot-naminoue-shrine",
    "image": "images/spots/spot-naminoue-shrine.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Naha_Naminoue_Beach_%26_Naminoue-gu_33.jpg/960px-Naha_Naminoue_Beach_%26_Naminoue-gu_33.jpg",
    "imageCaption": "波上宮・佇立於珊瑚礁斷崖之上的琉球八社之首實景",
    "name": "Naminoue Shrine",
    "nameZh": "波上宮 (沖繩總鎮守・懸崖海景神社)",
    "nameJa": "波上宮 (なみのうえぐう)",
    "category": "attraction",
    "categoryLabel": "琉球八社之首",
    "icon": "⛩️",
    "lat": 26.22056,
    "lng": 127.671136,
    "address": "沖縄県那覇市若狭1丁目25-11",
    "mapCode": "33 185 023*22",
    "defaultDurationMinutes": 45,
    "tags": [
      "珊瑚礁斷崖",
      "海景神社",
      "小學生書包御守",
      "波之上海灘"
    ],
    "desc": "琉球第一神社，朱紅本殿矗立在珊瑚斷崖之上！最具代表性的紅黑小學生書包交通御守。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩小斜坡 (<800步)",
        "walkingScore": "green",
        "seatingRest": "境內設有遮蔭長椅，洗手間整潔；避開正門石階可走側邊平緩斜坡直達本殿",
        "foodHighlights": "參拜後至波之上海灘旁茶亭小歇，吹海風品茶",
        "cultureShopping": "琉球八社之首，沖繩總鎮守！最經典紀念品為精緻紅黑「小學生書包交通御守」，送孫兒首選",
        "keyTip": "歷史悠久香火鼎盛，長輩祈求家族世代興旺；走側邊斜坡免爬階梯非常輕鬆"
      },
      "young": {
        "photoSpot": "波之上臨海大橋回望「矗立在懸崖上的朱紅神社」明信片奇蹟視角、神社朱紅廊柱",
        "trendyFood": "紅黑兩色超萌小書包御守打卡、祈求戀愛良緣御守",
        "shoppingNightlife": "懸崖下波之上海灘踏浪、蔚藍大海與神社同框之攝影大景",
        "vibe": "壯麗海崖神社、沖繩最具代表性地標",
        "keyTip": "參拜後年輕人步行2分鐘至若狹海濱大橋上，能拍出神社懸空立於崖壁上的震撼全景"
      },
      "harmony": {
        "score": 9.7,
        "advice": "長輩由無障礙緩坡至殿前虔誠參拜求御守；年輕人可趁空檔至橋上抓拍懸崖全景照，30分鐘各得所願。",
        "splitMeetingPoint": "波上宮本殿前右側御守販售處旁長椅"
      }
    }
  },
  {
    "id": "spot-dfs-okinawa",
    "image": "images/spots/spot-dfs-okinawa.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/DFS_Galleria_Okinawa_20150316.JPG/960px-DFS_Galleria_Okinawa_20150316.JPG",
    "imageCaption": "T 廣場 by DFS 沖繩那霸店・日本唯一路面免稅旗艦店",
    "name": "T Galleria by DFS Okinawa",
    "nameZh": "T 廣場 by DFS 沖繩那霸店",
    "nameJa": "Tギャラリア 沖縄 by DFS",
    "category": "shopping",
    "categoryLabel": "路面免稅旗艦",
    "icon": "💎",
    "lat": 26.2229,
    "lng": 127.6976,
    "address": "沖縄県那覇市おもろまち4-1",
    "mapCode": "33 188 296*33",
    "defaultDurationMinutes": 120,
    "tags": [
      "日本唯一路面免稅",
      "機場免提重物提貨",
      "一線名品專櫃",
      "頂級保養"
    ],
    "desc": "全日本唯一境內路面免稅旗艦店！精品保養品一應俱全，回程直接於那霸機場管制區提貨。",
    "generation": {
      "senior": {
        "walkingLoad": "室內平坦 (1200~1800步)",
        "walkingScore": "yellow",
        "seatingRest": "全日本唯一境內路面免稅旗艦，各專櫃設有頂級皮質沙發與VIP休息區",
        "foodHighlights": "2F美食廣場與精品咖啡座，提供精緻花草茶、養生果汁與點心",
        "cultureShopping": "頂級專櫃保養品（SK-II、雅詩蘭黛、資生堂）、名牌絲巾、頂級手錶免稅大幅折讓",
        "keyTip": "購買之免稅品直接於返台當天「那霸機場管制區」提貨，旅途中「完全不用手提重物」，對長輩極大減負！"
      },
      "young": {
        "photoSpot": "各大國際一線精品旗艦門面奢華造景、時尚都會街拍",
        "trendyFood": "精品咖啡廳、限定甜品",
        "shoppingNightlife": "Chanel、LV、Gucci、Celine、Dior一線精品齊聚，日圓匯率優勢+免稅超划算，彩妝香氛天堂",
        "vibe": "奢華血拼、路面免稅挖寶、機場輕鬆提貨",
        "keyTip": "記得備妥回程航班代碼與護照，結帳即發送提貨券，最後一天出境直接領取"
      },
      "harmony": {
        "score": 9.5,
        "advice": "機場免稅提貨機制讓長輩逛得輕鬆優雅免提袋；館內咖啡沙發舒適，長輩坐沙發品咖啡，年輕人盡情血拼。",
        "splitMeetingPoint": "DFS 2F 中央精品鐘錶區旁服務台沙發"
      }
    }
  },
  {
    "id": "spot-kokusai-dori",
    "image": "images/spots/spot-kokusai-dori.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Kokusai-dori08s3s4440.jpg/960px-Kokusai-dori08s3s4440.jpg",
    "imageCaption": "那霸國際通商店街「奇蹟的一英哩」繁華街景",
    "name": "Naha Kokusai Dori",
    "nameZh": "那霸國際通商店街",
    "nameJa": "那覇国際通り商店街",
    "category": "shopping",
    "categoryLabel": "繁華熱鬧街區",
    "icon": "🚶",
    "lat": 26.216,
    "lng": 127.6875,
    "address": "沖縄県那覇市牧志",
    "mapCode": "33 157 382*41",
    "defaultDurationMinutes": 90,
    "tags": [
      "奇蹟一英哩",
      "唐吉訶德",
      "紅芋塔現烤",
      "琉球工藝陶器"
    ],
    "desc": "全長1.6公里的沖繩繁華主軸！伴手禮、風獅爺陶藝、現烤紅芋塔、唐吉訶德與巷弄小吃。",
    "generation": {
      "senior": {
        "walkingLoad": "街道漫步 (1500~2000步)",
        "walkingScore": "yellow",
        "seatingRest": "平和通與公設市場周邊有多處室內遮雨棚拱廊與茶座小店",
        "foodHighlights": "御菓子御殿現烤紅芋塔、老字號純手工柴燒黑糖糕、清爽酸橘冰",
        "cultureShopping": "琉球傳統漆器、風獅爺手作陶器、傳統民謠三線琴店、古法泡盛專賣",
        "keyTip": "全長1.6公里，建議長輩漫步精華前半段或至壺屋陶瓷街漫遊，累了進特產店吹冷氣試吃"
      },
      "young": {
        "photoSpot": "奇蹟的一英哩繁華街景、巨大風獅爺塑像、昭和懷舊巷弄、Blue Seal霓虹招牌",
        "trendyFood": "Blue Seal紅芋海鹽冰淇淋、排隊沖繩飯糰（波上宮旁本店）、街頭居酒屋串燒",
        "shoppingNightlife": "唐吉訶德24小時驚安殿堂、文青潮流選物店、搞怪沖繩限定T恤",
        "vibe": "活力四射、霓虹熱鬧、步行探索核心",
        "keyTip": "國際通兩側單行道多，建議將車輛停放在周邊大型付費停車場，純步行逛街最愜意"
      },
      "harmony": {
        "score": 9.2,
        "advice": "長輩重點逛伴手禮名產試吃與傳統工藝，年輕人衝潮店唐吉訶德，約定於平和通拱廊入口集合避開日曬。",
        "splitMeetingPoint": "國際通與平和通商店街拱廊交界處"
      }
    }
  },
  {
    "id": "spot-inaka-soba",
    "image": "images/spots/spot-inaka-soba.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Soki_soba_in_Naha.jpg/960px-Soki_soba_in_Naha.jpg",
    "imageCaption": "濃郁柴魚高湯與軟嫩豬軟骨・道地沖繩軟骨麵（ソーキそば）",
    "name": "Inaka Kosetsuichiba Minami-ten",
    "nameZh": "田舍 沖繩麵 (公設市場南店)",
    "nameJa": "ソーキそば 田舎 公設市場南店",
    "category": "food",
    "categoryLabel": "平民軟骨麵傳奇",
    "icon": "🍜",
    "lat": 26.2142,
    "lng": 127.6882,
    "address": "沖縄県那覇市松尾2丁目10-20",
    "mapCode": "33 157 235*11",
    "defaultDurationMinutes": 30,
    "tags": [
      "400円銅板美食",
      "軟骨入口即化",
      "清醇柴魚湯",
      "市場巷弄"
    ],
    "desc": "隱身市場巷弄的平價傳奇！400円軟骨肉燉至晶瑩透亮、布丁般入口即化，柴魚湯頭清甜甘醇。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦短街 (<400步)",
        "walkingScore": "green",
        "seatingRest": "室內傳統木桌凳，座位緊湊溫馨，出餐極快免久等",
        "foodHighlights": "招牌軟骨肉麵僅400円！深褐色豬軟骨燉煮至晶瑩黏糯、入口即化，極易咀嚼，柴魚高湯清甜甘醇",
        "cultureShopping": "體驗老那霸公設市場窄巷內數十年不變的人情味與庶民老滋味",
        "keyTip": "牙口不好的長輩也能毫無負擔享受的極致軟嫩軟骨肉，湯頭清甜少油，暖心又暖胃"
      },
      "young": {
        "photoSpot": "400円超狂銅板價招牌、鋪滿晶亮軟骨肉的超值沖繩麵、昭和懷舊窄巷店門",
        "trendyFood": "那霸傳奇銅板美食對照組、甘甜柴魚豚骨高湯、桌上特製泡盛辣椒（高麗胡椒）微辣過癮",
        "shoppingNightlife": "巷弄尋寶老店朝聖、與新潮EIBUN形成強烈風格對比",
        "vibe": "復古昭和感、極致CP值、老饕私藏小吃",
        "keyTip": "只收日幣現金；翻桌率極快，15分鐘即可完食，可做為雙麵試吃探險的上半場"
      },
      "harmony": {
        "score": 9.4,
        "advice": "極平價美味小品，軟嫩軟骨深受長輩讚許；若同行年輕人想吃文青EIBUN，兩店相距僅步行4分鐘，極易協調！",
        "splitMeetingPoint": "田舍沖繩麵店門前巷口"
      }
    }
  },
  {
    "id": "spot-eibun-soba",
    "image": "images/spots/spot-eibun-soba.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Okinawa_soba_in_Yamabare_2.jpg/960px-Okinawa_soba_in_Yamabare_2.jpg",
    "imageCaption": "鋪滿炙燒三層肉與特製高湯的沖繩麵名物實景",
    "name": "Okinawa Soba EIBUN",
    "nameZh": "沖繩麵 EIBUN (新世代文青話題名店)",
    "nameJa": "OKINAWA SOBA EIBUN",
    "category": "food",
    "categoryLabel": "文青排隊第一天王",
    "icon": "🍲",
    "lat": 26.212674,
    "lng": 127.690042,
    "address": "沖縄県那覇市壺屋1丁目5-14",
    "mapCode": "33 158 135*00",
    "defaultDurationMinutes": 75,
    "tags": [
      "法式技藝跨界",
      "炙燒三層肉",
      "平板線上抽號",
      "柚子胡椒香檬"
    ],
    "desc": "顛覆傳統的當代排隊第一名店！法餐背景主廚打造慢火甘醇高湯、厚切炙燒肉塊與特調佐料。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩短路 (<400步)",
        "walkingScore": "green",
        "seatingRest": "文青木質裝潢、室內冷氣舒適；門口採用平板線上抽號，免曬太陽罰站",
        "foodHighlights": "昆布柴魚慢火高湯清澄回甘、低鈉少負擔，炙燒肉塊酥軟芳香，提供香檬與柚子胡椒增添清爽",
        "cultureShopping": "鄰近壺屋通陶瓷街，等候期間可帶長輩至兩旁平緩散步賞陶瓷藝品",
        "keyTip": "平板抽號後有手機簡訊通知，長輩可在隔壁冷氣陶藝店吹冷氣看瓷器，完全不用久站排隊"
      },
      "young": {
        "photoSpot": "當今那霸第一網紅文青麵！法式擺盤特選BUNSOBA、厚切炙燒肉塊特寫、木質現代裝潢",
        "trendyFood": "法餐主廚跨界研發！特製風味辣油、芥末生拌麵、招牌多重肉品組合、香檸冷麵",
        "shoppingNightlife": "沖繩當前話題度冠軍、排隊名店打卡炫耀、壺屋文青潮店",
        "vibe": "文青美學、料理跨界創新、潮流美食天花板",
        "keyTip": "抵達立即至門口平板登記人數與手機號，留意號碼跳轉，通常需等候30-60分鐘，可順遊壺屋街"
      },
      "harmony": {
        "score": 9.6,
        "advice": "年輕人取號排隊，長輩於隔壁壺屋陶藝老街悠然漫步賞瓷器；顛覆傳統的清爽湯頭長輩也讚不絕口！",
        "splitMeetingPoint": "EIBUN店門口木質等候長凳"
      }
    }
  },
  {
    "id": "spot-sports-depo",
    "image": "images/spots/spot-sports-depo.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Sports_Depo_Barajima_20260607.jpg/960px-Sports_Depo_Barajima_20260607.jpg",
    "imageCaption": "Sports Depo 大型運動戶外用品專賣店外觀實景",
    "name": "Sports Depo Ameku",
    "nameZh": "Sports Depo 天久店 (超大運動用品專賣)",
    "nameJa": "スポーツデポ 天久店",
    "category": "shopping",
    "categoryLabel": "戶外運動露營",
    "icon": "👟",
    "lat": 26.2307,
    "lng": 127.6922,
    "address": "沖縄県那覇市天久1-2-1",
    "mapCode": "33 218 074*74",
    "defaultDurationMinutes": 60,
    "tags": [
      "超大平面商場",
      "Coleman露營裝備",
      "減震健走鞋",
      "免稅退稅"
    ],
    "desc": "那霸規模最大戶外運動量販！超值健走鞋、露營裝備與戶外機能服飾，平面寬敞好逛。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩大賣場 (<1200步)",
        "walkingScore": "green",
        "seatingRest": "試鞋區設有大量軟皮試穿長凳，隨時可坐下休息；走道寬平防滑",
        "foodHighlights": "商場周邊附設平價美食小吃與飲料機",
        "cultureShopping": "挑選極致減震超輕量健走鞋（Skechers、Hoka、Asics）、長輩防風排汗薄夾克，免稅超值",
        "keyTip": "全館平面單層，挑雙好走的日本健走鞋，接下來幾天行程腳步輕盈無負擔"
      },
      "young": {
        "photoSpot": "超大規模露營帳篷展示區、日線限定球鞋展示牆",
        "trendyFood": "商場周邊美食",
        "shoppingNightlife": "The North Face紫標與日線山系服飾、Coleman戶外露營裝備免稅大特賣、限量球鞋",
        "vibe": "山系Outdoor潮流、裝備控天堂、超大運動賣場",
        "keyTip": "免稅手續於專屬免稅收銀台統一辦理，戶外露營用品價格約為台灣專櫃6-7折"
      },
      "harmony": {
        "score": 9.5,
        "advice": "長輩在舒適鞋區試穿好走慢跑鞋，年輕人探索潮流露營裝備，全家在同一商場各取所需，附免費大型停車場。",
        "splitMeetingPoint": "Sports Depo 入口服務台旁休息椅"
      }
    }
  },
  {
    "id": "spot-senagajima",
    "image": "images/spots/spot-senagajima.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Ryukyu_Onsen_Senagajima_Hotel_02.JPG/960px-Ryukyu_Onsen_Senagajima_Hotel_02.JPG",
    "imageCaption": "瀨長島琉球溫泉飯店與蔚藍海岸風光實景",
    "name": "Senagajima Umikaji Terrace",
    "nameZh": "瀨長島 Umikaji Terrace (沖繩小希臘)",
    "nameJa": "瀬長島ウミカジテラス",
    "category": "attraction",
    "categoryLabel": "地中海落日絕景",
    "icon": "🌅",
    "lat": 26.176388,
    "lng": 127.640405,
    "address": "沖縄県豊見城市字瀬長174-6",
    "mapCode": "33 002 602*06",
    "defaultDurationMinutes": 75,
    "tags": [
      "小希臘純白階梯",
      "幸福鬆餅",
      "飛機近距越頂",
      "金色落日海景"
    ],
    "desc": "依傍海島階梯建起的純白地中海聚落！欣賞金色夕陽灑滿海面，客機低空掠過降落的夢幻奇景。",
    "generation": {
      "senior": {
        "walkingLoad": "階梯步道有平緩坡道替代 (800~1200步)",
        "walkingScore": "yellow",
        "seatingRest": "地中海純白階梯各層均設有海景露天遮陽陽傘座，底層步道平坦",
        "foodHighlights": "熱檸檬花草茶、清涼香檸果汁、軟嫩舒芙蕾鬆餅、現烤海鮮串",
        "cultureShopping": "欣賞夕陽染紅東海海平線，海浪輕拍岸邊，感受極致悠閒度假氛圍",
        "keyTip": "階梯旁設有無障礙坡道可繞行；若長輩不想爬階梯，坐在最下層海景第一排露天座位視野最開闊"
      },
      "young": {
        "photoSpot": "沖繩小希臘純白建築階梯大片、落日時分飛機低空掠頂的震撼特寫、夕陽金黃海面剪影",
        "trendyFood": "全沖繩最火排隊名店「幸福鬆餅（幸せのパンケーキ）」舒芙蕾、水果聖代、海景精釀啤酒",
        "shoppingNightlife": "海濱文創露天小店、特色飾品手作、黃昏海景微醺Bar",
        "vibe": "小希臘地中海風、浪漫日落、航空客機絕景",
        "keyTip": "日落前1小時抵達為黃金時刻；幸福鬆餅需提早現場登記，戶外座位拍照最美"
      },
      "harmony": {
        "score": 9.7,
        "advice": "日落絕景人人愛！年輕人先去登記幸福鬆餅，長輩在海邊露天陽傘長椅喝茶看夕陽與飛機，共享南國暮色。",
        "splitMeetingPoint": "Umikaji Terrace 47號店舖旁觀景平台"
      }
    }
  },
  {
    "id": "spot-maxvalu",
    "image": "images/spots/spot-maxvalu.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8%E5%B8%82_Naha_City_%E6%B2%96%E7%B9%A9_Okinawa_%E6%9D%BE%E5%B1%B1%E9%80%9A_Matsuyama_outdoor_carpark_n_AEON_MaxValu_Store_February_2026_N13P_02.jpg/960px-JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8%E5%B8%82_Naha_City_%E6%B2%96%E7%B9%A9_Okinawa_%E6%9D%BE%E5%B1%B1%E9%80%9A_Matsuyama_outdoor_carpark_n_AEON_MaxValu_Store_February_2026_N13P_02.jpg",
    "imageCaption": "AEON MaxValu 24小時大型超市與平面停車場實景",
    "name": "MaxValu Tomigusuku",
    "nameZh": "MaxValu 豐見城店 (24小時大型超市)",
    "nameJa": "マックスバリュ 豊見城店",
    "category": "shopping",
    "categoryLabel": "24H深夜補給",
    "icon": "🛒",
    "lat": 26.1668,
    "lng": 127.671,
    "address": "沖縄県豊見城市字田頭155-1",
    "mapCode": "33 034 656*33",
    "defaultDurationMinutes": 45,
    "tags": [
      "24小時營業",
      "產地草莓蘋果",
      "晚間特價熟食",
      "生活伴手禮"
    ],
    "desc": "永旺AEON旗下24小時生活超市！採購新鮮日本水果、牛奶、宵夜熟食特價品與日用品。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩小超市 (<600步)",
        "walkingScore": "green",
        "seatingRest": "入口設有休息座椅，推車順手平整",
        "foodHighlights": "新鮮日本產蜜柑、草莓、低糖高鈣鮮乳、無糖綠茶、長輩睡前安神養生飲品",
        "cultureShopping": "日本在地永旺集團連鎖生活超市，價格透明平民化，體驗在地生活節奏",
        "keyTip": "24小時不打烊，回民宿前順路補給，買好隔天早餐水果，省去清晨找早餐的不便"
      },
      "young": {
        "photoSpot": "晚間熟食特價貼紙專區、琳瑯滿目的沖繩限定泡麵零食牆",
        "trendyFood": "晚間半價熟食炸物（炸雞、可樂餅、日式炒麵）、限定泡盛Chu-hi調酒、限定甜點",
        "shoppingNightlife": "宵夜狂歡補給站、整箱伴手禮小點心批發價",
        "vibe": "在地生活超市、深夜尋寶特價熟食",
        "keyTip": "晚間19:00後生鮮熟食區貼滿20%~50%特價標籤，便宜又美味"
      },
      "harmony": {
        "score": 9.6,
        "advice": "回海之樹民宿前的5分鐘快速補給，長輩挑水果牛奶，年輕人挑宵夜炸雞啤酒，15分鐘滿載而歸。",
        "splitMeetingPoint": "超市收銀台旁服務區"
      }
    }
  },
  {
    "id": "spot-daruma-temple",
    "image": "images/spots/spot-daruma-temple.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Sairai-in%2C_Naha.jpg/960px-Sairai-in%2C_Naha.jpg",
    "imageCaption": "首里達摩寺（西來院）莊嚴寺院本堂實景",
    "name": "Sairaiin Daruma-dera",
    "nameZh": "西來院 達磨寺 (滿滿開運不倒翁秘境)",
    "nameJa": "西来院 達磨寺 (だるまでら)",
    "category": "attraction",
    "categoryLabel": "首里古道祈福秘境",
    "icon": "🎎",
    "lat": 26.2185,
    "lng": 127.7225,
    "address": "沖縄県那覇市首里赤田町1丁目5",
    "mapCode": "33 162 768*41",
    "defaultDurationMinutes": 45,
    "tags": [
      "達摩不倒翁牆",
      "安產長壽祈願",
      "親手點睛許願",
      "靜謐少階梯"
    ],
    "desc": "首里古寺禪宗秘境！殿前排滿信徒許願的紅色達摩不倒翁，祈求健康長壽、安產開運。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩小庭院 (<400步)",
        "walkingScore": "green",
        "seatingRest": "禪宗寺院環境肅穆幽靜，主殿前設有木質歇腳長椅，清風徐徐",
        "foodHighlights": "自備溫熱開水，享受寺廟古木間的寧靜禪意",
        "cultureShopping": "首里古道歷史禪寺，祈求安產、長壽、闔家平安與諸願成就；開運不倒翁加持",
        "keyTip": "隱密私房景點，無大型遊覽車喧嘩；階梯僅數階且有平緩扶手，長輩參拜非常舒服"
      },
      "young": {
        "photoSpot": "數百尊大大小小紅色開運達摩不倒翁祈願牆、日式石庭院、萌感達摩排排坐特寫",
        "trendyFood": "在達摩身上親自點睛許願、購買迷你可愛達摩御守",
        "shoppingNightlife": "深度私房小眾景點、拍出與眾不同的日式文化感文青照",
        "vibe": "神秘清幽、紅色達摩震撼視覺、開運祈福",
        "keyTip": "買一個開運不倒翁，心中默念願望並親手畫上左眼，待日後願望實現再補點右眼"
      },
      "harmony": {
        "score": 9.8,
        "advice": "鬧中取靜的祈福秘境，步數極少，長輩求健康平安、年輕人拍照許願，全家同獲吉祥好兆頭！",
        "splitMeetingPoint": "達磨寺山門入口古鐘前"
      }
    }
  },
  {
    "id": "spot-seven-eleven-shuri",
    "image": "images/spots/spot-seven-eleven-shuri.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Seven_eleven_Kakogawa_Shikata_store.JPG/960px-Seven_eleven_Kakogawa_Shikata_store.JPG",
    "imageCaption": "日本 7-Eleven 便利商店與寬敞自駕停車空間實景",
    "name": "7-Eleven Shuri Castle Town JA Okinawa",
    "nameZh": "7-Eleven 首里城下町JA沖繩店",
    "nameJa": "セブン-イレブン 首里城下町JAおきなわ店",
    "category": "shopping",
    "categoryLabel": "城下町便利小憩",
    "icon": "🏪",
    "lat": 26.2162,
    "lng": 127.7185,
    "address": "沖縄県那覇市首里当蔵町2丁目",
    "mapCode": "33 161 685*00",
    "defaultDurationMinutes": 20,
    "tags": [
      "首里城瓦頂外觀",
      "洗手間歇腿",
      "熱飲提神冰沙",
      "自駕中繼站"
    ],
    "desc": "融入首里城下町古風的特色門市，中途如廁、熱飲提神小憩，活動筋骨好出發。",
    "generation": {
      "senior": {
        "walkingLoad": "極低 (<100步)",
        "walkingScore": "green",
        "seatingRest": "門市設有洗手間與室內外簡單休憩座位",
        "foodHighlights": "熱騰騰日式黑輪（關東煮）、熱焙茶、熱美式咖啡",
        "cultureShopping": "融入首里琉球城下町古樸風貌的傳統瓦頂特色門市",
        "keyTip": "自駕途中的黃金中繼歇腳點，伸展腿部筋骨、使用洗手間，避免長輩久坐僵硬"
      },
      "young": {
        "photoSpot": "琉球紅瓦風貌7-11店面打卡、沖繩限定商品合照",
        "trendyFood": "現打冰沙機特色思慕昔、沖繩香檸冰棒、自駕提神冰拿鐵",
        "shoppingNightlife": "限定零食補給、日本7-11限定保養品（雪肌粹）",
        "vibe": "快速便利、城下町特色建築",
        "keyTip": "15分鐘迅速快閃，補充足夠水分與提神飲料，準備直奔浦添PARCO CITY"
      },
      "harmony": {
        "score": 9.7,
        "advice": "自駕途中最貼心的中途如廁與伸展點，長輩上洗手間暖胃，年輕人買冰沙，精神奕奕繼續出發。",
        "splitMeetingPoint": "7-Eleven 門口停車場"
      }
    }
  },
  {
    "id": "spot-jojoen",
    "image": "images/spots/spot-jojoen.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Jojoen_Yakiniku_Restaurant_01.jpg/960px-Jojoen_Yakiniku_Restaurant_01.jpg",
    "imageCaption": "敘敘苑（叙々苑）頂級日本和牛燒肉名店實景",
    "name": "Jojoen Okinawa Urasoe Parco City",
    "nameZh": "敘敘苑 燒肉 浦添PARCO CITY店",
    "nameJa": "叙々苑 沖縄浦添パルコシティ店",
    "category": "food",
    "categoryLabel": "海景第一排頂級燒肉",
    "icon": "🥩",
    "lat": 26.2589,
    "lng": 127.6972,
    "address": "沖縄県浦添市西洲3-1-1 サンエー浦添西海岸 PARCO CITY 3F",
    "mapCode": "33 339 024*42",
    "defaultDurationMinutes": 75,
    "tags": [
      "西海岸無敵海景",
      "東京燒肉王者",
      "特選和牛午間套餐",
      "極品牛舌"
    ],
    "desc": "落地窗面朝無邊蔚藍西海岸！品味油花勻稱的特選和牛五花、薄切牛舌與精緻甜點，尊榮舒適。",
    "generation": {
      "senior": {
        "walkingLoad": "商場室內平坦直達 (<300步)",
        "walkingScore": "green",
        "seatingRest": "落地窗海景高檔皮質包廂沙發，下吸式無煙烤爐，完全無油煙味",
        "foodHighlights": "油花均勻柔嫩的和牛燒肉、招牌特製敘敘苑沙拉、海帶芽清湯、爽口泡菜與餐後冰淇淋",
        "cultureShopping": "享受西海岸海景第一排尊榮用餐體驗，肉質軟嫩多汁完全不費牙力",
        "keyTip": "中午限定超值套餐CP值極高；肉品油花細膩軟嫩，長輩吃得驚喜讚不絕口"
      },
      "young": {
        "photoSpot": "無敵西海岸蔚藍落地窗海景配頂級燒肉同框大片、油花粉嫩牛五花與牛舌特寫",
        "trendyFood": "東京燒肉王者之尊、招牌特選和牛牛五花、薄切蔥鹽牛舌、餐後愛心造型冰淇淋",
        "shoppingNightlife": "頂級奢華味蕾享受、社群打卡必爆人氣話題",
        "vibe": "奢華尊榮、無敵海景、極致美味",
        "keyTip": "海景窗邊席位極度熱門，建議11:00開門即前往排隊候位，或提早透過官網預約"
      },
      "harmony": {
        "score": 9.9,
        "advice": "海景頂級燒肉老少皆陶醉！長輩坐在無煙海景包廂享受入口即化軟嫩和牛，全家同享最奢華午餐時光。",
        "splitMeetingPoint": "PARCO CITY 3F 敘敘苑餐廳門口"
      }
    }
  },
  {
    "id": "spot-parco-city",
    "image": "images/spots/spot-parco-city.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/SAN-A_URASOE_WEST_COAST_PARCO_CITY.jpg/960px-SAN-A_URASOE_WEST_COAST_PARCO_CITY.jpg",
    "imageCaption": "SAN-A 浦添西海岸 PARCO CITY 臨海大型購物商城實景",
    "name": "SAN-A Urasoe West Coast PARCO CITY",
    "nameZh": "SAN-A 浦添西海岸 PARCO CITY",
    "nameJa": "サンエー浦添西海岸 PARCO CITY",
    "category": "shopping",
    "categoryLabel": "全沖繩最大旗艦巨城",
    "icon": "🛍️",
    "lat": 26.262531,
    "lng": 127.698662,
    "address": "沖縄県浦添市西洲3-1-1",
    "mapCode": "33 339 024*42",
    "defaultDurationMinutes": 240,
    "tags": [
      "250間潮流店舖",
      "面海休憩沙發區",
      "無印良品旗艦",
      "外國人退稅中心"
    ],
    "desc": "沖繩規模最大海濱商城！無印良品、Loft、3COINS、流行服飾，每層樓設有海景沙發歇腳。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩寬闊 (依體力自由調整 1500~2500步)",
        "walkingScore": "yellow",
        "seatingRest": "沖繩最大海景商場，每層樓面海側皆設有超大軟皮觀海休憩沙發區，冷氣恆溫舒適",
        "foodHighlights": "美食廣場有道地沖繩料理、熱湯麵、和風綠茶甜點，餐飲選擇超豐富",
        "cultureShopping": "無印良品全沖繩最大旗艦店、特色沖繩產物館、精緻生活雜貨",
        "keyTip": "停留5小時的秘訣：長輩在海景沙發區坐看西海岸波光放鬆，或在無印良品慢步，完全不累"
      },
      "young": {
        "photoSpot": "全落地海景商場廊道、超大潮流店鋪打卡、夕陽西海岸金黃光影",
        "trendyFood": "A&W美式漢堡、一風堂、貢茶、限定甜品手搖飲",
        "shoppingNightlife": "250間名店瘋狂血拼！Loft、3COINS+plus、ABC-MART GRAND STAGE限定鞋、BEAMS、ZARA",
        "vibe": "全沖繩最大最齊全潮流商場、退稅中心一站搞定、5小時買到手軟",
        "keyTip": "2F設有外國旅客退稅中心，統一辦理各店退稅；1F設有免費大型置物櫃可寄存大包小包"
      },
      "harmony": {
        "score": 9.6,
        "advice": "「分流不走散」的最佳示範：長輩在海景沙發喝茶看海或逛無印良品，年輕人衝潮流服飾，約定90分鐘會合一次！",
        "splitMeetingPoint": "PARCO CITY 2F 海景觀景沙發區（退稅櫃台旁）"
      }
    }
  },
  {
    "id": "spot-workman-plus",
    "image": "images/spots/spot-workman-plus.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/WORKMAN_GIRL_Maebashi_Yoshioka_store.jpg/960px-WORKMAN_GIRL_Maebashi_Yoshioka_store.jpg",
    "imageCaption": "Workman 機能服飾與戶外裝備專門店外觀實景",
    "name": "Workman Plus Urasoe Kyozuka",
    "nameZh": "WORKMAN Plus 浦添經塚店",
    "nameJa": "ワークマンプラス 浦添経塚店",
    "category": "shopping",
    "categoryLabel": "平價極致機能神店",
    "icon": "🧥",
    "lat": 26.241,
    "lng": 127.7208,
    "address": "沖縄県浦添市字前田1064-1",
    "mapCode": "33 253 456*11",
    "defaultDurationMinutes": 60,
    "tags": [
      "平價戶外機能",
      "防風防雨風衣",
      "輕量防滑健走鞋",
      "工裝穿搭"
    ],
    "desc": "日本國民爆紅機能之王！防潑水風衣僅1900-2900円，長輩防風保暖、年輕人工裝露營首選。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩小量販 (<600步)",
        "walkingScore": "green",
        "seatingRest": "店內通道平整，門口即有專屬平面停車場，下車直通",
        "foodHighlights": "周邊有超商與自動販賣機",
        "cultureShopping": "日本國民級平價機能神牌！一件輕便防潑水保暖外套僅1900-2900円，防滑耐磨健走鞋只要1500円",
        "keyTip": "價格便宜到不可思議，長輩挑選防風防雨保暖衣物毫無心理負擔，買得極有成就感"
      },
      "young": {
        "photoSpot": "Urban Outdoor工裝風穿搭鏡前照、超酷機能登山防潑水服飾特寫",
        "trendyFood": "商場周邊美食",
        "shoppingNightlife": "日本爆紅山系潮流穿搭、露營防風外套、超輕工裝機能褲、防水背包",
        "vibe": "平價極致機能、山系穿搭挖寶神店",
        "keyTip": "版型與尺寸容易缺貨，看到合適尺碼建議立即下手；價格是專櫃戶外品牌的四分之一"
      },
      "harmony": {
        "score": 9.6,
        "advice": "高性價比的實用購物點，長輩買防風保暖衣，年輕人買工裝山系潮服，45分鐘滿意結帳。",
        "splitMeetingPoint": "Workman Plus 門口收銀台旁"
      }
    }
  },
  {
    "id": "spot-katsunoya",
    "image": "images/spots/spot-katsunoya.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Tonkatsu_teishoku_of_Katsuraku.jpg/960px-Tonkatsu_teishoku_of_Katsuraku.jpg",
    "imageCaption": "現炸金黃酥脆里肌炸豬排定食與現磨白芝麻實景",
    "name": "Katsunoya Naha Main Place",
    "nameZh": "かつ乃屋 那霸Main Place店",
    "nameJa": "かつ乃屋 那覇メインプレイス店",
    "category": "food",
    "categoryLabel": "酥脆金黃日式炸豬排",
    "icon": "🍱",
    "lat": 26.2238,
    "lng": 127.6948,
    "address": "沖縄県那覇市おもろまち4丁目4-9",
    "mapCode": "33 188 560*22",
    "defaultDurationMinutes": 60,
    "tags": [
      "熟成厚切炸豬排",
      "現磨白芝麻香",
      "白飯高麗菜絲免費續",
      "室內停車場直通"
    ],
    "desc": "新都心Main Place內人氣豬排！熟成厚切裹生麵包粉酥脆金黃，白飯味噌湯高麗菜免費續添。",
    "generation": {
      "senior": {
        "walkingLoad": "商場室內平坦 (<300步)",
        "walkingScore": "green",
        "seatingRest": "那霸Main Place商場1F，寬敞舒適皮質沙發卡座，桌距大無壓迫感",
        "foodHighlights": "現磨白芝麻香氣高雅、熟成豬排金黃酥脆不油膩，越光米白飯、熱味噌湯與爽脆高麗菜絲免費續加",
        "cultureShopping": "日式連鎖精緻豬排文化，服務親切有禮，長輩吃得飽足舒心",
        "keyTip": "商場地下附設超大型室內免費停車場，搭乘電梯直達1F餐廳，免除戶外日曬風雨"
      },
      "young": {
        "photoSpot": "卡滋作響的黃金厚切炸豬排特寫、現磨白芝麻香氣蒸騰、大碗堆疊高麗菜絲",
        "trendyFood": "酥脆金黃日式熟成炸豬排、特製甘口/辛口雙醬汁、越光米白飯無限吃到飽",
        "shoppingNightlife": "位於新都心Main Place內，吃飽可順逛商場San-A超市與日系專櫃",
        "vibe": "日式家庭溫馨、經典酥脆豬排饗宴",
        "keyTip": "現磨芝麻混合特製豬排醬蘸著吃最道地；白飯與味噌湯皆可續加，大胃王年輕人首選"
      },
      "harmony": {
        "score": 9.7,
        "advice": "室內停車直通免受風雨，沙發寬大舒適，酥脆好咬的熟成豬排全家皆喜愛，飯後順道逛商場消食。",
        "splitMeetingPoint": "那霸Main Place 1F かつ乃屋門口"
      }
    }
  },
  {
    "id": "spot-tonkatsu-koyaji",
    "image": "images/spots/spot-tonkatsu-koyaji.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tonkatsu_of_Kimukatsu.jpg/960px-Tonkatsu_of_Kimukatsu.jpg",
    "imageCaption": "厚切低溫慢炸熟成阿古豬炸豬排金黃酥脆實景",
    "name": "Tonkatsu Koyaji Naha",
    "nameZh": "豚かつ 小やじ 那霸店 (隱藏版極品阿古豬)",
    "nameJa": "豚かつ 小やじ (Tonkatsu Koyaji)",
    "category": "food",
    "categoryLabel": "職人低溫粉嫩阿古豬",
    "icon": "🥢",
    "lat": 26.2148,
    "lng": 127.6912,
    "address": "沖縄県那覇市牧志",
    "mapCode": "33 158 544*77",
    "defaultDurationMinutes": 75,
    "tags": [
      "純種阿古豬",
      "低溫慢炸熟成",
      "玫瑰粉嫩肉質",
      "老饕私藏居酒屋"
    ],
    "desc": "老饕才懂的極品炸豬排！純種阿古豬低溫慢炸，肉質粉嫩多汁油脂甜美，蘸海鹽山葵回味無窮。",
    "generation": {
      "senior": {
        "walkingLoad": "短街巷弄 (<300步)",
        "walkingScore": "green",
        "seatingRest": "日式居酒屋精巧原木桌位，溫馨寧靜，環境乾淨雅致",
        "foodHighlights": "嚴選沖繩頂級純種阿古豬，以「低溫慢炸熟成工法」烹調，肉質軟嫩無筋無腥味，油脂清甜化口不油膩",
        "cultureShopping": "體驗沖繩職人對阿古豬的最高敬意與料理極致追求",
        "keyTip": "不同於高溫硬脆炸豬排，低溫慢炸保留了肉質的細嫩水份，非常適合長輩牙口品嚐"
      },
      "young": {
        "photoSpot": "夢幻粉嫩肉質玫瑰色橫切面、日式精緻居酒屋暖簾打卡、阿古豬特上定食全景",
        "trendyFood": "沖繩排隊老饕口袋名單、極品阿古豬特上炸豬排、蘸沖繩海鹽與現磨山葵、沖繩Orion生啤酒",
        "shoppingNightlife": "居酒屋微醺氛圍、隱藏版美食朝聖、夜晚小酌首選",
        "vibe": "職人低溫料理、老饕私藏秘店、微醺溫暖夜",
        "keyTip": "座位較精巧，建議提早於晚餐開始前抵達，推薦搭配一杯沖繩在地生啤酒共度美食之夜"
      },
      "harmony": {
        "score": 9.6,
        "advice": "沖繩最頂級的阿古豬體驗，低溫粉嫩肉質讓長輩驚艷軟嫩，年輕人享受老饕朝聖的儀式感。",
        "splitMeetingPoint": "豚かつ 小やじ 店門口日式暖簾前"
      }
    }
  },
  {
    "id": "spot-toyosaki-roadside",
    "image": "images/spots/spot-toyosaki-roadside.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Roadside_station_Toyosaki.JPG/960px-Roadside_station_Toyosaki.JPG",
    "imageCaption": "道之驛豐崎（道の駅豊崎）農特產直賣所與休息站實景",
    "name": "Roadside Station Toyosaki",
    "nameZh": "道之驛 豐崎 (日本最西端道之驛)",
    "nameJa": "道の駅 豊崎 (菜々色畑)",
    "category": "shopping",
    "categoryLabel": "最西端小農市集",
    "icon": "🥭",
    "lat": 26.157484,
    "lng": 127.655523,
    "address": "沖縄県豊見城市字豊崎3-39",
    "mapCode": "232 544 195*55",
    "defaultDurationMinutes": 45,
    "tags": [
      "日本最西端道之驛",
      "農家清晨現摘",
      "柴燒古法黑糖",
      "芒果雪酪冰淇淋"
    ],
    "desc": "日本最西端之道之驛！館內「菜菜色畑」販售清晨採摘生鮮、古法柴燒黑糖、海藻小農伴手禮。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦單層小市集 (<500步)",
        "walkingScore": "green",
        "seatingRest": "館內附設觀光情報中心，設有冷氣休憩桌椅與茶水設備",
        "foodHighlights": "日本最西端之道之驛！農夫清晨現摘新鮮蔬果、柴燒古法黑糖、沖繩海藻、特產小農調味料",
        "cultureShopping": "長輩最愛的「地產地消」在地小農市集，天然純黑糖與手作果醬送禮自用兩相宜",
        "keyTip": "物美價廉，價格遠比市區免稅店親民，清晨新鮮採摘，長輩在此挑選天然食材格外興奮"
      },
      "young": {
        "photoSpot": "日本最西端「道の駅」紀念立牌合影打卡、在地特色小農包裝商品特寫",
        "trendyFood": "現挖沖繩芒果雪酪冰淇淋、道之驛限定手工黑糖小餅乾",
        "shoppingNightlife": "特色地方文創貼紙、道之驛紀念章收集、手作辣油伴手禮",
        "vibe": "質樸在地小農風、日本最西端紀念打卡點",
        "keyTip": "館內設有觀光導覽中心，可免費蓋上日本最西端道之驛紀念戳章留念"
      },
      "harmony": {
        "score": 9.7,
        "advice": "最後一天返台前採買天然小農特產的私房寶地，長輩挑純手工柴燒黑糖，年輕人蓋紀念章吃冰淇淋，收穫豐富。",
        "splitMeetingPoint": "道之驛「菜々色畑」大門入口木造休息區"
      }
    }
  },
  {
    "id": "spot-aeon-naha",
    "image": "images/spots/spot-aeon-naha.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/%C3%86ON_Naha_shopping_center.JPG/960px-%C3%86ON_Naha_shopping_center.JPG",
    "imageCaption": "AEON 那霸店（小祿站直結）大型百貨商場外觀實景",
    "name": "AEON Naha Store",
    "nameZh": "永旺 那霸店 (AEON 那霸小祿店)",
    "nameJa": "イオン那覇店",
    "category": "shopping",
    "categoryLabel": "機場前伴手禮總匯",
    "icon": "🛒",
    "lat": 26.1965,
    "lng": 127.6668,
    "address": "沖縄県那覇市金城5丁目10-2",
    "mapCode": "33 095 154*14",
    "defaultDurationMinutes": 120,
    "tags": [
      "單軌小祿站直通",
      "專屬免稅櫃台",
      "沖繩伴手禮總匯",
      "推車直通後車廂"
    ],
    "desc": "離機場僅8分鐘車程！雪鹽餅乾、辣蝦餅、黑糖、泡盛一站免稅購足，室內大型停車場推車方便。",
    "generation": {
      "senior": {
        "walkingLoad": "大型綜合商場 (1200~1800步)",
        "walkingScore": "yellow",
        "seatingRest": "各樓層走道設有沙發座椅，全棟無障礙坡道與直通電梯齊全",
        "foodHighlights": "B1F超大型超市生鮮區，當季日本水果、熟食壽司便當、日式綠茶與保健飲品",
        "cultureShopping": "沖繩名產總匯專區：雪鹽金楚糕、辣蝦餅、黑糖塊、泡盛酒一站購齊，附專屬免稅打包服務",
        "keyTip": "直通單軌小祿站，且備有室內大型免費停車場；推車可直接推至後車廂裝箱，免搬重物"
      },
      "young": {
        "photoSpot": "滿坑滿谷的沖繩伴手禮陳列牆、限定日系零食展示",
        "trendyFood": "超市特大草莓盒、日系甜甜圈、特色飲料、生鮮熟食",
        "shoppingNightlife": "免稅藥妝店最後大掃貨、整箱日系泡麵零食帶回台灣、大創百圓店",
        "vibe": "返台前最終伴手禮大衝刺、一站式購足",
        "keyTip": "專屬外國人退稅櫃台辦理速度快，免稅專用透明袋打包整齊，直接裝進行李箱託運"
      },
      "harmony": {
        "score": 9.8,
        "advice": "返台前最後一站採購，室內停車場不怕風吹日曬，長輩與年輕人把所有送親朋好友的伴手禮在此全數搞定！",
        "splitMeetingPoint": "AEON 那霸店 1F 沖繩特產免稅專區服務台"
      }
    }
  },
  {
    "id": "spot-tondo-ramen",
    "image": "images/spots/spot-tondo-ramen.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E9%82%A3%E9%9C%B8_Naha_%E7%90%89%E7%90%83%E6%96%B0%E9%BA%BA_Ryukyu_Shinmen_%E9%80%9A%E5%A0%82_Tondo_Orokuhonten_January_2025_R12S_01.jpg/960px-JP_%E6%97%A5%E6%9C%AC_Japan_%E6%B2%96%E7%B9%A9_OKINAWA_%E9%82%A3%E9%9C%B8_Naha_%E7%90%89%E7%90%83%E6%96%B0%E9%BA%BA_Ryukyu_Shinmen_%E9%80%9A%E5%A0%82_Tondo_Orokuhonten_January_2025_R12S_01.jpg",
    "imageCaption": "琉球新麵 通堂（小祿本店）沖繩傳奇拉麵名店實景",
    "name": "Ryukyu Shinmen Tondo Oroku Honten",
    "nameZh": "琉球新麵 通堂 小祿本店 (男人麵・女人麵)",
    "nameJa": "琉球新麺 通堂 小禄本店",
    "category": "food",
    "categoryLabel": "傳奇拉麵雙饗宴",
    "icon": "🍜",
    "lat": 26.1973,
    "lng": 127.6675,
    "address": "沖縄県那覇市金城5-4-6",
    "mapCode": "33 095 245*88",
    "defaultDurationMinutes": 60,
    "tags": [
      "經典女人麵鹽味清湯",
      "男人麵黑蒜濃豚骨",
      "無限量免費辣豆芽",
      "食券投幣機"
    ],
    "desc": "傳奇拉麵始祖名店！清雅甘甜的久米島天然鹽味「女人麵」與黑蒜濃郁「男人麵」雙重合奏。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦極短 (<100步)",
        "walkingScore": "green",
        "seatingRest": "店內日式桌席座位舒適，出餐神速翻桌快，免去漫長等待",
        "foodHighlights": "招牌「女人麵（おんな味）」：採用久米島天然海鹽與老母雞高湯精心熬煮，金黃清澈甘醇完全不油膩，細麵滑順；桌上無限量特製醃漬辣豆芽爽脆開胃",
        "cultureShopping": "沖繩拉麵界始祖名店，體驗日本拉麵的溫暖職人精神",
        "keyTip": "女人麵的鹽味雞湯清雅甘潤，完全打破長輩對日本拉麵太鹹太油的刻板印象，長輩讚不絕口"
      },
      "young": {
        "photoSpot": "通堂經典招牌雙碗對比、投幣式食券機點餐特寫、滿桌無限量享用辣豆芽小菜罐",
        "trendyFood": "招牌「男人麵（おとこ味）」：黑蒜濃郁豚骨高湯香氣爆棚、溏心蛋、炙燒叉燒肉大口過癮",
        "shoppingNightlife": "就在AEON那霸店斜對面，吃飽直接前往機場還車，動線完美順暢",
        "vibe": "傳奇拉麵雙重奏、濃郁與清爽的完美對決",
        "keyTip": "投幣式食券機可點餐加料；桌上的涼拌辣豆芽是全沖繩拉麵界最著名的小菜，免費無限續加"
      },
      "harmony": {
        "score": 9.9,
        "advice": "男女雙麵設計是跨世代拉麵的完美解法！長輩享用清爽女人麵，年輕人大啖濃醇男人麵，為旅途劃下完美句點！",
        "splitMeetingPoint": "通堂拉麵小祿本店門口長凳"
      }
    }
  },
  {
    "id": "spot-naha-airport",
    "image": "images/spots/spot-naha-airport.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Naha_Airport_Domestic_Passenger_Terminal_Building_20150318-2.JPG/960px-Naha_Airport_Domestic_Passenger_Terminal_Building_20150318-2.JPG",
    "imageCaption": "那霸機場（OKA）航廈外觀與高架車道實景",
    "name": "Naha Airport International Terminal",
    "nameZh": "那霸機場 國際線航廈 (返程返台)",
    "nameJa": "那覇空港 国際線ターミナル (OKA)",
    "category": "transport",
    "categoryLabel": "平安賦歸返台",
    "icon": "✈️",
    "lat": 26.2065,
    "lng": 127.6465,
    "address": "沖縄県那覇市鏡水150",
    "mapCode": "33 123 279*00",
    "defaultDurationMinutes": 120,
    "tags": [
      "國際線報到",
      "DFS免稅管制區提貨",
      "機場免稅店生巧",
      "滿載平安返台"
    ],
    "desc": "辦理登機託運，管制區內提領DFS免稅品，採買Royce生巧克力與紅芋塔，攜帶南國蔚藍回憶登機。",
    "generation": {
      "senior": {
        "walkingLoad": "平坦航廈動線 (800~1200步)",
        "walkingScore": "green",
        "seatingRest": "國際線出發大廳與登機候機區設有大量視野極佳的觀景軟椅，無障礙電梯便利",
        "foodHighlights": "機場管制區內茶座、免稅糕點試吃、溫熱熱茶",
        "cultureShopping": "管制區內DFS免稅提貨櫃台「一鍵領取」第3天採購的精品，免隨車搬運；免稅店補買Royce生巧與紅芋塔",
        "keyTip": "動線簡單清晰，各處均有繁體中文標示，長輩推著隨身小行李悠閒登機，平安返台"
      },
      "young": {
        "photoSpot": "候機大廳大片玻璃窗前停機坪客機打卡、登機證與蔚藍跑道合影、滿滿免稅提袋開箱",
        "trendyFood": "自動販賣機最後喝一瓶沖繩香檸氣泡水、Blue Seal最後一支冰淇淋",
        "shoppingNightlife": "免稅店最後衝刺補貨、提領DFS精品戰利品、退稅清點",
        "vibe": "依依不捨的南國蔚藍回憶、滿載而歸的成就感",
        "keyTip": "國際線請於起飛前2至2.5小時抵達；DFS提貨櫃台出示提貨券迅速領貨"
      },
      "harmony": {
        "score": 9.8,
        "advice": "留足2小時從容通關，長輩在登機門前坐著看飛機起降休息，年輕人提領免稅品，全家平平安安快樂返台！",
        "splitMeetingPoint": "那霸機場國際線出發大廳中央服務台"
      }
    }
  },
  {
    "id": "spot-depo-island-parking",
    "image": "images/spots/spot-depo-island-parking.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Depot_Island_-_panoramio.jpg/960px-Depot_Island_-_panoramio.jpg",
    "imageCaption": "北谷美濱 Depot Island 商業區與免費公共停車場實景",
    "name": "Depo Island D Parking Lot",
    "nameZh": "Depo Island D 停車場 (北谷美國村)",
    "nameJa": "デポアイランド D 駐車場",
    "category": "transport",
    "categoryLabel": "免費大型停車",
    "icon": "🅿️",
    "lat": 26.315879,
    "lng": 127.754634,
    "address": "沖縄県中頭郡北谷町美浜9-1",
    "mapCode": "33 525 445*72",
    "defaultDurationMinutes": 10,
    "tags": [
      "免費停車",
      "緊鄰美國村",
      "平緩下車動線",
      "海濱入口"
    ],
    "desc": "北谷美濱美國村核心免費停車場！下車步行數分鐘即達海濱步道、商店區與多國餐廳。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩下車點 (<200步直達商圈)",
        "walkingScore": "green",
        "seatingRest": "緊鄰海濱廣場與洗手間，停妥車即可平緩進入商圈餐廳歇腳",
        "foodHighlights": "停車場旁即有海景咖啡座與多國料理餐廳，下船般的度假感馬上就到",
        "cultureShopping": "免收停車費的寬敞平面停車區，對長輩上下車與開啟車門相當友善",
        "keyTip": "停好車記得拍照記下停車格位置與周邊建築顏色，回程取車一秒定位不迷路"
      },
      "young": {
        "photoSpot": "下車抬頭即是 Depot Island 繽紛美式彩色建築群，瞬間進入沖繩西海岸街拍模式",
        "trendyFood": "步行 2 分鐘直通海濱早午餐、咖啡館與美式漢堡餐廳",
        "shoppingNightlife": "位於北谷美國村核心地段，方便隨時回車上放置採購戰利品",
        "vibe": "便利零費率、美式街區入口、說走就走",
        "keyTip": "若車機無法辨識個別小區 MapCode，亦可直接輸入北谷町公共免費停車場導航或電話 098-926-3322"
      },
      "harmony": {
        "score": 9.7,
        "advice": "自駕首日最貼心的免費大型停靠站，距離海濱商圈僅步行數分鐘，長輩免長途步行即可開始享受美食與海風。",
        "splitMeetingPoint": "Depo Island D 棟海濱廣場轉角"
      }
    }
  },
  {
    "id": "spot-makishi-market",
    "image": "images/spots/spot-makishi-market.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Fish_of_Okinawa_sold_in_Makishi_First_Public_Market.JPG/960px-Fish_of_Okinawa_sold_in_Makishi_First_Public_Market.JPG",
    "imageCaption": "那霸市第一牧志公設市場・沖繩當地鮮魚與食材市集實景",
    "name": "First Makishi Public Market",
    "nameZh": "那霸市第一牧志公設市場 (沖繩人的廚房)",
    "nameJa": "第一牧志公設市場",
    "category": "attraction",
    "categoryLabel": "沖繩人的廚房",
    "icon": "🏮",
    "lat": 26.214689,
    "lng": 127.688207,
    "address": "沖縄県那覇市松尾2丁目10-1",
    "mapCode": "33 157 264*54",
    "defaultDurationMinutes": 60,
    "tags": [
      "全新改建空調館",
      "七彩熱帶鮮魚",
      "2F食堂代客料理",
      "國際通平和通內"
    ],
    "desc": "沖繩人的廚房！2023 年全新落成現代化空調市場，匯聚繽紛熱帶鮮魚、阿古豬肉攤與 2F 食堂。",
    "generation": {
      "senior": {
        "walkingLoad": "室內空調寬敞動線 (<700步，備有電梯與無障礙廁所)",
        "walkingScore": "green",
        "seatingRest": "2023 年全新重建落成！全棟冷氣恆溫、電梯與手扶梯齊全，2F 美食食堂區設有寬敞座椅",
        "foodHighlights": "現煮夜光貝與熱炒海菜、阿古豬肉羹湯、沖繩風花生豆腐、溫熱沙翁甜甜圈（開口笑）",
        "cultureShopping": "近距離認識沖繩特有的彩色鮮魚、阿古豬肉攤、海葡萄與島嶼醃菜文化",
        "keyTip": "改建後地板乾燥明亮、動線寬大且設有電梯，完全擺脫老市場擁擠陰暗感，長輩逛起來舒適新奇"
      },
      "young": {
        "photoSpot": "七彩繽紛的南洋熱帶鮮魚攤、沖繩阿古豬特色招牌、1樓挑魚2樓現炒體驗",
        "trendyFood": "一樓現挑「夜光貝、龍蝦或沖繩魚類」由二樓食堂代客烹調（持上げ系統）、道地豬腳與苦瓜炒豆腐",
        "shoppingNightlife": "市場周邊窄巷藏有多家百年點心與咖啡小店、步出市場即達平和通",
        "vibe": "在地庶民美食博物館、鮮活熱鬧、體驗沖繩食文化核心",
        "keyTip": "就在國際通步行轉入的平和通內，無須重新取車；附近也有高人氣肉蛋飯糰與田舍巷弄美食"
      },
      "harmony": {
        "score": 9.7,
        "advice": "全新落成的牧志公設市場兼具懷舊市集人情味與現代商場無障礙環境！1F 逛攤位看奇魚、2F 吹冷氣坐著吃小點喝茶，老少咸宜。",
        "splitMeetingPoint": "第一牧志公設市場 1F 中央手扶梯入口"
      }
    }
  },
  {
    "id": "spot-shabu-nakama",
    "image": "images/spots/spot-shabu-nakama.jpg",
    "imageFallback": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8_Naha_%E5%AE%89%E9%87%8C%E5%AE%B6_Asatoya_ShabuShabu_Hotpot_Restaurant_%E5%AE%89%E9%87%8C1%E4%B8%81%E7%9B%AE_3%E2%88%9213_MK_February_2026_N13P_110.jpg/960px-JP_%E6%B2%96%E7%B9%A9_Okinawa_%E9%82%A3%E9%9C%B8_Naha_%E5%AE%89%E9%87%8C%E5%AE%B6_Asatoya_ShabuShabu_Hotpot_Restaurant_%E5%AE%89%E9%87%8C1%E4%B8%81%E7%9B%AE_3%E2%88%9213_MK_February_2026_N13P_110.jpg",
    "imageCaption": "沖繩那霸極品阿古豬與和牛涮涮鍋（島しゃぶしゃぶ）豐盛上桌實景",
    "name": "Shima Shabu-shabu NAKAMA",
    "nameZh": "島しゃぶしゃぶ NAKAMA 國際通本店（已確定預約 12/15 13:00 · 8位）",
    "nameJa": "島しゃぶしゃぶ NAKAMA 国際通り店",
    "category": "food",
    "categoryLabel": "沖繩阿古豬涮涮鍋",
    "icon": "🍲",
    "lat": 26.214323,
    "lng": 127.681957,
    "address": "沖縄県那覇市久茂地3-3-1 ニューサンパルコビル B1F",
    "mapCode": "33 157 211*14",
    "googleQuery": "島しゃぶしゃぶ NAKAMA 国際通り",
    "defaultDurationMinutes": 90,
    "tags": [
      "✅已確定預約 12/15 13:00",
      "8位（大人7·小孩1）",
      "已備註8個月寶寶座敷席",
      "電話 098-917-1529"
    ],
    "desc": "✅ 已確定預約：2026/12/15（週二）13:00・共 8 位（大人 7 位、小孩 1 位）！位於國際通縣廳北口旁（電話 098-917-1529 · 官網 shabushabu-nakama.com · 11:30–15:00 午間營業 L.O. 14:00），已備註 8 個月寶寶盼優先安排座敷席，清甜阿古豬與石垣牛涮涮鍋親子與長輩用餐極度舒適。",
    "generation": {
      "senior": {
        "walkingLoad": "平緩無障 (<250步)",
        "walkingScore": "green",
        "seatingRest": "備有寬敞座敷和室與掘式暖桌半個室、亦有舒適桌席；距 #01 縣民廣場＆#06 縣廳前停車場僅步行 1–3 分鐘",
        "foodHighlights": "嚴選沖繩純血阿古豬薄片清涮、昆布清湯暖胃零油膩、豐富島嶼新鮮時蔬盤，肉質嫩甜好咀嚼",
        "cultureShopping": "國際通核心久茂地位置，午餐吃飽可慢步逛平和通＆第一牧志公設市場",
        "keyTip": "清湯涮煮無燒烤油煙，長輩喝熱湯配軟嫩阿古豬極受歡迎；13:00 離峰時段入座更從容"
      },
      "young": {
        "photoSpot": "整盤排列如花朵般的沖繩阿古豬肉片＋石垣牛雪花、冒煙昆布鍋物特寫與 Orion 生啤酒乾杯",
        "trendyFood": "招牌沖繩縣產阿古豬五花／里肌涮涮鍋、石垣牛涮肉套餐、佐沖繩酸橘醬與雪鹽超銷魂",
        "shoppingNightlife": "樓上即是國際通西口鬧區，吃飽步行可續逛札幌藥妝、塩屋雪鹽與平和通拱廊",
        "vibe": "和風質感鍋物、避開尖峰優雅享用、親子友好",
        "keyTip": "午間最後點餐時間為 14:00（營業至 15:00），13:00 準時入場點完主鍋與加點剛剛好；換尿布與熱水調乳步行 1 分鐘對面即「Ryubo 百貨 7F/8F」"
      },
      "harmony": {
        "score": 9.8,
        "advice": "週二 13:00 錯開午餐尖峰最舒適！有兒童椅與半個室空間，長輩爽喝清甜熱湯吃軟嫩阿古豬，寶寶也可安心入座。",
        "splitMeetingPoint": "ニューサンパルコビル 1F 入口（縣廳北口交叉口旁）"
      }
    }
  }
];

// ============================================================================
// PRESET ITINERARIES (Curated Cross-Generation Templates)
// ============================================================================
const PRESET_ITINERARIES = {
  "official_5d": {
    "title": "官方推薦 5天4夜自駕經典",
    "subtitle": "依日本氣象廳最新預報調整之「方案 B」完整 36 個停留時刻，晴雨與美食公休零失誤",
    "badge": "官方精選",
    "days": [
      {
        "day": 1,
        "title": "首日啟程・北谷美國村漫遊・南城好市多採購",
        "startTime": "11:00",
        "spotIds": [
          "spot-toyota",
          "spot-depo-island-parking",
          "spot-american-village",
          "spot-ocean-tree",
          "spot-costco-nanjo",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "DFS 免稅・Main Place 豬排・Sports Depo・糸滿漁民食堂",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-dfs-okinawa",
          "spot-katsunoya",
          "spot-sports-depo",
          "spot-ocean-tree",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "達磨寺・首里 7-11・敘敘苑(12/14)・PARCO CITY 5H・小やじ阿古豬",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-seven-eleven-shuri",
          "spot-jojoen",
          "spot-parco-city",
          "spot-workman-plus",
          "spot-tonkatsu-koyaji",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "糸滿魚市場・波上宮・國際通＆NAKAMA(13:00)・牧志・瀨長島夕陽・MaxValu",
        "startTime": "08:45",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-naminoue-shrine",
          "spot-kokusai-dori",
          "spot-shabu-nakama",
          "spot-makishi-market",
          "spot-senagajima",
          "spot-maxvalu",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "道之驛小農・永旺免稅衝刺・通堂拉麵經典・還車返台",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-toyosaki-roadside",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "senior_3d": {
    "title": "40~60歲 熟齡舒活・海味祈福 5天4夜慢活全景",
    "subtitle": "低步數平緩動線、清雅鮮魚熱湯、心靈古剎祈福與海景休憩沙發，每日行車輕鬆無負擔",
    "badge": "40~60歲 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "機場接駁・潮崎舒活生鮮・海之樹海景歇息・好市多熱濃湯",
        "startTime": "11:00",
        "spotIds": [
          "spot-toyota",
          "spot-san-a-shiozaki",
          "spot-ocean-tree",
          "spot-costco-nanjo",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿產地鮮甜海鮮・iias海景沙發放鬆・光影水族館・漁民食堂時令煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "雙神社平緩參拜・波上宮求平安御守・國際通悠閒漫步・田舍軟骨沖繩麵・瀨長島落日海景",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-gokoku-shrine",
          "spot-naminoue-shrine",
          "spot-kokusai-dori",
          "spot-inaka-soba",
          "spot-senagajima",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺祈福・敘敘苑海景午間燒肉・PARCO CITY海景沙發漫步・勝乃家和風豬排・晚間休整",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-jojoen",
          "spot-parco-city",
          "spot-katsunoya",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "豐崎道之驛小農純黑糖・永旺免稅店・通堂清雅和風麵・豐田還車機場返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-toyosaki-roadside",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "young_3d": {
    "title": "25~35歲 潮流美拍・巨城爆買 5天4夜打卡全景",
    "subtitle": "IG神級懸崖海景、EIBUN炙燒文青麵、美國村煙火、PARCO CITY瘋買、小希臘夕陽客機與阿古豬居酒屋",
    "badge": "25~35歲 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "自駕首航・好市多派對採買・北谷美國村週末煙火首排",
        "startTime": "11:30",
        "spotIds": [
          "spot-toyota",
          "spot-costco-nanjo",
          "spot-ocean-tree",
          "spot-american-village",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿海膽焗烤龍蝦痛風早餐・DMM懸空玻璃水族館・美麗SUN海灘美拍・漁民食堂奶油煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-chura-sun-beach",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "波上宮海崖鳥居大景・DFS免稅精品・EIBUN炙燒五花肉文青麵・瀨長島純白飛機夕陽・MaxValu夜衝",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-naminoue-shrine",
          "spot-dfs-okinawa",
          "spot-eibun-soba",
          "spot-sports-depo",
          "spot-senagajima",
          "spot-maxvalu",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺紅不倒翁海量美拍・敘敘苑海景頂級燒肉・PARCO CITY 5小時瘋狂血拼・Workman Plus機能潮流・小やじ熟成阿古豬居酒屋",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-seven-eleven-shuri",
          "spot-jojoen",
          "spot-parco-city",
          "spot-workman-plus",
          "spot-tonkatsu-koyaji",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "國際通潮牌伴手禮衝刺・永旺免稅店・通堂濃厚男人麵・豐田還車順利返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-kokusai-dori",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "cross_2d": {
    "title": "跨世代雙贏全家歡樂 5天4夜黃金全景版",
    "subtitle": "精選長幼咸宜高分景點，美食、購物與海景祈福兼備，零磨擦共融自駕",
    "badge": "跨世代 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "首日啟程・潮崎生鮮採購・好市多熱食補給・北谷美國村海風漫步",
        "startTime": "11:00",
        "spotIds": [
          "spot-toyota",
          "spot-san-a-shiozaki",
          "spot-costco-nanjo",
          "spot-ocean-tree",
          "spot-american-village",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿現剖海鮮熱魚湯・iias海景觀景台・DMM光影水族館・漁民食堂招牌煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "雙神社平緩參拜・DFS精品免稅・國際通伴手禮・田舍軟骨沖繩麵・瀨長島純白落日",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-gokoku-shrine",
          "spot-naminoue-shrine",
          "spot-dfs-okinawa",
          "spot-kokusai-dori",
          "spot-inaka-soba",
          "spot-senagajima",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺祈願・敘敘苑海景頂級燒肉・PARCO CITY全海景沙發漫步購物・勝乃家日式炸豬排",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-jojoen",
          "spot-parco-city",
          "spot-katsunoya",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "豐崎道之驛特色名產・永旺購物中心免稅採買・通堂經典雙麵・豐田還車機場返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-toyosaki-roadside",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "senior_5d": {
    "title": "40~60歲 熟齡舒活・海味祈福 5天4夜慢活全景",
    "subtitle": "低步數平緩動線、清雅鮮魚熱湯、心靈古剎祈福與海景休憩沙發，每日行車輕鬆無負擔",
    "badge": "40~60歲 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "機場接駁・潮崎舒活生鮮・海之樹海景歇息・好市多熱濃湯",
        "startTime": "11:00",
        "spotIds": [
          "spot-toyota",
          "spot-san-a-shiozaki",
          "spot-ocean-tree",
          "spot-costco-nanjo",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿產地鮮甜海鮮・iias海景沙發放鬆・光影水族館・漁民食堂時令煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "雙神社平緩參拜・波上宮求平安御守・國際通悠閒漫步・田舍軟骨沖繩麵・瀨長島落日海景",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-gokoku-shrine",
          "spot-naminoue-shrine",
          "spot-kokusai-dori",
          "spot-inaka-soba",
          "spot-senagajima",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺祈福・敘敘苑海景午間燒肉・PARCO CITY海景沙發漫步・勝乃家和風豬排・晚間休整",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-jojoen",
          "spot-parco-city",
          "spot-katsunoya",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "豐崎道之驛小農純黑糖・永旺免稅店・通堂清雅和風麵・豐田還車機場返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-toyosaki-roadside",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "young_5d": {
    "title": "25~35歲 潮流美拍・巨城爆買 5天4夜打卡全景",
    "subtitle": "IG神級懸崖海景、EIBUN炙燒文青麵、美國村煙火、PARCO CITY瘋買、小希臘夕陽客機與阿古豬居酒屋",
    "badge": "25~35歲 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "自駕首航・好市多派對採買・北谷美國村週末煙火首排",
        "startTime": "11:30",
        "spotIds": [
          "spot-toyota",
          "spot-costco-nanjo",
          "spot-ocean-tree",
          "spot-american-village",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿海膽焗烤龍蝦痛風早餐・DMM懸空玻璃水族館・美麗SUN海灘美拍・漁民食堂奶油煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-chura-sun-beach",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "波上宮海崖鳥居大景・DFS免稅精品・EIBUN炙燒五花肉文青麵・瀨長島純白飛機夕陽・MaxValu夜衝",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-naminoue-shrine",
          "spot-dfs-okinawa",
          "spot-eibun-soba",
          "spot-sports-depo",
          "spot-senagajima",
          "spot-maxvalu",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺紅不倒翁海量美拍・敘敘苑海景頂級燒肉・PARCO CITY 5小時瘋狂血拼・Workman Plus機能潮流・小やじ熟成阿古豬居酒屋",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-seven-eleven-shuri",
          "spot-jojoen",
          "spot-parco-city",
          "spot-workman-plus",
          "spot-tonkatsu-koyaji",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "國際通潮牌伴手禮衝刺・永旺免稅店・通堂濃厚男人麵・豐田還車順利返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-kokusai-dori",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  },
  "cross_5d": {
    "title": "跨世代雙贏全家歡樂 5天4夜黃金全景版",
    "subtitle": "精選長幼咸宜高分景點，美食、購物與海景祈福兼備，零磨擦共融自駕",
    "badge": "跨世代 5天4夜",
    "days": [
      {
        "day": 1,
        "title": "首日啟程・潮崎生鮮採購・好市多熱食補給・北谷美國村海風漫步",
        "startTime": "11:00",
        "spotIds": [
          "spot-toyota",
          "spot-san-a-shiozaki",
          "spot-costco-nanjo",
          "spot-ocean-tree",
          "spot-american-village",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 2,
        "title": "糸滿現剖海鮮熱魚湯・iias海景觀景台・DMM光影水族館・漁民食堂招牌煎魚",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-itoman-fish",
          "spot-iias-toyosaki",
          "spot-dmm-aquarium",
          "spot-itoman-gyomin",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 3,
        "title": "雙神社平緩參拜・DFS精品免稅・國際通伴手禮・田舍軟骨沖繩麵・瀨長島純白落日",
        "startTime": "09:00",
        "spotIds": [
          "spot-ocean-tree",
          "spot-gokoku-shrine",
          "spot-naminoue-shrine",
          "spot-dfs-okinawa",
          "spot-kokusai-dori",
          "spot-inaka-soba",
          "spot-senagajima",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 4,
        "title": "達磨寺祈願・敘敘苑海景頂級燒肉・PARCO CITY全海景沙發漫步購物・勝乃家日式炸豬排",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-daruma-temple",
          "spot-jojoen",
          "spot-parco-city",
          "spot-katsunoya",
          "spot-ocean-tree"
        ]
      },
      {
        "day": 5,
        "title": "豐崎道之驛特色名產・永旺購物中心免稅採買・通堂經典雙麵・豐田還車機場返台",
        "startTime": "09:30",
        "spotIds": [
          "spot-ocean-tree",
          "spot-toyosaki-roadside",
          "spot-aeon-naha",
          "spot-tondo-ramen",
          "spot-toyota",
          "spot-naha-airport"
        ]
      }
    ]
  }
};

PRESET_ITINERARIES.senior_5d = PRESET_ITINERARIES.senior_3d;
PRESET_ITINERARIES.young_5d = PRESET_ITINERARIES.young_3d;
PRESET_ITINERARIES.cross_5d = PRESET_ITINERARIES.cross_2d;

// ============================================================================
// CROSS-GENERATION ROAD TRIP TRAVEL GUIDELINES
// ============================================================================
const CROSS_GEN_GUIDELINES = {
  "title": "40~60歲 × 25~35歲 跨世代自駕共融寶典",
  "subtitle": "解決世代旅遊痛點，讓長輩舒心、年輕人盡興的5大黃金相處法則",
  "rules": [
    {
      "id": "cg-1",
      "title": "⏰ 作息折衷律：晨間9點啟程，午間安排室內空調休整",
      "desc": "長輩通常清晨6-7點即醒，年輕人習慣晚起。約定統一『每日 08:45-09:00 出發』，長輩可先在Villa露台泡茶看海報紙，年輕人充飽睡眠。每日 12:30-14:30 正午時分安排在室內大商場（如PARCO CITY、iias）或景觀餐廳享用午餐，避開高溫紫外線並提供長輩午間小憩。"
    },
    {
      "id": "cg-2",
      "title": "🚻 90分鐘如廁停靠律：自駕逢休息站必停，絕不憋尿",
      "desc": "自駕行程每行駛 60 至 90 分鐘，主動靠站（便利商店、道之驛、超市或景點洗手間）。不需特別問『要不要上廁所』，直接停車宣布『下車活動伸展5分鐘，順便上洗手間』，長輩體面無心理負擔，也能避免長途久坐腿部水腫僵硬。"
    },
    {
      "id": "cg-3",
      "title": "🍜 餐飲雙軌制：選有清爽熱湯又有濃郁肉食的特色名店",
      "desc": "40~60歲忌諱油膩死鹹，偏愛新鮮清甜、軟嫩易咀嚼與溫熱湯品；25~35歲熱愛打卡炙燒、厚切肉食與濃郁香氣。本行程嚴選之『琉球新麵 通堂（男人麵濃豚骨 vs 女人麵清鹽雞湯）』、『糸滿魚市場（焗烤龍蝦 vs 現剖生魚片鮮魚湯）』、『敘敘苑午間海景燒肉』與『EIBUN文青沖繩麵』完美兼顧雙重口味！"
    },
    {
      "id": "cg-4",
      "title": "🛍️ 分流放風不走散：大商場約定會合點，不強求全程綁在一起",
      "desc": "在巨型商城（如PARCO CITY、AEON、DFS），切忌強迫全家跟著同一步調逛。抵達時立即約定『2F面海觀景沙發區或星巴克』為基地，約定90分鐘後碰面。長輩吹海風看海喝茶聊八卦，年輕人快步血拼潮流服飾與免稅品，彼此自由且互不埋怨等待。"
    },
    {
      "id": "cg-5",
      "title": "📸 拍照互相尊重：主動為長輩留影，保留年輕人3分鐘打卡空檔",
      "desc": "在波上宮、美國村、瀨長島等絕景，年輕人主動引導長輩站在光線柔和角度拍攝精神抖擻的紀念照與全家福；長輩也包容年輕人拍攝短影音與網美打卡照。多拍合照、隨時在車上AirDrop分享照片，全家共同創造跨世代珍貴回憶！"
    }
  ]
};

// ============================================================================
// OKINAWA SHOPPING WISHLIST & ITINERARY SPOT MAPPING (24 Curated Drive Photos)
// ============================================================================
const SHOPPING_SPOT_GUIDES = [
  {
    "spotId": "spot-katsunoya",
    "day": 2,
    "time": "12:05",
    "title": "SAN-A 那霸 Main Place（Day 2 吃豬排＋全沖繩唯一 Cosme Kitchen）",
    "subStores": "1F Cosme Kitchen（全沖繩唯一有機美妝店） · SAN-A 超市 · 藥妝區",
    "mapCode": "33 188 560*22",
    "filterGroup": "d2",
    "summary": "Day 2 雨天逛新都心主角！吃かつ乃屋炸豬排時順逛全沖繩唯一 1F「Cosme Kitchen」，可提前入手 SNIDEL BEAUTY 與藥妝零食！",
    "primaryItemIds": [],
    "alsoAvailableIds": [
      "shop-15",
      "shop-16",
      "shop-17",
      "shop-18",
      "shop-19",
      "shop-20",
      "shop-10",
      "shop-11",
      "shop-12",
      "shop-25",
      "shop-26"
    ]
  },
  {
    "spotId": "spot-sports-depo",
    "day": 2,
    "time": "14:05",
    "title": "Sports Depo 天久店（天久樂市露營香料專區）",
    "subStores": "Sports Depo 露營戶外區 · 同商場 UNIQLO 天久樂市店",
    "mapCode": "33 218 074*74",
    "filterGroup": "d2",
    "summary": "大型戶外用品賣場的露營香料貨架極齊全！除了堀西經典款，也很容易挖到頂級白松露金瓶與沖繩限定香檬版；同商場順逛 UNIQLO。",
    "primaryItemIds": [
      "shop-08",
      "shop-09"
    ],
    "alsoAvailableIds": [
      "shop-24"
    ]
  },
  {
    "spotId": "spot-seven-eleven-shuri",
    "day": 3,
    "time": "10:30",
    "title": "7-Eleven 首里城下町JA沖繩店（7-11 限定）",
    "subStores": "7-ELEVEN 甜點零食架 & 現煮咖啡奶茶櫃台",
    "mapCode": "33 161 685*00",
    "filterGroup": "d3",
    "summary": "必買行程筆記提到的鮮奶茶，並直接在 7-11 零食架掃貨限定款「砂糖樹夾心餅乾・楓糖布蕾口味（3入輕巧袋）」！",
    "primaryItemIds": [
      "shop-13"
    ],
    "alsoAvailableIds": [
      "shop-26"
    ]
  },
  {
    "spotId": "spot-parco-city",
    "day": 3,
    "time": "12:20",
    "title": "SAN-A 浦添西海岸 PARCO CITY（Day 3 週一低人潮 5 小時血拼）",
    "subStores": "2F Fruit GATHERING · Loft · UNIQLO 旗艦店 · 藥妝專櫃 · 1F 食品館",
    "mapCode": "33 339 024*42",
    "filterGroup": "d3",
    "summary": "美妝控與服飾控主戰場！SNIDEL BEAUTY 請直接衝 2F「Fruit GATHERING」選品店；Biodance 眼膜與各款開架彩妝在 Loft / 藥妝區一次試色購足。",
    "primaryItemIds": [
      "shop-15",
      "shop-16",
      "shop-17",
      "shop-18",
      "shop-19",
      "shop-20",
      "shop-24"
    ],
    "alsoAvailableIds": [
      "shop-08",
      "shop-10",
      "shop-11",
      "shop-12",
      "shop-25",
      "shop-26"
    ]
  },
  {
    "spotId": "spot-kokusai-dori",
    "day": 4,
    "time": "11:35",
    "title": "那霸國際通商店街（Day 4 週二不封街・NAKAMA 餐前藥妝伴手禮掃貨）",
    "subStores": "塩屋 國際通店 · わしたショップ · 札幌藥妝 サツドラ 國際通店 · 松本清 / 大國藥妝 / 唐吉訶德",
    "mapCode": "33 157 382*41",
    "filterGroup": "d4",
    "summary": "週二平日無封街管制且就在 13:00 NAKAMA 涮涮鍋步行 1–3 分鐘圈！先買札幌藥妝 8VC／津村藥湯／足跟滾珠、塩屋雪鹽與南風堂蝦餅放回車上，牧志散步再收邊銀辣油。",
    "primaryItemIds": [
      "shop-01",
      "shop-02",
      "shop-03",
      "shop-04",
      "shop-05",
      "shop-06",
      "shop-07",
      "shop-21",
      "shop-22",
      "shop-23",
      "shop-25"
    ],
    "alsoAvailableIds": [
      "shop-08",
      "shop-16",
      "shop-17",
      "shop-18",
      "shop-19",
      "shop-20"
    ]
  },
  {
    "spotId": "spot-maxvalu",
    "day": 4,
    "time": "18:05",
    "title": "MaxValu 豐見城店（24H 大型生活超市）",
    "subStores": "永旺 MaxValu 生鮮／乾貨調味料／飲品貨架",
    "mapCode": "33 034 656*33",
    "filterGroup": "d4",
    "summary": "離民宿車程僅十餘分鐘的超級補貨站！集中掃貨日本主婦神級調味料（Daisho、桃屋蒜片、塩部長、KEWPIE 煙燻美乃滋）、抹茶系列零食與 Ginbis 雙重巧克力迷你蘆筍餅。",
    "primaryItemIds": [
      "shop-10",
      "shop-11",
      "shop-12",
      "shop-26"
    ],
    "alsoAvailableIds": [
      "shop-07",
      "shop-23"
    ]
  },
  {
    "spotId": "spot-toyosaki-roadside",
    "day": 5,
    "time": "10:08",
    "title": "道之驛 豐崎（小農名產 × 旁 iias 豐崎札幌藥妝備援）",
    "subStores": "菜々色畑特產區 · 旁 3 分鐘可達 iias 豐崎（內有札幌藥妝）",
    "mapCode": "232 544 195*55",
    "filterGroup": "d5",
    "summary": "退房後最後採買沖繩限定香檬調味料、辣油與伴手禮的好地方；若 8VC 維他命 C 想加碼補貨，緊鄰的 iias 豐崎內也設有札幌藥妝。",
    "primaryItemIds": [],
    "alsoAvailableIds": [
      "shop-04",
      "shop-05",
      "shop-06",
      "shop-08",
      "shop-21"
    ]
  },
  {
    "spotId": "spot-aeon-naha",
    "day": 5,
    "time": "11:20",
    "title": "永旺 那霸店 AEON（免稅一站最終補齊）",
    "subStores": "B1 大型超市 · 1F 沖繩名產伴手禮街 · 藥妝區 · UNIQLO",
    "mapCode": "33 095 154*14",
    "filterGroup": "d5",
    "summary": "還車前 3 小時黃金最後衝刺！B1 超市補買 6 款神級調味料、抹茶餅乾與明治黑糖豆，1F 伴手禮區與藥妝區集中湊滿 ¥5,000（未稅）一次辦退稅。",
    "primaryItemIds": [],
    "alsoAvailableIds": [
      "shop-01",
      "shop-02",
      "shop-03",
      "shop-06",
      "shop-07",
      "shop-10",
      "shop-11",
      "shop-12",
      "shop-16",
      "shop-17",
      "shop-18",
      "shop-19",
      "shop-20",
      "shop-22",
      "shop-23",
      "shop-24",
      "shop-25",
      "shop-26"
    ]
  },
  {
    "spotId": "spot-naha-airport",
    "day": 5,
    "time": "16:50",
    "title": "那霸機場 國際線／國內線連通伴手禮店（登機前最後補貨）",
    "subStores": "機場伴手禮專櫃（鹽屋、南風堂、土產店） · 管制區免稅店",
    "mapCode": "33 123 279*00",
    "filterGroup": "d5",
    "summary": "入關前還可最後補買雪鹽夾心餅、雪鹽費南雪、南風堂蝦餅等常溫盒裝禮盒；提醒：瓶裝辣椒油／調味液務必於託運前放入大行李箱。",
    "primaryItemIds": [],
    "alsoAvailableIds": [
      "shop-01",
      "shop-02",
      "shop-03",
      "shop-04",
      "shop-05",
      "shop-06",
      "shop-07"
    ]
  },
  {
    "spotId": "spot-familymart-any",
    "day": 0,
    "time": "沿途",
    "title": "日本全家便利商店 FamilyMart（自駕沿途隨時進店）",
    "subStores": "沖縄各地 FamilyMart 門市（Famimaru 紫標零食區）",
    "mapCode": "沿途 Google 搜尋",
    "filterGroup": "anytime",
    "summary": "沖繩全家密度極高，自駕途中看到綠色招牌即可進去買這款大推的 7 種綜合海鮮仙貝當車上零嘴或晚間下酒菜！",
    "primaryItemIds": [
      "shop-14"
    ],
    "alsoAvailableIds": [
      "shop-26"
    ]
  }
];

const SHOPPING_WISHLIST_DATA = [
  {
    "id": "shop-01",
    "name": "宮古島雪鹽系列必買 TOP 4",
    "nameJa": "宮古島の雪塩菓子（ふぃなん・さんど・たると・バナナケーキ）",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-01-yukishio-top4.jpg",
    "priceHint": "伴手禮人氣榜",
    "highlight": "雪鹽費南雪（熱銷第1）、雪鹽夾心餅（第2）、雪鹽奶香塔、古宇利島香蕉黑糖蛋糕；藍色包裝極具辨識度，送禮自用首選。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通「塩屋／雪鹽菓房」貨量最齊",
    "backupStops": [
      "Day 5 AEON 那霸店",
      "Day 5 那霸機場"
    ],
    "luggageNote": "盒裝餅乾可手提登機或託運"
  },
  {
    "id": "shop-02",
    "name": "塩屋 雪鹽白巧克力夾心餅乾",
    "nameJa": "雪塩さんど（塩ホワイトチョコレート味）",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-02-yukishio-sando.jpg",
    "priceHint": "熱銷 TOP 2",
    "highlight": "玉米脆片混入微鹹雪鹽與白巧克力內餡，酥脆鬆餅餅乾外層包裹鹹甜層次感，冰過更好吃！",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通「塩屋」或伴手禮店（獨立小包裝）",
    "backupStops": [
      "Day 5 AEON 那霸店",
      "Day 5 那霸機場"
    ],
    "luggageNote": "獨立包裝適合分送辦公室親友"
  },
  {
    "id": "shop-03",
    "name": "宮古島雪鹽 濃黑巧克力酥",
    "nameJa": "雪塩クランチ 濃黑巧克力酥",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-03-yukishio-crunch.jpg",
    "priceHint": "微苦不膩大人味",
    "highlight": "濃郁微苦黑巧克力米果拌入宮古島淡雪鹽粒，脆口涮嘴又不死甜，長輩也很買單。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通「塩屋／雪鹽專賣店」",
    "backupStops": [
      "Day 5 AEON 那霸店",
      "Day 5 那霸機場"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-04",
    "name": "宮古島雪鹽 × 沖繩香檬調味鹽",
    "nameJa": "シークワーサー塩（Citrus Depressa Salt）",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-04-yukishio-shikuwasa-salt.jpg",
    "priceHint": "玻璃小罐裝",
    "highlight": "使用宮古島雪鹽搭配沖繩縣產扁實檸檬（香檬）果汁粉，烤雞腿、煎魚或炸雞撒上一點瞬間充滿沖繩果香！",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通「塩屋（還有超多口味試吃）」",
    "backupStops": [
      "Day 5 道之驛 豐崎",
      "Day 5 那霸機場"
    ],
    "luggageNote": "玻璃瓶建議用衣物包裹放託運行李"
  },
  {
    "id": "shop-05",
    "name": "邊銀食堂 石垣島辣椒油／特辣／大蒜油",
    "nameJa": "辺銀食堂 石垣島ラー油（通常・激辛・にんにく油）",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-05-pengin-rayu.jpg",
    "priceHint": "傳奇必買辣油",
    "highlight": "石垣島發跡的超人氣神級調味油！原味香麻、激辛過癮、大蒜油拌麵炒菜極香，看到原價架上有貨別猶豫直接帶。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通「わしたショップ 沖繩縣物產店 / 伴手禮店」",
    "backupStops": [
      "Day 5 道之驛 豐崎",
      "Day 5 那霸機場"
    ],
    "luggageNote": "液體油脂類超過 100ml 務必託運，需防漏封袋"
  },
  {
    "id": "shop-06",
    "name": "南風堂 沖繩島辣椒蝦餅",
    "nameJa": "南風堂 島とうがらしえびせんべい",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-06-nanpudo-shrimp.jpg",
    "priceHint": "5星必買仙貝",
    "highlight": "香濃蝦味結合沖繩島唐辛子的微辣後勁，酥脆到停不下來，是配啤酒和當辦公室伴手禮的不敗第一名。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通各伴手禮店（有大盒 30 片裝）",
    "backupStops": [
      "Day 5 AEON 那霸店",
      "Day 5 那霸機場"
    ],
    "luggageNote": "袋裝/盒裝皆體積輕巧耐壓"
  },
  {
    "id": "shop-07",
    "name": "meiji 沖繩黑糖夏威夷豆巧克力",
    "nameJa": "明治 マカダミア 沖縄黒糖（期間限定）",
    "category": "souvenir",
    "categoryLabel": "沖繩伴手禮",
    "image": "images/shopping/shop-07-meiji-kokutou-macadamia.jpg",
    "priceHint": "沖繩期間限定",
    "highlight": "23% 沖繩黑糖焦香融入手炒夏威夷果仁，外層絲滑濃醇、尾韻帶迷人黑糖香，比經典原味更有地區限定特色。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通唐吉訶德 / 伴手禮店",
    "backupStops": [
      "Day 4 MaxValu 超市",
      "Day 5 AEON B1／那霸機場"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-08",
    "name": "堀西 ほりにし 沖繩限定香檬香料",
    "nameJa": "アウトドアスパイス ほりにし（沖縄限定 シークワーサー）",
    "category": "seasoning",
    "categoryLabel": "調味料香料",
    "image": "images/shopping/shop-08-horinishi-shikuwasa.jpg",
    "priceHint": "沖繩限定紅標",
    "highlight": "日本人露營料理界王者「堀西」推出的沖繩地區限定風味！融合香檬清爽酸香與 20 多種辛香料，煎雞肉牛排超神。",
    "primarySpotId": "spot-sports-depo",
    "primaryDay": 2,
    "primaryStoreHint": "Day 2「Sports Depo 天久店」露營香料區最易尋獲",
    "backupStops": [
      "Day 4 國際通土產店",
      "Day 3 PARCO CITY",
      "Day 5 道之驛 豐崎"
    ],
    "luggageNote": "玻璃瓶注意防撞包裹後託運"
  },
  {
    "id": "shop-09",
    "name": "堀西 ほりにし 頂級白松露萬用鹽（金瓶）",
    "nameJa": "アウトドアスパイス ほりにし プレミアム（白トリュフ）",
    "category": "seasoning",
    "categoryLabel": "調味料香料",
    "image": "images/shopping/shop-09-horinishi-truffle.jpg",
    "priceHint": "奢華白松露金瓶",
    "highlight": "網友大推炒麵、炒飯、炸薯條或沙拉撒一點就升天！白松露香氣濃厚迷人，配溫熱煎蛋或牛排簡直餐廳級美味。",
    "primarySpotId": "spot-sports-depo",
    "primaryDay": 2,
    "primaryStoreHint": "Day 2「Sports Depo 天久店」露營區（金瓶比超市常見）",
    "backupStops": [
      "Day 3 PARCO CITY",
      "大型超市進口調味料架"
    ],
    "luggageNote": "瓶裝香料建議放入託運"
  },
  {
    "id": "shop-10",
    "name": "日本主婦瘋傳 6 款神級調味料",
    "nameJa": "Daisho胡椒鹽 · 桃屋蒜醬/炸蒜片 · 茅乃舍青柚子胡椒 · 堀西 · 塩部長 · KEWPIE煙燻美乃滋",
    "category": "seasoning",
    "categoryLabel": "調味料香料",
    "image": "images/shopping/shop-10-jp-seasonings-6.jpg",
    "priceHint": "超市必搬廚神組",
    "highlight": "包含：1. Daisho 胡椒鹽、2. 桃屋碎蒜與奶油炸蒜片、3. 茅乃舍青柚子胡椒醬、4. 堀西萬用料、5. 塩部長塩昆布、6. KEWPIE 煙燻/辣味美乃滋。",
    "primarySpotId": "spot-maxvalu",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4「MaxValu 豐見城店」一次搜括（註：茅乃舍若超市無售可另留意百貨專櫃）",
    "backupStops": [
      "Day 3 PARCO CITY 1F／Main Place 超市",
      "Day 5 AEON B1 超市"
    ],
    "luggageNote": "美乃滋、玻璃罐桃屋蒜醬與柚子胡椒超過 100ml 需託運"
  },
  {
    "id": "shop-11",
    "name": "AGF Blendy Café Latory 濃厚抹茶拿鐵",
    "nameJa": "ブレンディ カフェラトリー 濃厚抹茶ラテ（6+1本入）",
    "category": "snack",
    "categoryLabel": "超市超商零食",
    "image": "images/shopping/shop-11-agf-matcha-latte.jpg",
    "priceHint": "獨立包裝好攜帶",
    "highlight": "10 週年增量包（6+1入），單支獨立包裝！熱水一沖就有綿密奶泡與濃醇宇治抹茶香，放飯店或帶回辦公室泡最療癒。",
    "primarySpotId": "spot-maxvalu",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4「MaxValu 豐見城店」咖啡茶飲貨架",
    "backupStops": [
      "Day 3 PARCO CITY / Main Place 超市",
      "Day 5 AEON B1"
    ],
    "luggageNote": "盒裝輕巧不占重"
  },
  {
    "id": "shop-12",
    "name": "meiji 濃厚抹茶巧克力夾心餅乾",
    "nameJa": "明治 濃いちょこれえと 濃厚抹茶チョコサンド",
    "category": "snack",
    "categoryLabel": "超市超商零食",
    "image": "images/shopping/shop-12-meiji-rich-matcha.jpg",
    "priceHint": "苦味抹茶天花板",
    "highlight": "外層黑巧克力餅乾酥脆，中間夾入超厚一層 51% 濃抹茶夾心，茶苦甘韻濃到不死甜！看到貨架上有請多拿幾盒。",
    "primarySpotId": "spot-maxvalu",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4「MaxValu 豐見城店」巧克力零食架",
    "backupStops": [
      "Day 2 Main Place 超市",
      "Day 5 AEON B1 超市"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-13",
    "name": "砂糖樹夾心餅乾 7-11 限定楓糖布蕾",
    "nameJa": "シュガーバターの木 メープルブリュレ（3個入）",
    "category": "snack",
    "categoryLabel": "超市超商零食",
    "image": "images/shopping/shop-13-sugar-butter-tree-711.jpg",
    "priceHint": "7-Eleven 通路限定",
    "highlight": "焦糖脆穀麥餅乾夾入濃郁楓糖白巧克力，甜香酥脆！3 片輕巧隨手包為日本 7-Eleven 限定販售，適合多買幾包分吃。",
    "primarySpotId": "spot-seven-eleven-shuri",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3「7-Eleven 首里城下町JA沖繩店」（買鮮奶茶順手掃貨）",
    "backupStops": [
      "全沖繩各地 7-Eleven 門市"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-14",
    "name": "日本全家 FamilyMart 7種綜合海鮮仙貝",
    "nameJa": "ファミマル 7種の海鮮ミックスせんべい（58g）",
    "category": "snack",
    "categoryLabel": "超市超商零食",
    "image": "images/shopping/shop-14-famima-seafood-mix.jpg",
    "priceHint": "Famimaru 三角包",
    "highlight": "日本全家招牌零嘴！一包集結蝦餅、花枝脆片等多達 7 種海味仙貝，鹹香脆口越嚼越香，車上解饞或晚上配酒超對味。",
    "primarySpotId": "spot-familymart-any",
    "primaryDay": 0,
    "primaryStoreHint": "自駕沿途任一間「日本全家 FamilyMart」（認明三角橘粉袋）",
    "backupStops": [
      "每日回 Ocean Tree 路上經全家都可補貨"
    ],
    "luggageNote": "膨化袋裝體積稍大，建議先吃或注意防壓"
  },
  {
    "id": "shop-15",
    "name": "SNIDEL BEAUTY 眼頰盤 #04 & 六色眼影盤 #01",
    "nameJa": "スナイデル ビューティ フェイススタイリスト #04 & アイデザイナー #01",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-15-snidel-palettes.jpg",
    "priceHint": "日系高級微閃",
    "highlight": "日系化妝師愛用品！右圖#04粉調眼頰盤一盤搞定修容腮紅眼影，#01六色眼影盤粉質顏色溫柔細膩、鐵片見底的真愛推薦。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY 2F「Fruit GATHERING」選品專櫃有售",
    "backupStops": [
      "Day 2 那霸 Main Place 1F「Cosme Kitchen」備援"
    ],
    "luggageNote": "粉餅眼影盤建議隨身攜帶防摔"
  },
  {
    "id": "shop-16",
    "name": "Biodance 膠原蛋白眼膜（60枚入）",
    "nameJa": "バイオダンス コラーゲンアイパッチ（60枚）",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-16-biodance-eyepatch.jpg",
    "priceHint": "約 ¥2,400 (免稅價更優)",
    "highlight": "台灣不易入手的超紅膠原蛋白凝膠眼膜！針對眼周乾燥集中修護，60 枚大容量折合台幣僅約四百多元，CP 值爆表。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY（Loft / 藥妝專區）集中選購並免稅",
    "backupStops": [
      "Day 4 國際通藥妝/唐吉訶德",
      "Day 2 Main Place",
      "Day 5 AEON"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-17",
    "name": "CEZANNE 持久潤澤唇膏（金管／水光）",
    "nameJa": "セザンヌ 持久潤澤ティントリップ・ウォータリーティントリップ",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-17-cezanne-tint-lip.jpg",
    "priceHint": "約 ¥693～¥748",
    "highlight": "日本藥妝架上搶手開架唇釉＆唇膏！保濕不顯唇紋又平價包色無壓力，#101 / #201 / #01 無花果棕都是必試熱門色。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY 藥妝＆Loft 架位色彩最齊全",
    "backupStops": [
      "Day 4 國際通松本清／札幌藥妝",
      "Day 5 AEON 藥妝區"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-18",
    "name": "CEZANNE 持久護色潤唇膏（方管 #01 / #05）",
    "nameJa": "セザンヌ リップカラーシールド（01 フィグブラウン・05 アンティークローズ）",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-18-cezanne-lip-shield.jpg",
    "priceHint": "Threads 爆紅神唇膏",
    "highlight": "網友大讚「比專櫃還好用」！兼顧護唇水潤膜感與高飽和顯白發色，必搶色號：#01 無花果棕、#05 復古玫瑰，經常缺貨遇到即拿！",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY 美妝區優先找 #01 與 #05",
    "backupStops": [
      "Day 4 國際通大型藥妝（進店就可先巡架）",
      "Day 5 AEON"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-19",
    "name": "CANMAKE 狙擊手極細捲翹睫毛膏",
    "nameJa": "キャンメイク カールスナイパーマスカラ（01黑・02自然棕）",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-19-canmake-mascara.jpg",
    "priceHint": "下睫毛神器",
    "highlight": "極細弧形刷頭專攻下睫毛「無中生有」！抗暈染定型持久不塌，01 俐落黑、02 溫柔自然棕兩色都非常值得帶。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY 藥妝＆美妝專櫃",
    "backupStops": [
      "Day 4 國際通藥妝店",
      "Day 5 AEON 那霸店"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-20",
    "name": "Love Liner 極細防水眼線液筆",
    "nameJa": "ラブ・ライナー リキッドアイライナー",
    "category": "cosmetics",
    "categoryLabel": "美妝保養",
    "image": "images/shopping/shop-20-loveliner-eyeliner.jpg",
    "priceHint": "低飽和溫柔色多",
    "highlight": "金屬筆身配重超穩、新手也能一筆滑順不手抖！低飽和茶棕、摩卡與粉棕調顏色多樣，抗暈持久一整天。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY Loft / 美妝店色號最全",
    "backupStops": [
      "Day 4 國際通藥妝店",
      "Day 5 AEON 那霸店"
    ],
    "luggageNote": ""
  },
  {
    "id": "shop-21",
    "name": "8VC 高濃度維他命 C（2200mg 金獎）",
    "nameJa": "8VC プレミアムアワード受賞 ビタミンC 2200mg（サツドラ推薦）",
    "category": "health",
    "categoryLabel": "藥妝保健與服飾",
    "image": "images/shopping/shop-21-8vc-vitaminc.jpg",
    "priceHint": "札幌藥妝貨架重點",
    "highlight": "醫師＆藥學博士監修的 2200mg 高濃度維他命 C！照片可見標價牌為「サツドラ（札幌藥妝）」，沖繩買這盒建議鎖定札幌藥妝門市。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通入口處「札幌藥妝 サツドラ 國際通店」（11:00-22:00）",
    "backupStops": [
      "Day 5 道之驛豐崎旁 3 分鐘「iias 豐崎店 / Ashibinaa 札幌藥妝」"
    ],
    "luggageNote": "註：北谷美國村分店已結束營業，請改至國際通或豐崎店購買"
  },
  {
    "id": "shop-22",
    "name": "小林製藥 扁桃腺消腫止痛顆粒 ハレナース",
    "nameJa": "小林製薬 ハレナース（第3類医薬品・9包）",
    "category": "health",
    "categoryLabel": "藥妝保健與服飾",
    "image": "images/shopping/shop-22-harenasu-throat.jpg",
    "priceHint": "免配水冷感直攻患部",
    "highlight": "喉嚨發炎腫痛救急常備藥！冷感細粉顆粒免配開水即可溶化直達患部舒緩疼痛，第 3 類醫藥品各大藥妝都能免稅湊單。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通（札幌藥妝／松本清／大國藥妝）",
    "backupStops": [
      "Day 3 PARCO / Main Place 藥妝",
      "Day 5 AEON 藥妝區"
    ],
    "luggageNote": "日本藥品依台灣海關規範每種至多 12 盒、總數限額內"
  },
  {
    "id": "shop-23",
    "name": "津村藥湯 100% 天然生藥入浴液",
    "nameJa": "ツムラのくすり湯 バスハーブ（約65回分）",
    "category": "health",
    "categoryLabel": "藥妝保健與服飾",
    "image": "images/shopping/shop-23-tsumura-bathherb.jpg",
    "priceHint": "冬日暖身泡湯神物",
    "highlight": "漢方藥廠津村出品！100% 天然生藥萃取，針對冬日手腳冰冷（冷え症）、肩頸僵硬與肌膚乾燥效果超有感，長輩也會大愛。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通藥妝店／唐吉訶德（65回分大瓶或補充包）",
    "backupStops": [
      "Day 4 MaxValu 生活區",
      "Day 5 AEON 那霸店"
    ],
    "luggageNote": "液體大瓶重約 650ml，務必放入託運行李並袋裝防漏"
  },
  {
    "id": "shop-24",
    "name": "UNIQLO 磨毛針織寬褲（486984）",
    "nameJa": "ブラッシュドジャージーワイドパンツ（商品番号：486984 · 31 BEIGE · ¥4,990）",
    "category": "health",
    "categoryLabel": "藥妝保健與服飾",
    "image": "images/shopping/shop-24-uniqlo-wide-pants.jpg",
    "priceHint": "¥4,990（滿額可退稅）",
    "highlight": "超顯瘦垂墜感保暖磨毛寬褲！指定色號：31 BEIGE（奶茶米）與深灰；小個子友善、穿起來舒服到令人感動的 12 月冬季實穿款。",
    "primarySpotId": "spot-parco-city",
    "primaryDay": 3,
    "primaryStoreHint": "Day 3 PARCO CITY「UNIQLO 旗艦店」款式最齊全（可免稅）",
    "backupStops": [
      "Day 2 天久樂市 UNIQLO（Sports Depo 旁）",
      "Day 5 AEON 那霸店"
    ],
    "luggageNote": "提醒：XS (156cm) 日本門市多為網路限定尺碼，店內先試 S 確定長度與腰圍"
  },
  {
    "id": "shop-25",
    "name": "Nature Conc 藥用足跟修護滾珠精華（直塗式）",
    "nameJa": "ネイチャーコンク 薬用フットケアローション 40mL（直塗りタイプ）",
    "category": "health",
    "categoryLabel": "藥妝＆服飾",
    "image": "images/shopping/shop-25-nature-conc-footcare.jpg",
    "priceHint": "約 ¥880–¥1,100（40mL／約3.5個月分）",
    "highlight": "含尿素＋甘草酸二鉀＋薏仁萃取雙重保濕與角質護理（醫藥部外品）；不沾手直塗滾珠瓶設計，專攻足跟乾硬與龜裂。",
    "primarySpotId": "spot-kokusai-dori",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 國際通藥妝店（松本清／大國藥妝／札幌藥妝／唐吉訶德）",
    "backupStops": [
      "Day 3 PARCO CITY 藥妝 / Loft",
      "Day 2 那霸 Main Place 藥妝區",
      "Day 5 AEON 那霸店 藥妝區"
    ],
    "luggageNote": "40mL 滾珠瓶可隨身（放入 1L 透明夾鏈袋）或直接託運"
  },
  {
    "id": "shop-26",
    "name": "Ginbis 迷你蘆筍餅乾 雙重巧克力（夾鏈袋）",
    "nameJa": "ギンビス ミニアスパラガス ビスケット ダブルショコラ",
    "category": "snack",
    "categoryLabel": "超市超商零食",
    "image": "images/shopping/shop-26-ginbis-asparagus-choco.jpg",
    "priceHint": "¥310（含稅 ¥334）",
    "highlight": "超人氣酥脆迷你蘆筍餅乾升級「雙重濃厚巧克力」版（サクッ、チョコじゅわ〜），夾鏈袋設計方便自駕途中分食。",
    "primarySpotId": "spot-maxvalu",
    "primaryDay": 4,
    "primaryStoreHint": "Day 4 MaxValu 豐見城店零食架（沿途 7-11／全家／Lawson 超商亦常見）",
    "backupStops": [
      "沿途 7-11 / 全家 / Lawson 超商",
      "Day 2 那霸 Main Place 超市",
      "Day 5 AEON 那霸店 B1 超市"
    ],
    "luggageNote": "輕巧夾鏈袋裝，隨身登機或放行李箱上層防壓碎"
  }
];

// ============================================================================
// Day 2 Kokusai Dori Sunday Parking Top 3 (Source: kokoni-okinawa.com/parking)
// ============================================================================
const KOKUSAI_PARKING_GUIDE = {
  "title": "🅿️ Day 4 週二國際通 ＆ 島しゃぶしゃぶ NAKAMA（13:00）停車 TOP 3",
  "subtitle": "週二平日無歩行者天國封街＆無航空祭管制！從縣廳北口直入西側大場，步行 1–3 分鐘即達 NAKAMA（久茂地 3-3-1 B1F）",
  "sourceName": "玩轉沖繩 Kokoni Okinawa（國際通 46 個停車場大全）",
  "sourceUrl": "https://www.kokoni-okinawa.com/parking",
  "eventTrafficAlert": {
    "headline": "🟢 2026/12/15（週二）交通順暢預告 ＆ 離場避塞提醒",
    "events": [
      "✅ 週二平日無封街・市集與航空祭：原週日（12/13）的歩行者天國 12–18 時封街與那霸基地航空祭今天完全沒有，國際通兩端皆可自由進出且免停東口搶位！",
      "🍲 #01 縣民廣場＆#06 縣廳前距離「島しゃぶしゃぶ NAKAMA」超近：NAKAMA 位於國際通縣廳北口旁「ニューサンパルコビル B1F」，停 #01 或 #06 步行僅 1–3 分鐘，先在車上卸放藥妝雪鹽伴手禮再優雅吃鍋！",
      "🚌 留意 17:30–19:00 平日公車專用道管制（バス専用レーン）：本團預計 16:15 取車前往瀨長島看夕陽，剛好在 17:30 管制前輕鬆離開那霸市中心（誤入最左側罰 ¥6,000）。"
    ],
    "avoidRoad": "如延後至 17:30 後離開那霸，避免行駛國道 58 號・久茂地・國際通最左側公車專用道",
    "inboundRoute": "去程（11:20 波上宮 ➔ 縣廳北口停車場）：若狹沿海走久茂地川橋直接進 #01 縣民廣場地下或 #06 縣廳前（約 6 分鐘車程）",
    "outboundRoute": "去瀨長島（16:15 取車 ➔ 瀨長島）：由泉崎接「那霸海空隧道（うみそらトンネル）」→ 豐見城西岸直奔瀨長島約 15 分鐘，正好迎接 17:35 晴朗夕陽",
    "detourGmapUrl": "https://www.google.com/maps/dir/?api=1&origin=26.220560,127.671136&destination=26.214323,127.681957&travelmode=driving"
  },
  "options": [
    {
      "no": "01",
      "rankBadge": "🥇 NAKAMA 最近・200 格全地下場",
      "nameJa": "県民広場地下駐車場",
      "nameZh": "縣民廣場地下停車場（縣廳前・離 NAKAMA 步行 1–2 分）",
      "area": "國際通西端（泉崎 1 丁目・縣廳北口旁）",
      "spaces": 200,
      "fee": "首 1 小時 ¥300・之後 30 分 ¥150",
      "cap": "6–24 時上限 ¥1,500（只限 6–24 時營業）",
      "sunday4hCost": "平日停 4.5 小時封頂 ¥1,500",
      "mapCode": "33 156 087*63",
      "address": "沖縄県那覇市泉崎1-2-2",
      "gmapUrl": "https://www.google.com/maps?cid=18389485529533567068",
      "walkHint": "電梯直上縣廳北口！步行 1–2 分直達 NAKAMA ＆ Ryubo 7F 育嬰室",
      "whyBest": "配合週二 13:00 吃 NAKAMA 的絕佳首選！200 格全地下大場免曬陽光、距 NAKAMA（久茂地 3-3-1）與 Ryubo 百貨育嬰室都在 150 公尺內，逛完札幌藥妝可先提貨上車再去吃涮涮鍋。"
    },
    {
      "no": "06",
      "rankBadge": "🥈 西口省錢大場・步行 3 分達 NAKAMA",
      "nameJa": "アップルパーク 沖縄県庁前第1",
      "nameZh": "Apple Park 沖繩縣廳前第 1（82 格）",
      "area": "國際通西口南側（松尾 1 丁目・縣廳前）",
      "spaces": 82,
      "fee": "15 分 ¥200",
      "cap": "平日 12 小時上限 ¥1,300（假日 ¥800）",
      "sunday4hCost": "平日 12 小時封頂 ¥1,300",
      "mapCode": "33 157 061*11",
      "address": "沖縄県那覇市松尾1-9",
      "gmapUrl": "https://www.google.com/maps?cid=3208594284627144852",
      "walkHint": "步行 2 分達札幌藥妝＆塩屋・步行 3 分達 NAKAMA・6 分達牧志市場",
      "whyBest": "82 格平面場好進出、平日最高上限僅 ¥1,300 比地下場更省！位於縣廳與國際通西口之間，兼顧上午西口藥妝、13:00 NAKAMA 與下午散步去平和通之完美中點。"
    },
    {
      "no": "25",
      "rankBadge": "🥉 牧志市場 100m・平日最便宜 ¥1,000 封頂",
      "nameJa": "アップルパーク 松尾2丁目第1",
      "nameZh": "Apple Park 松尾 2 丁目第 1（40 格）",
      "area": "國際通中段南側（平和通・牧志公設市場旁）",
      "spaces": 40,
      "fee": "15 分 ¥200",
      "cap": "24 小時上限 ¥1,000",
      "sunday4hCost": "24 小時封頂只要 ¥1,000",
      "mapCode": "33 157 321*10",
      "address": "沖縄県那覇市松尾2-8-40",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=26.21527%2C127.68746",
      "walkHint": "步行 2 分直達第一牧志市場（散步赴 NAKAMA 約 7–8 分）",
      "whyBest": "若下午在第一牧志市場買較多伴手禮不想提太遠可改停這場（封頂 ¥1,000 全區最划算）；唯距離 13:00 NAKAMA 約需沿國際通平路步行 7–8 分鐘。"
    }
  ]
};

// ============================================================================
// Dec 12–16 Okinawa Local Major Events, Traffic Congestion & Departure Advisory
// ============================================================================
const LOCAL_EVENTS_ADVISORY = [
  {
    "day": 1,
    "dateLabel": "2026/12/12（週六）",
    "region": "機場 ➔ 北谷美國村 ➔ 南城好市多 ➔ 糸滿 Ocean Tree",
    "riskLevel": "medium",
    "riskLabel": "🟠 黃昏起北谷＆西崎車多",
    "departAdvice": "無須提早出門（依航班抵達取車）；但務必最晚 15:30 準時離開北谷美國村南下好市多，避開 17:00 點燈＆ 20:00 煙火進場車潮！",
    "extraNotes": "白天逛美國村與好市多皆為離峰或非市區幹道，整體順暢；僅須留意黃昏北谷離場與 18:56 返抵糸滿西崎時避開美々ビーチ燈節正門排隊車流。",
    "events": [
      {
        "title": "北谷美國村 冬季聖誕點燈 ＆ 週六冬日煙火（免費）",
        "timeVenue": "17:00–24:00 點燈 · 20:00 約 3 分鐘煙火 @ 美濱美國村／Depot Island",
        "impact": "17:00 起國道 58 號北谷段與國體道路大量湧入賞燈＆看煙火車流，美濱公共停車場極易滿位。",
        "action": "本團 13:01–16:00 停留北谷，建議最晚 15:30–16:00 前提早離場前往好市多，完美錯開晚間塞車！"
      },
      {
        "title": "糸滿和平祈念燈節 2026（糸満ピースフルイルミネーション）",
        "timeVenue": "12/5–1/11 18:00–22:00 @ 美々ビーチいとまん（西崎町 1-6-15 · 大人 ¥1,300）",
        "impact": "週六 18:00–20:30 糸滿西崎海岸正門口進場車較多；距民宿 Ocean Tree 僅 5–8 分鐘車程。",
        "action": "18:56 回宿繞開美々ビーチ正門口進出不塞；若任一晚（尤推薦週一平日）體力充足可就近加碼散步賞燈！"
      },
      {
        "title": "沖繩美麗海超級健走 2026 ＆ 首里城「しまじまの芸能祭」",
        "timeVenue": "12/12–13 全日 那霸～名護健走 · 15:00–18:00 首里城公園（下之御庭）",
        "impact": "無封路，但北谷國道 58 號沿線人行道偶有健走隊伍經過；首里城距離當日路線遠、無影響。",
        "action": "進出北谷停車場轉彎處留意禮讓行人與健走參賽者，行車保持寬裕視線。"
      }
    ]
  },
  {
    "day": 2,
    "dateLabel": "2026/12/13（週日）",
    "region": "DFS 免稅 ➔ Main Place 豬排 ➔ Sports Depo ➔ 糸滿漁民食堂",
    "riskLevel": "medium",
    "riskLabel": "🟡 已避開國際通封街＆航空祭西岸塞車",
    "departAdvice": "09:00 整裝出發剛剛好！去回程請避開西岸「國道 331 號（航空祭塞車段）」，全面改走內陸「縣道 7 號 → 國道 329/330 號」直達新都心室內停車場！",
    "extraNotes": "原訂週日國際通面臨 12:00–18:00 封街、那霸基地航空祭與東口蔡溫百攤市集且降雨機率 80%，改走方案 B 新都心 100% 室內群後，完全免疫塞車與風雨，傍晚還能在週日照常大啖週二公休的「糸滿漁民食堂」！",
    "events": [
      {
        "title": "美ら島エアフェスタ 2026（航空自衛隊 那霸基地航空祭）",
        "timeVenue": "09:00–15:00 @ 那霸基地（臨停設於豐崎美麗 SUN 海灘）",
        "impact": "西岸國道 331 號（豐崎 ～ 赤嶺 ～ 機場段）上午入場與 15:00–17:00 散場嚴重回堵。",
        "action": "去程（09:30 出發）與回程（15:30 離 Sports Depo）皆避走國道 331 號，全段改行內陸 329/330 號 → 縣道 7 號返糸滿！"
      },
      {
        "title": "國際通步行者天國封街 ＋ 蔡溫廣場百攤跳蚤市場（今日繞過免擔心）",
        "timeVenue": "12:00–18:00 封街 @ 國際通主線 · 11:00–20:00 @ 牧志蔡溫廣場",
        "impact": "那霸市中心國際通主幹道及牧志東口車多擁擠，已改至週二（Day 4）無封街時輕鬆前往。",
        "action": "今天全程待在新都心 Omoromachi 寬敞百貨停車場群（DFS／Main Place／天久樂市），好停又乾爽。"
      },
      {
        "title": "⚠️ 餐廳營業日鎖定：糸滿漁民食堂（每週二公休）",
        "timeVenue": "17:15 候位・18:00 開門 @ 糸滿市西崎町",
        "impact": "若跟著魚市場一起移去週二（12/15）會吃閉門羹！",
        "action": "留在週日（今天）晚餐吃漁民食堂完全正確，距民宿 Ocean Tree 僅 7 分鐘車程。"
      }
    ]
  },
  {
    "day": 3,
    "dateLabel": "2026/12/14（週一）",
    "region": "達磨寺／首里 7-11 ➔ PARCO CITY（敘敘苑 5H）➔ Workman ➔ 小やじ豬排",
    "riskLevel": "medium",
    "riskLabel": "🟡 平日低人潮商場・避開公車道＆注意首里車流",
    "departAdvice": "09:00 後才發車剛好避開那霸平日 07:30–09:00 公車專用道管制！上午若去達磨寺請 10:45 準時離首里，勿誤週一 11:15 敘敘苑訂位。",
    "extraNotes": "⚠️ 請確認原 12/15「敘敘苑 PARCO CITY 店」訂位已改期至 12/14（一）11:15！週一商場人潮全趟最低；17:30–19:00 離 Workman 赴牧志小やじ時留意勿走國道 58 號最左側公車專用道（罰 ¥6,000）。",
    "events": [
      {
        "title": "「令和首里城正殿」復元新開幕朝聖潮（2026/11/23 公開）",
        "timeVenue": "平日 09:30–11:30 為修學旅行與參拜尖峰 @ 首里山城周邊",
        "impact": "若上午下雨＋修學旅行車流，龍潭通與首里城外圍可能小堵；達磨寺僅為小型室外庭院。",
        "action": "今天上午降雨機率偏高，長輩與寶寶若不想淋雨可直接略過達磨寺，早早開進 PARCO CITY 室內車庫最舒服！"
      },
      {
        "title": "那霸市區平日「公車專用道管制（バス専用レーン）」",
        "timeVenue": "週一～五 07:30–09:00 ＆ 17:30–19:00 @ 國道 58 號／國際通等幹線最左側車道",
        "impact": "管制時段一般租車誤入最左側公車專用道將被取締罰鍰 ¥6,000。",
        "action": "早上 09:00 後發車剛好解除上午管制；18:10 離開 Workman 往市區行駛內側／中央車道即可。"
      },
      {
        "title": "晚間營業提醒：豚かつ 小やじ（平日 20:00 閉店／L.O. 19:00）",
        "timeVenue": "18:30 入座 @ 那霸牧志",
        "impact": "最後點餐 19:00，若 17:30 在 Workman 買太久容易趕不上最後點餐。",
        "action": "Workman 抓緊 35–40 分鐘快閃採買，確保 18:30 前停好車走進小やじ（同區備選 EIBUN 亦營業至 20:00 / L.O. 19:30）。"
      }
    ]
  },
  {
    "day": 4,
    "dateLabel": "2026/12/15（週二）",
    "region": "糸滿魚市場 ➔ 波上宮 ➔ 國際通＆NAKAMA(13:00) ➔ 牧志 ➔ 瀨長島夕陽 ➔ MaxValu",
    "riskLevel": "low",
    "riskLabel": "🟢 週二平日無封街・晴天順暢動線",
    "departAdvice": "08:45 出發赴糸滿魚市場免趕早尖峰！重點節點為 13:00 縣廳北口「島しゃぶしゃぶ NAKAMA」（L.O. 14:00），且 16:15 離開市區往瀨長島剛好搶在 17:30 下班尖峰前。",
    "extraNotes": "今日迎來週二平日＋全天 0.0mm 無雨轉晴好天氣！沒有週日封街也沒有那霸航空祭，停縣廳北口 #01／#06 輕鬆串起藥妝伴手禮、NAKAMA 涮涮鍋與牧志市場，夕陽前切出市區直達瀨長島完美收官。",
    "events": [
      {
        "title": "週二平日無大型活動封路 · 那霸西口好停車",
        "timeVenue": "11:35–16:15 @ 那霸國際通西口（#01 縣民廣場地下 / #06 縣廳前第 1）",
        "impact": "車輛可自由進出縣廳北口周邊且平日車流溫和，無步行者天國管制亦無蔡溫廣場市集。",
        "action": "停好車步行 1–3 分鐘串聯札幌藥妝、塩屋、13:00 島しゃぶしゃぶ NAKAMA 與 Ryubo 7F/8F 育嬰室，極致省腿力。"
      },
      {
        "title": "16:15 離那霸避開平日 17:30–19:00 公車專用道＆下班尖峰",
        "timeVenue": "16:15 泉崎出發 ➔ 那霸海空隧道 ➔ 16:35 瀨長島",
        "impact": "17:30 起市區幹線回堵且啟動公車專用道管制，提前於 16:15 出城剛好閃過塞車又能看 17:40 日落。",
        "action": "16:10 準時結束牧志市場散步取車往南走海空隧道，暢快看瀨長島無雲日落，再順路 MaxValu 超市採買回宿！"
      }
    ]
  },
  {
    "day": 5,
    "dateLabel": "2026/12/16（週三）",
    "region": "道之驛豐崎 ➔ AEON 那霸店 ➔ 通堂拉麵 ➔ Toyota 還車 ➔ 機場",
    "riskLevel": "low",
    "riskLabel": "🟢 錯開宜野灣演唱會・留還車緩衝",
    "departAdvice": "全日在南區行程免繞路！但 15:00 後赤嶺～那霸機場店交車尖峰較忙，建議 14:23 吃完通堂拉麵後最晚 15:05 出發去加滿油，確保 15:27 準時還車！",
    "extraNotes": "當天宜野灣海邊晚間有大型售完演唱會造成國道 58 號塞車，但本團動線全部在更南端（豐崎 → 小祿 → 那霸機場）且於 15:27 完成還車，空間與時間完全錯開。",
    "events": [
      {
        "title": "葉加瀬太郎 30 週年音樂會 2026（已完售大場）",
        "timeVenue": "17:30 開場／18:30 開演 @ 宜野灣 沖繩會議中心（沖縄コンベンションセンター）",
        "impact": "16:00–19:00 宜野灣市區與國道 58 號バイパス北向／真志喜周邊預期嚴重塞車。",
        "action": "本團 Day 5 全程在豐崎、小祿與那霸機場南區，完全不會經過宜野灣 58 號路段，只需專注小祿周邊準時加油還車即可。"
      },
      {
        "title": "週三午後機場返台前加油 ＆ Toyota 還車尖峰",
        "timeVenue": "15:05–15:27 @ 小祿 AEON ➔ 指定加油站 ➔ Toyota 那霸機場店",
        "impact": "15:00–17:00 為國際線／國內線午後返台還車與下班初段混合車流。",
        "action": "離開通堂拉麵後先就近加滿 Regular（普通汽油／紅槍）並索取加油收據給店員核對，預留 15 分鐘搭接駁車至那霸機場國際線報到。"
      }
    ]
  }
];

const TAX_FREE_APPS_GUIDE = {
  "reformSummary": {
    "effectiveDate": "2026 年 11 月 1 日起全面實施",
    "ruleName": "日本免稅新制「先付後退（リファンド方式 / Refund Method）」",
    "badge": "2026/11 新制必看",
    "thresholdNote": "單店同日未稅滿 ¥5,000（含稅 10% ¥5,500／8% ¥5,400）即可辦理，一般品與消耗品已合併計算。",
    "keyChanges": [
      "結帳先付含稅價（一般品 10%、食品飲料 8%），不再當場扣稅。",
      "廢除「消耗品 ¥50 萬上限」與「透明免稅防拆密封袋」，但仍須保持未開封狀態並於 90 天內攜出日本。",
      "出境當天於那霸機場託運行李前，完成「海關電腦判定」後方由各退稅公司撥款退還（扣除各社手續費後之淨額）。"
    ],
    "paymentTips": [
      "能用 JCB 信用卡優先綁 JCB：多數平台以日元（JPY）原幣退還，避開 Visa / MasterCard 跨幣種（DCC）額外匯差或 1.1%–3.5% 手續費。",
      "避開那霸機場現金退稅機：現場改領外幣現金通常額外收取 1.1%–10% 匯差及手續費，直接退回信用卡或銀行帳戶最划算。"
    ]
  },
  "apps": [
    {
      "id": "vjw",
      "name": "Visit Japan Web（VJW）",
      "category": "官方必備入口",
      "platform": "免安裝 Web（需用機場出發廳指定 Wi-Fi 或登入帳戶）",
      "feeRateText": "0%（日本數位廳官方免費）",
      "feeMode": "pct",
      "defaultFeeValue": 0,
      "badgeColor": "emerald",
      "tripStops": "全行程所有免稅商店 ＋ Day 5 那霸機場出境審查前",
      "howToUse": "行前先登錄護照與退稅資料產生專屬 QR Code；於機場連接出發廳指定 Wi-Fi 開啟「出境稅關檢查確認」或配合 KIOSK 護照機完成判定。",
      "prosTips": "2026/11 新制核心入口：可預先綁定退稅帳號／確認海關綠燈判定，並集中管理免稅購買記錄。"
    },
    {
      "id": "jtaxrefund",
      "name": "J-TaxRefund",
      "category": "免安裝網頁掃 QR",
      "platform": "免下載 App（手機相機掃店員給的 QR Code 開啟網頁）",
      "feeRateText": "唐吉訶德 0% ｜ 札幌藥妝 0–1% ｜ 松本清 約 0.33% ｜ GU 約 1%",
      "feeMode": "pct",
      "defaultFeeValue": 0,
      "badgeColor": "blue",
      "tripStops": "Day 4 國際通唐吉訶德、國際通札幌藥妝／松本清、Day 5 AEON 那霸 GU",
      "howToUse": "於合作門市結帳含稅金額並出示護照後，掃描店家提供的 J-TaxRefund QR Code 綁定 Visa / MasterCard / JCB 或指定收款帳戶，出境核驗後自動撥款。",
      "prosTips": "本次行程藥妝＆唐吉訶德最省手續費！唐吉訶德維持 0% 手續費（實拿完整 10%/8% 稅額），務必優先使用。"
    },
    {
      "id": "globaltaxfree",
      "name": "GLOBAL TAX FREE / Planet",
      "category": "百貨免稅櫃台＆門市",
      "platform": "櫃台／店內 POS 掃 QR ＋ Web 追蹤進度",
      "feeRateText": "PARCO／AEON／Sports Depo 約 1.5% ｜ UNIQLO 約 1%",
      "feeMode": "pct",
      "defaultFeeValue": 1.5,
      "badgeColor": "amber",
      "tripStops": "Day 3 SAN-A 浦添 PARCO CITY 1F 免稅櫃台、Sports Depo、Day 5 AEON 那霸店、UNIQLO",
      "howToUse": "PARCO CITY 各專櫃可同日湊單統一至 1F 免稅櫃台辦理（需付該筆含稅全額＋所有發票＋護照）；AEON／UNIQLO／Sports Depo 於店內專用免稅收銀台綁定退稅。",
      "prosTips": "注意：1.5% 手續費是按「未稅金額」計算（例：未稅 ¥10,000 總稅額 ¥1,000，扣 1.5% 手續費 ¥150 後實領 ¥850）。"
    },
    {
      "id": "globalblue",
      "name": "Global Blue（SHOP TAX FREE）",
      "category": "官方 App 追蹤",
      "platform": "iOS / Android 官方 App「Global Blue」＋ 行前建數位護照碼",
      "feeRateText": "約 1.55% – 2.3%（視百貨級距調整）",
      "feeMode": "pct",
      "defaultFeeValue": 1.55,
      "badgeColor": "indigo",
      "tripStops": "PARCO CITY 部分精選品牌專櫃、國際通大型百貨與免稅合作選物店",
      "howToUse": "行前先在 Global Blue App 建好護照與 JCB 退款卡號，結帳掃 App 內條碼後，系統自動入帳待機；出境通過那霸海關確認後 3–5 個工作天匯入信用卡。",
      "prosTips": "實測在 Global Blue 內設定 JCB 卡可獲得日元（JPY）原幣退還，避免被轉換成台幣結算而多扣國際手續費。"
    },
    {
      "id": "pievat",
      "name": "PIE VAT",
      "category": "數位拍照上傳 App",
      "platform": "iOS / Android 官方 App「PIE VAT」",
      "feeRateText": "約 1.5% – 2.0%",
      "feeMode": "pct",
      "defaultFeeValue": 1.5,
      "badgeColor": "purple",
      "tripStops": "國際通特色伴手禮門市、街邊潮流雜貨與部分沖繩合作藥妝",
      "howToUse": "下載 PIE VAT App 掃描護照完成驗證，於「消費當天」拍下合作門市紙本收據與店家碼上傳 App 提交申請，待海關出境確認後撥款至信用卡或台灣銀行帳戶。",
      "prosTips": "PIE VAT 規定收據通常須在「購物當日 23:59 前」於 App 內拍攝上傳申請！建議逛完國際通晚餐回飯店前先掃好。"
    },
    {
      "id": "jprefund",
      "name": "JPrefund / SmartDetax",
      "category": "掃 TX ID 網頁登記",
      "platform": "免下載 Web（掃店家 QR 輸入 20 碼 TX ID / 交易識別號）",
      "feeRateText": "約 0.1%–0.5% 或固定 ¥320（例如 3COINS+plus）",
      "feeMode": "fixed",
      "defaultFeeValue": 320,
      "badgeColor": "rose",
      "tripStops": "Day 3 3COINS+plus（PARCO CITY）、部分 AEON 專櫃與小型雜貨選物店",
      "howToUse": "結帳後店員會提供一張「免稅受付明細（含 20 碼 TX ID）」，當場掃 QR 進入 JPrefund 網頁輸入 TX ID 並登記收款信用卡，出境核驗後自動扣手續費退還。",
      "prosTips": "若採固定 ¥320（如 3COINS+plus）消費建議一次湊到未稅 ¥8,000 以上再辦，避免小額未稅 ¥5,000（稅額 ¥500）被扣 ¥320 後只拿回 ¥180。"
    }
  ],
  "specialStoreNotes": [
    {
      "store": "Day 4 DFS Okinawa T 廣場（新都心）",
      "status": "免手續費・直接機場提貨",
      "detail": "DFS 屬於保稅免稅直購（非一般街邊先付後退），結帳即為免稅價格；保養品／精品等外國商品須於 Day 5 那霸機場出境安檢後「DFS 提貨櫃台」憑提貨單與護照領取，不用額外扣退稅手續費，也不用塞進退稅 App 申請。"
    },
    {
      "store": "Day 2 COSTCO 沖繩南城倉庫店",
      "status": "無觀光客退稅服務",
      "detail": "日本 COSTCO 全門市不參與外國短期旅客免稅（Tax-Free）制度，所有結帳皆含 8% 或 10% 消費稅。刷 Mastercard（台灣好市多聯名卡或高回饋海外卡）仍是本趟最高 CP 值採買方式，但不要列入退稅預計金額。"
    },
    {
      "store": "機場現金自動退稅機（避坑提醒）",
      "status": "多扣 1.1%–10% 匯差費",
      "detail": "過關前／後看到「現場領台幣或美金現鈔」機器請跳過！於各退稅平台綁定 JCB／低匯差信用卡線上原幣退還才不會再被剝一層匯率差價。"
    }
  ],
  "nahaAirportSteps": [
    {
      "step": "01",
      "title": "預留時間先不寄行李",
      "detail": "Day 5（12/16）15:27 Toyota 還車後搭接駁車約 15:45 抵那霸國際線航廈；18:15 起飛務必預留 20 分鐘先辦海關免稅判定。"
    },
    {
      "step": "02",
      "title": "報到前連線確認 / 掃 KIOSK",
      "detail": "拖著行李先到那霸機場國際線「稅關免稅確認 KIOSK 機台」刷護照（或連出發廳指定 Wi-Fi 開啟 Visit Japan Web 完成連線判定）。"
    },
    {
      "step": "03",
      "title": "看燈號決定是否開箱",
      "detail": "螢幕顯示「綠燈（緑色・承認）」即可直接帶行李去航空公司櫃台託運；若顯示「紅燈（紅色・檢查）」須走旁側人工海關櫃台開箱核對實體商品。"
    },
    {
      "step": "04",
      "title": "入關後免再排隊・坐等入帳",
      "detail": "通過稅關判定後系統自動回傳給 J-TaxRefund / Global Blue / GLOBAL TAX FREE / PIE VAT / JPrefund，約 3–14 個工作天自動退刷回原設定卡片。"
    }
  ],
  "geminiPrompt": {
    "title": "🤖 Gemini 專用退稅收據照片整理咒語（最完整退稅精算版）",
    "subtitle": "一次上傳所有沖繩購物收據、明細與免稅單照片給 Gemini，自動辨識金額、診斷怎麼湊單或選對退稅 App 才能退到最完整稅金，並直接產出可貼回「沖繩退稅管家 App」一鍵匯入的資料！",
    "steps": [
      "點下方「📋 一鍵複製 Gemini 咒語」",
      "打開 Gemini（手機 App 或網頁版），把這趟所有收據／免稅單照片批次上傳＋貼上咒語送出",
      "看完 Gemini 整理的最完整退稅建議後，複製回覆最末端的 JSON 區塊貼回退稅管家即可自動分類歸檔"
    ],
    "fullPrompt": "你現在是專精「日本 2026/11/01 免稅先付後退新制（リファンド方式）」的沖繩旅遊退稅精算師。請仔細閱讀我上傳的所有購物收據、發票與免稅受付明細照片，協助我整理並規劃出「能退到最完整稅金、手續費損耗最低、海關檢查絕對不出錯」的實戰方案。\n\n【本次行程與 2026/11 新制基準】\n1. 行程日期：2026/12/12（Day 1）至 2026/12/16（Day 5，15:27 Toyota 那霸機場還車，18:15 班機起飛）。\n2. 退稅制度：門市先付含稅價（一般品 10%、食品飲料 8%），同店同日合計未稅滿 ¥5,000（約含稅 ¥5,500 / ¥5,400）即可辦理；一般品與消耗品已合併計算，無 ¥50 萬上限、無透明防拆袋，但 90 天內不可在日本境內拆封使用。\n3. 沖繩主要商店與退稅公司手續費基準：\n   - jtaxrefund（J-TaxRefund 免裝網頁）：唐吉訶德 0%、札幌藥妝 0–1%、松本清約 0.33%、GU 約 1%。\n   - globaltaxfree（GLOBAL TAX FREE / Planet）：SAN-A 浦添 PARCO CITY 1F 櫃台（可彙整當日專櫃發票）、AEON 那霸店、Sports Depo 約 1.5%；UNIQLO 約 1%。\n   - globalblue（Global Blue App）：約 1.55%–2.3%（強烈建議綁 JCB 卡退日元原幣，避開 Visa/MC DCC 匯差）。\n   - pievat（PIE VAT App）：約 1.5%–2.0%（須在購買當日 23:59 前拍照上傳申請）。\n   - jprefund（JPrefund / SmartDetax 20 碼 TX ID）：約 0.1%–0.5% 或固定扣 ¥320（例如 3COINS+plus，建議湊未稅 ¥8,000 以上才划算）。\n   - 特殊例外：Day 4 DFS Okinawa 為保稅直購機場提貨（不走先付後退、不扣手續費，勿計入退稅明細）；Day 2 COSTCO 南城無外國旅客退稅（若出現 COSTCO 收據請獨立列出提醒「無退稅」，不要計入 JSON 退稅總額）。\n\n【請你依序輸出以下 5 個部分（使用繁體中文）】\n一、逐張收據 OCR 辨識總表：\n   - 欄位：收據編號｜日期與對應行程日｜商店名稱｜10%含稅額(¥)｜8%含稅額(¥)｜未稅總額(¥)｜原始稅額(¥)｜所屬退稅 App／公司｜是否已達同店同日未稅 ¥5,000｜TX ID／備註。\n   - 若收據有模糊、反光、切邊或看不出 8%/10% 拆分的項目，請明確標記【需補拍確認】。\n二、「退到最完整稅金」優化戰術檢查：\n   - 檢查是否有同商場／同店同日未滿未稅 ¥5,000 但可合併湊單（特別提醒 PARCO CITY 各專櫃統一至 1F 免稅櫃台合算），算出「還差幾日圓達標」。\n   - 檢查是否有固定手續費不划算的小額單（如 3COINS 固定扣 ¥320 卻買不到 ¥8,000）、或可改走 0% J-TaxRefund 的採買建議。\n   - 檢查是否已過期／當日限時（PIE VAT 當晚上傳期限）、提醒綁定 JCB 原幣退還、切勿去那霸機場現金退稅機換現鈔。\n三、按退稅公司 App 分類淨退稅加總表：\n   - 依 J-TaxRefund / GLOBAL TAX FREE / Global Blue / PIE VAT / JPrefund / 其他，列出筆數、含稅消費合計、原始稅額合計、預估扣平台手續費、實領淨退稅（¥ 與 NT$，以 1 ¥ = 0.215 NT$ 估算）。\n四、Day 5 那霸機場託運前最終核對清單：\n   - 條列本次所有退稅商品託運前必掃 Visit Japan Web / KIOSK 護照綠燈注意點與可能須隨身／不密封備查品項。\n五、「沖繩 2026 退稅收據管家」一鍵匯入專用 JSON（請嚴格遵守格式放在回覆最末端）：\n   - 請輸出單一個 ```json ... ``` 程式碼區塊（只包含有資格辦先付後退的收據，排除 COSTCO 與 DFS）：\n```json\n{\n  \"receipts\": [\n    {\n      \"store\": \"商店名稱\",\n      \"day\": \"Day 4 (12/15)\",\n      \"operator\": \"jtaxrefund\",\n      \"status\": \"pending\",\n      \"amount10\": 22000,\n      \"amount8\": 10800,\n      \"feeMode\": \"pct\",\n      \"feeVal\": 0,\n      \"txId\": \"若照片看得到請填寫否則留空\",\n      \"note\": \"優化建議或付款卡別備註\"\n    }\n  ]\n}\n```\n- 格式規範：\n  1. day 僅能填：\"Day 1 (12/12)\"、\"Day 2 (12/13)\"、\"Day 3 (12/14)\"、\"Day 4 (12/15)\"、\"Day 5 (12/16)\"。\n  2. operator 僅能填：\"jtaxrefund\"、\"globaltaxfree\"、\"globalblue\"、\"pievat\"、\"jprefund\"、\"other\"。\n  3. status 僅能填：\"pending\"（尚未在平台登記）、\"uploaded\"（照片已看到條碼/TX ID 或已完成登記）、\"verified\"（已過海關確認）。\n  4. feeMode 僅能填：\"pct\"（未稅額百分比，例如 1.5 表示 1.5%）或 \"fixed\"（固定日圓手續費，例如 320）。\n  5. amount10、amount8、feeVal 請填純數字（不要加 ¥ 或逗號）。",
    "quickPrompt": "請幫我辨識這幾張沖繩購物收據照片（適用 2026/11 日本先付後退免稅新制：一般品 10%、食品飲料 8%，同店同日未稅滿 ¥5,000 可退，一般品與消耗品已合併無上限）。\n\n請列出：\n1. 每張收據的店名、10%/8% 含稅額、未稅額、原始稅額，以及應歸屬哪家退稅平台（J-TaxRefund 0–1%／GLOBAL TAX FREE 1–1.5%／Global Blue 1.55–2.3%／PIE VAT 1.5–2%／JPrefund TX ID；另外 DFS 免走 App、COSTCO 無退稅請直接剔除）。\n2. 怎麼退才能退到最完整稅金：\n   - 哪些還沒湊滿未稅 ¥5,000（差幾日圓？哪幾張可在 PARCO CITY 1F 櫃台同日合算？）\n   - 哪些固定手續費太貴不划算（如 3COINS 固定扣 ¥320），或哪幾張一定要在當日 23:59 前上傳 PIE VAT\n   - 總結目前全部可實領的預估淨退稅金額（¥ 與 NT$，匯率 0.215），並提醒 Day 5 那霸機場託運行李前要掃 KIOSK / Visit Japan Web 綠燈、優先綁 JCB 卡避開 DCC 與機場換現機匯差。"
  }
};

const WEATHER_DYNAMIC_GUIDE = {
  "snapshotUpdatedAt": "2026-12-10 17:00 JST（日本氣象廳官方 471000 全 5 日 ＋ JMA GSM，已切換方案 B 晴雨最佳化排法）",
  "jmaOfficialEndpoint": "https://www.jma.go.jp/bosai/forecast/data/forecast/471000.json",
  "jmaModelEndpoint": "https://api.open-meteo.com/v1/jma?latitude=26.2124,26.3167&longitude=127.6809,127.7578&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&hourly=weather_code,precipitation,wind_speed_10m&timezone=Asia%2FTokyo&start_date=2026-12-12&end_date=2026-12-16",
  "jmaWebUrl": "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=471000",
  "fallbackForecast": {
    "naha": {
      "2026-12-12": {
        "sourceTag": "jma-official",
        "jmaCode": "202",
        "reliability": "A",
        "tMin": 19,
        "tMax": 23,
        "pop": 50,
        "rainSum": 0.9,
        "windMax": 17.8,
        "slots": {
          "09": {
            "wmo": 3,
            "rain": 0.0,
            "wind": 15.3
          },
          "12": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 15.1
          },
          "15": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 17.8
          },
          "18": {
            "wmo": 3,
            "rain": 0.0,
            "wind": 14.0
          }
        }
      },
      "2026-12-13": {
        "sourceTag": "jma-official",
        "jmaCode": "203",
        "reliability": "A",
        "tMin": 19,
        "tMax": 25,
        "pop": 80,
        "rainSum": 15.6,
        "windMax": 26.1,
        "slots": {
          "09": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 17.7
          },
          "12": {
            "wmo": 55,
            "rain": 1.1,
            "wind": 16.1
          },
          "15": {
            "wmo": 51,
            "rain": 0.6,
            "wind": 22.4
          },
          "18": {
            "wmo": 55,
            "rain": 1.1,
            "wind": 24.8
          }
        }
      },
      "2026-12-14": {
        "sourceTag": "jma-official",
        "jmaCode": "203",
        "reliability": "A",
        "tMin": 20,
        "tMax": 25,
        "pop": 80,
        "rainSum": 8.3,
        "windMax": 31.8,
        "slots": {
          "09": {
            "wmo": 53,
            "rain": 0.6,
            "wind": 21.9
          },
          "12": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 25.5
          },
          "15": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 28.9
          },
          "18": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 30.4
          }
        }
      },
      "2026-12-15": {
        "sourceTag": "jma-official",
        "jmaCode": "200",
        "reliability": "A",
        "tMin": 19,
        "tMax": 24,
        "pop": 30,
        "rainSum": 0.0,
        "windMax": 31.2,
        "slots": {
          "09": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 27.7
          },
          "12": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 28.7
          },
          "15": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 29.9
          },
          "18": {
            "wmo": 0,
            "rain": 0.0,
            "wind": 29.5
          }
        }
      },
      "2026-12-16": {
        "sourceTag": "jma-official",
        "jmaCode": "201",
        "reliability": "A",
        "tMin": 19,
        "tMax": 25,
        "pop": 30,
        "rainSum": 0.0,
        "windMax": 26.5,
        "slots": {
          "09": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 26.5
          },
          "12": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 24.5
          },
          "15": {
            "wmo": 0,
            "rain": 0.0,
            "wind": 22.3
          },
          "18": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 24.1
          }
        }
      }
    },
    "chatan": {
      "2026-12-12": {
        "sourceTag": "jma-official",
        "jmaCode": "202",
        "reliability": "A",
        "tMin": 19,
        "tMax": 23,
        "pop": 50,
        "rainSum": 1.6,
        "windMax": 21.0,
        "slots": {
          "09": {
            "wmo": 3,
            "rain": 0.0,
            "wind": 17.9
          },
          "12": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 17.7
          },
          "15": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 21.0
          },
          "18": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 15.9
          }
        }
      },
      "2026-12-13": {
        "sourceTag": "jma-official",
        "jmaCode": "203",
        "reliability": "A",
        "tMin": 19,
        "tMax": 25,
        "pop": 80,
        "rainSum": 18.9,
        "windMax": 23.3,
        "slots": {
          "09": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 23.3
          },
          "12": {
            "wmo": 61,
            "rain": 1.3,
            "wind": 20.2
          },
          "15": {
            "wmo": 55,
            "rain": 0.7,
            "wind": 15.1
          },
          "18": {
            "wmo": 61,
            "rain": 1.3,
            "wind": 12.1
          }
        }
      },
      "2026-12-14": {
        "sourceTag": "jma-official",
        "jmaCode": "203",
        "reliability": "A",
        "tMin": 20,
        "tMax": 25,
        "pop": 80,
        "rainSum": 11.4,
        "windMax": 13.7,
        "slots": {
          "09": {
            "wmo": 55,
            "rain": 1.1,
            "wind": 9.1
          },
          "12": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 11.6
          },
          "15": {
            "wmo": 51,
            "rain": 0.1,
            "wind": 13.7
          },
          "18": {
            "wmo": 2,
            "rain": 0.0,
            "wind": 12.6
          }
        }
      },
      "2026-12-15": {
        "sourceTag": "jma-official",
        "jmaCode": "200",
        "reliability": "A",
        "tMin": 19,
        "tMax": 24,
        "pop": 30,
        "rainSum": 0.0,
        "windMax": 12.9,
        "slots": {
          "09": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 10.7
          },
          "12": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 12.0
          },
          "15": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 12.9
          },
          "18": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 11.6
          }
        }
      },
      "2026-12-16": {
        "sourceTag": "jma-official",
        "jmaCode": "201",
        "reliability": "A",
        "tMin": 19,
        "tMax": 25,
        "pop": 30,
        "rainSum": 0.0,
        "windMax": 11.6,
        "slots": {
          "09": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 11.1
          },
          "12": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 11.5
          },
          "15": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 11.2
          },
          "18": {
            "wmo": 1,
            "rain": 0.0,
            "wind": 11.2
          }
        }
      }
    }
  },
  "dayProfiles": [
    {
      "day": 1,
      "date": "2026-12-12",
      "weekday": "週六",
      "regionKey": "chatan",
      "outdoorSensitivity": "high",
      "indoorRatioPct": 45,
      "crowdLevel": "high",
      "crowdLabel": "🔴 假日＋點燈煙火高人潮",
      "crowdNote": "週六下午北谷美國村＋聖誕燈飾＋20:00煙火車流極多，若同時飄雨 Depo 戶外動線會更顯擁擠。",
      "swappable": false,
      "fixedWarning": "Day 1 為抵沖繩取車與旅宿 Check-in 日無法整日對調；但美國村遇雨可立即無痛轉移至 12 分鐘車程的全室內商場。",
      "rainBackups": [
        {
          "name": "AEON MALL Okinawa Rycom（沖繩最大全室內商場）",
          "replaceNote": "取代或縮短：美國村戶外逛街",
          "driveTime": "距北谷美國村約 12 分鐘車程",
          "mapCode": "33 530 406*45",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+MALL+Okinawa+Rycom",
          "indoorBadge": "100% 全室內冷暖氣",
          "elderFriendly": "平緩推車電梯、免費大型立體室內停車、長輩座位超多",
          "detail": "超過 220 間店鋪＋沖繩寶可夢中心＋大型食品館，週六雨天完全不淋雨，且避開美國村點燈後西岸國道 58 號大塞車。"
        },
        {
          "name": "美國村室内店鋪群 ＋ 提早南下 COSTCO 南城全室內採買",
          "replaceNote": "微調動線：15:00 前提早撤離美國村",
          "driveTime": "走沖繩自動車道約 35 分鐘抵 COSTCO",
          "mapCode": "232 527 424*82",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Costco+Okinawa+Nanjo+Warehouse",
          "indoorBadge": "高挑室內賣場＋有頂連通購物",
          "elderFriendly": "少折返少淋雨，提早入住 Ocean Tree 休整",
          "detail": "12/12 週六日本氣象廳（已進入 3 日精細預報）為陰有時短暫雨（202・降雨率 50%），北谷中午前後有約 1mm 小雨，傍晚 18:00 轉多雲 0.0mm；遇雨可進 AEON 北谷或提早南下 COSTCO 室內採買。"
        }
      ]
    },
    {
      "day": 2,
      "date": "2026-12-13",
      "weekday": "週日",
      "regionKey": "naha",
      "outdoorSensitivity": "low",
      "indoorRatioPct": 95,
      "crowdLevel": "medium",
      "crowdLabel": "🟡 週日新都心室內群・零淋雨避航空祭",
      "crowdNote": "12/13（日）為 JMA 預報雨勢最明顯日（80%・累計 15.6mm），且西岸航空祭＋國際通封街最塞；已全面切換為「DFS＋Main Place＋Sports Depo 100% 室內動線」，僅傍晚 17:15 回糸滿吃避開週二公休的漁民食堂。",
      "swappable": true,
      "sundayLocked": false,
      "fixedWarning": "✅ 已完成晴雨調整（方案 B）：12/13 週日全天在冷暖氣室內商場＋立體免費車庫，完美免疫下雨與西岸國道 331 航空祭塞車！",
      "rainBackups": [
        {
          "name": "（已採納實施）全室內新都心動線：DFS → Main Place（かつ乃屋）→ Sports Depo",
          "replaceNote": "取代原戶外魚市場＆國際通主街",
          "driveTime": "新都心各館相距 2–3 分鐘室內車程",
          "mapCode": "33 188 296*33",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=T+Galleria+Okinawa+by+DFS",
          "indoorBadge": "95% 全室內吹冷暖氣・無須撐傘",
          "elderFriendly": "DFS 2F 帶鎖授乳室＋Main Place 2F 雙育嬰室，長輩寶寶全程優雅",
          "detail": "12/13 週日是全趟雨量最多日（15.6mm），提前在這天買好 DFS 免稅（Day 5 機場取貨）並吃 Main Place 炸豬排最聰明！"
        },
        {
          "name": "同區文化加碼：沖繩縣立博物館・美術館（就在 Main Place 旁）",
          "replaceNote": "若下午在 Main Place 逛完還有空檔",
          "driveTime": "步行 2 分鐘即達",
          "mapCode": "33 188 643*55",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Okinawa+Prefectural+Museum+%26+Art+Museum",
          "indoorBadge": "全室內建築・免費大型停車",
          "elderFriendly": "平緩無障礙＋冷氣恆溫",
          "detail": "就在 Main Place 正對面，若傍晚不急著返宿可進場吹冷氣認識琉球王國歷史與海島生態。"
        }
      ]
    },
    {
      "day": 3,
      "date": "2026-12-14",
      "weekday": "週一",
      "regionKey": "naha",
      "outdoorSensitivity": "low",
      "indoorRatioPct": 90,
      "crowdLevel": "low",
      "crowdLabel": "🟢 週一平日最低人潮・PARCO 5H 完美避雨",
      "crowdNote": "12/14（一）JMA 預報降雨機率 80%（累計 8.3mm，午後強風 29–32 km/h），且週一是 PARCO CITY 與敘敘苑人潮最少日，已移作全室內 5 小時血拼主戰場！",
      "swappable": true,
      "fixedWarning": "✅ 已完成晴雨調整（方案 B）：把 PARCO CITY 5 小時＋敘敘苑移至下雨的週一！⚠️ 請務必確認「敘敘苑訂位」已同步改為 12/14（一）11:15；早晨達磨寺可視雨勢彈性跳過。",
      "rainBackups": [
        {
          "name": "（若早晨大雨直接啟用）略過達磨寺階梯 ➔ 直入 PARCO CITY 室內車庫（備選星巴克喝咖啡候場）",
          "replaceNote": "略過 10:00 達磨寺室外庭院段",
          "driveTime": "Ocean Tree 走西海岸バイパス約 28 分直達 PARCO 室內停車棟",
          "mapCode": "33 339 024*42",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=SAN-A+Urasoe+West+Coast+PARCO+CITY",
          "indoorBadge": "100% 屋頂遮蔽直通電梯免淋雨",
          "elderFriendly": "長輩免撐傘爬達磨寺階梯，直接吹冷氣吃敘敘苑＋1F–3F 五星育嬰室",
          "detail": "PARCO CITY 停車場與館內商場全棟連通，外頭強風陣雨完全沒影響；1F/2F/3F 均有 70°C 給湯器與洗屁屁水槽。"
        },
        {
          "name": "【晚餐雨天無痛替換】17:30 Workman 結束若下雨不想走牧志小やじ ➔ 就近進 AEON 那霸 / Main Place",
          "replaceNote": "取代 18:30 牧志巷弄徒步赴豚かつ小やじ",
          "driveTime": "浦添經塚往那霸僅 10 分鐘",
          "mapCode": "33 188 560*22",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=San-A+Naha+Main+Place",
          "indoorBadge": "全室內美食街＆地下停車場",
          "elderFriendly": "若不想淋雨找巷弄停車位，可輕鬆停進商場吃熱麵或和食",
          "detail": "豚かつ小やじ（至 20:00）位於牧志巷弄需停收費場步行；若當晚遇雨且想省去步行，可彈性調整。"
        }
      ]
    },
    {
      "day": 4,
      "date": "2026-12-15",
      "weekday": "週二",
      "regionKey": "naha",
      "outdoorSensitivity": "high",
      "indoorRatioPct": 40,
      "crowdLevel": "low",
      "crowdLabel": "🟢 週二平日無封街・全天 0.0mm＋18:00 晴朗",
      "crowdNote": "12/15（二）獲 JMA 官方 471000 認定 200 陰天無雨符號（30% 信賴度 A），且 JMA GSM 09:00–18:00 全時段 0.0mm 零降雨、傍晚轉晴無雲！把「糸滿魚市場＋波上宮＋國際通＆NAKAMA 13:00＋瀨長島夕陽」集中在這天最完美！",
      "swappable": true,
      "fixedWarning": "✅ 全趟唯一 0.0mm 大乾爽日！戶外＋海景排在週二完全正確；僅留意週二濱海陣風約 28–30 km/h 帶防風外套，且 13:00 準時進「島しゃぶしゃぶ NAKAMA」（L.O. 14:00）。",
      "rainBackups": [
        {
          "name": "（若萬一突發小陣雨）國際通走平和通＋市場本通遮雨拱廊，瀨長島改轉 8 分鐘「DMM 水族館 ＋ iias 豐崎」",
          "replaceNote": "備用萬一陣雨之 16:30 午後替換",
          "driveTime": "牧志南下豐崎全室內商場約 16 分鐘",
          "mapCode": "232 543 341*66",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=DMM+Kariyushi+Aquarium",
          "indoorBadge": "100% 遮雨拱廊 ＋ 全室內水族商場",
          "elderFriendly": "若萬一變天吹強風，立刻轉進全平緩室內水族館看企鵝樹懶",
          "detail": "雖然最新預報週二全天 0.0mm，但海島氣候偶有突發地形雲；此備案讓下午逛完國際通與牧志後隨時有乾爽後盾。"
        }
      ]
    },
    {
      "day": 5,
      "date": "2026-12-16",
      "weekday": "週三",
      "regionKey": "naha",
      "outdoorSensitivity": "medium",
      "indoorRatioPct": 80,
      "crowdLevel": "low",
      "crowdLabel": "🟢 週三平日（南區零阻塞・好還車）",
      "crowdNote": "週三宜野灣晚間雖有葉加瀬太郎演唱會，但本團全程在最南端（豐崎 → 小祿 → 機場）完全不受影響。",
      "swappable": false,
      "fixedWarning": "Day 5（12/16 週三）今日正式進入日本氣象廳官方預報：201 陰時多雲晴（30%・信賴度 A・全天 0.0mm）！雖綁定 15:27 還車不可整日對調，但早上超適合順道補衝「瀨長島晴時多雲看飛機」！",
      "rainBackups": [
        {
          "name": "【晴天彈性補救】10:00–11:15 瀨長島藍天補考看飛機（距豐崎僅 8 分鐘）",
          "replaceNote": "若 Day 3 沒看到海景瀨長島且利用 Day 5 官方 201 晴時多雲上午",
          "driveTime": "道之驛豐崎北上 8 分鐘；11:15 離開赴 AEON 那霸僅 10 分",
          "mapCode": "33 002 605*44",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Senagajima+Umikaji+Terrace",
          "indoorBadge": "JMA 官方 201 陰時多雲晴（19–25°C・0.0mm）",
          "elderFriendly": "純拍照喝杯咖啡 45 分鐘不累，緊接進 AEON 吃飯吹冷氣",
          "detail": "12/16 週三已獲 JMA 官方確認「陰時多雲偶透陽光（信賴度 A、全天 0.0mm）」，若前幾天因下雨錯過海景，趁早上快速拍藍天＋海峽飛機降落再進小祿吃通堂拉麵！"
        },
        {
          "name": "【雨天無縫備案】道之驛豐崎屋簷農產 ＋ iias 豐崎 ＋ AEON 那霸室內停車直通賣場",
          "replaceNote": "全程室內動線，行李鎖車廂安全乾爽",
          "driveTime": "豐崎 ➔ AEON 那霸 ➔ 加油還車全段 15 分鐘內",
          "mapCode": "33 095 274*13",
          "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+Naha+Shopping+Center",
          "indoorBadge": "100% 屋簷與室內商場",
          "elderFriendly": "免淋雨裝箱打包免稅戰利品，準時 15:27 還車",
          "detail": "AEON 那霸店附設室內多層立體停車場與單軌空橋，即使下雨也能乾爽完成最後退稅採買、通堂拉麵與加油還車。"
        }
      ]
    }
  ]
};

const BABY_CARE_GUIDE = {
  "title": "🍼 沖繩 5 天 4 夜「換尿布・餵奶・洗屁屁」逐站親子地圖",
  "subtitle": "嚴格核對這趟 36 個行程站點（33 處景點）與備案商場之實際親子設施：含獨立授乳室位置、調乳 70°C 熱水、大水槽／人工肛門槽溫水洗屁屁與隨車救急備品。",
  "carKitTips": [
    {
      "icon": "🧴",
      "title": "隨車「溫水洗屁屁瓶 ＋ 保溫瓶」",
      "desc": "沖繩神社、文青小店（EIBUN／漁民食堂／小やじ／WORKMAN）無獨立哺乳室！務必車上常備 40°C 溫水保溫瓶＋沖洗瓶／彎頭洗屁壺，炸屎時於車後座或停車旁即可立刻沖洗乾淨。"
    },
    {
      "icon": "🛏️",
      "title": "防水拋棄式隔尿墊 ＆ 純水厚濕紙巾",
      "desc": "多數商場或日本公共多目的廁所均有折疊換尿布台（おむつ交換台），鋪上防水墊在車後座也能直接應急。"
    },
    {
      "icon": "🍼",
      "title": "70°C 熱水瓶 ＋ 冷卻水自備原則",
      "desc": "大型百貨商場（PARCO CITY／AEON／Ryubo／Main Place／DFS／那霸機場）皆有免費調乳給湯器；但 COSTCO、那霸 OPA「mamaro」與路邊餐廳無給湯機，自備溫熱水最保險。"
    },
    {
      "icon": "🗑️",
      "title": "日本「BOS 驚異防臭袋」＋ 尿布帶走袋",
      "desc": "大型百貨育嬰室均有專用尿布垃圾桶；但波上宮、瀨長島或小型餐廳一般垃圾桶不可丟臭尿布，請先密封入防臭袋帶回車上或旅宿處。"
    },
    {
      "icon": "📱",
      "title": "搭配日本媽媽神 App「ママパパマップ」",
      "desc": "若臨時遇商場哺乳室客滿，打開「ママパパマップ（MamaPapaMap）」可直接地圖篩選「有調乳熱水／爸爸可進／尿布台」最近設施。"
    }
  ],
  "bySpot": {
    "spot-toyota": {
      "tier": "good",
      "tierLabel": "🟡 營業所簡易台・機場站完整設施",
      "primarySpot": "Day 1 取還車優先善用「那霸機場 1F/2F」或營業所多目的廁所",
      "diaper": "Toyota 那霸機場店營業所內設有無障礙／多目的廁所，配備折疊式尿布台可快速更換。",
      "feeding": "營業所本身無獨立授乳室與調乳給湯器；建議下機先在「那霸機場 1F 抵達大廳授乳室」喝飽奶再搭接駁車取車（還車時先至鄰近 AEON 那霸 3F 餵奶完再去加油）。",
      "washBottom": "取還車尖峰時段建議直接在機場航廈大洗手台或車上保溫溫水瓶＋沖洗壺清理，營業所僅供洗手台簡易擦洗。",
      "backupNear": "車程 6 分鐘即達那霸機場航廈各樓層育嬰室 / AEON 那霸店 3F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Toyota+Rent+a+Car+Naha+Airport"
    },
    "spot-depo-island-parking": {
      "tier": "excellent",
      "tierLabel": "🟢 美國村＋過街 AEON 北谷超齊全",
      "primarySpot": "Depo D 停車場旁步行 3 分鐘「AEON 北谷 1F 育嬰室」＆觀光情報中心",
      "diaper": "AEON 北谷 1F 藥妝/超市出入口側「赤ちゃん休憩室」設有多座尿布台＋專用尿布垃圾桶；北谷町觀光情報中心與 Seaside 館 2F/3F 多目的廁所亦有尿布台。",
      "feeding": "首推「AEON 北谷 1F」帶鎖獨立哺乳室（備身高體重計、熱水可洽詢）；美國村內「THE CALIF KITCHEN (Seaside 3F)」亦設專屬哺乳室＋可要熱水（限內用消費）。",
      "washBottom": "AEON 北谷 1F 育嬰室有獨立洗手台；或使用北谷町觀光情報中心的多目的廁所（含人工肛門深槽沖洗設計），炸屎清潔超輕鬆。",
      "backupNear": "停車場過馬路即達 AEON 北谷 1F（吹冷氣免曬太陽）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+Chatan+Shopping+Center"
    },
    "spot-american-village": {
      "tier": "excellent",
      "tierLabel": "🟢 推薦「AEON 北谷 1F」＋「CALIF KITCHEN 3F」",
      "primarySpot": "AEON 北谷 1F 嬰兒休息室 / THE CALIF KITCHEN (Seaside 3F)",
      "diaper": "Depo Island Seaside 大樓 2F/3F、北谷觀光情報中心及各區多目的廁所皆有尿布台；想要冷氣舒適大台面推薦直接走 3 分鐘進 AEON 北谷 1F。",
      "feeding": "美國村戶外商店多無隔間，請優先赴「AEON 北谷 1F 授乳室」或「THE CALIF KITCHEN (Seaside 3F)」內用兼使用乾淨授乳室與熱水調乳。",
      "washBottom": "重度炸屎請走 3 分鐘至北谷町觀光情報中心人工肛門多目的洗槽，或進 AEON 北谷 1F 育嬰室洗手台用自備溫水沖洗。",
      "backupNear": "AEON 北谷 1F 藥妝/寶寶用品區（可現買日本尿布與副食品）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+Chatan+Shopping+Center"
    },
    "spot-ocean-tree": {
      "tier": "excellent",
      "tierLabel": "🟢 下榻旅宿・獨立衛浴廚具 100% 滿分",
      "primarySpot": "Ocean Tree 旅宿私密專屬衛浴＆開放式廚房",
      "diaper": "旅宿客廳大桌面與臥室床鋪隨時輕鬆更換，完全免排隊、免扛大包小包。",
      "feeding": "備有廚房熱水壺與乾淨奶瓶清洗台，24 小時隨時調乳與溫奶；長輩亦可一同照看。",
      "washBottom": "旅宿獨立浴室設有恆溫溫水蓮蓬頭，外出一整天回到住處或午休回房時可讓寶寶徹底溫水洗淨屁屁，最舒適衛生！",
      "backupNear": "出發前請務必在此洗完澡／換乾淨尿布＋裝滿保溫壺再出門",
      "gmapUrl": ""
    },
    "spot-costco-nanjo": {
      "tier": "good",
      "tierLabel": "🟡 館內有 1 間滑門個室・記得自備熱水",
      "primarySpot": "COSTCO 沖繩南城倉庫店 廁所旁「滑門式獨立授乳室（1間）」",
      "diaper": "授乳室內備有大型嬰兒換尿布台；一般男女廁所內亦各設有尿布換穿台。",
      "feeding": "授乳室為滑門隱私個室（附哺乳椅），但全館「只有 1 間」遇到假日可能需等候；⚠️ **館內無調乳給湯器**，務必自備保溫瓶熱開水。",
      "washBottom": "獨立授乳室內設有**專屬洗手台**，可搭配自備溫水與柔紙巾現場清理洗屁屁；人多等候時可退回自家大型車廂更換。",
      "backupNear": "回程 10–15 分鐘直達 Ocean Tree 或車程 12 分至道之驛糸滿",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Costco+Okinawa+Nanjo+Warehouse"
    },
    "spot-itoman-fish": {
      "tier": "excellent",
      "tierLabel": "🟢 緊鄰步行 1 分鐘「情報館」超完整設施",
      "primarySpot": "道之驛糸滿 敷地內「情報館（Information Center）」授乳室",
      "diaper": "魚市場旁即有寬敞的「情報館」與多目的廁所，內部設置專用尿布交換台與移動式嬰兒照護空間，乾淨又好推推車。",
      "feeding": "情報館設有安靜獨立授乳室，吃海鮮早餐時不用在外吹海風；建議搭配隨車保溫熱水調乳。",
      "washBottom": "情報館旁多目的廁所配備**人工肛門（オストメイト）深水洗槽**＋一般洗手台，若寶寶在車上炸屎，停在道之驛立刻洗淨最方便！",
      "backupNear": "車程 5 分鐘即達「SAN-A 潮崎購物城」大型哺乳室＋超市",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Michi-no-Eki+Itoman+Information+Center"
    },
    "spot-kokusai-dori": {
      "tier": "excellent",
      "tierLabel": "🟢 街頭 Ryubo 8F / 街中 Tenbusu 1F / 街尾 OPA 2F",
      "primarySpot": "「てんぶす那霸 1F 觀光案內所」＆「デパートリウボウ (Ryubo) 8F」",
      "diaper": "中段逛街走 1 分鐘進「てんぶす那霸 1F」（近星巴克／本案 D-Parking 旁）；縣廳側則進「Ryubo 百貨 8F」或多樓層尿布台；旭橋側進「那霸 OPA 2F」或「牧志公園多目的廁所」。",
      "feeding": "最推「Ryubo 百貨 8F 嬰兒休憩室」：帶鎖隔間、爸爸等候區、免費調乳熱水；「那霸 OPA 2F」設有完全個室「mamaro」（男女皆可用，無熱水）；「てんぶす 1F」亦可免費哺乳。",
      "washBottom": "「Ryubo 百貨 8F」備有**大型嬰兒調乳＆洗手洗屁水槽**；「第一牧志市場 2F」與「てんぶす那霸 1F」多目的廁所亦可搭配隨身溫水清潔。",
      "backupNear": "三點包圍國際通全段（街頭・街中・街尾皆 3–5 分鐘內可達）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Tenbusu+Naha+Kokusai+Dori"
    },
    "spot-makishi-market": {
      "tier": "excellent",
      "tierLabel": "🟢 2023 全新改建館內 2F 設授乳室＆乾淨廁所",
      "primarySpot": "第一牧志公設市場 2F（食堂同樓層）新設授乳室＆無障礙廁所",
      "diaper": "市場 2F 全新改建完成後設有清潔的尿布交換台與推車友善無障礙廁所，吃午餐不怕沒地方換。",
      "feeding": "市場 2F 備有獨立授乳室可使用；若遇用餐尖峰 12:30 滿房，出後門步行 4 分鐘即達「てんぶす那霸 1F 觀光案內所」哺乳室。",
      "washBottom": "市場 2F 多目的廁所洗手台空間足（建議自備溫水瓶混合清洗）；若須熱水請備妥保溫瓶。",
      "backupNear": "步行 4 分鐘：てんぶす那霸 1F 觀光案內所",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Makishi+Public+Market+Naha"
    },
    "spot-itoman-gyomin": {
      "tier": "nearby",
      "tierLabel": "🟠 在地獨立食堂無設施・餐前於鄰近據點處理",
      "primarySpot": "車程 4 分鐘：Ocean Tree 旅宿 或 道之驛糸滿情報館 / SAN-A 潮崎",
      "diaper": "漁民食堂屬在地小型熱門餐廳，店內廁所空間極為有限且無嬰兒換尿布台。",
      "feeding": "因本行程排定「回 Ocean Tree 休整後 17:30 才出發吃漁民食堂」，務必先於旅宿泡好奶餵完再出發；店內熱開水僅供飲用或向店員客氣詢問溫水。",
      "washBottom": "無專用清洗設施；若用餐時突發炸屎，立刻抱回車後座以隔尿墊＋40°C 溫水沖洗瓶處理，或餐後 4 分鐘回道之驛糸滿情報館／Ocean Tree 徹底洗淨。",
      "backupNear": "車程 4 分鐘：SAN-A 潮崎購物城（有嬰兒室） / 道之驛糸滿",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Michi-no-Eki+Itoman+Information+Center"
    },
    "spot-naminoue-shrine": {
      "tier": "nearby",
      "tierLabel": "🟠 僅女廁簡易尿布台・無哺乳室與熱水",
      "primarySpot": "參拜後車程 6–8 分鐘：「Ryubo 百貨 8F」或下一站「T 廣場 DFS 2F」",
      "diaper": "神社旁公共廁所部分女性廁間設有折疊尿布床，數量極少且為半戶外較老舊（男廁無台）；若天氣濕冷不建議長時間逗留更換。",
      "feeding": "⛩️ **無獨立授乳室與調乳熱水**：本行程僅停留 40 分鐘，建議早餐後於 Ocean Tree 餵飽再出門，或參拜完立刻開車直奔下一站「DFS 2F 超級授乳室」。",
      "washBottom": "⛩️ **無溫水洗屁槽**：請勿將髒尿布留置於神社一般垃圾桶（自備 BOS 防臭袋帶回車上），緊急炸屎請先以車內防水墊＋溫水瓶應急。",
      "backupNear": "車程 6 分鐘：パレットくもじ / デパートリウボウ (Ryubo 8F)",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Palette+Kumoji+Department+Ryubo"
    },
    "spot-dfs-okinawa": {
      "tier": "excellent",
      "tierLabel": "🟢 館內 2F 精品級獨立育嬰室（含微波爐・熱水）",
      "primarySpot": "T 廣場 by DFS 2F「帶鎖獨立授乳室（冷氣超強・可推進推車）」",
      "diaper": "2F 授乳室與多目的廁所內設潔淨換尿布台與專用尿布丟棄桶，人少安靜不用搶。",
      "feeding": "2F 為豪華單人獨立包廂（可反鎖），備有柔軟長沙發、小桌、**飲水機熱水、微波爐與冰箱**，泡奶溫副食品皆超優雅！",
      "washBottom": "2F 館內多目的廁所＋過個馬路即達「SAN-A 那霸 Main Place 1F/2F 嬰兒室」（設有專屬大洗槽可洗奶瓶與洗屁屁）。",
      "backupNear": "步行 3 分鐘對面即 SAN-A 那霸 Main Place（可順買尿布）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=T+Galleria+Okinawa+by+DFS"
    },
    "spot-eibun-soba": {
      "tier": "nearby",
      "tierLabel": "🟠 巷弄文青小店無設施・餐前先在 DFS 或牧志處理",
      "primarySpot": "上一站 DFS 2F 哺乳室，或步行 5–6 分鐘「第一牧志公設市場 2F」",
      "diaper": "EIBUN 為壺屋住宅區特色拉麵店，店內走廊與洗手間狹小，無設置換尿布台。",
      "feeding": "無哺乳室或給湯機；候位時可派 1 位大人帶寶寶在步行 5 分鐘內的「牧志市場 2F」或「てんぶす那霸 1F」舒適用完奶與換尿布再入座。",
      "washBottom": "店內不適合清洗嬰兒屁屁；若在車內備妥 40°C 保溫水沖洗瓶，或直接前往車程 5 分鐘內的「那霸 Main Place 2F 嬰兒室」。",
      "backupNear": "步行 5 分鐘：第一牧志公設市場 2F / てんぶす那霸 1F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Makishi+Public+Market+Naha"
    },
    "spot-sports-depo": {
      "tier": "good",
      "tierLabel": "🟡 館內可換尿布・完整哺乳過馬路進 Main Place",
      "primarySpot": "店內多目的廁所尿布台 ／ 車程 3 分鐘「SAN-A 那霸 Main Place 1F/2F」",
      "diaper": "Sports Depo 天久樂市商場區內多目的廁所配有基礎尿布台；同行旁有超市與 Best 電器，停車寬敞好帶推車。",
      "feeding": "Sports Depo 專賣店內無專用哺乳包廂與調乳機；如需安靜哺乳＋70°C 熱水，開車僅 3 分鐘即達同區「那霸 Main Place 1F/2F 育嬰室」。",
      "washBottom": "商場洗手台水溫偏涼，需要徹底溫水洗屁屁與奶瓶建議直接進 3 分鐘距離的「那霸 Main Place 2F 嬰兒室」。",
      "backupNear": "車程 3 分鐘（同新都心商圈）：SAN-A 那霸 Main Place 1F/2F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=San-A+Naha+Main+Place"
    },
    "spot-senagajima": {
      "tier": "good",
      "tierLabel": "🟡 各樓層有尿布台・⚠️ 無獨立哺乳室（備援 iias 8分）",
      "primarySpot": "Umikaji Terrace 1F/2F/3F 多目的廁所 ／ 車程 8 分「iias 豐崎」",
      "diaper": "瀨長島園區 **1F・2F・3F 多目的廁所皆各配有 1 座尿布換穿台**（事務局可洽借嬰兒推車）；戶外海風強請選較低遮蔽處。",
      "feeding": "⚠️ **島上商業區無專用獨立授乳室與調乳熱水**！建議事前備妥熱水保溫瓶於車內／遮蔽座餵奶，或就近洽詢島頂「琉球溫泉瀨長島飯店」。",
      "washBottom": "多目的廁所僅有冷水洗手台；若遇嚴重炸屎或需要完整溫水洗屁屁與吹暖氣換洗，開車 **8 分鐘往南即達 iias 沖繩豐崎（美食區旁頂級嬰兒室）**。",
      "backupNear": "往南僅 8 分鐘車程：iias 沖繩豐崎（順路回 Ocean Tree！）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=iias+Okinawa+Toyosaki"
    },
    "spot-maxvalu": {
      "tier": "good",
      "tierLabel": "🟡 24H 超市設無障礙廁所尿布台＋可現買尿布",
      "primarySpot": "MaxValu 豐見城店 多目的廁所（日用品區可急補尿布濕紙巾）",
      "diaper": "店內設有推車可進的無障礙多目的廁所與簡易尿布台，可滿足睡前最後一次換尿布。",
      "feeding": "無獨立授乳室與熱水機（晚間買晚餐食材停留時間短）；建議於車內後座使用自備保溫熱水或撐 10 分鐘回 Ocean Tree。",
      "washBottom": "無專用熱水洗槽；因此站距 Ocean Tree 僅約 10 分鐘車程，急況可用車上溫水壺擦洗後立刻回住宿浴室淋浴洗淨。",
      "backupNear": "車程 10 分鐘回 Ocean Tree / 車程 6 分鐘 iias 豐崎 (營業至21:00)",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=MaxValu+Tomigusuku+Okinawa"
    },
    "spot-daruma-temple": {
      "tier": "nearby",
      "tierLabel": "🟠 傳統清幽古寺無嬰兒室・結束直奔 PARCO",
      "primarySpot": "出發前於 Ocean Tree 處理好 → 參拜完車程 15 分「PARCO CITY」",
      "diaper": "達磨寺為山坡住宅區古剎，廟內僅一般信徒用洗手間，**無設置尿布台**。",
      "feeding": "🛕 **無授乳室與熱水**：早晨 08:45 出發前請先於旅宿餵完換好，停留約 35 分鐘後即將前往沖繩設備最強的 PARCO CITY。",
      "washBottom": "無清洗設施，請在隨車行李箱備妥防水尿布墊與溫水壺以備不時之需（或停至附近公園公廁＋車內清潔）。",
      "backupNear": "車程 15 分鐘直達 SAN-A 浦添 PARCO CITY（1F–3F 滿分育嬰室）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=SAN-A+Urasoe+West+Coast+PARCO+CITY"
    },
    "spot-seven-eleven-shuri": {
      "tier": "nearby",
      "tierLabel": "🟠 便利商店有客廁／可購熱水・建議速停進 PARCO",
      "primarySpot": "可買熱水瓶開水應急 ／ 15 分鐘後直抵「PARCO CITY 1F–3F」",
      "diaper": "首里 7-11 僅有一般客人洗手間，無專用尿布台，停車快買即走為主。",
      "feeding": "如需急補礦泉水、常溫鮮奶、嬰兒飲料或索取／購買熱開水非常方便，車上可直接調乳。",
      "washBottom": "無嬰兒洗槽；如剛好炸屎請在車內以隔尿墊＋濕巾／隨車溫水先緊急擦清，15 分鐘後進入 PARCO CITY 1F 大水槽徹底水洗。",
      "backupNear": "下一站 15 分鐘車程：SAN-A 浦添 PARCO CITY（逛足 5 小時）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=SAN-A+Urasoe+West+Coast+PARCO+CITY"
    },
    "spot-jojoen": {
      "tier": "excellent",
      "tierLabel": "🟢 同處 PARCO CITY 3F・步出門即五星級育嬰室",
      "primarySpot": "PARCO CITY 3F ベビーケアルーム（木育廣場／敘敘苑同樓層側）",
      "diaper": "3F 兒童親子區附近即設寬敞「ベビーケアルーム」，吃敘敘苑前後隨時能換乾淨尿布（亦設有兒童專用小馬桶）。",
      "feeding": "3F 育嬰室具備 **70°C 調乳給湯器** 與 **獨立帶鎖哺乳室**，爸爸也能在共用區調乳、坐等！",
      "washBottom": "3F 與 1F 育嬰室均配備寬大清洗槽＋溫室空調，烤肉用餐中途隨時離席 3 分鐘就能把寶寶洗得乾爽香噴噴。",
      "backupNear": "同棟 1F・2F（近 Akachan Honpo 阿卡將）亦有同等級大型育嬰室",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=SAN-A+Urasoe+West+Coast+PARCO+CITY"
    },
    "spot-parco-city": {
      "tier": "excellent",
      "tierLabel": "🟢 全沖繩最強親子聖地・1F/2F/3F 全設調乳＆洗台",
      "primarySpot": "PARCO CITY 1F・2F（Akachan Honpo 旁最寬敞）・3F（親子區旁）育嬰室",
      "diaper": "1F、2F、3F 皆設大型「ベビーケアルーム」，配 4–6 座軟墊尿布台、專用尿布除臭垃圾桶、體重身高計，男爸爸可進外區共換尿布！",
      "feeding": "每層皆有 **帶鎖女性專用哺乳包廂（推車可直入）** ＆ **70°C 調乳用給湯器**；2F「阿卡將 Akachan Honpo」更可現買各國嬰兒奶粉、副食品泥、濕巾與尿布。",
      "washBottom": "1F–3F 育嬰室俱全 **大型調乳與清潔水槽**（水溫適中、空間寬敞），加上空調恆溫，是這 5 天最適合徹底清洗與照顧寶寶的滿分大本營！",
      "backupNear": "1F/2F 橘色＆綠色區靠阿卡將最齊全，如遇 3F 排隊可搭電梯下樓",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=SAN-A+Urasoe+West+Coast+PARCO+CITY"
    },
    "spot-workman-plus": {
      "tier": "nearby",
      "tierLabel": "🟠 街邊專門店無設施・離開 PARCO 前先處理完",
      "primarySpot": "車程 10 分鐘回「SAN-A 那霸 Main Place」或出發前於 PARCO CITY 完成",
      "diaper": "WORKMAN Plus 為戶外工裝服飾獨立門市（空間緊湊），通常無嬰兒尿布台或僅極簡易顧客洗手間。",
      "feeding": "⚠️ **無哺乳室與熱水**：建議大人分批快速採購 25 分鐘，寶寶由家人於車內照顧，或上車前已在 PARCO CITY 完成喝奶換尿布。",
      "washBottom": "店內無清洗設施；若需換洗可開往下一站「那霸 Main Place (1F/2F 完整嬰兒室)」，車程約 10 分鐘。",
      "backupNear": "下一站 10 分鐘車程：SAN-A 那霸 Main Place (かつ乃屋同館)",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=San-A+Naha+Main+Place"
    },
    "spot-katsunoya": {
      "tier": "excellent",
      "tierLabel": "🟢 位於「那霸 Main Place」館內 1F/2F 雙育嬰室",
      "primarySpot": "SAN-A 那霸 Main Place 1F ＆ 2F ベビールーム（推 2F 給湯機較多）",
      "diaper": "用餐前後直接在同棟 1F 或 2F 嬰兒休息室換尿布，備多張換洗台與幼兒馬桶；館內超市區亦可購買尿布與嬰兒水。",
      "feeding": "1F・2F 皆有帶鎖哺乳個室與沙發，且備 **調乳用給湯器（網友實測 2F 多台給湯機更穩不易故障）**。",
      "washBottom": "嬰兒休息室內設有專屬洗手台可協助清洗屁屁與手部清潔；地下室內停車場動線直達電梯不怕夜間吹風。",
      "backupNear": "對面過街步行 3 分鐘即「T 廣場 DFS 2F 獨立授乳室（含微波爐）」",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=San-A+Naha+Main+Place"
    },
    "spot-tonkatsu-koyaji": {
      "tier": "nearby",
      "tierLabel": "🟠 小巷名店無設施・餐前先至牧志市場／Tenbusu 處理",
      "primarySpot": "步行 4–5 分鐘「第一牧志公設市場 2F」或「てんぶす那霸 1F」",
      "diaper": "職人炸豬排餐廳座位與洗手間空間小，無尿布台。",
      "feeding": "無哺乳室與給湯器；建議先於「第一牧志市場 2F 授乳室」或「てんぶす那霸 1F」完成換洗餵奶再走過來用餐。",
      "washBottom": "無專用清洗槽；若餐中突發狀況，請在附近停車場上車用自備溫水瓶清理或步行 4 分鐘進牧志市場 2F 多目的廁所。",
      "backupNear": "步行 4 分鐘：第一牧志公設市場 2F / てんぶす那霸 1F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Makishi+Public+Market+Naha"
    },
    "spot-toyosaki-roadside": {
      "tier": "excellent",
      "tierLabel": "🟢 情報中心有哺乳＆尿布台・過街 iias 豐崎超豪華",
      "primarySpot": "道之驛豐崎 觀光情報中心 ／ 過馬路車程 2 分「iias 沖繩豐崎」",
      "diaper": "道之驛豐崎觀光情報中心旁設有尿布交換台與多目的廁所；若遇人多想找更大空間，往南開 2 分鐘即達 iias 豐崎。",
      "feeding": "情報中心備有授乳空間；若要 **調乳用 70°C 給湯器** ＆ 寬敞沙發包廂，強烈推薦直接轉進僅隔 2 分鐘的「iias 沖繩豐崎 美食街旁嬰兒室」。",
      "washBottom": "⚠️ 需要大幅溫水沖洗屁屁或購買離境備品（有西松屋），開車 **2 分鐘進 iias 豐崎** 設有多間帶大水槽的一流哺乳室！",
      "backupNear": "車程 2 分鐘（600 公尺）：iias 沖繩豐崎（內有西松屋嬰兒專賣）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=iias+Okinawa+Toyosaki"
    },
    "spot-aeon-naha": {
      "tier": "excellent",
      "tierLabel": "🟢 3F「赤ちゃん休憩室 ＋ 爸爸可進家庭室」返台前大整裝",
      "primarySpot": "AEON 那霸店 3F 兒童樓層「赤ちゃん休憩室＆ファミリールーム」",
      "diaper": "3F 設有**最新改裝「ファミリールーム（家庭室）」**＋多台軟墊尿布台，螢幕直接顯示空位，爸爸推著大車也能進去幫忙換！",
      "feeding": "備多間推車直入帶鎖哺乳包廂、**調乳用給湯器（熱水免費無限用）** ＆ 稀有身高體重計；旁有嬰兒用品／副食品賣場可塞進托運行李。",
      "washBottom": "3F 嬰兒休息室內設有**大洗手台與專屬清理空間**，搭機前可在這裡幫寶寶從頭到腳徹底洗屁屁、換上最乾爽的新衣服再還車！",
      "backupNear": "同處小祿站旁，吃通堂拉麵前／後走路都能馬上進來用",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+Naha+Shopping+Center"
    },
    "spot-tondo-ramen": {
      "tier": "good",
      "tierLabel": "🟡 拉麵本店空間小・過馬路走 2 分即「AEON 那霸 3F」",
      "primarySpot": "步行 2 分鐘過馬路即達「AEON 那霸店 3F 嬰兒休息室」",
      "diaper": "通堂拉麵小祿本店木造和風座位為主、一般廁所無大型尿布台；直接停 AEON 或拉麵後走 2 分鐘到對面 AEON 3F 最快。",
      "feeding": "店內可詢問店員協助提供溫水，但強烈建議進食前後**步行 2 分鐘到 AEON 那霸 3F** 使用免費調乳給湯機與獨立哺乳包廂。",
      "washBottom": "吃飽後準備開車前往還車／機場前，過馬路到 **AEON 那霸 3F 嬰兒室大水槽** 洗好屁屁、換最後一片超乾爽尿布最完美！",
      "backupNear": "正對面過一條馬路（步行 2 分鐘）：AEON 那霸店 3F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=AEON+Naha+Shopping+Center"
    },
    "spot-naha-airport": {
      "tier": "excellent",
      "tierLabel": "🟢 航廈 1F/2F/3F/4F 全配育嬰室（男女共用＋帶鎖個室）",
      "primarySpot": "那霸機場 國際線／國內線各樓層「ベビールーム」（推薦 3F 報到／4F 美食街＆安檢後）",
      "diaper": "1F 抵達、2F 出發、3F 報到大廳、4F 國際線美食街與管制區登機門附近皆設尿布交換台與專用垃圾桶（前室男女均可進入協助）。",
      "feeding": "每間皆配備 **調乳用給湯器（70°C以上熱水）** ＆ **可反鎖獨立哺乳個室**，記得登機前將隨身保溫水倒掉（安檢後於免稅區育嬰室或洽咖啡廳再裝熱水）。",
      "washBottom": "航廈各樓層育嬰室均設獨立大洗手台與紙巾，過關前最後清場一次、安檢後登機前再檢查一次，一路舒爽飛回台灣！",
      "backupNear": "管制區內（出境安檢過後）登機門旁亦設有育嬰室可最終換洗",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Naha+Airport+International+Terminal"
    },
    "spot-san-a-shiozaki": {
      "tier": "excellent",
      "tierLabel": "🟢 南部購物城・館內完善授乳室與給湯器",
      "primarySpot": "SAN-A 潮崎購物城 1F「ベビー休憩室」",
      "diaper": "大型超市附設寬敞清潔尿布台與推車友善無障礙廁所，糸滿市區臨時找換尿布極佳。",
      "feeding": "備獨立授乳空間與調乳熱水機，超市亦可現購奶粉尿布與嬰兒麥茶。",
      "washBottom": "嬰兒休息室內洗手台完善，距 Ocean Tree 與漁民食堂皆僅 4 分鐘車程。",
      "backupNear": "車程 4 分鐘：道之驛糸滿 情報館",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=San-A+Shiozaki+City"
    },
    "spot-iias-toyosaki": {
      "tier": "excellent",
      "tierLabel": "🟢 雨備首選・各樓層頂級育嬰室＋西松屋",
      "primarySpot": "iias 沖繩豐崎 1F/2F/3F（美食街旁最寬敞）ベビールーム",
      "diaper": "每層多座換尿布台、站立換尿布台與專用垃圾桶，帶鎖哺乳個室環境極新乾淨。",
      "feeding": "備專用調乳用給湯器（冷水／熱水齊全）、獨立微波爐與多組舒適哺乳椅，館內還有「西松屋」可隨時補貨。",
      "washBottom": "設有大型調乳清潔水槽與兒童專用廁所，Day 3 雨備或 Day 5 離境前洗屁屁超級推薦！",
      "backupNear": "館內即達 DMM Kariyushi 水族館（同棟全室內聯通）",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=iias+Okinawa+Toyosaki"
    },
    "spot-dmm-aquarium": {
      "tier": "excellent",
      "tierLabel": "🟢 同處 iias 豐崎館內・全平緩室內冷氣授乳室",
      "primarySpot": "DMM Kariyushi 水族館館內 ＆ iias 豐崎共構樓層育嬰室",
      "diaper": "水族館內與共構商場 iias 皆配多座寬敞尿布台，全館無階梯推車順行無阻。",
      "feeding": "直通 iias 豐崎育嬰室備 70°C 給湯器與帶鎖哺乳包廂，餵完奶看樹懶企鵝超療癒。",
      "washBottom": "出入口多目的廁所與商場育嬰室洗手槽齊備，完美替代下雨天的戶外海景時段。",
      "backupNear": "同棟 iias 豐崎西松屋／美食區育嬰室",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=DMM+Kariyushi+Aquarium"
    },
    "spot-chura-sun-beach": {
      "tier": "good",
      "tierLabel": "🟡 沙灘公園無障礙廁所有尿布台・洗洗進 iias 2分",
      "primarySpot": "海灘公園管理棟無障礙廁所 ／ 步行・車程 2 分鐘「iias 豐崎」",
      "diaper": "園區公共無障礙廁所配有尿布台，但無獨立冷氣哺乳室與熱水。",
      "feeding": "哺乳／泡奶請直接移步旁邊 2 分鐘的「iias 沖繩豐崎」或「道之驛豐崎」。",
      "washBottom": "沙灘旁淋浴水柱多為常溫海水/冷水，給嬰兒洗屁屁請回旁邊 iias 豐崎清潔間。",
      "backupNear": "正後方過街即達 iias 沖繩豐崎",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Toyosaki+Chura+SUN+Beach"
    },
    "spot-gokoku-shrine": {
      "tier": "nearby",
      "tierLabel": "🟠 公園綠地無室內設施・建議過橋進小祿 AEON/Ryubo",
      "primarySpot": "奧武山公園站旁公廁多目的室 ／ 車程 5 分「AEON 那霸 3F」",
      "diaper": "奧武山公園站周邊公共無障礙廁所設有基礎尿布床，無冷氣授乳個室。",
      "feeding": "無獨立授乳室與給湯機，建議先於住宿處理完或驅車 5 分鐘至 AEON 那霸 3F。",
      "washBottom": "公廁僅一般洗手台，緊急請以隨車溫水瓶清潔後轉進 AEON 那霸 3F。",
      "backupNear": "車程 5 分鐘：AEON 那霸店 3F / Ryubo 百貨 8F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Okinawa+Gokoku+Shrine"
    },
    "spot-inaka-soba": {
      "tier": "nearby",
      "tierLabel": "🟠 老字號小店無設施・緊鄰「牧志公設市場 2F」",
      "primarySpot": "步行 2–3 分鐘「第一牧志公設市場 2F 授乳室」",
      "diaper": "400 日圓傳統市場老店內無廁所／尿布台，請先在隔壁新蓋好的「牧志公設市場 2F」換完尿布再來點餐。",
      "feeding": "無店內哺乳區；步行 3 分即達「第一牧志市場 2F」或「てんぶす那霸 1F」免費授乳室。",
      "washBottom": "市場 2F 多目的廁所可做基礎擦洗（建議隨身帶溫水瓶混合清洗）。",
      "backupNear": "步行 3 分鐘：第一牧志公設市場 2F / てんぶす那霸 1F",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Makishi+Public+Market+Naha"
    },
    "spot-shabu-nakama": {
      "tier": "good",
      "tierLabel": "🟡 店內設座敷與兒童椅・對面步行 1 分「Ryubo 7F/8F」全設施",
      "primarySpot": "島しゃぶしゃぶ NAKAMA 兒童椅／座敷區 ＋ 過馬路「Ryubo 百貨（Pallet Kumoji）7F/8F」",
      "diaper": "NAKAMA B1F 空間溫馨、洗手間未設大型尿布台；但步行僅 1–2 分鐘過縣廳北口馬路即是「デパートリウボウ (Ryubo) 7F／8F 嬰兒休息室」與 #01 縣民廣場地下多目的廁所。",
      "feeding": "店內提供兒童椅與無油煙座敷／半個室座位，可向親切店員洽借熱開水；如需帶鎖授乳包廂與 70°C 專用給湯器，吃飯前後進 Ryubo 7F/8F 僅步行 1 分鐘超近！",
      "washBottom": "店內僅基礎洗手台；若遇炸屎請直走 1 分鐘進 Ryubo 7F/8F 嬰兒休憩室使用**專屬嬰兒清潔大水槽**，乾爽回來繼續放心逛國際通與牧志市場。",
      "backupNear": "步行 1–2 分鐘過縣廳北口：デパートリウボウ (Ryubo) 7F／8F 授乳室",
      "gmapUrl": "https://www.google.com/maps/search/?api=1&query=Palette+Kumoji+Department+Ryubo"
    }
  }
};
