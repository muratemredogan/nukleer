# Uzun Ömürlü Otonom Güç · Türkiye İçin Nükleer Mikro-Güç Stratejisi

> Nükleer pil satmıyoruz. Erişilemeyen sistemlere **uzun ömürlü otonom güç programı** kuruyoruz: bugün nükleersiz hibrit modül ve enerji bütçesi dijital ikiziyle, yarın TENMAK'ın yerli nükleer hücresiyle.

Bu depo, Türkiye'de nükleer batarya (radyoizotop mikro-güç / betavoltaik) alanında bir girişimin **nereye, kiminle, hangi teklifle ve hangi sırayla** konumlanacağını araştıran çalışmanın tamamını içerir: ham araştırmalar, bağımsız denetim, kaynaklı strateji paketi, outreach kiti, yol haritası ve takip tablosu.

**Hazırlayan:** Murat Emre Doğan · **Durum:** Keşif aşaması (P0) · **Son güncelleme:** Aralık 2026

---

## Neden bu proje?

Uydu, sualtı, nükleer tesis içi, sınır ve şebeke sensörlerinde pil değişimi ya imkânsız ya da çok pahalı. Yalnızca derin denizde tek bir müdahale günü 60–80 bin $ tutabiliyor. Bir nükleer pil bu sorunu kökten çözebilir, ancak fiziksel bir sınır var: betavoltaikler **nW–µW** üretir, W değil.

Doğru konum bu yüzden "nükleer pilli telefon" değil, görev kritik ve erişimi zor sistemlerde **sürekli, bakımsız güç**.

## Pencere neden şimdi açık?

| Dünya (2026) | Türkiye |
| --- | --- |
| City Labs BOHR: ilk ticari nükleer güçlü uydu yükü yörüngede (Temmuz 2026) | TENMAK NÜKEN ilk yerli nükleer pili üretti (~10 nA, ~100 yıl; Kasım 2025) |
| NRD NBV Ni-63 ürünü piyasada (Nisan 2026) | Ay Uzay Aracı entegre edildi; fırlatma 2027'nin ilk yarısında |
| DARPA R2W programı (Nisan 2026) | TÜBİTAK 2026–2028 öncelik listesinde kendi gücünü üreten uzay sensör ağları ve RTG modülleri |
| Zeno Power – Oklo Am-241 anlaşması (Aralık 2026) | EPDK dağıtım Ar-Ge oranı %2'ye çıktı; SMR çerçeve kanunu taslağı hazır |

## Ana stratejik karar

- **Sıfırdan pil üreticisi olmak:** elendi (10 alternatif içinde son sıra).
- **Konum:** Program Mimarı + Entegrasyon Girişimi (81/100). Çekirdekte yazılım ve enerji bütçesi dijital ikizi var.
- **İki hat:**
  - **Hat A, bugün:** kimyasal kaynak, enerji hasadı, akıllı tampon ve dijital ikiz. Lisans gerektirmez.
  - **Hat B, yarın:** TENMAK hücresiyle ya da lisanslı hücreyle 20+ yıl bakımsız sürüm.
- **Teklif merdiveni:** Keşif Sprinti (8 hafta) → nükleersiz prototip (TÜBİTAK 1707 / EPDK Ar-Ge) → nükleer entegrasyon (TENMAK TUGEP) → ürünleşme.
- **Karar kapıları:** K1 · Mart 2027 (problem kanıtı) · K2 · Eylül 2027 (müşteri + fon başvurusu) · K3 · Aralık 2028 (ücretli pilot + Hat B yolu).

## Depo yapısı

```
.
├── README.md
├── CLAUDE.md                     # AI ajanlarının okuduğu proje özeti, doğrulanmış olgular, kurallar
├── Strateji Paketi 2026-12/
│   ├── 00 OKU BENİ.md            # Paket rehberi ve okuma yolu
│   ├── 01 Stratejik Konumlanma Raporu.pdf
│   ├── 02 Hedef Şirketler ve Outreach Kiti.pdf
│   ├── 03 Yol Haritası ve Operasyon Planı.pdf
│   ├── 04 Eksikler ve Görev Listesi.pdf
│   ├── 05 Sunum.pdf
│   └── 06 Takip Tablosu.xlsx
└── (ham araştırmalar)
    ├── gemini nükleer araştırma.md
    ├── gpt nükleer araştırma.md
    ├── Nükleer Batarya Karşılaştırmalı Araştırma Denetimi (.md / .pdf)
    ├── Türkiye Nükleer Batarya Girişimi Fizibilitesi.pdf
    └── Nükleer Batarya Teknolojileri_ Küresel Teknoloji Araştırması ... .pdf
```

| Dosya | İçerik |
| --- | --- |
| **01 Rapor** (22 s.) | Araştırma denetimi ve düzeltmeler, muafiyet tavanı hesabı, lisans haritası, ekosistem, 18 şirketin 7 kriterle puanlanması, 10 konumlanma alternatifi ve duyarlılık analizi, maliyet ve fon kaldıracı, kazanç modeli, riskler, 38 kaynak |
| **02 Outreach Kiti** (18 s.) | TENMAK ve 10 hedef şirket için Ar-Ge'deki en ileri nokta, kime yazılacağı, LinkedIn notu, e-posta, keşif soruları ve itiraz yanıtları; görüşme senaryosu, konsept notu |
| **03 Yol Haritası** (10 s.) | 36 aylık Gantt, devam / pivot / durdur kapıları, 13 haftalık plan, simülatör şartnamesi, 7 AI ajanı, ekip ve ortaklık kurgusu, bütçe, fon takvimi |
| **04 Eksikler** (8 s.) | Araştırmayla kapatılan 8 eksik (kaynaklı) ve aksiyon bekleyen 14 görev, test edilecek hipotezler |
| **05 Sunum** (19 slayt) | Bütün stratejinin 16:9 özeti |
| **06 Takip Tablosu** | Outreach CRM, görevler, ağırlıkları değiştirilebilir şirket ve alternatif puanlaması, maliyet senaryoları (kur girdili), fon takvimi |

**15 dakikalık okuma yolu:** 05 Sunum → 01 Rapor §0 Karar Özeti → 04 Eksikler "İlk 14 gün".

## Temel sayılar

| | |
| --- | --- |
| Ni-63'ün muafiyet sınırındaki elektrik gücü (%2,5 verim) | ≈ 7 nW |
| 1 µW için gereken aktivite | muafiyet sınırının 44× (H-3) – 505× (C-14) katı: lisans şart |
| TENMAK hücresi | 10 nA × 0,5–2 V ≈ 5–20 nW |
| TÜBİTAK 1707 | %40 TÜBİTAK + %40 müşteri + %20 KOBİ; proje ≤ 10 M TL |
| İlk 90 gün hedefi | 25+ görüşme, ≥3 kurumdan rakamlı problem, 1 ücretli sprint ya da niyet mektubu |

`[MODEL]` etiketli rakamlar açık varsayımlara dayanan tahminlerdir; saha görüşmeleriyle güncellenir.

## Yöntem

1. Gemini ve ChatGPT araştırmaları ile bunların karşılaştırmalı denetimi incelendi. Doğrular korundu, hatalar düzeltildi.
2. Boşluklar web araştırmasıyla kapatıldı: Türkiye şirket evreni, fon programları, regülasyon (NDK), ihracat kontrolü, jeopolitik.
3. Şirketler ve konumlanma alternatifleri ağırlıklı kriterlerle puanlandı, ağırlıklar duyarlılık testinden geçirildi.
4. Çıktılar Python, Jinja2 ve Playwright ile PDF'e, tablo ise openpyxl ile .xlsx'e dönüştürüldü.

## Yol haritası (özet)

- [ ] Aralık 2026 – Mart 2027 · Keşif: TENMAK görüşmesi, 25+ müşteri görüşmesi, simülatör v1, teknik ortak, danışma kurulu
- [ ] Nisan – Eylül 2027 · Şirketleşme, ilk 1707 / EPDK başvurusu, TRL 4 tezgâh prototipi
- [ ] 2027 – 2028 · Nükleersiz saha pilotu (TRL 6), TENMAK ile TUGEP projesi
- [ ] 2028 – 2029 · Nükleer entegrasyon pilotu, ürünleşme

## Uyarı

Bu çalışma, şirket puanları ve pazarlık aralıkları içeren bir **iç strateji belgesidir**. Yatırım, hukuk ya da radyasyon güvenliği tavsiyesi değildir. Kişi isimleri ve unvanları kamuya açık kaynaklardan alınmıştır ve değişebilir. Depoyu herkese açık yapmadan önce bunu göz önünde bulundur.

## İletişim

Murat Emre Doğan · muratemre0077@gmail.com
