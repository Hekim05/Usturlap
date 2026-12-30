// Doğum haritasını bütün olarak okur: gezegenin gücü, konunun vaadi, açı kalıpları
import * as S from './astro.js';
import * as M from './metin.js';
import { cift, KOSEDE } from './cift.js';
const Y12 = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
const burc = l => Math.floor(S.mod(l) / 30), govde = id => S.BODIES.some(b => b.id === id), kucuk = s => s ? s[0].toLocaleLowerCase('tr') + s.slice(1) : '';
export const yonettigi = (ch, id) => ch.cusps.map((c, i) => Y12[burc(c)] === id ? i + 1 : 0).filter(Boolean);
export const dogumAcisi = (ch, a, b) => ch.asp.find(x => (x.a.id === a && x.b.id === b) || (x.a.id === b && x.b.id === a));
const soz = x => { const c = cift(x.a.id, x.b.id); return c ? kucuk(x.asp.a === 0 ? c[0] : x.asp.k === 'y' ? c[1] || c[0] : c[2] || c[0]) : ''; };
/* burçtaki yerin sade anlatımı: tanım + o gezegen için anlamı */
const TANIM = { ev: 'kendi burcunda, yani evinde: kimseden izin almadan, rahatça çalışır', yuce: 'yücelir. Yücelme, gezegenin o burçta el üstünde tutulan bir konuk gibi en iyi yanını göstermesi demektir', zarar: 'kendi burcunun tam karşısındadır. Bu, yabancı bir evde çalışmaya benzer: işini görür ama yolu uzar', dusus: 'düşüştedir. Yetenek yok demek değildir; hak ettiği saygıyı daha zor görür demektir' };
const YERI = {
  sun: { ev: 'kendine güvenin doğal, varlığın fark edilir', yuce: 'başlatma cesaretin ve öncülüğün güçlüdür', zarar: 'kendini topluluk içinde ararsın, öne çıkmak emek ister', dusus: 'başkasını hoş tutmak için kendi isteğini geri çekebilirsin' },
  moon: { ev: 'duyguların derin ve koruyucudur, sezgin seni yanıltmaz', yuce: 'duyguların durgun ve güvenlidir, zor günde sarsılmazsın', zarar: 'duygunu göstermek yerine görevle örtersin', dusus: 'duyguyu çok yoğun yaşar, kolay bırakamazsın' },
  mercury: { ev: 'aklın hızlı ve pratik, anlatımın açıktır', yuce: 'ayrıntıyı görür, işi düzene sokarsın', zarar: 'bütünü görürsün ama ayrıntı elinden kayabilir', dusus: 'sezgiyle düşünürsün; veriyi yazıya dökmezsen dağılır' },
  venus: { ev: 'sevgide ve güzellikte ölçüyü bilirsin, insanlar yanında rahat eder', yuce: 'karşılıksız sevebilir, gönül alırsın', zarar: 'sevgide ya hep ya hiç dersin; uzlaşmak emek ister', dusus: 'sevdiğini eleştirerek gösterirsin, değer verdiğin kişi bunu yanlış anlayabilir' },
  mars: { ev: 'harekete geçmekte ve sonuç almakta güçlüsün', yuce: 'gücünü planlı kullanır, hedefe sabırla yürürsün', zarar: 'doğrudan çıkış yerine beklersin, kızgınlık içinde birikir', dusus: 'öfkeni göstermez, dolaylı yoldan savaşırsın' },
  jupiter: { ev: 'inancın ve iyimserliğin sana gerçekten kapı açar', yuce: 'koruyan ve büyüten yanın güçlüdür; verdiğin sana döner', zarar: 'büyük resmi ararken küçük ayrıntılarda oyalanabilirsin', dusus: 'umut etmeye izin vermezsin; büyümek için önce kanıt istersin' },
  saturn: { ev: 'sabır, disiplin ve sorumluluk en sağlam yanındır', yuce: 'sorumluluğu adaletle taşırsın; aceleyle değil, sabırla kurduğun şey kalıcı olur ve sana saygı getirir', zarar: 'sınır koymak ve yükü paylaşmak sana ağır gelir', dusus: 'sabretmek zordur; aceleyle başlar, kuralla çatışırsın' },
  uranus: { ev: 'özgün ve yenilikçi yanın serbestçe çalışır', zarar: 'yenilik isteğin gururla ya da alışkanlıkla çekişir' }, neptune: { ev: 'hayal gücün ve sezgin çok açıktır', zarar: 'hayalini gerçek ayrıntılara uydurmak emek ister' }, pluto: { ev: 'derine inme ve yenilenme gücün yüksektir', zarar: 'bırakmak ve değişmek sana zor gelir' },
};
export const ACIK = { 0: 'yan yanalar, etkileri birleşir', 60: '60 derece, fırsat açısı', 90: '90 derece, sürtünme açısı', 120: '120 derece, kolay akan açı', 180: '180 derece, karşı karşıya gelip çekişirler' };
/* gezegen burcunda özel bir yerdeyse: ev, yüceleme, zarar, düşüş */
export const yerDurum = p => { const s = burc(p.lon), y = M.YON[p.id] || [], u = M.YUC[p.id]; return y.includes(s) ? 'ev' : u === s ? 'yuce' : y.includes((s + 6) % 12) ? 'zarar' : u !== undefined && (u + 6) % 12 === s ? 'dusus' : ''; };
export const yerSozu = p => { const d = yerDurum(p); return d ? yeri(p, d) + '.' : ''; };
const yeri = (p, d) => `${p.ad} ${M.DE[burc(p.lon)]} ${TANIM[d]}. Sende karşılığı: ${YERI[p.id][d]}`;
/* gezegenin gücü: burçtaki yeri, evi ve açıları. Döner: puan ve nedenleri [katkı, cümle] */
export function guc(ch, id) {
  const p = ch.pts.find(q => q.id === id), s = burc(p.lon), n = [], ek = (w, t, e) => n.push([w, t, e]);
  const yon = M.YON[id] || [], yuc = M.YUC[id];
  if (yon.includes(s)) ek(2, yeri(p, 'ev'), { id, d: 'ev' }); else if (yuc === s) ek(1.5, yeri(p, 'yuce'), { id, d: 'yuce' });
  else if (yon.includes((s + 6) % 12)) ek(-1.5, yeri(p, 'zarar'), { id, d: 'zarar' }); else if (yuc !== undefined && (yuc + 6) % 12 === s) ek(-1.5, yeri(p, 'dusus'), { id, d: 'dusus' });
  if ([1, 4, 7, 10].includes(p.ev)) ek(.7, `${p.ad} ${p.ev}. evde, yani haritanın dört köşesinden birinde. Köşeler en görünür yerlerdir; bu gezegenin etkisi hayatında açıkça hissedilir`); else if ([3, 6, 9, 12].includes(p.ev)) n.push([-.4, '']);
  for (const x of ch.asp) { if (x.a.id !== id && x.b.id !== id) continue; const o = x.a.id === id ? x.b : x.a; if (!govde(o.id)) continue;
    const iyi = ['jupiter', 'venus'].includes(o.id), agir = ['saturn', 'mars', 'uranus', 'neptune', 'pluto'].includes(o.id), t = x.asp.a === 0 ? (iyi ? 1 : agir ? -.4 : .3) : x.asp.k === 'y' ? (iyi ? 1 : .5) : iyi ? -.25 : agir ? -.9 : -.4;
    ek(t * (1 - x.orb / 12), `${x.a.ad} ile ${x.b.ad} arasında ${x.asp.ad} var (${ACIK[x.asp.a]}): ${soz(x)}`, { id, o: o.id, asp: x, kotu: t < 0 }); }
  return { p, puan: n.reduce((t, x) => t + x[0], 0), n };
}
/* konunun doğum haritasındaki vaadi. duzey: 2 güçlü, 1 iki yönlü, 0 emekle */
const DOGA = { venus: 1, jupiter: 1.2, sun: .6, moon: .3, mercury: .2, mars: -.6, saturn: -.6, uranus: -.4, neptune: -.5, pluto: -.5 }, ESIK = [-.37, 1.06] /* 500 rastgele haritada üçte birlik sınırlar */;
export function vaat(ch, k) {
  const yid = Y12[burc(ch.cusps[k.ana - 1])], y = guc(ch, yid), kar = Y12[k.ana - 1], c = kar !== yid && guc(ch, kar); // evin doğal yöneticisi: aynı ev her soruda aynı sözü verir
  const ic = ch.pts.filter(p => p.ev === k.ana && govde(p.id)), n = [...y.n, ...(c ? c.n.map(([w, t, e]) => [w * .5, t, e]) : []), ...ic.map(p => [DOGA[p.id], `${p.ad} bu evin içinde: ${kucuk(M.KISA[p.id])} konuya doğrudan karışır`])];
  const puan = n.reduce((t, x) => t + x[0], 0), en = f => n.filter(x => x[1] && f(x[0])).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]))[0];
  return { yon: y.p, puan, duzey: puan >= ESIK[1] ? 2 : puan <= ESIK[0] ? 0 : 1, arti: en(w => w > .3), eksi: en(w => w < -.3), ic };
}
/* T-kare, büyük üçgen, gezegen kümesi */
export function kalip(ch) {
  const P = ch.pts.filter(p => govde(p.id)), v = (a, b, d) => { const x = dogumAcisi(ch, a.id, b.id); return x && x.asp.a === d ? x : null; }, kis = l => l.filter(p => ['sun', 'moon', 'mercury', 'venus', 'mars'].includes(p.id)).length, t = [], u = [];
  P.forEach((a, i) => P.forEach((b, j) => { if (j <= i) return; const kar = v(a, b, 180), uc = v(a, b, 120); P.forEach((c, k) => { if (c === a || c === b) return; if (kar && v(a, c, 90) && v(b, c, 90)) t.push({ tepe: c, uc: [a, b], w: kis([a, b, c]) + (['sun', 'moon'].includes(c.id) ? .5 : 0) }); if (uc && k > j && v(a, c, 120) && v(b, c, 120)) u.push({ l: [a, b, c], w: kis([a, b, c]) }); }); }));
  const g = {}; P.forEach(p => (g[burc(p.lon)] ??= []).push(p)); const kume = Object.entries(g).filter(x => x[1].length >= 3 && kis(x[1]) >= 2).sort((a, b) => b[1].length - a[1].length)[0];
  const ilk = l => l.filter(x => x.w >= 1).sort((a, b) => b.w - a.w)[0]; return { tkare: ilk(t), ucgen: ilk(u), kume: kume && { burc: +kume[0], l: kume[1] } };
}
export { KOSEDE };
