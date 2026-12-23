// RLR · texturas procedurales por tipo de material, sin archivos. Ricardo López Reyero
import * as T from 'three';
import { huellas } from './huellas.js';
const _RLR = 'Ricardo López Reyero';

// Periodo en metros, intensidad del relieve y metalicidad.
const CAPAS = [
  [3.20, 0.025, 0.00], // Liso
  [3.60, 0.32,  0.00], // Concreto
  [2.40, 0.26,  0.00], // Estuco
  [2.56, 0.48,  0.00], // Asfalto
  [2.40, 1.10,  0.00], // Pasto
  [2.24, 0.38,  0.00], // Madera
  [2.40, 1.00,  0.42], // Lámina
  [2.40, 0.15,  0.29], // Metal pintado
  [2.40, 0.69,  0.00], // Block
  [3.20, 0.95,  0.00], // Tierra
  [4.80, 0.46,  0.28], // Panel
  [2.40, 0.46,  0.00], // Loseta
  [0.84, 0.85,  0.00]  // Detalle mineral
];

const TAU = Math.PI * 2;
const sat = x => x < 0 ? 0 : x > 1 ? 1 : x;
const frac = x => x - Math.floor(x);
const borde = x => Math.abs(frac(x + 0.5) - 0.5);
const suave = x => x * x * (3 - 2 * x);

// Ruido de valor periódico, interpolado por filas.
function ruido(n, nx, ny, azar) {
  const tabla = new Float32Array((nx + 1) * (ny + 1));
  const paso = nx + 1;
  for (let y = 0; y < ny; y++) {
    const j = y * paso;
    for (let x = 0; x < nx; x++) tabla[j + x] = azar() * 2 - 1;
    tabla[j + nx] = tabla[j];
  }
  tabla.copyWithin(ny * paso, 0, paso);

  const salida = new Float32Array(n * n);
  const ix = new Uint16Array(n);
  const fx = new Float32Array(n);
  for (let x = 0; x < n; x++) {
    const u = x * nx / n;
    ix[x] = u | 0;
    fx[x] = suave(u - ix[x]);
  }
  const fila = new Float32Array(paso);
  for (let y = 0; y < n; y++) {
    const v = y * ny / n;
    const j = (v | 0) * paso;
    const f = suave(v - (v | 0));
    for (let k = 0; k < paso; k++)
      fila[k] = tabla[j + k] + f * (tabla[j + paso + k] - tabla[j + k]);
    for (let x = 0, i = y * n; x < n; x++, i++) {
      const k = ix[x];
      salida[i] = fila[k] + fx[x] * (fila[k + 1] - fila[k]);
    }
  }
  return salida;
}

function fabrica(n, azar) {
  const total = n * n, mask = n - 1;
  const datos = new Uint8Array(total * 14 * 4);
  const altura = new Float32Array(total);
  const campo = (x, y = x) => ruido(n, x, y, azar);
  const bajo = campo(5), medio = campo(17), fino = campo(63);
  const grano = campo(n >> 1), veta = campo(8, 94);
  const vertical = campo(72, 5), fractura = campo(9);
  const manchas = campo(12), brizna = campo(156, 42);
  const celdas = new Float32Array(144);
  for (let i = 0; i < celdas.length; i++) celdas[i] = azar() * 2 - 1;

  const onda = new Float32Array(n);
  const tablaVeta = new Float32Array(2048);
  for (let x = 0; x < n; x++) onda[x] = Math.sin(TAU * 16 * x / n);
  for (let x = 0; x < 2048; x++) tablaVeta[x] = Math.sin(TAU * x / 2048);

  // Campos continuos de humedad, escurrimientos, polvo y desgaste.
  for (let i=0;i<total;i++) {
    const o=(13*total+i)*4;
    datos[o]=128+Math.floor(67*bajo[i]+38*medio[i]+19*fino[i]+3*grano[i]);
    datos[o+1]=128+Math.floor(76*vertical[i]+24*fractura[i]+18*fino[i]+9*grano[i]);
    datos[o+2]=128+Math.floor(61*fractura[i]+43*manchas[i]+21*grano[i]);
    datos[o+3]=128+Math.floor(36*medio[i]+54*fino[i]+37*grano[i]);
  }
  for (let t = 0; t < 13; t++) {
    const base = t * total * 4;
    const escala = CAPAS[t][0];
    const px = escala / n;
    const ancho = 0.5 * px;
    for (let y = 0, i = 0; y < n; y++) {
      const v = y / n;
      for (let x = 0; x < n; x++, i++) {
        const u = x / n;
        const a = bajo[i], b = medio[i], c = fino[i], g = grano[i];
        const q = manchas[i], f = fractura[i];
        let h = 0, l = 0, r = 0.8, j, k, p, d;
        switch (t) {
          case 0:
            l = 0.008 * b + 0.006 * g;
            h = 0.03 * g;
            r = 0.68 + 0.02 * a;
            break;
          case 1: {
            const poro = sat((-g-.71+.13*c)*4.5);
            l = .046*b+.032*c+.045*g+.013*veta[i]-.31*poro;
            h = .135*c+.14*g-.72*poro;
            r = .81+.056*b+.055*g+.08*poro;
            break;
          }
          case 2:
            p = sat((-vertical[i] - 0.22) * 1.8) * sat(0.55 + a);
            l = .014*b+.016*c+.026*g-.072*p;
            h = .21*g+.07*c+.04*b;
            r = .84+.05*g+.032*b;
            break;
          case 3: {
            p = sat((g+c*.19-.52)*3.6);
            const hueco = sat((-g-.51+.14*c)*3.7);
            l = .034*b+.044*c+.062*g+.21*p-.26*hueco;
            h = .15*g+.09*c+.19*p-.34*hueco;
            r = .89+.045*g-.06*p+.051*hueco;
            break;
          }
          case 4:
            p = brizna[i];
            d = sat((a + 0.42 * q - 0.15) * 2);
            l = 0.12 * a + 0.105 * b + 0.095 * c + 0.13 * p
              + 0.085 * g + 0.13 * d;
            h = 0.38 * p + 0.26 * g + 0.22 * c + 0.15 * b;
            r = 0.91 + 0.045 * g;
            break;
          case 5: {
            const nudo = sat(1-7*Math.abs(f)-2*Math.abs(a+.12));
            k = ((v * 87 + .95*a + .19*b + .064*c + .54*nudo) * 2048) | 0;
            p = tablaVeta[k & 2047];
            l = .034*a+.17*veta[i]+.076*p+.037*g-.31*nudo;
            h = .16*veta[i]+.085*p+.083*g-.22*nudo;
            r = .56+.11*veta[i]+.063*p;
            break;
          }
          case 6:
            p = onda[x];
            l = 0.025 * a + 0.016 * c + 0.016 * g - 0.025 * p;
            h = 0.014 * g;
            r = .49+.067*b+.043*g;
            break;
          case 7:
            l = 0.018 * a + 0.012 * b + 0.014 * g;
            h = 0.12 * g + 0.04 * c;
            r = .455+.056*a+.035*g;
            break;
          case 8: {
            const fila = (v * 12) | 0;
            const col = u * 6 + (fila & 1) * 0.5;
            d = Math.min(borde(col) * 0.4, borde(v * 12) * 0.2);
            j = sat((.006+.0018*g+ancho-d)/(.003+ancho));
            k = celdas[fila * 6 + ((col | 0) % 6)];
            l = .098*k+.041*b+.043*c+.085*g-(.215+.07*g)*j;
            h = .18*g+.08*c-.71*j;
            r = 0.87 + 0.045 * g + 0.045 * j;
            break;
          }
          case 9:
            p = sat((c + 0.55 * g - 0.61) * 3.6);
            l = 0.13 * a + 0.095 * b + 0.075 * c + 0.08 * g + 0.18 * p;
            h = 0.22 * b + 0.25 * c + 0.24 * g + 0.56 * p;
            r = 0.91 + 0.045 * g - 0.15 * p;
            break;
          case 10:
          case 11: {
            const panel = t === 10;
            d = Math.min(borde(u * 4), borde(v * 4)) * escala * 0.25;
            j = panel ? 0 : sat((.0034+ancho-d)/(.002+ancho));
            k = celdas[((v * 4) | 0) * 4 + ((u * 4) | 0)];
            l = (panel ? 0 : .052*k)+.018*a+.023*g+.012*c-.34*j;
            h = .045*g+.025*c-.88*j;
            r = (panel ? .41 : .49+.043*k)+.021*b+.029*g+.32*j;
            break;
          }
          case 12: {
            let z = Math.imul(i^81763, 0x45d9f3b);
            z = Math.imul(z^(z>>>16),0x45d9f3b);
            const arena = (z>>>0)/2147483648-1;
            j = sat((-g-.16*c-.18*arena-.63)*4.7);
            p = sat((g+.34*arena-.62)*4);
            h = .15*arena+.12*g+.21*p-.42*j;
            l = .095*arena+.046*g+.22*p-.45*j;
            r = .58+.21*arena+.18*j;
            break;
          }
        }
        altura[i] = h;
        const o = base + i * 4;
        datos[o + 2] = 128 + Math.round(127 * Math.max(-1, Math.min(1, l)));
        datos[o + 3] = Math.round(sat(r) * 255);
      }
    }

    // Derivadas centrales periódicas; RG guarda la pendiente tangente.
    const fuerza = CAPAS[t][1] * 0.5;
    for (let y = 0, i = 0; y < n; y++) {
      const arriba = ((y + 1) & mask) * n, abajo = ((y - 1) & mask) * n;
      const fila = y * n;
      for (let x = 0; x < n; x++, i++) {
        let dx = (altura[fila + ((x - 1) & mask)] -
          altura[fila + ((x + 1) & mask)]) * fuerza;
        const dy = (altura[abajo + x] - altura[arriba + x]) * fuerza;
        if (t === 6) dx -= 0.46 * onda[(x + (n >> 6)) & mask];
        const inv = 127 / Math.sqrt(1 + dx * dx + dy * dy);
        const o = base + i * 4;
        datos[o] = 128 + Math.round(dx * inv);
        datos[o + 1] = 128 + Math.round(dy * inv);
      }
    }
  }
  return datos;
}

const VERT = /* glsl */`
attribute float aTipo;
attribute vec4 aCara;
varying vec4 rlrCara;
varying vec3 rlrPos, rlrNor;
flat varying float rlrTipo;
`;

const PARAMS = CAPAS.map(([s, , m]) =>
  `vec2(${s.toFixed(3)},${m.toFixed(3)})`).join(',\n');

const FRAG = /* glsl */`
uniform highp sampler2DArray rlrAtlas;
uniform sampler2D rlrHuellas;
varying vec4 rlrCara;
varying vec3 rlrPos, rlrNor;
flat varying float rlrTipo;
const vec2 rlrParams[13] = vec2[13](${PARAMS});

float rlrHash(vec2 p) {
  vec3 h = fract(p.xyx*vec3(.1031,.1127,.1271));
  h += dot(h,h.yzx+31.32);
  return fract((h.x+h.y)*h.z);
}
float rlrTrazo(float d, float radio, float pixel) {
  return (1.-smoothstep(max(0.,radio-.6*pixel),radio+.6*pixel,d))*min(1.,1.65*radio/pixel);
}
vec2 rlrPend(vec2 rg) {
  vec2 p = (rg * 255. - 128.)/127.;
  return p*inversesqrt(max(.15,1.-dot(p,p)));
}
`;

const MUESTRA = /* glsl */`
int id = clamp(int(rlrTipo+.5),0,11);
vec3 nv = normalize(rlrNor);
bool planta = abs(nv.y)>.71;
bool interior = rlrCara.w<0.;
bool caja = rlrCara.z>0. && rlrCara.w!=0.;
vec2 ejes = planta ? vec2(rlrPos.x,-rlrPos.z*sign(nv.y)) :
    vec2(abs(nv.z)>abs(nv.x)?rlrPos.x*sign(nv.z):-rlrPos.z*sign(nv.x),rlrPos.y);
vec2 medida = abs(rlrCara.zw);
vec2 canto = caja ? max(vec2(0),medida-abs(rlrCara.xy)) : vec2(20.);
if (id==8 && planta) id=1;
vec2 par = rlrParams[id];
// Los tableros y las nervaduras siguen los ejes propios de la pieza.
vec2 metros = caja ? rlrCara.xy + medida : ejes;
if ((id==1 || id==11) && planta)
  metros = mat2(.99656,.082905,-.082905,.99656)*ejes;
if (id==5 && medida.y>medida.x) metros = metros.yx;
vec2 du = dFdx(metros), dv = dFdy(metros);
vec2 ancho = max(abs(du)+abs(dv),vec2(.00018));
float pixel = max(ancho.x,ancho.y);
vec2 fuera = mat2(.775,.633,-.633,.775)*ejes;
vec4 clima = texture(rlrAtlas,vec3(fuera*.042,13.));
vec4 marca = texture(rlrAtlas,vec3(ejes*vec2(.217,.153),13.));
vec2 coord = metros/par.x;
if (id==5) coord += vec2((clima.x-.5)*.06,(marca.x-.5)*.009);
vec4 base = texture(rlrAtlas,vec3(coord,float(id)));
vec4 detalle = texture(rlrAtlas,vec3(fuera*1.19,12.));
float micro = id==3 ? 1.22 : (id==1 || id==8 || id==9) ? .78 : id==2 ? .49 : .17;
float variacion = (base.b-.502)*2. + (detalle.b-.502)*(2.*micro);
float rugoso = base.a+(detalle.a-.58)*micro*.44;
float metalico = par.y;
vec2 relieve = rlrPend(base.rg) + rlrPend(detalle.rg)*micro;
vec3 patina = vec3(1.);
float humedad = (clima.r-.5)*.66+(clima.b-.5)*.36+(marca.r-.5)*.44;
float poro = smoothstep(.45,.8,marca.a);
float distancia = min(canto.x,canto.y);
float escurrido = smoothstep(.54,.92,marca.g+.18*(clima.b-.5));
if (id==1 || id==3) {
  #ifdef USE_MAP
    variacion = .6*variacion+.087*humedad;
    rugoso = .81+.5*(rugoso-.8);
    relieve *= .58;
  #else
    bool asf = id==3;
    variacion += humedad*(asf?.38:.235);
    rugoso += .15*humedad;
    if (planta && nv.y>0. && (asf || !caja)) {
      vec2 ondula = (.10*(clima.rb-.5)+.017*(marca.ba-.5));
      vec2 calle = metros*vec2(.998,1.071);
      vec3 m = texture(rlrHuellas,calle/24.+ondula*.17).rgb;
      vec3 m2 = texture(rlrHuellas,mat2(.051,.021,-.021,.051)*metros-ondula*.05).rgb;
      float cota = cameraPosition.y-dot(vViewPosition,viewMatrix[1].xyz);
      float piso = 1.-smoothstep(.15,2.,cota);
      float aceite = piso*min(1.,m.b*smoothstep(.19,.65,clima.b)+m2.b*.45)*(asf?1.:.55);
      float parche = piso*m.g*(.51+.67*clima.r)*(asf?1.:.28);
      float rota = max(m.r, .5*m2.r*poro);
      if (asf) {
        variacion -= .116;
        patina *= vec3(1.008,.999,.968);
      } else {
        // Paños colados y cortes de control con despostillado localizado.
        vec2 modulo = vec2(3.,3.6);
        vec2 q = metros+.0018*(marca.ba-.5);
        vec2 delta = (vec2(.5)-abs(fract(q/modulo)-.5))*modulo;
        float radio = .0045+.009*poro*poro;
        float junta = max(rlrTrazo(delta.x,radio,ancho.x),rlrTrazo(delta.y,radio,ancho.y));
        float t = rlrHash(floor(q/modulo))-.5;
        variacion += (.072*t-.58*junta+.042*(1.-smoothstep(.0,.048,min(delta.x,delta.y))))*mix(.42,1.,piso);
        rugoso += .074*t*piso;
      }
      float uso = .13+.87*piso;
      variacion -= uso*(.59*rota+.213*parche+.54*aceite);
      rugoso -= uso*(.105*parche+.36*aceite-.067*rota);
      patina *= mix(vec3(1.),vec3(.95,.91,.85),aceite*uso);
      relieve *= 1.-.45*aceite;
    }
  #endif
}
if (id==2 || id==8 || (id==1 && !planta) || id==7 || id==10) {
  float absorbe = id==7 ? .38 : id==10 ? .64 : 1.;
  float arriba = caja ? medida.y-rlrCara.y : 1.;
  float abajo = caja ? medida.y+rlrCara.y : 1.;
  float agua = (.15+escurrido)*exp(-max(0.,arriba)*(.84+2.*marca.r));
  float tierra = (.45+marca.a)*exp(-max(0.,abajo)*(5.+10.*clima.b));
  float mancha = (agua*.28+tierra*.153+escurrido*.086)*absorbe;
  if (interior) mancha = .045*tierra;
  if (planta || medida.y<.10) mancha *= .42;
  variacion += absorbe*humedad*.175-mancha;
  rugoso += mancha*.36;
  patina *= vec3(1.,1.-mancha*.13,1.-mancha*.32);
  if (id==10) variacion -= .34*rlrTrazo(distancia,.006,pixel);
}
if (id==5) {
  float v = metros.y/.14;
  float fila = floor(v);
  float u = metros.x/2.85+rlrHash(vec2(fila,12.1));
  float borde = (.5-abs(fract(v)-.5))*.14;
  float textura = rlrHash(vec2(floor(u),fila))-.5;
  float unionV = rlrTrazo(borde,.0025, min(ancho.x,ancho.y));
  float unionU = rlrTrazo((.5-abs(fract(u)-.5))*2.85,.002,ancho.x);
  float junta = max(unionV,unionU);
  float tablas = caja && min(medida.x,medida.y)>.15 ? 1. : 0.;
  variacion += (.24*textura-.70*junta)*tablas+.11*humedad;
  rugoso += .25*tablas*junta;
  patina *= vec3(1.+.07*textura,1.,1.-.115*textura);
}
if (id==6) {
  float oxidacion = exp(-distancia*10.)*(.53+.57*clima.b);
  float picado = smoothstep(.74,1.04,oxidacion+marca.b*.38+poro*.26-.18);
  patina *= mix(vec3(1.),vec3(.48,.204,.078),picado*.86);
  rugoso = mix(rugoso,.83,picado);
  metalico *= 1.-picado;
  variacion += .12*humedad-.13*oxidacion;
}
if (id==4 || id==9) {
  patina *= mix(vec3(1.),vec3(1.20,1.01,.8),smoothstep(.03,.38,variacion+humedad));
  variacion += .27*humedad;
}
vec2 bisel = vec2(0.);
if (caja && id!=5) {
  float radio = id==7 || id==10 ? .0024 : .006;
  bisel = (1.-smoothstep(vec2(0.),vec2(radio)+.45*ancho,canto))
    * min(vec2(1.),vec2(radio)/ancho)*sign(rlrCara.xy);
  relieve += .57*bisel;
}
diffuseColor.rgb *= patina*clamp(1.+variacion,.126,1.58);
`;

const NORMAL = /* glsl */`
// Gradiente en el plano tangente, válido también para los escritorios instanciados.
vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
vec3 pa = cross(dy,normal), pb = cross(normal,dx);
vec3 tu = pa*du.x+pb*dv.x, tv = pa*du.y+pb*dv.y;
float invLong = inversesqrt(max(1.e-20, max(dot(tu,tu),dot(tv,tv))));
normal = normalize(normal+(tu*relieve.x+tv*relieve.y)*invLong);
`;

export function materiales({ r, nivel, azar }) {
  const n = nivel === 1 ? 256 : 512;
  const atlas = new T.DataArrayTexture(fabrica(n, azar), n, n, 14);
  atlas.name = 'Campus · relieve, tono y rugosidad';
  atlas.format = T.RGBAFormat;
  atlas.type = T.UnsignedByteType;
  atlas.colorSpace = T.NoColorSpace;
  atlas.wrapS = atlas.wrapT = T.RepeatWrapping;
  atlas.magFilter = T.LinearFilter;
  atlas.minFilter = T.LinearMipmapLinearFilter;
  atlas.generateMipmaps = true;
  atlas.anisotropy = Math.min(nivel === 1 ? 2 : 4, r.capabilities.getMaxAnisotropy());
  atlas.needsUpdate = true;

  const desgaste = huellas(nivel === 2);
  function compila(shader) {
    shader.uniforms.rlrHuellas = {value:desgaste};
    shader.uniforms.rlrAtlas = { value: atlas };
    shader.vertexShader = VERT + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      rlrPos = position;
      rlrNor = normal;
      rlrTipo = aTipo;
      #ifdef USE_MAP
        rlrCara = vec4(0.);
      #else
        rlrCara = aCara*.001;
      #endif
    `);
    shader.fragmentShader = FRAG + shader.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + MUESTRA)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * rugoso, 0.055, 1.0);
      `)
      .replace('#include <metalnessmap_fragment>', `
        #include <metalnessmap_fragment>
        metalnessFactor = clamp(metalnessFactor * metalico, 0.0, 1.0);
      `)
      .replace('#include <normal_fragment_maps>', NORMAL);
  }

  function clona(opciones = {}) {
    const mat = new T.MeshStandardMaterial({
      color: 0xffffff, roughness: 1, metalness: 1,
      ...opciones, vertexColors: true
    });
    mat.onBeforeCompile = compila;
    mat.customProgramCacheKey = () => 'campus-superficies-r187-v2';
    return mat;
  }

  return { lote: clona(), clona };
}
