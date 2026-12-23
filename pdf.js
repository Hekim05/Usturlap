// Ekrandaki yorumu A4 PDF'e çevirir. Panelin yapısını okur: başlık, paragraf, liste satırı, çubuk, renkli takvim ve süre grafikleri
const JSPDF = './lib/jspdf.umd.min.js';
const yukle = () => window.jspdf ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = JSPDF; s.onload = ok; s.onerror = () => no(Error('PDF kitaplığı yüklenemedi')); document.head.append(s); });
const W = 595.28, H = 841.89, K = 50, G = W - 2 * K, INK = '#151b3a', DIM = '#59607c';
const RENK = { y: '#08766b', z: '#bb3a20', em: '#6236c4', dim: DIM, mav: '#2f6fd0', nat: '#a97400', iki: '#c23f78', don: '#1f8f55' };
const ATLA = '.ses,.cip,.dug,form,select,label,.gitb,.dln,.say,details,textarea,.adimy button,[role=status],script';
export async function pdfYap({ baslik, alt, kisi, tarih, img, lej, kap }) {
  const [F] = await Promise.all([import('./pdffont.js'), yukle()]), d = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
  for (const [ad, v, st] of [['AS', F.AS, 'normal'], ['AS', F.ASB, 'bold'], ['MA', F.MA, 'normal'], ['GL', F.GL, 'normal']]) { const f = `${ad}${st}.ttf`; d.addFileToVFS(f, v); d.addFont(f, ad, st); }
  d.setProperties({ title: `${baslik}: ${kisi}`, creator: 'Usturlap' });
  let y = K; const yer = n => { if (y + n > H - 58) { d.addPage(); y = K + 6; } };
  /* metin parçaları: { t, b (kalın), g (simge), c (renk) } */
  function parca(e, s = {}) {
    const r = []; for (const n of e.childNodes) {
      if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' ').replace('Kutuya dokun, o tarihe git.', '').replace(/Çubuklar seçili kutunun değeri, beyaz/, 'Çubuklar dönem ortalaması, dik').replace(/beyaz çizgi/, 'dik çizgi').replace(/Beyaz çizgi/, 'Dik çizgi').replace('beyaz kavuşum', 'gri kavuşum'); if (t) r.push({ t, ...s }); continue; } if (n.nodeType !== 1 || n.matches(ATLA)) continue;
      if (n.classList.contains('sim') || n.tagName === 'svg') continue; const k = Object.keys(RENK).find(c => n.classList.contains(c)); r.push(...parca(n, { ...s, b: s.b || n.tagName === 'B', g: s.g || n.classList.contains('g'), c: k ? RENK[k] : s.c }));
    } return r;
  }
  const font = (p, boy, aile) => { d.setFont(p.g ? 'GL' : aile || 'AS', p.g || aile === 'MA' ? 'normal' : p.b ? 'bold' : 'normal'); d.setFontSize(p.g ? boy * .92 : boy); };
  function yaz(ps, { x = K, w = G, boy = 11, ar = 1.42, renk = INK, aile, sag, cizme } = {}) { // sözcük sözcük yerleştirir, satır sayısı döner
    const sat = [[]]; let u = 0; for (const p of ps) for (const s of p.t.split(/( )/)) { if (!s) continue; font(p, boy, aile); const g = d.getTextWidth(s); if (u + g > w && s !== ' ' && u > 0) { sat.push([]); u = 0; } if (s === ' ' && u === 0) continue; sat.at(-1).push({ ...p, t: s, g0: g }); u += g; }
    if (cizme) return sat.length * boy * ar; for (const l of sat) { yer(boy * ar); let q = sag ? x + w - l.reduce((a, b) => a + b.g0, 0) : x; for (const p of l) { font(p, boy, aile); d.setTextColor(p.c || renk); d.text(p.t, q, y + boy); q += p.g0; } y += boy * ar; } return sat.length;
  }
  const kutu = (x, yy, w, h, c) => { d.setFillColor(c); d.rect(x, yy, w, h, 'F'); }, hex = c => { const m = String(c).match(/\d+/g); return m && !String(c).startsWith('#') ? '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join('') : c; };
  const koyu = c => ({ '#f6f8ff': '#4a5170', '#ffffff': '#4a5170', '#fff': '#4a5170' })[c] || c;
  // kapak alanı
  yaz([{ t: baslik }], { boy: 27, aile: 'MA', ar: 1.2 }); yaz([...(alt && alt.startsWith(kisi + ' ve ') ? [{ t: alt, b: true }] : [{ t: kisi, b: true }, ...(alt && alt !== kisi ? [{ t: `, ${alt}` }] : [])])], { boy: 13, renk: DIM }); y += 8;
  if (img) { const b = 330; d.addImage(img, 'JPEG', (W - b) / 2, y, b, b); y += b + 10; const t = lej.map(l => l[0]); d.setFont('AS', 'bold'); d.setFontSize(11); let x = (W - t.reduce((a, s) => a + d.getTextWidth(s) + 34, -16)) / 2; for (const [s, c] of lej) { d.setDrawColor(c); d.setLineWidth(2.4); d.circle(x + 5, y + 6, 4.4, 'S'); d.setTextColor(c); d.setFont('AS', 'bold'); d.setFontSize(11); d.text(s, x + 15, y + 10); x += d.getTextWidth(s) + 34; } y += 22; }
  const EL = {
    H2: e => { if (e.textContent.trim() === baslik) return; yer(74); y += 12; yaz(parca(e), { boy: 17, aile: 'MA', ar: 1.25 }); y += 3; },
    H3: e => { yer(56); yaz(parca(e).map(p => ({ ...p, b: true })), { boy: 12.5, ar: 1.35 }); },
    P: e => { const p = parca(e); if (/karşılaştırılacak kişiyi seç/.test(e.textContent) || !p.some(q => q.t.trim())) return; yaz(p, { renk: e.classList.contains('dim') ? DIM : INK, boy: e.classList.contains('dim') ? 10 : 11 }); y += 4; },
    art: e => { yer(60); y += 5; gez(e); d.setDrawColor('#d5daea'); d.setLineWidth(.6); d.line(K, y + 2, W - K, y + 2); y += 6; },
    sat: e => { const s = [...e.children], kc = s.filter(q => q.tagName === 'SMALL'), n = s.filter(q => q.tagName !== 'SMALL'), sg = n.length > 2 ? parca(n[2]) : [], ks = kc.flatMap(q => parca(q)); const hk = ks.length ? yaz(ks, { x: K + 24, w: G - 24, boy: 10, cizme: true }) : 0; yer(20 + hk); y += 3; const y0 = y; yaz(parca({ childNodes: [n[0]] }).map(p => ({ ...p, c: koyu(p.c) })), { boy: 11.5, w: 24 }); y = y0; if (sg.length) { yaz(sg, { x: W - K - 150, w: 150, sag: true, boy: 11, renk: DIM }); y = y0; } if (n[1]) yaz(parca(n[1]), { x: K + 24, w: G - 24 - (sg.length ? 110 : 0) }); if (ks.length) yaz(ks, { x: K + 24, w: G - 24, boy: 10, renk: DIM }); d.setDrawColor('#e3e7f3'); d.setLineWidth(.5); d.line(K, y + 3, W - K, y + 3); y += 4; },
    adimy: e => { yaz(parca(e.querySelector('b')).map(p => ({ ...p, b: true })), { boy: 12 }); },
    cbk: e => { yer(40); const s = e.querySelectorAll('.cbs span'), u = e.querySelectorAll('.cbb u'), y0 = y, o = K + G / 2; yaz(parca(s[0]), { boy: 9.5, renk: DIM }); y = y0; yaz(parca(s[2]), { boy: 9.5, renk: DIM, sag: true }); y = y0; const p = parca(s[1]).map(q => ({ ...q, b: true })); font(p[0] || { b: 1 }, 11); yaz(p, { x: o - d.getTextWidth(p.map(q => q.t).join('')) / 2, boy: 11 }); y = y0 + 16; const g = G / 2 - 1, a = parseFloat(u[0].style.width) / 100, b = parseFloat(u[1].style.width) / 100; kutu(K, y, G, 11, '#e6eaf6'); kutu(o - 1 - g * a, y, g * a, 11, '#8f63f2'); kutu(o + 1, y, g * b, 11, '#1cae9f'); kutu(o - .5, y - 1, 1, 13, '#ffffff'); for (const x of [K + g / 2, o + 1 + g / 2]) kutu(x - .6, y - 2, 1.2, 15, INK); y += 19; },
    lej: e => { yer(20); let x = K; for (const q of e.children) { const c = hex(q.querySelector('svg').style.color), t = q.textContent; d.setFont('AS', 'normal'); d.setFontSize(10); const w = d.getTextWidth(t) + 26; if (x + w > W - K) { x = K; y += 15; } kutu(x, y + 2, 9, 9, c); d.setTextColor(INK); d.text(t, x + 13, y + 10); x += w; } y += 20; },
    tkv: e => { const n = +e.style.getPropertyValue('--n'), c = [...e.children], w = (G - 42) / n, bos = n > 20 ? .6 : 2; yer(120); d.setFont('AS', 'normal'); d.setFontSize(9); d.setTextColor(DIM); for (let i = 0; i < n; i++) { const t = c[1 + i].textContent; if (t) d.text(t, K + 42 + w * (i + .5), y + 9, { align: 'center' }); } y += 14; for (let r = 0; r < 4; r++) { const o = n + 1 + r * (n + 1); d.setFontSize(10.5); d.setTextColor(INK); d.text(c[o].textContent, K, y + 14); for (let i = 0; i < n; i++) kutu(K + 42 + w * i + bos / 2, y, w - bos, 20, hex(c[o + 1 + i].style.backgroundColor)); y += 22.5; } y += 8; },
    yog: e => { yer(100); const b = [...e.children], w = G / b.length, h = 66; b.forEach((q, i) => { const p = parseFloat(q.querySelector('i').style.height) / 100 * h; kutu(K + w * i + 1.5, y + h - p, w - 3, p, '#ff6a52'); d.setFont('AS', 'normal'); d.setFontSize(9); d.setTextColor(DIM); d.text(q.querySelector('span').textContent, K + w * (i + .5), y + h + 11, { align: 'center' }); }); y += h + 20; },
    sur: e => { const X = K + 170, w = G - 170; for (const q of e.children) { yer(17); d.setFont('AS', 'normal'); d.setFontSize(10); d.setTextColor(INK); d.text(q.querySelector('span').textContent, K, y + 9); kutu(X, y + 1, w, 9, '#e6eaf6'); for (const b of q.querySelectorAll('i b')) kutu(X + w * parseFloat(b.style.left) / 100, y + 1, Math.max(1.4, w * parseFloat(b.style.width) / 100), 9, koyu(hex(b.style.backgroundColor))); for (const m of q.querySelectorAll('em')) { d.setFillColor('#ffffff'); d.setDrawColor(INK); d.setLineWidth(1); d.circle(X + w * parseFloat(m.style.left) / 100, y + 5.500, 2.4, 'FD'); } y += 15; } y += 6; },
    cub: e => { yer(17); const [a, i, b] = e.children; d.setFont('AS', 'normal'); d.setFontSize(10.5); d.setTextColor(INK); d.text(a.textContent, K, y + 10); kutu(K + 70, y + 2, (G - 110) * parseFloat(i.style.width) / 100, 9, koyu(hex(i.style.backgroundColor)) === '#eef4fb' ? '#9aa6c4' : hex(i.style.backgroundColor)); d.setFont('AS', 'bold'); d.text(b.textContent, W - K, y + 10, { align: 'right' }); y += 16; },
  };
  function gez(k) { for (const e of k.children) { if (e.matches(ATLA)) continue; const c = ['art', 'sat', 'cbk', 'lej', 'tkv', 'yog', 'sur', 'cub', 'adimy'].find(q => e.classList.contains(q)); if (c) EL[c](e); else if (EL[e.tagName]) EL[e.tagName](e); else if (e.children.length) gez(e); } }
  gez(kap);
  const n = d.getNumberOfPages(); for (let i = 1; i <= n; i++) { d.setPage(i); d.setFont('AS', 'normal'); d.setFontSize(9); d.setTextColor(DIM); d.text(`Usturlap, ${tarih}`, K, H - 30); d.text(`${i} / ${n}`, W - K, H - 30, { align: 'right' }); }
  return d.output('blob');
}
