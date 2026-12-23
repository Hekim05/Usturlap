// Pirinç usturlap halkası: kesiti döndürülerek kurulan gövde; oyma, emaye ve kakma desenler kaplamadan gelir
import * as T from 'three';
export const HALKA = b => ['halka', 'halka_n', 'halka_p'].map(f => f + (b ? '_4k' : '') + '.jpg');
const R0 = 5.02, R1 = 6.3, K = [[5.02, -.12], [5.02, .09], [5.035, .125], [5.06, .14], [5.085, .14], [5.105, .125], [5.115, .055], [5.365, .055], [5.372, .085], [5.43, .085], [5.445, .07], [6.055, .07], [6.068, .1], [6.13, .1], [6.142, .14], [6.262, .14], [6.285, .12], [6.3, .08], [6.3, -.12], [5.02, -.12]];
export function halkaYap([renk, nor, puruz]) {
  const N = 360, p = [], n = [], u = [], ix = [], yum = (i, a) => { const A = K[i], B = K[i + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [-(B[1] - A[1]) / l, (B[0] - A[0]) / l]; };
  for (let s = 0; s < K.length - 1; s++) { // her kesit parçası ayrı: düz yüzeyler düz kalır
    const [nr, nz] = yum(s), v = r => .5 * Math.min(.998, Math.max(.002, (r - R0) / (R1 - R0))); for (let y = 0; y < 2; y++) { const o = p.length / 3; for (let i = 0; i <= N / 2; i++) { const g = y * 180 + i, a = -g * Math.PI / 180, c = Math.cos(a), q = Math.sin(a); for (const j of [0, 1]) { const [r, z] = K[s + j]; p.push(r * c, r * q, z); n.push(nr * c, nr * q, nz); u.push(i / (N / 2), v(r) + (y ? 0 : .5)); } } for (let i = 0; i < N / 2; i++) { const a = o + i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix);
  for (const t of [renk, nor, puruz]) { t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.anisotropy = 8; }
  return new T.Mesh(g, new T.MeshStandardMaterial({ map: renk, normalMap: nor, roughnessMap: puruz, metalnessMap: puruz, aoMap: puruz, roughness: 1, metalness: 1, envMapIntensity: 1.9, side: T.DoubleSide }));
}
