// Dönem raporu: seçilen tarih aralığındaki transitleri bulur, önem sırasına koyar ve geleneksel okumayla yorumlar
import * as S from './astro.js';
import { kapida, yonu } from './cift.js';
const A = globalThis.Astronomy, DAY = 864e5;
/* Her gezegen için üç okuma: k kavuşum, y akışkan (altmışlık, üçgen), z zorlayan (kare, karşıt). [anlam, fırsat, dikkat] */
export const OKU = {
  sun: { k: ['Dikkat birkaç günlüğüne bu konuya toplanır', 'görünür olmak, niyetini netleştirmek', 'her şeyi kendine bağlamak'], y: ['Bu konuda enerji ve destek kolay bulunur', 'konuşmak, başlatmak', 'kolaylığı ertelemeyle harcamak'], z: ['İrade ile bu konu kısa süre çekişir', 'neyin gerçekten önemli olduğunu ayırmak', 'gurur meselesi yapmak'] },
  moon: { k: ['Ruh hâli birkaç saat bu konuya döner', 'ihtiyacını fark etmek', 'anlık duyguyla karar vermek'], y: ['Birkaç saat duygu ile konu uyum içindedir', 'yakınlık kurmak', 'rehavet'], z: ['Birkaç saat gerginlik ya da kararsızlık öne çıkar', 'dinlenmek, beklemek', 'alınganlık'] },
  mercury: { k: ['Konuşmalar, yazışmalar ve fikirler bu konuya yoğunlaşır', 'yazmak, sormak, planlamak', 'ayrıntıda boğulmak'], y: ['Konuyu anlatmak ve anlaşmak kolaylaşır', 'görüşme, başvuru, öğrenme', 'yüzeysel geçmek'], z: ['Yanlış anlama ve düşünce ayrılığı artar', 'karşı görüşü duymak', 'aceleyle yazmak, belgeyi okumadan geçmek'] },
  venus: { k: ['İlişki, beğeni ve değer duygusu bu konuya dokunur', 'gönül almak, güzelleştirmek', 'hoş görünsün diye geçiştirmek'], y: ['İlişkilerde yumuşak ve keyifli bir akış vardır', 'barışmak, paylaşmak', 'gereksiz harcama'], z: ['Beklenti ile gerçek arasında küçük bir uyumsuzluk belirir', 'neye değer verdiğini konuşmak', 'kırgınlığı içe atmak'] },
  mars: { k: ['Bu konuda istek ve hız yükselir', 'ertelenen işe girişmek', 'acele ve sertlik'], y: ['Çaba verimli çalışır, harekete geçmek kolaydır', 'bedenle ya da elle yapılan işler', 'gereğinden fazlasını üstlenmek'], z: ['Sürtünme ve sabırsızlık artar', 'enerjiyi somut bir işe yöneltmek', 'tartışmayı büyütmek, dikkatsiz acele'] },
  jupiter: { k: ['Bu konuda genişleme ve yeni bir başlangıç isteği doğar', 'öğrenmek, kapı çalmak, büyütmek', 'ölçüyü kaçırmak, fazla söz vermek'], y: ['Destek, iyimserlik ve fırsatlar daha görünür olur', 'teklifleri değerlendirmek', 'nasıl olsa olur diye beklemek'], z: ['Büyüme isteği ile imkânlar çekişir', 'hedefi gerçekçi ölçüye getirmek', 'abartma ve aşırı taahhüt'] },
  saturn: { k: ['Bu konu ciddileşir, sorumluluk ve sadeleşme ister', 'sağlam bir temel kurmak', 'kendine fazla yüklenmek, karamsarlık'], y: ['Sabırlı emek karşılık bulur, düzen kurmak kolaylaşır', 'uzun vadeli iş ve anlaşmalar', 'katı kurallara sığınmak'], z: ['Gecikme, sınır ya da sınanma duygusu öne çıkar', 'eksik kalan yapıyı onarmak, öncelik seçmek', 'yalnız yüklenmek, hemen pes etmek'] },
  chiron: { k: ['Eski bir kırılganlık bu konuda yeniden görünür', 'anlayarak onarmak, deneyimini paylaşmak', 'yarayı kimlik hâline getirmek'], y: ['Hassas bir konuda anlayış ve yardım bulmak kolaylaşır', 'destek istemek ya da vermek', 'konuyu hafife almak'], z: ['Hassas bir noktaya dokunan durumlar yaşanabilir', 'sınırını ve ihtiyacını söylemek', 'eski kırgınlıkla karşılık vermek'] },
  uranus: { k: ['Bu konuda alışılmış düzen kırılır, yenilik ister', 'denemek, özgün olanı seçmek', 'köprüleri aceleyle yakmak'], y: ['Değişim ürkütmeden gelir, yeni yollar açılır', 'yenilik yapmak, yöntem değiştirmek', 'yarım bırakılan denemeler'], z: ['Beklenmedik değişiklik ve huzursuzluk artar', 'esnek plan yapmak', 'sırf sıkıldığı için bozmak'] },
  neptune: { k: ['Sınırlar yumuşar; sezgi ve hayal gücü bu konuya karışır', 'sanat, içe bakış, şefkat', 'belirsizlik, kendini kandırma'], y: ['İlham ve empati kolay akar', 'yaratıcı iş, gönüllülük', 'sözde kalan hayaller'], z: ['Netlik azalır, hayal ile gerçek karışabilir', 'yazılı teyit almak, ağırdan almak', 'varsayımla karar vermek'] },
  pluto: { k: ['Bu konuda köklü ve yavaş bir dönüşüm başlar', 'işlevini yitireni bırakmak', 'kontrolü zorlamak'], y: ['Derin bir yenilenme, dirençsiz ilerler', 'gücünü yapıcı kullanmak', 'değişimi fark etmeden geçirmek'], z: ['Güç ve kontrol konuları yüzeye çıkar', 'neyi bırakacağını görmek', 'inatlaşma, takıntı'] },
};
export const KONU = { sun: 'kimliğin ve yaşam yönün', moon: 'duyguların ve güven ihtiyacın', mercury: 'düşünme ve iletişim biçimin', venus: 'sevgi ve değer anlayışın', mars: 'isteğin ve harekete geçme biçimin', jupiter: 'inancın ve büyüme alanın', saturn: 'sorumlulukların ve sınırların', uranus: 'özgürlük ihtiyacın', neptune: 'hayallerin ve sezgin', pluto: 'güçle ve değişimle ilişkin', chiron: 'eski yaran ve ondan öğrendiklerin', ac: 'kendini ortaya koyma biçimin', mc: 'mesleğin ve hedeflerin' };
export const HIZ = { moon: .5, sun: 3, mercury: 2, venus: 2.4, mars: 4.5, jupiter: 7, saturn: 9, chiron: 5, uranus: 9, neptune: 8.5, pluto: 9.5 };
export const HEDEF = { sun: 3, moon: 3, ac: 3, mc: 2.8, mercury: 2, venus: 2, mars: 2, chiron: 1.1 };
const ACW = [1.25, .6, 1.05, .8, 1.05];
export const tur = asp => asp.a === 0 ? 'k' : asp.k;

export function rapor(ch, a, b, ek = {}) {
  const gun = (b - a) / DAY, uzun = gun > 62, cok = gun > 1100;
  const yavas = ['jupiter', 'saturn', ...(ek.chiron ? ['chiron'] : []), 'uranus', 'neptune', 'pluto'];
  const ids = cok ? yavas : uzun ? ['mars', ...yavas] : ['sun', 'mercury', 'venus', 'mars', ...yavas];
  const T = S.targets(ch).filter(p => KONU[p.id]), P = [];
  const kesin = S.exact({ ...ch, pts: ch.pts.filter(p => KONU[p.id]) }, ids, a, b, cok ? 5 * DAY : uzun ? 2 * DAY : DAY / 2);
  for (const id of ids) {
    const hizli = ['sun', 'mercury', 'venus', 'mars'].includes(id), ad = hizli ? .25 : cok ? 4 : uzun ? 2 : .5, n = Math.ceil(gun / ad), L = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) L[i] = S.lon(id, Math.min(b, a + i * ad * DAY));
    const p = [...S.BODIES, ...S.EK].find(x => x.id === id);
    for (const h of T) for (const asp of S.ASPECTS) {
      let v = null, en = 9, enT = 0; const pen = [];
      for (let i = 0; i <= n; i++) {
        const o = Math.abs(Math.abs(S.wrap(L[i] - h.lon)) - asp.a), t = Math.min(b, a + i * ad * DAY);
        if (o <= 1) { if (!v) pen.push(v = { a: t, b: t, once: i === 0 }); v.b = t; v.sonra = i === n; } else v = null;
        if (o < en) { en = o; enT = t; }
      }
      const k = kesin.filter(x => x.p.id === id && x.n.id === h.id && x.asp === asp); if (!pen.length && !k.length) continue;
      if (!pen.length) pen.push({ a: k[0].t, b: k.at(-1).t });
      const yakin = k.length ? 1 : Math.max(.25, .8 - en * .6);
      P.push({ p, h, asp, tur: kapida(id, h.id, asp) ? 'k' : tur(asp), pen, k, en, enT, w: HIZ[id] * (HEDEF[h.id] || 1) * ACW[S.ASPECTS.indexOf(asp)] * yakin * (id === h.id && asp.a % 90 === 0 && !hizli ? 1.5 : 1) });
    }
  }
  P.sort((x, y) => y.w - x.w);
  for (const x of P) {
    const m = OKU[x.p.id][x.tur], ev = S.houseOf(x.h.lon, ch.cusps), t = x.k[0]?.t ?? x.enT;
    Object.assign(x, { anlam: m[0], firsat: m[1], dikkat: m[2], konu: KONU[x.h.id], ev: ['ac', 'mc'].includes(x.h.id) ? 0 : ev, gev: S.houseOf(S.lon(x.p.id, t), ch.cusps) });
  }
  // yoğunluk: kesinleşmelerin ağırlığı
  const N = gun <= 10 ? Math.round(gun) : gun <= 62 ? Math.ceil(gun / 7) : 12, dil = [...Array(N)].map((_, i) => ({ a: a + (b - a) * i / N, b: a + (b - a) * (i + 1) / N, w: 0 }));
  for (const x of P) for (const k of x.k) dil[Math.min(N - 1, Math.floor((k.t - a) / (b - a) * N))].w += x.w;
  // yavaş gezegenlerin evleri
  const evler = yavas.map(id => { const p = [...S.BODIES, ...S.EK].find(x => x.id === id), s = []; for (let i = 0; i <= 60; i++) { const e = S.houseOf(S.lon(id, a + (b - a) * i / 60), ch.cusps); if (s.at(-1) !== e) s.push(e); } return { p, ev: [...new Set(s)] }; });
  const t = P.reduce((r, x) => { r[x.tur] += x.w; return r; }, { k: 0, y: 0, z: 0 });
  return { a, b, gun, P, dil, evler, denge: t, evre: gun <= 800 ? evreler(ch, a, b) : [], dur: gun <= 800 ? duraklar(a, b) : [], ay: gun <= 10 ? ayBurc(a, b) : [] };
}
const kok = (f, x, y) => { let fx = f(x); for (let i = 0; i < 40 && y - x > 3e4; i++) { const m = (x + y) / 2, fm = f(m); if (fx * fm <= 0) y = m; else { x = m; fx = fm; } } return (x + y) / 2; };
/* yeniay, dolunay ve tutulmalar */
function evreler(ch, a, b) {
  const r = [];
  for (const [h, ad] of [[0, 'Yeniay'], [180, 'Dolunay']]) { const f = t => S.wrap(S.lon('moon', t) - S.lon('sun', t) - h); let x = a, fx = f(a); while (x < b) { const y = Math.min(b, x + DAY), fy = f(y); if (fx < 0 && fy >= 0 && fy - fx < 90) { const t = kok(f, x, y), l = S.lon('moon', t); r.push({ t, ad, lon: l, ev: S.houseOf(l, ch.cusps), tut: tutulma(t, h) }); } x = y; fx = fy; } }
  return r.sort((x, y) => x.t - y.t);
}
function tutulma(t, h) {
  const d = new Date(t - 2 * DAY), e = h ? A.SearchLunarEclipse(d) : A.SearchGlobalSolarEclipse(d); if (Math.abs(e.peak.date - t) > DAY) return '';
  return (h ? 'Ay' : 'Güneş') + ' tutulması, ' + { total: 'tam', partial: 'parçalı', annular: 'halkalı', penumbral: 'yarı gölgeli' }[e.kind];
}
/* gezegenlerin geri gitmeye ve ileri dönmeye başladığı anlar */
function duraklar(a, b) {
  const r = []; for (const p of S.BODIES.slice(2)) { const f = t => S.speed(p.id, t); let x = a, fx = f(a); while (x < b) { const y = Math.min(b, x + 2 * DAY), fy = f(y); if (fx * fy < 0) { const t = kok(f, x, y); r.push({ t, p, geri: fy < 0, lon: S.lon(p.id, t) }); } x = y; fx = fy; } }
  return r.sort((x, y) => x.t - y.t);
}
/* haftalık raporda Ay'ın burç geçişleri */
function ayBurc(a, b) {
  const r = [{ t: a, s: Math.floor(S.lon('moon', a) / 30) }]; let x = a; while (x < b) { const y = Math.min(b, x + DAY / 4), s = Math.floor(S.lon('moon', y) / 30); if (s !== r.at(-1).s) { if (y < b) r.push({ t: kok(t => S.wrap(S.lon('moon', t) - s * 30), x, y), s }); } x = y; } return r;
}
