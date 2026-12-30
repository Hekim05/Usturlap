// Doğum haritasını bütün olarak okur: gezegenin gücü, konunun vaadi, açı kalıpları
import * as S from './astro.js';
import * as M from './metin.js';
import { cift, KOSEDE } from './cift.js';
const Y12 = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
const burc = l => Math.floor(S.mod(l) / 30), govde = id => S.BODIES.some(b => b.id === id), kucuk = s => s ? s[0].toLocaleLowerCase('tr') + s.slice(1) : '';
export const yonettigi = (ch, id) => ch.cusps.map((c, i) => Y12[burc(c)] === id ? i + 1 : 0).filter(Boolean);
export const dogumAcisi = (ch, a, b) => ch.asp.find(x => (x.a.id === a && x.b.id === b) || (x.a.id === b && x.b.id === a));
const soz = x => { const c = cift(x.a.id, x.b.id); return c ? kucuk(x.asp.a === 0 ? c[0] : x.asp.k === 'y' ? c[1] || c[0] : c[2] || c[0]) : ''; };
/* gezegenin gücü: burçtaki yeri, evi ve açıları. Döner: puan ve nedenleri [katkı, cümle] */
export function guc(ch, id) {
  const p = ch.pts.find(q => q.id === id), s = burc(p.lon), n = [], ek = (w, t) => n.push([w, t]);
  const yon = M.YON[id] || [], yuc = M.YUC[id];
  if (yon.includes(s)) ek(2, `${p.ad} kendi burcunda, yani elindeki gücü rahat kullanır`); else if (yuc === s) ek(1.5, `${p.ad} yüceldiği burçta, sözü burada ağır basar`);
  else if (yon.includes((s + 6) % 12)) ek(-1.5, `${p.ad} kendine yabancı bir burçta; istediğini dolambaçlı yoldan alır`); else if (yuc !== undefined && (yuc + 6) % 12 === s) ek(-1.5, `${p.ad} düştüğü burçta; hak ettiğini görmek için fazladan çalışır`);
  if ([1, 4, 7, 10].includes(p.ev)) ek(.7, `${p.ad} haritanın köşe evlerinden birinde, etkisi göz önünde`); else if ([3, 6, 9, 12].includes(p.ev)) n.push([-.4, '']);
  for (const x of ch.asp) { if (x.a.id !== id && x.b.id !== id) continue; const o = x.a.id === id ? x.b : x.a; if (!govde(o.id)) continue;
    const iyi = ['jupiter', 'venus'].includes(o.id), agir = ['saturn', 'mars', 'uranus', 'neptune', 'pluto'].includes(o.id), t = x.asp.a === 0 ? (iyi ? 1 : agir ? -.4 : .3) : x.asp.k === 'y' ? (iyi ? 1 : .5) : iyi ? -.25 : agir ? -.9 : -.4;
    ek(t * (1 - x.orb / 12), `${x.a.ad} ${x.asp.ad} ${x.b.ad}: ${soz(x)}`); }
  return { p, puan: n.reduce((t, x) => t + x[0], 0), n };
}
/* konunun doğum haritasındaki vaadi. duzey: 2 güçlü, 1 iki yönlü, 0 emekle */
const DOGA = { venus: 1, jupiter: 1.2, sun: .6, moon: .3, mercury: .2, mars: -.6, saturn: -.6, uranus: -.4, neptune: -.5, pluto: -.5 }, ESIK = [-.37, 1.06] /* 500 rastgele haritada üçte birlik sınırlar */;
export function vaat(ch, k) {
  const yid = Y12[burc(ch.cusps[k.ana - 1])], y = guc(ch, yid), kar = Y12[k.ana - 1], c = kar !== yid && guc(ch, kar); // evin doğal yöneticisi: aynı ev her soruda aynı sözü verir
  const ic = ch.pts.filter(p => p.ev === k.ana && govde(p.id)), n = [...y.n, ...(c ? c.n.map(([w, t]) => [w * .5, t]) : []), ...ic.map(p => [DOGA[p.id], `${p.ad} bu evin içinde: ${kucuk(M.KISA[p.id])} konuya doğrudan karışır`])];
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
