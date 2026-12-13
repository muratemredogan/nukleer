# CLAUDE.md · Uzun Ömürlü Otonom Güç Programı

Bu dosya, bu klasörde çalışan her Claude oturumunun (sohbet, Claude Code, zamanlanmış görev) önce okuyacağı proje özetidir. Son güncelleme: 13 Aralık 2026.

## 1. Proje tek cümlede

Nükleer pil satmıyoruz. Erişilemeyen sistemlere (uydu, sualtı, nükleer tesis içi, sınır ve şebeke sensörleri) **uzun ömürlü otonom güç programı** kuruyoruz: bugün nükleersiz hibrit modül ve enerji bütçesi dijital ikiziyle (Hat A), yarın TENMAK NÜKEN'in yerli nükleer hücresiyle (Hat B).

- Sahibi: Murat Emre Doğan (kurucu, Program Mimarı / CEO rolü; yazılım, ürün, iş geliştirme). Kimya ve izotop işi yapmıyor; teknik derinlik teknik ortak ve danışmanlardan geliyor.
- Konum: **M1 Program Mimarı + Entegrasyon Girişimi** (81/100), çekirdekte **M5 yazılım ve dijital ikiz**. Sıralı yol: M3 + M10 (0–90 gün) → M1 kuruluşu (3–9 ay) → M1 ölçek (9–24 ay).
- Teklif merdiveni: P0 Keşif Sprinti (8 hafta, ₺0,6–1,5 M) → P1 nükleersiz prototip (1707/EPDK) → P2 nükleer entegrasyon (TUGEP/TAGEP) → P3 ürünleşme.
- Karar kapıları: **K1 ≈ 14 Mart 2027**, **K2 ≈ Eylül 2027**, **K3 ≈ Aralık 2028**. Kriterler: `Strateji Paketi 2026-12/03 Yol Haritası ve Operasyon Planı.pdf` §2.

## 2. Klasör haritası

| Yer | İçerik |
| --- | --- |
| Kök dizindeki araştırmalar | Gemini fizibilitesi, GPT araştırması, Karşılaştırmalı Denetim (md + pdf). Ham kaynak; düzeltmeleri Rapor §1'de. |
| `Strateji Paketi 2026-12/` | 01 Rapor · 02 Outreach Kiti · 03 Yol Haritası · 04 Eksikler · 05 Sunum · 00 OKU BENİ |
| `Strateji Paketi 2026-12/06 Takip Tablosu.xlsx` + çevrimiçi Sheets | https://claude.ai/artifact/P9y7rxFrzmYnHPbk1ZegYv · sekmeler: Outreach CRM, Görevler, Şirket Puanlama, Alternatifler, Maliyet, Fon Takvimi |
| Önerilen (ihtiyaç oldukça aç) | `Outreach/` · `Toplantı Notları/` · `İstihbarat/` · `Teklifler/` · `Simülatör/` |

Dosya adları tarih ön ekli olsun: `YYYY-AA-GG_kurum_konu.md`.

## 3. Doğrulanmış olgular (tarihleriyle)

Bir olgu değişirse bu tabloyu tarih ve kaynakla güncelle; eski satırı silme, "(eski)" diye işaretle.

| Olgu | Değer | Tarih / kaynak |
| --- | --- | --- |
| Muafiyet sınırında elektrik gücü (%2,5 verim) | H-3 22,8 nW · Ni-63 7,0 nW · C-14 2,0 nW · Pm-147 2,5 nW | Rapor §3 (IAEA GSR Part 3) |
| 1 µW için gereken aktivite | muafiyetin 44× (H-3) · 143× (Ni-63) · 505× (C-14) · 403× (Pm-147) | Rapor §3 |
| TENMAK NÜKEN yerli nükleer pil | ~10 nA, ~100 yıl → 0,5–2 V'ta 5–20 nW | Kasım 2025 |
| NDK muafiyet usul ve esasları | Muafiyet başvuruyla verilen yetki; gerekçelendirme şart | Nisan 2026 |
| TÜBİTAK 1707 | %40 TÜBİTAK + %40 müşteri + %20 tedarikçi KOBİ; proje ≤10 M TL, ≤24 ay; konu TÜBİTAK 2026–2028 listesinden; 2026 dönemleri Oca–Mar, May–Tem, Eyl–Kas | TÜBİTAK, Ağustos 2026 |
| TÜBİTAK 2026–2028 en yakın başlıklar | "Uzay Sensör Sistemleri" THS 2-7 (kendi gücünü üreten sensör ağları, 10–500 µW/cm³) · termoelektrik/RTG modülleri THS 3-7 · "Enerjik Seramik Malzemeler" THS 3-8 | v01.07.2026 |
| TÜBİTAK 1501 / 1507 | Ocak ve Temmuz çağrıları; 1501 ilk 5 proje %75, ≤20 M TL hibe | Temmuz 2026 |
| EPDK Ar-Ge | dağıtım Ar-Ge oranı %2; 5 Eylül 2026 kuralları prototip, test, pilot, saha gösterimini kapsıyor; ÜR-GE ≤%10; patent ≤1,5 M TL | Eylül–Ekim 2026 |
| TENMAK TUGEP | sanayi ortağı ≥%20 katkı; IP TENMAK'ta; konu bazlı çağrılar | 2025–2026 çağrı metinleri |
| CAATSA | Resmen kaldırılmadı; Trump 1 Aralık 2026'da S-400 → F-35 açıklaması yaptı | Aralık 2026 |
| Ay Uzay Aracı | Entegrasyon tamam (15 Eylül 2026); fırlatma 2027'nin ilk yarısı | TÜBİTAK |
| Kur | 1 $ ≈ 51,2 TL | 11 Aralık 2026 |

**Kullanma:** Betavolt 1 W iddiası (doğrulanmadı); "nükleer pilli telefon/araç" anlatıları.

## 4. Ajan kuralları

1. Hiçbir e-posta ya da LinkedIn mesajı otomatik gönderilmez. Taslak hazırla, Murat'a göster.
2. Dışarı çıkan her sayısal iddia kaynak linkiyle yazılır. Kaynaksız iddia yok.
3. LinkedIn ve benzeri platformlarda otomatik veri kazıma yok; yalnız kamuya açık bilgi, elle.
4. NDA kapsamındaki veriyi yüklemeden önce sözleşmeyi sor; gerekirse anonimleştir.
5. Rapor, sunum ve şirket puanları iç kullanım içindir. Şirketlere dışa dönük materyal: 02 Kit'teki konsept notu ve beyaz kitap.
6. Simülatör bir müşteri profilinde Li-SOCl₂'nin yettiğini gösteriyorsa bunu açıkça söyle. Betavoltaik ancak dört koşulda kazanır: 20–25 yılı aşan ömür, aşırı sıcaklık, çok yüksek erişim maliyeti, Li hücrenin kabul edilmediği ortam.

## 5. Çalışma tarzı (Murat'ın tercihleri)

- Türkçe yaz. Önce çekirdek cevap, sonra katmanlar. Kısa paragraflar, net başlıklar, dolgu yok.
- Övgü ve onay yok. Varsayımları stres testine sok; mantık hatası ve kör noktayı açıkça söyle.
- Soyut tavsiye yerine mekanizma, rakam, şablon ve uygulanabilir adım.
- İş sırasında sık sık onay isteme; makul varsayımla ilerle, varsayımı açıkça yaz.

## 6. Hazır ajan görevleri

Ayrıntılı promptlar: `03 Yol Haritası ve Operasyon Planı.pdf` §6.

| Ajan | Ne zaman | Çıktının yeri |
| --- | --- | --- |
| 1 · Haftalık istihbarat taraması | Pazartesi sabahı (zamanlanmış görev) | `İstihbarat/YYYY-AA-GG.md` |
| 2 · Toplantı hazırlık brifi | Görüşmeden 24 saat önce | `Toplantı Notları/` |
| 3 · Outreach taslağı | Her yeni temas öncesi | `Outreach/` (gönderim Murat'ta) |
| 4 · Teklif ve hibe yazarı | 1707 / EPDK / TUGEP dönemleri | `Teklifler/` |
| 5 · Simülatör (Claude Code) | P0 boyunca | `Simülatör/` (şartname: 03 §5) |
| 6 · Kırmızı takım / doğruluk denetimi | Dışarı çıkan her metinden önce | metnin yanında |
| 7 · Toplantı notu → CRM | Her görüşmeden sonra | Takip Tablosu · Outreach CRM |

## 7. Şu anki odak (Aralık 2026)

İlk 14 gün: E-08 ilk 10 temas · E-01 TENMAK e-postası · E-18 teknik ortak araması · E-06 COTS malzeme siparişi · E-04 NDK muafiyet metni. Tam liste: `04 Eksikler ve Görev Listesi.pdf` ve Takip Tablosu · Görevler sekmesi.
