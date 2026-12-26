/* ============================================================
   NOCHE: estilo oscuro y realista. Suelo mojado con reflejos,
   niebla con volumen, luz de luna, coches ardiendo y color de cine.
   Solo se activa desde noche.html; el juego normal no cambia.
   ============================================================ */
const Noche = { on: true, tex: null, rt: null, cam: new THREE.PerspectiveCamera(), negro: new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1) };
Noche.negro.needsUpdate = true;
const UN = { tRef: { value: Noche.negro }, uRef: { value: 0 }, mRef: { value: new THREE.Matrix4() } };

/* --- suelo mojado: reflejo plano de la escena --- */
for (const m of [MAT.base]) { const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); Object.assign(s.uniforms, UN);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tRef;uniform float uRef;uniform mat4 mRef;vec2 gN;float gCh,gMo;')
    .replace('gR=mix(nr.z', 'gCh=ch;gMo=mo;gN=nr.xy*2.-1.;gR=mix(nr.z')
    .replace('#include <opaque_fragment>', `if(uRef>0.&&gMo>0.&&vPm.y<.35){vec4 q=mRef*vec4(vPm,1.);vec2 u=q.xy/q.w+gN*(.012+.03*(1.-gCh));float fr=.035+.965*pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),5.);float lo=mix(3.6,.4,gCh);vec3 r=textureLod(tRef,u,lo).rgb*.6+textureLod(tRef,u+vec2(0.,.02),lo+1.2).rgb*.4;outgoingLight+=min(r,vec3(6.))*uRef*gMo*mix(.35,1.,gCh)*min(1.,fr*2.2+.07);}
#include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'mundo-noche'; m.needsUpdate = true; }
const _pl = new THREE.Plane(), _cl = new THREE.Vector4(), _qq = new THREE.Vector4(), _nn = new THREE.Vector3(), _vv = new THREE.Vector3(), _obj = new THREE.Vector3();
function refleja() { // dibuja el mundo visto desde debajo del suelo
  if (!Noche.rt || G.zona.dentro) { UN.uRef.value = 0; return; } const c = camara, v = Noche.cam, y0 = .03;
  v.position.set(c.position.x, 2 * y0 - c.position.y, c.position.z); c.getWorldDirection(_vv); _vv.y *= -1; _nn.set(0, 1, 0).applyQuaternion(c.quaternion); _nn.y *= -1; v.up.copy(_nn); v.lookAt(_obj.copy(v.position).add(_vv)); v.near = c.near; v.far = 90; v.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix);
  UN.mRef.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
  _pl.setFromNormalAndCoplanarPoint(_nn.set(0, 1, 0), _vv.set(0, y0 + .05, 0)).applyMatrix4(v.matrixWorldInverse); _cl.set(_pl.normal.x, _pl.normal.y, _pl.normal.z, _pl.constant); const P = v.projectionMatrix, e = P.elements; _qq.set((Math.sign(_cl.x) + e[8]) / e[0], (Math.sign(_cl.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _cl.multiplyScalar(2 / _cl.dot(_qq)); e[2] = _cl.x; e[6] = _cl.y; e[10] = _cl.z + 1; e[14] = _cl.w; v.projectionMatrixInverse.copy(P).invert();
  const au = ren.shadowMap.autoUpdate, tm = ren.toneMapping; ren.shadowMap.autoUpdate = false; UN.tRef.value = Noche.negro; UN.uRef.value = 0; ren.setRenderTarget(Noche.rt); ren.clear(); ren.render(esc, v); ren.setRenderTarget(null); ren.shadowMap.autoUpdate = au; UN.tRef.value = Noche.rt.texture; UN.uRef.value = 1;
}

/* --- niebla con volumen --- */
const NF = 5, MNIEBLA = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tD: { value: null }, tZ: { value: null }, iP: { value: new THREE.Matrix4() }, iV: { value: new THREE.Matrix4() }, uC: { value: new THREE.Vector3() }, uT: UG.uT, uDe: { value: .035 }, uAm: { value: new THREE.Color(.0045, .0075, .0125) }, lp: { value: Array.from({ length: NF }, () => new THREE.Vector3()) }, lc: { value: Array.from({ length: NF }, () => new THREE.Vector3()) }, sp: { value: new THREE.Vector3() }, sd: { value: new THREE.Vector3() }, sc: { value: new THREE.Vector3() } },
  vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 vU;uniform sampler2D tD,tZ;uniform mat4 iP,iV;uniform vec3 uC,uAm,lp[${NF}],lc[${NF}],sp,sd,sc;uniform float uT,uDe;${GLSL_RUIDO}
void main(){vec4 c=texture2D(tD,vU);float z=texture2D(tZ,vU).x;vec4 q=iP*vec4(vU*2.-1.,z*2.-1.,1.);vec3 w=(iV*vec4(q.xyz/q.w,1.)).xyz,d=w-uC;float L=length(d);d/=L;L=min(L,z>.99999?95.:L);
float j=h31(vec3(gl_FragCoord.xy,fract(uT)*61.));float tr=1.;vec3 sum=vec3(0.);const int N=12;float a=0.;
for(int i=0;i<N;i++){float b=L*pow(float(i+1)/float(N),1.7),t=mix(a,b,j),h=b-a;a=b;vec3 p=uC+d*t;float n=ru(p*vec3(.22,.4,.22)+vec3(uT*.12,0.,uT*.07));float de=uDe*(.35+1.3*n)*(exp(-max(0.,p.y)*.28)+.12);
vec3 li=uAm;for(int k=0;k<${NF};k++){vec3 e=lp[k]-p;float r=dot(e,e);li+=lc[k]/(1.2+r)*smoothstep(400.,60.,r);}
vec3 e=p-sp;float r=length(e),co=dot(e/max(r,.001),sd);li+=sc*smoothstep(.87,.985,co)/(6.+r*r*.35);
float x=exp(-de*h);sum+=tr*(1.-x)*li*6.;tr*=x;}
gl_FragColor=vec4(c.rgb*tr+sum,1.);}` });
class PaseNiebla { constructor() { this.enabled = this.needsSwap = true; this.clear = this.renderToScreen = false; this.e = new THREE.Scene(); this.c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), MNIEBLA); m.frustumCulled = false; this.e.add(m); } setSize() { } dispose() { } render(r, w, rd) { const U = MNIEBLA.uniforms; U.tD.value = rd.texture; U.tZ.value = rd.depthTexture; U.iP.value.copy(camara.projectionMatrixInverse); U.iV.value.copy(camara.matrixWorld); U.uC.value.copy(camara.position); luces.slice(0, NF).forEach((l, i) => { U.lp.value[i].copy(l.position); U.lc.value[i].set(l.color.r, l.color.g, l.color.b).multiplyScalar(l.intensity * .006); }); U.sp.value.copy(linterna.position); U.sd.value.copy(linterna.target.position).sub(linterna.position).normalize(); const k = linterna.visible ? linterna.intensity * .0062 : 0; U.sc.value.set(k, k * .95, k * .84); r.setRenderTarget(w); r.render(this.e, this.c); } }

/* --- color de cine --- */
const CINE = { uniforms: { tDiffuse: { value: null }, uT: UG.uT, uR: { value: new THREE.Vector2(1280, 720) } }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 vU;uniform sampler2D tDiffuse;uniform float uT;uniform vec2 uR;float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 d=vU-.5;float r=dot(d,d);vec2 o=d*r*.009;vec3 c=vec3(texture2D(tDiffuse,vU+o).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-o).b);vec2 px=1./uR;vec3 m=(texture2D(tDiffuse,vU+vec2(px.x,0.)).rgb+texture2D(tDiffuse,vU-vec2(px.x,0.)).rgb+texture2D(tDiffuse,vU+vec2(0.,px.y)).rgb+texture2D(tDiffuse,vU-vec2(0.,px.y)).rgb)*.25;c+=clamp(c-m,-.12,.12)*.35;
float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.84);c=mix(c*vec3(.88,1.,1.09),c*vec3(1.07,1.,.9),smoothstep(.12,.6,l));c=mix(c,c*c*(3.-2.*c),.35);c*=1.-smoothstep(.12,.62,r)*.62;c+=(hh(gl_FragCoord.xy+fract(uT)*517.)-.5)*.045*(1.-l*.6);gl_FragColor=vec4(c,1.);}` };

/* --- montaje del acabado --- */
const _monta2 = monta2; monta2 = function () {
  _monta2(); if (Noche.rt) { Noche.rt.dispose(); Noche.rt = null; } UN.uRef.value = 0; UN.tRef.value = Noche.negro; if (!comp) return;
  for (const t of [comp.renderTarget1, comp.renderTarget2]) { t.depthTexture = new THREE.DepthTexture(t.width, t.height, THREE.UnsignedIntType); t.dispose(); }
  comp.insertPass(new PaseNiebla(), 1); const c = Noche.cine = new THREE.ShaderPass(CINE); c.uniforms.uT = UG.uT; comp.addPass(c); bloom.strength = .5; bloom.radius = .7; bloom.threshold = .9;
  const w = innerWidth || 1280, h = innerHeight || 720, e = G.cal === 2 ? .6 : .4; Noche.rt = new THREE.WebGLRenderTarget(w * e | 0, h * e | 0, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
};
const _tam = tam; tam = function () { _tam(); if (Noche.cine) ren.getDrawingBufferSize(Noche.cine.uniforms.uR.value); if (Noche.rt) { const e = G.cal === 2 ? .6 : .4; Noche.rt.setSize((innerWidth || 1280) * e | 0, (innerHeight || 720) * e | 0); } };
const _dibuja = dibuja; dibuja = function (dt) { if (G.zona && comp && camara) refleja(); _dibuja(dt); };

/* --- luz: noche cerrada, luna fría y linterna --- */
for (const k in CIELO_DE) CIELO_DE[k] = 'qwantani_night';
for (const k in PUEBLOS) Object.assign(PUEBLOS[k].mood, { noche: true, lluvia: false });
const _ambiente = ambiente; ambiente = function () {
  _ambiente(); const Z = G.zona; if (!Z) return; MNIEBLA.uniforms.uDe.value = Z.dentro ? .012 : .042; if (!Z.dentro && ratio() * .9 > .7) { MNIEBLA.uniforms.uDe.value = .01; linterna.decay = 1.5; return; } linterna.decay = 1.5; if (Z.dentro) return; const post = G.cal > 0;
  esc.fog.color.set('#0b1118'); esc.fog.near = post ? 60 : 4; esc.fog.far = post ? 260 : 62; esc.background = esc.fog.color; sol.color.set('#8fb0dc'); sol.intensity = .55; sol.off = [-14, 17, -9]; cielo.color.set('#5f7a99'); cielo.groundColor.set('#191614'); cielo.intensity = .2; esc.environmentIntensity = .28; if (Cielo.m) Cielo.m.material.color.setRGB(.13, .16, .21); linterna.intensity = 13; linterna.decay = 1.02; linterna.color.set('#ffeed2'); linterna.angle = .46; linterna.penumbra = .85; UG.uMoj.value = 1; ren.toneMappingExposure = 1.35; parts.material.uniforms.uL.value = .1;
  Z.farolas.material = MAT.farola; MAT.farola.color.setRGB(5, 2.9, 1.1); const n = Z.edif.length; Z.edif.forEach((e, i) => { e.v.material = (i * 7) % n < n * .22 ? MAT.calida : MAT.oscura; });
};
/* coches quemados y sucios; dos en llamas en la calle del castillo */
const _fin = Zona.prototype.fin; Zona.prototype.fin = function () {
  if (this.coches) { this.coches.forEach(c => { c[3] = '#' + new THREE.Color(c[3]).lerp(new THREE.Color('#2b241e'), .72).getHexString(); }); const h = this.casas && this.casas[0]; if (h) { this.quemados = []; for (const [a, b, r] of [[-1.5, 8.6, .42], [-13, 5.6, -.3], [22, 7, 2.9], [this.plaza.x - h.x - 10, this.plaza.z - h.z + 6.5, 1.1], [this.plaza.x - h.x + 19, this.plaza.z - h.z + 7.5, -.5]]) { const x = h.x + a, z = h.z + b; if (!this.libre(x, z)) continue; this.coches.push([x, z, r, '#0d0b0a']); this.bloque(x, z, 3.9, 1.8, 0); this.quemados.push({ x, z, r }); } } }
  _fin.call(this);
};
MAT.pintura.roughness = .55; MAT.calida.emissiveIntensity = .5;
/* el brazo: chaquetón oscuro y sucio */
const _haceBrazos = haceBrazos; haceBrazos = function () { _haceBrazos(); if (brazos) brazos.M.m.material.color.set('#8a7c6c'); };

/* infectados con la ropa sucia y mojada */
const _ponZombi = ponZombi; ponZombi = function (...a) { const e = _ponZombi(...a); e.m.traverse(o => { if (o.isSkinnedMesh) { o.material.color.set('#9a8d7e'); o.material.roughness = .62; } }); return e; };

/* --- la calle de prueba (no toca la partida guardada) --- */
const CLN = CLAVE + '-noche'; guarda = function () { if (!S || G.modo === 'titulo' || !S.jug || Noche.calle) return; try { localStorage.setItem(CLN, JSON.stringify(S)); } catch (e) { } };
lee = function () { try { const s = JSON.parse(localStorage.getItem(CLN)); return s && s.v === 1 ? s : null; } catch (e) { return null; } };
function arde(Z) { if (!Z.quemados || Z.humo) return; Z.humo = []; for (const q of Z.quemados) { const c = Math.cos(q.r), n = Math.sin(q.r); for (const [d, e, k] of [[1.35, .75, 1.05], [-.35, .95, .85]]) { const f = ponFuego(Z, q.x + d * c, q.z - d * n); f.m.children[1].visible = false; f.m.position.y = e; f.m.scale.setScalar(k); } Z.humo.push(q); } }
const _carga = carga; carga = function (id) { _carga(id); if (ratio(id) < .75) arde(G.zona); };
function calleNoche() {
  Noche.calle = 1; G.noche = 1; nueva('Tristán'); S.jug = 1; S.pr = { n: 0, ok: [] }; S.paso = 1; S.ini = 1; UI.cierra(); carga('agoncillo'); G.cola = []; G.modo = 'juego'; const Z = G.zona, h = Z.casas[0];
  jug.x = h.x + 9; jug.z = h.z + 6.2; jug.dir = -Math.PI / 2 - .12; Noche.monta(Z, h); ambiente(); UI.hud(1);
}
Noche.monta = (Z, h) => {
  const V = vecinos('agoncillo'), pone = (dx, dz) => Z.libre(h.x + dx, h.z + dz) && ponFuego(Z, h.x + dx, h.z + dz);
  pone(-6, 7.4);
  [[-3, 4.6], [0, 7], [-7, 5.4], [-11, 6.4], [3.4, 5.2], [-15, 5], [-19, 7]].forEach(([a, b], i) => { if (Z.libre(h.x + a, h.z + b)) ponZombi(Z, i % 3 === 2 ? 'corredor' : Object.keys(TIPOS)[0], h.x + a, h.z + b, V[i % V.length]); });
};
const _tick = tick; tick = function (dt) { _tick(dt); const Z = G.zona; if (Z && Z.humo && G.modo === 'juego') for (const o of Z.humo) if (Math.random() < dt * 9) part(o.x + (Math.random() - .5), 2.2, o.z + (Math.random() - .5), .5, 1.7 + Math.random(), .15, 4.5, .55, '#15161a', -.05); if (Z && Z.humo && Math.random() < dt * 14) { const o = Z.humo[Math.random() * Z.humo.length | 0]; part(o.x, 1.4, o.z, Math.random() * 1.4 - .5, 1.6 + Math.random() * 2.4, Math.random() - .5, 1.6, .035, '#ff8a2a', 1.01); } };
/* entra directamente en la calle con noche.html?calle */
if (/[?&]calle/.test(location.search)) { const t = setInterval(() => { if (G.listo) { clearInterval(t); calleNoche(); } }, 100); }
