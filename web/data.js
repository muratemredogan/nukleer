// Görünümden bağımsız içerik. Senaryo değerleri örnektir.
export const sources = [
  {author:'City Labs', title:'NanoTritium™ ürün ailesi', type:'Üretici verisi', url:'https://citylabs.net/products/', note:'Üretici, trityum tabanlı hücreleri için 20 yılı aşan çalışma süresi bildiriyor. P100 serisinin akım aralığı 50–350 nA. Çıkış zamanla azalıyor.'},
  {author:'Anadolu Ajansı', title:'NÜKEN’in nükleer teknoloji araştırmaları', type:'Kurum açıklaması', url:'https://www.aa.com.tr/tr/enerjiterminali/genel/nukenin-nukleer-teknoloji-arastirma-calismalari-suruyor/52721', note:'6 Kasım 2025 tarihli haberde NÜKEN’in yerli hücre için açıkladığı akım aktarılıyor. Yük altındaki gerilim verilmediği için bu veriden tek başına güç hesaplanamaz.'},
  {author:'NASA / JPL-Caltech', title:'Perseverance’ın radyoizotop güç sistemi', type:'Görev verisi', url:'https://science.nasa.gov/resource/441839/', note:'Mars aracının termoelektrik jeneratörü (MMRTG), görev başlangıcında yaklaşık 110 W elektrik üretir. Bu değer küçük bir betavoltaik hücreye uygulanamaz.'}
]
export const findings = [
  ['20+', 'yıl', 'Betavoltaik hücre ömrü', 'City Labs’ın bildirdiği süre boyunca güç kademeli olarak azalır. Tasarımda son yılın enerji ihtiyacını da hesaba katmak gerekir.'],
  ['10', 'nA', 'Türkiye’deki hücrenin akımı', 'TENMAK NÜKEN’in açıkladığı değer, yerli araştırmanın ölçeğini gösteriyor. Kullanılabilir gücü belirlemek için yük altında gerilim ölçümü de gerekir.'],
  ['≈110', 'W', 'Mars’ta görev başlangıcı', 'Perseverance’ın jeneratörü bozunma ısısını elektriğe çeviriyor. Betavoltaik hücreler ise beta parçacıklarından doğrudan, çok daha düşük güç üretiyor.']
]
export const missions = [
  {id:'uydu', name:'Uzay sistemleri', title:['Uzun ömürlü','otonom güç'], intro:'Pil değişiminin zor olduğu görevler için nükleer bataryaları ve hibrit güç sistemlerini araştırıyoruz.', task:'Uydu yedek saati', detail:'Ana hat kapalıyken saatin çalışması ve belirli aralıklarla durum kaydı alınması gerekiyor. Kararı, bekleme akımı ve görev sonundaki güç belirler.', base:0.08, pulse:12, minutes:10},
  {id:'deniz',name:'Derin deniz',title:['Derin denizde','uzun görevler'],intro:'Deniz tabanındaki sensörlerde ölçüm aralığının ve veri aktarımının enerji ihtiyacını nasıl değiştirdiğini inceliyoruz.',task:'Deniz tabanı sensörü',detail:'Sensör basıncı ölçüp yerel belleğe kaydediyor. Biriken verileri akustik modemle göndermek ayrı bir yük oluşturur. Önce ölçüm bütçesini hesaplayıp iletim için gereken tamponu ayrıca ele alıyoruz.',base:2,pulse:1800,minutes:30},
  {id:'sebeke',name:'Enerji altyapısı',title:['Uzak hatlarda','sürekli izleme'],intro:'Ulaşılması güç enerji hatlarında saha ziyaretlerini azaltmak için çevreden enerji toplama ve yedek güç seçeneklerini karşılaştırıyoruz.',task:'Hat sıcaklık sensörü',detail:'Ölçüm düğümü enerji hattından beslenebiliyorsa yedek kaynağı en uzun kesintiye göre boyutlandırmak yeterli olabilir. Bu durumda ilk aday, enerji hasadıyla desteklenen kimyasal pildir.',base:4,pulse:3600,minutes:5},
  {id:'iot',name:'Uzak IoT',task:'Uzaktan veri iletimi',detail:'Çalışma örneğimizde verici 15 dakikada bir, 3,3 V gerilimde 30 mA ek akımla 50 ms çalışıyor. Her iletim 4,95 mJ harcıyor. Beklemede 1 µW çeken bu sensörde sızıntı 3,3 µW olursa gereken kaynak gücünü yeniden karşılaştırın.',base:1,pulse:4950,minutes:15}
]
export const phases = [
 ['Keşif ve fizibilite','Aralık 2026 – Mart 2027','Pil değişiminin görev süresini sınırladığı noktayı belirliyoruz. Önerdiğimiz sekiz haftalık keşif çalışmasında yük profili, erişim maliyeti ve bakım aralıkları birlikte incelenir.','Görev profili, karşılaştırmalı enerji bütçesi ve prototipe geçiş kararı.'],
 ['Hibrit prototip','Nisan 2027 – Aralık 2028','Kimyasal pil, çevreden toplanan enerji ve kısa güç darbelerini karşılayan bir tampon birlikte sınanacak. Gerçek tüketimi yazılım modelinin tahminleriyle karşılaştırmayı planlıyoruz.','Tezgâh ölçümleri, güncellenmiş tüketim modeli ve saha pilotu planı.'],
 ['Nükleer entegrasyon','Haziran 2028 – Aralık 2029','Hibrit çözüm hedefi karşılamazsa betavoltaik hücrenin katkısı değerlendirilecek. Pilot, uygun hücre verilerine, yetkili bir araştırma ortağına ve gerekli izinlere bağlı.','Görev sonu güç karşılaştırması ve entegrasyon için devam ya da durdurma kararı.'],
 ['Ürünleşme','2029 ve sonrası','Saha sonuçları hedefleri karşılıyorsa üretim tekrarlanabilirliği, bakım sorumluluğu ve tedarik seçenekleri incelenecek.','Kabul testleri, teknik şartname ve tedarik planı.']
]
