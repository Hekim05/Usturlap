// Sesli okuma: önce cihazın Türkçe sesi, yoksa (sohbet içinde) Claude sesi
import { SIGNS, SG } from './astro.js';
const $ = i => document.getElementById(i), ss = globalThis.speechSynthesis, bekle = ms => new Promise(r => setTimeout(r, ms));
export const HOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
let claude = null; window.claude?.use?.('tts').then(t => { claude = t; }).catch(() => { });
const trSes = () => (ss?.getVoices() || []).filter(v => /^tr\b|^tr[-_]/i.test(v.lang)); ss?.getVoices();

/* ekrandaki bölümü konuşma metnine çevirir: grafikler ve düğmeler atlanır, simgeler ve derece işaretleri sözcüğe döner */
export function metin(els) {
  const k = document.createElement('div'); for (const e of [].concat(els)) k.append(e.cloneNode(true));
  k.querySelectorAll('.ses,.gitb,.lej,.tkv,.cbk,.yog,.sur,.cip,.say,form,select,label,details,textarea,.ana,.ikn,[role=status],svg').forEach(x => x.remove());
  k.querySelectorAll('.g').forEach(x => { const i = SG.indexOf(x.textContent); x.replaceWith(i >= 0 ? SIGNS[i] + ' ' : x.textContent === '℞' ? ' geri giderken ' : ' '); });
  k.querySelectorAll('.sat').forEach(s => { const b = s.querySelector(':scope > b'); if (b && /^(AC|MC)$/.test(b.textContent)) b.remove(); s.querySelectorAll(':scope > span').forEach(x => x.append(', ')); });
  k.querySelectorAll('h2,h3,p,small,.sat').forEach(x => x.append('. '));
  return k.textContent.replace(/\s+/g, ' ').replace(/(\d+)° (\d+)′/g, (_, a, b) => `${a} derece ${+b} dakika`).replace(/(\d+)[.,](\d+)°/g, '$1,$2 derece').replace(/°/g, ' derece').replace(/%(\d+)/g, 'yüzde $1').replace(/\s*\(UTC[^)]*\)/g, '').replace(/(\d{1,2} [A-ZÇĞİÖŞÜ][a-zçğıöşü]+(?: \d{4})?) – (\d{1,2} [A-ZÇĞİÖŞÜ][a-zçğıöşü]+(?: \d{4})?)/g, '$1 ile $2 arası').replace(/ – /g, ', ')
    .replace(/[\s,]+([.,;:])/g, '$1').replace(/([.:;!?])(\s*[.,])+/g, '$1').replace(/^[\s.,]+/, '').trim();
}
const bol = (t, n) => { const r = []; for (const c of t.match(/[^.!?]+(?:[.!?]+(?=\s|$)|\.(?=\d)[^.!?]*|$)+\s*/g) || [t]) { const p = c.trim(); if (!p) continue; if (r.length && (r.at(-1) + ' ' + p).length <= n) r[r.length - 1] += ' ' + p; else r.push(p); } return r.flatMap(x => x.length <= n * 1.6 ? [x] : x.match(new RegExp(`.{1,${n}}(?:\\s|$)`, 'g')) || [x]); };

const D = { kuy: [], i: 0, p: 0, par: [], no: 0, cal: false, motor: null }; let hiz = 1; try { hiz = +localStorage.usturlapSesHiz || 1; } catch { }
async function motorSec() {
  for (let i = 0; i < 6 && ss && !trSes().length; i++) { if (claude && i > 2) break; await bekle(150); }
  if (trSes().length) return 'cihaz'; if (claude) return 'claude'; if (ss && !ss.getVoices().length) return 'cihaz'; return null;
}
function soyle(t) {
  if (D.motor === 'claude') return claude.speak(t, { rate: hiz });
  return new Promise((ok, no) => { const u = D.u = new SpeechSynthesisUtterance(t), v = trSes()[0]; u.lang = 'tr-TR'; if (v) u.voice = v; u.rate = hiz; const z = setTimeout(() => no({ code: 'baslamadi' }), 5000); u.onstart = () => clearTimeout(z); u.onend = () => { clearTimeout(z); ok(); }; u.onerror = e => { clearTimeout(z); no({ code: e.error }); }; ss.speak(u); });
}
const sus = () => { D.no++; try { D.motor === 'claude' ? claude?.stop() : ss?.cancel(); } catch { } };
async function yurut() {
  const no = D.no; D.cal = true; ciz();
  while (D.i < D.kuy.length) {
    const o = D.kuy[D.i]; if (!D.par.length) D.par = bol(o.metin, D.motor === 'claude' ? 900 : 180); vurgula(o);
    while (D.p < D.par.length) {
      try { await soyle(D.par[D.p]); } catch (e) {
        if (no !== D.no) return; const c = e?.code;
        if (D.motor === 'cihaz' && claude && c === 'baslamadi') { ss.cancel(); D.motor = 'claude'; D.par = []; D.p = 0; return yurut(); }
        D.cal = false; ciz(c === 'viewer_stopped' ? '' : c === 'rate_limited' ? 'Ses servisi yoğun, biraz sonra yeniden dene.' : 'Ses başlatılamadı. Cihaz ayarlarında “metin okuma” diye arayıp Türkçe sesi indirmeyi dene.'); return;
      }
      if (no !== D.no) return; D.p++;
    }
    D.i++; D.p = 0; D.par = []; ciz();
  }
  kapat();
}
const vurgula = o => { document.querySelectorAll('.okunan').forEach(x => x.classList.remove('okunan')); if (o?.el?.isConnected) { o.el.classList.add('okunan'); const p = $('pan').getBoundingClientRect(), r = o.el.getBoundingClientRect(); if (r.top < p.top || r.top > p.bottom - 90) $('pan').scrollTop += r.top - p.top - 12; } };
export async function oku(kuy, i = 0) { // kuy: [{ el, ad, metin }]
  sus(); kuy = kuy.filter(x => x.metin); if (!kuy.length) return; Object.assign(D, { kuy, i, p: 0, par: [] }); $('ses').hidden = false; ciz('Ses hazırlanıyor'); const no = D.no;
  D.motor = await motorSec(); if (no !== D.no) return;
  if (!D.motor) { D.cal = false; ciz('Bu cihazda Türkçe ses yok. Cihaz ayarlarında “metin okuma” diye arayıp Türkçe sesi indir, sonra yeniden dene.'); return; }
  await bekle(60); if (no === D.no) yurut();
}
export function kapat() { sus(); D.cal = false; D.kuy = []; $('ses').hidden = true; vurgula(); }
async function devam() { await bekle(80); yurut(); }
function atla(y) { const j = D.i + y; if (j < 0 || j >= D.kuy.length) return; sus(); D.i = j; D.p = 0; D.par = []; ciz(); const no = D.no; bekle(80).then(() => { if (no === D.no) yurut(); }); }
function ciz(not) {
  const o = D.kuy[D.i]; if (!o) return; $('sesA').textContent = not || o.ad; $('sesS').textContent = D.kuy.length > 1 ? `${D.i + 1} / ${D.kuy.length}` : '';
  $('sesD').innerHTML = D.cal ? '<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>' : '<svg viewBox="0 0 20 20"><path d="M5 2l13 8-13 8z"/></svg>'; $('sesD').setAttribute('aria-label', D.cal ? 'Duraklat' : 'Devam et');
  $('sesH').textContent = String(hiz).replace('.', ',') + '×'; $('sesO').disabled = D.i === 0; $('sesI').disabled = D.i >= D.kuy.length - 1;
}
$('sesD').onclick = () => { if (D.cal) { sus(); D.cal = false; ciz(); } else if (D.motor) { D.no++; devam(); } else oku(D.kuy, D.i); };
$('sesO').onclick = () => atla(-1); $('sesI').onclick = () => atla(1); $('sesK').onclick = kapat;
$('sesH').onclick = () => { const l = [.85, 1, 1.15, 1.3]; hiz = l[(l.indexOf(hiz) + 1) % l.length]; try { localStorage.usturlapSesHiz = hiz; } catch { } const c = D.cal; if (c) sus(); ciz(); if (c) devam(); };
addEventListener('pagehide', () => { try { ss?.cancel(); } catch { } });

/* ---- paneldeki hoparlör düğmeleri ---- */
const bolum = h => { const r = []; for (let e = h.nextElementSibling; e && e.tagName !== 'H2'; e = e.nextElementSibling) r.push(e); return r; };
const ad = e => (e.querySelector('h3') || e).textContent.replace(/\s+/g, ' ').trim();
function sira(h) { // bir başlığın altındaki okunacak parçalar
  const b = bolum(h), kart = b.filter(e => e.matches('.art,.dln')), ser = b.filter(e => !e.matches('.art,.dln')), r = []; const m = metin([h, ...ser]);
  r.push({ el: h, ad: ad(h), metin: m }); for (const k of kart) r.push({ el: k, ad: ad(k), metin: metin(k) }); return r;
}
const okunur = h => bolum(h).length && !bolum(h).some(e => e.matches('.yog,.sur')) && metin(bolum(h)).length > 12;
export function susle(kap, goster) {
  if (!goster) return; const dug = (e, a) => { const b = document.createElement('button'); b.className = 'ses'; b.dataset.ses = ''; b.setAttribute('aria-label', a + ' bölümünü sesli oku'); b.innerHTML = HOP; e.append(b); };
  kap.querySelectorAll('h2').forEach(h => { if (okunur(h)) dug(h, ad(h)); }); kap.querySelectorAll('.art > h3, #ajT > h3:first-child').forEach(h => dug(h, ad(h)));
}
export function dugmeden(b, kap) {
  if (b.dataset.ses === 'hepsi') return oku([...[...kap.querySelectorAll('.kon')].filter(e => e.querySelector('h3')).map(e => ({ el: e, ad: ad(e), metin: metin(e) })), ...[...kap.querySelectorAll('h2')].filter(okunur).flatMap(sira)]);
  const h = b.parentElement; if (h.tagName === 'H2') return oku(sira(h)); const e = h.closest('.art'); oku([{ el: e, ad: ad(e), metin: metin(e) }]);
}
