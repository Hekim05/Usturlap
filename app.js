// Usturlap arayüzü: durum, paneller, zaman çizelgesi, kayıt
import * as S from './astro.js';
import * as M from './metin.js';
import { rapor, tur, OKU, KONU, HIZ, HEDEF } from './rapor.js';
import { AYR, SORU } from './ayrinti.js';
import { KONULAR as KONULAR0, SAGLIK, BEDEN, EVKONU, soruCoz } from './konu.js';
import { cift, GECIS, disarida, KOSEDE, gecisSozu, isaret, ilgiE, onem, kapida, yonu as ciftYon } from './cift.js';
import { cumle as ciftCumle } from './gecis.js';
import { vaat, guc, kalip, yonettigi, dogumAcisi } from './oku.js';
import { BIRLIKTE, SOZDUZ, YERDE, HUKUM, TUR as NTUR, HEDEFTE, EVDEN, BAKILAN, OZELNOT, SIRA, duzey, YONU, YONU_I, INSAN, ANAHTAR, ADIM } from './niyet.js';
import { GIRIS, AILE, HANGI, EVAILE, PLAN, BEDENEK } from './cevap.js';
import { KONULAR, acilar, konular, anlat } from './sinastri.js';
import { susle, dugmeden, HOP } from './ses.js';
import { GUNEV, AYEV, KOSE } from './yillik.js';
import { pdfYap } from './pdf.js';
import { ALAN, DURUM, alanlar, dilim, durum, siddet } from './alan.js';
import { kur } from './sahne.js';
const $ = i => document.getElementById(i), DAY = 864e5, YIL = 365.25 * DAY;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], GK = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const trh = (t, saat) => { const d = new Date(t); return `${d.getDate()} ${AY[d.getMonth()]} ${d.getFullYear()}` + (saat ? ` ${String(d.getHours()).padStart(2, 0)}.${String(d.getMinutes()).padStart(2, 0)}` : ''); };
const yer = l => { const x = S.dms(l); return `<span class="g">${S.SG[x.s]}</span> ${x.d}° ${String(x.m).padStart(2, 0)}′`; };
const g = p => p.g.length > 1 ? `<b>${p.g}</b>` : `<span class="g" style="color:${p.c || '#fff'}">${p.g}</span>`;
const LO = Date.UTC(1801, 0, 1), HI = Date.UTC(2199, 0, 1);
const EKB = [['chiron', 'Chiron'], ['lilith', 'Lilith'], ['ast', 'Asteroitler'], ['yil', 'Sabit yıldızlar'], ['mini', 'Mini grafik'], ['an', 'Açı anı']];

const st = { t: Date.now(), v: 'yol', kat: 'i', span: 4383, oyna: false, p: 'gun', orb: 1.5, evs: 'P', kisi: null, birim: 'gun', say: 25, ikinci: null, rg: '', yk: '', hl: 'pirinc', gy: 0, konum: 'Ankara', ym: 'donem', konu: '', rap: { tur: 'ay', a: '', b: '' }, ek: { chiron: true, lilith: true, ast: true, yil: true } };
try { Object.assign(st, JSON.parse(localStorage.usturlapAyar || '{}'), { t: Date.now(), oyna: false }); } catch { }
st.ek.mini ??= true; st.ek.an ??= true;
let kisiler = []; try { kisiler = JSON.parse(localStorage.usturlapKisiler || '[]'); } catch { }
let AL = null, koleksiyon = null, harita, olaylar = [], duzen = null, SAHNE = null;
const ayarYaz = () => { try { localStorage.usturlapAyar = JSON.stringify({ v: st.v, kat: st.kat, span: st.span, p: st.p, orb: st.orb, evs: st.evs, kisi: st.kisi, ek: st.ek, birim: st.birim, konum: st.konum, yuk: st.yuk, say: st.say, ikinci: st.ikinci, rg: st.rg, yk: st.yk, hl: st.hl, ym: st.ym, konu: st.konu, rap: st.rap }); } catch { } };
const an = k => { const [y, m, d] = k.tarih.split('-').map(Number), [h, i] = k.saat.split(':').map(Number); const b = new Date(0); b.setUTCFullYear(y, m - 1, d); b.setUTCHours(h, i); return +b - k.fark * 6e4; };
const gecerli = k => k && typeof k.id === 'string' && /^[\w-]{1,40}$/.test(k.id) && typeof k.ad === 'string' && /^\d{4}-\d\d-\d\d$/.test(k.tarih) && /^\d\d:\d\d$/.test(k.saat) && [k.lat, k.lng, k.fark].every(Number.isFinite);
const secili = () => kisiler.find(k => k.id === st.kisi) || kisiler[0];

const konum = () => M.SEHIR.find(s => s.ad === st.konum) || M.SEHIR.find(s => s.ad === 'Ankara');
const saat = t => { const d = new Date(t); return `${String(d.getHours()).padStart(2, 0)}.${String(d.getMinutes()).padStart(2, 0)}`; };
function haritaKur(koru) {
  const k = secili(), t0 = st.t, y0 = konum();
  harita = k ? S.chart(an(k), k.lat, k.lng, st.evs, st.ek) : S.chart(t0, y0.lat, y0.lng, st.evs, st.ek); harita.kisi = k; const k2 = k && kisiler.find(x => x.id === st.ikinci && x !== k); harita.H2 = k2 ? Object.assign(S.chart(an(k2), k2.lat, k2.lng, st.evs, st.ek), { kisi: k2, belirsiz: !!k2.belirsiz }) : null; harita.belirsiz = !!k?.belirsiz; gdKur(); if ((!k2 && st.kat === 's') || (!k && st.kat === 'g')) st.kat = 'i'; katSec(); AL = k ? alanlar(harita) : null; harita.asp = S.natalAspects(harita); harita.yil = st.ek.yil ? S.yildizlar(harita.t) : []; harita.yk = S.yildizKavusum(harita, harita.yil);
  olaylar = k ? S.exact(harita, ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto', ...(st.ek.chiron ? ['chiron'] : [])], harita.t, harita.t + 95 * YIL, 10 * DAY, (b, n, a) => a.a % 90 === 0 && (n.id === b.id ? !(b.id === 'jupiter' && a.a) : b.id !== 'jupiter' && ['sun', 'moon', 'ac', 'mc'].includes(n.id))).filter(o => o.p.id !== o.n.id || o.t - harita.t > 1.5 * YIL) : [];
  SAHNE?.harita(harita); ciz(true); panel(koru);
}
/* ---- paneller ---- */
const sat = (o, sag, alt, attr = '') => `<div class="sat" ${attr}>${o[0]}<span>${o[1]}</span><span>${sag}</span>${alt ? `<small>${alt}</small>` : ''}</div>`;
const asA = x => `<span class="${x.asp.k}"><span class="g">${x.asp.g}</span> ${x.asp.ad}</span>`;
const P = {
  gun() {
    const f = S.phase(st.t), k = harita.kisi, T = k ? S.transits(harita, st.t, st.orb, st.ek) : [], r = S.BODIES.filter(b => S.speed(b.id, st.t) < 0);
    const A = S.houses(st.t, konum().lat, konum().lng), g0 = new Date(st.t); g0.setHours(0, 0, 0, 0); const g1 = new Date(g0); g1.setDate(g1.getDate() + 1);
    let h = `<h2>${trh(st.t)}, ${saat(st.t)}</h2><p class="dim">${f.ad}, Ay'ın %${Math.round(f.isik * 100)} kadarı aydınlık. ${r.length ? 'Geri giden: ' + r.map(b => b.ad).join(', ') + '.' : 'Geri giden gezegen yok.'}</p>` + sat(['<b class="mav">AC</b>', 'O anki yükselen'], yer(A.ac)) + sat(['<b class="mav">MC</b>', 'O anki tepe noktası'], yer(A.mc)) + `<p style="margin-top:12px"><label class="dim">Bulunduğun yer <select id="konum" style="background:var(--pan);min-height:44px;border:1px solid #4a64c8;padding:0 8px">${M.SEHIR.map(s => `<option ${s.ad === konum().ad ? 'selected' : ''}>${s.ad}</option>`).join('')}</select></label></p>`;
    if (!k) return h + `<p>Şu an yalnızca göğün o anki hâli görünüyor. Transitlerin sana göre hesaplanması için doğum bilgisi gerekiyor.</p><button class="ana" data-yeni>Doğum bilgisi gir</button>`;
    h += T.length ? T.map(x => sat([g(x.p), `${x.p.ad} ${asA(x)} ${x.n.ad}`], `${x.orb.toFixed(1)}°`, `${x.yak ? 'Yaklaşıyor' : 'Uzaklaşıyor'}. ${OKU[x.p.id] && KONU[x.n.id] ? `${OKU[x.p.id][tur(x.asp)][0]}. Konu, ${KONU[x.n.id]}. Değerlendir: ${OKU[x.p.id][tur(x.asp)][1]}.` : `${bas(M.KISA[x.p.id])} ile ${M.KISA[x.n.id]}: ${M.ACI[S.ASPECTS.indexOf(x.asp)]}.`}`)).join('') : `<p>Bu tarihte ${st.orb}° içinde transit açı yok.</p>`;
    h += `<p style="margin-top:12px"><label class="dim">Orb <select id="orb" style="background:var(--pan);min-height:44px;border:1px solid #4a64c8;padding:0 8px">${[1, 1.5, 2, 3].map(o => `<option ${o === st.orb ? 'selected' : ''}>${o}</option>`).join('')}</select> derece</label></p>`;
    const o = S.exact(harita, [...S.BODIES.filter(b => b.id !== 'moon'), ...S.ekler(st.ek)].map(b => b.id), st.t, st.t + 30 * DAY, DAY / 2);
    const gs = S.exact(harita, [...S.BODIES, ...S.ekler(st.ek)].map(b => b.id), +g0, +g1, DAY / 12);
    h += `<h2>Bu günün saatleri</h2><p class="dim">Ay dahil, gün içinde tam açıya gelen transitler.</p>` + (gs.map(x => `<button class="sat" data-t="${x.t}">${g(x.p)}<span>${x.p.ad} ${asA(x)} ${x.n.ad}</span><b>${saat(x.t)}</b></button>`).join('') || '<p>Bu gün kesinleşen açı yok.</p>');
    return h + `<h2>Sonraki 30 gün</h2><p class="dim">Transitlerin tam açıya geldiği anlar. Dokununca o güne gider. Ay hariç.</p>` + o.map(x => `<button class="sat" data-t="${x.t}">${g(x.p)}<span>${x.p.ad}${x.rx ? ' <span class="g">℞</span>' : ''} ${asA(x)} ${x.n.ad}</span><span class="dim">${kisaT(x.t)}</span></button>`).join('');
  },
  harita() {
    const k = harita.kisi, el = [0, 0, 0, 0], ni = [0, 0, 0]; harita.pts.slice(0, 10).forEach(p => { const s = Math.floor(p.lon / 30); el[s % 4]++; ni[s % 3]++; });
    const cub = (a, n, c) => `<div class="cub"><span>${a}</span><i style="width:${n * 10}%;background:${c}"></i><b>${n}</b></div>`;
    const asal = p => { const s = Math.floor(p.lon / 30), y = M.YON[p.id], u = M.YUC[p.id]; return y?.includes(s) ? 'yönetiminde' : u === s ? 'yücelimde' : y?.includes((s + 6) % 12) ? 'zararlı konumda' : u !== undefined && (u + 6) % 12 === s ? 'düşüşte' : ''; };
    return `<h2>${k ? esc(k.ad) : 'Göğün haritası'}</h2><p class="dim">${k ? `${k.tarih.split('-').reverse().join('.')} ${k.saat}, ${esc(k.yer)} (UTC${k.fark < 0 ? '−' : '+'}${Math.abs(k.fark / 60)})` : `${trh(harita.t)} ${saat(harita.t)}, ${esc(konum().ad)}`}${k?.belirsiz ? '. Doğum saati kesin değil: Yükselen, evler ve Ay derecesi değişebilir.' : ''}</p><h2>Halka</h2><div class="cip"><button data-hl="pirinc" aria-pressed="${st.hl !== 'mine'}">Pirinç usturlap</button><button data-hl="mine" aria-pressed="${st.hl === 'mine'}">Renkli mine</button></div><p class="dim" id="hld" role="status">${hlMetin()}</p><h2>Gösterilenler</h2><div class="cip">${EKB.map(([a, b]) => `<button data-ek="${a}" aria-pressed="${!!st.ek[a]}">${b}</button>`).join('')}</div><div class="say"><label for="say">Panel saydamlığı</label><input type="range" id="say" min="0" max="45" value="${st.say}"></div>`
      + sat(['<b>AC</b>', 'Yükselen'], yer(harita.ac)) + sat(['<b>MC</b>', 'Tepe noktası'], yer(harita.mc))
      + harita.pts.map(p => sat([g(p), p.ad + (p.rx ? ' <span class="g">℞</span>' : '')], yer(p.lon), `${p.ev}. ev${asal(p) ? ', ' + asal(p) : ''}`)).join('')
      + `<h2>Denge</h2>` + cub('Ateş', el[0], '#e2402b') + cub('Toprak', el[1], '#1f8a78') + cub('Hava', el[2], '#eef4fb') + cub('Su', el[3], '#3f6bea') + '<div style="height:12px"></div>' + cub('Öncü', ni[0], '#4fd8ca') + cub('Sabit', ni[1], '#4fd8ca') + cub('Değişken', ni[2], '#4fd8ca')
      + `<h2>Açılar</h2>` + harita.asp.map(x => sat([g(x.a), `${x.a.ad} ${asA(x)} ${x.b.ad}`], `${x.orb.toFixed(1)}°`)).join('')
      + (st.ek.yil ? `<h2>Sabit yıldızlar</h2><p class="dim">Doğum haritasıyla 1° içinde kavuşanlar.</p>` + (harita.yk.map(x => sat(['<span class="g">★</span>', `${x.y.ad} ${asA({ asp: S.ASPECTS[0] })} ${x.p.ad}`], `${x.orb.toFixed(1)}°`, `${x.y.iyi}. Zorlayıcı yanı: ${x.y.zor}.`)).join('') || '<p>Bu haritada yok.</p>') + `<details><summary>${harita.yil.length} yıldızın konumu</summary>${harita.yil.map(y => sat(['<span class="g">★</span>', y.ad], yer(y.lon))).join('')}</details>` : '')
      + `<h2>Evler</h2><select id="evs" aria-label="Ev sistemi">${[['P', 'Placidus'], ['W', 'Tam burç'], ['E', 'Eşit ev']].map(([a, b]) => `<option value="${a}" ${a === st.evs ? 'selected' : ''}>${b}</option>`).join('')}</select>${harita.used !== st.evs ? '<p>Bu enlemde Placidus tanımsız; eşit ev kullanıldı.</p>' : ''}`
      + harita.cusps.map((c, i) => sat([`<b>${i + 1}</b>`, bas(M.EV[i])], yer(c))).join('');
  },
  yorum() {
    const ust = `<div class="cip">${[['donem', 'Dönem'], ['dogum', 'Doğum'], ['sinastri', 'Sinastri'], ['yillik', 'Yıllık']].map(([a, b]) => `<button data-ym="${a}" aria-pressed="${st.ym === a}">${b}</button>`).join('')}</div>`;
    return ust + (st.ym === 'donem' ? donemYorum() : st.ym === 'sinastri' ? sinastriYorum() : st.ym === 'yillik' ? yillikYorum() : P.dogum());
  },
  dogum() {
    const s = Math.floor(harita.ac / 30);
    return `<h2>Haritanın okunuşu</h2><p class="dim">Geleneksel sembolizmin özeti. Her konumun güçlü ve zorlayıcı yanı eşit yer tutar. Astrolojinin olayları ya da kişiliği öngördüğüne dair bilimsel kanıt yok; bunu kesin hüküm değil, düşünme aracı olarak oku.</p><p class="dug"><button class="ana ikinci" data-ses="hepsi">${HOP}Baştan sona dinle</button> ${PDFD}</p>${harita.kisi ? dogumOzu() : ''}
    <div class="art"><h3>Yükselen ${S.SIGNS[s]}</h3><p>Dışarıya yansıyan tavır ${M.BURC[s][0]}.</p><p class="dim">Zorlayıcı yanı: ${M.BURC[s][1]}.</p></div>`
      + harita.pts.map(p => { const b = Math.floor(p.lon / 30); return `<div class="art"><h3>${g(p)} ${p.ad} ${M.DE[b]}, ${p.ev}. evde</h3><p>${M.TEMA[p.id]}: ${M.BURC[b][0]}. En çok şu alanda görünür: ${M.EV[p.ev - 1]}.</p><p class="dim">Zorlayıcı yanı: ${M.BURC[b][1]}.${p.rx ? ' Geri gittiği için etkisi daha çok içe dönük okunur.' : ''}</p>${S.BODIES.some(b => b.id === p.id) ? `<p><b class="y">Kendine sor:</b> ${SORU[p.ev - 1]}</p>` : ''}</div>`; }).join('')
      + (harita.kisi?.belirsiz ? '' : (() => { const l = S.BODIES.flatMap(p => [['Yükselen’de', harita.ac], ['Alçalan’da', harita.ac + 180], ['Tepe noktasında', harita.mc], ['Dip noktada', harita.mc + 180]].map(([ad, d], i) => ({ p, ad, i, o: Math.abs(S.wrap(p.lon - d)) })).filter(x => x.o <= 6)).sort((a, b) => a.o - b.o); return l.length ? `<h2>Köşedeki gezegenler</h2><p class="dim">Haritanın en kişisel ve en görünür yeri dört köşedir.</p>` + l.map(x => `<div class="art"><h3>${g(x.p)} ${x.p.ad} ${x.ad}</h3><p>${KOSEDE[x.p.id][x.i]}.</p>${SONSOZ(KOSEDE[x.p.id][4] + '.')}</div>`).join('') : ''; })())
      + `<h2>En önemli açılar</h2>` + [...harita.asp].filter(x => cift(x.a.id, x.b.id) || !S.BODIES.some(b => b.id === x.a.id) || !S.BODIES.some(b => b.id === x.b.id)).filter(x => !(['ac', 'mc'].includes(x.b.id) && x.asp.a % 180 === 0 && KOSEDE[x.a.id])).sort((a, b) => onem(b, YON12[Math.floor(harita.ac / 30)]) - onem(a, YON12[Math.floor(harita.ac / 30)])).slice(0, 10).map(x => { const c = cift(x.a.id, x.b.id), v = c && (x.asp.a === 0 ? c[0] : x.asp.k === 'y' ? c[1] || c[0] : c[2] || c[0]); return `<div class="art"><h3>${x.a.ad} ${asA(x)} ${x.b.ad}</h3><p>${c ? `${x.asp.a === 0 ? 'İkisi iç içe çalışır' : x.asp.k === 'y' ? 'Bu yetenek kendiliğinden akar' : x.asp.a === 90 ? 'Burası içindeki sürtünme noktasıdır' : 'Bunu çoğunlukla karşındaki kişide görürsün'}: ${v}.` : `${bas(M.KISA[x.a.id])} ile ${M.KISA[x.b.id]}: ${M.ACI[S.ASPECTS.indexOf(x.asp)]}.`}</p>${c ? SONSOZ(c[3] + '.') : KOSEDE[x.a.id] && ['ac', 'mc'].includes(x.b.id) ? SONSOZ(KOSEDE[x.a.id][4] + '.') : ''}</div>`; }).join('') + (() => { const n = harita.pts.find(p => p.id === 'node'), t = harita.pts.find(p => p.id === 'saturn'); if (!n) return ''; const b = Math.floor(n.lon / 30); return SONSOZ(`Gelenekte hayat yönünü Kuzey Düğüm gösterir; sende ${M.DE[b]}, ${n.ev}. evde. Yönün <b>${M.EV[n.ev - 1]}</b>: burada ${S.SIGNS[b]} gibi davran, çünkü ${S.SIGNS[b]} ${M.BURC[b][0]}. İlk iş: ${ADIM[n.ev === 9 ? 'uzak' : EVAILE[n.ev - 1]][2]}. Sabrını en çok ${t.ev}. evde, Satürn'ün yerinde sına: ${M.EV[t.ev - 1]}.`); })();
  },
  donem() {
    if (!harita.kisi) return `<h2>Dönemler</h2><p>Satürn dönüşü gibi büyük döngüler doğum anına göre hesaplanır.</p><button class="ana" data-yeni>Doğum bilgisi gir</button>`;
    const grup = []; for (const o of olaylar.filter(o => o.p.id === o.n.id)) { const k = `${o.p.id}-${o.n.id}-${o.asp.a}`; if (!M.DONEM[k]) continue; const s = [...grup].reverse().find(x => x.k === k); if (s && o.t - s.z.at(-1) < 2 * YIL) s.z.push(o.t); else grup.push({ k, o, z: [o.t] }); }
    const yas = t => Math.floor((t - harita.t) / YIL), y = new Date(st.t).getFullYear(), sr = [0, 1].map(i => S.solarReturn(harita, y + i));
    return `<h2>Büyük döngüler</h2><p class="dim">Yavaş gezegenlerin doğumdaki yerlerine göre döndüğü dönemler. Dokununca o tarihe gider.</p>`
      + grup.map(x => `<button class="sat" data-t="${x.z[0]}" style="${x.z.at(-1) < Date.now() ? 'opacity:.72' : ''}">${g(x.o.p)}<span>${M.DONEM[x.k][0]}, ${yas(x.z[0])} yaş</span><span class="${x.o.asp.k}">${new Date(x.z[0]).getFullYear()}</span><small>${M.DONEM[x.k][1]} ${x.z.map(t => kisaT(t, 1)).join(', ')}</small></button>`).join('')
      + `<h2>Güneş dönüşü</h2><p class="dim">Güneş'in doğumdaki derecesine tam döndüğü an, cihazının saatiyle.</p>` + sr.map(t => `<button class="sat" data-t="${t}"><span class="g">☉</span><span>${trh(t, 1)}</span><span></span></button>`).join('');
  },
  kisi() {
    if (duzen) {
      const k = duzen, dl = M.SEHIR.map(s => `<option value="${s.ad}">`).join('');
      return `<h2>${k.yeni ? 'Yeni kişi' : 'Bilgileri düzelt'}</h2><form id="frm" autocomplete="off"><label class="t">Ad<input id="fAd" required maxlength="60" value="${esc(k.ad)}"></label><label>Doğum tarihi<input id="fTarih" type="date" min="1801-01-02" max="2100-12-31" required value="${k.tarih}"></label><label>Doğum saati<input id="fSaat" type="time" required value="${k.saat}"></label>
      <label class="t tik"><input id="fBel" type="checkbox" ${k.belirsiz ? 'checked' : ''}><span>Doğum saati kesin değil</span></label><label class="t">Doğum yeri<input id="fYer" list="sehir" required value="${esc(k.yer)}" placeholder="Şehir yaz"><datalist id="sehir">${dl}</datalist></label><label>Enlem<input id="fLat" type="number" step="any" min="-89" max="89" required value="${k.lat}"></label><label>Boylam<input id="fLng" type="number" step="any" min="-180" max="180" required value="${k.lng}"></label>
      <label class="t">UTC farkı (saat)<input id="fFark" type="number" step="0.25" min="-14" max="15" required value="${k.fark / 60}"></label><p class="t dim" id="fNot">Şehri seçince koordinat ve o tarihteki yaz/kış saati farkı kendiliğinden dolar. İlçe doğumluysan koordinatı elle değiştirebilirsin.</p>
      <div class="t"><button class="ana">Kaydet</button><button type="button" class="ikn" id="vaz">Vazgeç</button></div></form>`;
    }
    return `<h2>Kişiler</h2>` + (kisiler.length ? kisiler.map(k => `<div class="kis ${k === secili() ? 'sec' : ''}"><button data-sec="${esc(k.id)}"><b>${esc(k.ad)}</b><span class="dim">${k.tarih.split('-').reverse().join('.')} ${k.saat}, ${esc(k.yer)}</span></button><button class="ikn" data-duz="${esc(k.id)}">Düzelt</button><button class="ikn" data-sil="${esc(k.id)}">${st.sil === k.id ? 'Emin misin?' : 'Sil'}</button></div>`).join('') : '<p>Henüz kayıt yok.</p>')
      + `<p style="margin-top:18px"><button class="ana" data-yeni>Kişi ekle</button></p><p class="dim">${koleksiyon ? 'Kayıtlar hesabında, yalnızca sana açık olarak saklanıyor; diğer cihazlarında da görünür.' : 'Kayıtlar yalnızca bu cihazda saklanıyor.'}</p>${window.KURULUM?.html?.() || ''}
      <h2>Yedek</h2><p class="dim">Kayıtları başka cihaza taşımak için kopyala, orada yapıştırıp yükle.</p><textarea id="yedek" rows="3" aria-label="Yedek metni" placeholder="Yedek metnini buraya yapıştır"></textarea><p style="margin-top:8px"><button class="ana" id="yedK">Yedeği kopyala</button> <button class="ikn" id="yedY">Yedekten yükle</button></p><p id="yedN" class="dim" role="status"></p>
      <h2>Hesap yöntemi</h2><p class="dim">Tropikal zodyak, yer merkezli görünür konumlar, ortalama Ay düğümü ve ortalama Lilith. Gezegenler astronomy-engine ile hesaplanır; Chiron ve asteroitler Swiss Ephemeris tablosundan okunur. Chiron ile doğum açıları ve sabit yıldızlar dar orbla (2° ve 1°) alınır; Lilith ve asteroitlerde yalnızca kavuşum ve karşıt gösterilir. Tarih aralığı 1801–2198.</p>`;
  },
};
/* ---- dönem transit yorumu ---- */
const gunu = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}`;
const TUR = [['hafta', 'Bu hafta'], ['ay', 'Bu ay'], ['yil', 'Bu yıl'], ['gyil', 'Gelecek yıl'], ['ozel', 'Tarih aralığı']];
function aralik() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), r = st.rap;
  const q = { hafta: () => { const p = n.getDate() - (n.getDay() + 6) % 7; return [new Date(y, m, p), new Date(y, m, p + 7)]; }, ay: () => [new Date(y, m, 1), new Date(y, m + 1, 1)], yil: () => [new Date(y, 0, 1), new Date(y + 1, 0, 1)], gyil: () => [new Date(y + 1, 0, 1), new Date(y + 2, 0, 1)],
    ozel: () => { if (!r.a || !r.b) return null; const a = gunu(r.a), b = gunu(r.b); b.setDate(b.getDate() + 1); return [a, b]; } }[r.tur]?.();
  if (!q || !(q[1] > q[0]) || +q[0] < LO || +q[1] > HI || q[1] - q[0] > 20.1 * YIL) return null; return { a: +q[0], b: +q[1] };
}
let rk = '', rv = null;
function raporAl(r) { const k = JSON.stringify([r, harita.t, harita.ac, harita.used, st.ek.chiron]); if (k !== rk) { rv = rapor(harita, r.a, r.b, st.ek); rk = k; } return rv; }
const TON = { k: ['Yoğunlaşma', '#f6f8ff'], y: ['Akış', '#4fd8ca'], z: ['Emek', '#ff6a52'] };
const kesT = x => x.k.length ? 'Tam açı: ' + x.k.map(k => `${tarihK(k.t)}${k.rx ? ' (geri giderken)' : ''}`).join(', ') + '.' : `Bu aralıkta tam açı olmuyor, en yakın hâli ${tarihK(x.enT)} (${x.en.toFixed(1).replace('.', ',')}°).`;
const tarihK = t => { const d = new Date(t); return raporYil ? `${kisaT(t)} ${d.getFullYear()}` : kisaT(t); }; let raporYil = false;
const penT = x => { const p = x.pen, s = p[0], e = p.at(-1); return `${s.once ? 'dönem başından önce başlamış' : tarihK(s.a)} – ${e.sonra ? 'dönem sonrasında da sürüyor' : tarihK(e.b)}`; };
const yoz = x => `${ciftCumle(x.p.id, x.h.id, AL.yon(x.p.id, x.asp, x.h.id)) || `${x.anlam}. ${gecisSozu(x.p.id, x.h.id, AL.yon(x.p.id, x.asp, x.h.id))}`} Konu, ${x.konu}${x.ev ? `; doğum haritanda ${x.ev}. evde olduğu için şu alanda hissedilir: ${M.EV[x.ev - 1]}` : ''}.${x.gev !== x.ev ? ` Etki ${x.gev}. evden gelir: ${M.EV[x.gev - 1]}.` : ''}`;
function alanEk(x) { // transitin en çok ilgilendirdiği yaşam alanı için bir cümle daha
  const l = ALAN.map((a, i) => [AL.ilgi(x.h.id, i), i]).sort((a, b) => b[0] - a[0])[0]; if (l[0] < .35) return ''; const c = cumle(l[1], { id: x.p.id }, AL.yon(x.p.id, x.asp, x.h.id)); return c ? `<b>${ALAN[l[1]].ad} açısından:</b> ${c}` : '';
}
const gecis = x => x.k.length >= 3 ? ` Bu açı dönem içinde ${x.k.length} kez tamlanıyor: ilkinde konu açılır, ortada gözden geçirilir, sonuncusunda sonuca bağlanır.` : x.k.length === 2 ? ' Bu açı dönem içinde iki kez tamlanıyor; ilkinde görünen konu ikincisinde yeniden ele alınır.' : '';
/* doğum haritasının özü: üç temel yer, en güçlü gezegen, varsa kalıplar */
function dogumOzu() {
  const b = l => Math.floor(S.mod(l) / 30), P = id => harita.pts.find(p => p.id === id), su = P('sun'), ay = P('moon'), K = kalip(harita), G = S.BODIES.map(p => guc(harita, p.id)).sort((x, y) => y.puan - x.puan)[0], ne = G.n.filter(x => x[1]).sort((x, y) => y[0] - x[0])[0], E = e => EVKONU[e - 1][0].toLocaleLowerCase('tr'), t = K.tkare, bosEv = t && S.houseOf(S.mod(t.tepe.lon + 180), harita.cusps);
  return `<div class="art"><h3>Haritanın özü</h3><p><b>Özün ${S.SIGNS[b(su.lon)]}:</b> ${M.BURC[b(su.lon)][0]}.${harita.kisi.belirsiz ? '' : ` <b>Görünüşün ${S.SIGNS[b(harita.ac)]}:</b> ${M.BURC[b(harita.ac)][0]}.`} <b>İç dünyan ${S.SIGNS[b(ay.lon)]}:</b> ${M.BURC[b(ay.lon)][0]}.</p>
    <p><b>En güçlü yanın ${G.p.ad}</b> (${M.KISA[G.p.id]}), ${G.p.ev}. evde: ${E(G.p.ev)}.${ne ? ` ${ne[1]}.` : ''}</p>
    ${K.kume ? `<p><b>Ağırlık noktan ${S.SIGNS[K.kume.burc]}:</b> ${K.kume.l.map(p => p.ad).join(', ')} aynı burçta toplanmış. Hayatın dönüp dolaşıp buraya gelir; güçlü yanın da aşırıya kaçtığın yer de burası.</p>` : ''}
    ${t ? `<p><b>Haritanın motoru bir T-kare:</b> ${t.uc[0].ad} ile ${t.uc[1].ad} iki uçtan çeker, bütün baskı ${t.tepe.ad} üzerinde toplanır (${M.KISA[t.tepe.id]}). Seni en çok yoran da en çok ilerleten de bu.</p>` : ''}
    ${K.ucgen ? `<p><b>Doğuştan akan yeteneğin bir büyük üçgen:</b> ${K.ucgen.l.map(p => p.ad).join(', ')} birbirini besler. Kolay geldiği için kıymetini bilmeyebilirsin; bir hedefe bağla.</p>` : ''}
    ${SONSOZ(t ? `Çıkış, T-karenin boş kalan ucunda: ${bosEv}. ev, ${E(bosEv)}. ${t.tepe.ad} seni sıkıştırdığında ${ADIM[bosEv === 9 ? 'uzak' : EVAILE[bosEv - 1]][0]}.` : `En güçlü yanını kullan: ${(cift(G.p.id, G.p.id === 'sun' ? 'moon' : 'sun') || KOSEDE[G.p.id].slice(1))[3]}.`)}</div>`;
}
/* her yorumun son sözü: gezegenin gösterdiği yön ve konunun işi */
const aras = t => t ? `<b>${t}</b> ${t.includes('–') ? 'arasında' : 'günlerinde'} ` : '', SONSOZ = m => `<p style="margin-top:14px"><b>Ne yapmalısın:</b> ${m}</p>`;
function donemYon(R) { const n = Date.now(), ile = R.b > n, l = R.P.filter(x => YONU[x.p.id] && (!ile || x.pen.at(-1).b > n)), y = q => l.find(x => AL.yon(x.p.id, x.asp, x.h.id) === q), d = y(0), z = y(1); if (!ile || !(d || z)) return ''; const o = !z || (d && d.w >= z.w) ? [d, 0, z, 1] : [z, 1, d, 0]; return `${YONU[o[0].p.id][o[1]]}${o[2] ? ` ${o[2].p.id === o[0].p.id ? `${o[2].p.ad} bu dönemde hem itiyor hem frenliyor; hızını buna göre ayarla` : `${o[2].p.ad} ise ${o[3] ? 'dikkat istiyor' : 'destek veriyor'}; anahtarı ${ANAHTAR[o[2].p.id][o[3]]}`}.` : ''}`; }
const DERS = { hafta: 6, ay: 8, yil: 12, gyil: 12, ozel: 12 };
function ozet(R) {
  if (!R.P.length) return 'Bu aralıkta 1° içine giren belirgin bir transit yok; geleneksel okumada sakin bir dönem.';
  const t = R.denge, top = t.k + t.y + t.z, yz = Math.round(t.y / top * 100), zz = Math.round(t.z / top * 100), ana = R.P.slice(0, 3), d = [...R.dil].sort((a, b) => b.w - a.w)[0], son = d.b - 1;
  return `Dönemin ana başlıkları: ${ana.map(x => `${x.p.ad} ${x.asp.ad} ${x.h.ad}`).join(', ')}. Ağırlığın %${zz} kadarı emek isteyen, %${yz} kadarı akıcı açılarda${100 - yz - zz > 0 ? ', kalanı kavuşumlarda' : ''}; ${zz > yz + 15 ? 'emek ve öncelik seçmek isteyen bir dönem okunur.' : yz > zz + 15 ? 'desteği değerlendirmeye elverişli bir dönem okunur.' : 'destek ile emek birbirine yakın.'}${d.w ? ` En yoğun bölüm: ${R.gun <= 10 ? tarihK(d.a) : `${tarihK(d.a)} – ${tarihK(son)}`}.` : ''}`;
}
function donemYorum() {
  if (!harita.kisi) return `<h2>Dönem transitleri</h2><p>Seçtiğin dönemi sana göre yorumlamak için doğum bilgisi gerekiyor.</p><button class="ana" data-yeni>Doğum bilgisi gir</button>`;
  const r = aralik(); let h = `<div class="cip" role="group" aria-label="Dönem">${TUR.map(([a, b]) => `<button data-tur="${a}" aria-pressed="${st.rap.tur === a}">${b}</button>`).join('')}</div>`;
  if (st.rap.tur === 'ozel') h += `<form id="arf"><label>Başlangıç<input type="date" id="rA" required min="1801-01-02" max="2198-12-30" value="${esc(st.rap.a)}"></label><label>Bitiş<input type="date" id="rB" required min="1801-01-02" max="2198-12-30" value="${esc(st.rap.b)}"></label><div class="t"><button class="ana">Bu aralığı yorumla</button></div><p class="t" id="rN" role="status"></p></form>`;
  if (!r) return h + (st.rap.tur === 'ozel' ? '<p class="dim">Başlangıç ve bitiş tarihini seç. En fazla 20 yıl.</p>' : '');
  raporYil = new Date(r.a).getFullYear() !== new Date(r.b - 1).getFullYear(); const R = raporAl(r), n = DERS[st.rap.tur], X = t => Math.max(0, Math.min(100, (t - r.a) / (r.b - r.a) * 100)), sim = Date.now();
  const kart = x => `<div class="art"><h3>${g(x.p)} ${x.p.ad} ${asA(x)} ${x.h.ad}</h3><p class="dim">Etki: ${penT(x)}. ${kesT(x)}</p><p>${yoz(x)}${gecis(x)}</p>${alanEk(x) ? `<p>${alanEk(x)}</p>` : ''}<p><b class="y">Fırsat:</b> ${x.firsat}. <b class="z">Dikkat:</b> ${x.dikkat}.</p><button class="gitb" data-t="${x.k[0]?.t ?? x.enT}">Haritada göster</button></div>`;
  const enc = Math.max(...R.dil.map(d => d.w), 1);
  h += SORU_KUTU() + konuYorum(r, R) + `<h2>${trh(r.a)} – ${trh(r.b - 1)}</h2><p>${ozet(R)}</p>${donemYon({ ...R, b: r.b }) ? SONSOZ(donemYon({ ...R, b: r.b })) : ''}<p class="dug"><button class="ana" data-oynatr>Dönemi oynat</button> <button class="ana ikinci" data-ses="hepsi">${HOP}Baştan sona dinle</button> ${PDFD} <button class="ikn" data-kop>Yorumu kopyala</button></p><p id="kopN" class="dim" role="status"></p>`;
  h += alanYorum(r, R);
  if (R.P.length) h += `<h2>Ne zaman yoğun</h2><div class="yog">${R.dil.map(d => `<button data-t="${(d.a + d.b) / 2}" aria-label="${tarihK(d.a)}"><i style="height:${Math.max(3, d.w / enc * 100)}%"></i><span>${R.gun <= 10 ? GK[new Date(d.a).getDay()] : R.gun <= 62 ? new Date(d.a).getDate() : R.gun <= 300 ? `${new Date(d.a).getDate()}.${new Date(d.a).getMonth() + 1}` : R.gun <= 370 ? AY[new Date(d.a + 3 * DAY).getMonth()].slice(0, 3) : `${new Date(d.a).getMonth() + 1}.${String(new Date(d.a).getFullYear()).slice(2)}`}</span></button>`).join('')}</div>
    <h2>Etki süreleri</h2><p class="dim">Çubuk, açının 1° içinde kaldığı süre; nokta, tam açı. Turkuaz akıcı, mercan emek isteyen, beyaz kavuşum.</p><div class="sur">${R.P.slice(0, n).map(x => `<button data-t="${x.k[0]?.t ?? x.enT}"><span>${x.p.ad} ${x.asp.ad} ${x.h.ad}</span><i>${sim > r.a && sim < r.b ? `<u style="left:${X(sim)}%"></u>` : ''}${x.pen.map(p => `<b style="left:${X(p.a)}%;width:${Math.max(.8, X(p.b) - X(p.a))}%;background:${TON[x.tur][1]}"></b>`).join('')}${x.k.map(k => `<em style="left:${X(k.t)}%"></em>`).join('')}</i></button>`).join('')}</div>
    <h2>Öne çıkan transitler</h2><p class="dim">Gezegenin hızı, doğum noktasının önemi ve açının türüne göre sıralandı.</p>${R.P.slice(0, n).map(kart).join('')}${R.P.length > n ? `<details><summary>Diğer ${R.P.length - n} transit</summary>${R.P.slice(n).map(x => `<button class="sat" data-t="${x.k[0]?.t ?? x.enT}">${g(x.p)}<span>${x.p.ad} ${asA(x)} ${x.h.ad}</span><span class="dim">${tarihK(x.k[0]?.t ?? x.enT)}</span><small>${x.anlam}.</small></button>`).join('')}</details>` : ''}`;
  if (R.ay.length) h += `<h2>Ay'ın seyri</h2>` + R.ay.map(x => `<button class="sat" data-t="${x.t}"><span class="g">☽</span><span>Ay ${M.DE[x.s]}</span><span class="dim">${kisaT(x.t)} ${saat(x.t)}</span><small>Ruh hâli ${M.BURC[x.s][0]}.</small></button>`).join('');
  if (R.evre.length) h += `<h2>Yeniay ve dolunaylar</h2>` + R.evre.map(e => `<button class="sat" data-t="${e.t}"><span class="g">☽</span><span>${e.ad} ${M.DE[Math.floor(e.lon / 30)]}${e.tut ? `, <span class="z">${e.tut}</span>` : ''}</span><span class="dim">${kisaT(e.t)} ${saat(e.t)}</span><small>${e.ev}. evinde ${e.ad === 'Yeniay' ? 'yeni başlangıç' : 'sonuç ve görünürlük'}: ${M.EV[e.ev - 1]}.</small></button>`).join('');
  if (R.dur.length) h += `<h2>Geri gidişler</h2>` + R.dur.map(d => `<button class="sat" data-t="${d.t}">${g(d.p)}<span>${d.p.ad} ${d.geri ? 'geri gitmeye başlıyor' : 'ileri dönüyor'}</span><span class="dim">${tarihK(d.t)}</span><small>${M.DE[Math.floor(d.lon / 30)]}. ${d.geri ? 'Bu gezegenin konularını gözden geçirme dönemi sayılır' : 'Bekleyen konuların yeniden ilerlediği düşünülür'}.</small></button>`).join('');
  return h + `<h2>Arka plandaki gezegenler</h2>` + R.evler.map(e => sat([g(e.p), e.p.ad], `${e.ev.join(', ')}. ev`, `${bas(M.KISA[e.p.id])}: ${e.ev.slice(0, 3).map(v => M.EV[v - 1]).join('; ')}.`)).join('') + `<p class="dim" style="margin-top:16px">Tarihler hesaplanmış konumlardır. Yorumlar geleneksel sembolizmin özetidir, öngörü gücüne dair bilimsel kanıt yoktur; önemli kararları buna dayandırma.</p>`;
}
/* ---- para, iş, ilişkiler, aile ---- */
/* durum simgeleri: yolun kesiti ve üzerinde bir top. İniş akıcı, düz yol sakin, dalgalı yol hareketli, yokuş emek ister */
const YOL = { D: ['M1 5L23 21', 8, 5.500, 'in'], d: ['M1 11L23 18', 9, 8.700, 'in'], s: ['M1 18H23', 12, 13, 'duz'], c: ['M1 17q3.700-7 7.300 0t7.300 0t7.400 0', 12, 13.500, 'dal'], z: ['M1 18L23 11', 9, 10.600, 'cik'], Z: ['M1 21L23 5', 9.500, 9.800, 'cik'] };
const simge = k => { const [y, x, t, c] = YOL[k]; return `<svg class="sim" viewBox="0 0 24 24" aria-hidden="true" style="color:${DURUM[k][1]}"><path d="${y}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle class="${c}" cx="${x}" cy="${t}" r="3.600" fill="#fff"/></svg>`; };
const KUR = { D: 'Destek belirgin biçimde olağanının üstünde.', d: 'Destek, olağanına göre öne çıkıyor.', s: 'İki yön de olağanının altında; düzen kendi akışında.', c: 'Destek ve emek birbirine yakın; hareket var, yönü seçimlerin belirler.', z: 'Olağanından biraz daha fazla emek ve düzen ister.', Z: 'Olağanından belirgin biçimde fazla emek ister; işi küçük adımlara bölmek önemli.' };
const cumle = (i, x, y) => AYR[ALAN[i].id][x.id]?.[y] || '';
/* dönemin geneli kutu sayılarına göre belirlenir; metin ile takvim çelişmez */
const genel = V => { const o = V.reduce((r, [d, z]) => [r[0] + d / V.length, r[1] + z / V.length], [0, 0]).map(Math.round); return { d: o[0], z: o[1], k: (() => { const n = { d: 0, s: 0, c: 0, z: 0 }; V.forEach(([d, z]) => n[durum(d, z).toLowerCase()]++); const f = (n.d - n.z) / V.length; return n.s > V.length / 2 ? 's' : f >= .2 ? 'd' : f <= -.2 ? 'z' : 'c'; })() }; };
const BIR = { gun: 'gün', hafta: 'hafta', ay: 'ay', ceyrek: 'üç aylık dilim', yil: 'yıl' };
function sayim(V, tip) { const n = { a: 0, s: 0, c: 0, e: 0 }; V.forEach(([d, z]) => n[{ D: 'a', d: 'a', s: 's', c: 'c', z: 'e', Z: 'e' }[durum(d, z)]]++); const l = [['a', 'akıcı'], ['s', 'sakin'], ['c', 'hareketli'], ['e', 'emek isteyen']].filter(x => n[x[0]]).map(x => `${n[x[0]]} ${x[1]}`); return `${V.length} ${BIR[tip]} içinde ${l.join(', ')}`; }
function alanCumle(s, i, R) { // [genel, destek, emek]
  const de = AL.neden(s.td, R.gun, i, 0), ze = AL.neden(s.tz, R.gun, i, 1);
  return [s.md >= 25 && de.length ? `En çok ${tarihK(s.td)} civarında: ${de.map(x => x.ad).join(' ve ')}. ${cumle(i, de[0], 0)}` : 'Bu dönemde belirgin bir destek yoğunluğu yok; alıştığın yöntemle ilerlemek yeterli.', s.mz >= 25 && ze.length ? `En çok ${tarihK(s.tz)} civarında istenir: ${ze.map(x => x.ad).join(' ve ')}. ${cumle(i, ze[0], 1)}` : 'Bu dönemde fazladan emek isteyen belirgin bir yoğunluk yok.'];
}
const dilimAd = q => { const d = new Date(q.a), y = d.getFullYear(); return q.tip === 'gun' ? `${kisaT(q.a)} ${GUN[d.getDay()]}` : q.tip === 'hafta' ? `${kisaT(q.a)} – ${kisaT(q.b - 1)}` : q.tip === 'ay' ? `${AY[d.getMonth()]} ${y}` : q.tip === 'ceyrek' ? `${AY[d.getMonth()]} – ${AY[d.getMonth() + 2]} ${y}` : String(y); };
let alK = null; // ekrandaki dönem: canlı güncelleme için
function alanYorum(r, R) {
  const Z = AL.seri(r.a, r.b), Q = []; for (let q = dilim(r.a, R.gun); q.a < r.b; q = dilim(q.b + 36e5, R.gun)) Q.push(q); const V = Q.map(q => AL.ort(q, R.gun)); alK = { r, gun: R.gun, Q, V, Z };
  const kis = (q, i) => { const d = new Date(q.a); return q.tip === 'gun' ? (Q.length <= 10 ? GK[d.getDay()] : (d.getDate() - 1) % 7 ? '' : d.getDate()) : q.tip === 'hafta' ? (Q.length <= 9 || i % 2 === 0 ? `${d.getDate()}.${d.getMonth() + 1}` : '') : q.tip === 'ay' ? (Q.length <= 12 ? (kap900() || i % 2 === 0 ? AY[d.getMonth()].slice(0, 3) : '') : i % 3 ? '' : AY[d.getMonth()].slice(0, 3)) : q.tip === 'ceyrek' ? (d.getMonth() ? '' : String(d.getFullYear())) : (Q.length <= 8 || i % 3 === 0 ? String(d.getFullYear()) : ''); };
  alK.G = ALAN.map((_, i) => genel(V.map(v => v[i])));
  const gor = {}, su = Date.now(); alK.Y = ALAN.map((a, i) => { if (r.b <= su) return ''; const s = Z[i], A = ADIM[a.id], tepe = l => l.reduce((m, v, n) => s.t[n] >= su - DAY && (m < 0 || v > l[m]) ? n : m, -1), nd = tepe(s.d), nz = tepe(s.z); // yalnızca dönemin kalan kısmı
    const vd = s.d[nd] ?? 0, vz = s.z[nz] ?? 0, y = vz > vd ? 1 : 0, tam = y ? s.tz : s.td, t = tam >= su - DAY ? tam : s.t[y ? nz : nd], [e] = Math.max(vd, vz) >= 25 ? AL.neden(t, R.gun, i, y) : []; if (!e || !YONU[e.id]) return `Yönün <b>düzenini korumak</b>: ${A[2]}. Uzak durulacak: ${a.k}.`;
    const m = (INSAN.has(a.id) ? YONU_I : YONU)[e.id][y], bir = gor[m] ? m.replace(/^Yönün (<b>.*?<\/b>).*$/, 'Burada da yönün aynı: $1.') : m; gor[m] = 1; return `${bir} ${t > su + 2 * DAY ? `<b>${tarihK(t)}</b> civarında ${A[y]}` : bas(A[y])}. Uzak durulacak: ${a.k}.`; });
  return `<h2>Para, iş, ilişkiler, aile</h2><p>Renkler olacak olayları değil, ne kadar emek gerektiğini gösterir. Her kutu, senin kendi olağan düzeyinle karşılaştırılır.</p>
    <div class="lej">${Object.keys(DURUM).map(k => `<span>${simge(k)}${DURUM[k][0]}</span>`).join('')}</div>
    <div class="tkv" style="--n:${Q.length};--bos:${Q.length > 20 ? 1 : 3}px"><span></span>${Q.map((q, i) => `<small>${kis(q, i)}</small>`).join('')}${ALAN.map((a, i) => `<span>${a.kisa}</span>${Q.map((q, j) => { const k = durum(...V[j][i]); return `<button data-dl="${j}" data-ai="${i}" style="background:${DURUM[k][1]}" aria-label="${a.ad}, ${dilimAd(q)}: ${DURUM[k][0]}"></button>`; }).join('')}`).join('')}</div>
    <div id="dlN" class="dln" aria-live="polite"></div>`
    + ALAN.map((a, i) => { const G = alK.G[i], z = AL.zemin[i], [cd, ce] = alanCumle(Z[i], i, R); return `<div class="art" id="al-${a.id}"><h3>${a.ad}</h3>
      <div class="cbk"><div class="cbs"><span>Emek</span><span id="cs${i}"></span><span>Destek</span></div><div class="cbb"><i><u id="cz${i}"></u><em style="right:50%"></em></i><i><u id="cd${i}"></u><em style="left:50%"></em></i></div></div>
      <p>${a.m[G.k]} ${bas(sayim(V.map(v => v[i]), Q[0].tip))}.</p><p><b class="y">Destek:</b> ${cd}</p><p><b class="em">Emek:</b> ${ce}</p><p class="dim">Doğum zemini: ${a.ana}. ev ${S.SIGNS[z.burc]} burcunda, yöneticisi ${z.y.ad} ${z.y.ev}. evde; bu konu ${M.EV[z.y.ev - 1]} ile bağlantılı okunur.${z.icinde.length ? ` Bu evde ${z.icinde.map(p => p.ad).join(', ')} var.` : ''}</p>${alK.Y[i] ? SONSOZ(alK.Y[i]) : `<p><b>Odak:</b> ${a.f}. Uzak durulacak: ${a.k}.</p>`}</div>`; }).join('')
    + `<p class="dim" style="margin-top:12px">Çubuklar seçili kutunun değeri, beyaz çizgi senin olağan düzeyin. Çizgiyi aşan taraf, ömür boyu seyrinin yarısından yoğun demektir. Bu bölüm yatırım, iş ya da ilişki tavsiyesi değildir; geleneksel ev ve yönetici eşleştirmesinin özetidir.</p>`;
}
/* soru kutusu: soruyu konuya, beden bölgesine ya da evlere bağlar ve tarih aralıklarıyla cevaplar */
let kK = '', KA = null; const YON12 = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'], BURCGEZ = { mars: 0, venus: 1, mercury: 2, moon: 3, sun: 4, jupiter: 8, saturn: 9, uranus: 10, neptune: 11, pluto: 7 };
const SORU_KUTU = () => `<form id="kof"><label class="t">Sorun ne hakkında?<input id="koM" maxlength="120" enterkeyhint="go" placeholder="Örneğin: eklemlerim, ev alımı" value="${esc(st.konu)}"></label><div class="t"><button class="ana">Yorumla</button></div></form>`;
function konuYorum(r, R) {
  const q0 = soruCoz(st.konu || ''); if (!q0) return ''; const { l, dur, tibbi, bolge = -1, genel: gnl, bilinen, sik, niyet } = q0; if (dur) return `<div class="art kon"><p role="status">${dur}</p></div>`;
  const sim = Date.now(), ile = r.b > sim, P0 = R.P.filter(x => x.p.id !== 'chiron' && x.h.id !== 'chiron' && (!ile || x.pen.at(-1).b > sim)), yonu = x => AL.yon(x.p.id, x.asp, x.h.id), burc = x => Math.floor(S.mod(x.h.lon) / 30);
  const kt = t => { const d = new Date(t); return `${d.getDate()} ${AY[d.getMonth()]}${raporYil ? ' ' + d.getFullYear() : ''}`; };
  const ara = x => x.pen.filter(p => !ile || p.b > sim).slice(0, 2).map(p => { const a = kt(p.a), b = kt(Math.min(p.b, r.b - 1)); const A = new Date(p.a), B = new Date(Math.min(p.b, r.b - 1)); return a === b ? a : A.getMonth() === B.getMonth() && A.getFullYear() === B.getFullYear() ? `${A.getDate()}–${b}` : `${a} – ${b}`; }).join(' ve ');
  const ilk = x => x.pen.find(p => !ile || p.b > sim)?.a ?? 0, git_ = x => x.k.find(k => !ile || k.t > sim)?.t ?? Math.max(x.enT, ile ? sim : 0), evet = /\b(m[iu]|m[iu]y[iu]m|m[iu]s[iu]n|m[iu]y[iu]z)\b/.test((st.konu || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ü/g, 'u'));
  const don = `<p class="dim">${trh(r.a)} – ${trh(r.b - 1)} için okundu.${harita.kisi.belirsiz ? ' Doğum saatin kesin olmadığı için evlere dayanan kısım değişebilir.' : ''}</p>`, son = s => `<p class="dim">${s} Geleneksel astrolojinin dilidir, bilimsel öngörü değildir.</p>`, hek = 'Hastalık ya da iyileşme göstermez; bir şikâyetin varsa bu tarihleri beklemeden hekime git.';
  /* en güçlü pencereler; aynı gezegen üst üste seçilirse ağırlığı düşer */
  const sec = (l, n) => { const o = [], say = {}; l = [...l]; while (o.length < n && l.length) { l.sort((a, b) => b.w / (1 + (say[b.x.p.id] || 0)) - a.w / (1 + (say[a.x.p.id] || 0))); const a = l.shift(); say[a.x.p.id] = (say[a.x.p.id] || 0) + 1; o.push(a); } return o; };
  const cumA = (f, id, y) => f === 'saglik' ? SAGLIK[id][y] : (AILE[f] || AYR[f])?.[id]?.[y] || '';
  const evAd = e => EVKONU[e - 1][0].toLocaleLowerCase('tr'), KL = kalip(harita);
  /* etkinin bu haritada nereye sıçradığı: doğum noktasının evi ve yönettiği evler */
  const nedenSana = x => { if (['ac', 'mc'].includes(x.h.id)) return ` ${x.p.ad} bunu ${x.gev}. evinden yapıyor: kaynak ${evAd(x.gev)}.`; const y = yonettigi(harita, x.h.id).filter(e => e !== x.ev); return ` <b>Sende karşılığı:</b> ${x.h.ad} doğum haritanda ${x.ev}. evde (${evAd(x.ev)})${y.length ? ` ve ${y.map(e => `${e}. evi (${evAd(e)})`).join(', ')} yönetiyor; etki oraya da sıçrar` : ''}.`; };
  /* geçiş, doğumdaki aynı açıyı ya da T-kareyi yeniden çalıştırıyor mu */
  const yanki = (x, y) => { const d = x.p.id !== x.h.id && dogumAcisi(harita, x.p.id, x.h.id), c = d && cift(x.p.id, x.h.id), t = KL.tkare && [KL.tkare.tepe, ...KL.tkare.uc].some(p => p.id === x.h.id); return (d ? ` <b>Bu sana tanıdık:</b> doğumunda da ${x.p.ad} ile ${x.h.ad} arasında ${d.asp.ad} var${c ? ` (${(d.asp.a === 0 ? c[0] : d.asp.k === 'y' ? c[1] || c[0] : c[2] || c[0]).toLocaleLowerCase('tr')})` : ''}; ${d.asp.k === 'z' ? (y ? 'eski bir düğüm yeniden sıkışıyor' : 'eski düğüm bu kez çözülmeye yaklaşıyor') : y ? 'iyi bildiğin bir yan bu kez sınanıyor' : 'doğuştan gelen bir gücün uyanıyor'}.` : '') + (t && y ? ` Haritandaki T-karenin ${KL.tkare.tepe.id === x.h.id ? 'tepesine' : 'bir ucuna'} dokunduğu için sıradan bir geçişten daha derin hissedilir.` : ''); };
  /* doğum haritasının bu konudaki sözü ve dönemle birleşimi */
  const sozu = (k, m, g) => { const v = vaat(harita, k), ev = k.ana, b = Math.floor(v.yon.lon / 30); return `<p><b>Haritanın sözü:</b> ${bas(evAd(ev))} sende <b>${SOZDUZ[v.duzey]}</b>. ${ev}. evin ${S.SIGNS[Math.floor(S.mod(harita.cusps[ev - 1]) / 30)]} burcunda; yöneticisi ${v.yon.ad} ${M.DE[b]}, ${v.yon.ev}. evde: düğüm orada çözülür (${evAd(v.yon.ev)}).${v.arti ? ` <b class="y">Dayanağın:</b> ${v.arti[1]}.` : ''}${v.eksi ? ` <b class="em">Zayıf yanın:</b> ${v.eksi[1]}.` : ''}${harita.kisi.belirsiz ? ' Doğum saatin kesin olmadığından ev kısmı değişebilir.' : ''}</p>${BIRLIKTE[m] ? `<p><b>İkisi birlikte:</b> ${BIRLIKTE[m][v.duzey][g]}</p>` : ''}`; };
  /* seçilen işaretlerin dönemin ne kadarını kapladığı */
  const kapla = l => { const a = l.flatMap(o => o.x.pen).map(p => [Math.max(p.a, r.a, ile ? sim : 0), Math.min(p.b, r.b)]).filter(p => p[1] > p[0]).sort((p, q) => p[0] - q[0]); let t = 0, u = 0; for (const [p, q] of a) { if (q > u) { t += q - Math.max(p, u); u = q; } } const gun = Math.round(t / DAY), ay = Math.round(gun / 30.4); return ay >= 2 ? `yaklaşık ${ay} ayında` : gun >= 21 ? 'yaklaşık bir ayında' : `${Math.max(1, gun)} gününde`; };
  const nedeni = (o, f) => { const c = (f && (cumA(f, o.x.p.id, o.y) || '').split(/[;.]/)[0].replace(/^./, h => h.toLocaleLowerCase('tr'))) || GECIS[o.x.p.id]?.[o.x.h.id]?.[o.y]?.split(',')[0]; return `${o.x.p.ad} ${o.x.asp.ad} ${o.x.h.ad}${c ? `: ${c}` : ''}`; };
  function anlatim(D, Z, met, sade) { // destek ve dikkat pencerelerini tarih sırasıyla anlatır
    const gor = {}, yer = {}; return [...D, ...Z].sort((a, b) => ilk(a.x) - ilk(b.x)).map(o => {
      const { x, y } = o, a = x.p.id + y, yeni = !gor[a]; gor[a] = 1; const kes = x.k.filter(k => !ile || k.t > sim), ev = x.ev && x.h.id !== 'ac' && x.h.id !== 'mc' ? ` (${x.ev}. ev: ${M.EV[x.ev - 1]})` : '';
      return `<button class="sat uz" data-t="${git_(x)}">${g(x.p)}<span><b>${ara(x)}</b></span><b class="${y ? 'em' : 'y'}">${y ? 'Dikkat' : 'Destek'}</b><small>${o.ad ? `<b>${o.ad}.</b> ` : ''}${!sade || sade === 2 ? (o.ev && EVAILE[o.ev - 1] === 'saglik' ? '' : (ciftCumle(x.p.id, x.h.id, y) || (yeni ? GIRIS[x.p.id][y] : '')) + ' ') : ''}${met(o, yeni)}${o.kl ? ' <b>Bu sorunun klasik işaretidir.</b>' : ''}${yer[x.h.id] ? '' : (yer[x.h.id] = 1, sade && sade !== 2 ? ` Sende dokunduğu yer: ${KONU[x.h.id]}${ev}.` : nedenSana(x))}${sade && sade !== 2 ? '' : yanki(x, y)}${kes.length ? ` En güçlü ${kes.length > 1 ? 'günleri' : 'günü'} ${kes.slice(0, 3).map(k => kt(k.t)).join(', ')}.` : ''}${kes.length > 2 ? ' Konu ilkinde açılır, ortada yeniden gözden geçirilir, sonuncusunda bağlanır.' : kes.length === 2 ? ' İlkinde açılan konu ikincisinde sonuca bağlanır.' : ''} <span class="dim">${x.p.ad} ${x.asp.ad} ${x.h.ad}.</span></small></button>`;
    }).join('');
  }
  const tarihler = l => [...l].sort((a, b) => ilk(a.x) - ilk(b.x)).map(o => ara(o.x)).join('; ');
  const yol = (D, Z, f) => { const p = PLAN[f], C = D.flatMap(d => d.x.pen.flatMap(a => Z.flatMap(z => z.x.pen.map(b => [Math.max(a.a, b.a, ile ? sim : 0), Math.min(a.b, b.b)])))).filter(x => x[1] - x[0] > DAY).sort((a, b) => a[0] - b[0])[0]; return `<p style="margin-top:14px"><b>Yol haritan</b></p>${D.length ? `<p><b class="y">${tarihler(D)}:</b> ${p[0]}.</p>` : ''}${Z.length ? `<p><b class="em">${tarihler(Z)}:</b> ${p[1]}.</p>` : ''}<p><b>Kalan zamanda:</b> ${p[2]}.</p>${C ? `<p>${kt(C[0])} – ${kt(Math.min(C[1], r.b - 1))} arasında destek ile dikkat üst üste biniyor: ilerle, ama her adımı denetleyerek.</p>` : ''}`; };
  const guclu = l => { if (!l.length) return ''; const x = [...l].sort((a, b) => b.w - a.w)[0].x, t = git_(x), p = x.pen.find(p => t >= p.a - DAY && t <= p.b + DAY) || x.pen.find(p => !ile || p.b > sim); return ara({ pen: [p] }); }, N = R.gun <= 10 ? 2 : 3;
  const evZ = (n, z, konu) => { const b = z.burc, y = z.y; return `<p><b>Doğum haritan ne diyor:</b> ${konu} evi ${n}. ev, sende ${S.SIGNS[b]} burcunda. ${S.SIGNS[b]} ${M.BURC[b][0]}; bu konuda senin doğal yolun da bu. Tökezlediğin yer: ${M.BURC[b][1]}. Evin yöneticisi ${y.ad} ${y.ev}. evde ve ${M.DE[Math.floor(y.lon / 30)]}: işin düğümü şu alanda çözülür: ${M.EV[y.ev - 1]}.${z.icinde.length ? ` Bu evde ${z.icinde.map(p => p.ad).join(', ')} bulunuyor; ${z.icinde.map(p => M.KISA[p.id]).join(', ')} bu konuya doğrudan karışır, yani hayatında hafif geçmez.` : ''}</p>`; };
  const enG = l => [...l].sort((a, b) => b.w - a.w)[0], topla = l => l.reduce((t, o) => t + o.w, 0);
  /* D: destek, Z: dikkat pencereleri; y: 0 ilerle, 1 dikkat et, 2 hazırlan */
  const sonSoz = (D, Z, kn, y = topla(Z) > topla(D) ? 1 : 0, sg) => { if (!ile) return ''; const A = ADIM[kn], d = enG(D), z = enG(Z), o = y === 1 ? z || d : d || z, q = o === z && o ? 1 : 0; if (!o) return SONSOZ(`Yönün <b>düzenini korumak</b>: seni iten ya da durduran güçlü bir işaret yok. ${bas(A[2])}.`);
    const bir = y === 2 ? 'Yönün <b>beklemek değil, hazırlanmak</b>: bu dönemi zemin kurmaya ayır.' : sg ? (q ? 'Yönün <b>yavaşlamak ve dinlenmek</b>: bedenini zorlayarak değil, koruyarak ilerle.' : 'Yönün <b>güçlenmek</b>: küçük ama her gün yapılan bir düzen kur.') : (INSAN.has(kn) || INSAN.has(HANGI[kn]) ? YONU_I : YONU)[o.x.p.id][q];
    return SONSOZ(`${bir} ${y === 2 ? `${bas(A[2])}${d ? `; ${aras(guclu([d]))}${A[0]}` : ''}` : adimlar(d, z, A[0], A[1])}.`); };
  /* iki adımı tarih sırasıyla söyler; aralıklar çakışıyorsa hangisinin ne zaman geçerli olduğunu belirtir */
  const penG = o => { const t = git_(o.x), p = o.x.pen.find(p => t >= p.a - DAY && t <= p.b + DAY) || o.x.pen.find(p => !ile || p.b > sim); return [p.a, Math.min(p.b, r.b - 1)]; };
  const adimlar = (d, z, a0, a1) => { if (!d || !z) return d ? aras(guclu([d])) + a0 : aras(guclu([z])) + a1; const [da, db] = penG(d), [za, zb] = penG(z), D_ = aras(guclu([d])) + a0, Z_ = aras(guclu([z])) + a1;
    const B0 = Math.max(da, ile ? sim : 0), Z0 = Math.max(za, ile ? sim : 0); if (Math.abs(B0 - Z0) < 2 * DAY && Math.abs(db - zb) < 2 * DAY) return `${Z_}; bunu yaptıktan sonra ${a0}`; // iki aralık neredeyse aynı
    if (db < za) return `${D_}; ${Z_}`; if (zb < da) return `${Z_}; ${D_}`;
    if (da >= za && db <= zb) return `${Z_}; tek istisna ${guclu([d])}: o günlerde ${a0}`; if (za >= da && zb <= db) return `${D_}; yalnızca ${guclu([z])} günlerinde ${a1}`;
    return za < da ? `${Z_}; <b>${kt(zb)}</b> sonrasında ${a0}` : `<b>${kt(za)}</b> tarihine kadar ${a0}; sonra ${a1}`; };
  /* tek konulu niyet hesabı dışında kalan sorular (genel, sağlık, beden bölgesi) için evet/hayır hükmü */
  const hukum = (il, y, sg) => { const m = { odul: 'iyi', terfi: 'iyi' }[niyet] || niyet; if (!['sorun', 'iyi', 'ayril'].includes(m) || (sg && m === 'ayril')) return ''; const o = siddet(harita, r.a, r.b, il, () => 1, (id, q, hid) => { const v = AL.yon(id, q, hid); return m === 'iyi' ? v === 0 : m === 'sorun' ? v === 1 : v === 1 || id === 'uranus' || id === 'pluto'; }), n = duzey(o); return `${sg ? HUKUM.saglik(y, m, n) : HUKUM[m](y)[n]} Ömrün boyunca aynı uzunluktaki dönemlerin %${o >= 50 ? o : 100 - o} kadarı bundan daha ${m === 'iyi' ? (o >= 50 ? 'sönüktü' : 'parlak') : o >= 50 ? 'sakindi' : 'yoğun'}. `; };
  if (gnl) { // tek konuya bağlanmayan soru: 12 evden en belirgin olanlar
    const ad = []; for (const x of P0) { const y = yonu(x); harita.cusps.forEach((c, i) => { const ev = i + 1, w = (x.ev === ev || (x.h.id === 'ac' && ev === 1) || (x.h.id === 'mc' && ev === 10) ? 1 : 0) || (YON12[Math.floor(S.mod(c) / 30)] === x.h.id ? .7 : 0); if (w) ad.push({ x, y, ev, w: w * x.w }); }); }
    ad.sort((a, b) => b.w - a.w); const se = y => { const e = new Set, t = new Set, o = []; for (const a of ad) if (a.y === y && !e.has(a.ev) && !t.has(a.x) && o.length < 4) { e.add(a.ev); t.add(a.x); o.push({ ...a, ad: EVKONU[a.ev - 1][0] }); } return o; }, D = niyet === 'sorun' ? [] : se(0), Z = ['iyi', 'odul', 'terfi'].includes(niyet) ? [] : se(1), en = l => [...l].sort((a, b) => b.w - a.w)[0], d0 = en(D), z0 = en(Z);
    return `<div class="art kon"><h3>${{ sorun: 'Nerede sorun olabilir', iyi: 'Güzel şeyler nereden gelebilir', ayril: 'Neler değişebilir' }[niyet] || 'Dönemin öne çıkan konuları'}</h3>${bilinen ? '' : '<p>Soruyu tek bir konuya bağlayamadım, dönemin geneline göre cevapladım. Konunun adını yazarsan daraltırım.</p>'}${don}
      <p><b>Kısa cevap:</b> ${hukum(p => ['sun', 'moon', 'ac', 'mc'].includes(p.id) ? 1 : ['mercury', 'venus', 'mars'].includes(p.id) ? .6 : 0, 'hayatında')}${d0 ? `En çok yol alacağın alan <b>${d0.ad.toLocaleLowerCase('tr')}</b>, en güçlü zamanı ${guclu([d0])}. ` : ''}${z0 ? `En çok dikkat isteyen alan <b>${z0.ad.toLocaleLowerCase('tr')}</b>, özellikle ${guclu([z0])}. ` : ''}${d0 && z0 ? (d0.w > z0.w * 1.2 ? 'Destek ağır basıyor; istediğini geciktirme.' : z0.w > d0.w * 1.2 ? 'Dikkat tarafı ağır basıyor; az işe odaklan, onu tam bitir.' : 'İki taraf dengede; doğru işi doğru zamana koyarsan kazanırsın.') : ''}</p>
      ${anlatim(D, Z, o => `${niyet && NTUR[niyet] && EVAILE[o.ev - 1] !== 'saglik' ? NTUR[niyet][o.x.p.id].join(' ') + ' ' : ''}${cumA(EVAILE[o.ev - 1], o.x.p.id, o.y)} ${o.y ? 'Yapacağın: ' + EVKONU[o.ev - 1][2] : bas(EVKONU[o.ev - 1][1])}.`)}${D.length || Z.length ? (() => { const a = !z0 || (d0 && d0.w >= z0.w) ? [d0, 0, z0] : [z0, 1, d0], A = o => ADIM[o.ev === 9 ? 'uzak' : EVAILE[o.ev - 1]][o.y]; return ile ? SONSOZ(`${EVAILE[a[0].ev - 1] === 'saglik' && a[1] ? 'Yönün <b>gücünü korumak</b>: önce tempoyu ayarla, sonra yeni iş aç.' : (INSAN.has(EVAILE[a[0].ev - 1]) ? YONU_I : YONU)[a[0].x.p.id][a[1]]} ${adimlar(d0, z0, d0 && A(d0), z0 && A(z0))}.`) : ''; })() : ''}${son('')}</div>`;
  }
  if (bolge >= 0) { // beden bölgesi: o burçtaki doğum noktaları ve bölgenin yönetici gezegeni
    const [ad, , de, di] = BEDEN[bolge], u = P0.filter(x => burc(x) === bolge && x.h.id !== 'mc' || BURCGEZ[x.h.id] === bolge || (x.h.id === YON12[bolge] && ![7, 10, 11].includes(bolge))).map(x => ({ x, y: yonu(x), w: x.w })), D = sec(u.filter(o => !o.y), N), Z = sec(u.filter(o => o.y), N);
    const yid = Object.keys(BURCGEZ).find(k => BURCGEZ[k] === bolge) || YON12[bolge], yp = harita.pts.find(p => p.id === yid), ic = harita.pts.filter(p => Math.floor(p.lon / 30) === bolge && S.BODIES.some(b => b.id === p.id));
    return `<div class="art kon"><h3>${ad}</h3>${don}<p><b>Kısa cevap:</b> ${hukum(p => p.id !== 'mc' && Math.floor(S.mod(p.lon) / 30) === bolge || BURCGEZ[p.id] === bolge || p.id === yid ? 1 : 0, 'bu bölgede', 1)}${Z.length ? `En çok özen isteyen zaman <b>${guclu(Z)}</b>. ` : 'Bu dönemde bu bölge için öne çıkan bir dikkat aralığı yok. '}${D.length ? `Toparlanmak ve güçlendirmek için en iyi zaman <b>${guclu(D)}</b>.` : 'Belirgin bir destek aralığı da görünmüyor; düzenini korumak yeterli.'}</p>
      <p>${BEDENEK[bolge][0]}</p>${yp ? `<p><b>Doğum haritan ne diyor:</b> Bölgenin yöneticisi ${yp.ad} sende ${M.DE[Math.floor(yp.lon / 30)]}, ${yp.ev}. evde: beden bu mesajı en çok ${M.EV[yp.ev - 1]} yüzünden yorulduğunda verir.${ic.length ? ` ${S.SIGNS[bolge]} burcunda ${ic.map(p => p.ad).join(', ')} var, bu yüzden bölge sende belirgin.` : ''}</p>` : ''}
      ${anlatim(D, Z, (o, yeni) => `${yeni ? SAGLIK[o.x.p.id][o.y] + ' ' : ''}Bu bölge için: ${o.y ? di : de}.`, 1)}
      <p style="margin-top:14px"><b>Yol haritan:</b> ${BEDENEK[bolge][1]}${Z.length ? ` ${tarihler(Z)} aralığında yükü azalt.` : ''}${D.length ? ` ${tarihler(D)} aralığında egzersizi kademeli artır.` : ''}</p>${sik ? '<p><b>Şu an ağrın ya da şikâyetin varsa</b> önce hekime git; egzersizi de ona sorarak seç.</p>' : ''}${sonSoz(D, Z, 'saglik', undefined, 1)}${son(hek)}</div>`;
  }
  /* yavaş gezegenin bu evde kaldığı aralık */
  const evAra = (id, n) => { const ic = t => S.houseOf(S.lon(id, t), harita.cusps) === n, m = [0, .25, .5, .75, 1].map(q => r.a + (r.b - r.a) * q).find(ic); if (m === undefined) return null; const ad = 12 * DAY; let a = m, b = m, bos = 0; for (let t = m; bos < 32 && t > LO; t -= ad) ic(t) ? (a = t, bos = 0) : bos++; bos = 0; for (let t = m; bos < 32 && t < HI; t += ad) ic(t) ? (b = t, bos = 0) : bos++; return [a, b]; };
  function niyetCevap(k, z, tr, f, i) {
    const YAV = ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'], AGIR = { ayril: { uranus: 1.6, pluto: 1.4, saturn: 1.2, neptune: 1, mars: .5 }, odul: { jupiter: 1.8, sun: 1.3, venus: 1.1, saturn: 1, pluto: .7, uranus: .6, mercury: .5, mars: .5, neptune: .3 }, terfi: { saturn: 1.7, jupiter: 1.6, sun: 1, pluto: 1, mars: .6, mercury: .4, venus: .4, uranus: .6, neptune: .2 } }[niyet], evler = Object.keys(k.ev).filter(e => k.ev[e] >= .6).map(Number);
    const yon10 = YON12[Math.floor(S.mod(harita.cusps[9]) / 30)], yon11 = YON12[Math.floor(S.mod(harita.cusps[10]) / 30)], sahne = x => ['mc', 'sun', yon10].includes(x.h.id) ? 1 : [yon11, 'jupiter', 'ac'].includes(x.h.id) || x.ev === 10 ? .6 : 0;
    const mk = niyet === 'odul' || niyet === 'terfi'; let L = mk ? P0.map(x => ({ x, y: yonu(x), w: x.w * sahne(x) * (AGIR[x.p.id] || 0), il: sahne(x) })).filter(o => !o.y && o.w && !disarida('is', o.x.h.id, o.x.asp)) : tr.map(o => ({ ...o, il: KA.ilgi(o.x.h.id, i) })).filter(o => niyet === 'ayril' ? (AGIR[o.x.p.id] && (o.y || ['uranus', 'pluto'].includes(o.x.p.id))) : o.y === (niyet === 'sorun' ? 1 : 0)).map(o => ({ ...o, w: o.w * (AGIR?.[o.x.p.id] || 1) }));
    const sahneP = p => ['mc', 'sun', yon10].includes(p.id) ? 1 : [yon11, 'jupiter', 'ac'].includes(p.id) || p.ev === 10 ? .6 : 0, oran = siddet(harita, r.a, r.b, (p, gid) => mk ? sahneP(p) : ilgiE(k.id, gid, p.id, KA.ilgi(p.id, i)), id => AGIR ? AGIR[id] || 0 : 1, (id, q, hid) => { const v = AL.yon(id, q, hid); return mk || niyet === 'iyi' ? v === 0 && !disarida(k.id, hid, q) : niyet === 'sorun' ? v === 1 : v === 1 || id === 'uranus' || id === 'pluto'; }), G = duzey(oran);
    L = L.map(o => ({ ...o, w: o.w * (YAV.includes(o.x.p.id) ? 1.5 : 1) })); const A = sec(L, G + 1), ters = sec(tr.filter(o => niyet === 'sorun' || niyet === 'ayril' ? !o.y : o.y), 1)[0], b = z.burc, y = z.y, en1 = enG(A), m1 = niyet === 'sorun' || niyet === 'ayril' ? 'sorun' : 'iyi', bas_ = `<p><b>Kısa cevap:</b> ${(HUKUM[k.id] && ['guven', 'cocuk'].includes(k.id) && ['sorun', 'iyi'].includes(niyet) ? HUKUM[k.id](niyet) : HUKUM[niyet](YERDE[f]))[G]}${en1 ? ` ${G ? (m1 === 'sorun' ? 'Asıl nedeni' : 'Asıl kaynağı') : m1 === 'sorun' ? 'En çok hissedebileceğin işaret' : 'Küçük de olsa en iyi işaret'} <b>${nedeni(en1, mk ? '' : f)}</b>. En güçlü zamanı <b>${guclu(A)}</b>; ${m1 === 'sorun' ? 'baskı' : 'destek'} bu dönemin ${kapla(A)} hissedilir.` : ''} <span class="dim">${oran >= 50 ? `Ömründeki aynı uzunlukta dönemlerin %${oran} kadarından ${SIRA[niyet]}.` : `Ömründeki aynı uzunlukta dönemlerin %${100 - oran} kadarı bundan ${SIRA[niyet]}.`}</span></p>${sozu(mk ? KONULAR0.find(q => q.id === 'terfi') : k, m1, G > 1 ? 1 : 0)}`;
    const ge = evler.flatMap(e => R.evler.filter(v => YAV.includes(v.p.id) && v.ev.includes(e)).map(v => ({ p: v.p, e, a: evAra(v.p.id, e) }))).filter(v => v.a).sort((a, b) => k.ev[b.e] - k.ev[a.e]).slice(0, 2), ayY = t => { const d = new Date(t); return `${AY[d.getMonth()]} ${d.getFullYear()}`; };
    const arka = ge.length ? `<p><b>Arka plan:</b> ${ge.map((v, j) => `${v.p.ad} ${v.e}. evinden geçiyor (${ayY(v.a[0])} – ${ayY(v.a[1])}), ${j && ge[j - 1].e === v.e ? 'aynı alandan' : `yani ${M.EV[v.e - 1]} alanından`}. ${EVDEN[v.p.id][niyet]}`).join(' ')}</p>` : `<p><b>Arka plan:</b> Yavaş gezegenlerden hiçbiri bu dönemde konunun evinden geçmiyor; yani hikâye uzun değil, gün ve hafta ölçeğinde.</p>`;
    const JS = harita.pts.find(p => p.id === 'jupiter'), GN = harita.pts.find(p => p.id === 'sun'), na = (a, c) => { const d = Math.abs(S.wrap(a.lon - c)), q = S.ASPECTS.find(q => Math.abs(d - q.a) <= 6); return q; }, jg = na(JS, GN.lon), jm = na(JS, harita.mc);
    const dog = mk ? `<p><b>${niyet === 'terfi' ? 'Doğum haritanda yükselme' : 'Doğum haritanda tanınma'}:</b> Tepe noktan ${S.SIGNS[Math.floor(harita.mc / 30)]} burcunda; adını duyuran yanın şu: ${S.SIGNS[Math.floor(harita.mc / 30)]} ${M.BURC[Math.floor(harita.mc / 30)][0]}. Şansın simgesi Jüpiter ${JS.ev}. evde: takdir sana en çok ${M.EV[JS.ev - 1]} üzerinden gelir.${jg ? ` Doğumda Jüpiter ile Güneş ${jg.ad}: ${jg.k === 'y' || jg.a === 0 ? 'tanınma sana yakışır, istemekten çekinme.' : 'beklentin büyük; gelen takdir sana az görünebilir, küçük olanı da say.'}` : ''}${jm ? ` Jüpiter ile Tepe noktan ${jm.ad}: ${jm.k === 'y' || jm.a === 0 ? 'meslekte yükselme vaadi taşır.' : 'yükselmek için önce fazlalığı budaman gerekir.'}` : ''}</p>`
      : '';
    const satirlar = anlatim(A.filter(o => !o.y), A.filter(o => o.y), (o, yeni) => { const t = (k.id === 'guven' ? NTUR.guven : NTUR[niyet])[o.x.p.id]; return `${yeni && (k.id === 'guven' || mk) ? t[0] + ' ' : ''}${yeni && !mk ? cumA(f, o.x.p.id, o.y) + ' ' : ''}${yeni ? `<b>Yapacağın:</b> ${t[1][0].toLocaleLowerCase('tr') + t[1].slice(1)}` : ''}`; }, 2);
    const sonu = A.length ? Math.max(...A.map(o => Math.min(r.b, o.x.pen.at(-1).b))) : 0;
    const kapa = !A.length ? '' : niyet === 'sorun' ? `<p style="margin-top:14px"><b>Ne zaman hafifler:</b> ${sonu >= r.b - DAY ? 'Bu dönemin sonunda da sürüyor; hafiflemesi seçtiğin aralığın ötesinde.' : `${kt(sonu)} tarihinden sonra belirgin biçimde gevşiyor.`}${ters ? ` Nefes alacağın zaman ${guclu([ters])}: ${cumA(f, ters.x.p.id, 0)}` : ''}</p>` : niyet === 'ayril' ? `<p style="margin-top:14px"><b>Seni tutan:</b> ${ters ? `${guclu([ters])} aralığında ${ters.x.p.ad} ${ters.x.asp.ad} ${ters.x.h.ad} destek veriyor. ${cumA(f, ters.x.p.id, 0)}` : 'Bu dönemde bağı pekiştiren güçlü bir açı yok; kararı aceleye getirme.'}</p>` : `<p style="margin-top:14px"><b>Gölgesi:</b> ${ters ? `${guclu([ters])} aralığında tersine esen bir rüzgâr var. ${ciftCumle(ters.x.p.id, ters.x.h.id, 1) || cumA(f, ters.x.p.id, 1)}` : 'Bu dönemde önünü kesen belirgin bir açı yok.'}</p>`;
    return `<div class="art kon"><h3>${mk ? 'İş' : k.ad}: ${k.id === 'guven' ? 'ne kadar sınanıyor' : { sorun: 'sorun var mı', iyi: 'iyi bir şey var mı', odul: 'ödül var mı', ayril: 'kopuş var mı', terfi: 'yükselme var mı' }[niyet]}</h3>${don}${bas_}${OZELNOT[k.id] ? `<p>${OZELNOT[k.id]}</p>` : ''}${arka}${dog}${satirlar}${kapa}${sonSoz(niyet === 'sorun' || niyet === 'ayril' ? (ters ? [ters] : []) : A, niyet === 'sorun' || niyet === 'ayril' ? A : ters ? [ters] : [], mk ? niyet : niyet === 'ayril' ? (INSAN.has(f) ? 'ayril' : f === 'is' ? 'isayril' : f) : ADIM[k.id] ? k.id : f, niyet === 'sorun' || niyet === 'ayril' ? (G ? 1 : 0) : G ? 0 : 2)}
      <details><summary>Neye baktım</summary><p>${BAKILAN[niyet]} ${L.length ? `Bu dönemde ${L.length} işaret buldum; öne çıkan ${A.length} tanesini yazdım: ${A.map(o => `${o.x.p.ad} ${o.x.asp.ad} ${o.x.h.ad}`).join(', ')}.` : 'Bu dönemde hiçbirini bulamadım.'} Hükmü, dönemini kendi ömründeki aynı uzunlukta 160 dönemle karşılaştırarak verdim: sıran 100 üzerinden ${oran}.</p></details>${son(k.id === 'saglik' ? hek : '')}</div>`;
  }
  const c = [harita.t, harita.ac, harita.used, l.map(k => k.id)].join(); if (c !== kK) { KA = alanlar(harita, l); kK = c; }
  const Q = []; for (let q = dilim(r.a, R.gun); q.a < r.b; q = dilim(q.b + 36e5, R.gun)) Q.push(q); const V = Q.map(q => KA.ort(q, R.gun)), ort = q => (Math.max(q.a, r.a) + Math.min(q.b, r.b)) / 2;
  const et = (q, i) => { const d = new Date(q.a); return q.tip === 'gun' ? (Q.length <= 10 ? GK[d.getDay()] : (d.getDate() - 1) % 7 ? '' : d.getDate()) : q.tip === 'hafta' ? (Q.length <= 9 || i % 2 === 0 ? `${d.getDate()}.${d.getMonth() + 1}` : '') : q.tip === 'ay' ? (Q.length <= 12 ? (kap900() || i % 2 === 0 ? AY[d.getMonth()].slice(0, 3) : '') : i % 3 ? '' : AY[d.getMonth()].slice(0, 3)) : q.tip === 'ceyrek' ? (d.getMonth() ? '' : d.getFullYear()) : (Q.length <= 8 || i % 3 === 0 ? d.getFullYear() : ''); };
  return l.map((k, i) => {
    const v = V.map(x => x[i]), G = genel(v), sag = k.id === 'saglik', f = HANGI[k.id], z = KA.zemin[i];
    if (tibbi) return `<div class="art kon"><h3>${k.ad}</h3>${don}<p><b>Kısa cevap:</b> Bunun tarihini gökyüzü değil, hekimin belirler. Ameliyat, tedavi, ilaç ve gebelikte gün önermiyorum; bir randevuyu gökyüzüne göre erteleme.</p>${evZ(k.ana, z, 'Günlük düzen ve sağlık alışkanlıklarının')}<p><b>Bu dönem kendine nasıl bakarsın:</b> ${G.k === 'd' ? 'Toparlanma gücün yüksek okunuyor; yakınlarının desteğini kabul et, düzenini erkenden kur.' : G.k === 'z' ? 'Yük ağır okunuyor; işlerini azalt, yardım iste, iyileşmeye acele ettirme.' : 'Enerjin inip çıkabilir; iyi günlerinde yüklenme, dinlenmeyi baştan plana yaz.'}</p><p><b>Hekimine sor:</b> seçenekler neler, beklemenin riski ne, nasıl hazırlanmalıyım, iyileşme ne kadar sürer?</p>${son('')}</div>`;
    const tr = P0.filter(x => ilgiE(k.id, x.p.id, x.h.id, KA.ilgi(x.h.id, i))).map(x => ({ x, kl: isaret(k.id, x.p.id, x.h.id), sz: k.id !== 'cocuk' && isaret(k.id, x.p.id, x.h.id), y: KA.yon(x.p.id, x.asp, x.h.id), w: x.w * ilgiE(k.id, x.p.id, x.h.id, KA.ilgi(x.h.id, i)) * (k.ev[x.gev] ? 1.25 : 1) })).filter(o => o.y || !disarida(k.id, o.x.h.id, o.x.asp)), zor = tr.filter(o => o.y && o.w > 0).sort((a, b) => b.w - a.w).slice(0, 4), D = niyet === 'zaman' ? sec(tr.filter(o => !o.y).map(o => { const t = git_(o.x); return { ...o, w: o.w * (['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].includes(o.x.p.id) ? 1.5 : 1) * (zor.some(q => q.x.pen.some(p => t >= p.a && t <= p.b)) ? .25 : 1) }; }), 3) : sec(tr.filter(o => !o.y), N), Z = sec(tr.filter(o => o.y), niyet === 'zaman' ? 2 : N), gd = guclu(D), gz = guclu(Z);
    if (NTUR[niyet] && !sag) return niyetCevap(k, z, tr, f, i);
    const kisa = sag && ['sorun', 'iyi', 'odul'].includes(niyet) ? hukum(p => (v => v >= .35 ? v : 0)(KA.ilgi(p.id, i)), 'bedeninde', 1).trim() : sag ? { d: 'Bu dönem bedenin senden yana; yeni bir düzen kurarsan tutar.', z: 'Bu dönem bedenin yavaşlamanı istiyor; tempoyu sen düşürmezsen yorgunluk düşürür.', c: 'Enerjin inip çıkacak; iyi günlerde yüklenme, düşük günlerde kendini suçlama.', s: 'Belirgin bir iniş çıkış yok; düzenini koruman yeterli.' }[G.k] : evet ? { d: 'Evet, gökyüzü bu konuda arkanda.', z: 'Olabilir, ama kolay lokma değil; bu dönem hazırlık yapana çalışıyor.', c: 'Evet, ama zamanını seçersen. Aynı iş bir ay akar, öbür ay takılır.', s: 'Gökyüzü ne itiyor ne tutuyor; sonuç tamamen senin planına bağlı.' }[G.k] : { d: `${bas(YERDE[f])} rüzgâr arkandan esiyor; beklediğin adımı at.`, z: `${bas(YERDE[f])} bu dönem fazladan emek gerekiyor; acele eden yorulur, hazırlanan kazanır.`, c: `${bas(YERDE[f])} hareketli bir dönem: kapı da var, engel de. Zamanı seçen öne geçer.`, s: `${bas(YERDE[f])} sakin bir dönem; büyük bir kırılma görünmüyor.` }[G.k];
    const ya = R.evre.filter(e => e.ad === 'Yeniay' && k.ev[e.ev] >= .6 && (!ile || e.t > sim)).slice(0, 2), mr = [], md = R.dur.filter(d => d.p.id === 'mercury'); if (k.imza) { if (md[0] && !md[0].geri) mr.push([r.a, md[0].t]); md.forEach((d, j) => { if (d.geri) mr.push([d.t, md[j + 1]?.t ?? r.b]); }); } const mg = mr.filter(x => !ile || x[1] > sim).slice(0, 3);
    return `<div class="art kon"><h3>${k.ad}</h3>${don}<p><b>Kısa cevap:</b> ${niyet === 'zaman' && D.length ? `Sıralı olarak en uygun zamanlar: ${[...D].sort((a, b) => b.w - a.w).map((o, j) => `<b>${j + 1}) ${guclu([o])}</b>`).join(', ')}.${Z.length ? ` Daha temkinli olunacak zaman: <b>${[...Z].sort((a, b) => b.w - a.w).map(o => guclu([o])).join(', ')}</b>.` : ''}</p>` : `${kisa}${gd ? ` En güçlü zamanın <b>${gd}</b>.` : ''}${gz ? ` En çok dikkat isteyen zaman <b>${gz}</b>.` : ''}</p>`}${sag ? evZ(k.ana, z, 'Günlük düzen ve sağlık alışkanlıklarının') : (D.length || Z.length ? `<p>${D.length ? `<b class="y">Seni taşıyan:</b> ${nedeni(enG(D), f)}. ` : ''}${Z.length ? `<b class="em">Seni sınayan:</b> ${nedeni(enG(Z), f)}.` : ''}</p>` : '') + sozu(k, topla(Z) > topla(D) ? 'sorun' : 'iyi', 1)}
      ${anlatim(D, Z, (o, yeni) => sag ? `${yeni ? SAGLIK[o.x.p.id][o.y] + ' ' : ''}${o.x.h.id === 'mc' ? '' : `${BEDEN[burc(o.x)][0]} için: ${BEDEN[burc(o.x)][o.y ? 3 : 2]}.`}` : yeni ? cumA(f, o.x.p.id, o.y) : 'Aynı etki bu kez başka bir yanına dokunuyor; önceki tarihte öğrendiğini burada kullan.', sag) || '<p>Bu dönemde konuya dokunan güçlü bir açı yok; olağan düzeninde ilerler.</p>'}
      ${yol(D, Z, f)}${ya.length ? `<p><b>İlk adım için yeniay:</b> ${ya.map(e => `${tarihK(e.t)}, ${e.ev}. evinde`).join('; ')}. Niyetini bu günlerde koy, ilk telefonu bu günlerde et.</p>` : ''}${mg.length ? `<p><b>Merkür geri gidiyor:</b> ${mg.map(x => `${tarihK(x[0])} – ${tarihK(x[1])}`).join('; ')}. Bu günlerde imzadan önce her satırı ikinci kez oku; ertelenen bir dosya da geri dönebilir.</p>` : ''}<p><b>Gökyüzünden bağımsız denetle:</b> ${k.k}.</p>${sonSoz(D, Z, ADIM[k.id] ? k.id : f, niyet === 'zaman' || niyet === 'iyi' || kisa.includes('özel bir uyarı görmüyorum') ? 0 : undefined, sag)}
      <details><summary>Takvim ve dayanağı</summary><div class="tkv" style="--n:${Q.length};--bos:${Q.length > 20 ? 1 : 3}px"><span></span>${Q.map((q, j) => `<small>${et(q, j)}</small>`).join('')}<span>Konu</span>${Q.map((q, j) => { const u = durum(...v[j]); return `<button data-t="${ort(q)}" style="background:${DURUM[u][1]}" aria-label="${k.ad}, ${dilimAd(q)}: ${DURUM[u][0]}"></button>`; }).join('')}</div>
      <p style="margin-top:12px">${bas(sayim(v, Q[0].tip))}. Okunan alanlar: ${k.ne}.</p></details>
      ${son(sag ? hek : 'Para, sözleşme gibi kararların son sözü belgede ve bütçende olsun.')}</div>`;
  }).join('');
}
/* Yorumla'ya basılmadan bırakılan soru kaybolmaz: dönem, ses ya da PDF düğmesi de soruyu alır */
function soruAl() { const m = $('koM')?.value.trim().slice(0, 120); if (m === undefined || m === st.konu) return false; st.konu = m; ayarYaz(); return true; }
function konuAyarla(m) { // soruda zaman geçiyorsa dönem de ona göre seçilir
  st.konu = m.trim().slice(0, 120); const d = soruCoz(st.konu)?.donem; if (d) st.rap = d.tur ? { ...st.rap, tur: d.tur } : { tur: 'ozel', a: iso(d.a), b: iso(d.b) }; ayarYaz(); document.activeElement?.blur(); if (d) donemGoster(); else { const y = $('pan').scrollTop; panel(); $('pan').scrollTop = y; } $('kof')?.scrollIntoView({ block: 'start' });
}
/* tarih değiştikçe takvimdeki sütun, açıklama ve iki yana çubuklar güncellenir */
function alanCanli() {
  if (!alK || !$('dlN')) return; const { Q, V, G, gun } = alK, j = Q.findIndex(q => st.t >= q.a && st.t < q.b), i = alK.i ?? 0; if (alK.j === j && alK.si === i) return; alK.j = j; alK.si = i;
  document.querySelectorAll('.tkv button').forEach(b => { b.classList.toggle('on', +b.dataset.dl === j); b.classList.toggle('sec', +b.dataset.dl === j && +b.dataset.ai === i); });
  if (j < 0) $('dlN').innerHTML = '<p>Seçili tarih bu dönemin dışında; çubuklar dönem ortalamasını gösteriyor.</p>';
  else { const q = Q[j], k = durum(...V[j][i]), m = (q.a + q.b) / 2, [de] = AL.neden(m, gun, i, 0, 1), [em] = AL.neden(m, gun, i, 1, 1); $('dlN').innerHTML = `<h3>${simge(k)}<span>${dilimAd(q)}, ${ALAN[i].ad}: ${DURUM[k][0]}</span></h3><p>${KUR[k]}</p>${em ? `<p><b class="em">Emek:</b> ${cumle(i, em, 1)} <span class="dim">(${em.ad})</span></p>` : ''}${de ? `<p><b class="y">Destek:</b> ${cumle(i, de, 0)} <span class="dim">(${de.ad})</span></p>` : ''}`; }
  ALAN.forEach((a, i) => { const [d, z] = j < 0 ? [G[i].d, G[i].z] : V[j][i], k = j < 0 ? G[i].k : durum(d, z); $('cd' + i).style.width = d + '%'; $('cz' + i).style.width = z + '%'; $('cs' + i).innerHTML = simge(k) + DURUM[k][0]; });
}
/* zaman yolu ve harita üzerinde yol kesiti gibi okunan dört simge */
const mini = $('mini'); let miniK = '';
function miniCiz() {
  const v = !!(AL && st.ek.mini && st.v !== 'gunes'), kap = $('sahne'); if (kap.classList.contains('mg') !== v) { kap.classList.toggle('mg', v); SAHNE?.boyut(); } if (!v) return;
  const gun = alK && $('dlN') && st.t >= alK.r.a && st.t < alK.r.b ? alK.gun : st.span, D = AL.ort(dilim(st.t, gun), gun).map(x => durum(...x)), y = D.join(''); if (y === miniK && mini.childElementCount) return; miniK = y;
  if (!mini.childElementCount) mini.innerHTML = ALAN.map((a, i) => `<button data-al="${i}"><span class="ms"></span><span><b>${a.kisa}</b><small></small></span></button>`).join('');
  [...mini.children].forEach((b, i) => { if (b.dataset.k === D[i]) return; b.dataset.k = D[i]; b.querySelector('.ms').innerHTML = simge(D[i]); b.querySelector('small').textContent = DURUM[D[i]][2]; b.setAttribute('aria-label', `${ALAN[i].ad}: ${DURUM[D[i]][0]}, yorumunu aç`); });
}
mini.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.p = 'yorum'; st.ym = 'donem'; duzen = null; ayarYaz(); panel(); cetvel(); const h = $('al-' + ALAN[+b.dataset.al].id); if (h) $('pan').scrollTop += h.getBoundingClientRect().top - $('pan').getBoundingClientRect().top - 8; });
function raporMetin() {
  const r = aralik(), R = raporAl(r), n = DERS[st.rap.tur]; return [`${harita.kisi.ad}: ${trh(r.a)} – ${trh(r.b - 1)} transit yorumu`, '', ozet(R), 'Ne yapmalısın: ' + donemYon({ ...R, b: r.b }).replace(/<[^>]+>/g, ''), '', ...[...document.querySelectorAll('.kon')].flatMap(e => [...e.querySelectorAll('h3,p,.sat')].map(p => p.textContent.replace(/\s+/g, ' ').trim()).concat('')), ...AL.seri(r.a, r.b).map((s, i) => `${ALAN[i].ad}: ${ALAN[i].m[alK.G[i].k]} Destek: ${alanCumle(s, i, R)[0]} Emek: ${alanCumle(s, i, R)[1]}${alK.Y[i] ? ' Ne yapmalısın: ' + alK.Y[i].replace(/<[^>]+>/g, '') : ''}`), '', ...R.P.slice(0, n).flatMap(x => [`${x.p.ad} ${x.asp.ad} ${x.h.ad}`, `Etki: ${penT(x)}. ${kesT(x)}`, yoz(x).replace(/<[^>]+>/g, '') + gecis(x), alanEk(x).replace(/<[^>]+>/g, ''), `Fırsat: ${x.firsat}. Dikkat: ${x.dikkat}.`, '']), ...R.evre.map(e => `${kisaT(e.t)} ${saat(e.t)}: ${e.ad} ${M.DE[Math.floor(e.lon / 30)]}, ${e.ev}. ev${e.tut ? ', ' + e.tut : ''}`), '', 'Geleneksel sembolizmin özetidir; bilimsel öngörü değildir.'].join('\n');
}
/* seçilen dönemi çizelgeye ve 3D görünüme sığdır */
function donemGoster() { ayarYaz(); const r = aralik(); if (!r) return panel(); st.span = Math.max(1, Math.min(30681, (r.b - r.a) / DAY * 1.15)); const n = Date.now(); panel(); git(n >= r.a && n < r.b ? n : r.a); }
/* ---- PDF rapor: ekrandaki yorumun aynısı, harita görseliyle ---- */
let claudeInd = null; window.claude?.use?.('downloads').then(x => { claudeInd = x; }).catch(() => { });
async function pdfIndir(b) {
  const e = b.textContent, k = harita.kisi, m = st.ym; b.disabled = true; b.textContent = 'PDF hazırlanıyor'; await new Promise(r => setTimeout(r, 60));
  try {
    const r = aralik(), ad = { donem: ['Transit yorumu', r && `${trh(r.a)} – ${trh(r.b - 1)}`], dogum: ['Doğum haritası yorumu', `${k?.tarih.split('-').reverse().join('.')} ${k?.saat}, ${k?.yer}`], sinastri: ['Sinastri', `${k?.ad} ve ${harita.H2?.kisi.ad}`], yillik: ['Güneş dönüşü', `${harita.GD?.yil}–${harita.GD?.yil + 1}`] }[m];
    const kt = { donem: 'i', dogum: 'n', sinastri: 's', yillik: 'g' }[m], t = st.t; if (m === 'donem' && (t < r.a || t >= r.b)) st.t = r.a; const img = SAHNE ? SAHNE.foto(kt) : null, tar = trh(st.t); st.t = t; SAHNE?.guncelle();
    const l = { i: [['Doğum', '#a97400'], [`Transit (${tar})`, '#2f6fd0']], n: [['Doğum', '#a97400']], s: [[k.ad, '#a97400'], [harita.H2?.kisi.ad, '#c23f78']], g: [['Doğum', '#a97400'], ['Güneş dönüşü', '#1f8f55']] }[kt];
    if (m === 'donem') { st.t = r.b + DAY; alK.j = null; alanCanli(); st.t = t; } /* raporda çubuklar dönem ortalamasını gösterir */
    const blob = await pdfYap({ baslik: ad[0], alt: ad[1], kisi: k.ad, tarih: trh(Date.now()), img, lej: l, kap: $('pan') }), dosya = `Usturlap ${k.ad} ${ad[0]}`.replace(/[^\p{L}\d _-]/gu, '').trim().replace(/\s+/g, '_') + '.pdf';
    if (window.claude?.use) { if (!claudeInd) throw Error('Bu görünümde dosya indirilemiyor.'); await claudeInd.save({ filename: dosya, data: blob }); } else { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = dosya; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
    b.textContent = 'PDF hazır';
  } catch (x) { console.warn(x); b.textContent = /declin|cancel|denied/i.test(x?.code || '') ? 'İndirme iptal edildi' : 'PDF oluşturulamadı'; }
  if (alK) { alK.j = null; alanCanli(); } b.disabled = false; setTimeout(() => { b.textContent = e; }, 3500);
}
/* ---- sinastri ---- */
function katSec() { const e = $('kat'); let o = e.querySelector('[value=s]'); if (harita.H2) { if (!o) { o = document.createElement('option'); o.value = 's'; e.append(o); } o.textContent = 'Sinastri'; } else o?.remove(); let d = e.querySelector('[value=g]'); if (harita.GD) { if (!d) { d = document.createElement('option'); d.value = 'g'; e.append(d); } d.textContent = 'Güneş dönüşü'; } else d?.remove(); }
const PDFD = '<button class="ikn" data-pdf>PDF indir</button>';
function lejant() { // haritadaki iki halkanın kime ait olduğu
  const e = $('hal'), v = st.v === 'harita' && harita.kisi, l = !v ? [] : st.kat === 's' && harita.H2 ? [['nat', harita.kisi.ad], ['iki', harita.H2.kisi.ad]] : st.kat === 'g' && harita.GD ? [['nat', 'Doğum'], ['don', 'Dönüş']] : [['nat', 'Doğum'], ['tra', 'Transit']].filter((_, i) => st.kat === 'i' || (st.kat === 'n') === !i); const h = l.map(([c, a]) => `<span class="${c}">${esc(a)}</span>`).join(''); if (e.h !== h) e.innerHTML = e.h = h;
}
/* ---- Güneş dönüşü: Güneş'in doğumdaki derecesine döndüğü anın haritası ---- */
function gdKur() {
  if (!harita.kisi) { harita.GD = null; return; } let y = st.gy; if (!y) { y = new Date().getFullYear(); if (S.solarReturn(harita, y) > Date.now()) y--; }
  const t = S.solarReturn(harita, y), k = konum(); harita.GD = Object.assign(S.chart(t, k.lat, k.lng, st.evs, st.ek), { yil: y, t2: S.solarReturn(harita, y + 1), yer: k.ad });
}
function yillikYorum() {
  const k = harita.kisi; if (!k) return `<h2>Güneş dönüşü</h2><p>Yılın haritası için doğum bilgisi gerekiyor.</p><button class="ana" data-yeni>Doğum bilgisi gir</button>`;
  const G = harita.GD, P = id => G.pts.find(p => p.id === id), as = Math.floor(G.ac / 30), gn = P('sun'), ay = P('moon'), aye = Math.floor(ay.lon / 30), yas = G.yil - new Date(harita.t + k.fark * 6e4).getUTCFullYear();
  const kose = S.BODIES.map(b => { const l = P(b.id).lon, d = [['Yükselen', G.ac], ['Tepe noktası', G.mc], ['Alçalan', G.ac + 180], ['Dip nokta', G.mc + 180]].map(([n, x]) => [n, Math.abs(S.wrap(l - x))]).sort((m, n) => m[1] - n[1])[0]; return { b, n: d[0], o: d[1] }; }).filter(x => x.o <= 8).sort((m, n) => m.o - n.o);
  const bag = []; for (const b of S.BODIES) { if (b.id === 'sun') continue; for (const n of S.targets(harita)) { if (!KONU[n.id]) continue; const x = S.aspectOf(P(b.id).lon, n.lon, 2); if (x) bag.push({ p: b, h: n, ...x, w: (HIZ[b.id] || 2) * (b.id === 'moon' ? 4 : 1) * (HEDEF[n.id] || 1) * [1.25, .6, 1.05, .8, 1.05][S.ASPECTS.indexOf(x.asp)] * (1 - x.orb / 3) }); } } bag.sort((m, n) => n.w - m.w);
  return `<h2>${G.yil}–${G.yil + 1} Güneş yılı</h2><div class="adimy"><button data-gy="-1" aria-label="Önceki yıl">◀</button><b>${yas} yaş</b><button data-gy="1" aria-label="Sonraki yıl">▶</button></div>
    <p>Güneş, doğumdaki derecesine ${trh(G.t, 1)} anında döner. Bu harita ${trh(G.t2, 0)} gününe kadarki yılın temasını anlatır. Yer: ${esc(G.yer)}.</p>${harita.belirsiz ? '<p class="dim">Doğum saati kesin olmadığından dönüş anı ve evler de kesin değil; ev yorumlarını temkinli oku.</p>' : ''}
    <p class="dug"><button class="ana" data-gdgos>Haritada göster</button> <button class="ana ikinci" data-ses="hepsi">${HOP}Baştan sona dinle</button> ${PDFD} <button class="ikn" data-gdon>Bu yılın transitlerini aç</button></p>
    <h2>Yılın ana çizgileri</h2><div class="art"><h3>Yılın odağı: Güneş ${gn.ev}. evde</h3><p>${GUNEV[gn.ev - 1]}</p></div>
    <div class="art"><h3>Yılın tavrı: Yükselen ${S.SIGNS[as]}</h3><p>${S.SIGNS[as]} ${M.BURC[as][0]}; olaylara yaklaşımın bu yıl bu tonu taşır. Dikkat edilecek yanı: ${M.BURC[as][1]}.</p><p>Yılın yükseleni, doğum haritanda ${S.houseOf(G.ac, harita.cusps)}. eve düşüyor; başlangıçlar en çok şu alandan gelir: ${M.EV[S.houseOf(G.ac, harita.cusps) - 1]}.</p></div>
    <div class="art"><h3>Duygusal zemin: Ay ${M.DE[aye]}, ${ay.ev}. evde</h3><p>Bu yıl ${AYEV[ay.ev - 1]}. ${S.SIGNS[aye]} ${M.BURC[aye][0]}; yakınlık ve dinlenme ihtiyacın da bu tonda olur.</p></div>
    <div class="art"><h3>Hedefler: Tepe noktası ${S.SIGNS[Math.floor(G.mc / 30)]}</h3><p>${S.SIGNS[Math.floor(G.mc / 30)]} ${M.BURC[Math.floor(G.mc / 30)][0]}; iş ve hedeflerinde bu yöntem öne çıkar. Dikkat edilecek yanı: ${M.BURC[Math.floor(G.mc / 30)][1]}.</p></div>`
    + `<h2>Öne çıkan gezegenler</h2>` + (kose.length ? kose.map(x => sat([g(x.b), `${x.b.ad}, ${x.n} yakınında`], `${x.o.toFixed(1)}°`, KOSE[x.b.id])).join('') : '<p>Köşe noktalarına yakın gezegen yok; yıl tek bir gezegenin damgasını taşımıyor, evlerin konuları öne çıkıyor.</p>')
    + `<h2>Doğum haritanla bağları</h2>` + (bag.slice(0, 7).map(x => { const m = OKU[x.p.id][tur(x.asp)]; return `<div class="art"><h3>${g(x.p)} ${x.p.ad} ${asA(x)} ${x.h.ad}</h3><p>${m[0]}. Konu, ${KONU[x.h.id]}. Bu tema yıl boyunca arka planda sürer.</p><p><b class="y">Fırsat:</b> ${m[1]}. <b class="z">Dikkat:</b> ${m[2]}.</p></div>`; }).join('') || '<p>2° içinde belirgin bir bağ yok.</p>')
    + (() => { const b = bag.find(x => YONU[x.p.id]), q = kose[0]?.b.id || b?.p.id || 'sun', y = b && b.p.id === q ? (tur(b.asp) === 'z' ? 1 : 0) : 0; return SONSOZ(`Bu yıl ağırlığı ${gn.ev}. evin konusuna ver: ${M.EV[gn.ev - 1]}. ${YONU[q][y]} ${bas(ADIM[EVAILE[gn.ev - 1]][2])}.`); })()
    + `<p class="dim" style="margin-top:16px">Dönüş anında başka bir şehirde olacaksan Transit sekmesindeki “Bulunduğun yer”i değiştir; evler yere göre değişir. Geleneksel sembolizmin özetidir, öngörü gücüne dair bilimsel kanıt yoktur.</p>`;
}
/* ---- geri gidiş animasyonu: Güneş sistemi görünümünde tek gezegen, gerçek oranlarla ---- */
const NEDEN = { mercury: "Merkür iç yörüngeden Dünya'yı geçiyor; bu yüzden gökte geri kayıyormuş gibi görünüyor.", venus: "Venüs iç yörüngeden Dünya'yı geçiyor; bu yüzden gökte geri kayıyormuş gibi görünüyor.", mars: "Dünya iç yörüngeden Mars'ı geçiyor. Solladığın araç nasıl geriye kayıyor gibi görünürse, Mars da öyle görünüyor.", jupiter: "Dünya, daha yavaş giden Jüpiter'i içeriden geçiyor. Jüpiter gerçekte hiç geri gitmiyor.", saturn: "Dünya, daha yavaş giden Satürn'ü içeriden geçiyor. Satürn gerçekte hiç geri gitmiyor." };
let RG = null; const ser = $('serit'), sx = ser.getContext('2d');
function rgKur(t) { const { a, b } = S.retro(st.rg, t), m = (b - a) * (st.rg === 'venus' || st.rg === 'mars' ? .75 : .55), n = 90, p = []; let l0 = null; for (let i = 0; i <= n; i++) { const x = a - m + (b - a + 2 * m) * i / n, l = S.lon(st.rg, x); l0 = l0 === null ? l : l0 + S.wrap(l - l0); p.push([x, l0]); } RG = { id: st.rg, a, b, s: a - m, e: b + m, p, mn: Math.min(...p.map(q => q[1])), mx: Math.max(...p.map(q => q[1])) }; }
function rgBasla() { rgKur(st.t); st.span = Math.max(31, (RG.e - RG.s) / DAY); st.t = RG.s; oynat(true); st.bit = RG.e; st.hz = (RG.e - RG.s) / 15; ciz(); }
const hlMetin = () => st.hl === 'mine' ? '' : st.hlDurum === 'yuk' ? 'Pirinç halka yükleniyor…' : st.hlDurum === 'hata' ? 'Pirinç halka indirilemedi. Bağlantını kontrol edip Pirinç usturlap düğmesine yeniden dokun.' : '';
document.addEventListener('halkadurum', () => { const e = $('hld'); if (e) e.textContent = hlMetin(); });
const gunDurum = () => { if (st.yk === 'jupiter') return 'Bir günü 9 sa 55 dk'; if (st.yk === 'saturn') return `Halka eğimi ${Math.abs(S.gezYon('saturn', st.t).egim).toFixed(0)}°`; const k = konum(), a = S.gunesBoy(st.t, k.lat, k.lng); return `${k.ad}: ${a > -.83 ? 'gündüz' : a > -6 ? 'alacakaranlık' : 'gece'}`; };
function rgCiz() {
  const v = st.v === 'gunes' && !!st.rg; $('rgs').style.display = st.v === 'gunes' ? '' : 'none'; if (st.yk === true) st.yk = 'earth'; $('rgs').value = st.yk ? (st.yk === 'earth' ? 'earth' : st.yk + '-y') : st.rg; if ($('sahne').classList.contains('rg') !== v) { $('sahne').classList.toggle('rg', v); SAHNE?.boyut(); } if (!v) return;
  if (!RG || RG.id !== st.rg || st.t < RG.s - DAY || st.t > RG.e + DAY) rgKur(st.t); const w = ser.clientWidth, h = ser.clientHeight; if (!w) return; const q = Math.min(3, devicePixelRatio); if (ser.width !== Math.round(w * q) || ser.height !== Math.round(h * q)) { ser.width = Math.round(w * q); ser.height = Math.round(h * q); } sx.setTransform(q, 0, 0, q, 0, 0); sx.clearRect(0, 0, w, h);
  const { p, mn, mx, a, b, s, e } = RG, pay = (mx - mn) * .12, X = l => 16 + (l - mn + pay) / (mx - mn + 2 * pay) * (w - 32), Y = t => 42 + (t - s) / (e - s) * (h - 66), f = "'Alegreya Sans',sans-serif", ad = S.BODIES.find(x => x.id === st.rg).ad, geri = st.t >= a && st.t <= b;
  sx.font = `700 16px ${f}`; sx.textAlign = 'left'; sx.fillStyle = geri ? '#ff8a72' : '#4fd8ca'; sx.fillText(`${ad} ${geri ? 'geri gidiyor' : 'ileri gidiyor'}`, 14, 20); sx.font = `14px ${f}`; sx.fillStyle = '#b7c4ee'; sx.textAlign = 'right'; sx.fillText(`${kisaT(a)} – ${trh(b)}`, w - 14, 20);
  for (let l = Math.ceil((mn - pay) / 5) * 5; l < mx + pay; l += 5) { const x = X(l), bs = S.mod(l, 30) === 0; sx.fillStyle = bs ? '#93a5e4' : '#2b439f'; sx.fillRect(x, 30, 1, h - 48); if (S.mod(l, 10) === 0) { sx.fillStyle = '#b7c4ee'; sx.textAlign = 'center'; if (x > 40 && x < w - 40) sx.fillText(`${S.SIGNS[Math.floor(S.mod(l) / 30)]} ${S.mod(l, 30)}°`, x, h - 5); } }
  sx.lineCap = 'round'; for (let i = 1; i < p.length; i++) { const [t0, l0] = p[i - 1], [t1, l1] = p[i], g = t1 > a && t0 < b, ol = t1 <= st.t; sx.strokeStyle = g ? '#ff6a52' : '#4fd8ca'; sx.globalAlpha = ol ? 1 : .32; sx.lineWidth = ol ? 4 : 2; sx.beginPath(); sx.moveTo(X(l0), Y(t0)); sx.lineTo(X(l1), Y(t1)); sx.stroke(); } sx.globalAlpha = 1;
  if (st.t >= s && st.t <= e) { const l = p[0][1] + (() => { let k = p[0][1], z = 0; for (const [t, x] of p) if (t <= st.t) { k = x; } z = k + S.wrap(S.lon(st.rg, st.t) - k); return z - p[0][1]; })(); sx.fillStyle = '#fff'; sx.beginPath(); sx.arc(X(l), Y(st.t), 7, 0, 7); sx.fill(); }
}
function sinGoster() { st.v = 'harita'; st.kat = 's'; ayarYaz(); ciz(true); }
function sinastriYorum() {
  const k = harita.kisi, d = kisiler.filter(x => x !== k); if (!k) return `<h2>Sinastri</h2><p>İki kişinin haritasını karşılaştırmak için önce kendi doğum bilgini gir.</p><button class="ana" data-yeni>Doğum bilgisi gir</button>`;
  let h = `<h2>Sinastri</h2><p class="dim">${esc(k.ad)} ile karşılaştırılacak kişiyi seç. Eş, çocuk, kardeş, arkadaş ya da iş ortağı olabilir.</p><div class="cip">${d.map(x => `<button data-ikinci="${esc(x.id)}" aria-pressed="${harita.H2?.kisi === x}">${esc(x.ad)}</button>`).join('')}<button data-sinyeni>Kişi ekle</button></div>`;
  const B = harita.H2; if (!B) return h; const A = harita, a = k.ad, b = B.kisi.ad, L = acilar(A, B), V = konular(A, B, L), ak = L.filter(x => x.y >= .5), em = L.filter(x => x.y < .5);
  const satir = x => `${esc(a)}: ${x.a.ad} ${asA(x)} ${esc(b)}: ${x.b.ad}`, cum = x => { const t = anlat(x, a, b); return `${esc(t.metin)} ${esc(t.oneri)}`; }, bel = [A.belirsiz && a, B.belirsiz && b].filter(Boolean);
  h += `<h2>${esc(a)} ve ${esc(b)}</h2><p>Aranızda ${L.length} açı var: ${ak.length} akıcı, ${em.length} emek isteyen. ${ak.length > em.length * 1.4 ? 'Kolay akan bağlar çoğunlukta; kolaylığı fark edip beslemek önemli.' : em.length > ak.length * 1.4 ? 'Emek isteyen bağlar çoğunlukta; bu, ilişkinin kötü olduğunu değil, daha çok konuşma istediğini gösterir.' : 'Kolay akan ve emek isteyen bağlar birbirine yakın; canlı bir denge.'}</p>${bel.length ? `<p class="dim">${bel.map(esc).join(' ve ')} için doğum saati kesin olmadığından Ay, Yükselen ve Tepe noktası hesaba katılmadı.</p>` : ''}
    <p class="dug"><button class="ana" data-singos>Haritada göster</button> <button class="ana ikinci" data-ses="hepsi">${HOP}Baştan sona dinle</button> ${PDFD}</p><h2>Dört konu</h2><p class="dim">Beyaz çizgi, rastgele iki kişinin orta değeridir. Tek bir uyum puanı vermiyorum: bir ilişkinin değeri sayıya sığmaz.</p>`
    + KONULAR.map((q, i) => { const [y, z] = V[i], s = durum(y, z), il = x => Math.min(1.5, (q.g[x.a.id] || 0) + (q.g[x.b.id] || 0)), en = l => [...l].map(x => [il(x) * x.w, x]).filter(x => x[0] > .35).sort((m, n) => n[0] - m[0])[0]?.[1], e1 = en(ak), e2 = en(em); return `<div class="art"><h3>${q.ad}</h3><div class="cbk"><div class="cbs"><span>Emek</span><span>${simge(s)}${DURUM[s][0]}</span><span>Akış</span></div><div class="cbb"><i><u style="width:${z}%"></u><em style="right:50%"></em></i><i><u style="width:${y}%"></u><em style="left:50%"></em></i></div></div><p>${q.m[{ D: 'd', Z: 'z' }[s] || s]}</p>${e1 ? `<p><b class="y">Akış:</b> ${cum(e1)} <span class="dim">(${e1.a.ad} ${e1.asp.ad} ${e1.b.ad})</span></p>` : ''}${e2 ? `<p><b class="em">Emek:</b> ${cum(e2)} <span class="dim">(${e2.a.ad} ${e2.asp.ad} ${e2.b.ad})</span></p>` : ''}<p><b>Birlikte:</b> ${q.o}</p></div>`; }).join('')
    + `<h2>En güçlü bağlar</h2>` + L.slice(0, 10).map(x => `<div class="art"><h3>${satir(x)}</h3><p>${cum(x)}</p></div>`).join('') + (L.length > 10 ? `<details><summary>Diğer ${L.length - 10} açı</summary>${L.slice(10).map(x => sat([g(x.a), `${x.a.ad} ${asA(x)} ${x.b.ad}`], `${x.orb.toFixed(1)}°`)).join('')}</details>` : '');
  const ev = (X, Y, x, y) => X.belirsiz ? '' : `<h2>${esc(y)} hangi evlere dokunuyor</h2><p class="dim">${esc(y)} kişisinin gezegenleri, ${esc(x)} kişisinin haritasında bu alanlarda okunur.</p>` + Y.pts.filter(p => ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'].includes(p.id) && !(Y.belirsiz && p.id === 'moon')).map(p => { const e = S.houseOf(p.lon, X.cusps); return sat([g(p), p.ad], `${e}. ev`, bas(M.EV[e - 1])); }).join('');
  const zy = V.map((v, i) => [v[1] - v[0], i]).sort((m, n) => n[0] - m[0]), zi = zy[0], gu = zy.at(-1); h += ev(A, B, a, b) + ev(B, A, b, a) + SONSOZ(`Yönünüz: güçlü yanınız olan <b>${KONULAR[gu[1]].ad.toLocaleLowerCase('tr')}</b> üzerinden yaklaşın, ilk emeği <b>${KONULAR[zi[1]].ad.toLocaleLowerCase('tr')}</b> konusuna verin. ${KONULAR[zi[1]].o}`);
  return h + `<p class="dim" style="margin-top:16px">Geleneksel sembolizmin özetidir. İlişkinin geleceğini ya da değerini ölçmez; birlikte konuşmak için bir başlangıç noktası olarak oku.</p>`;
}
const bas = s => s[0].toLocaleUpperCase('tr') + s.slice(1), kisaT = (t, y) => { const d = new Date(t); return y ? `${AY[d.getMonth()]} ${d.getFullYear()}` : `${d.getDate()} ${AY[d.getMonth()]}`; };
function panel(koru) { const e = $('pan'), y = e.scrollTop; e.innerHTML = P[st.p](); susle(e, st.p !== 'kisi'); e.scrollTop = koru ? y : 0; if (alK) alK.j = null; if (AL) alanCanli(); document.querySelectorAll('#sek button').forEach(b => b.setAttribute('aria-selected', b.dataset.p === st.p)); }
function formOku() { duzen = { ...duzen, ad: $('fAd').value.trim(), tarih: $('fTarih').value, saat: $('fSaat').value.slice(0, 5), yer: $('fYer').value.trim(), lat: +$('fLat').value, lng: +$('fLng').value, fark: Math.round(+$('fFark').value * 60), belirsiz: $('fBel').checked }; }
const saydam = () => { document.body.style.setProperty('--say', 1 - st.say / 100); document.body.style.setProperty('--say2', Math.min(1, 1 - st.say / 40)); }; saydam();
$('pan').addEventListener('input', e => {
  if (e.target.id === 'say') { st.say = +e.target.value; saydam(); ayarYaz(); return; }
  if (!/^f/.test(e.target.id)) return; const s = M.SEHIR.find(s => s.ad.toLocaleLowerCase('tr') === $('fYer').value.trim().toLocaleLowerCase('tr'));
  if (e.target.id === 'fYer' && s) { $('fLat').value = s.lat; $('fLng').value = s.lng; duzen.tz = s.tz; }
  if (['fYer', 'fTarih', 'fSaat'].includes(e.target.id) && duzen.tz && $('fTarih').value && $('fSaat').value) {
    const [y, m, d] = $('fTarih').value.split('-').map(Number), [h, i] = $('fSaat').value.split(':').map(Number);
    if (y > 1799) { const o = S.tzOffset(duzen.tz, y, m, d, h, i); $('fFark').value = o / 60; $('fNot').textContent = `Saat dilimi kayıtlarına göre o anda ${duzen.tz} için UTC farkı ${o / 60} saat. Nüfus kaydın farklı diyorsa değiştir.`; }
  }
  formOku();
});
$('pan').addEventListener('submit', e => { e.preventDefault();
  if (e.target.id === 'kof') { konuAyarla($('koM').value); return; }
  if (e.target.id === 'arf') { soruAl(); let a = $('rA').value, b = $('rB').value; if (b < a) [a, b] = [b, a]; if (gunu(b) - gunu(a) > 20 * YIL) { $('rN').textContent = 'Aralık en fazla 20 yıl olabilir.'; return; } st.rap = { tur: 'ozel', a, b }; donemGoster(); return; }
  formOku(); const { yeni, sin, ...k } = duzen, i = kisiler.findIndex(x => x.id === k.id); i < 0 ? kisiler.push(k) : kisiler[i] = k; if (sin && k.id !== secili()?.id) { st.ikinci = k.id; st.p = 'yorum'; st.ym = 'sinastri'; duzen = null; kaydet(k); haritaKur(); sinGoster(); return; } st.kisi = k.id; duzen = null; kaydet(k); haritaKur(); });
$('pan').addEventListener('change', e => { if (e.target.id === 'konum') { st.konum = e.target.value; ayarYaz(); const y = $('pan').scrollTop; haritaKur(true); $('pan').scrollTop = y; } if (e.target.id === 'orb') { st.orb = +e.target.value; ayarYaz(); ciz(true); panel(true); } if (e.target.id === 'evs') { st.evs = e.target.value; ayarYaz(); const y = $('pan').scrollTop; haritaKur(); $('pan').scrollTop = y; } });
$('pan').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.id === 'yedK') { const x = JSON.stringify(kisiler); $('yedek').value = x; navigator.clipboard.writeText(x).then(() => { $('yedN').textContent = `${kisiler.length} kayıt kopyalandı.`; }, () => { $('yedek').select(); $('yedN').textContent = 'Kopyalanamadı; metni elle seçip kopyala.'; }); return; }
  if (b.id === 'yedY') { let l = null; try { l = JSON.parse($('yedek').value); } catch { } l = Array.isArray(l) ? l.filter(gecerli).map(({ id, ad, tarih, saat, yer, lat, lng, fark, tz, belirsiz }) => ({ belirsiz: !!belirsiz, id, ad, tarih, saat, yer: String(yer ?? ''), lat, lng, fark, ...(tz ? { tz: String(tz) } : {}) })) : []; if (!l.length) { $('yedN').textContent = 'Geçerli kayıt bulunamadı. Metnin tamamını yapıştırdığından emin ol.'; return; } for (const k of l) { const i = kisiler.findIndex(x => x.id === k.id); i < 0 ? kisiler.push(k) : kisiler[i] = k; kaydet(k); } haritaKur(); $('yedN').textContent = `${l.length} kayıt yüklendi.`; return; }
  if (d.dl !== undefined) { const q = alK.Q[+d.dl]; alK.i = +d.ai; alK.j = null; if (st.t >= q.a && st.t < q.b) { alanCanli(); return; } git(Math.max(alK.r.a, Math.min(alK.r.b - 6e4, (q.a + q.b) / 2))); return; }
  if (d.ses !== undefined) { if (d.ses === 'hepsi' && soruAl()) panel(); dugmeden(b, $('pan')); return; }
  if (d.gy) { st.gy = Math.max(1802, Math.min(2196, harita.GD.yil + +d.gy)); gdKur(); ayarYaz(); const y = $('pan').scrollTop; panel(); $('pan').scrollTop = y; ciz(true); return; }
  if ('gdgos' in d) { okuma(false); st.v = 'harita'; st.kat = 'g'; ayarYaz(); ciz(true); return; }
  if ('gdon' in d) { st.ym = 'donem'; st.rap = { tur: 'ozel', a: iso(new Date(harita.GD.t)), b: iso(new Date(harita.GD.t2 - DAY)) }; donemGoster(); return; }
  if (d.hl) { st.hl = d.hl; if (st.hlDurum === 'hata') st.hlDurum = ''; ayarYaz(); ciz(true); panel(true); return; }
  if ('pdf' in d) { if (soruAl()) { panel(); pdfIndir(document.querySelector('#pan [data-pdf]') || b); } else pdfIndir(b); return; }
  if (d.ikinci) { st.ikinci = st.ikinci === d.ikinci ? null : d.ikinci; haritaKur(); if (harita.H2) sinGoster(); return; }
  if ('sinyeni' in d) { duzen = { yeni: 1, sin: 1, id: 'k' + Date.now().toString(36), ad: '', tarih: '', saat: '12:00', yer: '', lat: '', lng: '', fark: 180 }; st.p = 'kisi'; panel(); return; }
  if ('singos' in d) { okuma(false); sinGoster(); return; }
  if (d.ym) { st.ym = d.ym; ayarYaz(); panel(); return; }
  if (d.tur) { soruAl(); st.rap = { ...st.rap, tur: d.tur }; if (d.tur === 'ozel' && !st.rap.a) { const n = new Date(); st.rap.a = iso(n); n.setMonth(n.getMonth() + 3); st.rap.b = iso(n); } donemGoster(); return; }
  if ('oynatr' in d) { okuma(false); const r = aralik(); if (!r) return; st.span = Math.max(1, Math.min(30681, (r.b - r.a) / DAY * 1.15)); st.t = r.a; oynat(true); st.bit = r.b; return; }
  if ('kop' in d) { if (soruAl()) panel(); navigator.clipboard.writeText(raporMetin()).then(() => { $('kopN').textContent = 'Yorum kopyalandı.'; }, () => { $('kopN').textContent = 'Tarayıcı kopyalamaya izin vermedi.'; }); return; }
  if (d.kur !== undefined) { window.KURULUM.kur(); return; }
  if (d.ek) { st.ek = { ...st.ek, [d.ek]: !st.ek[d.ek] }; ayarYaz(); const y = $('pan').scrollTop; haritaKur(); $('pan').scrollTop = y; } else if (d.t) { okuma(false); git(+d.t); } else if ('yeni' in d) { duzen = { yeni: 1, id: 'k' + Date.now().toString(36), ad: '', tarih: '', saat: '12:00', yer: '', lat: '', lng: '', fark: 180 }; st.p = 'kisi'; panel(); }
  else if (b.id === 'vaz') { duzen = null; panel(); } else if (d.sec) { st.kisi = d.sec; st.sil = 0; ayarYaz(); haritaKur(); }
  else if (d.duz) { duzen = { ...kisiler.find(k => k.id === d.duz) }; panel(); }
  else if (d.sil) { if (st.sil !== d.sil) { st.sil = d.sil; panel(true); } else { kisiler = kisiler.filter(k => k.id !== d.sil); st.sil = 0; yerel(); koleksiyon?.doc(d.sil).delete().catch(() => { }); haritaKur(); } }
});
/* telefonda okuma kipi: haritayı gizleyip paneli büyütür */
function okuma(v) { document.body.classList.toggle('oku', v); $('buy').setAttribute('aria-expanded', v); $('buy').setAttribute('aria-label', v ? 'Haritayı göster' : 'Paneli büyüt'); SAHNE?.boyut(true); if (!v) cetvel(); }
/* tutma simgesi ya da sekme satırı dikey sürüklenince harita ile okuma alanının payı değişir; oran hatırlanır */
const dar = () => innerWidth < 900;
function yerlestir(ust) { // ust: sekme satırının ekrandaki yüksekliği (px)
  const c = document.body.classList, bs = document.body.style, H = innerHeight; if (!dar()) { c.remove('kucuk', 'minik', 'oku'); bs.removeProperty('--h'); bs.setProperty('--vr', '420px'); bs.setProperty('--vb', $('zaman').offsetHeight + 'px'); SAHNE?.boyut(); return; }
  c.toggle('kucuk', ust < 400); const z = $('zaman').offsetHeight; ust = Math.max(z + 105, Math.min(H - 110, ust)); const h = ust - z; c.toggle('minik', h < 190);
  bs.setProperty('--h', h + 'px'); bs.setProperty('--vr', '0px'); bs.setProperty('--vb', H - h + 'px'); SAHNE?.boyut(); return ust;
}
const varsayilan = () => innerHeight * .55 + 150, boyla = () => { yerlestir(st.yuk ? st.yuk * innerHeight : varsayilan()); };
{ let s = null, yut = false, son = 0, raf = 0;
  const uygula = () => { raf = 0; if (!s?.tasi) return; const oku = document.body.classList.contains('oku'); if (son < (oku ? 150 : 120)) { if (!oku) okuma(true); return; } if (oku) okuma(false); st.yuk = yerlestir(son) / innerHeight; };
  const bas_ = e => { if (!dar() || e.button) return; s = { y: e.clientY, x: e.clientX, ofs: e.clientY - $('yan').getBoundingClientRect().top, id: e.pointerId, tasi: false }; yut = false; };
  const git_ = e => { if (!s || e.pointerId !== s.id) return; if (!s.tasi) { const dy = Math.abs(e.clientY - s.y); if (dy < 7 || dy < Math.abs(e.clientX - s.x)) return; s.tasi = true; yut = true; document.body.classList.add('surukle'); try { s.el.setPointerCapture(s.id); } catch { } } son = e.clientY - s.ofs; if (!raf) raf = requestAnimationFrame(uygula); };
  const bit = () => { if (s?.tasi) { if (raf) { cancelAnimationFrame(raf); uygula(); } document.body.classList.remove('surukle'); ayarYaz(); setTimeout(() => { yut = false; }, 60); } s = null; };
  for (const el of [$('buy'), $('sek')]) { el.addEventListener('pointerdown', e => { bas_(e); if (s) s.el = el; }); el.addEventListener('pointermove', git_); el.addEventListener('pointerup', bit); el.addEventListener('pointercancel', bit); el.addEventListener('click', e => { if (yut) { e.stopImmediatePropagation(); e.preventDefault(); yut = false; } }, true); }
  $('buy').addEventListener('keydown', e => { const y = { ArrowUp: -40, ArrowDown: 40 }[e.key]; if (!y) return; e.preventDefault(); okuma(false); st.yuk = yerlestir($('yan').getBoundingClientRect().top + y) / innerHeight; ayarYaz(); });
}
$('buy').onclick = () => okuma(!document.body.classList.contains('oku'));
$('sek').addEventListener('click', e => { const p = e.target.dataset.p; if (p) { st.p = p; ayarYaz(); panel(); cetvel(); } });
/* ---- kayıt ---- */
const yerel = () => { try { localStorage.usturlapKisiler = JSON.stringify(kisiler); } catch { } ayarYaz(); };
function kaydet(k) { yerel(); koleksiyon?.doc(k.id).set(k).catch(() => { }); }
(async () => {
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]); const id = await user?.id(); if (!db || !id) return;
    const c = db.collection('data/users/' + id); let ilk = true;
    c.onSnapshot(s => {
      if (s.metadata?.fromCache && !s.docs.length) return; const u = s.docs.map(d => ({ ...d.data(), id: d.id })).filter(gecerli);
      koleksiyon = c; if (ilk && !s.metadata?.fromCache) { ilk = false; kisiler.filter(k => !u.some(x => x.id === k.id)).forEach(k => { u.push(k); c.doc(k.id).set(k).catch(() => { }); }); }
      if (JSON.stringify(u) !== JSON.stringify(kisiler)) { kisiler = u; yerel(); if (duzen) return; haritaKur(); } else if (st.p === 'kisi' && !duzen) panel(true);
    }, () => { });
  } catch { }
})();
/* ---- zaman ---- */
const hiz = () => { if (st.hz) return st.hz; const x = $('hiz').value / 100; return st.span * DAY * Math.pow(10, -2.6 + x * 2.2); }; // ms / saniye
function hizYazi() { const g = hiz() / DAY; return 'saniyede ' + (g < 1 / 24 ? `${Math.max(1, Math.round(g * 1440))} dakika` : g < 1 ? `${(g * 24).toFixed(g < .4 ? 1 : 0).replace('.', ',')} saat` : g < 45 ? `${g.toFixed(g < 10 ? 1 : 0).replace('.', ',')} gün` : g < 540 ? `${(g / 30.44).toFixed(1).replace('.', ',')} ay` : `${(g / 365.25).toFixed(1).replace('.', ',')} yıl`); }
const IK = { 1: '<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>', 0: '<svg viewBox="0 0 20 20"><path d="M5 2l13 8-13 8z"/></svg>' };
function oynat(v) { st.oyna = v; st.hz = 0; if (!v) olayBitir(); document.body.classList.toggle('oyn', v); st.bit = 0; $('oyna').innerHTML = IK[+v]; $('oyna').setAttribute('aria-label', v ? 'Durdur' : 'Oynat'); if (v) SAHNE?.uyan(); else dur(); ciz(); }
// hareket bitince: kişi yoksa göğün haritasını o ana göre yeniden kur
function dur() { if (!harita.kisi && Math.abs(st.t - harita.t) > 6e4) haritaKur(true); else if (st.p === 'gun') panel(true); }
let durZ = 0; const durSonra = () => { clearTimeout(durZ); durZ = setTimeout(dur, 220); };
function adimla(y) {
  if (st.oyna) oynat(false); const d = new Date(st.t);
  if (st.birim === 'saat') d.setTime(st.t + y * 36e5); else if (st.birim === 'gun') d.setDate(d.getDate() + y); else if (st.birim === 'hafta') d.setDate(d.getDate() + 7 * y);
  else { const g = d.getDate(); d.setDate(1); st.birim === 'ay' ? d.setMonth(d.getMonth() + y) : d.setFullYear(d.getFullYear() + y); d.setDate(Math.min(g, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); }
  st.t = +d; ciz(); durSonra();
}
for (const [id, y] of [['geri', -1], ['ileri', 1]]) {
  const b = $(id); let z = 0; const birak = () => { clearTimeout(z); z = 0; };
  b.addEventListener('pointerdown', e => { if (e.button) return; adimla(y); const tek = () => { adimla(y); z = setTimeout(tek, 120); }; birak(); z = setTimeout(tek, 420); });
  for (const o of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(o, birak); b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('click', e => { if (e.detail === 0) adimla(y); });
}
$('birim').value = st.birim; $('birim').onchange = e => { st.birim = e.target.value; ayarYaz(); if (st.birim === 'saat' && st.span > 30) st.span = 1; ciz(true); };
addEventListener('keydown', e => { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'ArrowLeft') adimla(-1); if (e.key === 'ArrowRight') adimla(1); });
function git(t) { const a = st.t, s = performance.now(), sakin = matchMedia('(prefers-reduced-motion:reduce)').matches; if (st.oyna) oynat(false); const f = n => { const k = sakin ? 1 : Math.min(1, (n - s) / 900), e = k * k * (3 - 2 * k); st.t = a + (t - a) * e; ciz(); if (k < 1) requestAnimationFrame(f); else dur(); }; f(s); }
$('oyna').onclick = () => { if (!st.oyna && st.v === 'gunes' && st.rg && RG && (st.t >= RG.e - DAY || st.t < RG.s)) { st.t = Math.min(st.t, RG.b - DAY); rgBasla(); } else oynat(!st.oyna); };
$('rgs').onchange = e => { const yv = e.target.selectedOptions[0].dataset.yk ? e.target.value.replace('-y', '') : ''; if (st.yk && !yv) st.span = 4383; st.yk = yv; st.rg = yv ? '' : e.target.value; ayarYaz(); if (st.oyna) oynat(false); if (st.yk) st.span = 1; if (st.rg) rgBasla(); else { RG = null; ciz(true); } }; $('hiz').oninput = () => { st.hz = 0; ciz(); }; $('bugun').onclick = () => git(Date.now());
$('ara').onclick = e => { if (e.target.dataset.s) { st.span = +e.target.dataset.s; if (st.span === 1) $('birim').value = st.birim = 'saat'; ayarYaz(); ciz(true); } };
$('gor').onclick = $('gor2').onclick = e => { if (e.target.dataset.v) { st.v = e.target.dataset.v; ayarYaz(); ciz(true); } };
$('kat').onchange = e => { st.kat = e.target.value; ayarYaz(); ciz(true); };
$('tarihG').onchange = e => { const [y, m, d] = e.target.value.split('-').map(Number); if (y > 1800 && y < 2199) git(+new Date(y, m - 1, d, 12)); };
$('tarihG').onclick = e => { try { e.target.showPicker(); } catch { } };
const cet = $('cet'), cx = cet.getContext('2d'); let sur = null, sonP = 0;
cet.onpointerdown = e => { cet.setPointerCapture(e.pointerId); sur = { x: e.clientX, t: st.t, o: st.oyna }; st.oyna = false; };
cet.onpointermove = e => { if (sur) { st.t = sur.t - (e.clientX - sur.x) / cet.clientWidth * st.span * DAY; ciz(); } };
cet.onpointerup = cet.onpointercancel = () => { if (!sur) return; const o = sur.o; sur = null; oynat(o); };
const k0 = () => harita.kisi;
function cetvel() {
  const w = cet.clientWidth, h = cet.clientHeight, r = Math.min(3, devicePixelRatio); if (cet.width !== Math.round(w * r)) cet.width = w * r, cet.height = h * r; cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, w, h);
  const X = t => w / 2 + (t - st.t) / (st.span * DAY) * w, a = st.t - st.span * DAY / 2, b = st.t + st.span * DAY / 2; cx.font = "14px 'Alegreya Sans',sans-serif"; cx.textAlign = 'center';
  if (harita.kisi) { cx.fillStyle = 'rgba(30,62,176,.45)'; const x0 = Math.max(0, X(harita.t)); cx.fillRect(x0, 0, w, h); }
  if (st.p === 'yorum' && st.ym === 'donem' && k0()) { const r = aralik(); if (r) { cx.fillStyle = 'rgba(70,150,235,.5)'; cx.fillRect(Math.max(0, X(r.a)), 0, Math.min(w, X(r.b)) - Math.max(0, X(r.a)), h); } }
  for (const c of tikler(a, b)) { const x = X(c.t); cx.fillStyle = c.b ? '#f6f8ff' : '#6f86dd'; cx.fillRect(x, h - (c.b ? 14 : 8), 1, c.b ? 14 : 8); if (c.b && Math.abs(x - w / 2) > 4) { cx.fillStyle = '#b7c4ee'; cx.fillText(c.y, x, h - 19); } }
  const R = { n: '#fff', z: '#ff6a52', y: '#4fd8ca' }; for (const o of olaylar) { const x = X(o.t); if (x > 0 && x < w) { cx.fillStyle = o.p.id === o.n.id ? R.z : '#7f97f0'; cx.beginPath(); cx.arc(x, h - 41 < 20 ? 23 : 25, o.p.id === o.n.id ? 3.6 : 2, 0, 7); cx.fill(); } }
  cx.fillStyle = '#ff6a52'; cx.fillRect(w / 2 - 1.5, 22, 3, h - 22);
}
export function tikler(a, b) {
  const r = [], s = st.span; const d = new Date(a);
  if (s < 3) { d.setMinutes(0, 0, 0); for (; +d < b; d.setTime(+d + 36e5)) r.push({ t: +d, b: d.getHours() % 3 === 0, y: d.getHours() ? saat(+d) : `${d.getDate()} ${AY[d.getMonth()].slice(0, 3)}` }); }
  else if (s < 60) { d.setHours(0, 0, 0, 0); for (; +d < b; d.setDate(d.getDate() + 1)) r.push({ t: +d, b: s < 12 || d.getDay() === 1, y: `${d.getDate()} ${AY[d.getMonth()].slice(0, 3)}` }); }
  else if (s < 800) { d.setDate(1); d.setHours(0, 0, 0, 0); for (; +d < b; d.setMonth(d.getMonth() + 1)) r.push({ t: +d, b: s < 250 || d.getMonth() % 2 === 0, y: d.getMonth() ? AY[d.getMonth()].slice(0, 3) : String(d.getFullYear()) }); }
  else { const n = s < 9000 ? 1 : 5, m = s < 9000 ? 2 : 10; for (let y = Math.floor(d.getFullYear() / n) * n; y <= new Date(b).getFullYear(); y += n) r.push({ t: +new Date(y, 0, 1), b: y % m === 0, y: String(y) }); }
  return r;
}
const kap900 = () => innerWidth >= 900;
function ciz() {
  st.t = Math.max(LO, Math.min(HI, st.t)); const d = new Date(st.t), k = harita.kisi; $('tarih').textContent = trh(st.t);
  const yas = k ? Math.floor((st.t - harita.t) / YIL + 1e-6) : -1; $('alt').textContent = `${kap900() ? GUN[d.getDay()] : GK[d.getDay()]} ${saat(st.t)}` + (k ? `, ${k.ad}${yas >= 0 ? ` ${yas} yaşında` : ''}` : '');
  $('hizY') || $('zaman').insertAdjacentHTML('beforeend', '<div id="hizY"></div>'); $('hizY').textContent = st.oyna ? hizYazi() : '';
  for (const [q, a, v] of [['#ara button', 's', st.span], ['#gor button,#gor2 button', 'v', st.v]]) document.querySelectorAll(q).forEach(b => b.setAttribute('aria-pressed', b.dataset[a] === String(v)));
  $('kat').value = st.kat; $('kat').style.display = st.v === 'harita' && k ? '' : 'none'; lejant(); rgCiz(); if (st.v === 'harita' && st.kat === 'g' && harita.GD) $('alt').textContent = `${harita.GD.yil} Güneş dönüşü`; if (st.v === 'harita' && st.kat === 's' && harita.H2) $('alt').textContent = `${k.ad} ve ${harita.H2.kisi.ad}`; if (st.v === 'gunes') $('alt').textContent = st.yk ? gunDurum() : st.rg ? 'Gerçek oranlarla' : 'Uzaklıklar sıkıştırılmış'; $('ned').textContent = st.v === 'gunes' && st.rg ? NEDEN[st.rg] : ''; cetvel(); if (AL) alanCanli(); miniCiz(); SAHNE?.guncelle();
}
/* ---- açı anı: oynatırken tam açıya gelen transitte akış yavaşlar ve bağ parlar ---- */
let olay = null, sonOlay = -1e9; const OFS = [[0, 0], [60, 1], [300, 1], [90, 2], [270, 2], [120, 3], [240, 3], [180, 4]], ANSURE = 1700, durgun = matchMedia('(prefers-reduced-motion:reduce)');
function aciBul(t0, t1) {
  const g = st.span, ids = g > 800 ? ['jupiter', 'saturn', 'uranus', 'neptune', 'pluto'] : g > 100 ? ['mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'] : ['sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', ...(g <= 8 ? ['moon'] : [])]; let en = null;
  for (const id of ids) { const a = S.lon(id, t0), b = S.lon(id, t1); for (const n of S.targets(harita)) { if (!HEDEF[n.id] || n.id === 'chiron') continue; for (const [o, k] of OFS) { const x = S.wrap(a - n.lon - o), y = S.wrap(b - n.lon - o); if (x * y > 0 || Math.abs(x) > 40 || Math.abs(y) > 40 || x === y) continue; const w = HIZ[id] * HEDEF[n.id] * [1.25, .6, 1.05, .8, 1.05][k]; if (!en || w > en.w) en = { w, t: t0 + (t1 - t0) * x / (x - y), p: S.BODIES.find(q => q.id === id), n, asp: S.ASPECTS[k] }; } } }
  return en;
}
function olayBitir() { if (!olay) return; olay = null; $('aci').hidden = true; SAHNE?.vurgu(null); }
function olayBasla(o) { olay = o; o.s = sonOlay = performance.now(); $('aci').innerHTML = `<b>${g(o.p)} ${o.p.ad} ${asA(o)} ${o.n.ad}</b><small>${st.span < 40 ? `${kisaT(o.t)} ${saat(o.t)}` : trh(o.t)}. ${OKU[o.p.id]?.[tur(o.asp)]?.[0] || ''}</small>`; $('aci').hidden = false; SAHNE?.vurgu({ p: o.p.id, n: o.n.id, lon: o.n.lon, k: o.asp.k, s: o.s, sure: ANSURE }); }
export function adim(dt) { if (olay && performance.now() - olay.s > ANSURE) olayBitir(); if (st.oyna) { const t0 = st.t, yav = olay && !durgun.matches ? .05 : 1; st.t += hiz() * dt * yav; if (!olay && st.ek.an && harita.kisi && st.v !== 'gunes' && !(st.v === 'harita' && 'sg'.includes(st.kat)) && performance.now() - sonOlay > ANSURE + 1300) { const o = aciBul(t0, st.t); if (o) { st.t = o.t; olayBasla(o); } } if (st.bit && st.t >= st.bit) { st.t = st.bit - 6e4; oynat(false); return false; } ciz(); const n = performance.now(); if (st.p === 'gun' && n - sonP > 600) { sonP = n; panel(true); } } return st.oyna; }
/* ---- açılış ---- */
window.claude?.hot?.snapshot?.(() => ({ t: st.t, duzen, p: st.p }));
const bd = window.claude?.hot?.data; if (bd?.t) { st.t = bd.t; duzen = bd.duzen; st.p = bd.p; }
const bugun = new Date(); $('tarihG').value = `${bugun.getFullYear()}-${String(bugun.getMonth() + 1).padStart(2, 0)}-${String(bugun.getDate()).padStart(2, 0)}`;
$('oyna').innerHTML = IK[0]; boyla(); addEventListener('resize', boyla); haritaKur(); new ResizeObserver(() => cetvel()).observe(cet);
kur({ konum, kap: $('sahne'), et: $('et'), st, tikler, adim, ilerle: (a, b) => { $('yukY').textContent = `Usturlap hazırlanıyor, ${(a / 1048576).toFixed(1)} / ${(b / 1048576).toFixed(1)} MB`; } })
  .then(s => { SAHNE = window.__S = s; s.harita(harita); ciz(); $('yuk').style.opacity = 0; setTimeout(() => $('yuk').remove(), 800); })
  .catch(e => { console.error(e); $('yukY').textContent = '3D görünüm bu cihazda açılamadı. Hesaplar ve tablolar çalışıyor.'; });
window.__st = st; window.__ciz = ciz; window.__panel = () => { if (st.p === 'kisi' && !duzen) panel(true); };
