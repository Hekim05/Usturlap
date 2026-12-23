// Jüpiter ve Satürn yakından. Bulut dokuları akış benzetimiyle üretildi; Güneş yönü, eğim ve gölgeler o anki gerçek geometriye göre
import * as T from 'three';
export const DEV = { jupiter: { R: 4.35, k: .935 }, saturn: { R: 2.2, k: .902 } };
export const H0 = 1.11, H1 = 2.34; let hd = null;
/* Satürn halkası: yarıçap boyunca C, B, Cassini aralığı, A, Encke boşluğu ve ince F halkası */
export function halkaDoku() {
  if (hd) return hd; const n = 2048, p = new Uint8Array(n * 4); let s = 9; const rs = () => (s = (s * 16807) % 2147483647) / 2147483647, ok = [24, 60, 150, 380, 900].map(f => [f, [...Array(f + 2)].map(rs)]);
  const gur = x => { let a = 0, w = 0; ok.forEach(([f, d], i) => { const q = x * f, j = Math.floor(q), u = q - j, g = [1, .9, .8, .7, .5][i]; a += g * (d[j] + (d[j + 1] - d[j]) * u * u * (3 - 2 * u)); w += g; }); return a / w; }, ar = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), r = H0 + (H1 - H0) * u, g = gur(u), z = (g - .5) * 2; let a = 0, c = [196, 180, 152];
    if (r < 1.239) a = .03 * ar(1.11, 1.23, r); else if (r < 1.527) { a = .13 + .12 * ar(1.24, 1.52, r) + .22 * z; c = [150, 138, 120]; } else if (r < 1.951) { a = .8 + .16 * ar(1.6, 1.75, r) + .42 * z; c = [226 + 26 * z, 206 + 28 * z, 170 + 34 * z]; } else if (r < 2.027) { a = r < 1.958 ? .01 : .12 + .14 * z; c = [150, 140, 124]; } else if (r < 2.269) { a = Math.abs(r - 2.214) < .0035 || Math.abs(r - 2.263) < .0012 ? 0 : .66 + .3 * z - .1 * ar(2.1, 2.25, r); c = [204 + 18 * z, 190 + 18 * z, 164 + 20 * z]; } else a = .4 * Math.exp(-(((r - 2.326) / .0025) ** 2));
    p.set([...c.map(v => Math.max(0, Math.min(255, v))), Math.max(0, Math.min(.985, a)) * 255], i * 4);
  }
  hd = new T.DataTexture(p, n, 1); hd.colorSpace = T.SRGBColorSpace; hd.magFilter = T.LinearFilter; hd.minFilter = T.LinearMipmapLinearFilter; hd.generateMipmaps = true; hd.anisotropy = 8; hd.needsUpdate = true; return hd;
}
export function halkaGeo() { const g = new T.RingGeometry(H0, H1, 160, 1), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - H0) / (H1 - H0), .5); return g; }
export async function devYap(id, buyuk) {
  const { R, k } = DEV[id], sat = id === 'saturn', m = await new T.TextureLoader().loadAsync(`assets/${id}${buyuk ? '_4k' : '_2k'}.jpg`); m.colorSpace = T.SRGBColorSpace; m.wrapS = T.RepeatWrapping; m.anisotropy = 8; const S = { value: new T.Vector3(1, 0, 0) }, hl = { value: halkaDoku() }, g = new T.Group();
  const yuz = new T.Mesh(new T.SphereGeometry(1, 128, 80), new T.ShaderMaterial({ defines: sat ? { SAT: 1 } : {}, uniforms: { m: { value: m }, S, hl, R: { value: R }, k: { value: k } }, vertexShader: 'uniform float k;varying vec3 n;varying vec3 w;varying vec2 u;void main(){n=normalize(mat3(modelMatrix)*(position/vec3(1.,k*k,1.)));vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `
    uniform sampler2D m,hl;uniform vec3 S;uniform float R;varying vec3 n;varying vec3 w;varying vec2 u;
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=dot(N,S),mu=max(dot(N,V),0.);vec3 c=texture2D(m,u).rgb;
      float l=pow(max(d,0.),.8)*(.42+.58*pow(mu,.6))*1.5;
      #ifdef SAT
      float t=-w.y/S.y;float r0=length((w+S*t).xz)/R;float lo=clamp(log2(max(1.,fwidth(r0)*1700.)),1.,8.);if(t>0.){float r=r0;float x=(r-${H0.toFixed(3)})/${(H1 - H0).toFixed(3)};if(x>0.&&x<1.)l*=1.-.86*textureLod(hl,vec2(x,.5),lo).a;}
      vec3 kn=vec3(1.,.86,.62);
      #else
      vec3 kn=vec3(.95,.72,.55);
      #endif
      vec3 r=c*l*mix(kn,vec3(1.),smoothstep(0.,.35,d))+c*.012;r=r/(1.+.14*r);gl_FragColor=vec4(r,1.);
      #include <colorspace_fragment>
    }` })); yuz.scale.set(R, R * k, R); g.add(yuz);
  if (sat) { const h = new T.Mesh(halkaGeo(), new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { hl, S, k: { value: k }, R: { value: R } }, vertexShader: 'varying vec3 w;varying vec2 u;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `
    uniform sampler2D hl;uniform vec3 S;uniform float k,R;varying vec3 w;varying vec2 u;
    void main(){vec4 c=texture2D(hl,u);vec3 q=w/R/vec3(1.,k,1.),s=normalize(S/vec3(1.,k,1.));float b=dot(q,s);float g=b<0.?smoothstep(.985,1.012,length(q-s*b)):1.;
      vec3 V=normalize(cameraPosition-w);float ay=S.y*V.y>0.?1.:0.;float l=mix(.10+.55*(1.-c.a),1.12,ay)*(.03+.97*g);gl_FragColor=vec4(c.rgb*l,c.a);
      #include <colorspace_fragment>
    }` })); h.rotation.x = -Math.PI / 2; h.scale.setScalar(R); g.add(h); }
  g.kur = y => { S.value.set(...y.gunes); yuz.rotation.y = y.don * Math.PI / 180; }; return g;
}
