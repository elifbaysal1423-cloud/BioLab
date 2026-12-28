/* ==========================================================================
   BioLab 10 — Ödev 02: Farklı Besin Gruplarından Enerji Eldesi PPTX & PDF Dışa Aktarım
   PptxGenJS ile 16:9 Widescreen, 12 Slayt, Karşılaştırma Tablosu & Konuşmacı Notları
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pdfBtns = document.querySelectorAll("[data-export-pdf]");
  const pptxBtns = document.querySelectorAll("[data-export-pptx-besin]");

  // PDF butonu (sunum sayfasında zaten bağlı değilse)
  pdfBtns.forEach((btn) => {
    if (!btn.dataset.pdfBound) {
      btn.dataset.pdfBound = "1";
      btn.addEventListener("click", () => window.print());
    }
  });

  pptxBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      await exportBesinPresentationToPptx(btn);
    });
  });
});

async function exportBesinPresentationToPptx(triggerBtn) {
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
    pptx.subject = "10. Sınıf Biyoloji — 8. Etkinlik: Farklı Besin Gruplarından Enerji Eldesi";
    pptx.title = "Farklı Besin Gruplarından Enerji Eldesi — BioLab 10";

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
      slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.1, fill: { color: badgeColor } });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.55, y: 0.32, w: 3.3, h: 0.34, rectRadius: 0.17, fill: { color: badgeColor }
      });
      slide.addText(badgeText, {
        x: 0.55, y: 0.32, w: 3.3, h: 0.34,
        fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", fontFace: "Calibri"
      });
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 6.85, y: 0.32, w: 2.6, h: 0.34, rectRadius: 0.17,
        fill: { color: C.white }, line: { color: C.border, width: 1 }
      });
      slide.addText(speakerText, {
        x: 6.85, y: 0.32, w: 2.6, h: 0.34,
        fontSize: 9.5, bold: true, color: C.ink, align: "center", valign: "middle", fontFace: "Calibri"
      });
      slide.addText(titleText, {
        x: 0.55, y: 0.82, w: 8.9, h: 0.6,
        fontSize: 23, bold: true, color: titleColor, fontFace: "Calibri"
      });
      slide.addText("BioLab 10 • 10. Sınıf Biyoloji — 8. Etkinlik (s. 63–65)", {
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
          x: opts.x, y: opts.y, w: opts.w, h: 0.08, fill: { color: opts.accent }
        });
      }
      slide.addText(opts.title, {
        x: opts.x + 0.22, y: opts.y + 0.18, w: opts.w - 0.44, h: 0.4,
        fontSize: 13.5, bold: true, color: opts.titleColor || C.ink, fontFace: "Calibri"
      });
      const bulletItems = opts.bullets.map((b) => ({
        text: b,
        options: { bullet: true, paraSpaceAfter: 5.5 }
      }));
      slide.addText(bulletItems, {
        x: opts.x + 0.22, y: opts.y + 0.6, w: opts.w - 0.44, h: opts.h - 0.74,
        fontSize: opts.fontSize || 11.5, color: "334155", valign: "top", fontFace: "Calibri"
      });
    };

    // SLAYT 1: KAPAK
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.amberBright } });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.7, y: 0.6, w: 4.1, h: 0.38, rectRadius: 0.19,
        fill: { color: "0F4C45" }, line: { color: C.tealBright, width: 1 }
      });
      s.addText("10. SINIF BİYOLOJİ • 1. TEMA: ENERJİ • 8. ETKİNLİK", {
        x: 0.7, y: 0.6, w: 4.1, h: 0.38,
        fontSize: 9.5, bold: true, color: C.tealBright, align: "center", valign: "middle", fontFace: "Calibri"
      });
      s.addText("Farklı Besin Gruplarından\nEnerji Eldesi", {
        x: 0.7, y: 1.2, w: 8.6, h: 1.2,
        fontSize: 36, bold: true, color: C.white, fontFace: "Calibri"
      });
      s.addText("Karbonhidratlar, Yağlar ve Proteinlerin Solunuma Katılma Yolları", {
        x: 0.7, y: 2.45, w: 8.6, h: 0.45,
        fontSize: 18, bold: true, color: C.tealBright, fontFace: "Calibri"
      });
      s.addText("MEB Türkiye Yüzyılı Maarif Modeli 10. Sınıf Biyoloji Ders Kitabı (s. 63–65)", {
        x: 0.7, y: 2.98, w: 8.4, h: 0.45, fontSize: 13, color: "CBD5E1", fontFace: "Calibri"
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.7, y: 3.9, w: 8.6, h: 0.9, rectRadius: 0.14,
        fill: { color: "0A3B35" }, line: { color: "1E5B53", width: 1 }
      });
      s.addText("BioLab 10 Çalışma Grubu (Ödev 02)\nElif Baysal  •  Ecem Kerpiçdöken  •  Alp Kağan İşler  •  Nida Saka", {
        x: 0.9, y: 4.02, w: 8.2, h: 0.68,
        fontSize: 13.5, bold: true, color: C.white, valign: "middle", fontFace: "Calibri"
      });
      s.addNotes("8. Etkinlik (4. madde) kapsamında hazırladığımız sunumun girişini yapın.");
    }

    // SLAYT 2: DOĞADAN İLHAM
    {
      const s = pptx.addSlide();
      addHeader(s, "KONUYA BAŞLARKEN • s. 63", C.amber, "Ecem Kerpiçdöken", "Hücreler Yalnızca Glikoz mu Kullanır?");
      addBulletCard(s, {
        x: 0.55, y: 1.6, w: 4.3, h: 3.25, bg: C.amberBg, border: "FDE68A", accent: C.amber, titleColor: C.amber,
        title: "Kıyı Çamurçulluğu Örneği (s. 63)",
        bullets: [
          "Alaska'dan Yeni Zelanda'ya on binlerce km mola vermeden uçar.",
          "Göç öncesi vücudunda yüksek oranda yağ depolar.",
          "Yağlar bol hidrojen (H) içerdiğinden en fazla ATP ve en çok metabolik su (H₂O) üretir."
        ]
      });
      addBulletCard(s, {
        x: 5.15, y: 1.6, w: 4.3, h: 3.25, accent: C.teal, titleColor: C.teal,
        title: "Solunum Öncesi Ortak Hazırlık",
        bullets: [
          "Polimer besinler (nişasta, trigliserit, protein) doğrudan solunuma giremez.",
          "Önce hidrolizle monomerlerine ayrılır: Glikoz, Gliserol & Yağ Asitleri, Amino Asitler.",
          "Her yapı taşı karbon sayısına uygun basamaktan oksijenli solunuma katılır."
        ]
      });
      s.addNotes("Sayfa 63'teki Kıyı Çamurçulluğu göçmen kuş örneğini vurgulayın.");
    }

    // SLAYT 3: KULLANIM SIRASI VS VERİM
    {
      const s = pptx.addSlide();
      addHeader(s, "TEMEL KARŞILAŞTIRMA", C.teal, "Ecem Kerpiçdöken", "Kullanım Sırası ≠ Enerji Verimi");
      addBulletCard(s, {
        x: 0.55, y: 1.6, w: 4.3, h: 3.25, accent: C.blue, titleColor: C.blue,
        title: "Hücrede Kullanım Sırası (Açlıkta)",
        bullets: [
          "1. Karbonhidratlar: En hızlı parçalanır, daha az O₂ gerekir (birincil yakıt).",
          "2. Yağlar: Karbonhidrat depoları azalınca devreye girer.",
          "3. Proteinler: Yapıcı-onarıcı ve düzenleyici olduklarından en son tüketilir."
        ]
      });
      addBulletCard(s, {
        x: 5.15, y: 1.6, w: 4.3, h: 3.25, accent: C.amber, titleColor: C.amber,
        title: "1 Gramdan Enerji (ATP) & Su Verimi",
        bullets: [
          "1. Yağlar (~9 kcal/g): En çok C–H bağı → En yüksek ATP ve metabolik su.",
          "2. Proteinler (~4,3 kcal/g): Orta enerji; yıkımında NH₃ atığı çıkar.",
          "3. Karbonhidratlar (~4,2 kcal/g): En hızlı yakıt; temiz son ürünler (CO₂ + H₂O)."
        ]
      });
      s.addNotes("Kullanım sırası (K → Y → P) ile 1g enerji verimi (Y > P > K) farkını netleştirin.");
    }

    // SLAYT 4: 3 ARAŞTIRMA SORUSU
    {
      const s = pptx.addSlide();
      addHeader(s, "8. ETKİNLİK • 1. BASAMAK (s. 64)", C.blue, "Ecem Kerpiçdöken", "8. Etkinliğin 3 Araştırma Sorusu");
      addBulletCard(s, {
        x: 0.55, y: 1.6, w: 2.8, h: 3.3, bg: C.blueBg, border: "BAE6FD", accent: C.blue, titleColor: C.blue, fontSize: 11,
        title: "1. Karbon Sayısına mı Bağlı?",
        bullets: [
          "Evet! 6C glikoz glikoliz başından, 3C gliserol glikoliz ara basamağından girer.",
          "2C yağ asitleri Asetil-CoA'dan; amino asitler 3C/2C/4-5C'ye göre katılır."
        ]
      });
      addBulletCard(s, {
        x: 3.6, y: 1.6, w: 2.8, h: 3.3, bg: C.amberBg, border: "FDE68A", accent: C.amber, titleColor: C.amber, fontSize: 11,
        title: "2. Aynı Basamaktan Katılır mı?",
        bullets: [
          "Evet! Yağ asitleri ile 2C amino asitler Asetil-CoA'dan katılır.",
          "Glikoz/gliserol piruvatı ile 3C amino asitler Piruvat basamağında buluşur."
        ]
      });
      addBulletCard(s, {
        x: 6.65, y: 1.6, w: 2.8, h: 3.3, bg: C.roseBg, border: "FECDD3", accent: C.rose, titleColor: C.rose, fontSize: 11,
        title: "3. Her Besin Krebs'e Girer mi?",
        bullets: [
          "Evet (oksijenli solunumda)! Krebs ve ETS tüm besinlerde ortaktır.",
          "Glikoliz ortak değildir: Yağ asitleri glikolize girmez."
        ]
      });
      s.addNotes("Sayfa 64'teki 3 araştırma sorusunun cevaplarını özetleyin.");
    }

    // SLAYT 5: KARBONHİDRATLAR
    {
      const s = pptx.addSlide();
      addHeader(s, "1. BESİN GRUBU • BİRİNCİL YAKIT", C.blue, "Elif Baysal", "Karbonhidratlar (Glikoz — 6C)", C.blue);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 5.0, h: 3.35, accent: C.blue, titleColor: C.blue,
        title: "Solunuma Katılım Özellikleri",
        bullets: [
          "Hücrenin birincil ve en hızlı enerji kaynağıdır (1. sırada tüketilir).",
          "Oksijenli solunuma sitoplazmada glikolizin en başından katılır.",
          "Glikoliz → Piruvat Oksidasyonu → Krebs → ETS basamaklarının tamamından geçer.",
          "Yapısında azot (N) bulunmadığından amonyak (NH₃) oluşmaz."
        ]
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 5.8, y: 1.55, w: 3.65, h: 1.4, rectRadius: 0.14, fill: { color: C.darkAlt }
      });
      s.addText("Karbonhidrat Solunum Yolu\nGlikoz (6C) → Glikoliz → 2 Piruvat\n→ 2 Asetil-CoA → Krebs → ETS", {
        x: 5.95, y: 1.65, w: 3.35, h: 1.2, fontSize: 12, bold: true, color: C.white, valign: "middle", fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 5.8, y: 3.15, w: 3.65, h: 1.75, bg: C.blueBg, border: "BAE6FD", accent: C.blue, titleColor: C.blue, fontSize: 11,
        title: "Ortak Son Ürünler",
        bullets: ["ATP, CO₂, H₂O ve ısı oluşur.", "NADH ve FADH₂ üretilir; Krebs & ETS ortaktır."]
      });
      s.addNotes("Karbonhidratların glikolizin en başından girdiğini ve NH3 çıkmadığını belirtin.");
    }

    // SLAYT 6: YAĞLAR
    {
      const s = pptx.addSlide();
      addHeader(s, "2. BESİN GRUBU • EN YÜKSEK VERİM", C.amber, "Alp Kağan İşler", "Yağlar: Gliserol (3C) & Yağ Asitleri (2C)", C.amber);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 5.0, h: 3.35, accent: C.amber, titleColor: C.amber,
        title: "İki Kollu Katılım Yolu",
        bullets: [
          "Gliserol (3C): Glikolizin ara basamağından (3C PGAL düzeyinden) girer → Piruvat → Asetil-CoA → Krebs → ETS.",
          "Yağ Asitleri: Glikolize GİRMEZ! Mitokondride 2 karbonlu parçalara ayrılarak Asetil-CoA olarak Krebs'e katılır.",
          "Birim kütlede en fazla hidrojen içerdiğinden en çok ATP ve metabolik su (H₂O) üretir.",
          "Azot bulunmadığı için NH₃ açığa çıkmaz."
        ]
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 5.8, y: 1.55, w: 3.65, h: 1.45, rectRadius: 0.14, fill: { color: C.darkAlt }
      });
      s.addText("Yağların Solunuma Girişi\nGliserol (3C) → Glikoliz Ara Bas.\nYağ Asidi → 2C × n Asetil-CoA\n→ Krebs → ETS (Maks. ATP + H₂O)", {
        x: 5.95, y: 1.62, w: 3.35, h: 1.3, fontSize: 11.5, bold: true, color: C.amberBright, valign: "middle", fontFace: "Calibri"
      });
      addBulletCard(s, {
        x: 5.8, y: 3.2, w: 3.65, h: 1.7, bg: C.amberBg, border: "FDE68A", accent: C.orange, titleColor: C.orange, fontSize: 11,
        title: "Neden 2. Sırada Kullanılır?",
        bullets: ["Parçalanması için daha fazla O₂ gerekir.", "Uzun süreli enerjide (göç, kış uykusu) idealdir."]
      });
      s.addNotes("Gliserol ile yağ asitlerinin farklı basamaklardan girdiğini vurgulayın.");
    }

    // SLAYT 7: PROTEİNLER
    {
      const s = pptx.addSlide();
      addHeader(s, "3. BESİN GRUBU • DEAMİNASYON", C.indigo, "Nida Saka", "Proteinler (Amino Asitler) & Deaminasyon", C.indigo);
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 4.85, h: 3.35, accent: C.indigo, titleColor: C.indigo,
        title: "Önce Deaminasyon, Sonra Karbon Sayısı!",
        bullets: [
          "Yapıcı-onarıcı ve düzenleyici olduklarından enerji için en son (3. sırada) kullanılırlar.",
          "Solunuma girmeden önce amino grupları (-NH₂) koparılır (deaminasyon).",
          "Bu nedenle yalnızca protein yıkımında atık olarak Amonyak (NH₃) açığa çıkar.",
          "Kalan karbon iskeleti karbon sayısına göre solunuma katılır."
        ]
      });
      addBulletCard(s, {
        x: 5.65, y: 1.55, w: 3.8, h: 1.35, bg: C.roseBg, border: "FECDD3", accent: C.rose, titleColor: C.rose, fontSize: 11,
        title: "Kritik Fark: Amonyak (NH₃)",
        bullets: ["Solunumda NH₃ çıkıyorsa kesinlikle amino asit (protein) kullanılmıştır."]
      });
      addBulletCard(s, {
        x: 5.65, y: 3.05, w: 3.8, h: 1.85, bg: C.indigoBg, border: "C7D2FE", accent: C.indigo, titleColor: C.indigo, fontSize: 11,
        title: "Karbon Sayısına Göre 3 Giriş",
        bullets: [
          "3C Amino Asit → Piruvat basamağı",
          "2C Amino Asit → Asetil-CoA basamağı",
          "4C–5C Amino Asit → Doğrudan Krebs Döngüsü"
        ]
      });
      s.addNotes("Deaminasyon ve NH3 çıkışını özellikle vurgulayın.");
    }

    // SLAYT 8: METABOLİK KAVŞAK
    {
      const s = pptx.addSlide();
      addHeader(s, "BÜYÜK RESİM • ORTAK KAVŞAK", C.teal, "Nida Saka", "Farklı Besinler Nerede Buluşur?");
      addBulletCard(s, {
        x: 0.55, y: 1.6, w: 2.8, h: 3.25, bg: C.blueBg, border: "BAE6FD", accent: C.blue, titleColor: C.blue, fontSize: 11.5,
        title: "Piruvat (3C) Buluşması",
        bullets: ["Glikoz (Glikoliz sonu)", "Gliserol (Glikoliz ara bas. sonu)", "3C Amino Asitler (deaminasyon sonrası)"]
      });
      addBulletCard(s, {
        x: 3.6, y: 1.6, w: 2.8, h: 3.25, bg: C.orangeBg, border: "FED7AA", accent: C.orange, titleColor: C.orange, fontSize: 11.5,
        title: "Asetil-CoA (2C) Buluşması",
        bullets: ["Piruvat oksidasyonu ürünü", "Yağ Asitleri (2C parçalanma)", "2C Amino Asitler (deaminasyon sonrası)"]
      });
      addBulletCard(s, {
        x: 6.65, y: 1.6, w: 2.8, h: 3.25, bg: C.roseBg, border: "FECDD3", accent: C.rose, titleColor: C.rose, fontSize: 11.5,
        title: "Krebs & ETS (Evrensel)",
        bullets: ["Tüm besin grupları + 4C–5C Amino Asitler", "Hepsinde ATP, CO₂, H₂O, NADH, FADH₂ ve ısı oluşur!"]
      });
      s.addNotes("Glikolizin ortak olmadığını, Krebs ve ETS'nin ise tüm besinlerde ortak olduğunu vurgulayın.");
    }

    // SLAYT 9: CANLI SİMÜLASYON
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.tealBright } });
      s.addText("ETKİLEŞİMLİ LABORATUVAR GÖSTERİMİ • Elif Baysal & Tüm Ekip", {
        x: 0.7, y: 0.7, w: 8.6, h: 0.4, fontSize: 11, bold: true, color: C.tealBright, align: "center", fontFace: "Calibri"
      });
      s.addText("Şimdi Canlı Simülasyonda\nKarşılaştıralım!", {
        x: 0.7, y: 1.35, w: 8.6, h: 1.25, fontSize: 34, bold: true, color: C.white, align: "center", fontFace: "Calibri"
      });
      s.addText("1) Glikoz vs Yağ Asitleri (Glikolizi Atlama)\n2) Proteinler: Deaminasyon (NH₃) ve 3C / 2C / 4–5C Girişleri\n3) Açlık & Göç Senaryoları (Kullanım Sırası)", {
        x: 1.2, y: 2.75, w: 7.6, h: 1.2, fontSize: 14.5, color: "E2E8F0", align: "center", fontFace: "Calibri"
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: 2.3, y: 4.15, w: 5.4, h: 0.62, rectRadius: 0.31, fill: { color: C.amberBright }
      });
      s.addText("https://somafenbiolab.netlify.app/besin-simulasyon.html", {
        x: 2.3, y: 4.15, w: 5.4, h: 0.62,
        fontSize: 12, bold: true, color: C.darkAlt, align: "center", valign: "middle", fontFace: "Calibri",
        hyperlink: { url: "https://somafenbiolab.netlify.app/besin-simulasyon.html" }
      });
      s.addNotes("Canlı simülasyonu açarak besin yollarını tek tek gösterin.");
    }

    // SLAYT 10: KARŞILAŞTIRMA TABLOSU (s. 64)
    {
      const s = pptx.addSlide();
      addHeader(s, "8. ETKİNLİK • 3. BASAMAK TABLOSU (s. 64)", C.amber, "Ecem Kerpiçdöken", "Benzerlik ve Farklılıklar Tablosu");
      const rows = [
        [
          { text: "Besin Grubu", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "Katılım Basamağı", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "Benzerlikler", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } },
          { text: "Farklılıklar", options: { bold: true, color: C.white, fill: { color: C.darkAlt } } }
        ],
        [
          "Karbonhidratlar (Glikoz)",
          "Glikolizin en başından",
          "ATP, CO₂, H₂O; NADH & FADH₂; Krebs & ETS ortak",
          "Birincil & en hızlı enerji kaynağı; NH₃ oluşmaz"
        ],
        [
          "Yağlar (Gliserol & Yağ Asitleri)",
          "Gliserol: Glikoliz ara bas.\nYağ asidi: 2C Asetil-CoA",
          "ATP, CO₂, H₂O; NADH & FADH₂; Krebs & ETS ortak",
          "En yüksek ATP & metabolik su; yağ asidi glikolize girmez; NH₃ yok"
        ],
        [
          "Proteinler (Amino Asitler)",
          "3C Piruvat, 2C Asetil-CoA veya 4C–5C Krebs",
          "ATP, CO₂, H₂O; NADH & FADH₂; Krebs & ETS ortak",
          "Deaminasyon ile Amonyak (NH₃) çıkar; 3. sırada (en son) kullanılır"
        ]
      ];
      s.addTable(rows, {
        x: 0.55, y: 1.6, w: 8.9, h: 3.2,
        fontSize: 10.8, fontFace: "Calibri", color: C.ink,
        border: { type: "solid", color: C.border, pt: 1 },
        fill: { color: C.white },
        valign: "middle",
        colW: [1.85, 2.05, 2.35, 2.65]
      });
      s.addNotes("Sayfa 64'teki etkinlik tablosunu sınıfla karşılaştırın.");
    }

    // SLAYT 11: YAPILANDIRILMIŞ GRİD İPUÇLARI
    {
      const s = pptx.addSlide();
      addHeader(s, "DEĞERLENDİRME • s. 64–65", C.rose, "Alp Kağan İşler & Nida Saka", "Yapılandırılmış Grid İçin 4 Altın Kural");
      addBulletCard(s, {
        x: 0.55, y: 1.55, w: 4.3, h: 1.55, accent: C.teal, titleColor: C.teal, fontSize: 11,
        title: "1) Tüm Besinlerde Ortak Olanlar",
        bullets: ["Krebs döngüsü, ETS, O₂ tüketimi, CO₂ + H₂O + ATP + ısı, NADH & FADH₂."]
      });
      addBulletCard(s, {
        x: 5.15, y: 1.55, w: 4.3, h: 1.55, accent: C.orange, titleColor: C.orange, fontSize: 11,
        title: "2) Asetil-CoA'dan Katılanlar",
        bullets: ["Yağ asitleri (2C parçalara ayrılarak) ve 2 karbonlu amino asitler."]
      });
      addBulletCard(s, {
        x: 0.55, y: 3.3, w: 4.3, h: 1.55, accent: C.indigo, titleColor: C.indigo, fontSize: 11,
        title: "3) Azotlu Atık (NH₃) Çıkaranlar",
        bullets: ["Yalnızca amino asitler (proteinler) deaminasyon geçirir ve NH₃ üretir."]
      });
      addBulletCard(s, {
        x: 5.15, y: 3.3, w: 4.3, h: 1.55, accent: C.blue, titleColor: C.blue, fontSize: 11,
        title: "4) Glikoliz Basamağından Girenler",
        bullets: ["Glikoz (6C) en başından; Gliserol (3C) glikolizin ara basamağından katılır."]
      });
      s.addNotes("Yapılandırılmış grid etkinliğini çözmeden önce 4 altın kuralı tekrar edin.");
    }

    // SLAYT 12: KAPANIŞ
    {
      const s = pptx.addSlide();
      s.background = { color: C.darkBg };
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.amberBright } });
      s.addText("Dinlediğiniz İçin Teşekkürler!", {
        x: 0.7, y: 1.1, w: 8.6, h: 0.8, fontSize: 36, bold: true, color: C.white, align: "center", fontFace: "Calibri"
      });
      s.addText(
        "Elif Baysal (Web Tasarımı & Karbonhidratlar)  •  Ecem Kerpiçdöken (Sorular & Tablo)\nAlp Kağan İşler (Yağlar: Gliserol & Yağ Asitleri)  •  Nida Saka (Proteinler & Deaminasyon)",
        { x: 0.7, y: 2.1, w: 8.6, h: 0.85, fontSize: 13.5, bold: true, color: C.tealBright, align: "center", fontFace: "Calibri" }
      );
      s.addShape(pptx.ShapeType.roundRect, {
        x: 1.2, y: 3.2, w: 7.6, h: 1.1, rectRadius: 0.14,
        fill: { color: "0A3B35" }, line: { color: "1E5B53", width: 1 }
      });
      s.addText("Kaynakça\nMEB 10. Sınıf Biyoloji Ders Kitabı (TYMM, 1. Tema: Enerji, 8. Etkinlik, s. 63–65)\nWeb Portalı: https://somafenbiolab.netlify.app", {
        x: 1.4, y: 3.3, w: 7.2, h: 0.9, fontSize: 12, color: "E2E8F0", align: "center", valign: "middle", fontFace: "Calibri"
      });
      s.addNotes("A4 broşürleri dağıtın ve portaldan Yapılandırılmış Grid etkinliğini açın!");
    }

    await pptx.writeFile({ fileName: "BioLab10-Besin-Gruplarindan-Enerji-Eldesi-Sunumu.pptx" });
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
