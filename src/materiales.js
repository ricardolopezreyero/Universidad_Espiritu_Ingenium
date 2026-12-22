// RLR · texturas procedurales por tipo de material, sin archivos. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';

// Periodo en metros, intensidad del relieve y metalicidad.
const CAPAS = [
  [3.20, 0.025, 0.00], // Liso
  [4.80, 0.48,  0.00], // Concreto
  [2.40, 0.62,  0.00], // Estuco
  [4.00, 0.85,  0.00], // Asfalto
  [2.40, 1.10,  0.00], // Pasto
  [2.00, 0.48,  0.00], // Madera
  [2.40, 1.00,  0.52], // Lámina
  [2.40, 0.10,  0.58], // Metal pintado
  [2.40, 0.85,  0.00], // Block
  [3.20, 0.95,  0.00], // Tierra
  [4.80, 0.75,  0.46], // Panel
  [2.40, 0.55,  0.00]  // Loseta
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
  const datos = new Uint8Array(total * 12 * 4);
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

  for (let t = 0; t < 12; t++) {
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
            const poro = sat((-g - 0.55) * 3.2);
            const grieta = sat(1 - Math.abs(f + 0.085 * c + 0.025 * g) * 44)
              * sat((q - 0.12) * 3);
            j = sat(1 - Math.min(borde(u * 2), borde(v * 2)) * 2.4 /
              (0.005 + ancho));
            l = 0.078 * a + 0.045 * b + 0.036 * c + 0.044 * g
              - 0.15 * poro - 0.21 * grieta - 0.075 * j;
            h = 0.22 * c + 0.18 * g - 0.42 * poro - 0.7 * grieta - 0.3 * j;
            r = 0.83 + 0.055 * b + 0.045 * g;
            break;
          }
          case 2:
            p = sat((-vertical[i] - 0.22) * 1.8) * sat(0.55 + a);
            l = 0.026 * a + 0.023 * c + 0.037 * g - 0.055 * p;
            h = 0.32 * g + 0.19 * c + 0.05 * b;
            r = 0.88 + 0.04 * g;
            break;
          case 3: {
            const aceite = sat((a + 0.35 * b - 0.57) * 5);
            const parche = sat((q + 0.08 * c - 0.25) * 14);
            p = sat((g - 0.32) * 2);
            l = 0.075 * a + 0.065 * c + 0.115 * g + 0.12 * p
              - 0.105 * parche - 0.26 * aceite;
            h = 0.29 * g + 0.16 * c + 0.15 * p - 0.12 * parche;
            r = 0.91 + 0.055 * g - 0.35 * aceite - 0.06 * parche;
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
          case 5:
            k = ((v * 47 + 0.6 * a + 0.14 * b + 0.035 * c) * 2048) | 0;
            p = tablaVeta[k & 2047];
            j = sat(1 - borde(v * 10) * 0.2 / (0.0025 + ancho));
            l = 0.055 * a + 0.12 * veta[i] + 0.048 * p + 0.025 * g - 0.25 * j;
            h = 0.21 * veta[i] + 0.11 * p + 0.07 * g - 0.65 * j;
            r = 0.62 + 0.085 * veta[i] + 0.12 * j;
            break;
          case 6:
            p = onda[x];
            l = 0.025 * a + 0.016 * c + 0.016 * g - 0.025 * p;
            h = 0.014 * g;
            r = 0.44 + 0.07 * b + 0.025 * g;
            break;
          case 7:
            l = 0.018 * a + 0.012 * b + 0.014 * g;
            h = 0.12 * g + 0.04 * c;
            r = 0.38 + 0.045 * a + 0.035 * g;
            break;
          case 8: {
            const fila = (v * 12) | 0;
            const col = u * 6 + (fila & 1) * 0.5;
            d = Math.min(borde(col) * 0.4, borde(v * 12) * 0.2);
            j = sat((0.006 + ancho - d) / (0.003 + ancho));
            k = celdas[fila * 6 + ((col | 0) % 6)];
            l = 0.075 * k + 0.038 * b + 0.048 * c + 0.065 * g - 0.18 * j;
            h = 0.17 * g + 0.11 * c - 0.8 * j;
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
            j = sat(((panel ? 0.008 : 0.004) + ancho - d) /
              (0.002 + ancho));
            k = celdas[((v * 4) | 0) * 4 + ((u * 4) | 0)];
            l = (panel ? 0.035 : 0.055) * k + 0.018 * a + 0.018 * g
              + 0.012 * c - (panel ? 0.43 : 0.24) * j;
            h = 0.045 * g + 0.025 * c - (panel ? 1.15 : 0.85) * j;
            r = (panel ? 0.39 : 0.53) + 0.035 * k + 0.025 * g + 0.26 * j;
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

const VERT = `
attribute float aTipo;
varying vec3 rlrPos;
varying vec3 rlrNor;
flat varying float rlrTipo;
`;

const PARAMS = CAPAS.map(([s, , m]) =>
  `vec2(${s.toFixed(3)},${m.toFixed(3)})`).join(',\n');

const FRAG = `
uniform highp sampler2DArray rlrAtlas;
varying vec3 rlrPos;
varying vec3 rlrNor;
flat varying float rlrTipo;
uniform mat3 normalMatrix;
const vec2 rlrParams[12] = vec2[12](${PARAMS});

vec2 rlrPend(vec2 rg) {
  vec2 p = (rg * 255.0 - 128.0) / 127.0;
  return p * inversesqrt(max(0.15, 1.0 - dot(p,p)));
}
`;

const MUESTRA = `
int rlrId = clamp(int(rlrTipo + 0.5), 0, 11);
vec2 rlrPar = rlrParams[rlrId];
vec3 rlrP = rlrPos / rlrPar.x;
vec3 rlrN = normalize(rlrNor);
vec3 rlrW = rlrN * rlrN;
rlrW *= rlrW;
rlrW *= rlrW;
rlrW /= max(dot(rlrW, vec3(1.0)), 0.00001);
vec3 rlrS = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0), rlrN));
float rlrT = float(rlrId);
vec4 rlrX = texture(rlrAtlas, vec3(-rlrP.z * rlrS.x, rlrP.y, rlrT));
vec4 rlrY = texture(rlrAtlas, vec3(rlrP.x, -rlrP.z * rlrS.y, rlrT));
vec4 rlrZ = texture(rlrAtlas, vec3(rlrP.x * rlrS.z, rlrP.y, rlrT));
if (rlrId == 8) {
  rlrY = texture(rlrAtlas, vec3(rlrP.x, -rlrP.z * rlrS.y, 1.0));
}
vec4 rlrMix = rlrX * rlrW.x + rlrY * rlrW.y + rlrZ * rlrW.z;
vec2 rlrUV = vec2(dot(rlrPos, vec3(0.037,0.013,0.021)),
                  dot(rlrPos, vec3(-0.019,0.031,0.034)));
float rlrMacro = texture(rlrAtlas, vec3(rlrUV, 1.0)).b - 0.50196;
float rlrVar = (rlrMix.b * 255.0 - 128.0) / 127.0;
float rlrAmp = (rlrId == 0 || rlrId == 7) ? 0.16 : 0.68;
diffuseColor.rgb *= max(0.35, 1.0 + rlrVar + rlrMacro * rlrAmp);
if (rlrId == 4) {
  float seco = smoothstep(0.02, 0.36, rlrVar + rlrMacro);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.18,0.99,0.83), seco);
}
`;

const NORMAL = `
vec2 rlrDX = rlrPend(rlrX.rg);
vec2 rlrDY = rlrPend(rlrY.rg);
vec2 rlrDZ = rlrPend(rlrZ.rg);
// Whiteout: suma de pendientes en las bases orientadas de cada cara.
vec3 rlrD = vec3(0.0, rlrDX.y, -rlrDX.x * rlrS.x) * rlrW.x
          + vec3(rlrDY.x, 0.0, -rlrDY.y * rlrS.y) * rlrW.y
          + vec3(rlrDZ.x * rlrS.z, rlrDZ.y, 0.0) * rlrW.z;
rlrD -= rlrN * dot(rlrN, rlrD);
normal = normalize(normalMatrix * (rlrN + rlrD));
#ifdef FLIP_SIDED
  normal = -normal;
#endif
#ifdef DOUBLE_SIDED
  normal *= faceDirection;
#endif
`;

export function materiales({ r, nivel, azar }) {
  const n = nivel === 1 ? 256 : 512;
  const atlas = new T.DataArrayTexture(fabrica(n, azar), n, n, 12);
  atlas.name = 'Campus · materiales triplanares';
  atlas.format = T.RGBAFormat;
  atlas.type = T.UnsignedByteType;
  atlas.colorSpace = T.NoColorSpace;
  atlas.wrapS = atlas.wrapT = T.RepeatWrapping;
  atlas.magFilter = T.LinearFilter;
  atlas.minFilter = T.LinearMipmapLinearFilter;
  atlas.generateMipmaps = true;
  atlas.anisotropy = Math.min(nivel === 1 ? 2 : 8, r.capabilities.getMaxAnisotropy());
  atlas.needsUpdate = true;

  function compila(shader) {
    shader.uniforms.rlrAtlas = { value: atlas };
    shader.vertexShader = VERT + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      rlrPos = position;
      rlrNor = normal;
      rlrTipo = aTipo;
    `);
    shader.fragmentShader = FRAG + shader.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + MUESTRA)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * rlrMix.a, 0.055, 1.0);
      `)
      .replace('#include <metalnessmap_fragment>', `
        #include <metalnessmap_fragment>
        metalnessFactor = clamp(metalnessFactor * rlrPar.y, 0.0, 1.0);
      `)
      .replace('#include <normal_fragment_maps>', NORMAL);
  }

  function clona(opciones = {}) {
    const mat = new T.MeshStandardMaterial({
      color: 0xffffff, roughness: 1, metalness: 1,
      ...opciones, vertexColors: true
    });
    mat.onBeforeCompile = compila;
    mat.customProgramCacheKey = () => 'campus-triplanar-array-r187-v1';
    return mat;
  }

  return { lote: clona(), clona };
}
