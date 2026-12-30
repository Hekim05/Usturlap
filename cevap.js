// Soru cevaplarının uzun metinleri. Astrolojinin geleneksel diliyle açık konuşur; [destek, dikkat]
export const GIRIS = {
  sun: ['Güneş konuyu aydınlatır: birkaç gün boyunca gözler sende olur, sözün ağırlık kazanır.', 'Güneş konuyu sahneye çıkarır ama seni de sınar: ne istediğini bilmiyorsan başkaları senin yerine karar verir.'],
  mercury: ['Merkür kapıları konuşarak açar: aranacak kişi aranır, sorulacak soru sorulur.', 'Merkür burada ipleri dolaştırır: yanlış anlaşılan bir söz ya da gözden kaçan bir satır iş çıkarır.'],
  venus: ['Venüs yumuşatır: insanlar sana daha kolay evet der, tatlı dil sonuç alır.', 'Venüs gönlünü okşar ama hesabı bulandırır: hoşuna giden ile işine yarayan aynı şey olmayabilir.'],
  mars: ['Mars seni yerinden kaldırır: ertelediğin adımı atacak gücün var, beklemek için neden yok.', 'Mars ateşi yükseltir: sabrın kısalır, aceleyle atılan adım geri tepebilir.'],
  jupiter: ['Jüpiter kapıyı açar: gelenekte en bereketli sayılan etki budur, büyüt ve iste.', 'Jüpiter iştahı kabartır: göze güzel görünen teklif, taşıyabileceğinden büyük olabilir.'],
  saturn: ['Satürn temel atar: yavaş ilerler ama bu dönemde kurduğun şey kalıcı olur.', 'Satürn sınava sokar: eksik nerede ise orayı gösterir, kestirme yolu kapatır.'],
  uranus: ['Uranüs ezberi bozar: beklemediğin bir yerden yeni bir yol açılır, esnek olan kazanır.', 'Uranüs masayı sallar: plan bir anda değişebilir, B planı olmayan açıkta kalır.'],
  neptune: ['Neptün sezgini açar: içine doğan şey bu dönemde sık sık doğru yeri gösterir.', 'Neptün sis indirir: anlatılan ile gerçek olan ayrılabilir, belgesini görmediğine inanma.'],
  pluto: ['Plüton kökten yeniler: eskiyi bıraktığın an güç sana geçer.', 'Plüton güç mücadelesini yüzeye çıkarır: kontrolü kimin elinde tuttuğunu göreceksin.'],
};
/* gezegen x konu ailesi. para, is, iliski, aile kısa cümleleri ayrinti.js içinden gelir; buradakiler yenidir */
export const AILE = {
  ic: {
    sun: ['Kendinle barışman kolaylaşır; neyin sana ait olduğunu görürsün.', 'Herkese yetişme isteği içini boşaltır; önce kendi sesini duy.'],
    mercury: ['Yazmak ve anlatmak içini açar; dağınık düşünce sözcüğe dökülünce durulur.', 'Zihin susmaz, aynı konu döner durur; kâğıda yaz ve o gün için kapat.'],
    venus: ['Güzel olan iyileştirir: müzik, sofra, dostluk ve küçük bir özen huzur getirir.', 'Huzuru başkasının onayında ararsan elinde kalmaz; önce kendine iyi davran.'],
    mars: ['Hareket ruhu da açar; yürüyüş, toprak ve el işi içindeki sıkıntıyı boşaltır.', 'Biriken öfke huzuru kaçırır; onu kişiye değil, bedenle yapılan bir işe akıt.'],
    jupiter: ['Umut ve inanç güçlenir; anlam bulduğun bir söz, kitap ya da kişi yolunu açar.', 'Her şeyi bir anda düzeltme isteği yorar; tek bir iyi alışkanlık yeter.'],
    saturn: ['Sessizlik ve düzen sana iyi gelir; kalıcı huzur bu dönemde küçük ritüellerle kurulur.', 'Yalnızlık ve ağırlık duygusu basabilir; yükü içinde taşıma, bir yakınına anlat.'],
    uranus: ['İçinde bir kapı açılır; eski bir alışkanlığı bırakmak beklenmedik bir hafiflik getirir.', 'Huzursuzluk seni oradan oraya atar; karar değil, nefes al.'],
    neptune: ['Sezgi, dua, rüya ve sanat derinleşir; iç dünyanın en zengin olduğu zamanlardandır.', 'Kaçış isteği artar, gerçek bulanıklaşır; ayağını yere bastıran bir işe tutun.'],
    pluto: ['Eskiden kalan bir ağırlığı bırakmak için güçlü bir dönem; affetmek seni özgürleştirir.', 'Kapanmamış bir konu yeniden yüzeye çıkar; bastırmak yerine adını koy.'],
  },
  mulk: {
    sun: ['Aradığın yerin tarifini net yap ve bunu herkese söyle; doğru haber tanıdıktan gelir.', 'Gösterişe değil ihtiyaca bak; başkasına güzel görünen yer sana uymayabilir.'],
    mercury: ['İlan taramak, emlakçıyla konuşmak, fiyat karşılaştırmak için verimli günler.', 'Tapu, metrekare, aidat ve teslim tarihini yazılı iste; sözle söyleneni sayma.'],
    venus: ['Pazarlıkta tatlı dil kazandırır; içine sinen bir yer bulma ihtimali yükselir.', 'İlk görüşte âşık olduğun yerin eksiklerini listele, sonra karar ver.'],
    mars: ['Yerinde gör, ölç, teklifini söyle; hızlı davranan öne geçer.', 'Seni sıkıştıran satıcıya karşı bir gece bekle; acele kapora en sık pişmanlık nedenidir.'],
    jupiter: ['Daha geniş, daha iyi konumlu bir seçenek ya da daha uygun bir ödeme koşulu karşına çıkabilir.', 'Bütçenin üst sınırını önceden yaz; daha büyüğüne uzanma isteği bu günlerde artar.'],
    saturn: ['Uzun vadeli plan, sağlam yapı ve düzenli ödeme bu dönemin işidir; kalıcı bir adres kurmaya uygundur.', 'Kredi, izin ya da tadilat uzayabilir; takvimine en az bir ay pay ekle.'],
    uranus: ['Hiç düşünmediğin bir semt ya da farklı bir ödeme modeli çözüm olabilir; aramayı genişlet.', 'Fiyat, koşul ya da karar son anda değişebilir; imza atılmadan hiçbir şeyi olmuş sayma.'],
    neptune: ['Hayalindeki evi tarif etmek ve sezginle elemek kolaylaşır.', 'Gizli kusura karşı uyanık ol: nem, imar, ipotek ve komşuluk durumunu ayrı ayrı sorgula.'],
    pluto: ['Eski bir mülkü değerlendirmek, bölüşümü bitirmek ya da baştan yenilemek için güçlü bir dönem.', 'Hisseli mülk, miras payı ya da aile baskısı konuyu ağırlaştırabilir; pay sahiplerini baştan konuş.'],
  },
  belge: {
    sun: ['Makam sahibiyle doğrudan görüş; kendini açık anlatman sonucu hızlandırır.', 'İnatlaşma dosyayı uzatır; haklı olmak ile sonuç almak arasında seçim yap.'],
    mercury: ['Dilekçe, başvuru ve imza için en akıcı günler; evrakını bu günlere yetiştir.', 'Tarih, isim ve rakamları iki kez denetle; eksik bir belge seni başa döndürebilir.'],
    venus: ['Uzlaşma masası kurulabilir; karşı taraf yumuşamaya hazır görünür.', 'Ayıp olmasın diye kabul edilen madde sonra canını sıkar; istemediğini söyle.'],
    mars: ['Bekleyen dosyayı takip et, kapıyı çal; ısrar sonuç verir.', 'Sert yazışmadan kaçın; öfkeyle gönderilen mesaj sonradan önüne konabilir.'],
    jupiter: ['Danışman, avukat ya da nüfuzlu bir kişinin desteği işini büyütür; başvurunu şimdi yap.', 'Bol keseden verilen söze güvenme; ne vaat edildiyse sözleşmeye yazdır.'],
    saturn: ['Uzun süreli sözleşme ve resmî karar için sağlam zemin; attığın imza yıllarca iş görür.', 'Süre uzayabilir, ek belge istenebilir; son günü bekleme.'],
    uranus: ['Alışılmadık bir çözüm ya da yeni bir düzenleme lehine çalışabilir.', 'Kural ya da koşul beklenmedik biçimde değişebilir; cayma ve fesih maddesini mutlaka koydur.'],
    neptune: ['Karşı tarafın niyetini sezmek kolaylaşır; arabuluculuk işe yarar.', 'Belirsiz ifadeye imza atma; anlamadığın maddeyi yazılı açıklat.'],
    pluto: ['Kökten bir çözüm ve eski bir dosyanın kapanması mümkün.', 'Karşı taraf güç gösterebilir; elindeki kanıtı düzenle, tek başına girme.'],
  },
  egitim: {
    sun: ['Kendini göstereceğin günler: söz al, sınava gir, sonucu sahiplen.', 'Başkasıyla yarışma; kendi eksiğine odaklanırsan yükselirsin.'],
    mercury: ['Zihin açık, bellek hızlı; en ağır konuyu bu günlere koy.', 'Dikkat dağılır; telefonu uzaklaştır, soruyu iki kez oku.'],
    venus: ['Sevdiğin yöntemle çalışmak ve birlikte öğrenmek verimli olur.', 'Rahatlık isteği programı bozabilir; önce ders, sonra keyif.'],
    mars: ['Tempo yükselir; deneme çözmek ve süreye karşı çalışmak için ideal.', 'Acele yanlış yaptırır; hızını değil doğruluğunu ölç.'],
    jupiter: ['Ufuk genişler: başvuru, burs, yolculuk ya da yeni bir öğretmen kapı açabilir.', 'Nasıl olsa yaparım rahatlığı puan kaybettirir; planı küçültme.'],
    saturn: ['Düzenli çalışma burada karşılığını verir; her gün aynı saat, az ama sürekli.', 'Yük ağır gelebilir; konuyu parçala, geride kaldığın yeri bir öğretmenle kapat.'],
    uranus: ['Yeni bir yöntem ya da araç tıkandığın yeri açar.', 'Program ya da tarih değişebilir; belgelerini ve biletini esnek tut.'],
    neptune: ['Hayal gücü, dil ve sanat alanında parlak günler.', 'Dalgınlık artar; saat, yer ve belgeyi bir gün önceden kontrol et.'],
    pluto: ['Bir konuya derinlemesine girip onu tamamen çözebilirsin.', 'Takıntılı çalışma yorar; ara vermeyi programa yaz.'],
  },
  uretim: {
    sun: ['İşini göster: ortaya koyduğun şey ilgi görür.', 'Beğeni beklentisi seni yolundan saptırabilir; önce kendi ölçünü koy.'],
    mercury: ['Anlatmak, yazmak ve duyurmak kolay; planı kâğıda dök.', 'Ayrıntı dağılır; malzeme ve iş listeni yaz.'],
    venus: ['Güzel duran, hoşa giden iş çıkarırsın; renk, tat ve düzen senden yana.', 'Süse takılıp işin esasını kaçırma.'],
    mars: ['Ellerin çalışmak istiyor: kaz, kur, dik, bitir.', 'Acele iş hata doğurur; alet kullanırken ve ağır kaldırırken yavaşla.'],
    jupiter: ['Verim ve ilgi artar; işini bir ölçek büyütmenin zamanı.', 'Yetiştirebileceğinden fazlasına başlama; yarısı yarım kalır.'],
    saturn: ['Emek tutar: düzenli bakım ve sabır kalıcı sonuç verir.', 'Gecikme ve malzeme sıkıntısı olabilir; işi sıraya koy, temeli sağlamlaştır.'],
    uranus: ['Denenmemiş bir yöntem sürpriz sonuç verebilir; küçük bir parçada dene.', 'Ani değişiklik planını bozabilir; yedek malzeme ve yedek gün bırak.'],
    neptune: ['İlham bol; hayal ettiğini çiz, kaydet, sonra yap.', 'Hayal ile imkânı ayır; ölçmeden başlama.'],
    pluto: ['Kökten yenileme zamanı: işlemeyeni sök, yenisini kur.', 'Her şeyi tek başına denetlemek yorar; bir kısmını devret.'],
  },
  sosyal: {
    sun: ['Topluluk içinde sözün dinlenir; çağrıyı sen yap.', 'Öne çıkma yarışı ilişkiyi yorar; sırayı paylaş.'],
    mercury: ['Haberleşme akar: ara, yaz, bir araya getir.', 'Dedikodu ve yanlış aktarma kolay yayılır; kaynağından sor.'],
    venus: ['Barışmak ve yeni dostluk kurmak için sıcak günler.', 'Kırılmasın diye susma; küçük konu birikince büyür.'],
    mars: ['Birlikte iş yapmak insanları kaynaştırır.', 'Ağızdan çıkan sert söz uzun sürer; tartışmayı ertesi güne bırak.'],
    jupiter: ['Çevren genişler; sana yol açacak biriyle tanışabilirsin.', 'Herkese evet dersen kimseye yetişemezsin.'],
    saturn: ['Eski dostlar ve güvenilir kişiler öne çıkar; kalıcı bağlar bu dönemde sınanıp güçlenir.', 'Bazı kişiler uzaklaşabilir; kimin yanında durduğunu görürsün.'],
    uranus: ['Beklenmedik bir tanışma ufkunu değiştirebilir.', 'Plan son anda bozulabilir; kırılma, esnek kal.'],
    neptune: ['Karşındakini sözsüz anlarsın; yardım etmek ikinize de iyi gelir.', 'Kimin gerçekten dost olduğunu davranışına bakarak ölç, sözüne göre değil.'],
    pluto: ['Dürüst bir konuşma bağı kökten güçlendirir.', 'Seni yöneten ya da kıskanan biri görünür olabilir; sınırını net çiz.'],
  },
};
export const HANGI = { ic: 'ic', guven: 'iliski', cocuk: 'aile', evsat: 'mulk', ev: 'mulk', tasinma: 'mulk', arac: 'mulk', borc: 'para', para: 'para', kurmak: 'is', is: 'is', terfi: 'is', ishayat: 'is', ust: 'is', isekip: 'is', imza: 'belge', hukuk: 'belge', miras: 'belge', evlilik: 'iliski', ask: 'iliski', es: 'iliski', egitim: 'egitim', yol: 'egitim', proje: 'uretim', hobi: 'uretim', bahce: 'uretim', aile: 'aile', iletisim: 'sosyal', arkadas: 'sosyal', saglik: 'saglik' };
export const EVAILE = ['saglik', 'para', 'sosyal', 'aile', 'uretim', 'saglik', 'iliski', 'belge', 'egitim', 'is', 'sosyal', 'saglik'];
/* ne zaman ne yapılır: [destek aralığında, dikkat aralığında, arada] */
export const PLAN = {
  ic: ['içini dök, sana iyi gelen kişiyle ve yerle buluş', 'kalabalığı ve haberi azalt, büyük karar verme', 'her gün kendine ayrılmış kısa bir sessizlik koy'],
  mulk: ['yer gör, teklifini ver, pazarlığı bitir', 'araştır ve belge topla; kapora ve imza için acele etme', 'bütçeni netleştir, seçeneklerini üçe indir'], para: ['alacağını iste, ücretini konuş, teklif ver', 'büyük harcamayı ve borcu beklet, giderini kıs', 'gelir ve gider listesini güncelle, küçük bir yedek ayır'],
  is: ['başvur, görüş, işini görünür kıl', 'sınır koy, işleri sıraya diz, tartışmaya girme', 'özgeçmişini, sonuç listeni ve hedefini hazırla'], belge: ['başvurunu yap, masaya otur, imzala', 'eksik belgeyi tamamla, maddeleri bir bilene okut', 'süreleri takvime yaz, dosyanı düzenle'],
  iliski: ['duygunu söyle, birlikte plan yap, barış', 'suçlamadan konuş, büyük kararı beklet', 'birlikte düzenli zaman ayır, küçük jestleri ihmal etme'], egitim: ['ağır konuları bitir, başvuru ve bilet işini hallet', 'tekrar yap, belgeyi ve saati iki kez denetle', 'günlük düzenini koru, eksik listeni kısalt'],
  uretim: ['başlat, büyüt, göster', 'onar, düzelt, yeni iş açma', 'malzemeni ve planını hazırla'], aile: ['konuş, bir araya gel, ortak karar al', 'işi bölüş, eski konuyu açma', 'evde düzenli bir ortak zaman belirle'], sosyal: ['ara, buluş, birlikte bir iş başlat', 'dinle, araya mesafe koymaktan çekinme', 'sözlerini hafiflet, takvimini boşalt'],
  saglik: ['yeni alışkanlığa başla, hareketi artır, kontrol randevunu al', 'tempoyu düşür, uykuyu öne al, bedenini yormaktan kaçın', 'uyku, su ve hareket düzenini sabit tut'],
};
/* beden bölgeleri: [astrolojide ne anlatır, düzenli yapılacak iş] */
export const BEDENEK = [
  ['Koç ve Mars başı yönetir: hızlı düşünen, çabuk yorulan taraf. Gerginlik önce başta ve gözde hissedilir.', 'Her saat başı gözünü ekrandan ayır, uykunu kısma, su iç.'], ['Boğa ve Venüs boynu yönetir: yükü sessizce taşıyan taraf. Söylenmeyen söz boğazda, inat boyunda birikir.', 'Sabah akşam birkaç dakika boyun ve omuz esnet, ekranı göz hizasına kaldır.'], ['İkizler ve Merkür kolları, elleri ve nefesi yönetir: hiç durmayan taraf. Zihin dağılınca nefes kısalır.', 'Tekrarlı el işini böl, günde birkaç kez derin nefes al, odayı havalandır.'],
  ['Yengeç ve Ay göğsü ve mideyi yönetir: duyguyu sindiren taraf. Üzüntü ve endişe önce sofrada belli olur.', 'Öğün saatini sabit tut, akşam hafif ye, sofraya telefonla oturma.'], ['Aslan ve Güneş sırtı yönetir: dik durmak isteyen taraf. Sorumluluk ağırlaşınca sırt gerilir.', 'Her gün yürü, uzun oturmayı böl, sırtını destekle.'], ['Başak ve Merkür sindirimi yönetir: her şeyi ayıklayan taraf. Fazla titizlik ve endişe düzeni bozar.', 'Lifli ve sade beslen, öğün atlama, yemeği yavaş ye.'],
  ['Terazi ve Venüs beli yönetir: dengeyi arayan taraf. Bir yana fazla yüklenince bel haber verir.', 'Gün içinde su iç, karın ve bel kaslarını güçlendir, yükü iki yana böl.'], ['Akrep ve Plüton derinde tutulanı yönetir: bırakmakta direnen taraf. Dinlenmeden devam etmek burada birikir.', 'Kontrollerini aksatma, bol su iç, dinlenmeyi takvime yaz.'], ['Yay ve Jüpiter kalçayı ve uyluğu yönetir: yola çıkmak isteyen taraf. Hareketsizlik burada katılık yapar.', 'Her gün yürü, kalça ve bacak arkasını esnet, uzun yolda mola ver.'],
  ['Oğlak ve Satürn eklemleri, dizleri ve kemikleri yönetir: yükü yıllarca taşıyan taraf. Satürn uyarıldığında beden “yavaşla ve sağlam bas” der.', 'Isınmadan işe başlama, diz çevresini hafif egzersizle güçlendir, çömelerek çalışırken altlık kullan, ağır yükü böl.'], ['Kova ve Uranüs baldırı, bilekleri ve sinirleri yönetir: düzeni sevmeyen taraf. Düzensiz uyku ve gerginlik burada belli olur.', 'Uzun ayakta kalmayı böl, baldırını esnet, yatış saatini sabitle.'], ['Balık ve Neptün ayakları, uykuyu ve direnci yönetir: her şeyi emen taraf. Sınır koymadığında enerji sızar.', 'Uykuna öncelik ver, rahat ayakkabı giy, kalabalıktan sonra dinlen.'],
];
