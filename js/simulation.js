/* ==========================================================================
   BioLab 10 — 3 Evreli Oksijenli Solunum İnteraktif Simülasyon Motoru
   MEB 10. Sınıf Biyoloji (TYMM) Müfredatına %100 Uyumlu
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const state = {
    step: 0,          // 0: Hazır, 1: Glikoliz, 2: Piruvat Oksidasyonu, 3: Krebs, 4: ETS, 5: Tamamlandı
    playing: false,
    speed: 1,         // 0.5, 1, 2
    oxygen: true,     // true: O2 var, false: O2 yok (ETS bloke)
    temp: 37,         // °C (0 - 65)
    glucoseCount: 1,  // 1, 2, 3
    timerId: null
  };

  const STEPS = [
    {
      badge: "BAŞLANGIÇ",
      color: "#0f9d8a",
      title: "Hücreye Glikoz ve Oksijen Girişi",
      desc: "Beslenme yoluyla alınan 6 karbonlu Glikoz (C₆H₁₂O₆) hücre sitoplazmasına, nefes alıp verme ve kan dolaşımıyla taşınan Oksijen (O₂) ise mitokondriye ulaşır. 'Oynat' veya 'Sonraki Adım' ile 3 evreyi başlatın!",
      metrics: { piruvat: 0, asetil: 0, co2: 0, nadh: 0, fadh2: 0, h2o: 0, atpLabel: "0 ATP", atpPct: 0, atpDetail: "Henüz tepkime başlamadı." }
    },
    {
      badge: "1. EVRE • SİTOPLAZMA",
      color: "#0284c7",
      title: "Glikoliz — Glikozun 2 Piruvata Parçalanması",
      desc: "Sitoplazmada enzimler kontrolünde başlangıçta 2 ATP harcanarak glikoz aktifleştirilir. 6 karbonlu glikoz 3 karbonlu 2 piruvata parçalanırken 4 ATP ve 2 NADH sentezlenir. Net kazanç 2 ATP'dir.",
      metrics: { piruvat: 2, asetil: 0, co2: 0, nadh: 2, fadh2: 0, h2o: 0, atpLabel: "Net 2 ATP", atpPct: 12, atpDetail: "2 ATP harcandı, 4 ATP üretildi → Net 2 ATP" }
    },
    {
      badge: "2. EVREYE GEÇİŞ • MİTOKONDRİ MATRİKSİ",
      color: "#ea580c",
      title: "Piruvatın Oksidasyonu (Koenzim A Bağlanması → Asetil-CoA)",
      desc: "3 karbonlu 2 piruvat mitokondriye taşınır. Doğrudan Krebs'e giremedikleri için her piruvattan 1 CO₂ ayrılır, 1 NADH oluşur ve kalan 2 karbonlu yapıya Koenzim A (CoA) bağlanarak 2 karbonlu Asetil-CoA (Asetil koenzim A) sentezlenir.",
      metrics: { piruvat: 2, asetil: 2, co2: 2, nadh: 4, fadh2: 0, h2o: 0, atpLabel: "Net 2 ATP", atpPct: 14, atpDetail: "Bu geçiş adımında doğrudan ATP üretilmez; Koenzim A bağlanır ve 2 NADH oluşur." }
    },
    {
      badge: "2. EVRE • MİTOKONDRİ MATRİKSİ",
      color: "#e11d48",
      title: "Krebs (Sitrik Asit) Döngüsü — 2 Tur",
      desc: "Her 2C Asetil-CoA, 4C bileşikle birleşerek 6C molekülü oluşturur (bu sırada Koenzim A serbest kalır). 6C → 5C → 4C dönüşümü 2 kez tamamlanır; toplam 4 CO₂ (genel toplam 6 CO₂), 6 NADH, 2 FADH₂ ve 2 ATP üretilir.",
      metrics: { piruvat: 2, asetil: 2, co2: 6, nadh: 10, fadh2: 2, h2o: 0, atpLabel: "4 ATP (+10 NADH, 2 FADH₂)", atpPct: 26, atpDetail: "Glikoliz (2 net) + Krebs (2) = 4 ATP; asıl enerji koenzimlerde taşınıyor!" }
    },
    {
      badge: "3. EVRE • MİTOKONDRİ KRİSTASI",
      color: "#6366f1",
      title: "Elektron Taşıma Sistemi (ETS) Evresi",
      desc: "10 NADH ve 2 FADH₂'nin elektronları kristadaki protein zincirinden basamak basamak aktarılır. Açığa çıkan enerjiyle ATP'lerin büyük çoğunluğu sentezlenir! Son elektron alıcısı O₂ elektron ve H⁺ alarak H₂O oluşturur.",
      metrics: { piruvat: 2, asetil: 2, co2: 6, nadh: 10, fadh2: 2, h2o: 6, atpLabel: "En Yüksek ATP + Isı!", atpPct: 100, atpDetail: "ATP'lerin büyük bir kısmı ETS evresinde üretilir, bir kısmı ısı olarak yayılır." }
    },
    {
      badge: "SONUÇ • TAMAMLANDI",
      color: "#d97706",
      title: "Oksijenli Solunum Tamamlandı (Kontrol Noktası)",
      desc: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP + ısı. Organik besin tamamen inorganik CO₂ ve H₂O'ya parçalandı; hücrenin tüm metabolik faaliyetleri için gerekli yüksek miktarda ATP üretildi.",
      metrics: { piruvat: 2, asetil: 2, co2: 6, nadh: 10, fadh2: 2, h2o: 6, atpLabel: "Maksimum Verim (3 Evre)", atpPct: 100, atpDetail: "Glikoliz (Net 2) + Krebs (2) + ETS (En Büyük Pay)" }
    }
  ];

  const INSPECTOR_INFO = {
    cytoplasm: {
      title: "Sitoplazma (1. Evre: Glikoliz Bölgesi)",
      text: "Glikoliz tüm canlılarda hücrenin sitoplazmasında gerçekleşir. Başlangıçta 2 ATP harcanır, 4 ATP (net 2 ATP), 2 NADH ve 2 adet 3 karbonlu piruvat üretilir."
    },
    glucose: {
      title: "Glikoz (C₆H₁₂O₆ — 6 Karbonlu)",
      text: "Hücresel solunumun temel organik yakıtıdır. Glikoliz tepkimeleriyle 2 molekül 3 karbonlu piruvata (pirüvik asit) kadar parçalanır."
    },
    pyruvate: {
      title: "Piruvatın Oksidasyonu (Koenzim A Bağlanması → Asetil-CoA)",
      text: "Piruvat molekülleri doğrudan Krebs'e giremez. Mitokondriye geçerek her biri 1 CO₂ çıkarır, 1 NADH üretir ve kalan 2 karbonlu asetil grubuna Koenzim A (CoA) bağlanarak 2 karbonlu Asetil-CoA (Asetil koenzim A) oluşur."
    },
    krebs: {
      title: "Krebs (Sitrik Asit) Döngüsü — Mitokondri Matriksi",
      text: "1937'de Hans Krebs tarafından açıklanmıştır. Asetil-CoA'nın 2C asetil kısmı 4C bileşikle birleşip 6C oluştururken Koenzim A (CoA) serbest kalır. 1 glikoz için 2 kez döner: 4 CO₂, 6 NADH, 2 FADH₂ ve 2 ATP üretilir."
    },
    ets: {
      title: "ETS Evresi — Mitokondri Kristası",
      text: "Kıvrımlı iç zar (krista) yüzey alanını artırır. Protein yapılı taşıyıcılardan elektronlar inerken büyük miktarda ATP üretilir. Son elektron alıcısı O₂'dir ve H₂O oluşur."
    },
    oxygen: {
      title: "Son Elektron Alıcısı: Oksijen (O₂ → H₂O)",
      text: "Oksijen, zincirin son basamağında enerji seviyesi düşmüş elektronları ve protonları (H⁺) alarak suyu (H₂O) oluşturur ve elektron akışının sürmesini sağlar."
    }
  };

  // DOM Elemanları
  const svgRoot = document.getElementById("sim-svg");
  const zoneGlycolysis = document.getElementById("zone-glycolysis");
  const zonePyruvate = document.getElementById("zone-pyruvate");
  const zoneKrebs = document.getElementById("zone-krebs");
  const zoneEts = document.getElementById("zone-ets");
  const zoneNadhPath = document.getElementById("zone-nadh-paths");
  const etsBlockedBadge = document.getElementById("ets-blocked-badge");

  const stagePills = document.querySelectorAll(".stage-pill");
  const playBtn = document.getElementById("btn-play");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const resetBtn = document.getElementById("btn-reset");
  const speedBtns = document.querySelectorAll("[data-speed]");
  const o2Btns = document.querySelectorAll("[data-o2]");
  const glucoseBtns = document.querySelectorAll("[data-glucose]");
  const tempSlider = document.getElementById("temp-slider");
  const tempValue = document.getElementById("temp-value");
  const tempStatus = document.getElementById("temp-status");

  const alertBox = document.getElementById("sim-alert");
  const alertText = document.getElementById("sim-alert-text");
  const narrationBadge = document.getElementById("narration-badge");
  const narrationTitle = document.getElementById("narration-title");
  const narrationDesc = document.getElementById("narration-desc");

  const cntGlucose = document.getElementById("cnt-glucose");
  const cntPiruvat = document.getElementById("cnt-piruvat");
  const cntCo2 = document.getElementById("cnt-co2");
  const cntNadh = document.getElementById("cnt-nadh");
  const cntFadh2 = document.getElementById("cnt-fadh2");
  const cntH2o = document.getElementById("cnt-h2o");
  const atpLabel = document.getElementById("atp-label");
  const atpFill = document.getElementById("atp-bar-fill");
  const atpDetail = document.getElementById("atp-detail");
  const inspectorBox = document.getElementById("inspector-box");

  function getEnzymeFactor(temp) {
    if (temp >= 55) return 0; // Denatürasyon!
    if (temp <= 5) return 0.15;
    if (temp < 30) return 0.35 + ((temp - 5) / 25) * 0.55;
    if (temp <= 42) return 1.0; // Optimum (~37°C)
    return Math.max(0.2, 1 - ((temp - 42) / 13) * 0.8);
  }

  function updateUI() {
    const enzymeFactor = getEnzymeFactor(state.temp);
    const isDenatured = enzymeFactor === 0;
    const isBlockedO2 = !state.oxygen && state.step >= 2;
    const effectiveStep = isDenatured ? 0 : (!state.oxygen && state.step > 1 ? 1 : state.step);

    // Sıcaklık rozeti & durum metni
    tempValue.textContent = `${state.temp}°C`;
    if (isDenatured) {
      tempValue.style.background = "#ffe4e6";
      tempValue.style.color = "#be123c";
      tempStatus.textContent = "Enzim denatürasyonu! Tepkimeler durdu.";
      tempStatus.style.color = "#be123c";
    } else if (state.temp < 22) {
      tempValue.style.background = "#e0f2fe";
      tempValue.style.color = "#0369a1";
      tempStatus.textContent = "Düşük sıcaklık — enzim aktivitesi yavaşladı.";
      tempStatus.style.color = "#0369a1";
    } else if (state.temp <= 42) {
      tempValue.style.background = "#d5f6ee";
      tempValue.style.color = "#0a6358";
      tempStatus.textContent = "Optimum aralık — enzimler maksimum hızda!";
      tempStatus.style.color = "#0a6358";
    } else {
      tempValue.style.background = "#fef3c7";
      tempValue.style.color = "#b45309";
      tempStatus.textContent = "Yüksek sıcaklık — enzim yapısı zorlanıyor.";
      tempStatus.style.color = "#b45309";
    }

    // Uyarı kutusu
    alertBox.className = "sim-alert";
    if (isDenatured) {
      alertBox.classList.add("show");
      alertText.textContent = `Sıcaklık ${state.temp}°C! Oksijenli solunum enzim kontrolünde gerçekleştiği için yüksek sıcaklıkta enzimlerin yapısı bozuldu (denatürasyon) ve solunum durdu.`;
      stopPlayback();
    } else if (isBlockedO2) {
      alertBox.classList.add("show");
      alertText.textContent = "Oksijen (O₂) kapalı! Son elektron alıcısı oksijen olmadığı için ETS tıkanır, mitokondri evreleri durur ve yalnızca sitoplazmadaki Glikoliz (Net 2 ATP) gerçekleşebilir.";
    } else if (state.temp < 20) {
      alertBox.classList.add("show", "info");
      alertText.textContent = `Sıcaklık düşük (${state.temp}°C): Enzimlerin kinetik enerjisi azaldığı için solunum hızı yavaşladı.`;
    }

    // Evre butonları aktifliği
    stagePills.forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.step) === state.step);
    });

    // SVG Bölge Vurguları
    const setZone = (el, active) => {
      if (!el) return;
      el.classList.toggle("zone-active", active);
      el.classList.toggle("zone-dim", !active);
    };

    if (effectiveStep === 0) {
      setZone(zoneGlycolysis, true);
      setZone(zonePyruvate, false);
      setZone(zoneKrebs, false);
      setZone(zoneEts, false);
      setZone(zoneNadhPath, false);
    } else if (effectiveStep === 1) {
      setZone(zoneGlycolysis, true);
      setZone(zonePyruvate, false);
      setZone(zoneKrebs, false);
      setZone(zoneEts, false);
      setZone(zoneNadhPath, false);
    } else if (effectiveStep === 2) {
      setZone(zoneGlycolysis, true);
      setZone(zonePyruvate, true);
      setZone(zoneKrebs, false);
      setZone(zoneEts, false);
      setZone(zoneNadhPath, true);
    } else if (effectiveStep === 3) {
      setZone(zoneGlycolysis, true);
      setZone(zonePyruvate, true);
      setZone(zoneKrebs, true);
      setZone(zoneEts, false);
      setZone(zoneNadhPath, true);
    } else {
      setZone(zoneGlycolysis, true);
      setZone(zonePyruvate, true);
      setZone(zoneKrebs, true);
      setZone(zoneEts, true);
      setZone(zoneNadhPath, true);
    }

    // ETS bloke görseli
    if (etsBlockedBadge) {
      etsBlockedBadge.style.display = !state.oxygen ? "block" : "none";
    }

    // Animasyonları durdur / hızlandır
    const shouldAnimate = !isDenatured && effectiveStep > 0 && state.oxygen;
    svgRoot.classList.toggle("anim-paused", !shouldAnimate);

    // Anlatım paneli
    const stepData = STEPS[effectiveStep];
    narrationBadge.textContent = stepData.badge;
    narrationBadge.style.background = stepData.color;
    narrationTitle.textContent = stepData.title;
    narrationDesc.textContent = stepData.desc;

    // Canlı Molekül Sayaçları (Glikoz sayısına göre ölçekli!)
    const g = state.glucoseCount;
    const m = stepData.metrics;
    cntGlucose.textContent = `${g}`;
    cntPiruvat.textContent = `${m.piruvat * g}`;
    cntCo2.textContent = `${m.co2 * g}`;
    cntNadh.textContent = `${m.nadh * g}`;
    cntFadh2.textContent = `${m.fadh2 * g}`;
    cntH2o.textContent = `${m.h2o * g}`;

    // ATP Göstergesi
    if (effectiveStep === 1 && !state.oxygen) {
      atpLabel.textContent = `Sadece Net ${2 * g} ATP (O₂ Yok)`;
    } else if (effectiveStep === 1 || effectiveStep === 2) {
      atpLabel.textContent = `Net ${2 * g} ATP`;
    } else if (effectiveStep === 3) {
      atpLabel.textContent = `${4 * g} ATP (Glikoliz + Krebs)`;
    } else if (effectiveStep >= 4) {
      atpLabel.textContent = `En Yüksek ATP (×${g} Glikoz)`;
    } else {
      atpLabel.textContent = "0 ATP";
    }
    atpFill.style.width = `${m.atpPct}%`;
    atpDetail.textContent = m.atpDetail;

    // Oynat butonu yazısı
    playBtn.innerHTML = state.playing ? "⏸ Duraklat" : "▶ Oynat";
  }

  function scheduleNextTick() {
    clearTimeout(state.timerId);
    if (!state.playing) return;
    const enzymeFactor = getEnzymeFactor(state.temp);
    if (enzymeFactor === 0) {
      stopPlayback();
      return;
    }
    const baseMs = 3000;
    const delay = Math.round(baseMs / (state.speed * enzymeFactor));
    state.timerId = setTimeout(() => {
      if (!state.oxygen && state.step >= 1) {
        state.step = 2; // O2 uyarı ekranını göster ve dur
        state.playing = false;
        updateUI();
        return;
      }
      if (state.step < STEPS.length - 1) {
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
    if (getEnzymeFactor(state.temp) === 0) {
      updateUI();
      return;
    }
    if (state.step >= STEPS.length - 1) {
      state.step = 0;
    }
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

  // Olay Dinleyicileri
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
    state.step = Math.min(STEPS.length - 1, state.step + 1);
    updateUI();
  });

  resetBtn.addEventListener("click", () => {
    stopPlayback();
    state.step = 0;
    state.oxygen = true;
    state.temp = 37;
    state.glucoseCount = 1;
    tempSlider.value = "37";
    o2Btns.forEach((b) => b.classList.toggle("active", b.dataset.o2 === "on"));
    glucoseBtns.forEach((b) => b.classList.toggle("active", b.dataset.glucose === "1"));
    updateUI();
  });

  stagePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      stopPlayback();
      state.step = Number(pill.dataset.step);
      updateUI();
    });
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.speed = Number(btn.dataset.speed);
      speedBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (state.playing) scheduleNextTick();
    });
  });

  o2Btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.oxygen = btn.dataset.o2 === "on";
      o2Btns.forEach((b) => b.classList.toggle("active", b === btn));
      updateUI();
    });
  });

  glucoseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.glucoseCount = Number(btn.dataset.glucose);
      glucoseBtns.forEach((b) => b.classList.toggle("active", b === btn));
      updateUI();
    });
  });

  tempSlider.addEventListener("input", () => {
    state.temp = Number(tempSlider.value);
    updateUI();
    if (state.playing) scheduleNextTick();
  });

  // Tıklanabilir SVG bölgeleri
  document.querySelectorAll("[data-inspect]").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.inspect;
      const info = INSPECTOR_INFO[key];
      if (!info || !inspectorBox) return;
      inspectorBox.innerHTML = `<strong>🔬 ${info.title}</strong>${info.text}`;
    });
  });

  updateUI();
});
