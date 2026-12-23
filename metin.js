// Yorum metinleri ve şehir listesi. Yorumlar geleneksel sembolizmin özetidir; her konumun güçlü ve zorlayıcı yanı birlikte verilir.
export const DE = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
export const TEMA = {
  sun: 'Kimlik, irade ve yaşam yönü', moon: 'Duygu, alışkanlık ve güven ihtiyacı', mercury: 'Düşünme, konuşma ve öğrenme', venus: 'Sevgi, zevk ve değer verme', mars: 'Eylem, istek ve öfke',
  jupiter: 'Büyüme, inanç ve fırsat', saturn: 'Sorumluluk, sınır ve ustalaşma', uranus: 'Özgürleşme ve ani değişim', neptune: 'Hayal gücü ve sezgi', pluto: 'Derin dönüşüm ve güç', node: 'Gelişim yönü',
  chiron: 'Eski yara, ondan öğrenme ve başkasına yardım', lilith: 'Bastırılan yan, sınır koyma ve özerklik', ceres: 'Besleme, bakım ve emek', pallas: 'Strateji ve örüntü görme', juno: 'Bağlılık ve ortaklıkta adalet', vesta: 'Odaklanma ve adanma',
};
export const BURC = [
  ['doğrudan ve hızlı işler, ilk adımı atmaktan çekinmez', 'sabırsızlık, işi yarım bırakma'],
  ['yavaş ama kalıcı ilerler, elle tutulur sonuç ister', 'inat, değişime direnme'],
  ['merakla ve çok yönlü işler, bağlantı kurar', 'dağılma, yüzeyde kalma'],
  ['koruyarak ve hatırlayarak işler, yakınlık arar', 'alınganlık, kabuğa çekilme'],
  ['cömert ve görünür işler, yaratıcılıkla parlar', 'gurur, onaya bağlanma'],
  ['ayrıntıyı görerek işler, düzeltir ve işe yarar kılar', 'aşırı eleştiri, kusura takılma'],
  ['denge ve uyum gözeterek işler, karşısındakini hesaba katar', 'kararsızlık, çatışmadan kaçma'],
  ['derine inerek ve yoğun işler, gizleneni sezer', 'kuşku, bırakamama'],
  ['geniş açıdan ve iyimser işler, anlam arar', 'abartma, ayrıntıyı atlama'],
  ['planlı ve dayanıklı işler, uzun vadeyi düşünür', 'katılık, kendine yüklenme'],
  ['bağımsız ve yenilikçi işler, topluluğu düşünür', 'mesafe, aykırılıkta ısrar'],
  ['sezgiyle ve şefkatle işler, sınırları yumuşatır', 'belirsizlik, gerçekten kaçma'],
];
export const EV = ['beden, duruş ve ilk izlenim', 'para, sahip olunanlar ve öz değer', 'yakın çevre, kardeşler ve öğrenme', 'ev, aile ve kökler', 'yaratıcılık, çocuklar ve keyif', 'günlük iş, düzen ve sağlık alışkanlıkları', 'ortaklık ve birebir ilişkiler', 'paylaşılan kaynaklar ve derin değişim', 'uzak yollar, eğitim ve dünya görüşü', 'meslek, toplumsal konum ve hedefler', 'arkadaşlar, topluluk ve gelecek planları', 'içe çekilme, dinlenme ve bilinçdışı'];
export const ACI = [
  'iki tema iç içe geçer, birbirini yoğunlaştırır', 'fırsat açık durur; küçük bir çabayla işler', 'sürtünme yaratır; çözmek için hareket gerekir', 'kolay akar; kolaylığı fark edilmeden geçebilir', 'iki uç arasında gidip gelinir; denge kurmak gerekir'];
export const KISA = { sun: 'kimlik', moon: 'duygular', mercury: 'zihin', venus: 'sevgi ve değer', mars: 'eylem', jupiter: 'büyüme', saturn: 'sorumluluk', uranus: 'özgürleşme', neptune: 'hayal gücü', pluto: 'dönüşüm', node: 'gelişim yönü', chiron: 'yara ve iyileşme', lilith: 'özerklik', ceres: 'bakım', pallas: 'strateji', juno: 'bağlılık', vesta: 'adanma', ac: 'kendini gösterme biçimi', mc: 'meslek ve hedefler' };
// Geleneksel (modern yöneticiler dahil) asalet tablosu: yönetim, yücelim
export const YON = { sun: [4], moon: [3], mercury: [2, 5], venus: [1, 6], mars: [0, 7], jupiter: [8, 11], saturn: [9, 10], uranus: [10], neptune: [11], pluto: [7] };
export const YUC = { sun: 0, moon: 1, mercury: 5, venus: 11, mars: 9, jupiter: 3, saturn: 6 };
export const DONEM = {
  'chiron-chiron-0': ['Chiron dönüşü', 'Yaklaşık 50 yılda bir: eski yaralara daha olgun bakış.'], 'chiron-chiron-180': ['Chiron karşıtı', 'Yara ve şifa temasının dışarıdan yansıması.'],
  'saturn-saturn-0': ['Satürn dönüşü', 'Sorumlulukların ve yapının yeniden tartıldığı dönem.'], 'saturn-saturn-180': ['Satürn karşıtı', 'Döngünün ortası: kurulanın karşılığı görülür.'], 'saturn-saturn-90': ['Satürn karesi', 'Yapıların sınandığı ara durak.'],
  'uranus-uranus-90': ['Uranüs karesi', 'Bağımsızlık ihtiyacının arttığı dönem.'], 'uranus-uranus-180': ['Uranüs karşıtı', 'Orta yaş geçişinin klasik göstergesi.'], 'uranus-uranus-0': ['Uranüs dönüşü', '84 yıllık döngünün tamamlanması.'],
  'neptune-neptune-90': ['Neptün karesi', 'İdeallerin sorgulandığı dönem.'], 'neptune-neptune-180': ['Neptün karşıtı', 'Bırakma ve anlam arayışı.'], 'pluto-pluto-90': ['Plüton karesi', 'Kontrol ve güç temalarının yüzeye çıkışı.'], 'jupiter-jupiter-0': ['Jüpiter dönüşü', 'Yaklaşık 12 yılda bir açılan yeni büyüme döngüsü.'],
};
const TR = `Adana 37 35.32|Adıyaman 37.76 38.28|Afyonkarahisar 38.76 30.54|Ağrı 39.72 43.05|Aksaray 38.37 34.03|Amasya 40.65 35.83|Ankara 39.93 32.86|Antalya 36.9 30.7|Ardahan 41.11 42.7|Artvin 41.18 41.82|Aydın 37.85 27.84|Balıkesir 39.65 27.89|Bartın 41.64 32.34|Batman 37.88 41.13|Bayburt 40.26 40.22|Bilecik 40.14 29.98|Bingöl 38.88 40.5|Bitlis 38.4 42.11|Bolu 40.74 31.61|Burdur 37.72 30.29|Bursa 40.19 29.06|Çanakkale 40.15 26.41|Çankırı 40.6 33.61|Çorum 40.55 34.95|Denizli 37.78 29.09|Diyarbakır 37.91 40.24|Düzce 40.84 31.16|Edirne 41.68 26.56|Elazığ 38.68 39.22|Erzincan 39.75 39.49|Erzurum 39.9 41.27|Eskişehir 39.78 30.52|Gaziantep 37.07 37.38|Giresun 40.913 38.39|Gümüşhane 40.46 39.48|Hakkari 37.58 43.74|Hatay 36.2 36.16|Iğdır 39.92 44.04|Isparta 37.76 30.55|İstanbul 41.01 28.98|İzmir 38.42 27.14|Kahramanmaraş 37.58 36.93|Karabük 41.2 32.62|Karaman 37.18 33.22|Kars 40.6 43.1|Kastamonu 41.38 33.78|Kayseri 38.73 35.48|Kilis 36.72 37.12|Kırıkkale 39.85 33.51|Kırklareli 41.74 27.22|Kırşehir 39.15 34.16|Kocaeli 40.77 29.92|Konya 37.87 32.48|Kütahya 39.42 29.98|Malatya 38.35 38.31|Manisa 38.61 27.43|Mardin 37.31 40.74|Mersin 36.8 34.63|Muğla 37.22 28.36|Muş 38.73 41.49|Nevşehir 38.62 34.71|Niğde 37.97 34.68|Ordu 40.98 37.88|Osmaniye 37.07 36.25|Rize 41.02 40.52|Sakarya 40.76 30.4|Samsun 41.29 36.33|Siirt 37.93 41.95|Sinop 42.03 35.15|Sivas 39.75 37.02|Şanlıurfa 37.16 38.79|Şırnak 37.52 42.46|Tekirdağ 40.98 27.51|Tokat 40.31 36.55|Trabzon 41 39.72|Tunceli 39.11 39.55|Uşak 38.68 29.41|Van 38.49 43.38|Yalova 40.65 29.28|Yozgat 39.82 34.81|Zonguldak 41.45 31.79`;
const DU = `Lefkoşa 35.19 33.36 Asia/Nicosia|Bakü 40.41 49.87 Asia/Baku|Berlin 52.52 13.4 Europe/Berlin|Köln 50.94 6.96 Europe/Berlin|Frankfurt 50.11 8.68 Europe/Berlin|Münih 48.14 11.58 Europe/Berlin|Viyana 48.21 16.37 Europe/Vienna|Amsterdam 52.37 4.9 Europe/Amsterdam|Brüksel 50.85 4.35 Europe/Brussels|Paris 48.86 2.35 Europe/Paris|Londra 51.51 -0.13 Europe/London|Zürih 47.38 8.54 Europe/Zurich|Stockholm 59.33 18.07 Europe/Stockholm|Roma 41.9 12.5 Europe/Rome|Madrid 40.42 -3.7 Europe/Madrid|Atina 37.98 23.73 Europe/Athens|Selanik 40.64 22.94 Europe/Athens|Sofya 42.7 23.32 Europe/Sofia|Üsküp 42 21.43 Europe/Skopje|Saraybosna 43.86 18.41 Europe/Sarajevo|Moskova 55.76 37.62 Europe/Moscow|Kiev 50.45 30.52 Europe/Kiev|Tiflis 41.72 44.79 Asia/Tbilisi|Tahran 35.69 51.39 Asia/Tehran|Dubai 25.2 55.27 Asia/Dubai|New_York 40.71 -74.01 America/New_York|Chicago 41.88 -87.63 America/Chicago|Los_Angeles 34.05 -118.24 America/Los_Angeles|Toronto 43.65 -79.38 America/Toronto|Tokyo 35.68 139.69 Asia/Tokyo|Sidney -33.87 151.21 Australia/Sydney`;
export const SEHIR = (TR + '|' + DU).split('|').map(x => { const [n, a, b, z] = x.split(' '); return { ad: n.replace('_', ' '), lat: +a, lng: +b, tz: z || 'Europe/Istanbul' }; });
