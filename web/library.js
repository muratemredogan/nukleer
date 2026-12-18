// Kaynak numaraları sabittir. Yeni kayıtlar listenin sonuna eklenir.
const extra = [
 ['Bilkent Üniversitesi','Trityumlu hücrenin akım-gerilim eğrisi','Hakemli makale','https://ozensoylab.bilkent.edu.tr/wp-content/uploads/2023/08/acsami.3c06925.pdf','ACS Applied Materials & Interfaces (2023), Şekil 9b. 2,04 V açık devre gerilimi ve 7,2 nA kısa devre akımı ayrı koşullarda ölçüldü.'],
 ['UKAEA ve Bristol','Karbon-14 elmas pil gösterimi','Deneysel çalışma','https://www.gov.uk/government/news/diamonds-are-forever-world-first-carbon-14-diamond-battery-made','Aralık 2024’te duyurulan gösterim, yaklaşık 5.700 yıllık yarı ömre sahip karbon-14 ile düşük güç üretimini inceliyor.'],
 ['DARPA','Rads to Watts araştırma programı','Ar-Ge programı','https://www.darpa.mil/research/programs/rads-watts','Program, yüksek radyasyon akısında dönüşümü ve malzeme dayanımını araştırıyor. İlan edilen güç düzeyleri program hedefidir.'],
 ['Tadiran','Uzun ömürlü lityum piller','Üretici verisi','https://tadiranbat.com/technical-data/long-life-lithium-batteries/','Üreticinin belirli uygulamalar için aktardığı 40 yıla kadar kullanım ömrü, kimyasal seçeneklerin de değerlendirmeye alınmasının gerekçesi.'],
 ['ODTÜ İVMER','Parçacık radyasyonu test altyapısı','Araştırma altyapısı','https://ivmer.metu.edu.tr/parcacik-radyasyonu-testleri-olusturma-laboratuvari-0','ODTÜ Saçılmalı Demet Hattı ve elektronik bileşenlerin radyasyon ortamında sınanmasına yönelik altyapı.'],
 ['TÜBİTAK','1707 · Siparişe dayalı Ar-Ge','Ar-Ge programı','https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1707-siparise-dayali-ar-ge-projeleri-icin-kobi-destekleme-cagrisi','Müşteri kuruluş ile tedarikçi KOBİ arasındaki işbirliği, proje başvurusu ve çağrı belgeleri.'],
 ['TENMAK','TUGEP · Teknoloji ve ürün geliştirme','Ar-Ge programı','https://tenmak.gov.tr/tugep-destek-programi','Araştırma sonuçlarının ürüne dönüşmesi, test ve yerlileştirme faaliyetleri için program kapsamı ve uygulama esasları.'],
 ['American Nuclear Society','BOHR uydusunun fırlatılması','Görev verisi','https://www.ans.org/news/article-8188/first-commercial-nuclear-satellite-launched-on-spacex-mission/','Temmuz 2026 tarihli haber, City Labs’ın BOHR yükünü ve Transporter-17 görevini ele alıyor. Uzun dönem performansı için yörünge ölçümleri gerekli.'],
 ['Texas Instruments','BQ25570 güç yönetimi','Üretici verisi','https://www.ti.com/product/BQ25570','Tam çalışma modunda tipik 488 nA sükûnet akımı. Soğuk başlatma gerilimi ile çalışmayı sürdürme gerilimi ayrı belirtiliyor.'],
 ['Saft','LS 14500 · Li-SOCl₂ hücre','Üretici verisi','https://saft4u.saft.com/en/download_file/738dfd7b-3131-4e31-8924-401cd9a36bbc/English','Nominal 3,6 V ve 2,6 Ah. Kapasite testi 20 °C’de, 2 mA akım ve 2 V kesme gerilimiyle yapılmış.'],
 ['NASA','Voyager güç bütçesi','Görev verisi','https://science.nasa.gov/mission/voyager/frequently-asked-questions/','NASA’nın açıkladığı yıllık yaklaşık 4 W güç düşüşü, hangi bilim araçlarının açık kalacağı kararını etkiliyor.'],
 ['NRD','NBV serisi ve nikel-63','Üretici verisi','https://www.prnewswire.com/news-releases/nrd-llc-announces-release-of-solid-state-nuclear-battery-power-cell-designed-for-100-years-of-ultra-low-power-operation-302738931.html','10 Nisan 2026 tarihli üretici duyurusunda 5–500 nW çıkış aralığı veriliyor. Belirli bir yük için eşleşen akım ve gerilim verisi aranmalı.'],
 ['UNC Charlotte','Nikel-63 fiziksel verisi','Teknik rapor','https://safety.charlotte.edu/wp-content/uploads/sites/783/2023/09/nickel-63.pdf','Veri sayfasında belirtilen 100,1 yıllık yarı ömür, karşılaştırma eğrisinin girdisidir.'],
 ['Texas Instruments','Enerji tamponunun boyutlandırılması','Uygulama notu','https://www.ti.com/lit/an/slva678/slva678.pdf#page=5','SLVA678, Denklem 2. Bir radyo iletim darbesinin enerjisinden, gerilim aralığı ve dönüştürücü verimiyle gerekli kapasitenin hesabı.'],
 ['ABD Enerji Bakanlığı','Radyoizotop güç sistemlerinin çalışma ilkesi','Teknik açıklama','https://www.energy.gov/ne/articles/what-radioisotope-power-system','Isıtıcı birimin (RHU) ve elektrik üreten termoelektrik jeneratörün (RTG) görevleri açıklanıyor.'],
 ['TÜBİTAK UZAY','Uydu yönelim ve yörünge kontrolü','Sistem verisi','https://uzay.tubitak.gov.tr/en/satellite-subsystems-and-units/orientation-and-yorunge-control-subsystem/','İMECE için listelenen 3,2 W güç düzeyi, uydu alt sistemlerinin tüketimini mikro güç ölçeğiyle karşılaştırmak için bir örnek.']
]
export const library = extra.map(([author,title,type,url,note])=>({author,title,type,url,note}))
export const dossiers = [
 ['Ölçüm bilimi','Bir hücre gerçekten kaç vat verir?',[
 ['Ölçüm noktasını kontrol et','Bilkent ekibinin trityumlu hücresinde açık devrede 2,04 V ölçülüyor. Bu noktada akım sıfır. Kısa devrede 7,2 nA ölçülüyor, bu kez gerilim sıfır. İki değeri çarpmak gerçekte bulunmayan bir çalışma noktası yaratır.',[4]],
 ['Yük altında karşılaştır','Akım-gerilim eğrisinin her noktasında P = V × I hesaplanır. En yüksek çarpım, o koşuldaki maksimum güçtür. NÜKEN’in açıkladığı 10 nA için gerilim ve yük eğrisi eksik. Bu yüzden hücreye kesin bir güç atamıyoruz.',[2,4,20,21]],
 ['Kabul ölçütü','Aynı yük, sıcaklık ve ölçüm süresinde tekrarlanmış eğriyi, ölçüm belirsizliğini ve güç yönetiminden sonraki net çıkışı isteriz. Ürün ailesinin farklı seçeneklerine ait uç değerleri tek hücrede birleştirmeyiz.',[1,15]]
 ]],
 ['Teknoloji seçimi','Aynı göreve dört farklı güç yaklaşımı',[
 ['Kimyasal pil · İlk karşılaştırma','Erişim maliyeti düşükse önce Li-SOCl₂ hücrenin kapasitesini ve beklerken kaybettiği enerjiyi inceleriz. Saft’ın kapasite değerini doğrudan saha ömrüne çevirmek, sıcaklığı ve kendiliğinden deşarjı gözden kaçırır.',[7,13,48]],
 ['Enerji hasadı · Kesintiyi boyutlandır','Işık, titreşim veya sıcaklık farkı kullanılabiliyorsa en uzun üretimsiz dönemi buluruz. Tamponun bu dönemi karşılaması ve dönüştürücünün enerji geri geldiğinde yeniden başlayabilmesi gerekir.',[12,17,45,46]],
 ['Betavoltaik · Sürekli düşük yük','Beta parçacıkları yarı iletkende elektrik yükü oluşturur. Bekleme tüketimi düşük ve erişim çok pahalıysa bu seçenek incelenebilir. İletim gibi kısa güç darbeleri için ayrı bir tampon gerekir.',[1,4,15]],
 ['Termoelektrik · Isıdan elektrik','RTG, bozunma ısısından doğan sıcaklık farkını kullanır. RHU ise bir ısıtıcıdır. Mars aracının watt düzeyindeki jeneratörüyle bir sensör hücresini karşılaştırırken ısı yönetimi, kütle ve görev ölçeği de değişir.',[3,18,37,40]]
 ]],
 ['Uzay görevleri','Yörüngede hangi yükü beslemek mümkün?',[
 ['BOHR · Gösterimin kapsamı','Temmuz 2026’da BOHR’un fırlatılması, betavoltaik teknolojinin uzay ortamında sınanmasına imkân verdi. Uçuşa çıkmış olmak, hedeflenen ömür boyunca kesintisiz çalışmanın doğrulandığı anlamına gelmez.',[11,44]],
 ['İMECE · Ölçeği ayır','İMECE’nin yönelim ve yörünge kontrol alt sistemi için 3,2 W listeleniyor. Bu, 500 nW örnek hücre çıkışının 6,4 milyon katı. Bu nedenle araştırma sorumuzu ana sistemden yedek saat ve seyrek durum kaydına daraltıyoruz.',[19,15]],
 ['Voyager · Son yılı tasarla','NASA, araç başına yaklaşık 4 W yıllık düşüş bildiriyor. Bilim araçları arasında önceliklendirme gerekiyor. Mikro güçte de benzer bir karar var. Enerji azaldığında hangi ölçümler seyrekleşebilir, hangi işlev açık kalmalı?', [14]]
 ]],
 ['Türkiye’de Ar-Ge','Laboratuvardan ortak pilot tasarımına',[
 ['Hücre ve malzeme','Bilkent’in makalesi cihaz karakterizasyonuna, NÜKEN’in açıklaması yerli hücre araştırmasına ışık tutuyor. İlk teknik talebimiz aday hücrenin sıcaklığa bağlı yük eğrileri ve tekrarlı ölçümler olur.',[4,2,30,31]],
 ['Elektroniğin dayanımı','ODTÜ İVMER’in proton test altyapısı, uzay elektroniğinin radyasyon altında değerlendirilmesi açısından önemli. Böyle bir test, hücrenin yıllar içindeki elektrik çıkışının ayrıca ölçülmesi ihtiyacını ortadan kaldırmaz.',[8,34,49]],
 ['Projeyi yapılandırma','Müşterinin ihtiyacı ve kabul testi netleşince 1707 kapsamında siparişe dayalı Ar-Ge değerlendirilebilir. Teknoloji geliştirme ve yerlileştirme için TUGEP çağrı kapsamı incelenir. Bunlar olası yollar. Adı geçen kurumlarla ortaklık veya alınmış destek beyan etmiyoruz.',[9,10]]
 ]],
 ['Saha ekonomisi','Pil değiştirmemek ne kadar değerli?',[
 ['Müdahale maliyeti','Deniz tabanında gemi, ekip ve hava koşullarına bağlı bekleme süresini ayrı kaydederiz. Şebekede ulaşım, planlı kesinti ve güvenli çalışma hazırlığını ölçeriz. Birden çok cihaz aynı ziyarette değişiyorsa maliyeti aralarında paylaştırırız.',[]],
 ['Karar eşiği','Ek sistem maliyetini, önlenebilir ziyaretlerin bugünkü değeriyle karşılaştırırız. Örneğin aynı maliyetli dört ziyaretten ikisi başka bakım işleri için zaten yapılacaksa yalnızca kalan ikisi tasarruf sayılır. Bu bir örnek senaryodur.',[]],
 ['Duyarlılık testi','Sıcaklık kaynaklı kapasite kaybı, en uzun erişim aralığı ve veri gönderme sıklığını ayrı ayrı değiştiririz. Sonuç tek bir iyimser varsayıma bağlıysa önce o parametre için saha ölçümü isteriz.',[7,13]]
 ]],
 ['Teknoloji takibi','Hangi iddia tasarım girdisi olabilir?',[
 ['Karbon-14 · Laboratuvar','Bristol ve UKAEA’nın elmas hücre gösteriminde öne çıkan uzun yarı ömür, kaynağın yavaş değiştiğini gösterir. Çalışma gerilimi, ilk gün çıkışı ve paket dayanımı olmadan bir görev ömrü veremeyiz.',[5,61]],
 ['Nikel-63 · Üretici beyanı','NRD, NBV ailesi için 5–500 nW bildiriyor. Bu aralık ön elemede kullanılabilir. Tasarıma geçmeden önce seçilen modelin yük eğrisini ve teslim koşullarını doğrulamak gerekir.',[15]],
 ['Rads to Watts · Program hedefi','DARPA daha yüksek radyasyon akısında doğrudan dönüşümü araştırıyor. Program hedeflerini izleme listesinde tutuyoruz. Bugünkü hesaplarda erişilebilir bir ürünün ölçülmüş çıkışı gibi kullanmıyoruz.',[6,64]],
 ['Patentler · Tasarım geçmişi','Bir patent yayını, hangi fikrin tarif edildiğini gösterir. Örneğin ışık üzerinden dönüşüm ve doğrudan yük toplama farklı mimarilerdir. Bu kayıtları tasarımları sınıflandırmak için kullanıyoruz. Ticari performans için ayrıca test raporu arıyoruz.',[53,54,55]]
 ]]
]
