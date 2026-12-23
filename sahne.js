// 3D sahne: Blender'dan gelen halka (ring.glb) ve gezegen dokuları
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as S from './astro.js';
import { acilar } from './sinastri.js';
import { EV } from './metin.js';
const D = Math.PI / 180, DAY = 864e5, RT = 4.25, UZ = 26; // UZ: bir zaman aralığının 3D uzunluğu
const BOY = { sun: .5, moon: .36, mercury: .3, venus: .36, mars: .34, jupiter: .47, saturn: .38, uranus: .37, neptune: .37, pluto: .28, earth: .62, chiron: .27, ceres: .26, pallas: .25, juno: .24, vesta: .25, lilith: .24 };
const YR = { nat: '#ffd36e', tra: '#8fc4ff', iki: '#ff9ec4', don: '#8ff0b4' };
const RENK = { n: '#ffffff', z: '#ff6a52', y: '#4fd8ca' };
const NORMAL = ['moon', 'mercury', 'mars', 'pluto'], GEZ = [...S.BODIES.map(b => b.id), 'earth'];

export async function kur({ konum, kap, et, st, tikler, adim, ilerle }) {
  const re = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); re.setPixelRatio(Math.min(devicePixelRatio, 2)); re.toneMapping = T.ACESFilmicToneMapping; re.toneMappingExposure = 1.05; kap.prepend(re.domElement);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 400), pm = new T.PMREMGenerator(re); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .55;
  const l1 = new T.DirectionalLight('#fff3e4', 2.6); l1.position.set(-6, 8, 10); const l2 = new T.DirectionalLight('#5f8dff', 1.2); l2.position.set(8, -5, 4); sc.add(l1, l2);
  // indirme
  const dos = ['ring.glb', 'kaya.glb', 'sky.jpg', ...GEZ.map(g => g + '.jpg'), ...NORMAL.map(g => g + '_n.jpg')], TOP = 2.95 * 1048576; let al = 0; const url = {};
  await Promise.all(dos.map(async f => { const r = await fetch('assets/' + f); if (!r.ok) throw Error(f); const o = [], rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); if (done) break; o.push(value); al += value.length; ilerle(al, Math.max(al, TOP)); } url[f] = new Blob(o, { type: f.endsWith('jpg') ? 'image/jpeg' : '' }); }));
  const dok = async (f, renk = true) => { const t = new T.Texture(await createImageBitmap(url[f], { imageOrientation: 'flipY' })); t.flipY = false; if (renk) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = T.RepeatWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.needsUpdate = true; return t; };
  const gl = await new GLTFLoader().parseAsync(await url['ring.glb'].arrayBuffer(), ''); const halka = new T.Group(); halka.add(gl.scene); sc.add(halka);
  const glif = [...Array(12)].map((_, i) => gl.scene.getObjectByName('glyph_' + i));
  // zemin
  const gok = new T.Mesh(new T.SphereGeometry(180, 48, 24), new T.MeshBasicMaterial({ map: await dok('sky.jpg'), side: T.BackSide, toneMapped: false, depthWrite: false })); gok.rotation.set(1.1, .6, 0); sc.add(gok);
  { const n = 1400, p = new Float32Array(n * 3), c = new Float32Array(n * 3); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const u = R() * 2 - 1, a = R() * 6.283, q = Math.sqrt(1 - u * u), b = .25 + .75 * R() ** 3; p.set([170 * q * Math.cos(a), 170 * q * Math.sin(a), 170 * u], i * 3); c.set([b, b, b * 1.05], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('color', new T.BufferAttribute(c, 3)); sc.add(new T.Points(g, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, toneMapped: false }))); }
  // gezegenler
  const kure = new T.SphereGeometry(1, 48, 32); kure.rotateX(Math.PI / 2); const mat = {};
  for (const g of GEZ) { const m = await dok(g + '.jpg'); mat[g] = g === 'sun' ? new T.MeshBasicMaterial({ map: m, toneMapped: false }) : new T.MeshStandardMaterial({ map: m, roughness: .75, metalness: 0, normalMap: NORMAL.includes(g) ? await dok(g + '_n.jpg', false) : null }); }
  const hc = document.createElement('canvas'); hc.width = 256; hc.height = 1; { const x = hc.getContext('2d'); for (let i = 0; i < 256; i++) { const u = i / 255, a = u < .06 ? .15 : u < .52 ? .55 + .3 * Math.sin(i * .7) : u < .6 ? .04 : u < .9 ? .8 + .15 * Math.sin(i * 1.3) : .35; x.fillStyle = `rgba(${225 + 25 * u},${200 + 20 * u},${150 + 30 * u},${a})`; x.fillRect(i, 0, 1, 1); } }
  const hg = new T.RingGeometry(1.3, 2.15, 72, 1); { const p = hg.attributes.position, u = hg.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - 1.3) / .85, .5); } const ht = new T.CanvasTexture(hc); ht.colorSpace = T.SRGBColorSpace; const hm = new T.MeshBasicMaterial({ map: ht, transparent: true, side: T.DoubleSide, depthWrite: false });
  const pc = document.createElement('canvas'); pc.width = pc.height = 128; { const x = pc.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,220,150,.95)'); g.addColorStop(.35, 'rgba(255,140,50,.38)'); g.addColorStop(1, 'rgba(255,90,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); } const pt = new T.CanvasTexture(pc);
  const kg = await new GLTFLoader().parseAsync(await url['kaya.glb'].arrayBuffer(), ''); const kaya = id => { const o = kg.scene.getObjectByName(id), m = o.isMesh ? o : o.children[0]; return [m.geometry, m.material]; };
  const lm = new T.MeshStandardMaterial({ color: '#14060f', roughness: .35, metalness: .3 }), lh = new T.MeshBasicMaterial({ color: '#e58bb0', toneMapped: false }), lg = new T.TorusGeometry(1.25, .09, 10, 48);
  const yap = id => { const g = new T.Group(), m = mat[id] ? new T.Mesh(kure, mat[id]) : id === 'lilith' ? new T.Mesh(kure, lm) : new T.Mesh(...kaya(id)); if (id === 'lilith') m.add(new T.Mesh(lg, lh)); m.scale.setScalar(BOY[id]); g.add(m); g.kure = m; g.rotation.set(-.45, .12, 0); if (id === 'saturn') { const h = new T.Mesh(hg, hm); h.scale.setScalar(BOY.saturn); h.rotation.set(-.75, .25, 0); g.add(h); } if (id === 'sun') { const s = new T.Sprite(new T.SpriteMaterial({ map: pt, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); s.scale.setScalar(2.7); g.add(s); } sc.add(g); return g; };
  const tr = {}, na = {}; for (const b of [...S.BODIES, ...S.EK]) { tr[b.id] = yap(b.id); na[b.id] = yap(b.id); } const dunya = yap('earth');
  // etiketler
  const ets = {}; const etiket = (k, html, cls, p) => { let e = ets[k]; if (!e) { e = ets[k] = document.createElement('span'); et.append(e); } if (e.h !== html || e.className !== cls) { e.innerHTML = e.h = html; e.w = 0; e.className = cls; } e.p = p; e.n = kare; };
  let fo = 0; const KW = () => fo || kap.clientWidth, KH = () => fo || kap.clientHeight; // fo: rapor görseli çekilirken kullanılan kare boyut
  /* harita tüm ekrana çizilir; halka, panellerin açık bıraktığı alana ortalanır. Panel yukarı çekilince halka bir yere kadar küçülür, sonra panelin arkasında kalır */
  const px = v => parseFloat(document.body.style.getPropertyValue(v)) || 0, gor = () => fo ? { w: fo, h: fo } : ({ w: KW() - px('--vr'), h: KH() - px('--vb') });
  const alan = () => {
    const c = document.body.classList, { w, h } = gor(), H = KH(); if (fo) return { w, u: 0, k: fo }; if (innerWidth >= 900) return { w, u: 16, k: h - (kap.classList.contains('rg') ? 150 : 32) };
    if (c.contains('oku')) return { w, u: 60, k: H - 80 }; const hr = st.v === 'harita', u = c.contains('kucuk') ? 26 : hr ? 42 : 62, a = c.contains('kucuk') ? 4 : kap.classList.contains('rg') ? 200 : kap.classList.contains('mg') ? (hr ? 86 : 102) : hr ? 34 : 46; return { w, u, k: Math.max(h - a, H * .34) - u };
  };
  // çizgi havuzu
  const cyl = new T.CylinderGeometry(1, 1, 1, 6, 1, true); cyl.rotateX(Math.PI / 2); const hav = []; let hn = 0; const V = new T.Vector3();
  const cizgi = (a, b, renk, w, op = 1) => { let m = hav[hn]; if (!m) { m = hav[hn] = new T.Mesh(cyl, new T.MeshBasicMaterial({ transparent: true, toneMapped: false })); sc.add(m); } hn++; m.visible = true; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.lookAt(V.set(...b)); m.scale.set(w, w, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); m.material.color.set(renk); m.material.opacity = op; };
  /* ipucu: ekrandaki her simgenin yeri ve adı. im: ad, ikinci satır, renk sınıfı, yakalama yarıçapı (px) */
  const ip2 = [], im = (p, ad, alt = '', c = '', r = 18, k = '') => ip2.push({ p, ad, alt, c, r, k }), konumu = (l, ek = '') => { const d = S.dms(l); return `${S.SIGNS[d.s]} ${d.d}° ${String(d.m).padStart(2, 0)}′${ek}`; };
  const BURC = ['Ateş', 'Toprak', 'Hava', 'Su'], NIT = ['öncü', 'sabit', 'değişken'];
  // harita görünümündeki iki yörünge bandı
  const bant = new T.Group(), bantN = new T.Group(), bantD = new T.Group(); bant.add(bantN, bantD); sc.add(bant); const halkaC = (g, a, b, c, o, z) => { const m = new T.Mesh(new T.RingGeometry(a, b, 128), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, toneMapped: false, depthWrite: false })); m.position.z = z; g.add(m); };
  halkaC(bantN, 1.72, 3.26, YR.nat, .1, -.3); halkaC(bantN, 3.26, 3.3, YR.nat, .95, -.1); halkaC(bantN, 2.8, 2.835, YR.nat, .5, -.12); halkaC(bantD, 3.34, 5.0, YR.tra, .12, -.3); halkaC(bantD, 4.48, 4.52, YR.tra, .6, -.12);
  // açı anı parıltısı
  const paK = document.createElement('canvas'); paK.width = paK.height = 128; { const x = paK.getContext('2d'), q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.3, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); } const paT = new T.CanvasTexture(paK), par = [0, 1].map(() => { const m = new T.Sprite(new T.SpriteMaterial({ map: paT, blending: T.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, toneMapped: false })); m.visible = false; sc.add(m); return m; }); let vu = null;
  const yorL = [0, 1].map(() => { const l = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ transparent: true, opacity: .75, toneMapped: false })); l.frustumCulled = false; l.visible = false; sc.add(l); return l; });
  // zaman yolu
  const yol = new T.Group(), ip = new T.Group(); sc.add(yol, ip);
  const yolMat = renk => new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { c: { value: new T.Color(renk) } }, vertexShader: 'varying float z;varying float l;varying float e;void main(){vec4 w=modelMatrix*vec4(position,1.);z=w.z;l=position.z;vec4 v=viewMatrix*w;e=-v.z;gl_Position=projectionMatrix*v;}', fragmentShader: 'uniform vec3 c;varying float z;varying float l;varying float e;void main(){float g=z>0.?1.:step(.45,fract(l*3.));float a=z>0.?1.-smoothstep(9.,20.,z):1.-smoothstep(20.,34.,-z);a*=smoothstep(2.,7.,e);if(g*a<.02)discard;gl_FragColor=vec4(c,a*(z>0.?.95:.8));\n#include <colorspace_fragment>\n}' });
  const ym = Object.fromEntries([...S.BODIES, ...S.EK].map(b => [b.id, yolMat(b.c)])); ym.ac = yolMat('#4fd8ca'); const ips = new T.LineBasicMaterial({ color: '#b7c4ee', transparent: true, opacity: .4, toneMapped: false }); const nm = new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }), kk = new T.SphereGeometry(.06, 10, 8);
  const cg = new T.BufferGeometry().setFromPoints([...Array(97)].map((_, i) => new T.Vector3(RT * Math.cos(i / 48 * Math.PI), RT * Math.sin(i / 48 * Math.PI), 0))); const cem = [...Array(48)].map(() => { const l = new T.Line(cg, new T.LineBasicMaterial({ color: '#b7c4ee', transparent: true, toneMapped: false })); sc.add(l); return l; });
  let H = null, rot = 0, pen = null, kare = 0, yorG = []; const aci = l => (l + rot) * D, nok = (l, r, z = 0) => [r * Math.cos(aci(l)), r * Math.sin(aci(l)), z];
  function tup(N, f, r) { const K = 5, p = new Float32Array(N * K * 3), ix = []; const P = [...Array(N)].map((_, i) => f(i)); for (let i = 0; i < N; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)], q = P[i], tx = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), n = new T.Vector3(q[0], q[1], 0).normalize(), bi = new T.Vector3().crossVectors(tx, n); for (let k = 0; k < K; k++) { const u = k / K * 6.2832, c = Math.cos(u) * r, s = Math.sin(u) * r; p.set([q[0] + n.x * c + bi.x * s, q[1] + n.y * c + bi.y * s, q[2] + n.z * c + bi.z * s], (i * K + k) * 3); if (i) { const o = (i - 1) * K + k, o2 = (i - 1) * K + (k + 1) % K; ix.push(o, o2, o + K, o2, o2 + K, o + K); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(ix); return g; }
  function yolKur() {
    const sp = st.span, k = UZ / (sp * DAY), a = st.t - .8 * sp * DAY, b = st.t + 1.5 * sp * DAY; pen = { t: st.t, sp, H, k }; yol.children.forEach(c => c.geometry !== kk && c.geometry.dispose()); yol.clear();
    const l = sp < 3 ? [...S.BODIES.map(x => [x.id, .1]), ['ac', 1 / 96]] : sp < 60 ? S.BODIES.map(x => [x.id, x.id === 'moon' ? .2 : .5]) : sp < 800 ? S.BODIES.filter(x => x.id !== 'moon').map(x => [x.id, x.id === 'mercury' ? 1.5 : 2.5]) : sp < 9000 ? [['jupiter', 14], ['saturn', 14], ['uranus', 16], ['neptune', 16], ['pluto', 16]] : [['jupiter', 34], ['saturn', 34], ['uranus', 40], ['neptune', 40], ['pluto', 40]];
    if (st.ek.chiron) l.push(['chiron', sp < 3 ? .2 : sp < 60 ? .5 : sp < 800 ? 3 : sp < 9000 ? 16 : 40]); if (st.ek.lilith && sp > 60) l.push(['lilith', sp < 800 ? 6 : sp < 9000 ? 20 : 40]); if (st.ek.ast && sp > 60 && sp < 800) for (const a of ['ceres', 'pallas', 'juno', 'vesta']) l.push([a, 3]);
    const nat = H.kisi ? H.pts.slice(0, 10) : [];
    for (const [id, adm] of l) { const N = Math.ceil((b - a) / (adm * DAY)) + 1, L = []; const g = tup(N, i => { const t = a + i * adm * DAY, lo = id === 'ac' ? S.houses(t, konum().lat, konum().lng).ac : S.lon(id, t); L.push(lo); return nok(lo, RT, -(t - pen.t) * k); }, sp > 9000 ? .024 : .04); const m = new T.Mesh(g, ym[id]); m.frustumCulled = false; yol.add(m);
      for (const n of nat) for (let i = 1; i < N; i++) { const d0 = S.wrap(L[i - 1] - n.lon), d1 = S.wrap(L[i] - n.lon); if (d0 * d1 < 0 && Math.abs(d0 - d1) < 40) { const s = new T.Mesh(kk, nm); s.position.set(...nok(n.lon, RT, -(a + (i - 1 + d0 / (d0 - d1)) * adm * DAY - pen.t) * k)); yol.add(s); } } }
    yorG = l.map(x => x[0]);
  }
  const yg = new T.Group(); halka.add(yg); const yim = new T.MeshBasicMaterial({ color: '#dbe5ff', toneMapped: false }), yip = new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), yk = new T.SphereGeometry(1, 10, 8);
  function harita(h) { yg.clear(); for (const y of h.yil) { const p = h.yk.some(x => x.y === y), m = new T.Mesh(yk, p ? yip : yim); m.scale.setScalar(p ? .1 : .075 - .013 * Math.max(-1, y.m)); m.position.set(6.46 * Math.cos(y.lon * D), 6.46 * Math.sin(y.lon * D), .05); yg.add(m); }
    H = h; rot = 180 - h.ac; halka.rotation.z = rot * D; glif.forEach(g => { g.rotation.set(0, 0, -rot * D); }); ip.children.forEach(c => c.geometry.dispose()); ip.clear(); if (h.kisi) for (const p of h.pts.slice(0, 10)) ip.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(...nok(p.lon, RT, 12)), new T.Vector3(...nok(p.lon, RT, -34))]), ips)); pen = null; guncelle(); }
  // çakışan gezegenleri yay üzerinde aç
  function ac(l, m) { const a = l.map(p => ({ p, x: p.lon })).sort((u, v) => u.x - v.x), n = a.length; for (let q = 0; q < 400; q++) { let ok = true; for (let i = 0; i < n; i++) { const u = a[i], v = a[(i + 1) % n], d = S.mod(v.x - u.x); if (d < m && n > 1) { const f = (m - d) / 2 + .01; u.x -= f; v.x += f; ok = false; } } if (ok) break; } return a; }
  const konak = (v, asp) => { const f = Math.max(1, (v === 'yol' ? 1.02 : 1.0) / Math.min(asp, 1.6)); return v === 'harita' ? [[0, 0, 23 * Math.max(1, 1.0 / asp)], [0, 0, 0]] : v === 'gunes' ? [[0, -7 * f, 17.5 * f], [0, 0, 0]] : [[-11.5 * f, 3.6 * f, 17.5 * f], [asp < 1 ? 1.6 : 2.6, asp < 1 ? -.3 : 0, -3]]; };
  const oc = new OrbitControls(cam, re.domElement); oc.enablePan = false; oc.minDistance = 6; oc.maxDistance = 70; oc.addEventListener('change', () => uyan()); let gec = null, sv = null, sa = 0; oc.addEventListener('start', () => { gec = null; });
  const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function kamera(an) { const [p, h] = konak(st.v, cam.aspect); gec = { p0: cam.position.clone(), h0: oc.target.clone(), p1: new T.Vector3(...p), h1: new T.Vector3(...h), s: an || sakin ? -1e9 : performance.now() }; }
  const DH2 = k => k === 's' ? H.H2 : k === 'g' ? H.GD : null;
  function guncelle() {
    if (!H) return; kare++; hn = 0; ip2.length = 0; if (st.v !== sv) { const ilk = sv === null; sv = st.v; if (!ilk && !rg) { const r = alan(); if (r.u !== reg.u || r.k !== reg.k) yerles(r); } kamera(ilk); }
    const v = st.v, t = st.t, yolda = v === 'yol', gun = v === 'gunes', kat = H.kisi ? (yolda ? 'i' : (st.kat === 's' && !H.H2) || (st.kat === 'g' && !H.GD) ? 'i' : st.kat) : 't'; const spin = t / DAY * .35 % 6.2832;
    halka.visible = !gun; yol.visible = yolda; ip.visible = yolda;
    bant.visible = false; for (const id in tr) { tr[id].visible = na[id].visible = false; tr[id].kure.rotation.z = spin; }
    if (yolda) { if (!pen || pen.sp !== st.span || pen.H !== H || Math.abs(t - pen.t) > .45 * st.span * DAY) yolKur(); yol.position.z = (t - pen.t) * pen.k; }
    let ci = 0; if (yolda) { const k = UZ / (st.span * DAY); for (const c of tikler(t - .5 * st.span * DAY, t + 1.25 * st.span * DAY)) { if (!c.b || ci >= cem.length) continue; const z = -(c.t - t) * k, m = cem[ci++]; m.visible = true; m.position.z = z; m.material.opacity = Math.max(0, z > 0 ? .32 - z * .02 : .34 + z * .009); if (z < -1.2 && z > -24) etiket('y' + c.t, c.y, 'yil', [0, RT + .55, z]); } } for (; ci < cem.length; ci++) cem[ci].visible = false;
    dunya.visible = !gun || true; dunya.position.set(0, 0, 0); dunya.scale.setScalar(1); dunya.kure.rotation.z = t / DAY % 1 * 6.2832;
    yorL.forEach(l => { l.visible = false; });
    if (gun && st.rg) { // tek gezegen, gerçek oranlarla: bakış çizgisi Dünya'dan gezegene uzanır
      const id = st.rg, olc = { mercury: 4.6, venus: 4.6, mars: 3.25, jupiter: .98, saturn: .53 }[id], P = (x, z) => { const h = S.helio(x, z), a = h.lon * D; return [h.r * olc * Math.cos(a), h.r * olc * Math.sin(a), 0]; }, geri = S.speed(id, t) < 0;
      for (const [i, x] of ['earth', id].entries()) { const l = yorL[i]; if (l.kim !== x + olc) { l.kim = x + olc; const T1 = { earth: 365.26, mercury: 87.97, venus: 224.7, mars: 687, jupiter: 4333, saturn: 10759 }[x] * DAY; l.geometry.dispose(); l.geometry = new T.BufferGeometry().setFromPoints([...Array(181)].map((_, k) => new T.Vector3(...P(x, t + T1 * k / 180)))); } l.visible = true; l.material.color.set(i ? S.BODIES.find(b => b.id === id).c : '#8fc4ff'); }
      const E = P('earth', t), G = P(id, t), uz = (a, b, L) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) / d * L, a[1] + (b[1] - a[1]) / d * L, 0]; }, ad = { mercury: 4, venus: 7, mars: 11, jupiter: 14, saturn: 16 }[id];
      for (let k = 9; k > 0; k--) { const z = t - k * ad * DAY, e = P('earth', z), q = P(id, z); cizgi(e, uz(e, q, 13), S.speed(id, z) < 0 ? '#ff6a52' : '#4fd8ca', .012, .5 * (1 - k / 10)); }
      cizgi(E, uz(E, G, 13), geri ? '#ff6a52' : '#4fd8ca', .045, 1);
      tr.sun.visible = true; tr.sun.position.set(0, 0, 0); tr.sun.scale.setScalar(.75); dunya.position.set(...E); dunya.scale.setScalar(id === 'saturn' ? .34 : .55); const g = tr[id]; g.visible = true; g.position.set(...G); g.scale.setScalar(.95); const pa = S.BODIES.find(b => b.id === id).ad;
      etiket('g-sun', 'Güneş', '', [0, -.7, 0]); etiket('g-earth', 'Dünya', '', [E[0], E[1] - .62, 0]); etiket('g-' + id, pa, '', [G[0], G[1] - .72, .1]); im([0, 0, 0], 'Güneş', 'Sistemin merkezi'); im(E, 'Dünya', 'Gökyüzüne buradan bakıyoruz'); im(G, pa, `Gökte ${geri ? 'geri' : 'ileri'} gidiyor görünüyor, ${konumu(S.lon(id, t))}`);
    } else if (gun) {
      const R = r => 1.02 * Math.pow(r, .46) + .45; for (const b of [...S.BODIES.filter(b => b.id !== 'moon'), { id: 'earth', ad: 'Dünya' }, ...S.ekler(st.ek).filter(b => b.id !== 'lilith')]) {
        const g = b.id === 'earth' ? dunya : tr[b.id]; g.visible = true; g.scale.setScalar(b.id === 'sun' ? 1.15 : b.id === 'earth' ? .5 : .85); if (b.id === 'sun') { g.position.set(0, 0, 0); etiket('g-sun', 'Güneş', '', [0, -.95, 0]); im([0, 0, 0], 'Güneş', 'Sistemin merkezi', '', 24); continue; }
        const h = S.helio(b.id, t), r = R(h.r), a = h.lon * D; g.position.set(r * Math.cos(a), r * Math.sin(a), 0); etiket('g-' + b.id, b.ad, '', [r * Math.cos(a), r * Math.sin(a) - .62, 0]); for (const q of ['', 'g-' + b.id]) im([r * Math.cos(a), r * Math.sin(a), 0], b.ad, `Güneş'e uzaklığı ${h.r.toFixed(2).replace('.', ',')} astronomi birimi`, '', 16, q);
        const m = cem[ci = cem.findIndex(x => !x.visible)]; m.visible = true; m.position.set(0, 0, 0); m.scale.setScalar(r / RT); m.material.opacity = b.id === 'earth' ? .75 : b.ek ? .16 : .32;
        if (b.id === 'earth') { const ml = S.lon('moon', t) * D, q = tr.moon; q.visible = true; q.scale.setScalar(.35); q.position.set(g.position.x + .5 * Math.cos(ml), g.position.y + .5 * Math.sin(ml), 0); im(q.position.toArray(), 'Ay', "Dünya'nın uydusu", '', 10); }
      }
    } else {
      cem.forEach(c => { c.scale.setScalar(1); }); const T0 = [...S.BODIES, ...S.ekler(st.ek)].map(b => ({ ...b, lon: S.lon(b.id, t) })), dar = gor().w < 520, aks = H.kisi ? [['ac', 'AC', H.ac], ['mc', 'MC', H.mc]] : []; const anlik = !H.kisi || st.span < 3 || st.birim === 'saat';
      if (yolda) {
        for (const b of T0) { const g = tr[b.id]; g.visible = true; g.scale.setScalar(.92); g.position.set(...nok(b.lon, RT, .05)); etiket('t-' + b.id, `<span class="g" style="position:static;color:${b.c}">${b.g}</span>`, '', nok(b.lon, RT - .82, .3)); for (const q of ['', 't-' + b.id]) im(nok(b.lon, RT, .05), `Transit ${b.ad}`, konumu(b.lon, H.kisi ? `, ${S.houseOf(b.lon, H.cusps)}. ev` : ''), 'tra', 18, q); }
        if (H.kisi) for (const x of S.transits(H, t, st.orb, st.ek)) cizgi(nok(S.lon(x.p.id, t), RT), nok(x.n.lon, RT), RENK[x.asp.k], .022, .9);
        dunya.scale.setScalar(.8);
      } else {
        dunya.scale.setScalar(.72); const cift = 'isg'.includes(kat), dc = kat === 's' ? 'iki' : kat === 'g' ? 'don' : 'tra', DH = kat === 's' ? H.H2 : kat === 'g' ? H.GD : null; bant.visible = true; bantD.visible = cift; bantD.children.forEach(m => m.material.color.set(YR[dc])); bantN.visible = cift;
        if (H.kisi || Math.abs(t - H.t) < 3e5) H.cusps.forEach((c, i) => { const k = i % 3 === 0; cizgi(nok(c, .7, -.1), nok(c, cift ? 3.28 : 5.02, -.1), k ? '#dfe6f2' : '#5b73cf', k ? .022 : .012, k ? .9 : .8); if (cift) cizgi(nok(c, 3.28, -.1), nok(c, 5.02, -.1), '#5b73cf', .01, k ? .6 : .3); const m = c + S.mod(H.cusps[(i + 1) % 12] - c) / 2; if (!(cift && dar)) { etiket('e' + i, i + 1, 'ev', nok(m, 1.02)); im(nok(m, 1.02), `${i + 1}. ev`, EV[i][0].toLocaleUpperCase('tr') + EV[i].slice(1), '', 11); } });
        /* her halkanın kendi yörüngesi ve rengi var: iç halka doğum (altın), dış halka transit (mavi) ya da ikinci kişi (pembe) */
        const kon = (l, harf, r, re_, ol, dr, iz, renk, der) => { for (const { p, x } of ac(l, dr)) { const g = harf === 't' ? tr[p.id] : na[p.id], d = S.dms(p.lon), dik = Math.abs(Math.sin(aci(x))) > .6; if (g) { g.visible = true; g.scale.setScalar(ol); g.position.set(...nok(x, r, .25)); if (harf === 'n') g.kure.rotation.z = 1; } cizgi(nok(p.lon, iz, .02), nok(x, r, .02), renk, .016, .9); cizgi(nok(p.lon, iz - .09, .04), nok(p.lon, iz + .09, .04), renk, .04); etiket(harf + p.id, `<span class="g" style="position:static">${p.g}</span>${der ? d.d + '°' : ''}${p.rx ? '<span class="g" style="display:inline;position:static;font-size:.8em">℞</span>' : ''}`, `${dik ? 'dik ' : ''}${renk === YR.nat ? 'nat' : dc}`, [...nok(x, re_, .3), dik ? 0 : Math.cos(aci(x))]); const kim = renk === YR.nat ? (kat === 's' ? H.kisi.ad + ': ' : 'Doğum ') : kat === 's' ? H.H2.kisi.ad + ': ' : kat === 'g' ? 'Güneş dönüşü: ' : 'Transit '; for (const q of ['', harf + p.id]) im(nok(x, r, .25), kim + p.ad, konumu(p.lon, (H.kisi ? `, ${S.houseOf(p.lon, H.cusps)}. ev` : '') + (p.rx ? ', geri gidiyor' : '')), renk === YR.nat ? 'nat' : dc, 14, q); } };
        const ast = S.EK.filter(e => e.ek === 'ast').map(e => e.id), sig = p => !(dar && cift && ast.includes(p.id)); /* telefonda iki halka birlikteyken asteroitler çizilmez */
        const no = H.pts.filter(sig), tn = (DH ? DH.pts : T0).filter(sig).map(b => ({ ...b, rx: DH ? b.rx : b.id !== 'lilith' && S.speed(b.id, t) < 0 }));
        if (cift) {
          kon(tn, 't', 4.5, 3.8, tn.length > 12 ? .62 : .72, tn.length > 12 ? 10.5 : 11.5, 5.0, YR[dc], !dar); kon(no, 'n', 2.82, 2.16, .56, no.length > 13 ? 18 : 20, 3.28, YR.nat, !dar);
          if (kat === 'g') { for (const b of S.BODIES.slice(1)) { const l = H.GD.pts.find(p => p.id === b.id).lon; for (const n of S.targets(H)) { if (S.EK.some(e => e.id === n.id)) continue; const x = S.aspectOf(l, n.lon, 2); if (x) cizgi(nok(l, 1.7), nok(n.lon, 1.7), RENK[x.asp.k], .022); } } }
          else if (kat === 's') { for (const x of acilar(H, H.H2).slice(0, 26)) cizgi(nok(x.b.lon, 1.7), nok(x.a.lon, 1.7), x.asp.a ? RENK[x.asp.k] : '#ffffff', .012 + .008 * Math.min(2, x.w)); }
          else for (const x of S.transits(H, t, st.orb, st.ek)) if (sig(x.p) && sig(x.n)) cizgi(nok(S.lon(x.p.id, t), 1.7), nok(x.n.lon, 1.7), RENK[x.asp.k], .024);
        } else { const l = kat === 't' ? tn : no; kon(l, kat === 't' ? 't' : 'n', 4.3, 3.4, l.length > 12 ? .85 : 1, l.length > 12 ? 13 : 13.5, 5.0, kat === 't' ? YR.tra : YR.nat, true); const as = kat === 't' ? tn.flatMap((a, i) => tn.slice(i + 1).map(b => ({ a, b, ...S.aspectOf(a.lon, b.lon) }))).filter(x => x.asp) : H.asp.filter(x => x.a.id.length > 2 && x.b.id.length > 2); for (const x of as) if (x.asp.a) cizgi(nok(x.a.lon, 2.75), nok(x.b.lon, 2.75), RENK[x.asp.k], .012 + .016 * (1 - x.orb / 8), .95); }
      }
      if (!yolda && KW() > 700) { const ys = new Set(); for (const { y } of H.yk) { if (ys.has(y)) continue; ys.add(y); etiket('s' + y.ad, y.ad.split(' (')[0], 'yil', [...nok(y.lon, 6.8), -Math.cos(aci(y.lon))]); } }
      for (const y of H.yil) im(nok(y.lon, 6.46, .05), y.ad, `Sabit yıldız, ${konumu(y.lon)}`, '', 7);
      for (let i = 0; i < 12; i++) im(nok(15 + 30 * i, 5.76, .12), S.SIGNS[i], `${BURC[i % 4]}, ${NIT[i % 3]} burç`, '', dar ? 16 : 24);
      im([0, 0, 0], 'Dünya', 'Haritanın merkezi', '', 12);
      if (DH2(kat) && !DH2(kat).belirsiz) for (const [k, l] of [['AC', DH2(kat).ac], ['MC', DH2(kat).mc]]) { const c = kat === 's' ? 'iki' : 'don'; cizgi(nok(l, 4.95), nok(l, 6.6), YR[c], .035); etiket('b' + k, k, 'aks ' + c, nok(l, 6.98)); im(nok(l, 6.98), `${kat === 's' ? H.H2.kisi.ad : 'Güneş dönüşü'}: ${k === 'AC' ? 'Yükselen (AC)' : 'Tepe noktası (MC)'}`, konumu(l), c); }
      if (anlik && !DH2(kat)) { const a = S.houses(t, konum().lat, konum().lng); for (const [k, l] of [['AC', a.ac], ['MC', a.mc]]) { cizgi(nok(l, yolda ? 5.0 : 4.95), nok(l, 6.6), YR.tra, .035); etiket('a' + k, `<b class="tra">${k}</b>`, '', nok(l, 6.98)); im(nok(l, 6.98), k === 'AC' ? 'O anki yükselen (AC)' : 'O anki tepe noktası (MC)', konumu(l), 'tra'); } }
      for (const [k, y, l] of aks) { cizgi(nok(l, 6.28), nok(l, 6.6), YR.nat, .035); etiket(k, y, 'aks nat', nok(l, 6.98)); im(nok(l, 6.98), `Doğum ${k === 'ac' ? 'yükseleni (AC)' : 'tepe noktası (MC)'}`, konumu(l), 'nat'); }
    }
    par.forEach(m => { m.visible = false; }); if (vu && !gun && !DH2(kat)) { // tam açı: bağ kalınlaşır, iki uç parlar
      const q = Math.min(1, (performance.now() - vu.s) / vu.sure), n = sakin ? .7 : Math.sin(Math.min(1, q * 1.15) * Math.PI) * (.8 + .2 * Math.cos(q * 20)), c = RENK[vu.k], a = tr[vu.p]?.visible ? tr[vu.p].position.toArray() : nok(S.lon(vu.p, t), 4.9, .2), b = yolda ? nok(vu.lon, RT, .1) : na[vu.n]?.visible ? na[vu.n].position.toArray() : nok(vu.lon, 5, .1); cizgi(a, b, c, .03 + .055 * n, 1); [a, b].forEach((o, i) => { par[i].visible = true; par[i].position.set(o[0], o[1], o[2] + .5); par[i].material.color.set(c); par[i].scale.setScalar(1.2 + 1.9 * n); }); }
    for (let i = hn; i < hav.length; i++) hav[i].visible = false; for (const k in ets) if (ets[k].n !== kare) { ets[k].remove(); delete ets[k]; } uyan();
  }
  let bw = 0, bh = 0, reg = null, rg = null;
  function yerles(r) { // r: halkanın sığacağı bölge
    const eski = cam.aspect, W = KW(), H = KH(); reg = r; cam.aspect = r.w / r.k; cam.setViewOffset(r.w, r.k, 0, -r.u, W, H); cam.updateProjectionMatrix();
    if (sv === null) return; if (gec) return kamera(true); // kullanıcının çevirdiği açıyı koru, yalnızca uzaklığı uyarla
    const m = as => { const [p, q] = konak(sv, as); return [Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), q]; }, [d0] = m(eski), [d1, q1] = m(cam.aspect), v = cam.position.clone().sub(oc.target).multiplyScalar(d1 / d0); oc.target.set(...q1); cam.position.copy(oc.target).add(v); oc.update();
  }
  function boyut(yumusak) {
    const w = KW(), h = KH(); if (!w || !h) return; const yeni = w !== bw || h !== bh; if (yeni) { re.setSize(bw = w, bh = h, false); for (const k in ets) ets[k].w = 0; }
    const r = alan(); r.k = Math.max(40, r.k); if (yumusak === true && reg && !sakin && !yeni) { rg = { a: reg, b: r, s: performance.now() }; uyan(); return; }
    rg = null; if (yeni || !reg || r.w !== reg.w || r.u !== reg.u || r.k !== reg.k) { yerles(r); if (sv !== null) { guncelle(); resim(); } }
  }
  function resim() {
    if (rg) { const k = Math.min(1, (performance.now() - rg.s) / 380), e = k * k * (3 - 2 * k), { a, b } = rg, y = x => a[x] + (b[x] - a[x]) * e; if (k === 1) rg = null; yerles({ w: y('w'), u: y('u'), k: y('k') }); }
    if (gec) { const k = Math.min(1, (performance.now() - gec.s) / 1100), e = k * k * (3 - 2 * k); cam.position.lerpVectors(gec.p0, gec.p1, e); oc.target.lerpVectors(gec.h0, gec.h1, e); if (k === 1) gec = null; oc.update(); }
    re.render(sc, cam); const w = KW(), h = KH(), G = gor(); if (!fo && innerWidth < 900 && !document.body.classList.contains('kucuk')) G.h -= kap.classList.contains('rg') ? 210 : kap.classList.contains('mg') ? 100 : 44; const yx = [], gx = []; for (const k of Object.keys(ets).sort((a, b) => ets[b].p[2] - ets[a].p[2])) { const e = ets[k]; V.set(e.p[0], e.p[1], e.p[2]).project(cam); let g = V.z < 1 && (1 - V.y) / 2 * h < G.h - 8 && (V.x + 1) / 2 * w < G.w + 10; if (k[0] === 'y' && g) { const X = (V.x + 1) / 2 * w; if (yx.some(q => Math.abs(q - X) < 46) || (1 - V.y) / 2 * h < (w < 700 ? 66 : 80)) g = false; else yx.push(X); } if (!e.w) { e.w = e.offsetWidth; e.hh = e.offsetHeight; } if (k[0] === 'g') { const X = (V.x + 1) / 2 * w, Y = (1 - V.y) / 2 * h; if (gx.some(q => Math.abs(q[0] - X) < (q[2] + e.w) / 2 && Math.abs(q[1] - Y) < 14)) g = false; else gx.push([X, Y, e.w]); } e.style.transform = `translate(${((V.x + 1) / 2 * w - e.w / 2 - (e.p[3] || 0) * Math.max(0, e.w / 2 - 9)).toFixed(1)}px,${((1 - V.y) / 2 * h - e.hh / 2).toFixed(1)}px)`; e.style.visibility = g ? '' : 'hidden'; e.gorn = g; e.cx = (V.x + 1) / 2 * w - (e.p[3] || 0) * Math.max(0, e.w / 2 - 9); e.cy = (1 - V.y) / 2 * h; }
  }
  /* fareyle üzerine gelince ya da dokununca en yakın simgenin adını gösterir */
  const kut = document.getElementById('ipu'); let fare = null, dokZ = 0, bas0 = null;
  function ipucu() {
    let en = null; const w = KW(), h = KH(); if (fare) for (const o of ip2) { const t = o.k && ets[o.k]; if (o.k) { if (!t?.gorn) continue; const q = Math.max(Math.abs(fare.x - t.cx) / (t.w / 2 + 5), Math.abs(fare.y - t.cy) / (t.hh / 2 + 5)); if (q < 1 && (!en || q < en.q)) en = { o, x: t.cx, y: t.cy, q }; continue; } V.set(o.p[0], o.p[1], o.p[2]).project(cam); if (V.z > 1) continue; const x = (V.x + 1) / 2 * w, y = (1 - V.y) / 2 * h, r = o.r + (fare.dok ? 6 : 0), d = Math.hypot(x - fare.x, y - fare.y); if (d < r && (!en || d / r < en.q)) en = { o, x, y, q: d / r }; }
    re.domElement.style.cursor = en ? 'pointer' : ''; if (!en) { kut.hidden = true; return; }
    const { o, x, y } = en, G = gor(); if (kut.ad !== o.ad + o.alt) { kut.ad = o.ad + o.alt; kut.innerHTML = '<b></b><small></small>'; kut.firstChild.textContent = o.ad; kut.lastChild.textContent = o.alt; kut.firstChild.className = o.c; } kut.hidden = false;
    const bw = kut.offsetWidth, bh = kut.offsetHeight; kut.style.transform = `translate(${Math.max(8, Math.min(G.w - bw - 8, x - bw / 2)).toFixed(0)}px,${(y - bh - 20 > 6 ? y - bh - 20 : y + 24).toFixed(0)}px)`;
  }
  const yerel = (e, dok) => { const b = re.domElement.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, dok }; };
  re.domElement.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { fare = e.buttons ? null : yerel(e); ipucu(); } });
  re.domElement.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { fare = null; ipucu(); } });
  re.domElement.addEventListener('pointerdown', e => { bas0 = { x: e.clientX, y: e.clientY }; fare = null; ipucu(); });
  re.domElement.addEventListener('pointerup', e => { if (!bas0 || Math.hypot(e.clientX - bas0.x, e.clientY - bas0.y) > 8) return; const dok = e.pointerType !== 'mouse'; fare = yerel(e, dok); ipucu(); clearTimeout(dokZ); if (dok) dokZ = setTimeout(() => { fare = null; ipucu(); }, 3500); });
  let raf = 0, son = 0; function dongu(n) { raf = 0; const dt = Math.min(.1, (n - son) / 1000); son = n; const o = adim(dt); resim(); if (fare) ipucu(); if (o || gec || rg) uyan(); } function uyan() { if (!raf) { if (performance.now() - son > 200) son = performance.now(); raf = requestAnimationFrame(dongu); } }
  new ResizeObserver(() => boyut()).observe(kap); boyut(); document.fonts?.ready.then(() => { for (const k in ets) ets[k].w = 0; uyan(); });
  /* rapor için kare harita görseli: 3D görüntü ve yazılar tek resimde birleştirilir */
  function foto(kat, boy = 1000) {
    const e = { v: st.v, kat: st.kat, p: cam.position.clone(), h: oc.target.clone() }, q = re.getPixelRatio(), R = 1.4; fo = boy; st.v = 'harita'; st.kat = kat; sv = null; gec = rg = null; re.setPixelRatio(R); re.setSize(boy, boy, false); for (const k in ets) { ets[k].remove(); delete ets[k]; } yerles(alan()); guncelle(); cam.position.set(...konak('harita', 1)[0]); oc.target.set(0, 0, 0); gec = null; oc.update(); cam.updateMatrixWorld(); re.render(sc, cam);
    const c = document.createElement('canvas'); c.width = c.height = boy * R; const x = c.getContext('2d'); x.drawImage(re.domElement, 0, 0, c.width, c.height); x.scale(R, R); x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#040b2c'; x.shadowBlur = 6;
    for (const k in ets) { const o = ets[k]; V.set(o.p[0], o.p[1], o.p[2]).project(cam); if (V.z > 1 || (k[0] === 's' && o.className === 'yil')) continue; const cl = o.className, rn = ['nat', 'tra', 'iki', 'don'].find(n => cl.includes(n)), tx = o.textContent, X = (V.x + 1) / 2 * boy, Y = (1 - V.y) / 2 * boy, gl = /^[☉-♓⚳-⚸]/.test(tx); x.fillStyle = rn ? YR[rn] : cl === 'ev' ? '#93a5e4' : '#f6f8ff';
      if (!gl) { x.font = `${cl.includes('aks') ? 700 : 400} ${cl === 'ev' ? 17 : 21}px 'Alegreya Sans',sans-serif`; x.fillText(tx, X, Y); continue; } const der = tx.slice(1).replace('℞', '') + (tx.includes('℞') ? ' R' : ''), dik = cl.includes('dik'); x.font = '28px Gok'; x.fillText(tx[0], dik ? X : X - (o.p[3] || 0) * 14 - 10, dik ? Y - 10 : Y); x.font = "18px 'Alegreya Sans',sans-serif"; x.fillText(der, dik ? X : X - (o.p[3] || 0) * 14 + 20, dik ? Y + 14 : Y); }
    const u = c.toDataURL('image/jpeg', .88); fo = 0; st.v = e.v; st.kat = e.kat; sv = null; bw = 0; re.setPixelRatio(q); for (const k in ets) { ets[k].remove(); delete ets[k]; } boyut(); guncelle(); gec = null; cam.position.copy(e.p); oc.target.copy(e.h); oc.update(); uyan(); return u;
  }
  return { foto, vurgu: v => { vu = v; guncelle(); }, boyut, harita, guncelle, uyan, resim, kamera };
}
