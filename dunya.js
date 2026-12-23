// Dünya yakından: Blender'da pişirilen yüzey, kabartma, bulut ve gece ışığı dokuları; gece-gündüz çizgisi o anki Güneş yönüne göre
import * as T from 'three';
export const YB = 4.6; // yarıçap
export const yon = (lat, lng, r = 1) => { const a = lat * Math.PI / 180, b = lng * Math.PI / 180; return [r * Math.cos(a) * Math.cos(b), r * Math.sin(a), -r * Math.cos(a) * Math.sin(b)]; };
const VS = 'varying vec3 n;varying vec3 w;varying vec2 u;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;u=uv;gl_Position=projectionMatrix*viewMatrix*q;}';
export async function dunyaYap(buyuk) {
  const ek = buyuk ? '_4k' : '', L = new T.TextureLoader(), al = async (f, renk) => { const t = await L.loadAsync('assets/' + f); if (renk) t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 8; return t; };
  const [gun, bulut, kab, gece] = await Promise.all([al(`dunya${ek}.jpg`, true), al(`dunya_bulut${ek}.jpg`), al('dunya_n.jpg'), al('dunya_gece.jpg', true)]), S = { value: new T.Vector3(1, 0, 0) }, K = { value: 0 }, g = new T.Group(), geo = new T.SphereGeometry(1, 128, 80);
  const yuz = new T.Mesh(geo, new T.ShaderMaterial({ uniforms: { gun: { value: gun }, bulut: { value: bulut }, kab: { value: kab }, gece: { value: gece }, S, K }, vertexShader: VS, fragmentShader: `
    uniform sampler2D gun,bulut,kab,gece;uniform vec3 S;uniform float K;varying vec3 n;varying vec3 w;varying vec2 u;
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),E=normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,E);
      vec3 k=texture2D(kab,u).xyz*2.-1.;vec3 M=normalize(E*k.x*.8+B*k.y*.8+N*k.z);float d=dot(N,S),m=max(dot(M,S),0.);
      vec2 c=vec2(u.x+K,u.y);float b=texture2D(bulut,c).r;vec2 s=vec2(dot(S,E)/max(.25,length(N.xz)),dot(S,B)*2.)*.0022;float g=texture2D(bulut,c+s).r;
      vec3 y=texture2D(gun,u).rgb;float su=smoothstep(1.7,3.2,y.b/max(y.r,.004));float par=pow(max(dot(N,normalize(S+V)),0.),70.)*su*(1.-b)*smoothstep(0.,.2,d);
      vec3 isik=mix(vec3(1.,.55,.3),vec3(1.,.98,.95),smoothstep(0.,.3,d));
      vec3 r=y*isik*(m*1.75*(1.-.55*g)+.02*smoothstep(-.2,.1,d))+vec3(1.,.9,.72)*par*.55;
      r=mix(r,isik*(max(d,0.)*1.12+.012*smoothstep(-.2,.1,d)),b*.93);
      r+=texture2D(gece,u).rgb*2.6*(1.-smoothstep(-.14,.03,d))*(1.-.75*b);
      float f=pow(1.-max(dot(N,V),0.),2.6);r+=vec3(.1,.34,1.)*f*.85*smoothstep(-.15,.4,d);r=r/(1.+.22*r);
      gl_FragColor=vec4(r,1.);
      #include <colorspace_fragment>
    }` }));
  const hav = new T.Mesh(geo, new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { S, R: { value: YB } }, vertexShader: VS, fragmentShader: `
    uniform vec3 S;uniform float R;varying vec3 w;void main(){vec3 D=normalize(w-cameraPosition),q=cameraPosition-D*dot(cameraPosition,D);float h=(length(q)/R-1.)/.075;
      float a=exp(-max(h,0.)*4.2)*(1.-smoothstep(.6,1.,h))*smoothstep(-.25,.4,dot(normalize(q),S));gl_FragColor=vec4(vec3(.13,.42,1.)*a*.95,1.);
      #include <colorspace_fragment>
    }` })); hav.scale.setScalar(1.085); g.add(yuz, hav); g.scale.setScalar(YB);
  g.kur = (gy, t) => { S.value.set(...yon(gy.lat, gy.lng)); K.value = -(t / 864e5 * .012 % 1); }; return g;
}
