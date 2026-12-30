// Sinastri: iki doğum haritası arasındaki açılar. Romantik varsayım yapmaz; eş, çocuk, kardeş, arkadaş ya da iş ortağı için aynı dil kullanılır.
import * as S from './astro.js';
import { kapida } from './cift.js';
import { REF } from './sinref.js';
const DIS = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'], NOKTA = ['ac', 'mc', 'node', 'chiron'];
const AG = { sun: 3, moon: 3, venus: 2.6, mars: 2.5, mercury: 2.6, ac: 2.6, mc: 1.5, jupiter: 1.8, saturn: 2.2, uranus: 1.3, neptune: 1.3, pluto: 1.5, node: 1.2, chiron: 1 };
/* kavuşumda gezegen doğasına göre akış payı */
const KAV = { sun: .75, moon: .85, mercury: .75, venus: .95, mars: .45, jupiter: .95, saturn: .3, uranus: .45, neptune: .5, pluto: .3, ac: .8, mc: .7, node: .7, chiron: .4 };
export const KONULAR = [
  { id: 'iletisim', ad: 'İletişim', g: { mercury: 1, ac: .4, jupiter: .3, uranus: .3 }, m: { d: 'Birbirinizi anlamak ve konuyu konuşup kapatmak görece kolay.', z: 'Aynı sözden farklı anlam çıkabiliyor; yavaş ve açık konuşmak fark yaratır.', c: 'Hem canlı hem tartışmalı bir konuşma düzeni; ikisi de ilişkinin parçası.', s: 'İletişimde belirgin bir vurgu yok; alışkanlıklarınız belirleyici.' }, o: 'Önemli konuyu konuşurken karşı tarafın dediğini kendi cümlenizle tekrar edin.' },
  { id: 'duygu', ad: 'Duygu ve güven', g: { moon: 1, venus: .6, neptune: .3, chiron: .4 }, m: { d: 'Yanında rahat olma ve anlaşılma duygusu kolay oluşur.', z: 'İhtiyaçlar farklı zamanlarda ya da farklı biçimde ortaya çıkabilir; söylemeden anlaşılmasını beklememek iyi olur.', c: 'Yakınlık da hassasiyet de yüksek; duygular çabuk karşılık bulur.', s: 'Duygusal alanda sakin bir etkileşim okunuyor.' }, o: 'Birbirinize “şu an neye ihtiyacın var?” diye sormak çoğu düğümü çözer.' },
  { id: 'isbirligi', ad: 'Birlikte iş yapma', g: { mars: 1, sun: .5, mc: .5, jupiter: .3 }, m: { d: 'Birlikte harekete geçmek ve işi bölüşmek kolaydır.', z: 'Hız ve yöntem farkı sürtünme yaratabilir; kim neyi yapacak baştan belli olsun.', c: 'Enerji yüksek; rekabet de verim de bu enerjiden doğar.', s: 'Birlikte iş yapmada özel bir hızlanma ya da engel görünmüyor.' }, o: 'Ortak işte tek bir karar vericiyi konu konu belirleyin.' },
  { id: 'uzunvade', ad: 'Uzun vade', g: { saturn: 1, node: .5, sun: .4, pluto: .4 }, m: { d: 'Süreklilik ve güven zamanla pekişmeye yatkın.', z: 'Sorumluluk ve sınır konuları daha çok konuşma ister; ihmal edilirse ağırlaşır.', c: 'Bağlayıcı bir ilişki; hem destek hem yük hissi verebilir.', s: 'Uzun vade daha çok ortak seçimlerinize bağlı görünüyor.' }, o: 'Yılda birkaç kez neyin iyi gittiğini ve neyin ağır geldiğini birlikte gözden geçirin.' },
];
const YER = { sun: 'kendine güveninde', moon: 'duygularında ve rahat hissetmesinde', mercury: 'düşünme ve konuşma biçiminde', venus: 'sevgi ve değer duygusunda', mars: 'harekete geçme biçiminde', jupiter: 'umut ve büyüme isteğinde', saturn: 'sorumluluk duygusunda', uranus: 'özgürlük ihtiyacında', neptune: 'hayallerinde ve sezgisinde', pluto: 'güç ve kontrol konularında', ac: 'kendini ortaya koyuşunda', mc: 'mesleğinde ve hedeflerinde', node: 'gelişmek istediği yönde', chiron: 'hassas olduğu konularda' };
/* etkin gezegen: [akıcı rol, akıcı öneri, emek rolü, emek önerisi] */
const ROL = {
  pluto: ['derinlik ve dönüştürücü güç katan', 'Zor konuları birlikte konuşmak ilişkiyi güçlendirir.', 'yoğun ve ısrarcı gelebilen', 'Baskı hissedildiğinde konuya ara verip sonra dönmek dengeler.'],
  neptune: ['ilham, şefkat ve hayal gücü katan', 'Müzik, sanat ya da ortak bir hayal bağı besler.', 'belirsiz ya da fazla idealize edilen', 'Beklentileri açık cümlelerle söylemek hayal kırıklığını azaltır.'],
  uranus: ['yenilik ve özgürlük getiren', 'Birlikte yeni bir şey denemek ilişkiyi canlı tutar.', 'alışılmışı bozan, beklenmedik davranabilen', 'Kişisel alanı ve değişen planları önceden haber vermek yeter.'],
  saturn: ['düzen, güven ve süreklilik sağlayan', 'Uzun soluklu bir işi ya da kararı birlikte taşıyabilirsiniz.', 'eleştirel ya da mesafeli algılanabilen', 'Eleştiriden önce takdiri söylemek bu etkiyi belirgin biçimde yumuşatır.'],
  jupiter: ['cesaret ve iyimserlik veren', 'Birlikte öğrenmek ya da yolculuk etmek iyi gelir.', 'fazla söz veren ya da ölçüyü büyüten', 'Vaatleri küçük ve tutulabilir tutmak güveni korur.'],
  mars: ['harekete geçiren, enerji veren', 'Fiziksel ya da pratik bir işi birlikte yapmak verimli olur.', 'acele eden ya da çabuk parlayabilen', 'Tartışma hızlandığında kısa bir mola işe yarar.'],
  venus: ['yumuşatan, değer gösteren', 'Küçük jestler burada büyük karşılık bulur.', 'zevk ve değer farkını hatırlatan', 'Farklı beğenilere yer açmak, birini seçmekten kolaydır.'],
  mercury: ['konuşmayı ve düşünceyi açan', 'Birlikte plan yapmak ve fikir alışverişi iyi işler.', 'farklı düşünen, bazen fazla sorgulayan', 'Haklı çıkmak yerine önce anlamaya çalışmak süreci kısaltır.'],
  sun: ['güven ve yön veren', 'Birbirinizin başarısını görünür kılmak bağı güçlendirir.', 'kendi yolunda ısrar eden', 'Sırayla öne çıkmak ikinize de yer açar.'],
  moon: ['anlayan ve koruyan', 'Ortak alışkanlıklar ve ev ortamı bağı besler.', 'duygusal ritmi farklı olan', 'Ruh hâlini kişisel algılamadan sormak yardımcı olur.'],
};
const SIRA = Object.keys(ROL);
export const noktalar = c => [...c.pts.filter(p => S.BODIES.some(b => b.id === p.id) || p.id === 'node' || p.id === 'chiron').filter(p => !(c.belirsiz && p.id === 'moon')), ...(c.belirsiz || c.ac === undefined ? [] : [{ id: 'ac', ad: 'Yükselen', g: 'AC', lon: c.ac }, { id: 'mc', ad: 'Tepe noktası', g: 'MC', lon: c.mc }])];
export function acilar(A, B) {
  const r = [];
  for (const a of noktalar(A)) for (const b of noktalar(B)) {
    if (DIS.includes(a.id) && DIS.includes(b.id)) continue; /* kuşak açıları: yaşıtların hepsinde aynı */
    if (NOKTA.includes(a.id) && NOKTA.includes(b.id)) continue;
    const isik = ['sun', 'moon'].includes(a.id) || ['sun', 'moon'].includes(b.id), nok = NOKTA.includes(a.id) || NOKTA.includes(b.id), d = Math.abs(S.wrap(a.lon - b.lon));
    for (const asp of S.ASPECTS) {
      const orb = (nok ? 3 : isik ? 6 : 4) * (asp.a === 60 ? .7 : 1), o = Math.abs(d - asp.a); if (o > orb) continue;
      const kap = x => x === 'ac' || x === 'mc', dsc = asp.a === 180 && ((kap(b.id) && kapida(a.id, b.id, asp)) || (kap(a.id) && kapida(b.id, a.id, asp))), y = dsc ? .85 : asp.a === 0 ? (Math.min(KAV[a.id], KAV[b.id]) + (KAV[a.id] + KAV[b.id]) / 2) / 2 : asp.k === 'y' ? 1 : 0;
      r.push({ a, b, asp, orb: o, y, w: Math.sqrt(AG[a.id] * AG[b.id]) * (asp.a === 0 ? 1.25 : asp.a === 60 ? .65 : asp.a === 120 ? .9 : 1) * (1 - o / orb * .75) });
    }
  }
  return r.sort((p, q) => q.w - p.w);
}
export const ham = l => KONULAR.map(k => l.reduce((t, x) => { const v = x.w * Math.min(1.5, (k.g[x.a.id] || 0) + (k.g[x.b.id] || 0)); return [t[0] + v * x.y, t[1] + v * (1 - x.y)]; }, [0, 0]));
const yuzde = (q, x) => { if (x <= q[0]) return x < q[0] || q[0] === 0 ? 5 : 0; for (let i = 1; i < q.length; i++) if (x <= q[i]) return Math.round((i - 1 + (x - q[i - 1]) / (q[i] - q[i - 1] || 1)) * 5); return 100; };
/* rastgele iki kişinin dağılımına göre 0-100 yüzdelik */
export function konular(A, B, l) { const R = REF[(A.belirsiz ? 1 : 0) + (B.belirsiz ? 1 : 0)]; return ham(l).map((v, i) => v.map((x, y) => yuzde(R[i][y], x))); }
export function anlat(x, a, b) { // a, b: kişi adları
  const i = SIRA.indexOf(x.a.id), j = SIRA.indexOf(x.b.id), aEt = j < 0 || (i >= 0 && i <= j), e = aEt ? x.a : x.b, h = aEt ? x.b : x.a, E = aEt ? a : b, H = aEt ? b : a, R = ROL[e.id], t = x.y >= .5 ? 0 : 2;
  return { metin: `${E}, burada ${R[t]} taraf; ${H} bunu ${YER[h.id]} hisseder.`, oneri: R[t + 1] };
}
