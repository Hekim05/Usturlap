// Yaşam alanları: para, iş, ilişkiler, aile. Transitlerin destek ve emek payını ayrı ayrı ölçer; tek bir "iyi/kötü" puanı vermez.
import * as S from './astro.js';
const DAY = 864e5, YIL = 365.25 * DAY;
/* ev: hangi doğum evleri, gez: hangi noktalar konunun göstergesi (geleneksel eşleştirme), ana: yöneticisine bakılan ev */
export const ALAN = [
  { id: 'para', ad: 'Para', kisa: 'Para', ana: 2, ev: { 2: 1, 8: .7 }, gez: { venus: .7, jupiter: .6 }, renk: '#f3e3a8',
    m: { d: 'Kazanç, kaynak ve değer konularında akış öne çıkıyor.', z: 'Kaynaklar ve harcama konusunda daha dikkatli bir tutum isteyen bir dönem okunuyor.', c: 'Para konularında hem açılım hem sıkışma bir arada görünüyor.', s: 'Para konularında belirgin bir hareket görünmüyor, düzen sürüyor.' }, f: 'bütçeyi gözden geçirmek, emeğinin karşılığını konuşmak', k: 'aceleyle büyük harcama ya da taahhüt' },
  { id: 'is', ad: 'İş', kisa: 'İş', ana: 10, ev: { 10: 1, 6: .7 }, gez: { mc: 1.1, saturn: .6, sun: .4 }, renk: '#a9bdf5',
    m: { d: 'İşte görünürlük ve ilerleme kolaylaşıyor.', z: 'İşte yük, beklenti ya da yön sorgulaması artıyor.', c: 'İşte hem ilerleme hem baskı var; öncelik seçmek belirleyici.', s: 'İşte olağan akış sürüyor, büyük bir vurgu yok.' }, f: 'yarım kalanı bitirmek, sorumluluğu netleştirmek', k: 'her işi üstlenmek, yetkiyle inatlaşmak' },
  { id: 'iliski', ad: 'İlişkiler', kisa: 'İlişki', ana: 7, ev: { 7: 1, 5: .5 }, gez: { venus: .9, ac: .5, mars: .4 }, renk: '#ffb3b0',
    m: { d: 'Yakın ilişkilerde uyum ve paylaşım kolaylaşıyor.', z: 'Yakın ilişkilerde beklenti farkları ve sınırlar gündeme geliyor.', c: 'İlişkilerde hem yakınlaşma hem gerilim var; açık konuşmak fark yaratır.', s: 'İlişkilerde sakin bir seyir okunuyor.' }, f: 'dinlemek, takdiri söylemek', k: 'varsaymak, eski konuyu büyütmek' },
  { id: 'aile', ad: 'Aile', kisa: 'Aile', ana: 4, ev: { 4: 1, 5: .3 }, gez: { moon: 1, mc: .4 }, renk: '#a9e6cf',
    m: { d: 'Ev ve ailede yakınlık ve düzen duygusu güçleniyor.', z: 'Ev ve ailede sorumluluk ya da duygusal yük artabiliyor.', c: 'Ailede hem destek hem yük bir arada; işi paylaşmak önemli.', s: 'Ev ve aile konularında durağan bir dönem okunuyor.' }, f: 'birlikte vakit ayırmak, işi bölüşmek', k: 'her şeyi tek başına taşımak' },
];
const YONET = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
const HIZ = { sun: 3, mercury: 2, venus: 2.4, mars: 4.5, jupiter: 7, saturn: 9, uranus: 9, neptune: 8.5, pluto: 9.5 }, ACW = [1.25, .6, 1.05, .8, 1.05], ORB = 3;
/* kavuşumda gezegenin geleneksel doğası: destek payı */
const KAV = { sun: .7, mercury: .5, venus: 1, mars: .2, jupiter: 1, saturn: .15, uranus: .4, neptune: .45, pluto: .2 };
export const kume = gun => gun > 1100 ? 'uzun' : gun > 62 ? 'orta' : 'kisa';
const YV = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'], KUME = { uzun: YV, orta: ['mars', ...YV], kisa: ['sun', 'mercury', 'venus', 'mars', ...YV] };

export function alanlar(ch, L = ALAN) { // L: dört ana alan ya da yazılan konu ipuçları
  const T = S.targets(ch).filter(p => HIZ[p.id] || ['moon', 'ac', 'mc'].includes(p.id)), yon = L.map(a => YONET[Math.floor(S.mod(ch.cusps[a.ana - 1]) / 30)]);
  const ilgi = T.map(p => L.map((a, i) => Math.min(1.6, (a.gez[p.id] || 0) + (['ac', 'mc'].includes(p.id) ? 0 : a.ev[p.ev] || 0) + (yon[i] === p.id ? .8 : 0))));
  function ham(t, k, not) { // not: her katkıyı bildirir, tepe noktasının nedenini bulmak için
    const r = L.map(() => [0, 0]);
    for (const id of KUME[k]) { const l = S.lon(id, t), ev = S.houseOf(l, ch.cusps);
      T.forEach((p, j) => { const d = Math.abs(S.wrap(l - p.lon)); for (let q = 0; q < 5; q++) { const o = Math.abs(d - S.ASPECTS[q].a); if (o >= ORB) continue; const w = HIZ[id] * ACW[q] * (1 - o / ORB), u = q === 0 ? KAV[id] : S.ASPECTS[q].k === 'y' ? 1 : 0; L.forEach((a, i) => { const v = w * ilgi[j][i] * (a.ana === ev ? 1.25 : 1); r[i][0] += v * u; r[i][1] += v * (1 - u); if (not && v) not(i, id, p, S.ASPECTS[q], v * u, v * (1 - u)); }); } }); }
    return r;
  }
  const olc = {}; /* 100: bu haritanın 84 yıllık seyrinde en yoğun %5'lik düzey */
  const olcek = k => olc[k] ??= (() => { const h = [...Array(300)].map((_, i) => ham(ch.t + (i + .5) * 84 * YIL / 300, k)); return L.map((_, i) => h.flatMap(x => x[i]).sort((a, b) => a - b)[Math.floor(600 * .95)] || 1); })();
  const ref = {}, dl = new Map(), bel = new Map(); /* ızgara noktaları saklanır, oynatırken yalnızca yeni noktalar hesaplanır */
  const an = (t, k) => { const c = k + t; let v = bel.get(c); if (!v) { const m = olcek(k); v = ham(t, k).map((x, i) => x.map(y => y / m[i] * 100)); if (bel.size > 4000) bel.clear(); bel.set(c, v); } return v; };
  const zemin = L.map((a, i) => { const s = Math.floor(S.mod(ch.cusps[a.ana - 1]) / 30), y = ch.pts.find(p => p.id === yon[i]); return { burc: s, y, icinde: ch.pts.filter(p => p.ev === a.ana && S.BODIES.some(b => b.id === p.id)) }; });
  return {
    an, zemin, ilgi: (id, i) => ilgi[T.findIndex(p => p.id === id)]?.[i] || 0,
    /* bir takvim diliminin değeri: her alan için [destek, emek], kendi ömrünün olağanına göre 0-100 yüzdelik */
    ort(q, gun) {
      const k = kume(gun), c = k + q.a + q.tip; let v = dl.get(c); if (v) return v;
      const h = (a, b, n) => { const r = L.map(() => [0, 0]); for (let i = 0; i < n; i++) an(a + (b - a) * (i + .5) / n, k).forEach((x, j) => { r[j][0] += x[0] / n; r[j][1] += x[1] / n; }); return r; };
      const R = ref[k + q.tip] ??= (() => { const l = [...Array(240)].map((_, i) => { const a = ch.t + (i + .5) * 84 * YIL / 240; return h(a, a + q.b - q.a, q.tip === 'gun' ? 1 : 4); }); return L.map((_, j) => [0, 1].map(y => l.map(x => x[j][y]).sort((a, b) => a - b))); })();
      const p = (l, x) => { let a = 0, b = 0; for (const y of l) { if (y < x) a++; if (y <= x) b++; } return Math.round((a + b) / 2 / l.length * 100); };
      v = h(q.a, q.b, q.n).map((x, j) => [p(R[j][0], x[0]), p(R[j][1], x[1])]); dl.set(c, v); return v;
    },
    /* t anında i alanını en çok besleyen transitler; y: 0 destek, 1 emek */
    neden(t, gun, i, y, n = 2) { const l = []; ham(t, kume(gun), (j, id, p, asp, d, z) => { if (j === i && [d, z][y] > .5) l.push({ v: [d, z][y], id, ad: `${S.BODIES.find(b => b.id === id).ad} ${asp.ad} ${p.ad}` }); }); return l.sort((a, b) => b.v - a.v).slice(0, n); },
    yon: (id, asp) => asp.a === 0 ? (KAV[id] >= .5 ? 0 : 1) : asp.k === 'y' ? 0 : 1,
    /* a..b arasında n noktalı seri */
    seri(a, b, n = 60) { const k = kume((b - a) / DAY), t = [...Array(n + 1)].map((_, i) => a + (b - a) * i / n), v = t.map(x => an(x, k)); const kes = x => Math.min(100, x); return L.map((_, i) => { const D = v.map(x => x[i][0]), Z = v.map(x => x[i][1]), d = D.map(kes), z = Z.map(kes), o = x => Math.round(x.reduce((p, q) => p + q, 0) / x.length), e = x => t[x.indexOf(Math.max(...x))]; return { t, d, z, od: o(d), oz: o(z), td: e(D), tz: e(Z), md: Math.round(Math.max(...d)), mz: Math.round(Math.max(...z)) }; }); },
  };
}
/* tek kelimelik durum. d ve z, kişinin kendi ömür boyu dağılımındaki yüzdelik konumudur (50 = olağan); eşikler iki yön için aynıdır */
export const DURUM = { D: ['Çok akıcı', '#1fcdb5', 'Çok akıcı'], d: ['Akıcı', '#8be8db', 'Akıcı'], s: ['Sakin', '#a3acc4', 'Sakin'], c: ['Hareketli', '#f3c969', 'Hareketli'], z: ['Emek isteyen', '#c3aefc', 'Emek ister'], Z: ['Yoğun emek', '#8f63f2', 'Yoğun emek'] };
export const durum = (d, z) => d < 35 && z < 35 ? 's' : d > z + 20 ? (d >= 90 ? 'D' : 'd') : z > d + 20 ? (z >= 90 ? 'Z' : 'z') : 'c';
/* t anını içeren takvim dilimi: dönem uzadıkça gün, hafta, ay, üç ay, yıl */
export function dilim(t, gun) {
  const d = new Date(t), y = d.getFullYear(), m = d.getMonth(), g = d.getDate();
  if (gun <= 36) return { a: +new Date(y, m, g), b: +new Date(y, m, g + 1), tip: 'gun', n: 2 };
  if (gun <= 130) { const p = g - (d.getDay() + 6) % 7; return { a: +new Date(y, m, p), b: +new Date(y, m, p + 7), tip: 'hafta', n: 7 }; }
  if (gun <= 800) return { a: +new Date(y, m, 1), b: +new Date(y, m + 1, 1), tip: 'ay', n: 10 };
  if (gun <= 1830) { const q = m - m % 3; return { a: +new Date(y, q, 1), b: +new Date(y, q + 3, 1), tip: 'ceyrek', n: 15 }; }
  return { a: +new Date(y, 0, 1), b: +new Date(y + 1, 0, 1), tip: 'yil', n: 24 };
}

/* Niyet şiddeti: [a, b] aralığını ömür boyunca aynı uzunluktaki dönemlerle karşılaştırır, 0-100 yüzdelik döner.
   il(p): doğum noktasının soruyla ilgisi, agir(id): gezegenin niyetteki ağırlığı, uy(id, asp): açı türü niyete uyuyor mu */
const IZ = new Map(); // gezegen konumları ömür boyu bir kez hesaplanır
function izAl(ch, id, ad) { const c = ch.t + id + ad; let v = IZ.get(c); if (!v) { const n = Math.ceil(86 * YIL / (ad * DAY)); v = new Float64Array(n + 2); let o = S.lon(id, ch.t); v[0] = o; for (let i = 1; i < n + 2; i++) { o += S.wrap(S.lon(id, ch.t + i * ad * DAY) - o); v[i] = o; } if (IZ.size > 40) IZ.clear(); IZ.set(c, v); } return v; }
export function siddet(ch, a, b, il, agir, uy) {
  const uzun = (b - a) / DAY > 62, ids = (uzun ? KUME.orta : KUME.kisa).filter(id => agir(id) > 0), T = S.targets(ch).map(p => [p.lon, il(p)]).filter(x => x[1] > 0), ADIM = { sun: 5, mercury: 2, venus: 4, mars: 6 }, son = ch.t + 85 * YIL;
  const kur = ids.map(id => ({ id, ad: ADIM[id] || 20, w: HIZ[id] * agir(id), A: S.ASPECTS.map((q, i) => [q.a, uy(id, q) ? ACW[i] : 0]).filter(x => x[1]) })).filter(k => k.A.length), dis = a < ch.t || b > son;
  const kon = (k, t) => { if (dis) return S.lon(k.id, t); const v = izAl(ch, k.id, k.ad), x = (t - ch.t) / (k.ad * DAY), i = Math.floor(x); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  const puan = (p, q, f) => { const n = Math.max(6, Math.min(90, Math.round((q - p) / DAY / (uzun ? 6 : 1)))); let s = 0; for (let i = 0; i < n; i++) { const t = p + (q - p) * (i + .5) / n; for (const k of kur) { const l = f(k, t); for (const [h, g] of T) { const d = Math.abs(S.wrap(l - h)); for (const [ac, w] of k.A) { const o = Math.abs(d - ac); if (o < 2) s += k.w * w * g * (1 - o / 2); } } } } return s / n; };
  const sure = Math.min(b - a, 20 * YIL), iz = (k, t) => { const v = izAl(ch, k.id, k.ad), x = (t - ch.t) / (k.ad * DAY), i = Math.floor(x); return v[i] + (v[i + 1] - v[i]) * (x - i); }, M = 160, ben = puan(a, b, kon); let alt = 0;
  for (let i = 0; i < M; i++) { const p = ch.t + (85 * YIL - sure) * (i + .5) / M, v = puan(p, p + sure, iz); if (v < ben) alt++; else if (v === ben) alt += .5; } return Math.round(alt / M * 100);
}
