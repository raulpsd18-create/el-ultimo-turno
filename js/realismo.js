/* ============================================================
   REALISMO: modelos, texturas, materiales, cielo y esqueletos.
   Los datos están en modelos/*.js (ver CREDITOS.md).
   ============================================================ */
var MODELOS = {}, CIELOS = {}, ANIMS = {}, CAPAS = [], HOJAS = '';
const Real = {
  pend: 0, _p: {}, base: 'modelos/',
  // carga un archivo de modelos una sola vez
  pide(n) { return this._p[n] || (this._p[n] = new Promise(ok => { this.pend++; const s = document.createElement('script'), fin = v => { this.pend--; ok(v); }; s.src = this.base + n + '.js'; s.onload = () => { s.remove(); fin(1); }; s.onerror = () => { console.warn('No se encuentra', n); fin(0); }; document.head.append(s); })); },
  img(u) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; }); },
  tex(u, srgb, max) { const t = new THREE.Texture(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; this.pend++; this.img(u).then(i => { if (max && i.width > max) { const c = document.createElement('canvas'); c.width = max; c.height = Math.round(i.height * max / i.width); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); i = c; } t.image = i; t.needsUpdate = true; }).catch(() => { }).finally(() => this.pend--); return t; },
  listo(max = 25000) { const t = Date.now(); return new Promise(ok => { const f = () => this.pend <= 0 || Date.now() - t > max ? ok() : setTimeout(f, 40); f(); }); },
};
const b64 = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };

/* --- Ruido para los sombreadores --- */
const GLSL_RUIDO = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ru(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return ru(p)*.55+ru(p*2.1)*.28+ru(p*4.3)*.17;}
`;
const UG = { uT: { value: 0 }, uMoj: { value: 0 } }; // tiempo y suelo mojado

/* --- Mundo: un solo material con muchas texturas en capas --- */
const TX = { col: { value: null }, nor: { value: null }, m: [], k: {} };
async function haceCapas(tam) {
  const n = CAPAS.length, L = async (campo, t) => { const d = new Uint8Array(t * t * 4 * n), c = document.createElement('canvas'); c.width = c.height = t; const x = c.getContext('2d', { willReadFrequently: true }); const im = await Promise.all(CAPAS.map(k => Real.img(k[campo]))); im.forEach((i, j) => { x.drawImage(i, 0, 0, t, t); d.set(x.getImageData(0, 0, t, t).data, j * t * t * 4); }); const T = new THREE.DataArrayTexture(d, t, t, n); T.format = THREE.RGBAFormat; T.wrapS = T.wrapT = THREE.RepeatWrapping; T.minFilter = THREE.LinearMipmapLinearFilter; T.magFilter = THREE.LinearFilter; T.generateMipmaps = true; T.anisotropy = 8; if (campo === 'c') T.colorSpace = THREE.SRGBColorSpace; T.needsUpdate = true; T.onUpdate = () => { T.image = { width: t, height: t, depth: n, data: null }; }; return T; };
  TX.col.value = await L('c', tam); TX.nor.value = await L('n', tam >> 1); CAPAS.forEach(k => { k.c = k.n = null; });
}
function matMundo(op = {}, virus) {
  const m = new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 1, metalness: 0 }, op));
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { tCol: TX.col, tNor: TX.nor, uT: UG.uT, uMoj: UG.uMoj });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 tuv;attribute float capa;varying vec2 vTuv;varying float vCapa;varying vec3 vPm;varying vec3 vNm;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvTuv=tuv;vCapa=capa;vPm=(modelMatrix*vec4(position,1.)).xyz;vNm=normalize(mat3(modelMatrix)*normal);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray;uniform sampler2DArray tCol,tNor;uniform float uT,uMoj;varying vec2 vTuv;varying float vCapa;varying vec3 vPm,vNm;float gR;${GLSL_RUIDO}`)
      .replace('#include <map_fragment>', `float ca=floor(vCapa+.5);vec4 tx=texture(tCol,vec3(vTuv,ca));vec3 nr=texture(tNor,vec3(vTuv,ca)).xyz;vec3 lej=texture(tCol,vec3(vTuv*.17+.37,ca)).rgb;tx.rgb*=mix(vec3(1.),clamp(lej/max(vec3(.04),textureLod(tCol,vec3(.5,.5,ca),8.).rgb),.55,1.5),.45);
float mac=fbm(vPm*.35),fin=fbm(vPm*vec3(1.7,.5,1.7)+7.);tx.rgb*=.78+.42*mac;float pared=1.-abs(vNm.y);tx.rgb*=mix(1.,.6+.4*smoothstep(-.1,1.3,vPm.y+fin*.9-.3),pared*.8);tx.rgb*=mix(1.,.82+.3*fin,pared);
float mo=uMoj*smoothstep(.5,1.,vNm.y),ch=mo*smoothstep(.5,.62,fbm(vPm*.55+3.));tx.rgb*=1.-.45*mo;gR=mix(nr.z,.12,max(mo*.45,ch));diffuseColor.rgb*=tx.rgb;`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness*clamp(gR,.05,1.);${virus ? 'roughnessFactor=.32;' : ''}`)
      .replace('#include <normal_fragment_maps>', `{vec3 nn;nn.xy=(nr.xy*2.-1.)*${virus ? '1.6' : '1.15'}*(1.-ch);nn.z=sqrt(max(.05,1.-dot(nn.xy,nn.xy)));vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vTuv),s1=dFdy(vTuv);vec3 q1p=cross(q1,normal),q0p=cross(normal,q0);vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float de=max(dot(T,T),dot(B,B));float sc=de<1e-20?0.:inversesqrt(de);normal=normalize(T*sc*nn.x+B*sc*nn.y+normal*nn.z);}`)
      .replace('#include <emissivemap_fragment>', virus ? `#include <emissivemap_fragment>\nfloat ve=smoothstep(.09,.0,abs(fbm(vPm*2.6)-.5));totalEmissiveRadiance+=vec3(.42,.62,.07)*ve*(.5+.35*sin(uT*2.4+vPm.x+vPm.y*2.));` : '#include <emissivemap_fragment>'); };
  m.customProgramCacheKey = () => 'mundo' + (virus ? 1 : 0); return m;
}
/* normales comprimidas: xy en rojo y verde, rugosidad en azul */
const _NF = THREE.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));mapN.xy *= normalScale;');
function matObjeto(d) { const m = new THREE.MeshStandardMaterial({ map: Real.tex(d.col, 1), normalMap: Real.tex(d.nm, 0), roughness: 1, alphaTest: .4, side: d.doble ? 2 : 0 }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*clamp(texture2D(normalMap,vNormalMapUv).b,.08,1.);').replace('#include <normal_fragment_maps>', _NF); }; m.customProgramCacheKey = () => 'objeto'; return m; }
const OBJ = {};
function objeto(n) { // geometría + material de un objeto de Poly Haven (metros, apoyado en el suelo)
  if (OBJ[n]) return OBJ[n]; const d = MODELOS[n]; if (!d) return null; const g = new THREE.BufferGeometry(), p = b64(d.pos, Int16Array), P = new Float32Array(p.length), N = b64(d.nor, Int8Array); const e = d.hu ? .01 : d.f ? 1 / 2000 : .01; for (let i = 0; i < p.length; i++) P[i] = p[i] * e; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(b64(d.uv, Uint16Array), 2, true)); g.setIndex(new THREE.BufferAttribute(b64(d.idx, Uint16Array), 1)); g.fija = 1; g.computeBoundingSphere(); d.doble = /shrub|weed/.test(n); return OBJ[n] = { g, m: matObjeto(d), tam: d.tam };
}
function ponObjeto(n, x, y, z, ry = 0, s = 1) { const o = objeto(n); if (!o) return new THREE.Group(); const m = new THREE.Mesh(o.g, o.m); m.position.set(x, y, z); m.rotation.y = ry; Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; return m; }

/* --- Personas: malla con esqueleto --- */
const GEN = {};
function datosAvatar(n) {
  if (GEN[n]) return GEN[n]; const d = MODELOS[n]; if (!d) return null; const g = new THREE.BufferGeometry(), p = b64(d.pos, Int16Array), P = new Float32Array(p.length); for (let i = 0; i < p.length; i++) P[i] = p[i] / 100;
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(b64(d.nor, Int8Array), 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(b64(d.uv, Uint16Array), 2, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(b64(d.J, Uint8Array), 4)); { const W = b64(d.W, Uint8Array); for (let i = 0; i < W.length; i += 4) { let s = 0, m = i; for (let k = i; k < i + 4; k++) { s += W[k]; if (W[k] > W[m]) m = k; } W[m] += 255 - s; } g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4, true)); } /* los pesos deben sumar 1 exacto */ g.setAttribute('zona', new THREE.BufferAttribute(b64(d.z, Uint8Array), 1)); g.setIndex(new THREE.BufferAttribute(b64(d.idx, Uint16Array), 1)); g.fija = 1;
  const map = Real.tex(d.col, 1, G.cal === 0 ? 1024 : 0), nm = Real.tex(d.nm, 0, G.cal === 0 ? 512 : 0); const orden = [], ve = i => { if (orden.includes(i)) return; if (d.hu[i].p >= 0) ve(d.hu[i].p); orden.push(i); }; d.hu.forEach((_, i) => ve(i)); const k = {}; d.hu.forEach((h, i) => k[h.n] = i); d.pos = d.nor = d.uv = d.J = d.W = d.z = d.idx = d.col = d.nm = null;
  return GEN[n] = { g, map, nm, hu: d.hu, orden, k, alto: d.alto, ojos: d.ojos[0] ? d.ojos : [[3, d.alto - 12, 9], [-3, d.alto - 12, 9]], inv: d.hu.map(h => new THREE.Matrix4().fromArray(h.inv)), py: new THREE.Matrix4().fromArray(d.hu[k.Pelvis].inv).invert().elements[13] };
}
function matPersona(A, z, tono, sem) {
  const m = new THREE.MeshStandardMaterial({ map: A.map, normalMap: A.nm, roughness: .82, alphaTest: .42 }), U = m.U = { uZ: { value: z }, uFl: { value: 0 }, uTo: { value: tono }, uSe: { value: sem }, uOjo: { value: A.ojos.map(o => new THREE.Vector3(...o)) }, uT: UG.uT };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float zona;varying float vZo;varying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvZo=zona;vB=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vZo;varying vec3 vB;uniform float uZ,uFl,uTo,uSe,uT;uniform vec3 uOjo[2];${GLSL_RUIDO}`).replace('#include <map_fragment>', `#include <map_fragment>
vec3 c0=diffuseColor.rgb;float lu=dot(c0,vec3(.3,.59,.11));float piel=smoothstep(.04,.14,(c0.r-c0.b)/(c0.r+.02)-.25)*smoothstep(.02,.08,c0.r-c0.g)*smoothstep(.05,.16,c0.r);float cab=step(.5,vZo)*step(vZo,1.5);piel*=max(cab,.85);
if(uTo!=0.&&cab<.5){float a=uTo*(1.-piel);vec3 k=vec3(.57735);diffuseColor.rgb=c0*cos(a)+cross(k,c0)*sin(a)+k*dot(k,c0)*(1.-cos(a));}
float ojo=min(distance(vB,uOjo[0]),distance(vB,uOjo[1]));float zz=uZ;
if(zz>0.){vec3 q=vB*.07+uSe;float n1=fbm(q*1.6),n2=fbm(q*5.+3.);vec3 muerta=mix(vec3(.23,.27,.17),vec3(.42,.45,.33),smoothstep(.1,.6,lu))*(.55+lu*1.5);muerta=mix(muerta,vec3(.12,.07,.09),smoothstep(.56,.76,n1)*.75);float ven=smoothstep(.035,.0,abs(fbm(q*2.3+9.)-.47));muerta=mix(muerta,vec3(.07,.11,.05),ven*.8);diffuseColor.rgb=mix(diffuseColor.rgb,muerta,piel*zz*.92);
float mug=smoothstep(.42,.72,n1*.6+n2*.5)*(1.-piel*.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.037,.026),mug*.75*zz);diffuseColor.rgb*=mix(1.,.45,zz*smoothstep(3.6,1.7,ojo)*cab);}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.52,piel);').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if(uZ>0.){float o=smoothstep(1.52,1.2,ojo)*cab;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.8,.5),o*uZ);totalEmissiveRadiance+=vec3(.62,.72,.2)*o*uZ*.9;}totalEmissiveRadiance+=vec3(.9,.95,.8)*uFl*.35;`); }; m.customProgramCacheKey = () => 'persona'; return m;
}
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3();
class Muneco {
  constructor(n, op = {}) { const A = this.A = datosAvatar(n), b = this.b = A.hu.map(h => { const o = new THREE.Bone(); o.position.fromArray(h.t); o.quaternion.fromArray(h.q); return o; }); this.raiz = new THREE.Group(); A.hu.forEach((h, i) => h.p >= 0 ? b[h.p].add(b[i]) : this.raiz.add(b[i])); this.m = new THREE.SkinnedMesh(op.geo || A.g, matPersona(A, op.z || 0, op.tono || 0, op.sem || 0)); this.raiz.scale.setScalar(.01); this.m.bind(new THREE.Skeleton(b, A.inv), new THREE.Matrix4()); this.m.castShadow = this.m.receiveShadow = true; this.m.frustumCulled = false; this.g = new THREE.Group(); this.g.add(this.raiz, this.m); this.base = A.hu.map(h => new THREE.Quaternion(...h.q)); this.t = Math.random() * 5; this.clip = null; this.f = 0; this.k = A.k; this.esc = A.py / 89.52; this.ant = b.map(o => o.quaternion.clone()); this.antP = new THREE.Vector3(0, A.py, 0); }
  pon(c, vel = 1, fun = .22) { this.vel = vel; if (this.clip === c || !ANIMS[c]) return; const C = ANIMS[c]; if (!C.Q) { C.Q = b64(C.q, Int16Array); C.k = {}; C.h.forEach((h, i) => C.k[h] = i); } if (this.clip) { this.b.forEach((o, i) => this.ant[i].copy(o.quaternion)); this.antP.copy(this.b[this.k.Pelvis].position); this.f = this.F = fun; } this.clip = c; this.C = C; this.map = this.A.hu.map(h => C.k[h.n] ?? -1); }
  lee(i, f0, f1, u, out) { const C = this.C, n = C.h.length, a = (f0 * n + i) * 4, b = (f1 * n + i) * 4, Q = C.Q; let s = 0; for (let j = 0; j < 4; j++) s += Q[a + j] * Q[b + j]; s = s < 0 ? -1 : 1; return out.set(Q[a] + (Q[b] * s - Q[a]) * u, Q[a + 1] + (Q[b + 1] * s - Q[a + 1]) * u, Q[a + 2] + (Q[b + 2] * s - Q[a + 2]) * u, Q[a + 3] + (Q[b + 3] * s - Q[a + 3]) * u).normalize(); }
  anda(dt) { const C = this.C; if (!C) return; this.t = (this.t + dt * this.vel) % C.d; if (this.t < 0) this.t += C.d; const x = this.t / C.d * (C.N - 1), f0 = Math.min(C.N - 1, Math.floor(x)), f1 = Math.min(C.N - 1, f0 + 1), u = x - f0, P = this.k.Pelvis;
    for (let i = 0; i < this.b.length; i++) { const j = this.map[i]; if (j < 0 || i === P) continue; const n = this.A.hu[i].n; if (n === 'Raiz') { this.b[i].quaternion.identity(); this.b[i].position.set(0, 0, 0); continue; } this.lee(j, f0, f1, u, this.b[i].quaternion); }
    this.lee(C.k.Raiz, f0, f1, u, _q); this.lee(C.k.Pelvis, f0, f1, u, _q2); this.b[P].quaternion.copy(_q).multiply(_q2); const a = f0 * 3, b = f1 * 3, e = this.esc; this.b[P].position.set((C.p[a] + (C.p[b] - C.p[a]) * u) * e, (C.p[a + 1] + (C.p[b + 1] - C.p[a + 1]) * u) * e, (C.p[a + 2] + (C.p[b + 2] - C.p[a + 2]) * u) * e);
    if (this.f > 0) { this.f -= dt; const w = Math.max(0, this.f / this.F), v = w * w * (3 - 2 * w); for (let i = 0; i < this.b.length; i++) this.b[i].quaternion.slerp(this.ant[i], v); this.b[P].position.lerp(this.antP, v); } }
  mundo(i, out) { out.copy(this.b[i].quaternion); let p = this.A.hu[i].p; while (p >= 0) { out.premultiply(this.b[p].quaternion); p = this.A.hu[p].p; } return out; }
  apunta(n, x, y, z, w = 1) { // orienta un hueso hacia una dirección (en el espacio del modelo, +Z delante)
    const i = this.k[n], p = this.A.hu[i].p; this.mundo(p, _q); _q2.copy(_q).multiply(this.b[i].quaternion); _a.set(1, 0, 0).applyQuaternion(_q2); _b.set(x, y, z).normalize(); _q3.setFromUnitVectors(_a, _b); _q3.multiply(_q2).premultiply(_q.invert()); this.b[i].quaternion.slerp(_q3, w); }
  gira(n, ex, ey, ez) { const i = this.k[n]; if (i === undefined) return; this.b[i].quaternion.multiply(_q.setFromEuler(_e.set(ex, ey, ez))); }
  tira() { this.m.material.dispose(); this.m.skeleton.dispose(); }
}
const _e = new THREE.Euler();

/* --- Cielo --- */
const Cielo = { m: null, luz: null };
async function ponCielo(n) {
  await Real.pide('cielo_' + n); const u = CIELOS[n]; if (!u || Cielo.n === n) return; const im = await Real.img(u); if (Cielo.quiere !== n) return; Cielo.n = n; const W = 512, c = document.createElement('canvas'); c.width = W; c.height = 256; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, 136); const d = x.getImageData(0, 0, W, 136).data; let mb = -1, mc = 0; for (let i = 0; i < W; i++) { let s = 0; for (let j = 40; j < 128; j += 4) { const k = (j * W + i) * 4; s += d[k] ** 2 + d[k + 1] ** 2; } if (s > mb) { mb = s; mc = i; } } const h = [0, 0, 0]; for (let i = 0; i < W; i += 4) for (let j = 118; j < 126; j += 2) { const k = (j * W + i) * 4; for (let q = 0; q < 3; q++) h[q] += d[k + q]; } Cielo.hor = h.map(v => v / 512 / 255); Cielo.col = mc / W;
  x.fillStyle = `rgb(${h.map(v => v / 512 * .42 | 0)})`; x.fillRect(0, 134, W, 122); const e = new THREE.CanvasTexture(c); e.mapping = THREE.EquirectangularReflectionMapping; e.colorSpace = THREE.SRGBColorSpace; const pm = new THREE.PMREMGenerator(ren), rt = pm.fromEquirectangular(e); if (Cielo.rt) Cielo.rt.dispose(); Cielo.rt = rt; esc.environment = rt.texture; pm.dispose(); e.dispose();
  const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; if (!Cielo.m) { Cielo.m = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24, 0, Math.PI * 2, 0, Math.PI * 1088 / 2048), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false })); Cielo.m.renderOrder = -10; Cielo.m.frustumCulled = false; esc.add(Cielo.m); } if (Cielo.m.material.map) Cielo.m.material.map.dispose(); Cielo.m.material.map = t; Cielo.m.material.needsUpdate = true; if (G.zona) ambiente();
}
