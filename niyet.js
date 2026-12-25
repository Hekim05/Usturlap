// Sorunun niyeti: ne sorulduğuna göre bakılan simgeler, hüküm ve anlatım değişir
const N = (id, re) => ({ id, re });
export const NIYET = [
  N('ayril', /(kovul|isten (cik|at)|cikar(il|t)|ayril|bosan|kaybede|biter mi|bitecek mi|bitiyor|kapanir|istifa)/),
  N('terfi', /(terfi|yuksel|unvan al|mudur ol|\bzam(?!an)|kadro al|sef ol)/),
  N('odul', /(odul|takdir|basari|unvan|ovgu|taninma|unlu ol|plaket|derece al|birinci)/),
  N('sorun', /(sorun|problem|sikinti|kriz|tartis|kavga|engel|\brisk|tehlike|kotu|aksilik|ters gid|\bdert|gerilim|baski|zarar|olumsuz|gerginlik|dikkat|uyar)/),
  N('iyi', /(\biyi|guzel|firsat|\bsans|olumlu|hayirli|mujde|surpriz|destek|bereket|sevindir|kazanir|kazanma)/),
  N('zaman', /(ne zaman|hangi (ay|gun|hafta|tarih|donem)|uygun (gun|tarih|zaman))/),
];
export const YERDE = { para: 'para konusunda', is: 'işte', mulk: 'bu alım satım işinde', belge: 'bu resmî işte', iliski: 'ilişkinde', egitim: 'bu yolda', uretim: 'bu uğraşta', aile: 'ailende', sosyal: 'çevrende', saglik: 'bedeninde' };
/* hüküm: işaretin gücüne göre [yok, zayıf, orta, güçlü] */
export const HUKUM = {
  sorun: y => [`Hayır. Baktığım dönemde ${y} sorun gösteren belirgin bir işaret yok.`, `Büyük bir sorun yok; ${y} küçük pürüzler görünüyor, kendiliğinden geçer.`, `Evet, ama altından kalkılır düzeyde. ${y[0].toLocaleUpperCase('tr') + y.slice(1)} gerginlik bütün döneme yayılmıyor, belirli tarihlere toplanıyor.`, `Evet, ${y} gerçek bir gerilim hattı var. Geçici bir can sıkıntısı değil, üzerinde çalışılacak bir konu.`],
  iyi: y => [`Şu dönemde ${y} öne çıkan bir güzel haber işareti yok. Bu kötü bir şey olacak demek değil; olağan seyrinde gidiyor.`, `Küçük ama hoş gelişmeler var; ${y} büyük bir sıçrama işareti görünmüyor.`, `Evet, ${y} iyi haber getirebilecek günler var. Kendiliğinden kucağına düşmez; o günleri kullanman gerekir.`, `Evet, ${y} belirgin bir açılım var. Bu, sıradan bir iyi gün değil; kalıcı iz bırakabilecek bir destek.`],
  odul: y => ['Hayır, açık bir ödül işareti görmüyorum. Ödül simgelerinin Tepe noktana ve adına dokunuşu bu dönemde senin olağanının altında. Emeğin yine görülür, ama plaket ya da unvan beklentisine girme.', 'Ödülden çok teşekkür görünüyor: takdir var, resmî bir ödül için işaret zayıf.', 'Evet, takdir işareti var: adın anılır, işin övülür. Resmî bir ödüle dönmesi için o günlerde görünür olman gerekir.', 'Evet, bu dönemde ödül ve tanınma işareti güçlü. Emeğin karşılığını almaya en yakın olduğun pencerelerden biri.'],
  terfi: y => ['Hayır, bu dönemde yükselme işareti zayıf. Kapı kapalı demek değil; Tepe noktanı ve Güneş’ini destekleyen açılar bu dönemde az, yani zemini hazırlama zamanı.', 'Kapı aralık ama kendiliğinden açılmaz. Yetkin artabilir, unvan ya da ücret hemen peşinden gelmeyebilir.', 'Evet, yükselme için elverişli bir zemin var. İstemezsen kimse vermez: talebini o tarihlerde masaya koy.', 'Evet, yükselme işareti güçlü. Yetki, sorumluluk ve konum birlikte artıyor; ömründe seyrek gelen pencerelerden biri.'],
  ayril: y => [`Kopuş işareti yok. ${y[0].toLocaleUpperCase('tr') + y.slice(1)} düzen sürüyor görünüyor.`, 'Huzursuzluk var ama kopuş işareti zayıf; aklından geçirmek ile yapmak arasında kalan bir dönem.', 'Yerinden oynatan bir etki var. Ayrılık kesin demek değil; koşullar değişmeden aynı şekilde sürmesi güç.', `Evet, ${y} köklü bir değişim işareti var. Bu, bir şeyin eski haliyle sürmeyeceğini anlatır; ayrılık olabileceği gibi baştan düzenleme de olabilir.`],
};
/* gezegenin bu niyette ne anlattığı: [ne olur, ne yaparsın] */
export const TUR = {
  sorun: {
    sun: ['Sorunun adı ego: yetkili biriyle ya da herkesin önünde kimin sözünün geçeceği konusunda sürtüşme.', 'Haklılığını kalabalıkta değil, baş başa anlat.'], mercury: ['Sorunun adı iletişim: yanlış anlaşılan bir mesaj, eksik bilgi ya da unutulan bir ayrıntı.', 'Her şeyi yazılı teyit et, duyduğunu değil belgeyi esas al.'], venus: ['Sorunun adı kırgınlık: emeğinin beğenilmediğini ya da dışarıda bırakıldığını hissetmek.', 'Alınmadan önce sor; çoğu zaman niyet kötü değildir.'],
    mars: ['Sorunun adı çatışma: açık tartışma, rekabet, sabırsızlık ya da aceleyle yapılan hata.', 'Cevabı bir saat beklet, işi bölmeden ve acele etmeden yürüt.'], jupiter: ['Sorunun adı fazlalık: tutulması güç sözler, gereğinden büyük plan, üstüne yıkılan işler.', 'Yeni söz verme; elindekini bitir.'], saturn: ['Sorunun adı yük: denetim, gecikme, eksik eleman ya da emeğinin görülmemesi.', 'Eksikleri sen söyle, iş sınırını yazılı çiz; Satürn düzenli olana ceza kesmez.'],
    uranus: ['Sorunun adı ani değişim: görev, plan ya da kişi beklemediğin bir anda değişir.', 'Yedek planını şimdiden hazırla, tek kişiye ya da tek yola bağlanma.'], neptune: ['Sorunun adı belirsizlik: net konuşulmayan konular, yarım bilgi, arkadan söylenen sözler.', 'Soruyu açık sor, cevabı yazılı al; söylentiyle karar verme.'], pluto: ['Sorunun adı güç savaşı: birinin denetimi eline alma isteği, baskı ya da üstü örtülü hesaplar.', 'Güç yarışına girme; kaydını tut, yalnız kalma, sınırını sakin ve net söyle.'],
  },
  iyi: {
    sun: ['Güzel olan şey görünürlük: sözün dinlenir, yaptığın fark edilir.', 'O günlerde geri planda kalma.'], mercury: ['Güzel olan şey haber: beklediğin cevap, olumlu bir görüşme ya da anlaşma.', 'Aramayı ve yazmayı o günlere koy.'], venus: ['Güzel olan şey gönül: sıcak bir jest, uyumlu ortam ya da küçük bir kazanç.', 'Teşekkür et, davet et, uzlaş.'],
    mars: ['Güzel olan şey ivme: tıkanan iş açılır, bitiremediğin biter.', 'Ertelediğini o günlerde bitir.'], jupiter: ['Güzel olan şey büyüme: yeni bir teklif, geniş bir imkân ya da sana kapı açan biri.', 'Çekinmeden iste; Jüpiter isteyene verir.'], saturn: ['Güzel olan şey sağlamlık: yetkin netleşir, düzenin oturur, sözüne güvenilir.', 'Kalıcı olmasını istediğin şeyi o günlerde bağla.'],
    uranus: ['Güzel olan şey sürpriz: aklında olmayan bir yol, yeni bir yöntem ya da özgürlük alanı.', 'Alışılmadık teklife hemen hayır deme.'], neptune: ['Güzel olan şey anlam: yaptığın iş birilerine dokunur, ilham gelir.', 'Yaratıcı fikrini not al ve paylaş.'], pluto: ['Güzel olan şey güç: etkin artar, eski bir yükten kurtulursun.', 'Kökten düzeltmek istediğin şeyi o dönemde ele al.'],
  },
  odul: {
    sun: ['Güneş adını aydınlatır: herkesin önünde söylenen bir övgü ya da sahneye çıkma.', 'Çalışmanı o günlerde sun.'], venus: ['Venüs beğeniyi getirir: teşekkür, jest ya da küçük bir armağan.', 'Emeğini güzel göster: fotoğraf, sunum, düzen.'], jupiter: ['Jüpiter ödülün asıl simgesidir: resmî takdir, unvan, davet ya da seni yukarı taşıyan bir öneri.', 'Başvurunu ve dosyanı bu tarihten önce tamamla, adının geçtiği yerde ol.'],
    saturn: ['Satürn hak edilmiş olanı verir: yılların emeğinin resmîleşmesi, yetki ya da kıdem.', 'Yaptıklarını rakam ve belgeyle ortaya koy.'], uranus: ['Uranüs beklenmedik bir tanınma getirir: yeni bir fikrinle öne çıkarsın.', 'Farklı olan projeni öne sür.'], pluto: ['Plüton itibarını derinden güçlendirir: sözü geçen kişi olursun, bu bir plaketten uzun sürer.', 'Etkini tek bir güçlü sonuca topla.'], mars: ['Mars yarışma ödülüdür: girişen ve hızlı davranan kazanır.', 'Yarışmaya ya da başvuruya gir.'], mercury: ['Merkür söz ve yazıyla gelen övgüdür: yayımlanan bir yazı, haber ya da iyi bir değerlendirme.', 'Yaptığını yaz ve duyur.'], neptune: ['Neptün alkıştan çok gönülden gelen bir teşekkür getirir.', 'Dokunduğun insanların sözlerini sakla.'],
  },
  ayril: {
    sun: ['Kendi yönünü sorgularsın: burada olmak bana uyuyor mu sorusu yükselir.', 'Kararı bir güne değil, bir aya yay.'], mercury: ['Bir konuşma ya da yazı konuyu açar.', 'Konuş, ama kesin sözü beklet.'], venus: ['Değer görme ihtiyacı öne çıkar.', 'Ne istediğini açıkça söyle.'], mars: ['Öfkeyle kalkma isteği doğar; bu istek birkaç günde söner.', 'O günlerde istifa ya da kopuş mesajı yazma.'], jupiter: ['Daha büyük bir yer arayışı başlar.', 'Yenisini bulmadan eskisini bırakma.'],
    saturn: ['Satürn yapıyı tartar: ayakta kalan kalır, çürük olan çözülür.', 'Eksikleri kapat, haklarını ve belgelerini düzenle.'], uranus: ['Uranüs kopuşun ve ani değişimin asıl simgesidir: karar bir anda önüne gelebilir.', 'Seçeneklerini ve yedek bütçeni hazır tut.'], neptune: ['Neptün bağı yavaşça gevşetir: ilgi azalır, yön bulanıklaşır.', 'Hayal kırıklığıyla değil, netleşince karar ver.'], pluto: ['Plüton geri dönüşü olmayan dönüşümü anlatır: bir dönem kapanır, yenisi başka kurallarla başlar.', 'Neyi bırakmaya hazır olduğunu kendine dürüstçe söyle.'],
  },
};
/* açının dokunduğu doğum noktası soruda neyi anlatır */
export const HEDEFTE = { sun: 'adına ve itibarına', moon: 'huzuruna ve güven duyguna', mercury: 'sözlerine, yazışmalarına ve kararlarına', venus: 'ilişkilerine ve emeğinin değerine', mars: 'çalışma temponu ve öfkene', jupiter: 'büyüme planlarına ve beklentilerine', saturn: 'sorumluluklarına ve yetki sınırlarına', uranus: 'bağımsızlığına', neptune: 'hayallerine', pluto: 'güç dengene', ac: 'duruşuna ve insanların seni görüşüne', mc: 'doğrudan konumuna ve mesleki adına' };
/* yavaş gezegen konunun evinden geçerken: arka plandaki uzun hikâye */
export const EVDEN = {
  jupiter: { sorun: 'Bu geçiş koruyucudur; sorun çıkarsa çoğunlukla fazla yüklenmekten çıkar.', iyi: 'Yaklaşık on iki yılda bir gelen büyüme dönemidir; iyi olan her şeyin asıl kaynağı bu.', odul: 'Ödül için en değerli arka plan budur; yaklaşık on iki yılda bir gelir.', ayril: 'Ayrılıktan çok genişleme anlatır; daha büyük bir yere geçiş olabilir.', d: 'Konu büyüyor ve genişliyor.' },
  saturn: { sorun: 'Yaklaşık yirmi dokuz yılda bir gelen sınav dönemidir: yük artar, eksikler görünür. Üzerinde bir ağırlık varsa kaynağı büyük ölçüde budur.', iyi: 'Kolay güzellik vermez; emekle kurulan ve kalıcı olan iyiliği verir.', odul: 'Ödülü geciktirir ama hak edileni saklar: gelen takdir geç ve kalıcı olur.', ayril: 'Yapıyı sınar: sağlam olan kalır, taşımayan bağ çözülür.', d: 'Konu ciddileşiyor; emek ve sabır istiyor, kalıcı sonuç veriyor.' },
  uranus: { sorun: 'Düzen sık değişir; tedirginliğin kaynağı ne olacağını bilememektir.', iyi: 'Yıllar süren bir yenilenme: beklenmedik kapılar bu dönemde açılır.', odul: 'Alışılmış yolla değil, farklı bir işle tanınma getirir.', ayril: 'Kopuş ve özgürleşme isteğinin asıl kaynağı budur; yıllara yayılır.', d: 'Konu yıllar süren bir yenilenmeden geçiyor.' },
  neptune: { sorun: 'Sis uzun sürer: roller belirsizleşir, kimin ne istediği net olmaz. Yorgunluğun bir kısmı bundan olabilir.', iyi: 'Yaptığın işe anlam ve ilham katar; insanlara dokunan işler öne çıkar.', odul: 'Resmî ödülden çok gönüllerde yer edinmeyi anlatır.', ayril: 'Bağı yavaşça gevşetir; anlamını yitiren şeyden sessizce uzaklaştırır.', d: 'Konu bulanık ama ilhamlı; netliği sen getirmelisin.' },
  pluto: { sorun: 'Güç dengeleri uzun sürede yeniden kurulur; baskı hissi buradan gelir.', iyi: 'Etkini yavaş ama köklü biçimde artırır.', odul: 'Plaketten çok nüfuz verir.', ayril: 'Eski düzenin geri gelmeyeceğini anlatır.', d: 'Konu kökten dönüşüyor.' },
};
export const BAKILAN = {
  sorun: 'Sorun için Satürn, Mars, Plüton, Uranüs ve Neptün başta olmak üzere bu konunun evine ve yöneticisine gelen kare ve karşıt açılara baktım.', iyi: 'İyi gelişme için bu konunun evine ve yöneticisine gelen üçgen ve altmışlık açılarla olumlu kavuşumlara baktım.',
  odul: 'Ödül için Jüpiter, Güneş, Venüs ve Satürn’ün Tepe noktana, Güneş’ine, 10. ve 11. ev yöneticilerine yaptığı olumlu açılara baktım.', terfi: 'Terfi için Satürn, Jüpiter, Güneş ve Plüton’un Tepe noktana ve 10. ev yöneticine yaptığı olumlu açılara baktım. Satürn yetkiyi, Jüpiter büyümeyi, Güneş görünürlüğü anlatır.', ayril: 'Kopuş için Uranüs, Plüton, Satürn ve Neptün’ün bu konunun evine ve yöneticisine dokunuşuna baktım.',
};
/* dönemin, kişinin ömründeki aynı uzunlukta dönemlere göre sırası */
export const SIRA = { sorun: 'daha gergin', iyi: 'daha verimli', odul: 'daha parlak', ayril: 'daha sarsıcı', terfi: 'daha elverişli' };
export const duzey = p => p < 25 ? 0 : p < 60 ? 1 : p < 85 ? 2 : 3;
TUR.terfi = {
  saturn: ['Satürn makamın simgesidir: yetkin resmîleşir, sorumluluğun adı konur.', 'Yaptığın işi, süresini ve sonucunu tek sayfada topla ve talebini yazılı ilet.'], jupiter: ['Jüpiter alanını genişletir: daha büyük bir ekip, bütçe ya da görev önerisi gelebilir.', 'İstediğin rakamı ve unvanı açıkça söyle.'], sun: ['Güneş seni karar vericinin gözüne sokar.', 'Yöneticinle görüşmeyi bu günlere koy.'],
  pluto: ['Plüton etkini artırır: unvandan önce söz hakkın büyür.', 'Kimsenin çözemediği bir işi üstlen ve sonuçlandır.'], mars: ['Mars girişimi ödüllendirir: öne atılan sırayı kapar.', 'Beklemeden talebini aç.'], venus: ['Venüs seni sevdirir; destek veren çoğalır.', 'Referans olacak kişilerle konuş.'], mercury: ['Merkür görüşme ve yazışmayı hızlandırır.', 'Dilekçeni ya da sunumunu bu günlerde ver.'], uranus: ['Uranüs beklenmedik bir görev değişikliğiyle yukarı taşıyabilir.', 'Yeni kurulan işe gönüllü ol.'], neptune: ['Neptün saygınlık verir, unvanı belirsiz bırakır.', 'Söylenen sözü yazılı iste.'],
};
for (const [g, t] of Object.entries({ jupiter: 'Yükselme için en verimli arka plandır; yaklaşık on iki yılda bir gelir.', saturn: 'Kariyerin sorumluluk zirvesidir: önce yük artar, makam o yükü taşıdığın görüldükçe gelir; hemen değil, sabırla.', uranus: 'Yükselme düz merdivenle değil, sıçrama ya da görev değişikliğiyle olur.', neptune: 'Unvan sınırlarını bulanıklaştırır; görev tanımını yazılı istemezsen yetkisiz sorumluluk kalabilir.', pluto: 'Güç dengesi yeniden kurulurken senin payın da değişir.' })) EVDEN[g].terfi = t;
HUKUM.saglik = (y, n, g) => n === 'iyi' ? [`Bu dönem ${y} belirgin bir güçlenme işareti yok; kazandığın düzeni korumak yeter.`, `Hafif bir toparlanma desteği var; ${y} etkisi düzenli olursan hissedilir.`, `Evet, ${y} toparlanma ve güç toplama için iyi günler var. Yeni bir alışkanlığı o günlerde başlat.`, `Evet, ${y} ömrünün güçlü destek dönemlerinden biri. Kalıcı bir düzen kurmak için kaçırma.`][g] : [`Astrolojik olarak ${y} özel bir uyarı görmüyorum; olağan düzenin yeterli. Aşağıdaki dikkat günleri küçük ayarlar içindir.`, `Hafif bir uyarı var: ${y} küçük yorgunluk işaretlerini ciddiye al, dinlenmeyi geciktirme.`, `Evet, ${y} özen isteyen dönemler var. Bütün zamana yayılmıyor; aşağıdaki tarihlerde yükünü azalt.`, `Evet, ${y} özen uyarısı güçlü. Bu dönemde tempoyu düşürmek ve düzenli dinlenmek öncelik olmalı.`][g];
/* yorumların son sözü. YONU: gezegenin gösterdiği yön [destek, dikkat]; ANAHTAR: aynı gezegen ikinci kez çıkarsa tek sözcük; ADIM: konunun işi [destek günlerinde, dikkat günlerinde, hazırlıkta] */
export const YONU = {
  sun: ['Yönün <b>öne çıkmak</b>: kararını kendi adınla ver, arkada bekleme.', 'Yönün <b>sadeleşmek</b>: haklı çıkmaya değil, ne istediğini netleştirmeye çalış.'],
  moon: ['Yönün <b>yakınlaşmak</b>: seni rahat ettiren kişiye ve yere yaslan.', 'Yönün <b>sakinleşmek</b>: o anki duyguyla karar verme, bir gece bekle.'],
  mercury: ['Yönün <b>konuşmak</b>: soruyu sor, yazıyı gönder, cevabı bekleme listesinden çıkar.', 'Yönün <b>netleştirmek</b>: duyduğunla değil, yazılı olanla ilerle.'],
  venus: ['Yönün <b>uzlaşmak</b>: tatlı dille iste, gönül alarak ilerle.', 'Yönün <b>ölçülü olmak</b>: hoşuna gideni değil, işine yarayanı seç.'],
  mars: ['Yönün <b>harekete geçmek</b>: ertelediğin adımı şimdi at.', 'Yönün <b>yavaşlamak</b>: gücünü tartışmaya değil, tek bir işe harca.'],
  jupiter: ['Yönün <b>büyümek</b>: kapıyı çalan sen ol, istediğini açıkça söyle.', 'Yönün <b>daraltmak</b>: her teklife evet deme, taşıyabileceğin kadarını seç.'],
  saturn: ['Yönün <b>kalıcı olanı kurmak</b>: az ama her gün ilerle, sözünü yazıya bağla.', 'Yönün <b>sabırla sağlamlaştırmak</b>: kestirme arama, önce eksiğini kapat.'],
  uranus: ['Yönün <b>yenilenmek</b>: eski yöntemde ısrar etme, denemediğin yolu dene.', 'Yönün <b>esnek kalmak</b>: tek plana bağlanma, ikinci yolunu hazır tut.'],
  neptune: ['Yönün <b>sezgini izlemek</b>: içine doğanı küçük bir adımla dene.', 'Yönün <b>sisi dağıtmak</b>: belgesini görmediğin söze göre karar verme.'],
  pluto: ['Yönün <b>kökten değiştirmek</b>: süresi dolanı bırak, gücünü tek hedefe topla.', 'Yönün <b>güç yarışından çıkmak</b>: denetleyemediğini bırak, kendi payını düzelt.'],
};
export const ANAHTAR = { sun: ['görünür olmak', 'sadelik'], moon: ['yakınlık', 'sükûnet'], mercury: ['açık konuşmak', 'yazılı teyit'], venus: ['uzlaşma', 'ölçü'], mars: ['girişim', 'yavaşlamak'], jupiter: ['istemek', 'sınır koymak'], saturn: ['süreklilik', 'sabır'], uranus: ['yenilik', 'esneklik'], neptune: ['sezgi', 'belge istemek'], pluto: ['köklü değişim', 'bırakmak'] };
export const ADIM = {
  para: ['alacağını iste ve ücretini konuş', 'büyük harcamayı ve yeni borcu beklet', 'gelir gider listeni çıkar, küçük bir yedek ayır'], is: ['önerini sun ve işini görünür kıl', 'iş sınırını yazılı çiz, yeni görev üstlenme', 'yaptıklarını ve hedefini tek sayfada topla'],
  mulk: ['yer gör, teklifini ver ve pazarlığı bitir', 'imza atma; belge ve borç araştırmasını tamamla', 'bütçeni netleştir, seçeneklerini üçe indir'], belge: ['başvurunu yap ve masaya otur', 'eksik belgeyi tamamla, maddeleri bir bilene okut', 'süreleri takvime yaz, dosyanı düzenle'],
  iliski: ['duygunu söyle ve birlikte bir plan yap', 'suçlamadan konuş, büyük kararı beklet', 'birlikte geçirilecek düzenli bir zaman belirle'], egitim: ['başvurunu yap ve en ağır konuyu bitir', 'yeni konu açma, tekrar yap', 'eksik listeni çıkar ve her gün aynı saatte çalış'],
  uretim: ['başlat, büyüt ve emeğini göster', 'yeni iş açma; var olanı onar ve düzelt', 'malzemeni ve planını hazırla'], aile: ['aileyi bir araya getir ve ortak kararı al', 'işi bölüş, eski konuyu açma', 'evde düzenli bir ortak zaman belirle'],
  sosyal: ['ara, buluş ve birlikte bir iş başlat', 'dinle ama araya mesafe koymaktan çekinme', 'takvimini hafiflet, sana iyi gelen kişileri seç'], saglik: ['yeni bir alışkanlık başlat ve hareketi kademeli artır', 'tempoyu düşür ve uykunu öne al', 'uyku, su ve hareket düzenini sabit tut'],
  ust: ['yöneticinle baş başa görüş ve beklentini söyle', 'yöneticine konuyu kalabalıkta değil, yazılı ve kısa anlat', 'konuşmak istediğin üç maddeyi hazırla'], isekip: ['ortak bir iş öner ve yardımı açıkça iste', 'görev dağılımını yazıya dök, dedikoduya girme', 'kimin neyi yaptığını birlikte netleştir'],
  terfi: ['görüşme iste ve talebini rakamla, unvanla söyle', 'talebini ertele, önce sonuçlarını belgele', 'yaptığın işi ve sonucunu tek sayfada topla'], odul: ['işini anlat, başvurunu yap ve görünür ol', 'övgü bekleme, sonucunu belgele', 'yaptığın işi fotoğraf ve rakamla kayda geçir'],
  ayril: ['kalmak için neyin değişmesi gerektiğini açıkça söyle', 'son kararı verme; önce şartları konuş', 'neyin yürümediğini ve neyi istediğini yaz'],
};
/* insan ilişkilerini ilgilendiren konularda gezegenin yönü */
export const YONU_I = {
  sun: ['Yönün <b>içten olmak</b>: ne hissettiğini kendi ağzından söyle.', 'Yönün <b>gururu geri çekmek</b>: haklı çıkmaktan çok anlaşmaya bak.'], moon: YONU.moon,
  mercury: ['Yönün <b>konuşmak</b>: ertelenen sözü söyle, cevabını sonuna kadar dinle.', 'Yönün <b>yanlış anlamayı gidermek</b>: varsayma, sor ve duyduğunu tekrar et.'],
  venus: ['Yönün <b>gönül almak</b>: takdirini söyle, küçük bir jestle başla.', 'Yönün <b>alınganlığı bırakmak</b>: kırıldıysan bekletmeden, sakince söyle.'],
  mars: ['Yönün <b>ilk adımı atmak</b>: karşı taraftan bekleme, sen ara.', 'Yönün <b>sesi alçaltmak</b>: öfkeliyken cevap verme, bir saat bekle.'],
  jupiter: ['Yönün <b>cömert olmak</b>: birlikte yeni bir plan yap, kapıyı geniş aç.', 'Yönün <b>beklentiyi küçültmek</b>: tutamayacağın sözü verme, abartıyı bırak.'],
  saturn: ['Yönün <b>güven kurmak</b>: verdiğin sözü küçük tut ve her defasında yerine getir.', 'Yönün <b>sabırla onarmak</b>: soğukluğu kopuş sanma, sorumluluğu adil paylaş.'],
  uranus: ['Yönün <b>tazelenmek</b>: alışılmışın dışında bir şeyi birlikte dene.', 'Yönün <b>alan tanımak</b>: ani çıkış yapma, değişen planı önceden haber ver.'],
  neptune: ['Yönün <b>şefkat göstermek</b>: söylenmeyeni sez ama tahminini sorarak doğrula.', 'Yönün <b>açık konuşmak</b>: hayal kurma, ne beklediğini tek cümleyle söyle.'],
  pluto: ['Yönün <b>derine inmek</b>: hep kaçınılan konuyu sakin bir zamanda aç.', 'Yönün <b>denetlemeyi bırakmak</b>: karşındakini değiştirmeye değil, kendi payına bak.'],
};
export const INSAN = new Set(['iliski', 'aile', 'sosyal', 'es', 'ust', 'isekip', 'arkadas', 'ask', 'cocuk', 'ayril']);
Object.assign(ADIM, {
  yol: ['biletini al ve yola çık', 'belge, saat ve bağlantıları iki kez denetle, araya boş gün koy', 'rotanı, bütçeni ve belgelerini hazırla'],
  uzak: ['başvurunu yap, yolculuğunu ve resmî işini planla', 'belgeleri ve süreleri iki kez denetle', 'eksik belgelerini tamamla'],
  isayril: ['yaptığın işin sonucunu yöneticine göster ve yerini konuş', 'aceleyle istifa etme, önce şartları konuş', 'özgeçmişini güncelle, ikinci bir seçenek hazırla'],
});
ADIM.ayril[1] = 'kararı aceleye getirme, güvendiğin biriyle konuş'; ADIM.mulk[1] = 'imza atma, belge ve borç araştırmasını tamamla'; ADIM.uretim[1] = 'yeni iş açma, var olanı onar ve düzelt';
