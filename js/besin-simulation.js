/* ==========================================================================
   BioLab 10 — Ödev 02: Farklı Besin Gruplarından Enerji Eldesi Simülasyonu
   MEB 10. Sınıf Biyoloji (TYMM) — 8. Etkinlik (s. 63–65)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const state = {
    nutrient: "all",   // "all" | "carb" | "glycerol" | "fatty" | "protein"
    aaCarbon: "all",   // "all" | "3c" | "2c" | "45c"
    step: 0,           // 0..4
    playing: false,
    speed: 1,
    timerId: null
  };

  const NUTRIENT_PROFILES = {
    all: {
      badge: "KARŞILAŞTIRMA",
      color: "#0f9d8a",
      entry: "Besine Göre Farklı",
      gly: "Glikoz & Gliserol",
      nh3Html: '<span class="nh3-alert-pill">Sadece Protein</span>',
      order: "1. K → 2. Y → 3. P",
      water: "En Çok Yağda",
      atpLabel: "Yağ > Prot > Karb",
      atpPct: 100,
      atpDetail: "Birim kütlede (1 g) enerji verimi: Yağ (~9 kcal) > Protein (~4,3 kcal) > Karbonhidrat (~4,2 kcal).",
      deamText: "Karşılaştırmalı modda yalnızca Protein (amino asit) yolunda deaminasyon ile NH₃ açığa çıkar.",
      steps: [
        {
          title: "Tüm Besin Grupları Ortak Enerji Kavşağında",
          desc: "Karbonhidratlar, yağlar ve proteinler sindirilerek yapı taşlarına ayrılır ve karbon sayılarına göre oksijenli solunumun farklı basamaklarından tepkimeye katılırlar. Yukarıdan tek bir besin seçebilir veya 'Oynat' ile adım adım izleyebilirsiniz."
        },
        {
          title: "1. Adım: Sindirim & Hazırlık (Proteinlerde Deaminasyon)",
          desc: "Polimerler monomerlerine (Glikoz, Gliserol, Yağ Asitleri, Amino Asitler) ayrılır. Amino asitler solunuma girmeden önce amino gruplarını (-NH₂) kaybeder (deaminasyon) ve amonyak (NH₃) açığa çıkar."
        },
        {
          title: "2. Adım: Farklı Basamaklardan Solunuma Katılım",
          desc: "Glikoz glikolizin başından, Gliserol (3C) glikolizin ara basamağından, Yağ Asitleri (2C) Asetil-CoA'dan; Amino Asitler ise karbon sayısına göre 3C Piruvat, 2C Asetil-CoA veya 4C–5C Krebs basamaklarından katılır."
        },
        {
          title: "3. Adım: Ortak Kavşak — Krebs Döngüsü",
          desc: "Hangi besin grubu kullanılırsa kullanılsın, oksijenli solunumda her besin Krebs döngüsüne girer! Döngüde CO₂ çıkışı gerçekleşir, ATP, NADH ve FADH₂ üretilir."
        },
        {
          title: "4. Adım: Ortak Son Aşama — ETS & Enerji Bilançosu",
          desc: "Tüm besinlerden elde edilen NADH ve FADH₂ elektronlarını kristadaki ETS'ye aktarır. Son elektron alıcısı O₂ ile H₂O oluşur ve ATP'lerin büyük çoğunluğu üretilir."
        }
      ]
    },
    carb: {
      badge: "KARBONHİDRAT • GLİKOZ (6C)",
      color: "#0284c7",
      entry: "Glikolizin En Başı",
      gly: "✓ Baştan Katılır",
      nh3Html: '<span class="nh3-safe-pill">✓ YOK</span>',
      order: "1. Sıra (Birincil)",
      water: "Orta (6 H₂O / Glikoz)",
      atpLabel: "~4,2 kcal / gram",
      atpPct: 46,
      atpDetail: "Hücrenin birincil ve en hızlı enerji kaynağıdır; daha az O₂ ile hızla parçalanır.",
      deamText: "Karbonhidratların yapısında azot (N) bulunmadığı için deaminasyon olmaz ve NH₃ açığa çıkmaz.",
      steps: [
        {
          title: "Karbonhidratlar — Birincil & En Hızlı Yakıt (Glikoz 6C)",
          desc: "Hücreler enerji ihtiyacını ilk sırada karbonhidratlardan (glikoz) karşılar. Beyin ve sinir hücreleri öncelikli olarak glikozu kullanır."
        },
        {
          title: "1. Adım: Glikoz Sitoplazmaya Girer",
          desc: "6 karbonlu glikoz (C₆H₁₂O₆) hücre sitoplazmasında doğrudan glikoliz enzimleriyle buluşur; ekstra bir deaminasyon adımı gerekmez."
        },
        {
          title: "2. Adım: Glikolizin En Başından Tam Yolculuk",
          desc: "Glikoz (6C) sitoplazmada glikolizin en başından girerek 2 molekül Piruvata (3C) parçalanır (Net 2 ATP, 2 NADH); ardından mitokondride Asetil-CoA'ya (2C) dönüşür."
        },
        {
          title: "3. Adım: Krebs Döngüsü (Matriks)",
          desc: "Oluşan 2 Asetil-CoA Krebs döngüsüne katılır; CO₂, ATP, NADH ve FADH₂ üretilir."
        },
        {
          title: "4. Adım: ETS — Temiz & Hızlı ATP Üretimi",
          desc: "NADH ve FADH₂ elektronlarını kristadaki ETS'ye aktarır. Sonuçta CO₂, H₂O, ATP ve ısı oluşur; azotlu atık (NH₃) kesinlikle çıkmaz."
        }
      ]
    },
    glycerol: {
      badge: "YAĞ • GLİSEROL (3C)",
      color: "#d97706",
      entry: "Glikoliz Ara Basamağı",
      gly: "✓ 3C Ara Basamaktan",
      nh3Html: '<span class="nh3-safe-pill">✓ YOK</span>',
      order: "2. Sıra (Yağlar)",
      water: "Yüksek",
      atpLabel: "Yağ Bileşeni (3C)",
      atpPct: 68,
      atpDetail: "Gliserol 3 karbonlu olduğu için glikolizin ortasındaki 3C ara bileşik (PGAL) düzeyinden girer.",
      deamText: "Gliserol yapısında yalnızca C, H ve O atomları bulunur; deaminasyon olmaz ve NH₃ oluşmaz.",
      steps: [
        {
          title: "Yağların 1. Kolu: Gliserol (3 Karbonlu)",
          desc: "Trigliseritlerin (nötral yağların) hidroliziyle açığa çıkan 3 karbonlu gliserol, yağ asitlerinden farklı bir kapıdan solunuma katılır."
        },
        {
          title: "1. Adım: Gliserolün 3C Ara Bileşiğe Dönüşümü",
          desc: "Sitoplazmada bulunan 3 karbonlu gliserol, glikolizin ara ürünü olan 3 karbonlu bileşiğe (PGAL) dönüştürülür."
        },
        {
          title: "2. Adım: Glikoliz Ara Basamağı → Piruvat → Asetil-CoA",
          desc: "Glikolizin başlangıç kısmını atlayıp doğrudan 3C ara basamaktan girer; Piruvata, ardından mitokondride Asetil-CoA'ya dönüşür."
        },
        {
          title: "3. Adım: Krebs Döngüsüne Katılım",
          desc: "Asetil-CoA Krebs döngüsüne girerek CO₂, NADH, FADH₂ ve ATP üretimini sağlar."
        },
        {
          title: "4. Adım: ETS & Son Ürünler",
          desc: "Taşınan elektronlarla ETS'de yüksek ATP üretilir; CO₂ ve H₂O oluşur, azotlu atık (NH₃) çıkmaz."
        }
      ]
    },
    fatty: {
      badge: "YAĞ • YAĞ ASİTLERİ (2C × n)",
      color: "#ea580c",
      entry: "Doğrudan Asetil-CoA",
      gly: "✕ Glikolize Girmez!",
      nh3Html: '<span class="nh3-safe-pill">✓ YOK</span>',
      order: "2. Sıra (Göç / Açlık)",
      water: "En Yüksek! (Göçmen Kuş)",
      atpLabel: "~9,0 kcal / gram (MAX!)",
      atpPct: 100,
      atpDetail: "En çok hidrojen (H) atomu içerdiğinden birim kütlede EN FAZLA ATP ve EN FAZLA metabolik su (H₂O) üretir!",
      deamText: "Yağ asitlerinde azot yoktur; NH₃ çıkmaz. Ancak çok fazla H içerdiğinden yıkımı için daha fazla O₂ gerekir.",
      steps: [
        {
          title: "Yağların 2. Kolu: Yağ Asitleri — En Yüksek Enerji Deposu",
          desc: "Sayfa 63'teki Kıyı Çamurçulluğu gibi göçmen kuşlar binlerce km durmadan uçmak için yağ depolar. Yağ asitleri uzun karbon-hidrojen zincirleridir."
        },
        {
          title: "1. Adım: Glikolizi Atlayıp Mitokondriye Geçiş",
          desc: "Yağ asitleri sitoplazmadaki glikolize HİÇ katılmaz! Doğrudan mitokondri matriksine geçerek 2 karbonlu parçalara ayrılmaya hazırlanır."
        },
        {
          title: "2. Adım: 2 Karbonlu Parçalanma → Çok Sayıda Asetil-CoA",
          desc: "Uzun yağ asidi zinciri ikişer karbonlu parçalara ayrılır (beta oksidasyon). Her 2C parça bir Asetil-CoA oluşturur (örneğin 16C yağ asidinden 8 Asetil-CoA!)."
        },
        {
          title: "3. Adım: Krebs Döngüsünde Çoklu Tur",
          desc: "Çok sayıda Asetil-CoA molekülü Krebs döngüsünü defalarca döndürür; devasa miktarda NADH, FADH₂ ve CO₂ üretilir."
        },
        {
          title: "4. Adım: ETS'de Maksimum ATP & Metabolik Su (H₂O)",
          desc: "Bol hidrojenli yapı sayesinde ETS'de en fazla ATP ve en fazla metabolik su (H₂O) üretilir. Kıyı çamurçulluğu uçuşta hem enerjisini hem suyunu buradan karşılar!"
        }
      ]
    },
    protein: {
      badge: "PROTEİN • AMİNO ASİTLER (-NH₃)",
      color: "#6366f1",
      entry: "3C Piruvat / 2C Asetil / Krebs",
      gly: "✕ Başından Girmez",
      nh3Html: '<span class="nh3-alert-pill">⚠️ VAR (NH₃)</span>',
      order: "3. Sıra (En Son!)",
      water: "Orta",
      atpLabel: "~4,3 kcal / gram",
      atpPct: 50,
      atpDetail: "Yapıcı-onarıcı oldukları için en son (uzun süreli açlıkta) enerji için kullanılırlar.",
      deamText: "⚠️ DİKKAT: Amino asitler solunuma girmeden önce DEAMİNASYON geçirir; amino grubu (-NH₂) koparılır ve atık olarak AMONYAK (NH₃) açığa çıkar!",
      steps: [
        {
          title: "Proteinler (Amino Asitler) — Son Çare Enerji Kaynağı",
          desc: "Proteinler hücrede yapıcı, onarıcı ve düzenleyici (enzim/hormon) görevli olduğundan enerji eldesinde yalnızca karbonhidrat ve yağ depoları tükendiğinde (3. sırada) kullanılır."
        },
        {
          title: "1. Adım: DEAMİNASYON — Amonyak (NH₃) Çıkışı!",
          desc: "Amino asitler oksijenli solunuma katılmadan önce azotlu amino grupları (-NH₂) koparılır. Bu olaya deaminasyon denir ve diğer besinlerden farklı olarak zehirli Amonyak (NH₃) atığı oluşur."
        },
        {
          title: "2. Adım: Karbon Sayısına Göre 3 Farklı Giriş Kapısı",
          desc: "Deaminasyon sonrası kalan karbon iskeleti karbon sayısına göre solunuma girer: 3C amino asitler Piruvattan, 2C amino asitler Asetil-CoA'dan, 4C–5C amino asitler ise doğrudan Krebs döngüsünden katılır."
        },
        {
          title: "3. Adım: Krebs Döngüsünde Ortak Buluşma",
          desc: "Hangi karbon sayısına sahip olursa olsun tüm amino asit karbon iskeletleri Krebs döngüsünü tamamlayarak CO₂, NADH, FADH₂ ve ATP üretir."
        },
        {
          title: "4. Adım: ETS & Azotlu Atık Özeti",
          desc: "ETS'de yüksek ATP ve H₂O üretilir. Sonuç: CO₂ + H₂O + ATP + ısı + AMONYAK (NH₃). Solunumda NH₃ çıkışı protein yıkımının kesin kanıtıdır!"
        }
      ]
    }
  };

  const INSPECTOR_INFO = {
    carb: {
      title: "Karbonhidratlar — Glikoz (6C)",
      text: "Hücrenin birincil ve en hızlı enerji kaynağıdır. Oksijenli solunuma glikolizin en başından katılır. Yapısında azot bulunmadığından NH₃ oluşturmaz."
    },
    glycerol: {
      title: "Yağlar (1. Kol) — Gliserol (3C)",
      text: "Yağların hidroliziyle oluşan 3 karbonlu gliserol, glikolizin ara basamağından (3C ara bileşik / PGAL düzeyinden) solunuma katılır; ardından Piruvat → Asetil-CoA → Krebs → ETS yolunu izler."
    },
    fatty: {
      title: "Yağlar (2. Kol) — Yağ Asitleri (2C × n)",
      text: "Glikolize hiç girmez! Mitokondride 2 karbonlu parçalara ayrılarak Asetil-CoA olarak Krebs döngüsüne katılır. Bol hidrojen içeriğiyle birim kütlede en fazla ATP ve metabolik su (H₂O) üretir."
    },
    protein: {
      title: "Proteinler — Amino Asitler (2C, 3C, 4C–5C)",
      text: "Yapıcı-onarıcı olduklarından enerji için en son sırada kullanılırlar. Önce amino grubu koparılır (deaminasyon), sonra karbon sayılarına göre Piruvat (3C), Asetil-CoA (2C) veya Krebs (4C–5C) basamağından katılırlar."
    },
    deamination: {
      title: "Deaminasyon & Amonyak (NH₃) Çıkışı",
      text: "Amino asitlerin solunumda kullanılmadan önce yapılarındaki -NH₂ (amino) grubunun koparılmasıdır. Bu nedenle yalnızca proteinlerin solunumla yıkımında azotlu atık olan Amonyak (NH₃) açığa çıkar."
    },
    glycolysis: {
      title: "Glikoliz (Başlangıç — Sitoplazma)",
      text: "Glikoz (6C) glikolizin en başından katılır. Yağ asitleri ve 2C/4C/5C amino asitler glikoliz evresine katılmaz; bu nedenle glikoliz her besin için ortak giriş noktası değildir."
    },
    "glycolysis-mid": {
      title: "Glikoliz Ara Basamağı (3C — PGAL)",
      text: "3 karbonlu Gliserol molekülü doğrudan bu ara basamaktan glikolize dâhil olur ve Piruvata dönüşerek solunumu sürdürür."
    },
    pyruvate: {
      title: "Piruvat Basamağı (3C) — Ortak Buluşma 1",
      text: "Glikozdan ve gliserolden oluşan piruvat ile deaminasyon geçiren 3 karbonlu amino asitler bu basamakta buluşur! (8. Etkinlik 2. sorusunun önemli örneği.)"
    },
    acetyl: {
      title: "Asetil-CoA (2C) — Ortak Buluşma 2",
      text: "Piruvat oksidasyonuyla oluşan Asetil-CoA'ya ek olarak; 2C'lu parçalara ayrılan Yağ Asitleri ve 2 karbonlu Amino Asitler aynı kapıdan (Asetil-CoA) solunuma girer!"
    },
    krebs: {
      title: "Krebs Döngüsü — Tüm Besinlerin Ortak Kavşağı",
      text: "8. Etkinlik 3. sorusunun yanıtı: Oksijenli solunumda kullanılan karbonhidrat, yağ ve proteinlerin TAMAMI Krebs döngüsüne girer (4C–5C amino asitler doğrudan buradan katılır)."
    },
    ets: {
      title: "ETS Evresi (Krista) — Ortak Enerji Santrali",
      text: "Tüm besin gruplarının yıkımında üretilen NADH ve FADH₂ elektronlarını ETS'ye aktarır. Son elektron alıcısı O₂ ile H₂O oluşur ve ATP'lerin büyük çoğunluğu burada sentezlenir."
    }
  };

  // DOM Elemanları
  const svgRoot = document.getElementById("besin-svg");
  const nutrientPills = document.querySelectorAll(".nutrient-pill");
  const stepChips = document.querySelectorAll(".step-chip");
  const scenarioBtns = document.querySelectorAll("[data-scenario]");
  const aaBtns = document.querySelectorAll("[data-aa]");
  const aaBadge = document.getElementById("aa-carbon-badge");

  const playBtn = document.getElementById("btn-play");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const resetBtn = document.getElementById("btn-reset");
  const speedBtns = document.querySelectorAll("[data-speed]");

  const narrationBadge = document.getElementById("narration-badge");
  const narrationTitle = document.getElementById("narration-title");
  const narrationDesc = document.getElementById("narration-desc");
  const deamStatus = document.getElementById("deamination-status");

  const statEntry = document.getElementById("stat-entry");
  const statGly = document.getElementById("stat-gly");
  const statNh3 = document.getElementById("stat-nh3");
  const statOrder = document.getElementById("stat-order");
  const statWater = document.getElementById("stat-water");
  const atpLabel = document.getElementById("atp-label");
  const atpFill = document.getElementById("atp-bar-fill");
  const atpDetail = document.getElementById("atp-detail");
  const inspectorBox = document.getElementById("inspector-box");

  const els = {
    nodeCarb: document.getElementById("node-carb"),
    nodeGlycerol: document.getElementById("node-glycerol"),
    nodeFatty: document.getElementById("node-fatty"),
    nodeProtein: document.getElementById("node-protein"),
    stageGlyStart: document.getElementById("stage-gly-start"),
    stageGlyMid: document.getElementById("stage-gly-mid"),
    stagePyruvate: document.getElementById("stage-pyruvate"),
    stageAcetyl: document.getElementById("stage-acetyl"),
    stageKrebs: document.getElementById("stage-krebs"),
    stageEts: document.getElementById("stage-ets"),
    pathCarb: document.getElementById("path-carb"),
    pathGlycerol: document.getElementById("path-glycerol"),
    pathFatty: document.getElementById("path-fatty"),
    pathAa3: document.getElementById("path-aa3"),
    pathAa2: document.getElementById("path-aa2"),
    pathAa45: document.getElementById("path-aa45"),
    pathCommon: document.getElementById("path-common")
  };

  function setZone(el, active) {
    if (!el) return;
    el.classList.toggle("zone-active", active);
    el.classList.toggle("zone-dim", !active);
  }

  function updateUI() {
    const p = NUTRIENT_PROFILES[state.nutrient];
    const n = state.nutrient;
    const s = state.step;

    // Pill aktiflikleri
    nutrientPills.forEach((btn) => btn.classList.toggle("active", btn.dataset.nutrient === n));
    stepChips.forEach((btn) => btn.classList.toggle("active", Number(btn.dataset.step) === s));
    scenarioBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.scenario === n));
    aaBtns.forEach((btn) => btn.classList.toggle("active", n === "protein" && btn.dataset.aa === state.aaCarbon));

    if (aaBadge) {
      if (n !== "protein") aaBadge.textContent = "Protein Seçilince";
      else if (state.aaCarbon === "3c") aaBadge.textContent = "3C → Piruvat";
      else if (state.aaCarbon === "2c") aaBadge.textContent = "2C → Asetil-CoA";
      else if (state.aaCarbon === "45c") aaBadge.textContent = "4–5C → Krebs";
      else aaBadge.textContent = "Tümü (3C / 2C / 4–5C)";
    }

    // Besin düğümleri
    const isAll = n === "all";
    const isCarb = n === "carb";
    const isGlyc = n === "glycerol";
    const isFatty = n === "fatty";
    const isProt = n === "protein";

    setZone(els.nodeCarb, isAll || isCarb);
    setZone(els.nodeGlycerol, isAll || isGlyc);
    setZone(els.nodeFatty, isAll || isFatty);
    setZone(els.nodeProtein, isAll || isProt);

    // Adıma göre aşamaların yanması (step 0 = tam yol görünümü, 1 = hazırlık, 2 = giriş, 3 = Krebs, 4 = ETS)
    const showEntry = s === 0 || s >= 2;
    const showKrebs = s === 0 || s >= 3;
    const showEts = s === 0 || s >= 4;

    setZone(els.stageGlyStart, showEntry && (isAll || isCarb));
    setZone(els.stageGlyMid, showEntry && (isAll || isCarb || isGlyc));
    setZone(
      els.stagePyruvate,
      showEntry && (isAll || isCarb || isGlyc || (isProt && (state.aaCarbon === "all" || state.aaCarbon === "3c")))
    );
    setZone(
      els.stageAcetyl,
      showEntry &&
        (isAll || isCarb || isGlyc || isFatty || (isProt && (state.aaCarbon === "all" || state.aaCarbon === "3c" || state.aaCarbon === "2c")))
    );
    setZone(els.stageKrebs, showKrebs);
    setZone(els.stageEts, showEts);

    // Oklar
    setZone(els.pathCarb, showEntry && (isAll || isCarb));
    setZone(els.pathGlycerol, showEntry && (isAll || isGlyc));
    setZone(els.pathFatty, showEntry && (isAll || isFatty));
    setZone(els.pathAa3, showEntry && (isAll || (isProt && (state.aaCarbon === "all" || state.aaCarbon === "3c"))));
    setZone(els.pathAa2, showEntry && (isAll || (isProt && (state.aaCarbon === "all" || state.aaCarbon === "2c"))));
    setZone(els.pathAa45, showEntry && (isAll || (isProt && (state.aaCarbon === "all" || state.aaCarbon === "45c"))));
    setZone(els.pathCommon, showKrebs || showEts);

    // Animasyon durumu
    svgRoot.classList.toggle("anim-paused", !state.playing && s === 0);

    // Anlatım paneli
    const stepInfo = p.steps[s];
    narrationBadge.textContent = p.badge;
    narrationBadge.style.background = p.color;
    narrationTitle.textContent = stepInfo.title;
    narrationDesc.textContent = stepInfo.desc;

    // Sağ istatistikler
    let entryLabel = p.entry;
    if (isProt) {
      if (state.aaCarbon === "3c") entryLabel = "3C → Piruvat";
      else if (state.aaCarbon === "2c") entryLabel = "2C → Asetil-CoA";
      else if (state.aaCarbon === "45c") entryLabel = "4–5C → Doğrudan Krebs";
    }
    statEntry.textContent = entryLabel;
    statGly.textContent = p.gly;
    statNh3.innerHTML = p.nh3Html;
    statOrder.textContent = p.order;
    statWater.textContent = p.water;

    atpLabel.textContent = p.atpLabel;
    atpFill.style.width = `${p.atpPct}%`;
    atpDetail.textContent = p.atpDetail;

    deamStatus.textContent = p.deamText;
    if (isProt) {
      deamStatus.style.background = "#fff1f2";
      deamStatus.style.borderColor = "#fecdd3";
      deamStatus.style.color = "#9f1239";
    } else {
      deamStatus.style.background = "var(--bg)";
      deamStatus.style.borderColor = "var(--border)";
      deamStatus.style.color = "var(--ink-secondary)";
    }

    playBtn.innerHTML = state.playing ? "⏸ Duraklat" : "▶ Oynat";
  }

  function scheduleNextTick() {
    clearTimeout(state.timerId);
    if (!state.playing) return;
    const delay = Math.round(2800 / state.speed);
    state.timerId = setTimeout(() => {
      if (state.step < 4) {
        state.step++;
        updateUI();
        scheduleNextTick();
      } else {
        state.playing = false;
        updateUI();
      }
    }, delay);
  }

  function startPlayback() {
    if (state.step >= 4) state.step = 0;
    state.playing = true;
    if (state.step === 0) state.step = 1;
    updateUI();
    scheduleNextTick();
  }

  function stopPlayback() {
    state.playing = false;
    clearTimeout(state.timerId);
    updateUI();
  }

  // Olaylar
  nutrientPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopPlayback();
      state.nutrient = btn.dataset.nutrient;
      if (state.nutrient !== "protein") state.aaCarbon = "all";
      state.step = 0;
      updateUI();
    });
  });

  stepChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopPlayback();
      state.step = Number(btn.dataset.step);
      updateUI();
    });
  });

  scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopPlayback();
      state.nutrient = btn.dataset.scenario;
      state.aaCarbon = "all";
      state.step = 2;
      updateUI();
    });
  });

  aaBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopPlayback();
      state.nutrient = "protein";
      state.aaCarbon = state.aaCarbon === btn.dataset.aa ? "all" : btn.dataset.aa;
      state.step = 2;
      updateUI();
    });
  });

  playBtn.addEventListener("click", () => {
    if (state.playing) stopPlayback();
    else startPlayback();
  });

  prevBtn.addEventListener("click", () => {
    stopPlayback();
    state.step = Math.max(0, state.step - 1);
    updateUI();
  });

  nextBtn.addEventListener("click", () => {
    stopPlayback();
    state.step = Math.min(4, state.step + 1);
    updateUI();
  });

  resetBtn.addEventListener("click", () => {
    stopPlayback();
    state.nutrient = "all";
    state.aaCarbon = "all";
    state.step = 0;
    updateUI();
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speed = Number(btn.dataset.speed);
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.playing) scheduleNextTick();
    });
  });

  document.querySelectorAll("[data-inspect]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const info = INSPECTOR_INFO[el.dataset.inspect];
      if (!info || !inspectorBox) return;
      inspectorBox.innerHTML = `<strong>🔬 ${info.title}</strong>${info.text}`;
    });
  });

  updateUI();
});
