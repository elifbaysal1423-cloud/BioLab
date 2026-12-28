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
      role: "Web Tasarımı • Glikoliz & Karbonhidratlar",
      focus: "Grup web portalı ve simülasyon tasarımı; Ödev 01'de Glikoliz, Ödev 02'de Karbonhidratların (Glikoz) solunuma katılımı anlatımı."
    },
    {
      name: "Ecem Kerpiçdöken",
      initials: "EK",
      color: "linear-gradient(135deg, #d97706, #f59e0b)",
      dot: "#f59e0b",
      role: "Konu Özetleme • Tablolar & Değerlendirme",
      focus: "Ünite kavramlarının sadeleştirilmesi, 8. Etkinlik araştırma soruları, benzerlik-farklılık tabloları ve Kontrol Noktası testleri."
    },
    {
      name: "Alp Kağan İşler",
      initials: "AK",
      color: "linear-gradient(135deg, #e11d48, #fb7185)",
      dot: "#e11d48",
      role: "Krebs Döngüsü & Yağlardan Enerji Eldesi",
      focus: "Ödev 01'de Piruvat oksidasyonu ve Krebs Döngüsü; Ödev 02'de Yağların (Gliserol ve Yağ Asitleri) iki kollu katılımı ve yüksek enerji verimi."
    },
    {
      name: "Nida Saka",
      initials: "NS",
      color: "linear-gradient(135deg, #4f46e5, #6366f1)",
      dot: "#6366f1",
      role: "ETS Evresi • Proteinler & Deaminasyon",
      focus: "Ödev 01'de ETS evresi ve sıcaklık etkisi; Ödev 02'de Proteinler (Amino Asitler), deaminasyon (NH₃) ve ortak metabolik kavşak anlatımı."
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
      id: "besin-gruplari",
      number: "Ödev 02",
      theme: "1. Tema: Enerji • 8. Etkinlik",
      title: "Farklı Besin Gruplarından Enerji Eldesi",
      status: "Yayında",
      statusType: "teal",
      date: "Sayfa 63–65 • MEB Yeni Müfredat",
      summary:
        "Karbonhidratlar (glikoz), yağlar (gliserol & yağ asitleri) ve proteinlerin (amino asitler & deaminasyon) solunuma katılma yollarını karşılaştıran 8. Etkinlik rehberi, canlı simülasyon, 12 slaytlık sınıf sunumu ve A4 broşür.",
      tags: ["Konu Rehberi", "Canlı Simülasyon", "12 Slayt Sunum", "A4 Broşür"],
      links: {
        guide: "besin-gruplari.html",
        simulation: "besin-simulasyon.html",
        presentation: "besin-sunum.html",
        brochure: "besin-brosur.html"
      }
    },
    {
      id: "oksijensiz-ve-fermantasyon",
      number: "Ödev 03",
      theme: "1. Tema: Enerji",
      title: "Oksijensiz Solunum & Fermantasyon",
      status: "Planlanıyor",
      statusType: "amber",
      date: "Sıradaki Ödev",
      summary:
        "Oksijen olmadan ETS kullanan oksijensiz solunum ile etil alkol ve laktik asit fermantasyonlarının karşılaştırmalı incelemesi, simülasyonu ve sunumu.",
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
  ],

  besinStructuredGridQuestions: [
    {
      label: "a) Hangileri tüm besin gruplarının (karbonhidrat, yağ, protein) oksijenli solunumunda ortak gerçekleşen evrelerdir?",
      answers: [6, 8],
      hint: "Krebs döngüsü (6) ve ETS evresi (8) oksijenli solunumda tüm besin gruplarında ortaktır."
    },
    {
      label: "b) Hangileri glikoliz evresinden (başından veya ara basamağından) solunuma katılan besin yapı taşlarıdır?",
      answers: [2, 10],
      hint: "Glikoz (10) glikolizin en başından, 3 karbonlu Gliserol (2) ise glikolizin ara basamağından katılır."
    },
    {
      label: "c) Hangileri glikolize girmeden doğrudan Asetil-CoA (2C) basamağından solunuma katılır?",
      answers: [3, 5],
      hint: "Yağ asitleri (3) 2 karbonlu parçalara ayrılarak, 2 karbonlu amino asitler (5) ise deaminasyon sonrası Asetil-CoA'dan katılır."
    },
    {
      label: "d) Hangilerinin hücresel solunumda kullanılmasından önce deaminasyon gerçekleşir ve amonyak (NH₃) açığa çıkar?",
      answers: [5, 9, 11],
      hint: "Tüm amino asit çeşitleri (5: 2C, 9: 3C, 11: 4–5C amino asitler) solunuma girmeden önce deaminasyon geçirir ve NH₃ oluşturur."
    },
    {
      label: "e) 3 karbonlu amino asitler deaminasyon sonrasında solunumun hangi ara molekülünden tepkimeye katılır?",
      answers: [12],
      hint: "3 karbonlu amino asitler deaminasyon sonrası Piruvat (12) basamağından katılır."
    },
    {
      label: "f) 4–5 karbonlu amino asitler deaminasyon sonrasında doğrudan hangi evreden solunuma katılır?",
      answers: [6],
      hint: "4–5 karbonlu amino asitler deaminasyon sonrası doğrudan Krebs döngüsüne (6) katılır."
    }
  ],

  besinQuizQuestions: [
    {
      question: "Karbonhidrat, yağ ve proteinlerin oksijenli solunumla parçalanması sırasında aşağıdakilerden hangisi yalnızca proteinlerin (amino asitlerin) yıkımında açığa çıkar?",
      options: [
        "Karbondioksit (CO₂)",
        "Su (H₂O)",
        "Amonyak (NH₃)",
        "ATP ve ısı"
      ],
      correct: 2,
      explanation: "Amino asitler yapılarında azotlu amino grubu (-NH₂) bulundurur. Solunuma girmeden önce bu grup koparılır (deaminasyon) ve yalnızca protein yıkımında amonyak (NH₃) açığa çıkar."
    },
    {
      question: "Yağların yapı taşları olan gliserol ve yağ asitleri oksijenli solunuma sırasıyla hangi basamaklardan katılır?",
      options: [
        "İkisi de glikolizin en başından katılır.",
        "Gliserol glikolizin ara basamağından (3C); yağ asitleri 2 karbonlu parçalara ayrılarak Asetil-CoA'dan katılır.",
        "Gliserol doğrudan Krebs'ten; yağ asitleri glikolizin başından katılır.",
        "İkisi de doğrudan ETS evresinden katılır."
      ],
      correct: 1,
      explanation: "3 karbonlu gliserol glikolizin 3C ara basamağından (PGAL); yağ asitleri ise glikolize girmeden 2 karbonlu parçalara ayrılarak Asetil-CoA basamağından katılır (s. 64)."
    },
    {
      question: "Aşağıdaki besin yapı taşlarından hangileri oksijenli solunuma aynı basamaktan (Asetil-CoA düzeyinden) katılır?",
      options: [
        "Glikoz ve Gliserol",
        "Yağ asitleri ve 2 karbonlu amino asitler",
        "Glikoz ve 4–5 karbonlu amino asitler",
        "Gliserol ve 4–5 karbonlu amino asitler"
      ],
      correct: 1,
      explanation: "8. Etkinlik 2. sorusunun temel örneği: Yağ asitleri 2C parçalara ayrılarak, 2 karbonlu amino asitler ise deaminasyon sonrası aynı basamaktan (Asetil-CoA) solunuma katılır."
    },
    {
      question: "Kıyı çamurçulluğu gibi uzun mesafe göç eden kuşların göç öncesinde vücutlarında özellikle yağ depolamalarının temel nedeni nedir?",
      options: [
        "Yağların yapısında azot bulunması",
        "Yağların en hızlı parçalanan besin olması",
        "Yağların bol hidrojen içermesi sayesinde birim kütlede en yüksek ATP ve en fazla metabolik su (H₂O) üretmesi",
        "Yağların oksijen kullanmadan parçalanabilmesi"
      ],
      correct: 2,
      explanation: "Yağlar aynı kütledeki karbonhidrat ve proteinlere göre çok daha fazla hidrojen (H) atomu içerir; oksijenli solunumda en yüksek ATP'yi ve en fazla metabolik suyu (H₂O) üretir (s. 63)."
    },
    {
      question: "Hücrede açlık durumunda enerji eldesi için besin gruplarının kullanım sırası ile 1 gramdan elde edilen enerji (ATP) verimi sıralaması sırasıyla nasıldır?",
      options: [
        "Kullanım: Karbonhidrat → Yağ → Protein  |  Enerji Verimi: Yağ > Protein > Karbonhidrat",
        "Kullanım: Yağ → Protein → Karbonhidrat  |  Enerji Verimi: Karbonhidrat > Yağ > Protein",
        "Kullanım: Protein → Yağ → Karbonhidrat  |  Enerji Verimi: Protein > Yağ > Karbonhidrat",
        "Her iki sıralama da Karbonhidrat → Yağ → Protein şeklindedir."
      ],
      correct: 0,
      explanation: "Hücre önce en hızlı yıkılan karbonhidratları, sonra yağları, yapıcı-onarıcı oldukları için en son proteinleri kullanır. Birim kütlede enerji verimi ise Yağ (~9 kcal) > Protein (~4,3 kcal) > Karbonhidrat (~4,2 kcal) şeklindedir."
    },
    {
      question: "Hücresel (oksijenli) solunumda kullanılan tüm besin grupları (karbonhidrat, yağ, protein) için aşağıdakilerden hangisi kesinlikle ortaktır?",
      options: [
        "Glikolizin en başından tepkimeye girmek",
        "Deaminasyon geçirerek NH₃ oluşturmak",
        "Krebs döngüsü ve ETS evresinden geçerek ATP, CO₂ ve H₂O üretmek",
        "Sadece sitoplazmada parçalanmak"
      ],
      correct: 2,
      explanation: "8. Etkinlik 3. sorusunun yanıtı: Glikoliz her besin için ortak değildir (yağ asitleri girmez); ancak oksijenli solunumda kullanılan her besin Krebs döngüsüne ve ETS evresine girer."
    },
    {
      question: "Amino asitlerin oksijenli solunuma katılma basamağını belirleyen temel faktör aşağıdakilerden hangisidir?",
      options: [
        "Hücre zarının kalınlığı",
        "Deaminasyon sonrası kalan karbon iskeletinin karbon sayısı (3C Piruvat, 2C Asetil-CoA, 4–5C Krebs)",
        "Ortamda karbondioksit bulunması",
        "Glikozun sitoplazmada bulunmaması"
      ],
      correct: 1,
      explanation: "Deaminasyonla amino grubu (-NH₂) ayrıldıktan sonra amino asitler karbon sayılarına göre 3C → Piruvat, 2C → Asetil-CoA, 4C–5C → doğrudan Krebs döngüsünden solunuma katılır."
    },
    {
      question: "Aşağıdaki ifadelerden hangisi karbonhidratların (glikozun) diğer besin gruplarına göre ayırt edici özelliklerinden biridir?",
      options: [
        "Birim kütlede en yüksek ATP'yi üretmesi",
        "Parçalanması sonucu amonyak (NH₃) oluşturması",
        "Oksijenli solunuma glikolizin en başından katılan birincil ve en hızlı enerji kaynağı olması",
        "Krebs döngüsüne girmeden doğrudan ETS'ye geçmesi"
      ],
      correct: 2,
      explanation: "Glikoz (6C) oksijenli solunuma glikolizin en başından katılır; hücrenin birincil ve en hızlı enerji kaynağıdır ve yıkımında azotlu atık (NH₃) oluşmaz."
    }
  ]
};
