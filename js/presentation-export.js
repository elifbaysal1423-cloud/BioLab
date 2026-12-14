/* ==========================================================================
   BioLab 10 — Sunumu Gerçek PowerPoint (.pptx) ve PDF Olarak İndirme Modülü
   PptxGenJS ile 16:9 Widescreen, renkli kartlar, tablo ve konuşmacı notları!
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pdfBtns = document.querySelectorAll("[data-export-pdf]");
  const pptxBtns = document.querySelectorAll("[data-export-pptx]");

  pdfBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      window.print();
    });
  });

  pptxBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      await exportPresentationToPptx(btn);
    });
  });
});

async function exportPresentationToPptx(triggerBtn) {
  const originalText = triggerBtn.innerHTML;
  triggerBtn.disabled = true;
  triggerBtn.innerHTML = "⏳ Hazırlanıyor...";

  try {
    if (typeof window.PptxGenJS === "undefined") {
      throw new Error("PPTX kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.");
    }

    const pptx = new window.PptxGenJS();
    pptx.layout = "LAYOUT_16x9";
    pptx.author = "BioLab 10 — Elif Baysal, Ecem Kerpiçdöken, Alp Kağan İşler, Nida Saka";
    pptx.company = "Soma Fen Lisesi • BioLab 10";
    pptx.subject = "10. Sınıf Biyoloji — Oksijenli Solunum (3 Evre)";
    pptx.title = "Oksijenli Solunum (3 Evre) — BioLab 10";

    const C = {
      darkBg: "062C28",
      darkAlt: "0F172A",
      lightBg: "F4F8F7",
      white: "FFFFFF",
      ink: "0F172A",
      muted: "475569",
      teal: "0C7E6F",
      tealBright: "5EEAD4",
      blue: "0284C7",
      blueBg: "E0F2FE",
      rose: "E11D48",
      roseBg: "FFE4E6",
      orange: "EA580C",
      orangeBg: "FFF7ED",
      indigo: "4F46E5",
      indigoBg: "EEF2FF",
      amber: "D97706",
      amberBright: "FBBF24",
      amberBg: "FEF3C7",
      border: "CBD5E1"
    };

    const addHeader = (slide, badgeText, badgeColor, speakerText, titleText, titleColor = C.ink) => {
      slide.background = { color: C.lightBg };
      // Üst ince vurgu şeridi
      slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.1, fill: { color: badgeColor } });
      // Rozet
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.55, y: 0.32, w: 3.1, h: 0.34, rectRadius: 0.17,
        fill: { color: badgeColor }
      });
      slide.addText(badgeText, {
        x: 0.55, y: 0.32, w: 3.1, h: 0.34,
        fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", fontFace: "Calibri"
      });
      // Konuşmacı etiketi
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 7.0, y: 0.32, w: 2.45, h: 0.34, rectRadius: 0.17,
        fill: { color: C.white }, line: { color: C.border, width: 1 }
      });
      slide.addText(speakerText, {
        x: 7.0, y: 0.32, w: 2.45, h: 0.34,
        fontSize: 9.5, bold: true, color: C.ink, align: "center", valign: "middle", fontFace: "Calibri"
      });
      // Başlık
      slide.addText(titleText, {
        x: 0.55, y: 0.82, w: 8.9, h: 0.6,
        fontSize: 24, bold: true, color: titleColor, fontFace: "Calibri"
      });
      // Alt bilgi
      slide.addText("BioLab 10 • 10. Sınıf Biyoloji (MEB Yeni Müfredat)", {
        x: 0.55, y: 5.2, w: 5.5, h: 0.28,
        fontSize: 9, color: "64748B", fontFace: "Calibri"
      });
      slide.addText("somafenbiolab.netlify.app", {
        x: 6.5, y: 5.2, w: 2.95, h: 0.28,
        fontSize: 9, color: C.teal, bold: true, align: "right", fontFace: "Calibri"
      });
    };

    const addBulletCard = (slide, opts) => {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: opts.x, y: opts.y, w: opts.w, h: opts.h, rectRadius: 0.14,
        fill: { color: opts.bg || C.white },
        line: { color: opts.border || C.border, width: 1.2 }
      });
      if (opts.accent) {
        slide.addShape(pptx.ShapeType.rect, {
          x: opts.x, y: opts.y, w: opts.w, h: 0.08,
          fill: { color: opts.accent }
        });
      }
      slide.addText(opts.title, {
        x: opts.x + 0.22, y: opts.y + 0.18, w: opts.w - 0.44, h: 0.4,
        fontSize: 14, bold: true, color: opts.titleColor || C.ink, fontFace: "Calibri"
      });
      const bulletItems = opts.bullets.map((b) => ({
        text: b,
        options: { bullet: true, paraSpaceAfter: 6 }
      }));
      slide.addText(bulletItems, {
        x: opts.x + 0.22, y: opts.y + 0.62, w: opts.w - 0.44, h: opts.h - 0.78,
        fontSize: opts.fontSize || 12, color: "334155", valign: "top", fontFace: "Calibri"
      });
    };

    // ==================== SLAYT 1: KAPAK ====================
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.amberBright } });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.7, y: 0.65, w: 3.4, h: 0.38, rectRadius: 0.19,
        fill: { color: "0F4C45" }, line: { color: C.tealBright, width: 1 }
      });
      s.addText("10. SINIF BİYOLOJİ • 1. TEMA: ENERJİ", {
        x: 0.7, y: 0.65, w: 3.4, h: 0.38,
        fontSize: 10, bold: true, color: C.tealBright, align: "center", valign: "middle", fontFace: "Calibri"
      });
      s.addText("Oksijenli Solunum", {
        x: 0.7, y: 1.35, w: 8.6, h: 0.9,
        fontSize: 42, bold: true, color: C.white, fontFace: "Calibri"
      });
      s.addText("3 Evrede Hücrenin Enerji Üretimi", {
        x: 0.7, y: 2.2, w: 8.6, h: 0.55,
        fontSize: 22, bold: true, color: C.tealBright, fontFace: "Calibri"
      });
      s.addText("Glikoliz • Krebs (Sitrik Asit) Döngüsü • Elektron Taşıma Sistemi (ETS)\nMEB Türkiye Yüzyılı Maarif Modeli 10. Sınıf Biyoloji Ders Kitabı (s. 56–62)", {
        x: 0.7, y: 2.85, w: 8.4, h: 0.75,
        fontSize: 13, color: "CBD5E1", fontFace: "Calibri"
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.7, y: 3.9, w: 8.6, h: 0.9, rectRadius: 0.14,
        fill: { color: "0A3B35" }, line: { color: "1E5B53", width: 1 }
      });
      s.addText("BioLab 10 Çalışma Grubu\nElif Baysal  •  Ecem Kerpiçdöken  •  Alp Kağan İşler  •  Nida Saka", {
        x: 0.9, y: 4.02, w: 8.2, h: 0.68,
        fontSize: 13.5, bold: true, color: C.white, valign: "middle", fontFace: "Calibri"
      });
      s.addNotes("Sunuma kısa bir giriş yapın: Bugün 10. sınıf yeni müfredatındaki 3 evreli oksijenli solunumu anlatıp canlı simülasyonumuzu göstereceğiz.");
    }

    // ==================== SLAYT 2: NEFES ALIP VERME vs HÜCRESEL SOLUNUM ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "GİRİŞ & KAVRAM ÖZETİ • s. 56 & 58", C.teal, "Ecem Kerpiçdöken", "Nefes Alıp Verme ≠ Hücresel Solunum");
      s.addText("Yürürken, koşarken, düşünürken hatta uyurken bile hücrelerimiz sürekli enerjiye (ATP) ihtiyaç duyar.", {
        x: 0.55, y: 1.4, w: 8.9, h: 0.4, fontSize: 13, color: C.muted, fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 0.55, y: 1.95, w: 4.3, h: 2.95, accent: C.blue, titleColor: C.blue,
        title: "Nefes Alıp Verme (Soluk Alıp Verme)",
        bullets: [
          "Akciğer alveolleri gibi solunum organlarındaki gaz değişimini ifade eder.",
          "Dış ortamdan O₂ alınır, CO₂ dışarı verilir.",
          "Hücrelere oksijen ulaştırmaya yardımcı olur ancak doğrudan ATP üretmez."
        ]
      });
      addBulletCard(s, {
        x: 5.15, y: 1.95, w: 4.3, h: 2.95, accent: C.teal, titleColor: C.teal,
        title: "Hücresel Solunum",
        bullets: [
          "Organik besin moleküllerinin hücre içinde enzimlerle parçalanarak ATP enerjisi üretilmesidir.",
          "Tüm canlıların yaşamını sürdürebilmesi için kesintisiz devam eder.",
          "Oksijenli ve oksijensiz solunum olmak üzere iki şekilde gerçekleşir."
        ]
      });
      s.addNotes("Sayfa 56 ve 58'deki spor/uyku örneğini özetleyin. Nefes alıp vermenin sadece gaz değişimi olduğunu, hücresel solunumun ise hücre içinde ATP üretimi olduğunu vurgulayın.");
    }

    // ==================== SLAYT 3: TANIM & GENEL DENKLEM ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "TEMEL KAVRAMLAR • s. 58", C.teal, "Ecem Kerpiçdöken", "Oksijenli Solunum (Aerobik Solunum) Nedir?");
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.55, y: 1.48, w: 8.9, h: 1.0, rectRadius: 0.14, fill: { color: C.darkAlt }
      });
      s.addText("Sadeleştirilmiş Genel Denklem\nC₆H₁₂O₆ + 6O₂  →  6CO₂ + 6H₂O + ATP + ısı", {
        x: 0.7, y: 1.56, w: 8.6, h: 0.84,
        fontSize: 16, bold: true, color: C.amberBright, align: "center", valign: "middle", fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 0.55, y: 2.7, w: 2.8, h: 2.25, accent: C.teal, titleColor: C.teal, fontSize: 11.5,
        title: "Son Elektron Alıcısı",
        bullets: ["Son elektron alıcısı oksijendir (O₂).", "Besin CO₂ ve H₂O'ya kadar parçalandığından en yüksek ATP üretilir."]
      });
      addBulletCard(s, {
        x: 3.6, y: 2.7, w: 2.8, h: 2.25, accent: C.blue, titleColor: C.blue, fontSize: 11.5,
        title: "Prokaryotlarda",
        bullets: ["Mitokondri bulunmaz.", "Sitoplazmada ve hücre zarının iç yüzeyinde gerçekleşir."]
      });
      addBulletCard(s, {
        x: 6.65, y: 2.7, w: 2.8, h: 2.25, accent: C.amber, titleColor: C.amber, fontSize: 11.5,
        title: "Ökaryotlarda",
        bullets: ["Tüm ökaryot canlılarda görülür.", "Sitoplazmada başlar, mitokondride tamamlanır."]
      });
      s.addNotes("Prokaryot ve ökaryot ayrımını özetleyin. Sadeleştirilmiş denklemi tahtada birlikte okuyun.");
    }

    // ==================== SLAYT 4: 3 EVREYE GENEL BAKIŞ ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "YENİ MÜFREDAT • GÖRSEL 1.23", C.amber, "Elif Baysal", "Oksijenli Solunum 3 Evrede Gerçekleşir");
      addBulletCard(s, {
        x: 0.55, y: 1.65, w: 2.8, h: 3.2, bg: C.blueBg, border: "BAE6FD", accent: C.blue, titleColor: C.blue,
        title: "1. Evre: Glikoliz",
        bullets: ["Yer: Sitoplazma", "Glikoz (6C) → 2 Piruvat (3C)", "Kazanç: Net 2 ATP + 2 NADH"]
      });
      addBulletCard(s, {
        x: 3.6, y: 1.65, w: 2.8, h: 3.2, bg: C.roseBg, border: "FECDD3", accent: C.rose, titleColor: C.rose,
        title: "2. Evre: Krebs Döngüsü",
        bullets: ["Yer: Mitokondri Matriksi", "Geçiş: Piruvat Oksidasyonu (+CoA → Asetil-CoA)", "Kazanç: 6 CO₂, 8 NADH, 2 FADH₂, 2 ATP"]
      });
      addBulletCard(s, {
        x: 6.65, y: 1.65, w: 2.8, h: 3.2, bg: C.indigoBg, border: "C7D2FE", accent: C.indigo, titleColor: C.indigo,
        title: "3. Evre: ETS Evresi",
        bullets: ["Yer: Mitokondri Kristası", "NADH ve FADH₂ elektron akışı", "Kazanç: En Yüksek ATP + H₂O + Isı"]
      });
      s.addNotes("Yeni müfredatta 3 ana evre olduğunu özellikle belirtin: Glikoliz, Krebs Döngüsü ve ETS Evresi. Ardından 1. evre olan Glikoliz'e geçin.");
    }

    // ==================== SLAYT 5: 1. EVRE — GLİKOLİZ ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "1. EVRE • SİTOPLAZMA (s. 59)", C.blue, "Elif Baysal", "1. Evre: Glikoliz", C.blue);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 5.0, h: 3.35, accent: C.blue, titleColor: C.blue,
        title: "Adım Adım Glikoliz",
        bullets: [
          "Enzimlerin kontrolünde sitoplazmada gerçekleşir.",
          "6C Glikoz, 3C'lu 2 Piruvat (pirüvik asit) molekülüne parçalanır.",
          "Glikozu aktifleştirmek için başlangıçta 2 ATP harcanır.",
          "Sonuçta 4 ATP ve 2 NADH sentezlenir → Net 2 ATP.",
          "Tüm solunum/fermantasyon yollarında ortaktır (ortak biyokimyasal temel)."
        ]
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 5.8, y: 1.55, w: 3.65, h: 1.25, rectRadius: 0.14, fill: { color: C.darkAlt }
      });
      s.addText("Glikoliz Özeti (Görsel 1.24)\nGlikoz (6C) + 2 ATP + 2 NAD⁺\n→ 2 Piruvat (3C) + 4 ATP + 2 NADH", {
        x: 5.95, y: 1.65, w: 3.35, h: 1.05, fontSize: 12, bold: true, color: C.white, valign: "middle", fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 5.8, y: 3.0, w: 3.65, h: 1.9, bg: C.blueBg, border: "BAE6FD", accent: C.blue, titleColor: C.blue, fontSize: 11.5,
        title: "Ek Bilgi: NAD⁺ Koenzimi",
        bullets: [
          "NAD⁺ (nikotinamid adenin dinükleotit) elektron taşıyan bir koenzimdir.",
          "Elektron ve proton alarak NADH'ye indirgenir ve ETS'ye aktarılır."
        ]
      });
      s.addNotes("Başlangıçta 2 ATP harcandığını, 4 ATP üretildiğini ve net kazancın 2 ATP olduğunu vurgulayın. NAD+ koenzimini açıklayın.");
    }

    // ==================== SLAYT 6: PİRUVATIN OKSİDASYONU & MİTOKONDRİ ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "2. EVREYE GEÇİŞ • s. 59–60", C.orange, "Alp Kağan İşler", "Piruvatın Oksidasyonu & Mitokondri");
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 4.55, h: 3.35, bg: C.orangeBg, border: "FED7AA", accent: C.orange, titleColor: C.orange,
        title: "Glikoliz → Krebs Köprüsü (Koenzim A!)",
        bullets: [
          "3C piruvat mitokondriye taşınır ama doğrudan Krebs'e katılamaz.",
          "Her piruvattan 1 CO₂ çıkar, 1 NADH oluşur ve kalan 2C yapıya Koenzim A (CoA) bağlanarak 2C Asetil-CoA (Asetil koenzim A) oluşur.",
          "1 Glikoz için: 2 Piruvat + 2 CoA → 2 Asetil-CoA + 2 CO₂ + 2 NADH.",
          "Bu geçiş basamağında doğrudan ATP sentezlenmez."
        ]
      });
      addBulletCard(s, {
        x: 5.3, y: 1.55, w: 4.15, h: 3.35, bg: C.amberBg, border: "FDE68A", accent: C.amber, titleColor: C.amber,
        title: "Hücrenin Enerji Santrali: Mitokondri",
        bullets: [
          "Çift katlı zarla çevrili organeldir.",
          "Matriks: İç sıvı kısımdır; piruvatın oksidasyonu ve Krebs döngüsü burada gerçekleşir.",
          "Krista: İç zarın kıvrımlarıdır; yüzey alanını artırarak ETS'de ATP üretimini destekler."
        ]
      });
      s.addNotes("ÖNEMLİ: Piruvatın Krebs'e doğrudan giremediğini, 1 CO2 ve 1 NADH çıkışından sonra 2 karbonlu yapıya Koenzim A (CoA) bağlanarak Asetil-CoA (Asetil koenzim A) oluştuğunu özellikle vurgulayın!");
    }

    // ==================== SLAYT 7: 2. EVRE — KREBS DÖNGÜSÜ ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "2. EVRE • MİTOKONDRİ MATRİKSİ (s. 60)", C.rose, "Alp Kağan İşler", "2. Evre: Krebs (Sitrik Asit) Döngüsü", C.rose);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 5.05, h: 3.35, accent: C.rose, titleColor: C.rose,
        title: "Döngü Nasıl İşler?",
        bullets: [
          "Alman bilim insanı Hans Krebs tarafından 1937'de açıklanmıştır.",
          "2C Asetil-CoA, 4C bileşikle birleşerek 6C molekülü oluşturur (bu sırada bağlı Koenzim A serbest kalır).",
          "6C → 5C → 4C dönüşümünde her karbon azalmasında 1 CO₂ çıkar.",
          "Son oluşan 4C bileşik yeniden döngüye katılır.",
          "1 Glikozdan 2 Asetil-CoA oluştuğu için döngü 2 kez gerçekleşir."
        ]
      });
      addBulletCard(s, {
        x: 5.85, y: 1.55, w: 3.6, h: 3.35, bg: C.roseBg, border: "FECDD3", accent: C.rose, titleColor: C.rose, fontSize: 13,
        title: "2 Tur Krebs Çıktıları (1 Glikoz)",
        bullets: [
          "4 CO₂ çıkışı (Piruvat oks. ile toplam 6 CO₂)",
          "2 ATP sentezlenir",
          "6 NADH (ETS'ye gider)",
          "2 FADH₂ (ETS'ye gider)"
        ]
      });
      s.addNotes("Hans Krebs'in 1937 keşfini, Asetil-CoA'nın 2C kısmının 4C ile birleşirken Koenzim A'nın (CoA) serbest kaldığını, 6C -> 5C -> 4C dönüşümünü ve 2 tur bilançosunu vurgulayın.");
    }

    // ==================== SLAYT 8: 3. EVRE — ETS EVRESİ ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "3. EVRE • MİTOKONDRİ KRİSTASI (s. 60–61)", C.indigo, "Nida Saka", "3. Evre: Elektron Taşıma Sistemi (ETS)", C.indigo);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 5.0, h: 3.35, accent: C.indigo, titleColor: C.indigo,
        title: "Elektron Şelalesi & Yüksek ATP",
        bullets: [
          "Ökaryotlarda mitokondri kristasında, prokaryotlarda hücre zarının iç yüzeyinde gerçekleşir.",
          "Önceki evrelerden gelen 10 NADH ve 2 FADH₂ elektronlarını protein yapılı taşıyıcılara aktarır.",
          "İndirgenme-yükseltgenme ile ATP'lerin büyük bir kısmı bu evrede üretilir; enerjinin bir kısmı ısı olarak yayılır.",
          "Son basamakta O₂, elektron ve protonlarla birleşerek suyu (H₂O) oluşturur."
        ]
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 5.8, y: 1.55, w: 3.65, h: 1.2, rectRadius: 0.14, fill: { color: C.darkAlt }
      });
      s.addText("Son Elektron Alıcısı Tepkimesi\n½O₂ + 2e⁻ + 2H⁺ → H₂O + En Çok ATP", {
        x: 5.95, y: 1.65, w: 3.35, h: 1.0, fontSize: 12.5, bold: true, color: C.amberBright, align: "center", valign: "middle", fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 5.8, y: 2.95, w: 3.65, h: 1.95, bg: C.indigoBg, border: "C7D2FE", accent: C.indigo, titleColor: C.indigo, fontSize: 11.5,
        title: "Ek Bilgi: FAD Koenzimi (s. 61)",
        bullets: [
          "FAD (flavin adenin dinükleotit), Krebs döngüsünde 2e⁻ ve 2H⁺ alarak indirgenir.",
          "FADH₂ formunda ETS'ye elektron taşır."
        ]
      });
      s.addNotes("ATP'lerin büyük kısmının burada üretildiğini, oksijenin son elektron alıcısı olarak suyu oluşturduğunu ve FAD koenzimini açıklayın.");
    }

    // ==================== SLAYT 9: SICAKLIK ETKİSİ & KARŞILAŞTIRMA ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "ETS & ÇEVRESEL FAKTÖRLER • s. 61", C.indigo, "Nida Saka", "Sıcaklık Etkisi & Oksijensiz Solunumla Farkı");
      addBulletCard(s, {
        x: 0.55, y: 1.6, w: 4.3, h: 3.25, accent: C.amber, titleColor: C.amber,
        title: "Neden Sıcaklıktan Etkilenir?",
        bullets: [
          "Oksijenli solunumun tüm evreleri enzim kontrolünde gerçekleşir.",
          "Çok düşük sıcaklıkta tepkimeler yavaşlar.",
          "Optimum sıcaklıkta (~37°C) hız en yüksektir.",
          "Aşırı yüksek sıcaklıkta enzimler denatüre olur ve solunum durur."
        ]
      });
      addBulletCard(s, {
        x: 5.15, y: 1.6, w: 4.3, h: 3.25, accent: C.teal, titleColor: C.teal,
        title: "Oksijenli vs Oksijensiz Solunum",
        bullets: [
          "Her ikisinde de Glikoliz, Krebs ve ETS görev alır.",
          "Oksijenli solunumda son elektron alıcısı O₂'dir → daha fazla ATP üretilir.",
          "Oksijensiz solunumda son elektron alıcısı NO₃⁻, SO₄²⁻, CO₂ gibi inorganik maddelerdir → daha az ATP üretilir."
        ]
      });
      s.addNotes("Oksijenli solunumun enzim kontrolünde olduğu için sıcaklıktan etkilendiğini ve oksijensiz solunumla en temel farkının ETS'deki son elektron alıcısı olduğunu belirtin.");
    }

    // ==================== SLAYT 10: CANLI SİMÜLASYON ====================
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.tealBright } });
      s.addText("ETKİLEŞİMLİ LABORATUVAR GÖSTERİMİ • Elif Baysal & Tüm Ekip", {
        x: 0.7, y: 0.7, w: 8.6, h: 0.4, fontSize: 11, bold: true, color: C.tealBright, align: "center", fontFace: "Calibri"
      });
      s.addText("Şimdi Canlı Simülasyonda\nGözlemleyelim!", {
        x: 0.7, y: 1.35, w: 8.6, h: 1.25, fontSize: 34, bold: true, color: C.white, align: "center", fontFace: "Calibri"
      });
      s.addText("1) Optimum 37°C + O₂ Var (Tam 3 Evre)\n2) O₂ Kapalı (ETS Tıkanması)\n3) 60°C Sıcaklık (Enzim Denatürasyonu)", {
        x: 1.4, y: 2.75, w: 7.2, h: 1.2, fontSize: 15, color: "E2E8F0", align: "center", fontFace: "Calibri"
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 2.6, y: 4.15, w: 4.8, h: 0.62, rectRadius: 0.31, fill: { color: C.amberBright }
      });
      s.addText("https://somafenbiolab.netlify.app/simulasyon.html", {
        x: 2.6, y: 4.15, w: 4.8, h: 0.62,
        fontSize: 12.5, bold: true, color: C.darkAlt, align: "center", valign: "middle", fontFace: "Calibri",
        hyperlink: { url: "https://somafenbiolab.netlify.app/simulasyon.html" }
      });
      s.addNotes("Burada canlı simülasyonu açarak tahtada önce normal 37°C O2 açık akışı, sonra O2 kapalı tıkanmayı ve 60°C denatürasyonu canlı gösterin!");
    }

    // ==================== SLAYT 11: KONTROL NOKTASI TABLOSU ====================
    {
      const s = pptx.addSlide();
      addHeader(s, "KONTROL NOKTASI & GENEL ÖZET • s. 62", C.amber, "Ecem Kerpiçdöken", "1 Glikozun 3 Evredeki Tam Bilançosu");
      const rows = [
        [
          { text: "Evre", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "Konum (Ökaryot)", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "CO₂ / H₂O", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "NADH / FADH₂", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "ATP Üretimi", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } }
        ],
        ["1. Glikoliz", "Sitoplazma", "—", "2 NADH", "2 harcanır, 4 üretilir (Net 2 ATP)"],
        ["2a. Piruvat Oksidasyonu (+CoA)", "Mitokondri Matriksi", "2 CO₂", "2 NADH", "Üretilmez"],
        ["2b. Krebs Döngüsü (×2)", "Mitokondri Matriksi", "4 CO₂", "6 NADH + 2 FADH₂", "2 ATP"],
        ["3. ETS Evresi", "Mitokondri Kristası", "O₂ → H₂O", "Elektronlar aktarılır", "ATP'lerin Büyük Çoğunluğu + Isı"]
      ];
      s.addTable(rows, {
        x: 0.55, y: 1.65, w: 8.9, h: 2.9,
        fontSize: 11.5, fontFace: "Calibri", color: C.ink,
        border: { type: "solid", color: C.border, pt: 1 },
        fill: { color: C.white },
        valign: "middle",
        colW: [2.2, 1.7, 1.15, 1.55, 2.3]
      });
      s.addText("Toplam Koenzim: 10 NADH + 2 FADH₂  •  Toplam CO₂ Çıkışı: 6 CO₂", {
        x: 0.55, y: 4.72, w: 8.9, h: 0.35, fontSize: 12, bold: true, color: C.teal, align: "center", fontFace: "Calibri"
      });
      s.addNotes("Sayfa 62'deki Kontrol Noktası tablosuyla tüm konuyu toparlayın. Toplam 6 CO2, 10 NADH, 2 FADH2 çıktısını sınıfça tekrar edin.");
    }

    // ==================== SLAYT 12: KAPANIŞ & KAYNAKÇA ====================
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.amberBright } });
      s.addText("Dinlediğiniz İçin Teşekkürler!", {
        x: 0.7, y: 1.1, w: 8.6, h: 0.8, fontSize: 36, bold: true, color: C.white, align: "center", fontFace: "Calibri"
      });
      s.addText(
        "Elif Baysal (Web Tasarımı & Glikoliz)  •  Ecem Kerpiçdöken (Konu Özetleme)\nAlp Kağan İşler (Krebs Döngüsü)  •  Nida Saka (ETS Evresi)",
        { x: 0.7, y: 2.1, w: 8.6, h: 0.85, fontSize: 14, bold: true, color: C.tealBright, align: "center", fontFace: "Calibri" }
      );
      s.addShape(pptx.ShapeType.roundRect, {
        x: 1.3, y: 3.2, w: 7.4, h: 1.05, rectRadius: 0.14,
        fill: { color: "0A3B35" }, line: { color: "1E5B53", width: 1 }
      });
      s.addText("Kaynakça\nMEB 10. Sınıf Biyoloji Ders Kitabı (Türkiye Yüzyılı Maarif Modeli, 1. Tema: Enerji, s. 56–62)\nWeb Portalı: https://somafenbiolab.netlify.app", {
        x: 1.5, y: 3.3, w: 7.0, h: 0.85, fontSize: 12, color: "E2E8F0", align: "center", valign: "middle", fontFace: "Calibri"
      });
      s.addNotes("Sınıfa hazırladığımız basılı A4 broşürleri dağıtın veya portaldan Kontrol Noktası testini birlikte çözmeyi teklif edin!");
    }

    await pptx.writeFile({ fileName: "BioLab10-Oksijenli-Solunum-Sunumu.pptx" });
    triggerBtn.innerHTML = "✓ İndirildi!";
    setTimeout(() => {
      triggerBtn.innerHTML = originalText;
      triggerBtn.disabled = false;
    }, 2000);
  } catch (err) {
    alert(err.message || "PPTX oluşturulurken bir hata oluştu.");
    triggerBtn.innerHTML = originalText;
    triggerBtn.disabled = false;
  }
}
