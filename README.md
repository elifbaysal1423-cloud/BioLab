# BioLab 10 — 10. Sınıf Biyoloji Grubu Ödev & Sunum Portalı

**Grup Üyeleri:** Elif Baysal, Ecem Kerpiçdöken, Alp Kağan İşler, Nida Saka  
**Müfredat:** MEB 10. Sınıf Biyoloji (Türkiye Yüzyılı Maarif Modeli — 1. Tema: Enerji)

## İçerik
- `index.html` — Grup ana sayfası ve ekip görev dağılımı
- `odevler.html` — Tüm yapılan ödevlerin seçilebildiği ödev kataloğu
- `oksijenli-solunum.html` — Ödev 01: 3 evreli (Glikoliz, Krebs Döngüsü, ETS) konu rehberi, Sayfa 56 Mitokondri etkinliği ve 8 soruluk Kontrol Noktası testi
- `simulasyon.html` — Oksijen, sıcaklık (enzim denatürasyonu) ve glikoz miktarı deney kontrollü canlı interaktif simülasyon
- `sunum.html` — 12 slaytlık tam ekran sınıf sunumu (klavye ok tuşları, `F` tam ekran, `N` konuşmacı notları, `G` tüm slaytlar)
- `brosur.html` — A4 yatay çift yüzlü üç kırım (trifold) broşür (tek tıkla PDF / yazıcı çıktısı)

## Nasıl Yayınlanır?

### 1. Netlify (En Kolay — Sürükle Bırak)
1. [app.netlify.com/drop](https://app.netlify.com/drop) adresine gidin.
2. Bu proje klasörünü (`biolab-10`) sürükleyip bırakın.
3. Saniyeler içinde yayında! (İsterseniz GitHub'a bağlayıp her güncellemede otomatik yayınlanmasını sağlayabilirsiniz.)

### 2. GitHub Pages
1. GitHub'da yeni bir repo oluşturun (ör. `biolab-10`) ve bu klasördeki dosyaları yükleyin.
2. Repo ayarlarından **Settings → Pages → Branch: main / (root)** seçin.
3. Site otomatik olarak `https://<kullanici-adin>.github.io/biolab-10/` adresinde yayınlanır.

## İleride Yeni Ödev Nasıl Eklenir?
`js/data.js` dosyasındaki `assignments` dizisine yeni ödevinizi ekleyin ve ilgili HTML dosyasını bağlayın — ana sayfadaki arşiv otomatik güncellenir!
