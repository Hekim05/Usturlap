// Güneş ve Ay tutulmaları: sıradaki tutulmayı bulur, doğum haritasına değdiği yeri ve anlamını çıkarır
import * as S from './astro.js';
const A = globalThis.Astronomy, DAY = 864e5;
const TURAD = { total: 'tam', partial: 'parçalı', annular: 'halkalı', penumbral: 'yarı gölgeli' };
const yap = (e, ay) => { const t = +e.peak.date, lon = S.lon('moon', t); return { t, ay, lon, kind: e.kind, ad: `${ay ? 'Ay' : 'Güneş'} tutulması`, cesit: TURAD[e.kind], kuzey: Math.abs(S.wrap((ay ? S.lon('moon', t) : S.lon('sun', t)) - S.lon('node', t))) < 90 }; };
/* a ile b arasındaki tutulmalar; b bir sayıysa (≤60) o kadar tutulma */
export function tutulmalar(a, b) {
  const n = b <= 60 ? b : 0, son = n ? Infinity : b, d = new Date(a), r = []; let g = A.SearchGlobalSolarEclipse(d), l = A.SearchLunarEclipse(d);
  while (r.length < (n || 60)) { const ay = +l.peak.date < +g.peak.date, e = ay ? l : g; if (+e.peak.date > son) break; r.push(yap(e, ay)); if (ay) l = A.NextLunarEclipse(l.peak); else g = A.NextGlobalSolarEclipse(g.peak); }
  return r;
}
/* doğum noktalarına değdiği yerler, yakından uzağa */
const ACI = [[0, 'kavuşum', 4], [180, 'karşıt', 4], [90, 'kare', 3], [120, 'üçgen', 2], [60, 'altmışlık', 2]];
export const deger = (ch, e) => S.targets(ch).filter(h => !['chiron', 'lilith'].includes(h.id) && SERT[h.id] && !(ch.belirsiz && ['ac', 'mc', 'moon'].includes(h.id))).flatMap(h => { const d = Math.abs(S.wrap(h.lon - e.lon)); return ACI.filter(x => Math.abs(d - x[0]) <= x[2]).map(x => ({ h, aci: x[1], a: x[0], orb: Math.abs(d - x[0]), sert: x[0] <= 0 || x[0] === 180 || x[0] === 90 })); }).sort((x, y) => x.orb * (x.sert ? 1 : 2.5) - y.orb * (y.sert ? 1 : 2.5));
/* Mars'ın tutulma derecesine sert açı yaptığı günler: konunun olaya döndüğü günler */
export function tetik(e, gun = 185) { const r = []; for (const [a, ad] of [[0, 'tutulma derecesinin üstünden geçer'], [90, 'tutulma derecesine kare yapar'], [-90, 'tutulma derecesine kare yapar'], [180, 'tutulma derecesinin karşısına geçer']]) { const f = t => S.wrap(S.lon('mars', t) - e.lon - a); let x = e.t + 3 * DAY, fx = f(x); while (x < e.t + gun * DAY) { const y = x + DAY, fy = f(y); if (fx * fy <= 0 && Math.abs(fx - fy) < 20) r.push({ t: x + DAY * Math.abs(fx) / (Math.abs(fx) + Math.abs(fy) || 1), ad }); x = y; fx = fy; } } return r.sort((p, q) => p.t - q.t); }
/* on dokuz yıl önce aynı günlerde ve aynı derecede olan tutulma */
export function onceki(e) { const t = e.t - 6939.6 * DAY, l = tutulmalar(t - 4 * DAY, t + 4 * DAY).find(x => x.ay === e.ay && Math.abs(S.wrap(x.lon - e.lon)) < 4); return l || null; }
/* ev x [Güneş tutulması, Ay tutulması, ne yapmalı] */
export const TEV = [
  ['Duruşun değişir: insanların seni tanıdığı hâl ile olmak istediğin kişi arasındaki farkı kapatırsın. “Ben artık bunu yapmıyorum” dediğin bir an bu dönemin işaretidir.', 'Birinin sana nasıl davrandığını birdenbire açıkça görürsün. Karşındaki için ertelediğin kendi isteğin artık saklanmaz.', 'başkası için sürdürdüğün bir işi bırak ve yerine kendi istediğini koy'],
  ['Para düzeninde bir sayfa kapanır: gelirin kaynağı, fiyatın ya da harcama alışkanlığın değişir. Eski kazanç biçimi daralırken yenisi küçük bir teklifle başlar.', 'Bir hesap ortaya serilir: gerçekte ne kazandığını, kimin sana ne borçlu olduğunu görürsün. Uzun süredir süren bir gelir ya da gider sonuca bağlanır.', 'gelirini ve giderini tek sayfada yaz, açık kalan alacağı iste'],
  ['Konuşma biçimin, yakın çevren ya da her gün gittiğin yol değişir. Bir kurs, bir yazı ya da bir kardeş konusu yeni bir dönem açar.', 'Söylenmeyen söylenir: bir mesaj, bir belge ya da bir akrabadan gelen haber yarım bilgiyi tamamlar.', 'ertelediğin konuşmayı yap ve sözleşilen şeyi yazıya dök'],
  ['Evin temeli oynar: taşınma, tadilat, aile içinde değişen bir rol ya da köklerinle ilgili bir karar. Eve bakışın altı ay sonra bugünkü gibi olmaz.', 'Ailede birikmiş bir duygu açığa çıkar. Kim yükü taşıyor, kim taşınıyor sorusu masaya gelir ve bir ev işi sonuca bağlanır.', 'evle ilgili ertelenen kararı ailenle aynı masada konuş'],
  ['Yaratıcı bir iş, bir aşk ya da çocuklarla ilgili bir konu yeni bir yola girer. Keyif için yaptığın bir şey ciddiye binebilir.', 'Emek verdiğin bir şeyin karşılığını görürsün: gösterilen bir iş, açılan bir duygu ya da çocuğunla ilgili netleşen bir konu.', 'bitmiş saydığın bir işi başkasına göster ya da duygunu söyle'],
  ['Günlük düzenin değişir: mesai, görev dağılımı ya da çalışma yöntemi. Eski tempo sürmez; yenisini sen kurmazsan başkası kurar.', 'Fazla yük görünür olur. Kimin ne yaptığı ortaya çıkar, bir görev biter ya da el değiştirir.', 'işlerini üçe indir ve kalanını kime devredeceğini yaz'],
  ['Birebir bir ilişkide yeni bir dönem açılır: evlilik, ortaklık ya da bir anlaşmanın koşulları baştan konuşulur. Eski koşullarla sürmez.', 'Karşındakinin gerçekte ne istediği ortaya çıkar. Bir ilişki ya da ortaklık ya adını bulur ya da yükünü bırakır.', 'karşındakine “bundan ne bekliyorsun” diye sor ve cevabını not al'],
  ['Ortak para, borç, miras payı ya da vergi gibi başkasına bağlı bir konu yeniden düzenlenir. Kime ne kadar bağlı olduğun değişir.', 'Gizli kalan bir mali bağ ya da söylenmemiş bir kırgınlık açığa çıkar. Bir borç ya da paylaşım sonuca gider.', 'ortak hesapların ve borçların dökümünü çıkar'],
  ['Ufkun değişir: eğitim, öğretmek, uzak bir yer, resmî bir başvuru ya da inandığın bir şey. Bildiğini sandığın bir konuda yeniden öğrenci olursun.', 'Bir başvurunun, sınavın ya da resmî işin sonucu belli olur; ya da artık inanmadığın bir şeyi savunmayı bırakırsın.', 'başvuru ve belge sürelerini takvime yaz, eksik olanı tamamla'],
  ['Mesleki yönün değişir: görev, unvan, yönetici ya da hedef. Birinin gitmesiyle açılan bir yer seni ilgilendirir.', 'İşindeki emeğin herkesin gözü önüne çıkar; iyi yapılan iş övgüyle, aksayan iş eleştiriyle döner. Bir görev tamamlanır.', 'son bir yılda yaptığın işi ve sonucunu tek sayfada topla'],
  ['Çevren değişir: bir ekip dağılır, yenisi kurulur. Geleceğe dair bir planın eski arkadaşlarla değil, yeni tanıştığın kişilerle yürür.', 'Kimin gerçekten yanında olduğu belli olur. Bir dostluk ya da ortak proje ya olgunlaşır ya da biter.', 'zamanını en çok alan topluluğu gözden geçir, kalmak istediğini seç'],
  ['Perde arkasında bir şey kapanır: uzun süredir taşıdığın bir yük, gizli bir iş ya da eski bir alışkanlık. Dışarıdan belli olmaz, sen hafiflersin.', 'Sakladığın yorgunluk ya da bilmediğin bir konuşma su yüzüne çıkar. Yalnız hallettiğin işin artık yalnız yürümediğini görürsün.', 'tek başına taşıdığın bir işi bir kişiyle paylaş'],
];
/* doğum noktası x [sert açı, yumuşak açı] */
const SERT = {
  sun: ['Hayatının yönü doğrudan gündemde: “ben kimim, ne için çalışıyorum” sorusu somut bir kararla gelir. Gururuna dokunan bir olay, aslında yol ayrımıdır.', 'Kendi adınla öne çıkman kolaylaşır; yetkili biri seni görür.'],
  moon: ['En çok duyguların ve evin etkilenir. Alışkanlıkla sürdürdüğün bir düzen seni artık rahat ettirmez; yakınlarınla ilişkide ihtiyaçlar açık konuşulur.', 'Ailenden ve yakınlarından destek gelir; içine sinen bir düzen kurarsın.'],
  mercury: ['Bir haber, belge ya da konuşma kararını değiştirir. Aynı konuyu birkaç kez konuşman gerekebilir; ilk duyduğun bilgi tamam değildir.', 'Doğru kişiyle yapılan tek bir konuşma yolu açar.'],
  venus: ['Kimi, neyi sevdiğin ve emeğine ne fiyat biçtiğin sınanır. Bir ilişkinin ya da harcamanın değip değmediği belli olur.', 'Sıcak bir yakınlaşma ya da emeğinin karşılığını gösteren bir kazanç gelir.'],
  mars: ['Öfke ve istek birlikte yükselir: uzun süredir ertelediğin hamleyi yaparsın, ama aceleyle yapılan geri döner. Tartışmayı sen başlatmasan da içinde kalabilirsin.', 'Tıkanmış bir iş kendi girişiminle açılır.'],
  jupiter: ['Büyük bir vaat ya da abartılı bir beklenti masaya gelir. Kabul ettiğin şeyin ölçüsü, önümüzdeki yılın yükünü belirler.', 'Seni büyüten bir teklif, öğretmen ya da destek belirir.'],
  saturn: ['Sorumlulukların sınırı yeniden çizilir. Taşıdığın bir görev resmîleşir ya da artık senin olmadığı anlaşılır; eksik bırakılan temel ortaya çıkar.', 'Yıllardır emek verdiğin bir şey kalıcı bir zemine oturur.'],
  uranus: ['Beklemediğin bir değişiklik planını bozar ve seni bir bağdan çözer. Önce huzursuz eder, sonra hareket alanı açar.', 'Alışılmadık bir çözüm önüne gelir.'],
  neptune: ['Kendini kandırdığın bir konu netleşir. Hayal ettiğin ile gerçekte olan arasındaki fark görünür; yazılı olmayan söze dayanma.', 'Sezgin seni doğru kişiye götürür.'],
  pluto: ['Denetimi kimin elinde tuttuğu ortaya çıkar. Bir güç çekişmesi biter ya da sen artık girmezsin.', 'Eski bir yükü kökten bırakacak gücü bulursun.'],
  ac: ['Bu tutulma kişiseldir: görünüşün, duruşun ya da insanlarla kurduğun mesafe değişir. Altı ay içinde çevren seni başka biri gibi anlatmaya başlar.', 'İlk adımı sen attığında karşılık bulursun.'],
  mc: ['Mesleki yerin oynar: görev, yönetici ya da hedef değişir. Olay senin dışında başlar ama sonucu adına yazılır.', 'İşinde görünür olman kolaylaşır.'],
  node: ['Yolunu değiştiren bir kişi ya da olay çıkar; tesadüf gibi görünür, sonradan dönüm noktası dersin.', 'Doğru zamanda doğru yerde olursun.'],
};
export const NOKSOZ = SERT;
export const TBURC = ['cesaret ve ilk adım', 'para, emek ve kalıcılık', 'söz, bilgi ve seçenekler', 'ev, aile ve güven', 'görünmek, yaratmak ve gurur', 'düzen, iş ve ayrıntı', 'ilişki, adalet ve uzlaşma', 'güven, paylaşım ve bırakmak', 'inanç, eğitim ve uzaklar', 'sorumluluk, meslek ve kural', 'topluluk, özgürlük ve yenilik', 'şefkat, sezgi ve kapanış'];
