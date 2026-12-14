/* ==========================================================================
   BioLab 10 — Grup Üyeleri, Ödev Arşivi ve MEB Müfredat Veri Kaynağı
   Yeni ödev eklemek için ASSIGNMENTS dizisine bir nesne eklemeniz yeterlidir!
   ========================================================================== */

window.BIOLAB_DATA = {
  groupName: "BioLab 10",
  subtitle: "10. Sınıf Biyoloji Ödev & Sunum Portalı",
  curriculum: "MEB 10. Sınıf Biyoloji — Türkiye Yüzyılı Maarif Modeli",

  members: [
    {
      name: "Elif Baysal",
      initials: "EB",
      color: "linear-gradient(135deg, #0c7e6f, #14b8a6)",
      dot: "#0f9d8a",
      role: "Web Sitesi Tasarımı & Glikoliz Anlatımı",
      focus: "Grup web portalının tasarımı, etkileşimli düzeni ve oksijenli solunumun 1. evresi olan Glikoliz anlatımı."
    },
    {
      name: "Ecem Kerpiçdöken",
      initials: "EK",
      color: "linear-gradient(135deg, #d97706, #f59e0b)",
      dot: "#f59e0b",
      role: "Konuları Özetleme & Kontrol Noktası",
      focus: "Ünite kavramlarının sadeleştirilmesi, genel denklem, özet tablolar ve Kontrol Noktası değerlendirme içerikleri."
    },
    {
      name: "Alp Kağan İşler",
      initials: "AK",
      color: "linear-gradient(135deg, #e11d48, #fb7185)",
      dot: "#e11d48",
      role: "Krebs Döngüsü Anlatımı",
      focus: "Piruvatın oksidasyonu (Asetil-CoA geçişi), mitokondri matriksi ve 2. evre Krebs (Sitrik Asit) Döngüsü anlatımı."
    },
    {
      name: "Nida Saka",
      initials: "NS",
      color: "linear-gradient(135deg, #4f46e5, #6366f1)",
      dot: "#6366f1",
      role: "ETS Evresi Anlatımı",
      focus: "Mitokondri kristasında Elektron Taşıma Sistemi (ETS), son elektron alıcısı O₂, yüksek ATP üretimi ve enzim-sıcaklık etkisi."
    }
  ],

  assignments: [
    {
      id: "oksijenli-solunum",
      number: "Ödev 01",
      theme: "1. Tema: Enerji",
      title: "Oksijenli Solunum (3 Evre)",
      status: "Yayında",
      statusType: "teal",
      date: "10. Sınıf • MEB Yeni Müfredat",
      summary:
        "MEB 10. Sınıf yeni müfredatına göre oksijenli solunumun Glikoliz, Krebs Döngüsü ve ETS evrelerini kapsayan konu rehberi, canlı deney simülasyonu, tam ekran sınıf sunumu ve A4 baskıya hazır üç kırım broşür.",
      tags: ["Konu Rehberi", "Canlı Simülasyon", "12 Slayt Sunum", "A4 Broşür"],
      links: {
        guide: "oksijenli-solunum.html",
        simulation: "simulasyon.html",
        presentation: "sunum.html",
        brochure: "brosur.html"
      }
    },
    {
      id: "oksijensiz-ve-fermantasyon",
      number: "Ödev 02",
      theme: "1. Tema: Enerji",
      title: "Oksijensiz Solunum & Fermantasyon",
      status: "Planlanıyor",
      statusType: "amber",
      date: "Sıradaki Ödev",
      summary:
        "Oksijen olmadan ETS kullanan oksijensiz solunum ile etil alkol ve laktik asit fermantasyonlarının karşılaştırmalı incelemesi, simülasyonu ve sunumu.",
      tags: ["Yakında Eklenecek"],
      links: null
    },
    {
      id: "fotosentez-kemosentez",
      number: "Ödev 03",
      theme: "1. Tema: Enerji",
      title: "Fotosentez & Enerji Dönüşümleri",
      status: "Yakında",
      statusType: "blue",
      date: "Gelecek Çalışma",
      summary:
        "Işık enerjisinin kimyasal bağ enerjisine dönüşümü, kloroplast yapısı ve hücresel solunum ile doğadaki madde-enerji döngüsü bağlantısı.",
      tags: ["Yakında Eklenecek"],
      links: null
    }
  ],

  quizQuestions: [
    {
      question: "Yeni 10. sınıf müfredatına göre oksijenli solunum kaç ana evrede incelenir ve bu evreler hangileridir?",
      options: [
        "2 evrede: Glikoliz ve Fermantasyon",
        "3 evrede: Glikoliz, Krebs Döngüsü ve ETS Evresi",
        "4 evrede: Fotosentez, Glikoliz, Krebs ve Laktik Asit",
        "3 evrede: Nefes alma, Gaz değişimi ve ATP yıkımı"
      ],
      correct: 1,
      explanation: "MEB 10. Sınıf Biyoloji kitabına (s. 58) göre oksijenli solunum; Glikoliz, Krebs Döngüsü ve ETS Evresi olmak üzere 3 aşamada gerçekleşir. Piruvatın oksidasyonu glikoliz ile Krebs arasındaki bağlantıyı kurar."
    },
    {
      question: "Ökaryot bir hücrede oksijenli solunumun evreleri sırasıyla nerelerde gerçekleşir?",
      options: [
        "Tamamı mitokondri matriksinde gerçekleşir.",
        "Glikoliz mitokondride, Krebs sitoplazmada, ETS çekirdekte gerçekleşir.",
        "Glikoliz sitoplazmada; Krebs döngüsü mitokondri matriksinde; ETS evresi mitokondri kristasında gerçekleşir.",
        "Glikoliz ve ETS sitoplazmada, Krebs hücre zarında gerçekleşir."
      ],
      correct: 2,
      explanation: "Ökaryotlarda oksijenli solunum sitoplazmada (glikoliz) başlar, mitokondri matriksinde (piruvat oksidasyonu + Krebs) devam eder ve kıvrımlı iç zar olan kristada (ETS) tamamlanır."
    },
    {
      question: "Bir glikoz molekülünün glikoliz evresinde parçalanması sonucunda harcanan, sentezlenen ve net kazanılan ATP sayısı nedir?",
      options: [
        "2 ATP harcanır, 4 ATP sentezlenir, net kazanç 2 ATP'dir.",
        "4 ATP harcanır, 2 ATP sentezlenir, net kazanç 2 ATP'dir.",
        "Hiç ATP harcanmaz, doğrudan 4 ATP sentezlenir.",
        "2 ATP harcanır, 6 ATP sentezlenir, net kazanç 4 ATP'dir."
      ],
      correct: 0,
      explanation: "Glikozun aktifleştirilmesi için başlangıçta 2 ATP harcanır. Tepkimeler sonunda 4 ATP ve 2 NADH sentezlenir; dolayısıyla net ATP kazancı 2'dir (s. 59)."
    },
    {
      question: "Glikoliz ile Krebs döngüsü arasındaki bağlantıyı kuran 'piruvatın oksidasyonu' sırasında 2 molekül piruvattan neler oluşur?",
      options: [
        "2 Asetil-CoA, 2 CO₂ ve 2 NADH",
        "2 Glikoz, 4 CO₂ ve 2 FADH₂",
        "4 Asetil-CoA, 6 CO₂ ve 2 ATP",
        "2 Laktik asit, 2 H₂O ve 2 O₂"
      ],
      correct: 0,
      explanation: "3 karbonlu her bir piruvat molekülü mitokondriye geçerek 1 CO₂ çıkışı ve 1 NADH oluşumuyla kalan 2 karbonlu yapıya Koenzim A (CoA) bağlanması sonucu Asetil-CoA'ya dönüşür. 2 piruvattan toplam 2 Asetil-CoA, 2 CO₂ ve 2 NADH oluşur (s. 59)."
    },
    {
      question: "Bir glikoz molekülünün parçalanması sırasında Krebs döngüsü kaç kez gerçekleşir ve döngüde toplam kaç CO₂, NADH, FADH₂ ve ATP üretilir?",
      options: [
        "1 kez gerçekleşir: 2 CO₂, 3 NADH, 1 FADH₂, 1 ATP",
        "2 kez gerçekleşir: 4 CO₂, 6 NADH, 2 FADH₂, 2 ATP",
        "2 kez gerçekleşir: 6 CO₂, 10 NADH, 4 FADH₂, 4 ATP",
        "3 kez gerçekleşir: 6 CO₂, 6 NADH, 2 FADH₂, 2 ATP"
      ],
      correct: 1,
      explanation: "Her glikozdan 2 Asetil-CoA oluştuğu için Krebs döngüsü 2 kez döner. İki Asetil-CoA'dan toplam 4 CO₂, 6 NADH, 2 FADH₂ ve 2 ATP oluşur (s. 60)."
    },
    {
      question: "Oksijenli solunumun ETS evresinde son elektron alıcısı olan molekül hangisidir ve bu tepkime sonucu hangi madde oluşur?",
      options: [
        "Karbondioksit (CO₂) — Glikoz oluşur",
        "Oksijen (O₂) — Su (H₂O) oluşur",
        "NAD⁺ — Piruvat oluşur",
        "FAD — Asetil-CoA oluşur"
      ],
      correct: 1,
      explanation: "ETS'nin son basamağında enerji seviyesi düşmüş elektronları oksijen (O₂) alır, protonlarla (H⁺) birleşerek suyu (H₂O) oluşturur (s. 61)."
    },
    {
      question: "Oksijenli solunumun en büyük ATP üretimi hangi evrede gerçekleşir?",
      options: [
        "Glikoliz evresinde",
        "Piruvatın oksidasyonunda",
        "Krebs döngüsünde",
        "Elektron Taşıma Sistemi (ETS) evresinde"
      ],
      correct: 3,
      explanation: "Bir glikozun oksijenli solunumla parçalanması sırasında kazanılan ATP'lerin büyük bir kısmı, NADH ve FADH₂'den aktarılan elektronlarla ETS evresinde üretilir (s. 60)."
    },
    {
      question: "Oksijenli solunumun sıcaklık değişimlerinden etkilenmesinin temel nedeni nedir?",
      options: [
        "Oksijenin yalnızca yüksek sıcaklıkta çözünmesi",
        "Tepkimelerin enzim kontrolünde gerçekleşmesi",
        "Mitokondrinin sadece 37°C'de görünmesi",
        "CO₂ moleküllerinin soğukta donması"
      ],
      correct: 1,
      explanation: "Oksijenli solunum tepkimeleri protein yapılı enzimlerin kontrolünde gerçekleştiği için sıcaklık değişimlerinden doğrudan etkilenir (s. 61)."
    }
  ]
};
