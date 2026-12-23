// RLR · irradiancia direccional del cielo y primer rebote. Ricardo López Reyero
import * as T from 'three';

// Solo para el cielo difuso. Conserva superficies grandes y reduce las copas
// a una fracción de sus tarjetas. La sombra solar usa la malla completa.
function envolventes(es, { vida, pisos, torre, nuevo }, mat) {
  const grupos = new Map(), A = new T.Vector3(), B = A.clone(), C = A.clone();
  const matriz = new T.Matrix4(), p = new T.Vector3();
  es.updateMatrixWorld();
  es.traverse(m => {
    if (!m.isMesh || !m.material.depthWrite || m.material.transparent ||
        !(m.castShadow || m.material.userData.u) || m.count > 1500) return;
    let raiz = m, dentro = false;
    while (raiz.parent !== es) {
      if (raiz === raiz.parent.userData.dentro) dentro = true;
      raiz = raiz.parent;
    }
    if (raiz === vida) return;
    const k = pisos.indexOf(raiz);
    const clave = k >= 0 ? k + (dentro ? 10 : 0) : raiz === torre ? -2 : raiz === nuevo ? -3 : -1;
    if (!grupos.has(clave)) grupos.set(clave, []);
    const puntos = grupos.get(clave), geo = m.geometry, pos = geo.attributes.position;
    const I = geo.index, n = I ? I.count : pos.count, ids = [];
    const hojas = m.material.alphaTest > 0;
    for (let j = 0; j < n; j += 3) {
      const a = I ? I.getX(j) : j, b = I ? I.getX(j + 1) : j + 1, c = I ? I.getX(j + 2) : j + 2;
      A.fromBufferAttribute(pos, a);
      B.fromBufferAttribute(pos, b).sub(A);
      C.fromBufferAttribute(pos, c).sub(A);
      if (hojas ? (j % 24 < 6) : B.cross(C).lengthSq() > .023) ids.push(a, b, c);
    }
    if (!ids.length) return;
    for (let j = 0; j < (m.isInstancedMesh ? m.count : 1); j++) {
      if (m.isInstancedMesh) { m.getMatrixAt(j, matriz); matriz.premultiply(m.matrixWorld); }
      else matriz.copy(m.matrixWorld);
      if (k >= 0) matriz.elements[13] -= raiz.position.y;
      for (const i of ids) {
        p.fromBufferAttribute(pos, i).applyMatrix4(matriz);
        puntos.push(p.x, p.y, p.z);
      }
    }
  });
  const grupo = new T.Group();
  for (const [id, puntos] of grupos) {
    if (!puntos.length) continue;
    const geo = new T.InstancedBufferGeometry().setAttribute('position', new T.Float32BufferAttribute(puntos, 3));
    const m = new T.Mesh(geo, mat);
    m.frustumCulled = false;
    m.userData.id = id;
    grupo.add(m);
  }
  return grupo;
}

// La última vista contiene los puntos del suelo alcanzados por el sol.
const integra = /* glsl */`
uniform highp sampler2DShadow mapas;
uniform vec4 ejes[N*N];
uniform vec3 rejilla;
uniform float pasoY;
uniform int cantidad;
layout(location=0) out vec4 cielo;
layout(location=1) out vec4 suelo;

float visible(vec3 p, int i) {
  vec4 a = ejes[i];
  vec2 q = vec2(dot(p.xz,vec2(a.y,-a.x)), p.y*a.w - a.z*dot(p.xz,a.xy));
  vec2 uv = q/254. + .5;
  if (min(uv.x,uv.y)<.002 || max(uv.x,uv.y)>.998) return 1.;
  float z = .5 - (dot(a.xy,p.xz)*a.w + a.z*p.y + .19) / 340.;
  return texture(mapas, vec3((uv+vec2(i%N,i/N))/float(N), z));
}

void main(){
  vec2 l = gl_FragCoord.xy / rejilla.x;
  float j = floor(l.x) + floor(l.y)*6.;
  float y = -.7 + min(12.,j)*.5 + max(0.,j-12.)*pasoY;
  vec3 p = vec3((fract(l.x)-.5)*rejilla.y, y-10., (fract(l.y)-.5)*rejilla.y);
  vec4 h = vec4(0), b = vec4(0);
  for(int i=0; i<cantidad; ++i) {
    vec4 a = ejes[i];
    h += vec4(1., a.xy*a.w, a.z) * visible(p, i);
  }
  // Integración de coseno truncado hasta grado 1. En el suelo se
  // integra un disco de radio proporcional a la altura del receptor.
  for(int i=0; i<RAYOS; ++i) {
    float v = (float(i)+.5)/float(RAYOS);
    float a = 2.39996323*float(i);
    vec2 u = vec2(cos(a),sin(a))*sqrt(1.-v*v);
    vec2 salto = u * min(max(.65,y+.15)/max(.10,v),18.);
    vec3 q = vec3(p.x+salto.x, -9.71, p.z+salto.y);
    float luz = visible(q,N*N-1);
    b += vec4(1.,u,v) * luz;
  }
  h /= float(cantidad);
  b /= float(RAYOS);
  cielo = vec4(h.x, .5+h.yz*1.7, h.w*1.96);
  suelo = vec4(b.x, .5+b.yz*1.7, b.w*1.96);
}`;

export const muestreo = /* glsl */`
uniform sampler2D rCielo, rSuelo, rPrevC, rPrevS;
uniform vec3 rRejilla;
uniform vec3 rTransicion;
struct Campo { vec4 celeste; vec4 solar; };
Campo sondas(sampler2D c, sampler2D s, vec3 p, float paso){
  vec2 xz = (p.xz - vec2(14.,0.)) / rRejilla.y;
  float y = clamp((min(p.y,5.3)+.7)*2. + max(0.,p.y-5.3)/paso,0.,34.999);
  float a = floor(y), b = a+1.;
  vec2 xy = clamp(.5+xz, vec2(rRejilla.z), vec2(1.-rRejilla.z));
  vec2 u = (xy+vec2(mod(a,6.),floor(a/6.))) / 6.;
  vec2 v = (xy+vec2(mod(b,6.),floor(b/6.))) / 6.;
  float f = fract(y);
  vec4 h = mix(texture(c,u),texture(c,v),f);
  vec4 l = mix(texture(s,u),texture(s,v),f);
  float borde = smoothstep(.435,.497,max(abs(xz.x),abs(xz.y)));
  vec4 fuera = vec4(1.,.5,.5,.98);
  return Campo(mix(h,fuera,borde),mix(l,fuera,borde));
}
Campo ambienteLocal(vec3 p, vec3 n){
  vec3 q = p+n*vec3(.64,.47,.64);
  Campo h = sondas(rCielo, rSuelo, q, rTransicion.x);
  if (rTransicion.z < 1.) {
    Campo a = sondas(rPrevC, rPrevS, q, rTransicion.y);
    h.celeste = mix(a.celeste,h.celeste,rTransicion.z);
    h.solar = mix(a.solar,h.solar,rTransicion.z);
  }
  h.celeste.yzw = (h.celeste.yzw-vec3(.5,.5,0.))/vec3(1.7,1.7,1.96);
  h.solar.yzw = (h.solar.yzw-vec3(.5,.5,0.))/vec3(1.7,1.7,1.96);
  return h;
}
`;

export function sondas(r, es, alta, partes, direccion, u) {
  const N = alta ? 8 : 4, lado = alta ? 448 : 256, ancho = lado*N;
  const res = alta ? 192 : 112;
  const atlas = new T.WebGLRenderTarget(ancho, ancho, { format: T.RedFormat, depthTexture: new T.DepthTexture(ancho, ancho) });
  atlas.depthTexture.compareFunction = T.LessEqualCompare;
  atlas.depthTexture.minFilter = atlas.depthTexture.magFilter = T.LinearFilter;
  const cam = new T.Camera();
  const ejes = Array.from({length:N*N}, (_,i) => {
    const y = (i+.5)/(N*N-1), a = 2.39996322973*i;
    if (i === N*N-1) {
      const d = Math.hypot(direccion.x,direccion.z);
      return new T.Vector4(direccion.x/d, direccion.z/d, direccion.y, d);
    }
    return new T.Vector4(Math.cos(a),Math.sin(a),y,Math.sqrt(1-y*y));
  });
  // gl_InstanceID selecciona tanto el eje de proyección como la baldosa.
  const desde = {value:0};
  const grupo = envolventes(es, partes, new T.ShaderMaterial({
    uniforms:{ desde, ejes:{value:ejes} }, defines:{N},
    colorWrite:false, side:T.DoubleSide,
    vertexShader:`
      uniform int desde;
      uniform vec4 ejes[N*N];
      varying vec2 vCorte;
      void main(){
        int i = desde+gl_InstanceID;
        vec4 a = ejes[i];
        vec3 p = (modelMatrix*vec4(position,1.)).xyz-vec3(14,10,0);
        float d = dot(p.xz,a.xy);
        vCorte = vec2(dot(p.xz,vec2(a.y,-a.x)),p.y*a.w-a.z*d)/127.;
        vec2 xy = (vCorte+1.+2.*vec2(i%N,i/N))/float(N)-1.;
        gl_Position = vec4(xy,-(d*a.w+a.z*p.y)/170.,1.);
      }`,
    fragmentShader:`
      varying vec2 vCorte;
      void main() {
        if (max(abs(vCorte.x),abs(vCorte.y))>1.) discard;
        gl_FragColor = vec4(0.);
      }`
  }));
  const rejilla = new T.Vector3(res, 184, .5/res);
  const pasoY = {value: .8}, trans = new T.Vector3(.8,.8,1);
  const integrar = new T.Mesh(new T.PlaneGeometry(2,2), new T.ShaderMaterial({
    uniforms:{ mapas:{value:atlas.depthTexture}, ejes:{value:ejes}, rejilla:{value:rejilla}, pasoY, cantidad:{value:N*N-1} },
    defines:{N, RAYOS:alta?20:8}, glslVersion:T.GLSL3,
    depthWrite:false, depthTest:false,
    vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:integra
  }));
  integrar.frustumCulled = false;
  const volumen = () => new T.WebGLRenderTarget(res*6,res*6,{count:2, depthBuffer:false});
  let actual = volumen(), siguiente = volumen(), clave = -1, i = 0, fila = 0;
  const vincula = () => {
    u.rCielo.value = actual.textures[0]; u.rSuelo.value = actual.textures[1];
    u.rPrevC.value = siguiente.textures[0]; u.rPrevS.value = siguiente.textures[1];
  };
  Object.assign(u, {
    rDomo:{value:atlas.depthTexture},rBaldosa:{value:1/N},
    rRejilla:{value:rejilla}, rTransicion:{value:trans},
    rCielo:{},rSuelo:{},rPrevC:{},rPrevS:{}
  });

  // Al abrir los pisos se prepara su posición final, repartida entre cuadros.
  return function avanza(meta) {
    const inicio = clave === -1, estado = meta*2 + Number(partes.nuevo.visible);
    if (estado !== clave) {
      clave = estado; i = fila = 0;
      trans.z = 1;
      pasoY.value = .8 + meta*1.65;
      for (const m of grupo.children) {
        const k = m.userData.id, j = k%10;
        m.visible = k === -2 ? !meta : k === -3 ? partes.nuevo.visible : k < 10 || !!meta;
        if (k >= 0) m.position.y = partes.pisos[j].userData.y + meta*j*8.5;
      }
    }
    if (i < N*N) {
      r.setRenderTarget(atlas);
      if (i === 0) r.clear();
      const fin = inicio ? N*N : Math.min(N*N,i+N);
      desde.value = N*N-fin;
      for (const m of grupo.children) m.geometry.instanceCount = fin-i;
      r.render(grupo,cam);
      i = fin;
    }
    if (i === N*N && fila < 6) {
      siguiente.scissorTest = true;
      siguiente.scissor.set(0, res*fila, res*6, inicio ? res*6 : res);
      r.setRenderTarget(siguiente);
      r.render(integrar,cam);
      fila += inicio ? 6 : 1;
      if (fila === 6) {
        [actual, siguiente] = [siguiente, actual];
        trans.set(pasoY.value,trans.x,inicio?1:0);
        vincula();
      }
    }
    trans.z = Math.min(1, trans.z+.085);
    return fila < 6 || trans.z < 1;
  };
}
