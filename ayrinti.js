// Gezegen x yaşam alanı cümleleri: [destek yönü, emek yönü]. Olasılık diliyle yazılır, kesin olay bildirmez.
export const AYR = {
  para: {
    sun: ['Emeğinin görünür olması kolaylaşır; ücret, teklif ya da ödeme konuşmak için elverişli birkaç gün.', 'Harcama ile öncelikler çakışabilir; neye gerçekten ihtiyaç olduğunu ayırmak işe yarar.'],
    mercury: ['Hesap, sözleşme ve pazarlık konuları daha rahat çözülür.', 'Rakamlarda ya da şartlarda gözden kaçan ayrıntı olabilir; imzadan önce ikinci kez okumak iyi olur.'],
    venus: ['Keyif veren harcama ile değer duygusu dengede durur, küçük bir kazanç ya da jest gelebilir.', 'Gönül alma ya da beğeni uğruna bütçeyi aşma eğilimi artabilir.'],
    mars: ['Gelir için girişmek, satmak ya da bekleyen bir alacağı istemek kolaylaşır.', 'Ani harcama isteği yükselebilir; büyük alımı bir gün bekletmek yardımcı olur.'],
    jupiter: ['Kaynakları büyütme isteği ve imkânı artar; teklifleri karşılaştırmak için iyi bir pencere.', 'İyimserlikle fazla taahhüde girme eğilimi doğabilir; üst sınırı baştan yazmak dengeler.'],
    saturn: ['Birikim, borç kapatma ve uzun vadeli plan için sabırlı bir zemin oluşur.', 'Bütçe daralabilir ya da bekleyen bir yükümlülük öne çıkabilir; gider listesini sadeleştirmek rahatlatır.'],
    uranus: ['Farklı bir gelir yolu ya da yeni bir yöntem denemek kolaylaşır.', 'Gelir gider düzeninde beklenmedik oynama olabilir; küçük bir yedek ayırmak esneklik verir.'],
    neptune: ['Yaratıcı ya da gönüllü bir uğraşın değere dönüşmesi mümkün görünür.', 'Şartlar belirsiz kalabilir; sözlü anlaşma yerine yazılı teyit istemek yerinde olur.'],
    pluto: ['Kaynakları yeniden düzenlemek ve eski bir yükten kurtulmak için güçlü bir zemin var.', 'Ortak para, borç ya da miras gibi konularda kontrol meselesi doğabilir; şeffaf konuşmak dengeler.'],
  },
  is: {
    sun: ['Yaptığın iş fark edilir; sunum, görüşme ya da başvuru için uygun birkaç gün.', 'Beklentilerle kendi yönün çakışabilir; tek bir hedef seçmek yükü azaltır.'],
    mercury: ['Yazışma, plan ve toplantılar verimli ilerler.', 'Görev tanımı ya da takvim karışabilir; yapılacakları yazılı netleştirmek iyi olur.'],
    venus: ['İş arkadaşlarıyla uyum artar, ortak karar almak kolaylaşır.', 'Hoş görünmek için gereğinden fazla iş üstlenme eğilimi olabilir.'],
    mars: ['Bekleyen işi başlatmak ve hız kazanmak kolaydır.', 'Acele ve rekabet gerginlik yaratabilir; işi parçalara bölmek enerjiyi toplar.'],
    jupiter: ['Sorumluluk alanı ya da görünürlük genişleyebilir; yeni bir öneri sunmak için iyi zaman.', 'Aynı anda çok fazla işe evet deme eğilimi artar; kapasiteyi baştan söylemek korur.'],
    saturn: ['Düzenli emek kalıcı sonuca dönüşür; yetki ve sorumluluk netleşir.', 'Yük ve denetim artabilir, sonuç gecikebilir; işleri sıraya koyup küçük adımla ilerlemek yardımcı olur.'],
    uranus: ['Yeni bir yöntem, araç ya da görev biçimi denemek kolaylaşır.', 'Plan ya da görev beklenmedik biçimde değişebilir; yedek plan bulundurmak rahatlatır.'],
    neptune: ['Sezgi ve yaratıcılık işe olumlu yansır; anlamlı bulunan işler öne çıkar.', 'Hedef bulanıklaşabilir ya da görevler belirsiz kalabilir; ne istendiğini yazılı sormak netlik sağlar.'],
    pluto: ['İşleyişi kökten iyileştirme ve etkini artırma fırsatı doğar.', 'Yetki ve kontrol konuları gündeme gelebilir; gücünü sonuç alınabilecek konuya saklamak iyi olur.'],
  },
  iliski: {
    sun: ['Kendini açıkça ifade etmek ve takdir görmek kolaylaşır.', 'Kimin isteğinin öncelikli olduğu sorusu doğabilir; sırayla konuşmak dengeler.'],
    mercury: ['Ertelenen bir konuyu konuşmak için rahat bir hava oluşur.', 'Söylenen ile anlaşılan farklı olabilir; duyduğunu kendi cümlenle tekrar etmek işe yarar.'],
    venus: ['Yakınlık, barışma ve birlikte keyif öne çıkar.', 'Beklentiler söylenmeden kalabilir; küçük bir isteği açıkça dile getirmek yeter.'],
    mars: ['Birlikte hareket etmek ve ilişkiye canlılık katmak kolaydır.', 'Küçük konular çabuk büyüyebilir; ara verip sonra konuşmak tartışmayı kısaltır.'],
    jupiter: ['Karşılıklı cömertlik artar; ortak bir plan ya da yolculuk iyi gelebilir.', 'Verilen sözler gerçekçi ölçüyü aşabilir; tutulabilecek olanı söylemek güveni korur.'],
    saturn: ['Güven ve bağlılık pekişir, uzun vadeli kararlar olgunlaşır.', 'Mesafe ya da sorumluluk duygusu ağır basabilir; kimin neyi üstlendiğini konuşmak hafifletir.'],
    uranus: ['İlişkiye yenilik ve nefes gelir, alışkanlıklar tazelenir.', 'Özgürlük ihtiyacı ile yakınlık çekişebilir; kişisel alanı önceden konuşmak rahatlatır.'],
    neptune: ['Anlayış ve şefkat artar, kırgınlıklar yumuşar.', 'Karşındakini olduğundan farklı görme eğilimi olabilir; varsaymak yerine sormak netlik verir.'],
    pluto: ['Derin ve dürüst bir konuşma bağı güçlendirebilir.', 'Kıskançlık ya da kontrol duygusu yüzeye çıkabilir; altında yatan ihtiyacı adlandırmak dengeler.'],
  },
  aile: {
    sun: ['Aile içinde sana duyulan güven görünür olur, birlikte zaman geçirmek iyi gelir.', 'Ev ile dışarıdaki sorumluluk aynı güne sıkışabilir; bir işi ertelemek yeter.'],
    mercury: ['Aileyle plan yapmak ve bilgi paylaşmak kolaylaşır.', 'Küçük yanlış anlamalar olabilir; önemli konuyu mesajla değil yüz yüze konuşmak iyi olur.'],
    venus: ['Evde yumuşak ve keyifli bir hava kurmak kolaydır.', 'Kırılmasın diye susulan konular birikebilir; nazikçe söylemek hafifletir.'],
    mars: ['Evde ertelenen onarım ve düzen işlerini bitirmek için enerji var.', 'Sabırsızlık ev içinde çabuk hissedilebilir; işi paylaşmak gerginliği azaltır.'],
    jupiter: ['Aile desteği ve paylaşma isteği artar; kutlama, ziyaret ya da ev için bir adım iyi gelebilir.', 'Herkese yetişme isteği yorabilir; öncelik verilecek kişiyi ya da işi seçmek dengeler.'],
    saturn: ['Evde düzen kurmak ve aile büyükleriyle ilgili işleri yoluna koymak kolaylaşır.', 'Aile sorumluluğu artabilir ya da duygular içe atılabilir; yükü bölüşmeyi istemek hakkın.'],
    uranus: ['Ev düzeninde tazeleyici bir değişiklik kolayca kabul görür.', 'Ev ya da aile programı beklenmedik değişebilir; planı gevşek tutmak rahatlatır.'],
    neptune: ['Aile içinde şefkat ve hoşgörü artar, eski anılar yakınlaştırır.', 'Kimin ne istediği belirsiz kalabilir; ihtiyaçları açıkça sormak yardımcı olur.'],
    pluto: ['Aileden gelen eski bir alışkanlığı dönüştürmek için güç bulunur.', 'Geçmişten kalan bir konu yeniden açılabilir; hepsini bir seferde çözmeye çalışmamak iyi olur.'],
  },
};
/* doğum haritasında ev başına düşünme sorusu */
export const SORU = ['İnsanlar seni ilk gördüğünde neyi fark ediyor, sen neyin fark edilmesini istersin?', 'Emeğinin karşılığını istemek sana kolay mı, zor mu geliyor?', 'Yakın çevrende düşünceni en rahat kiminle paylaşıyorsun?', 'Evde kendini güvende hissettiren şey ne?', 'Yalnızca keyif aldığın için yaptığın ne var?', 'Günlük düzeninde hangi küçük değişiklik seni en çok rahatlatır?', 'Bir ortaklıkta en çok neyi veriyor, neyi istemekte zorlanıyorsun?', 'Paylaşmakta ya da bırakmakta zorlandığın ne var?', 'Seni en çok hangi konu ya da yer merak ettiriyor?', 'Mesleğinde neyle anılmak istersin?', 'Hangi toplulukta gerçekten kendin olabiliyorsun?', 'Yalnız kaldığında seni ne dinlendiriyor?'];
