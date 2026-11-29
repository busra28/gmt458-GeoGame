
/* =========================================
   ROTA — TURKEY DISCOVERY GAME
========================================= */

const questions = {

  music: [
    {
      title: "CSO Ada",
      question: "Cumhurbaşkanlığı Senfoni Orkestrası'na ev sahipliği yapan modern müzik kompleksi hangi şehirdedir?",
      hint: "Türkiye'nin başkentini bul.",
      city: "Ankara",
      lat: 39.9342,
      lng: 32.8527,
      icon: "🎼",
      wiki: "CSO_Ada_Ankara",
      fact: "CSO Ada Ankara, konser salonları ve kültür alanlarıyla başkentin önemli sanat merkezlerinden biridir."
    },
    {
      title: "Aspendos",
      question: "Dünyanın en iyi korunmuş Roma dönemi tiyatrolarından biri, günümüzde konserlere de ev sahipliği yapmaktadır. Hangi şehirdedir?",
      hint: "Akdeniz kıyısındaki antik kentleriyle ünlü şehri bul.",
      city: "Antalya",
      lat: 36.9388,
      lng: 31.1728,
      icon: "🎭",
      wiki: "Aspendos",
      fact: "Aspendos Tiyatrosu Roma döneminden günümüze ulaşan en etkileyici yapılardan biridir."
    },
    {
      title: "Zorlu PSM",
      question: "Uluslararası müzikaller, konserler ve sahne sanatları etkinlikleriyle tanınan kültür kompleksi hangi şehirdedir?",
      hint: "Boğaz'ın iki yakasını birleştiren büyük metropolü düşün.",
      city: "İstanbul",
      lat: 41.0672,
      lng: 29.0167,
      icon: "🎤",
      wiki: "Zorlu_PSM",
      fact: "Zorlu PSM, İstanbul'da çok sayıda uluslararası sanatçı ve prodüksiyona ev sahipliği yapmaktadır."
    },
    {
      title: "Milyon Performance Hall",
      question: "Alternatif müzik konserleri ve canlı performanslarıyla bilinen bu mekân hangi şehirde yer alır?",
      hint: "İç Anadolu'nun önemli üniversite şehirlerinden birini bul.",
      city: "Ankara",
      lat: 39.9167,
      lng: 32.8543,
      icon: "🎸",
      wiki: "Ankara",
      fact: "Ankara, canlı müzik mekânları ve konser etkinlikleriyle önemli bir müzik merkezidir."
    },
    {
      title: "KüçükÇiftlik Park",
      question: "Açık hava konserleri ve festivallerin düzenlendiği bu etkinlik alanı hangi şehirdedir?",
      hint: "Taksim ve Maçka Parkı çevresini düşün.",
      city: "İstanbul",
      lat: 41.0434,
      lng: 28.9947,
      icon: "🎶",
      wiki: "KüçükÇiftlik_Park",
      fact: "KüçükÇiftlik Park, İstanbul'da açık hava konserleri ve festivaller için kullanılan önemli bir etkinlik alanıdır."
    },
    {
      title: "İzmir Arena",
      question: "Deniz kıyısında konser ve etkinliklere ev sahipliği yapan bu açık hava mekânı hangi şehirdedir?",
      hint: "Ege kıyısında, körfezi ve saat kulesiyle tanınan şehri bul.",
      city: "İzmir",
      lat: 38.4514,
      lng: 27.0910,
      icon: "🎵",
      wiki: "İzmir",
      fact: "İzmir, kıyı etkinlikleri ve açık hava konserleriyle canlı bir kültür hayatına sahiptir."
    }
  ],

  art: [
    {
      title: "Nemrut Dağı",
      question: "Dev heykelleri ve anıtsal tümülüsüyle ünlü tarihî alan hangi ilimizdedir?",
      hint: "Fırat Nehri çevresindeki Güneydoğu Anadolu şehirlerinden birini bul.",
      city: "Adıyaman",
      lat: 37.9805,
      lng: 38.7408,
      icon: "🗿",
      wiki: "Nemrut_Dağı",
      fact: "Nemrut Dağı, Kommagene Krallığı döneminden kalma dev heykelleriyle UNESCO Dünya Mirası Listesi'ndedir."
    },
    {
      title: "Efes Antik Kenti",
      question: "Celsus Kütüphanesi ve Büyük Tiyatro ile tanınan antik kent hangi il sınırları içerisindedir?",
      hint: "Ege kıyısında, antik İyonya kentlerinin bulunduğu bölgeyi düşün.",
      city: "İzmir",
      lat: 37.9411,
      lng: 27.3419,
      icon: "🏺",
      wiki: "Efes",
      fact: "Efes, Roma döneminin önemli kentlerinden biridir ve UNESCO Dünya Mirası Listesi'nde yer alır."
    },
    {
      title: "Topkapı Sarayı",
      question: "Osmanlı İmparatorluğu'nun uzun süre yönetim merkezi olan saray hangi şehirdedir?",
      hint: "Marmara ve Karadeniz'i birbirine bağlayan Boğaz'ın kıyısındaki metropolü düşün.",
      city: "İstanbul",
      lat: 41.0115,
      lng: 28.9833,
      icon: "👑",
      wiki: "Topkapı_Sarayı",
      fact: "Topkapı Sarayı yaklaşık dört yüzyıl boyunca Osmanlı padişahlarının ikametgâhı ve yönetim merkezi olmuştur."
    },
    {
      title: "Ani Harabeleri",
      question: "Orta Çağ'da önemli bir ticaret merkezi olan, surları ve kiliseleriyle tanınan antik şehir hangi ilimizdedir?",
      hint: "Türkiye'nin kuzeydoğu ucundaki sınır şehrini bul.",
      city: "Kars",
      lat: 40.5075,
      lng: 43.5725,
      icon: "⛪",
      wiki: "Ani",
      fact: "Ani Arkeolojik Alanı farklı uygarlıklardan kalan mimari eserleriyle UNESCO Dünya Mirası Listesi'ndedir."
    },
    {
      title: "Sümela Manastırı",
      question: "Sarp bir dağın yamacına inşa edilmiş tarihî manastır hangi ilimizdedir?",
      hint: "Karadeniz'in doğusunda, yaylalarıyla tanınan şehri düşün.",
      city: "Trabzon",
      lat: 40.6900,
      lng: 39.6580,
      icon: "⛪",
      wiki: "Sümela_Manastırı",
      fact: "Sümela Manastırı, Altındere Vadisi'ndeki sarp kayalıklar üzerine kurulmuştur."
    },
    {
      title: "Göbeklitepe",
      question: "Dünyanın bilinen en eski anıtsal tapınak alanlarından biri hangi ilimizdedir?",
      hint: "Mezopotamya'nın kuzeyinde, Fırat ve Dicle havzasına yakın şehri bul.",
      city: "Şanlıurfa",
      lat: 37.2231,
      lng: 38.9225,
      icon: "☀️",
      wiki: "Göbeklitepe",
      fact: "Göbeklitepe, yaklaşık 12 bin yıllık geçmişiyle insanlık tarihine ilişkin önemli bilgiler sunar."
    }
  ],

  sports: [
    {
      title: "Atatürk Olimpiyat Stadı",
      question: "UEFA Şampiyonlar Ligi finaline ev sahipliği yapmış büyük stadyum hangi şehirdedir?",
      hint: "İki kıtaya yayılan, Avrupa ile Asya'yı birleştiren şehri bul.",
      city: "İstanbul",
      lat: 41.0755,
      lng: 28.7653,
      icon: "🏟️",
      wiki: "Atatürk_Olimpiyat_Stadı",
      fact: "Atatürk Olimpiyat Stadı, 2005 ve 2023 UEFA Şampiyonlar Ligi finallerine ev sahipliği yapmıştır."
    },
    {
      title: "Tüpraş Stadyumu",
      question: "Boğaz kıyısına yakın konumuyla bilinen ve siyah-beyaz renklere sahip takımın maçlarını oynadığı stadyum hangi şehirdedir?",
      hint: "Dolmabahçe Sarayı'nın yakınındaki stadyumu bul.",
      city: "İstanbul",
      lat: 41.0390,
      lng: 28.9948,
      icon: "⚽",
      wiki: "Tüpraş_Stadyumu",
      fact: "Tüpraş Stadyumu, Beşiktaş'ın iç saha maçlarını oynadığı modern stadyumdur."
    },
    {
      title: "Konya Büyükşehir Stadyumu",
      question: "Modern mimarisi ve yüksek kapasitesiyle tanınan Anadolu stadyumu hangi şehirdedir?",
      hint: "Mevlana Müzesi ile tanınan İç Anadolu şehrini düşün.",
      city: "Konya",
      lat: 37.9916,
      lng: 32.4757,
      icon: "🏟️",
      wiki: "Konya_Büyükşehir_Belediye_Stadyumu",
      fact: "Konya Büyükşehir Stadyumu şehrin önemli futbol karşılaşmalarına ev sahipliği yapar."
    },
    {
      title: "19 Mayıs Stadyumu",
      question: "Başkentteki önemli futbol karşılaşmalarıyla özdeşleşmiş tarihî stadyum hangi şehirde bulunur?",
      hint: "Türkiye'nin yönetim merkezi olan İç Anadolu şehrini düşün.",
      city: "Ankara",
      lat: 39.9360,
      lng: 32.8450,
      icon: "🏃",
      wiki: "Ankara_19_Mayıs_Stadyumu",
      fact: "Ankara 19 Mayıs Stadyumu uzun yıllar başkentteki önemli spor karşılaşmalarına ev sahipliği yapmıştır."
    },
    {
      title: "Antalya Stadyumu",
      question: "Akdeniz kıyısında yer alan ve uluslararası futbol organizasyonlarına ev sahipliği yapan stadyum hangi şehirdedir?",
      hint: "Turkuaz kıyıları ve Toros Dağları'yla ünlü turizm şehrini düşün.",
      city: "Antalya",
      lat: 36.8841,
      lng: 30.6674,
      icon: "⚽",
      wiki: "Antalya_Stadyumu",
      fact: "Antalya Stadyumu şehrin önemli spor tesislerinden biridir."
    },
    {
      title: "Şükrü Saracoğlu Stadyumu",
      question: "Sarı-lacivert renklere sahip futbol kulübünün iç saha maçlarını oynadığı stadyum hangi şehirdedir?",
      hint: "Kadıköy ilçesini ve Boğaz'ın Anadolu yakasını düşün.",
      city: "İstanbul",
      lat: 40.9870,
      lng: 29.0360,
      icon: "🏆",
      wiki: "Şükrü_Saracoğlu_Stadyumu",
      fact: "Şükrü Saracoğlu Stadyumu, Fenerbahçe'nin iç saha maçlarını oynadığı Kadıköy'deki futbol stadyumudur."
    }
  ]

};


/* =========================================
   OYUN AYARLARI
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = id => document.getElementById(id);

  const screens = [
    $("homeScreen"),
    $("difficultyScreen"),
    $("gameScreen")
  ];

  const categoryNames = {
    music: "MUSIC",
    art: "ART & HISTORY",
    sports: "SPORTS"
  };

  const categoryIcons = {
    music: "♫",
    art: "🏛️",
    sports: "⚽"
  };

  const levels = {
    easy: {
      label: "KOLAY",
      time: 240,
      multiplier: 1
    },
    medium: {
      label: "ORTA",
      time: 180,
      multiplier: 1.25
    },
    hard: {
      label: "ZOR",
      time: 150,
      multiplier: 1.5
    }
  };

  const sets = {
    easy: [
      ...questions.music.slice(0, 2).map(q => ({...q, category:"music"})),
      ...questions.art.slice(0, 2).map(q => ({...q, category:"art"})),
      ...questions.sports.slice(0, 2).map(q => ({...q, category:"sports"}))
    ],

    medium: [
      ...questions.music.slice(2, 4).map(q => ({...q, category:"music"})),
      ...questions.art.slice(2, 4).map(q => ({...q, category:"art"})),
      ...questions.sports.slice(2, 4).map(q => ({...q, category:"sports"}))
    ],

    hard: [
      ...questions.music.slice(4, 6).map(q => ({...q, category:"music"})),
      ...questions.art.slice(4, 6).map(q => ({...q, category:"art"})),
      ...questions.sports.slice(4, 6).map(q => ({...q, category:"sports"}))
    ]
  };


  /* =========================================
     HARİTA AYARLARI
  ========================================= */

  const BOUNDS = L.latLngBounds(
    [[35.5, 25.2], [42.5, 45.2]]
  );

  const TILE_URL =
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}";


  let homeMap = null;
  let map = null;
  let tileLayer = null;

  let level = "medium";
  let active = [];
  let q = null;

  let index = 0;
  let score = 0;
  let time = 180;
  let tries = 3;
  let best = Infinity;

  let timer = null;
  let ended = false;
  let locked = false;

  let guess = null;
  let target = null;
  let route = null;
  let radar = null;
  let last = null;

  let results = [];
  let chart = null;

  let sound = true;
  let audio = null;


  /* =========================================
     EKRAN GEÇİŞLERİ
  ========================================= */

  function screen(id) {

    screens.forEach(s => {
      s.classList.add("hidden");
    });

    $(id).classList.remove("hidden");

    if (id === "gameScreen" && map) {
      setTimeout(() => {
        map.invalidateSize(true);
        map.fitBounds(BOUNDS, {
          padding: [15, 15],
          animate: false
        });
      }, 250);
    }
  }


  function shuffle(array) {

    const a = [...array];

    for (let i = a.length - 1; i > 0; i--) {

      const j = Math.floor(Math.random() * (i + 1));

      [a[i], a[j]] = [a[j], a[i]];
    }

    return a;
  }


  function stop() {
    clearInterval(timer);
    timer = null;
  }


  function home() {

    stop();

    $("answerOverlay").classList.add("hidden");
    $("gameOverOverlay").classList.add("hidden");

    screen("homeScreen");

    if (homeMap) {
      setTimeout(() => homeMap.invalidateSize(true), 100);
    }
  }


  /* =========================================
     ANA EKRAN GERÇEK HARİTA
  ========================================= */

  function initHomeMap() {

    if (homeMap || !window.L) return;

    homeMap = L.map("homeMap", {

      center: [39, 35.5],
      zoom: 5.5,

      minZoom: 5.5,
      maxZoom: 5.5,

      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      dragging: false,
      touchZoom: false,
      keyboard: false,

      attributionControl: false,
      zoomSnap: 0
    });

    L.tileLayer(TILE_URL, {

      minZoom: 5,
      maxZoom: 9,
      noWrap: true,
      attribution: "Tiles © Esri"

    }).addTo(homeMap);

    L.polyline(
      [
        [41.0082, 28.9784],
        [40.5, 30.8],
        [39.9334, 32.8597],
        [38.4237, 27.1428]
      ],
      {
        color: "#65e1c3",
        weight: 3,
        opacity: .85,
        dashArray: "9 12"
      }
    ).addTo(homeMap);

    [
      [41.0082, 28.9784],
      [39.9334, 32.8597],
      [38.4237, 27.1428]
    ].forEach(point => {

      L.circleMarker(point, {
        radius: 6,
        color: "#ffffff",
        weight: 3,
        fillColor: "#22c5ad",
        fillOpacity: 1
      }).addTo(homeMap);

    });

    setTimeout(() => {
      homeMap.invalidateSize(true);
    }, 300);
  }


  /* =========================================
     OYUN HARİTASI
  ========================================= */

  function initMap() {

    if (map) {

      setTimeout(() => {
        map.invalidateSize(true);

        map.fitBounds(BOUNDS, {
          padding: [15, 15],
          animate: false
        });

      }, 200);

      return;
    }

    map = L.map("map", {

      center: [39, 35.5],
      zoom: 6,

      minZoom: 5.5,
      maxZoom: 11,

      zoomControl: true,

      scrollWheelZoom: true,
      doubleClickZoom: true,

      maxBounds: BOUNDS,
      maxBoundsViscosity: 1,

      worldCopyJump: false,

      zoomSnap: .5,
      zoomDelta: .5
    });

    tileLayer = L.tileLayer(TILE_URL, {

      minZoom: 5,
      maxZoom: 11,

      noWrap: true,
      bounds: BOUNDS,

      attribution: "Tiles © Esri"

    }).addTo(map);

    tileLayer.on("tileerror", () => {

      $("mapHint").textContent =
        "Harita yüklenirken sorun oluştu. Sayfayı yenilemeyi dene.";

    });

    map.fitBounds(BOUNDS, {
      padding: [15, 15],
      animate: false
    });

    map.on("click", clickMap);

    setTimeout(() => {
      map.invalidateSize(true);
    }, 300);
  }


  function clearLayers() {

    [guess, target, route, radar].forEach(layer => {

      if (layer && map) {
        map.removeLayer(layer);
      }

    });

    guess = null;
    target = null;
    route = null;
    radar = null;
    last = null;
  }


  /* =========================================
     OYUNU BAŞLAT
  ========================================= */

  function begin(selectedLevel) {

    level = selectedLevel;

    active = shuffle(sets[level]);

    index = 0;
    score = 0;

    time = levels[level].time;

    tries = 3;
    best = Infinity;

    ended = false;
    locked = false;

    results = [];

    stop();

    $("answerOverlay").classList.add("hidden");
    $("gameOverOverlay").classList.add("hidden");

    $("difficultyStatus").textContent =
      levels[level].label + " SEVİYE";

    screen("gameScreen");

    initMap();

    scoreUI();
    timeUI();

    loadQ();

    timer = setInterval(() => {

      if (ended) return;

      time--;

      timeUI();

      if (time <= 0) {
        finish("Süren doldu!");
      }

    }, 1000);

    tone(520, .12);
  }


  /* =========================================
     SORU YÜKLE
  ========================================= */

  function loadQ() {

    if (index >= active.length) {
      finish("Tüm görevleri tamamladın!");
      return;
    }

    q = active[index];

    tries = 3;
    best = Infinity;

    locked = false;

    clearLayers();

    $("categoryLabel").textContent =
      categoryNames[q.category];

    $("questionIcon").textContent =
      categoryIcons[q.category];

    $("questionNumber").textContent =
      `${String(index + 1).padStart(2, "0")} / 06`;

    $("questionTitle").textContent = q.title;
    $("questionText").textContent = q.question;
    $("hintText").textContent = q.hint;

    $("progressText").textContent =
      `${index} / 6`;

    $("progressBar").style.width =
      `${index / 6 * 100}%`;

    $("distanceDisplay").textContent = "—";

    $("mapHint").textContent =
      "Hedef olduğunu düşündüğün konuma tıkla.";

    $("feedbackText").textContent =
      "Haritada hedefini bul.";

    $("feedback").className = "feedback";

    $("nextButton").classList.add("hidden");

    attemptUI();

    if (map) {

      map.fitBounds(BOUNDS, {
        padding: [15, 15],
        animate: true,
        duration: .5
      });

      setTimeout(() => map.invalidateSize(true), 150);
    }
  }


  /* =========================================
     HARİTADA TAHMİN
  ========================================= */

  function clickMap(e) {

    if (
      ended ||
      locked ||
      !$("answerOverlay").classList.contains("hidden")
    ) return;

    if (!BOUNDS.contains(e.latlng)) {

      $("mapHint").textContent =
        "Türkiye sınırları içerisinde tahmin yap.";

      return;
    }

    const lat = e.latlng.lat;
    const lng = e.latlng.lng;

    last = [lat, lng];

    if (guess) {
      map.removeLayer(guess);
    }

    guess = L.marker([lat, lng], {

      icon: L.divIcon({
        className: "",
        html: '<div class="guess-marker"></div>',
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      })

    }).addTo(map);

    const d = distance(lat, lng, q.lat, q.lng);

    best = Math.min(best, d);

    $("distanceDisplay").textContent =
      best.toFixed(1) + " km";

    if (d <= 25) {
      correct(d);
      return;
    }

    tries--;

    tone(185, .12, "sawtooth", .035);

    $("map").classList.remove("map-shake");

    void $("map").offsetWidth;

    $("map").classList.add("map-shake");

    attemptUI();

    if (tries > 0) {

      feedback(
        d < 100
          ? "Çok yaklaştın! Biraz daha dikkatli dene."
          : d < 300
            ? "Fena değil ama hedef biraz daha uzakta."
            : "Bu konum hedeften oldukça uzak. Tekrar dene!",
        "error"
      );

    } else {

      reveal();

    }
  }


  /* =========================================
     HAVERSINE MESAFE HESABI
  ========================================= */

  function distance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const rad = x => x * Math.PI / 180;

    const dLat = rad(lat2 - lat1);
    const dLon = rad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );
  }


  /* =========================================
     HEDEF İŞARETLEYİCİ
  ========================================= */

  function marker(lat, lng) {

    if (target) {
      map.removeLayer(target);
    }

    target = L.marker([lat, lng], {

      icon: L.divIcon({
        className: "",
        html: '<div class="target-marker">✦</div>',
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      })

    }).addTo(map);
  }


  /* =========================================
     ROTA ÇİZİMİ
  ========================================= */

  function discovery() {

    marker(q.lat, q.lng);

    if (last) {

      const middle = [
        (last[0] + q.lat) / 2 + .4,
        (last[1] + q.lng) / 2
      ];

      const points = [];

      for (let i = 0; i <= 36; i++) {

        const t = i / 36;

        const a = (1 - t) ** 2;
        const b = 2 * (1 - t) * t;
        const c = t ** 2;

        points.push([
          a * last[0] + b * middle[0] + c * q.lat,
          a * last[1] + b * middle[1] + c * q.lng
        ]);
      }

      route = L.polyline(points, {

        color: "#16b9aa",
        weight: 4,
        opacity: .95,
        dashArray: "8 9",
        className: "discovery-route"

      }).addTo(map);
    }

    radar = L.circle([q.lat, q.lng], {

      radius: 25000,
      color: "#f18c83",
      weight: 2,
      dashArray: "6 7",
      fillColor: "#f7b15f",
      fillOpacity: .16

    }).addTo(map);

    // Cevap verildiğinde hedefe yakınlaş
    map.flyTo(
      [q.lat, q.lng],
      8.5,
      { duration: 1.1 }
    );
  }


  /* =========================================
     DOĞRU CEVAP
  ========================================= */

  function correct(d) {

    locked = true;

    const points = Math.max(
      100,
      Math.round((600 - d * 12) * levels[level].multiplier)
    );

    score += points;

    results.push({
      label: q.title,
      distance: Number(d.toFixed(1))
    });

    scoreUI();

    discovery();

    victory();

    $("answerQuestionCount").textContent =
      `${String(index + 1).padStart(2, "0")} / 06`;

    $("answerEyebrow").textContent =
      levels[level].label + " · " + categoryNames[q.category];

    $("answerTitle").textContent = q.title;

    $("answerDescription").textContent = q.fact;

    $("answerFact").textContent =
      "📍 Konum: " + q.city;

    $("answerDistance").textContent =
      `Tahminin ile hedef arasındaki mesafe: ${d.toFixed(1)} km`;

    imageFor(q.wiki);

    $("progressText").textContent =
      `${index + 1} / 6`;

    $("progressBar").style.width =
      `${(index + 1) / 6 * 100}%`;

    feedback("Harika! Doğru konumu buldun.", "success");

    setTimeout(() => {
      $("answerOverlay").classList.remove("hidden");
    }, 500);
  }


  /* =========================================
     DENEMELER BİTTİ
  ========================================= */

  function reveal() {

    locked = true;

    discovery();

    results.push({
      label: q.title,
      distance: Number(best.toFixed(1))
    });

    $("answerQuestionCount").textContent =
      `${String(index + 1).padStart(2, "0")} / 06`;

    $("answerEyebrow").textContent =
      "LOCATION REVEALED";

    $("answerTitle").textContent =
      q.title + " — " + q.city;

    $("answerDescription").textContent =
      "Üç denemede doğru konumu bulamadın. " + q.fact;

    $("answerFact").textContent =
      "📍 Doğru konum: " + q.city;

    $("answerDistance").textContent =
      "En yakın tahminin: " + Math.round(best) + " km";

    imageFor(q.wiki);

    $("progressText").textContent =
      `${index + 1} / 6`;

    $("progressBar").style.width =
      `${(index + 1) / 6 * 100}%`;

    feedback("Doğru konum haritada gösterildi.", "error");

    setTimeout(() => {
      $("answerOverlay").classList.remove("hidden");
    }, 450);
  }


  /* =========================================
     YER FOTOĞRAFI
  ========================================= */

  async function imageFor(page) {

    const img = $("answerPhoto");
    const fallback = $("photoFallback");

    img.style.display = "none";
    fallback.style.display = "grid";

    img.src = "";

    try {

      const response = await fetch(
        "https://tr.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(page)
      );

      if (!response.ok) throw new Error("Fotoğraf bulunamadı");

      const data = await response.json();

      if (data.thumbnail?.source) {

        img.onload = () => {
          img.style.display = "block";
          fallback.style.display = "none";
        };

        img.onerror = () => {
          img.style.display = "none";
          fallback.style.display = "grid";
        };

        img.src = data.thumbnail.source;
      }

    } catch (error) {
      console.warn("Fotoğraf yüklenemedi:", error);
    }
  }


  /* =========================================
     ARAYÜZ GÜNCELLEMELERİ
  ========================================= */

  function attemptUI() {

    $("attemptDisplay").textContent =
      [0, 1, 2]
        .map(i => i < tries ? "●" : "○")
        .join(" ");
  }


  function feedback(message, type = "") {

    $("feedbackText").textContent = message;

    $("feedback").className = "feedback " + type;
  }


  function scoreUI() {

    $("scoreDisplay").textContent =
      String(score).padStart(5, "0");
  }


  function timeUI() {

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    $("timeDisplay").textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    $("timeDisplay").style.color =
      time <= 30 ? "#e97869" : "";
  }


  /* =========================================
     SES MOTORU
  ========================================= */

  function tone(
    frequency,
    duration = .12,
    type = "sine",
    volume = .035
  ) {

    if (!sound) return;

    try {

      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      audio = audio || new AudioContextClass();

      if (audio.state === "suspended") {
        audio.resume();
      }

      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = type;

      oscillator.frequency.setValueAtTime(
        frequency,
        audio.currentTime
      );

      gain.gain.setValueAtTime(
        volume,
        audio.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        .001,
        audio.currentTime + duration
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start();
      oscillator.stop(audio.currentTime + duration);

    } catch (error) {
      console.warn("Ses motoru başlatılamadı.");
    }
  }


  /* =========================================
     ZAFER ANİMASYONU
  ========================================= */

  function victory() {

    [523, 659, 784, 1046].forEach((frequency, i) => {
      setTimeout(() => tone(frequency, .2, "sine", .04), i * 100);
    });

    const colors = [
      "#76dfc2",
      "#b7e96c",
      "#f7b15f",
      "#f18c83",
      "#a99ae8"
    ];

    for (let i = 0; i < 38; i++) {

      const piece = document.createElement("i");

      piece.className = "confetti-piece";

      piece.style.left = Math.random() * 100 + "vw";

      piece.style.background = colors[i % colors.length];

      piece.style.setProperty(
        "--fall-x",
        (Math.random() * 170 - 85) + "px"
      );

      piece.style.animationDelay =
        Math.random() * .3 + "s";

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 1900);
    }
  }


  /* =========================================
     SONRAKİ SORU
  ========================================= */

  function next() {

    $("answerOverlay").classList.add("hidden");

    index++;

    loadQ();
  }


  /* =========================================
     OYUN SONU
  ========================================= */

  function finish(reason = "") {

    if (ended) return;

    ended = true;

    stop();

    $("answerOverlay").classList.add("hidden");

    $("finalScore").textContent =
      String(score).padStart(5, "0");

    $("finalMessage").textContent =
      score >= 2500
        ? "Muhteşem! Sen gerçek bir ROTA kaşifisin."
        : score >= 1500
          ? "Çok iyi iş çıkardın. Türkiye'yi oldukça iyi tanıyorsun."
          : score >= 700
            ? "Güzel bir başlangıç. Yeni keşiflere devam!"
            : reason || "Türkiye'yi keşfetmeye devam et!";

    $("gameOverOverlay").classList.remove("hidden");

    renderChart();

    tone(523, .16);
  }


  /* =========================================
     PERFORMANS GRAFİĞİ
  ========================================= */

  function renderChart() {

    if (!window.Chart) return;

    if (chart) {
      chart.destroy();
    }

    chart = new Chart($("performanceChart"), {

      type: "bar",

      data: {

        labels: results.map(
          (result, i) => (i + 1) + ". " + result.label
        ),

        datasets: [{

          label: "Tahmin sapması (km)",

          data: results.map(result => result.distance),

          backgroundColor: results.map(
            result => result.distance <= 25
              ? "#16b9aa"
              : "#f7b15f"
          ),

          borderRadius: 8,
          borderSkipped: false

        }]
      },

      options: {

        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: false
          }
        },

        scales: {

          x: {
            ticks: {
              color: "#718c99",
              maxRotation: 35,
              font: { size: 9 }
            },
            grid: {
              display: false
            }
          },

          y: {
            beginAtZero: true,

            title: {
              display: true,
              text: "KM",
              color: "#8299a2"
            },

            ticks: {
              color: "#8299a2"
            },

            grid: {
              color: "rgba(130,153,178,.16)"
            }
          }
        }
      }
    });
  }


  /* =========================================
     BUTONLAR
  ========================================= */

  $("startButton").addEventListener("click", () => {

    tone(440, .1);

    screen("difficultyScreen");
  });


  $("difficultyHomeButton").addEventListener(
    "click",
    home
  );

  $("gameHomeButton").addEventListener(
    "click",
    home
  );

  $("finalHomeButton").addEventListener(
    "click",
    home
  );


  /* =========================================
     ZORLUK KARTLARI
  ========================================= */

  document.querySelectorAll(".difficulty-card").forEach(card => {

    card.addEventListener("click", () => {

      begin(card.dataset.difficulty);

    });

    card.addEventListener("pointermove", e => {

      if (e.pointerType === "touch") return;

      const rect = card.getBoundingClientRect();

      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;

      card.style.transform =
        `perspective(850px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });

  });


  /* =========================================
     SES AÇ / KAPAT
  ========================================= */

  $("soundToggle").addEventListener("click", () => {

    sound = !sound;

    $("soundToggle").textContent =
      sound ? "♫ SES AÇIK" : "♫ SES KAPALI";

    $("soundToggle").setAttribute(
      "aria-pressed",
      String(sound)
    );

    if (sound) tone(660, .12);
  });


  /* =========================================
     DİĞER OYUN BUTONLARI
  ========================================= */

  $("continueButton").addEventListener("click", next);

  $("restartButton").addEventListener("click", () => {
    begin(level);
  });

  $("playAgainButton").addEventListener("click", () => {

    $("gameOverOverlay").classList.add("hidden");

    screen("difficultyScreen");
  });


  /* =========================================
     BAŞLANGIÇ
  ========================================= */

  initHomeMap();

  console.log("ROTA hazır: 3 zorluk, 18 görev.");

});
