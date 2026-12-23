// Usturlap hesap motoru. Gezegen konumları: astronomy-engine (VSOP87 tabanlı, görünür, yer merkezli, tropikal).
import { T0, ADIM, VERI } from './asteroit.js';
import { YILDIZ } from './yildiz.js';
import { H0, HAD, HEL } from './helyo.js';
const A = globalThis.Astronomy;
const D = Math.PI / 180, DAY = 864e5;
export const mod = (x, m = 360) => ((x % m) + m) % m;
export const wrap = x => mod(x + 180) - 180;
const sin = x => Math.sin(x * D), cos = x => Math.cos(x * D), tan = x => Math.tan(x * D);
const atan2 = (y, x) => mod(Math.atan2(y, x) / D), asin = x => Math.asin(x) / D;

export const BODIES = [
  { id: 'sun', en: 'Sun', ad: 'Güneş', g: '☉', c: '#ffb23f' },
  { id: 'moon', en: 'Moon', ad: 'Ay', g: '☽', c: '#e8ecf5' },
  { id: 'mercury', en: 'Mercury', ad: 'Merkür', g: '☿', c: '#d8b89c' },
  { id: 'venus', en: 'Venus', ad: 'Venüs', g: '♀', c: '#ffb3b0' },
  { id: 'mars', en: 'Mars', ad: 'Mars', g: '♂', c: '#ff6a48' },
  { id: 'jupiter', en: 'Jupiter', ad: 'Jüpiter', g: '♃', c: '#f3b98a' },
  { id: 'saturn', en: 'Saturn', ad: 'Satürn', g: '♄', c: '#ecd9a6' },
  { id: 'uranus', en: 'Uranus', ad: 'Uranüs', g: '♅', c: '#7fe3df' },
  { id: 'neptune', en: 'Neptune', ad: 'Neptün', g: '♆', c: '#6d9dff' },
  { id: 'pluto', en: 'Pluto', ad: 'Plüton', g: '♇', c: '#d9a08c' },
];
export const NODE = { id: 'node', ad: 'Kuzey Düğüm', g: '☊', c: '#c9d3ea' };
export const EK = [
  { id: 'chiron', ek: 'chiron', ad: 'Chiron', g: '⚷', c: '#a9e6cf' },
  { id: 'lilith', ek: 'lilith', ad: 'Lilith', g: '⚸', c: '#e58bb0' },
  { id: 'ceres', ek: 'ast', ad: 'Ceres', g: '⚳', c: '#d5dae6' },
  { id: 'pallas', ek: 'ast', ad: 'Pallas', g: '⚴', c: '#a9bdf5' },
  { id: 'juno', ek: 'ast', ad: 'Juno', g: '⚵', c: '#f5b795' },
  { id: 'vesta', ek: 'ast', ad: 'Vesta', g: '⚶', c: '#f3e3a8' },
];
export const ekler = ek => EK.filter(e => ek?.[e.ek]);
const YUMUSAK = ['lilith', 'ceres', 'pallas', 'juno', 'vesta'];
/* Lilith ve asteroitlerde yalnızca kavuşum ve karşıt sayılır */
const gecer = (a, b, asp) => asp.a % 180 === 0 || !(YUMUSAK.includes(a) || YUMUSAK.includes(b));
const KOD = {};
/* 10 günlük tablodan 6 noktalı Lagrange ara değerlemesi */
function tablo(id, t) {
  const b = KOD[id] ??= Uint8Array.from(atob(VERI[id]), c => c.charCodeAt(0)), N = b.length / 3, x = (t - T0) / ADIM, i0 = Math.max(0, Math.min(N - 6, Math.floor(x) - 2));
  const v = k => (b[3 * k] * 65536 + b[3 * k + 1] * 256 + b[3 * k + 2]) * 360 / 16777216, r = v(i0); let s = 0;
  for (let i = 0; i < 6; i++) { let w = wrap(v(i0 + i) - r); for (let j = 0; j < 6; j++) if (j !== i) w *= (x - i0 - j) / (i - j); s += w; }
  return mod(r + s);
}
export const SIGNS = ['Koç', 'Boğa', 'İkizler', 'Yengeç', 'Aslan', 'Başak', 'Terazi', 'Akrep', 'Yay', 'Oğlak', 'Kova', 'Balık'];
export const SG = [...'♈♉♊♋♌♍♎♏♐♑♒♓'];
export const ASPECTS = [
  { a: 0, ad: 'kavuşum', g: '☌', k: 'n', orb: 8 }, { a: 60, ad: 'altmışlık', g: '✶', k: 'y', orb: 5 },
  { a: 90, ad: 'kare', g: '□', k: 'z', orb: 7 }, { a: 120, ad: 'üçgen', g: '△', k: 'y', orb: 7 },
  { a: 180, ad: 'karşıt', g: '☍', k: 'z', orb: 8 },
];

/* Ekliptik boylam (derece). t: ms */
export function lon(id, t) {
  if (id === 'node') { const T = (t / DAY + 2440587.5 - 2451545) / 36525; return mod(125.0445479 - 1934.1362891 * T + .0020754 * T * T); }
  if (id === 'lilith') { // ortalama Ay evcinin (apoje) ekliptiğe izdüşümü
    const T = (t / DAY + 2440587.5 - 2451545) / 36525, n = lon('node', t), w = mod(263.3532465 + 4069.0137287 * T - .01032 * T * T - n); return mod(n + atan2(sin(w) * cos(5.1454), cos(w)));
  }
  if (VERI[id]) return tablo(id, t);
  const time = A.MakeTime(new Date(t)), b = BODIES.find(x => x.id === id);
  const v = A.RotateVector(A.Rotation_EQJ_ECT(time), A.GeoVector(b.en, time, true));
  return atan2(v.y, v.x);
}
// Güneş'in tepede olduğu nokta (coğrafi enlem ve boylam)
export function gunesYer(t) { const l = lon('sun', t) * D, e = 23.4386 * D; return { lat: Math.asin(Math.sin(l) * Math.sin(e)) / D, lng: wrap(Math.atan2(Math.sin(l) * Math.cos(e), Math.cos(l)) / D - globalThis.Astronomy.SiderealTime(new Date(t)) * 15) }; }
export const gunesBoy = (t, lat, lng) => { const g = gunesYer(t); return Math.asin(Math.sin(lat * D) * Math.sin(g.lat * D) + Math.cos(lat * D) * Math.cos(g.lat * D) * Math.cos((lng - g.lng) * D)) / D; };
/* Jüpiter ve Satürn'ün kendi çerçevesinde (y: kuzey kutbu) Güneş ve Dünya yönü, dönüş açısı, Dünya'dan görülen eğim */
export function gezYon(id, t) {
  const ad = id === 'jupiter' ? 'Jupiter' : 'Saturn', T1 = A.MakeTime(new Date(t)), r = A.RotationAxis(ad, T1), v = o => [o.x, o.y, o.z], bir = a => { const l = Math.hypot(...a); return a.map(x => x / l); }, ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], ca = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const Y = bir(v(r.north)), X = bir(ca([0, 0, 1], Y)), Z = ca(X, Y), c = a => { const b = bir(a.map(x => -x)); return [ic(b, X), ic(b, Y), ic(b, Z)]; }, gunes = c(v(A.HelioVector(ad, T1))), dunya = c(v(A.GeoVector(ad, T1, true)));
  return { gunes, dunya, don: mod(r.spin), egim: Math.asin(dunya[1]) / D };
}
export const speed = (id, t) => wrap(lon(id, t + DAY / 4) - lon(id, t - DAY / 4)) * 2;
const HKOD = {};
function helyo(id, t) { // Chiron ve asteroitler: 40 günlük tablodan 6 noktalı ara değerleme
  const b = HKOD[id] ??= Uint8Array.from(atob(HEL[id]), c => c.charCodeAt(0)), N = b.length / 5, x = (t - H0) / HAD, i0 = Math.max(0, Math.min(N - 6, Math.floor(x) - 2)), L = k => (b[5 * k] * 65536 + b[5 * k + 1] * 256 + b[5 * k + 2]) * 360 / 16777216, R = k => (b[5 * k + 3] * 256 + b[5 * k + 4]) / 3000, l0 = L(i0); let l = 0, r = 0;
  for (let i = 0; i < 6; i++) { let w = 1; for (let j = 0; j < 6; j++) if (j !== i) w *= (x - i0 - j) / (i - j); l += w * wrap(L(i0 + i) - l0); r += w * R(i0 + i); } return { lon: mod(l0 + l), r };
}
/* t anından sonraki (ya da t'yi içeren) geri gidiş dönemi */
export function retro(id, t) {
  const ad = (id === 'mercury' ? 1 : 3) * DAY, f = x => speed(id, x), kok = (a, b) => { let fa = f(a); for (let i = 0; i < 30 && b - a > 6e4; i++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  let x = t; if (f(x) < 0) { while (f(x - ad) < 0) x -= ad; x -= ad; } else while (f(x + ad) >= 0) x += ad; const a = kok(x, x + ad); x += ad; while (f(x) < 0) x += ad; return { a, b: kok(x - ad, x) };
}
export function helio(id, t) {
  if (HEL[id]) return helyo(id, t);
  const time = A.MakeTime(new Date(t)), en = id === 'earth' ? 'Earth' : BODIES.find(x => x.id === id).en;
  const v = A.RotateVector(A.Rotation_EQJ_ECT(time), A.HelioVector(en, time));
  return { lon: atan2(v.y, v.x), r: Math.hypot(v.x, v.y, v.z) };
}

/* Yükselen, tepe noktası ve ev başlangıçları */
export function houses(t, lat, lng, sys = 'P') {
  const time = A.MakeTime(new Date(t));
  const pole = A.RotateVector(A.Rotation_ECT_EQD(time), new A.Vector(0, 0, 1, time));
  const eps = Math.acos(pole.z) / D, ramc = mod(A.SiderealTime(time) * 15 + lng);
  const mc = atan2(sin(ramc), cos(ramc) * cos(eps));
  const ac = atan2(cos(ramc), -(sin(ramc) * cos(eps) + tan(lat) * sin(eps)));
  let c = [], used = sys;
  if (sys === 'P') {
    const q = (h, f) => {
      let l = atan2(sin(ramc + h), cos(ramc + h) * cos(eps));
      for (let i = 0; i < 60; i++) {
        const x = tan(lat) * tan(asin(sin(eps) * sin(l))); if (Math.abs(x) >= 1) return NaN;
        const ra = ramc + h + asin(x) * f, n = atan2(sin(ra), cos(ra) * cos(eps)), d = Math.abs(wrap(n - l)); l = n; if (d < 1e-7) break;
      } return l;
    };
    const h11 = q(30, 1 / 3), h12 = q(60, 2 / 3), h2 = q(120, 2 / 3), h3 = q(150, 1 / 3);
    if ([h11, h12, h2, h3].some(isNaN)) used = 'E';
    else c = [ac, h2, h3, mc + 180, h11 + 180, h12 + 180, ac + 180, h2 + 180, h3 + 180, mc, h11, h12].map(x => mod(x));
  }
  if (used === 'E') c = [...Array(12)].map((_, i) => mod(ac + 30 * i));
  if (used === 'W') c = [...Array(12)].map((_, i) => mod(Math.floor(ac / 30) * 30 + 30 * i));
  return { ac, mc, cusps: c, used };
}
export const houseOf = (l, c) => { for (let i = 0; i < 12; i++) if (mod(l - c[i]) < mod(c[(i + 1) % 12] - c[i])) return i + 1; return 1; };

export function chart(t, lat, lng, sys, ek) {
  const h = houses(t, lat, lng, sys);
  const pts = [...BODIES, NODE, ...ekler(ek)].map(b => { const l = lon(b.id, t), v = speed(b.id, t); return { ...b, lon: l, v, rx: v < 0 && b.id !== 'node' && b.id !== 'lilith', ev: houseOf(l, h.cusps) }; });
  return { t, ...h, pts };
}
export function aspectOf(a, b, orbs) {
  const d = Math.abs(wrap(a - b));
  for (const x of ASPECTS) { const o = d - x.a; if (Math.abs(o) <= (orbs ?? x.orb)) return { asp: x, orb: Math.abs(o) }; }
  return null;
}
export function natalAspects(ch) {
  const r = [], p = [...ch.pts, { id: 'ac', ad: 'Yükselen', g: 'AC', lon: ch.ac }, { id: 'mc', ad: 'Tepe noktası', g: 'MC', lon: ch.mc }];
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
    if (p[i].id === 'ac' && p[j].id === 'mc') continue;
    const kucuk = EK.some(e => e.id === p[i].id || e.id === p[j].id), x = aspectOf(p[i].lon, p[j].lon, kucuk ? 2 : undefined); if (x && gecer(p[i].id, p[j].id, x.asp)) r.push({ a: p[i], b: p[j], ...x });
  }
  return r.sort((a, b) => a.orb - b.orb);
}
export const targets = ch => [...ch.pts.filter(p => p.id !== 'node'), { id: 'ac', ad: 'Yükselen', g: 'AC', lon: ch.ac }, { id: 'mc', ad: 'Tepe noktası', g: 'MC', lon: ch.mc }];

/* t anında doğum haritasına yapılan transit açılar */
export function transits(ch, t, orb, ek) {
  const r = [];
  for (const b of [...BODIES, ...ekler(ek)]) {
    const l = lon(b.id, t), l2 = lon(b.id, t + DAY / 24);
    for (const n of targets(ch)) { const x = aspectOf(l, n.lon, orb); if (x && gecer(b.id, n.id, x.asp)) r.push({ p: b, n, ...x, yak: Math.abs(Math.abs(wrap(l2 - n.lon)) - x.asp.a) < x.orb }); }
  }
  return r.sort((a, b) => a.orb - b.orb);
}
/* [t0,t1] aralığında kesinleşen transitler */
const OFF = [[0, 0], [60, 1], [300, 1], [90, 2], [270, 2], [120, 3], [240, 3], [180, 4]];
export function exact(ch, ids, t0, t1, step, filter) {
  const out = [], T = targets(ch);
  for (const id of ids) {
    const b = [...BODIES, ...EK].find(x => x.id === id), n = Math.ceil((t1 - t0) / step), L = new Float64Array(n + 1);
    for (let i = 0; i <= n; i++) L[i] = lon(id, t0 + i * step);
    for (const p of T) for (const [o, k] of OFF) {
      const asp = ASPECTS[k]; if (!gecer(id, p.id, asp)) continue; if (filter && !filter(b, p, asp)) continue;
      const tg = p.lon + o; let d0 = wrap(L[0] - tg);
      for (let i = 1; i <= n; i++) {
        const d1 = wrap(L[i] - tg);
        if (d0 * d1 <= 0 && Math.abs(d0) < 60 && Math.abs(d1) < 60 && d1 !== 0) {
          let a = t0 + (i - 1) * step, c = a + step, fa = d0;
          for (let q = 0; q < 14 && c - a > 3e4; q++) { const m = (a + c) / 2, fm = wrap(lon(id, m) - tg); if (fa * fm <= 0) c = m; else { a = m; fa = fm; } }
          const t = (a + c) / 2; if (t <= t1) out.push({ t, p: b, n: p, asp, rx: d1 < d0 });
        }
        d0 = d1;
      }
    }
  }
  return out.sort((a, b) => a.t - b.t);
}
/* Sabit yıldızların o tarihteki ekliptik boylamı */
export function yildizlar(t) {
  const time = A.MakeTime(new Date(t)), R = A.Rotation_EQJ_ECT(time), y = (t - 946728000000) / (365.25 * DAY) / 3.6e6;
  return YILDIZ.map(([ad, ra, de, pa, pd, m, iyi, zor]) => { const d = de + pd * y, a = ra + pa * y / cos(de), v = A.RotateVector(R, new A.Vector(cos(d) * cos(a), cos(d) * sin(a), sin(d), time)); return { ad, lon: atan2(v.y, v.x), m, iyi, zor }; }).sort((a, b) => a.lon - b.lon);
}
export const yildizKavusum = (ch, Y) => [...ch.pts, { id: 'ac', ad: 'Yükselen', g: 'AC', lon: ch.ac }, { id: 'mc', ad: 'Tepe noktası', g: 'MC', lon: ch.mc }].flatMap(p => Y.map(y => ({ p, y, orb: Math.abs(wrap(p.lon - y.lon)) }))).filter(x => x.orb <= 1).sort((a, b) => a.orb - b.orb);
/* Ay evresi: açı ve ad */
export function phase(t) {
  const f = mod(lon('moon', t) - lon('sun', t)), N = ['Yeniay', 'Hilal', 'İlk dördün', 'Şişkin ay', 'Dolunay', 'Küçülen ay', 'Son dördün', 'Balzamik ay'];
  return { f, ad: N[Math.floor(mod(f + 22.5) / 45)], isik: (1 - cos(f)) / 2 };
}
/* Güneş dönüşü: yıl içinde Güneş'in doğum boylamına döndüğü an */
export function solarReturn(ch, year) {
  const n = ch.pts[0].lon, b = new Date(ch.t); let t = Date.UTC(year, b.getUTCMonth(), b.getUTCDate(), 12);
  for (let i = 0; i < 8; i++) t -= wrap(lon('sun', t) - n) / .98565 * DAY; return t;
}
/* IANA saat diliminin o andaki farkı (dakika) */
export function tzOffset(tz, y, mo, d, h, mi) {
  const w = Date.UTC(y, mo - 1, d, h, mi), f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const off = u => { const p = Object.fromEntries(f.formatToParts(new Date(u)).map(x => [x.type, +x.value])); return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - u) / 6e4); };
  let o = off(w); return off(w - o * 6e4);
}
export const dms = l => { let m = Math.floor(mod(l) * 60 + 1e-6); return { s: Math.floor(m / 1800), d: Math.floor(m % 1800 / 60), m: m % 60 }; };
