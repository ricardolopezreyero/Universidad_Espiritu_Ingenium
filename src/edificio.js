// RLR · edificio y predio en 3D, a partir de la geometría que entrega el servidor. Ricardo López Reyero
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { pintaCanchas } from './canchas.js';
import { vida } from './vida.js';
const _RLR = 'Ricardo López Reyero';
const H = 3.7, SOL = 0xf2b134;
const V3 = (x, y, z) => new T.Vector3(x, y, z);

// RLR · junta muchas piezas en una sola malla con color por vértice
class Lote {
  constructor() { this.g = []; }
  mete(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    let q = geo.index ? geo.toNonIndexed() : geo; q.deleteAttribute('uv');
    q.applyMatrix4(new T.Matrix4().compose(V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), V3(1, 1, 1)));
    const c = new T.Color(color), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    q.setAttribute('color', new T.BufferAttribute(a, 3)); this.g.push(q); return this;
  }
  caja(w, h, d, c, x, y, z, ry = 0) { return this.mete(new T.BoxGeometry(w, h, d), c, x, y, z, ry); }
  cil(r1, r2, h, c, x, y, z, n = 10) { return this.mete(new T.CylinderGeometry(r1, r2, h, n), c, x, y, z); }
  bola(r, c, x, y, z, d = 1) { return this.mete(new T.IcosahedronGeometry(r, d), c, x, y, z); }
  malla(o = {}) { if (!this.g.length) return new T.Group(); const m = new T.Mesh(mergeGeometries(this.g), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, ...o })); m.castShadow = m.receiveShadow = true; return m; }
}
const forma = (p) => new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z)));
const prisma = (p, alto) => new T.ExtrudeGeometry(forma(p), { depth: alto, bevelEnabled: false }).rotateX(-Math.PI / 2);
const dentro = (p, x, z) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, e] = p[j]; if ((b > z) !== (e > z) && x < ((c - a) * (z - b)) / (e - b) + a) d = !d; } return d; };
let semilla = 7; const azar = () => ((semilla = (semilla * 16807) % 2147483647) - 1) / 2147483646;

export function edificio(caja, geo, alTocar) {
  semilla = 7;
  const g = geo.m, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.08;
  caja.prepend(r.domElement);
  const es = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 2, 900);
  const VISTAS = { frente: [[-34, 60, 104], [16, 2, 0]], canchas: [[84, 40, 62], [30, 1, 1]], arriba: [[20, 158, 6], [20, 0, -4]] };
  const ct = new OrbitControls(cam, r.domElement);
  cam.position.set(...(VISTAS.inicio = [[52, 62, 104], [18, 2, -2]])[0]); ct.target.set(...VISTAS.inicio[1]);
  ct.enableDamping = !quieto; ct.maxPolarAngle = 1.42; ct.enablePan = false; ct.enableZoom = false;
  const cielo = new T.HemisphereLight(0xdcecf7, 0xa89a82, 1.75); es.add(cielo);
  const sol = new T.DirectionalLight(0xffeccb, 3); sol.position.set(-70, 90, 60); sol.castShadow = true;
  { const q = matchMedia('(max-width: 640px)').matches ? 2048 : 4096; sol.shadow.mapSize.set(q, q); } Object.assign(sol.shadow.camera, { left: -95, right: 105, top: 90, bottom: -90, near: 10, far: 300 }); sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.06; es.add(sol, sol.target);

  // ---------- piezas de jardín, calle y gente ----------
  const L = new Lote();
  const VERDES = [0x5f8f4a, 0x6f9c50, 0x4f7f45, 0x7fa85a];
  const arbol = (x, z, y = 0, s = 1) => {
    L.cil(0.14 * s, 0.24 * s, 2.4 * s, 0x6f5540, x, y + 1.2 * s, z, 7);
    const n = 5; for (let i = 0; i < n; i++) { const a = (i / n) * 6.28 + azar(), d = i ? 1.05 * s : 0; L.bola((1.15 + azar() * 0.55) * s, VERDES[(i + Math.floor(azar() * 4)) % 4], x + Math.cos(a) * d, y + (2.9 + azar() * 1.1) * s, z + Math.sin(a) * d); }
  };
  const palma = (x, z, y = 0, s = 1) => { L.cil(0.17, 0.27, 8 * s, 0x8a7156, x, y + 4 * s, z, 8); for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.28; L.mete(new T.ConeGeometry(0.34, 2.9, 4).translate(0, 1.45, 0), i % 2 ? 0x5f8f4a : 0x4f7f45, x, y + 8 * s, z, a, 1.15 + (i % 3) * 0.35); } };
  const arbusto = (x, z, y = 0, s = 0.7) => L.bola(s, VERDES[Math.floor(azar() * 4)], x, y + s * 0.55, z);
  const TONOS = [0xf4f5f5, 0x2f3841, 0xa9322d, 0xa7afb5, 0x3c5d80, 0xe7e3d8];
  const coche = (x, z, ry = 0, y = 0.06) => {
    const c = TONOS[Math.floor(azar() * 6)], P = new Lote();
    P.caja(1.82, 0.62, 4.35, c, 0, 0.68, 0).caja(1.6, 0.56, 2.3, 0x23313b, 0, 1.24, 0.15).caja(1.5, 0.07, 1.9, c, 0, 1.54, 0.2);
    for (const [a, b] of [[-0.86, 1.35], [0.86, 1.35], [-0.86, -1.35], [0.86, -1.35]]) P.mete(new T.CylinderGeometry(0.34, 0.34, 0.24, 12), 0x1d2226, a, 0.34, b, 0, 0, Math.PI / 2);
    const m = mergeGeometries(P.g), cl = m.attributes.color.clone(); L.mete(m, 0xffffff, x, y, z, ry); L.g.at(-1).setAttribute('color', cl);
  };
  // la gente se apunta aquí y la dibuja vida.js
  const quietos = [], gente = (x, z, y = 0.1) => quietos.push([x, z, y]);
  const focos = new Lote(), foco = (w, h, d, x, y, z) => focos.caja(w, h, d, 0xfff1cf, x, y, z);

  // ---------- suelo, calle y barrio ----------
  L.mete(new T.CylinderGeometry(128, 128, 0.4, 72), 0xe3dfd3, 14, -0.92, -4);
  // la calle sigue la foto aérea: orillas, eje, banquetas y coches estacionados vienen con la geometría
  const via = g.calle, corre = (l, dx) => l.map(([x, z]) => [x + dx, z]), rumbo = (z) => { const e = via.eje; let i = 1; while (i < e.length - 1 && e[i][1] < z) i++; const [p, q] = [e[i - 1], e[i]], k = (z - p[1]) / (q[1] - p[1]); return [p[0] + (q[0] - p[0]) * k, Math.atan2(q[0] - p[0], q[1] - p[1])]; };
  L.mete(prisma([...via.este, ...[...via.oeste].reverse()], 0.1), 0x858c91, 0, -0.62, 0);
  L.mete(prisma([...via.oeste, ...[...corre(via.oeste, -1.8)].reverse()], 0.16), 0xcbc6b9, 0, -0.66, 0).mete(prisma([...corre(via.este, 1.5), ...[...via.este].reverse()], 0.16), 0xcbc6b9, 0, -0.66, 0);
  for (let i = 0; i < 22; i++) { const z = -58 + (i / 22) * 114, [x, a] = rumbo(z); L.caja(0.16, 0.05, 2.4, 0xf1ead2, x, -0.49, z, a); }
  for (const [x, z] of via.estacionados) coche(x, z, rumbo(z)[1], -0.52);
  // barda de la fachada sobre Durango, con sus dos portones negros
  for (let i = 1; i < via.barda.length; i++) { const [a, b] = [via.barda[i - 1], via.barda[i]], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), ry = -Math.atan2(dz, dx), pt = i === 1 ? 1.8 : i === 5 ? 4.2 : 0; L.caja(l + 0.1, 2.9, 0.2, 0xc9c2b2, (a[0] + b[0]) / 2, 0.8, (a[1] + b[1]) / 2, ry); if (pt) L.caja(pt, 2.7, 0.3, 0x1d2226, (a[0] + b[0]) / 2, 0.75, (a[1] + b[1]) / 2, ry); }
  L.mete(prisma(g.predio, 0.5), 0xd6d2c6, 0, -0.5, 0);
  L.mete(prisma(g.estacionamiento, 0.06), 0x92999d);
  L.mete(prisma(g.patios, 0.06), 0xc9c4b6);
  const CASAS = [0xe9d9c3, 0xe7c9b0, 0xd9a48c, 0xf0ece2, 0xe6cf98, 0xdfe3e2];
  const casa = (x, z, w, d, h, ry) => { const c = CASAS[Math.floor(azar() * 6)]; L.caja(w, h, d, c, x, h / 2 - 0.7, z, ry).caja(w + 0.3, 0.25, d + 0.3, 0xd3cec2, x, h - 0.6, z, ry); if (azar() > 0.5) L.cil(0.6, 0.6, 1.2, 0x2f3841, x + w * 0.2, h + 0.1, z, 10); };
  for (let i = 0; i < 13; i++) casa(-8 + i * 7.1, -49.5 + i * 0.86, 6.3, 8, 4.4 + azar() * 2.6, -0.12);
  for (let i = 0; i < 10; i++) casa(87.5 - i * 3.1, -31 + i * 7.1, 9, 6.2, 2.6 + azar() * 1.4, -0.42);
  for (let i = 0; i < 5; i++) casa(-43 - i * 3.6, -30 + i * 11, 10, 9, 4 + azar() * 3, 0.18);
  L.caja(31, 0.5, 22, 0xcfd6d9, 45.5, -0.45, 42.5, -0.06); // la nave vecina se deja al ras para no tapar las canchas

  // ---------- loma: muro de contención, pasto y árboles ----------
  L.mete(prisma(g.loma, 2.7), 0xb9b4a6); L.mete(prisma(g.loma, 0.35), 0x86a765, 0, 2.7, 0);
  L.caja(13.6, 3, 6, 0xe9e6dd, 65, 4.5, -12.8, -0.07).caja(14, 0.25, 6.4, 0xffffff, 65, 6.1, -12.8, -0.07);
  [[45, -15.6, 1.2], [49, -17.4, 1.4], [53.5, -15.2, 1.15], [57, -19.5, 1.3], [61, -21, 1.1], [68, -24, 1.35], [72, -28, 1.2], [47, -25, 0.8], [55, -28.5, 0.9], [63, -29, 1]].forEach(([x, z, s]) => arbol(x, z, 3.05, s));
  for (let i = 0; i < 46; i++) { const x = 37 + azar() * 40, z = -35 + azar() * 24; if (dentro(g.loma, x, z) && !(x > 57 && z > -17)) arbusto(x, z, 3, 0.3 + azar() * 0.5); }

  // ---------- canchas ----------
  const caras = pintaCanchas(g.canchas), sc = new T.ShapeGeometry(forma(g.canchas)).rotateX(-Math.PI / 2);
  { const p = sc.attributes.position, uv = new Float32Array(p.count * 2), b = caras.bbox; for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - b[0]) / (b[2] - b[0]); uv[i * 2 + 1] = 1 - (p.getZ(i) - b[1]) / (b[3] - b[1]); } sc.setAttribute('uv', new T.BufferAttribute(uv, 2)); }
  const tex = (c) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const tBonita = tex(caras.bonita), tHoy = tex(caras.hoy), mCancha = new T.MeshStandardMaterial({ map: tBonita, roughness: 0.8 });
  const canchas = new T.Mesh(sc, mCancha); canchas.position.y = 0.1; canchas.receiveShadow = true; es.add(canchas);
  const D = new Lote(), tablero = (x, z, s, movil) => {
    // s: hacia dónde mira el tablero (+1 sur, −1 norte)
    if (movil) { D.caja(1, 0.35, 1.6, 0x23292e, x, 0.28, z - s * 1.5).cil(0.08, 0.08, 3.4, 0x23292e, x, 1.8, z - s * 1.2); D.caja(0.1, 0.1, 1.4, 0x23292e, x, 3.2, z - s * 0.7); }
    else {
      D.cil(0.09, 0.09, 3.3, 0xf4f5f5, x, 1.65, z - s * 1.9).caja(0.12, 0.12, 2, 0xf4f5f5, x, 3.2, z - s * 1);
      const zg = z - s * 2.3; D.caja(3, 0.1, 0.1, 0xffffff, x, 2.1, zg).caja(0.1, 2.1, 0.1, 0xffffff, x - 1.5, 1.05, zg).caja(0.1, 2.1, 0.1, 0xffffff, x + 1.5, 1.05, zg).caja(3, 0.06, 0.06, 0xdfe4e6, x, 1.2, zg - s * 0.9).caja(0.06, 1.2, 0.06, 0xdfe4e6, x - 1.5, 0.6, zg - s * 0.9).caja(0.06, 1.2, 0.06, 0xdfe4e6, x + 1.5, 0.6, zg - s * 0.9);
    }
    D.caja(1.8, 1.05, 0.06, 0xffffff, x, 3.45, z).caja(0.6, 0.45, 0.08, 0xb9512f, x, 3.3, z + s * 0.01).mete(new T.TorusGeometry(0.23, 0.025, 6, 18), 0xe4572e, x, 3.05, z + s * 0.33, 0, Math.PI / 2);
  };
  tablero(34.9, -7.8, 1); tablero(49.7, -6.3, 1); tablero(32.8, 17.7, -1); tablero(47.4, 19.1, -1); tablero(23.4, -10.6, 1, 1); tablero(20.5, 16.2, -1, 1);
  const deportes = D.malla(); deportes.position.y = 0.1; es.add(deportes);
  // árboles que ya rodean las canchas: orilla oriente y orilla sur
  [[61.6, -4.6, 1.1], [60.2, 2.6, 1], [61.6, 6.2, 1.25], [58, 7.4, 1], [60.9, 11.2, 1.35], [56.9, 15.4, 1.2], [57.7, 18.8, 1.4], [54.3, 22.6, 1.1], [24.2, 26.4, 1], [30.6, 25, 0.95], [36.3, 26.1, 1.1], [39, 26.2, 1], [45.5, 27.6, 0.95], [51.5, 27.2, 1]].forEach(([x, z, s]) => arbol(x, z, 0, s));
  palma(42.4, 28.2, 0, 1.05); palma(48.6, 28.4, 0, 0.95);
  for (let i = 0; i < 16; i++) arbusto(62.6 - i * 0.62 + azar(), -8 + i * 2.05, 0, 0.45 + azar() * 0.35);
  L.caja(0.35, 1.7, 33, 0xb5b0a3, 63.6, 0.8, 5.4, -0.33);
  // dos techitos con mesas al sur, bancas al oriente, luminarias
  for (const [x, z, w] of [[25.7, 23.8, 6], [41.4, 24.7, 5.8]]) { L.caja(w, 0.18, 3.6, 0xf6f5f0, x, 2.7, z, -0.06); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) L.cil(0.07, 0.07, 2.6, 0x5a4a3a, x + a * (w / 2 - 0.3), 1.35, z + b * 1.5, 6); for (const a of [-1.5, 1.5]) L.caja(1.7, 0.1, 0.75, 0xa9703f, x + a, 0.8, z).caja(1.7, 0.08, 0.3, 0xa9703f, x + a, 0.48, z - 0.75).caja(1.7, 0.08, 0.3, 0xa9703f, x + a, 0.48, z + 0.75).caja(0.3, 0.8, 0.3, 0x6f5540, x + a, 0.4, z); }
  for (const [x, z] of [[59.3, -2], [58.6, 4.8], [56.8, 10.4]]) L.caja(0.5, 0.1, 2, 0xa9703f, x, 0.52, z, -0.3).caja(0.4, 0.45, 0.2, 0x55606a, x, 0.25, z, -0.3);
  const postes = new Lote(), focosC = new Lote(); for (const [x, z] of [[41.5, -9], [41, 20], [27.8, -9.6], [57, -8]]) { postes.cil(0.07, 0.1, 7, 0x55606a, x, 3.5, z, 8).caja(1.5, 0.12, 0.4, 0x55606a, x, 7, z); focosC.caja(1.4, 0.05, 0.34, 0xfff1cf, x, 6.92, z); }
  const alumbrado = postes.malla(); es.add(alumbrado);
  for (let i = 0; i < 7; i++) gente(24.5 + i * 2.6 + azar(), 21.6 + azar() * 1.4);

  // ---------- juegos, patio y mesa de ping pong ----------
  L.caja(13.4, 0.08, 4.8, 0x4c9a4a, 31.7, 0.12, -14.4, -0.07);
  L.caja(1.8, 0.12, 1.8, 0xa9703f, 34.6, 1.6, -14.6); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) L.caja(0.14, 3, 0.14, 0x33485a, 34.6 + a * 0.8, 1.5, -14.6 + b * 0.8);
  L.mete(new T.ConeGeometry(1.6, 1, 4), 0xa9322d, 34.6, 3.5, -14.6, 0.785).mete(new T.BoxGeometry(3.2, 0.1, 0.8), 0x2b62b5, 32.4, 0.95, -14.6, 0, 0, 0.5);
  L.caja(3.4, 0.12, 0.12, 0x33485a, 28.6, 2.4, -14.4); for (const a of [-1.6, 1.6]) L.caja(0.12, 2.4, 0.12, 0x33485a, 28.6 + a, 1.2, -14.4); for (const a of [-0.7, 0.7]) L.caja(0.5, 0.06, 0.3, SOL, 28.6 + a, 0.6, -14.4).caja(0.03, 1.8, 0.03, 0x222222, 28.6 + a, 1.5, -14.4);
  L.caja(6.1, 0.16, 6.2, 0x9b5c44, 30.8, 2.9, -21.2, -0.07); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) L.cil(0.08, 0.08, 2.9, 0x6f3a2c, 30.8 + a * 2.7, 1.45, -21.2 + b * 2.7, 6);
  for (const b of [-1.6, 0.6]) L.caja(2, 0.1, 0.8, 0xf0ece2, 30.8, 0.8, -21.2 + b).caja(2, 0.08, 0.3, 0xb9512f, 30.8, 0.46, -21.9 + b).caja(2, 0.08, 0.3, 0xb9512f, 30.8, 0.46, -20.5 + b);
  L.caja(8.4, 3, 7.2, 0xdcd8cd, 14.2, 1.5, -26.8, -0.07).caja(8.8, 0.25, 7.6, 0xf3f2ec, 14.2, 3.1, -26.8, -0.07);
  // cuartos de un piso pegados al edificio, con sus extractores, y el pasillo con barda hacia las canchas
  L.caja(8, 3, 6.4, 0xdedad0, 6.4, 1.5, -20.9, -0.08).caja(8.3, 0.2, 6.7, 0xeeeeea, 6.4, 3.1, -20.9, -0.08).caja(7.6, 3.2, 6.4, 0xdedad0, 14.3, 1.6, -20.2, -0.08).caja(7.9, 0.2, 6.7, 0xf6f6f3, 14.3, 3.3, -20.2, -0.08);
  for (const z of [-21.2, -19.8]) L.cil(0.4, 0.4, 0.5, 0xc9ced0, 10.6, 3.6, z, 6);
  L.caja(0.2, 1.2, 9, 0xe9e6dd, 18.9, 0.6, -20.6, -0.05).caja(0.2, 1.2, 8, 0xe9e6dd, 22, 0.6, -21, -0.05).caja(3.1, 1.2, 0.2, 0xe9e6dd, 20.6, 0.6, -25, -0.05);
  // RLR · sin ping pong no hay campus
  for (const [x, z] of [[23.4, -21.6], [23.6, -26.2]]) { L.caja(2.74, 0.07, 1.52, 0x1d5c8f, x, 0.8, z).caja(2.74, 0.075, 0.04, 0xffffff, x, 0.801, z).caja(0.04, 0.16, 1.72, 0xffffff, x, 0.92, z); for (const a of [-1, 1]) L.caja(0.08, 0.76, 1.2, 0x39424c, x + a, 0.4, z); }
  arbol(20.2, -33, 0, 1); arbol(27.6, -32.2, 0, 1.1); arbol(33, -28.2, 0, 0.9); palma(9, -36, 0, 0.75);
  // malla verde entre el edificio y las canchas, y alrededor de los juegos
  const malla = new Lote(), reja = (x1, z1, x2, z2, h = 2.1) => { const dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz), a = -Math.atan2(dz, dx); malla.caja(l, h, 0.05, 0x2f6d58, (x1 + x2) / 2, h / 2 + 0.1, (z1 + z2) / 2, a); for (let i = 0; i <= l / 3; i++) L.cil(0.04, 0.04, h + 0.15, 0xaab2b6, x1 + (dx * i * 3) / l, h / 2 + 0.1, z1 + (dz * i * 3) / l, 5); };
  reja(24.6, -11.9, 38.6, -11.1); reja(38.6, -11.1, 39, -16.4);
  const mm = malla.malla({ transparent: true, opacity: 0.62, depthWrite: false }); mm.castShadow = false; es.add(mm);
  // barda y reja al frente
  const barra = (x1, z1, x2, z2) => { const dx = x2 - x1, dz = z2 - z1, l = Math.hypot(dx, dz), a = -Math.atan2(dz, dx); L.caja(l, 0.08, 0.08, 0x23292e, (x1 + x2) / 2, 1.9, (z1 + z2) / 2, a).caja(l, 0.08, 0.08, 0x23292e, (x1 + x2) / 2, 0.35, (z1 + z2) / 2, a); for (let i = 0; i <= l / 0.45; i++) L.caja(0.05, 2, 0.05, 0x23292e, x1 + (dx * i * 0.45) / l, 1.05, z1 + (dz * i * 0.45) / l); };
  barra(-32.4, 18.4, -36.4, 32); L.caja(0.3, 2, 12.5, 0xbdb8aa, 20.6, 1, 34.2, 0.38); L.caja(41, 1.5, 0.3, 0xbdb8aa, -1, 0.75, 39.8, -0.09);
  // dos filas espalda con espalda y dos coches al oriente, como en la foto aérea
  for (let i = 0; i < 20; i++) { const f = i < 10 ? 0 : 1, k = i % 10, x = -16.3 + k * 2.74, z = 24.3 + f * 5.1 + k * 0.24; if (i !== 6 && i !== 13) coche(x, z, -0.08 + f * Math.PI); L.caja(0.1, 0.02, 4.8, 0xf6f4ea, x - 1.37, 0.08, z - 0.1, -0.08); if (k === 9) L.caja(0.1, 0.02, 4.8, 0xf6f4ea, x + 1.37, 0.08, z + 0.1, -0.08); }
  coche(13.2, 30.8, -0.08); coche(17, 30.9, -0.04);
  // jardinera de la entrada y media luna verde frente a la fachada
  L.caja(2.6, 0.9, 6.2, 0xbdb8aa, -28.1, 0.45, 28.7, -0.12).caja(2.1, 0.1, 5.7, 0x7a6a52, -28.1, 0.92, 28.7, -0.12); for (const z of [26.8, 28.6, 30.4]) arbusto(-28.1, z, 0.9, 0.7);
  L.mete(new T.CylinderGeometry(4.1, 4.1, 0.35, 24, 1, false, -Math.PI / 2, Math.PI).scale(1, 1, 0.55), 0xb9512f, 7.7, 0.18, 17.9, -0.08).mete(new T.CylinderGeometry(3.8, 3.8, 0.4, 24, 1, false, -Math.PI / 2, Math.PI).scale(1, 1, 0.55), 0x5f8f4a, 7.7, 0.2, 17.9, -0.08);
  [[-26, 19.8], [-19, 20.4], [-11, 20.8]].forEach(([x, z]) => { L.caja(3, 0.35, 1.1, 0xb9512f, x, 0.2, z, -0.08); arbusto(x - 0.8, z, 0.3, 0.55); arbusto(x + 0.7, z, 0.3, 0.6); });
  arbol(-28.1, 28.7, 0.9, 0.7); arbol(16.6, 24.4, 0, 0.85);
  for (let i = 0; i < 6; i++) gente(-9 + i * 2.2 + azar(), 20.2 + azar());

  // ---------- detalles: faroles, paso de peatones, bicis, botes, parada, bandera y anuncio ----------
  for (const [x, z] of [[-27, 22.5], [-15, 29.2], [0, 30], [14.6, 31], [8, -33.5], [30, -30.8], [-25, -44], [-37, -10], [-46.7, 24], [-55, 46]]) { L.cil(0.05, 0.08, 4.4, 0x39424c, x, 2.2, z, 8).caja(0.9, 0.08, 0.26, 0x39424c, x + 0.35, 4.4, z); foco(0.6, 0.05, 0.2, x + 0.45, 4.34, z); }
  for (let i = 0; i < 9; i++) L.caja(0.55, 0.04, 3.2, 0xf6f4ea, -44.2 + i * 1.02, -0.49, 20.4 + i * 0.36, -0.36);
  for (let i = 0; i < 7; i++) { const x = 19.4 + i * 0.75, z = 27.6 + i * 0.06; L.mete(new T.TorusGeometry(0.32, 0.03, 5, 14), 0x23292e, x, 0.38, z, Math.PI / 2).mete(new T.TorusGeometry(0.32, 0.03, 5, 14), 0x23292e, x, 0.38, z + 1, Math.PI / 2).caja(0.05, 0.05, 1, [0xb9512f, 0x1d6b80, SOL][i % 3], x, 0.66, z + 0.5).caja(0.05, 0.4, 0.05, 0x55606a, x, 0.8, z + 0.95).caja(0.42, 0.05, 0.05, 0x55606a, x, 0.98, z + 0.95); }
  L.caja(6, 0.06, 0.06, 0x8b9499, 21.6, 0.72, 28.3);
  for (const [x, z] of [[17.4, 25.4], [30.6, 21.8], [57.6, 0.4], [29.6, -27.4], [-24.6, 18.4], [13.2, 20.6]]) L.cil(0.24, 0.2, 0.85, 0x1d6b80, x, 0.5, z, 10).cil(0.26, 0.26, 0.09, 0x23292e, x, 0.96, z, 10);
  for (const [x, z] of [[-20.4, 17.9], [-8, 18.8], [3.6, 19.8], [22, 24.6]]) L.caja(2.2, 0.1, 0.55, 0xa9703f, x, 0.52, z, -0.08).caja(0.2, 0.45, 0.45, 0x55606a, x - 0.8, 0.25, z, -0.08).caja(0.2, 0.45, 0.45, 0x55606a, x + 0.8, 0.25, z, -0.08);
  L.cil(0.07, 0.11, 11.4, 0xdfe4e6, -23.4, 5.7, 21.6, 10).bola(0.14, SOL, -23.4, 11.45, 21.6);
  L.caja(4.6, 0.12, 1.7, 0x1b5c70, -41.7, 2, 9.2, 1.3).caja(4.2, 1.7, 0.06, 0x8fb9c4, -42.4, 0.9, 9, 1.3).caja(3.4, 0.1, 0.5, 0xa9703f, -42, 0, 9.1, 1.3); // parada del transporte
  L.caja(0.5, 3.6, 2.2, 0x0d2b3e, -31.4, 1.8, 17.6, -0.3).caja(0.56, 0.5, 2.24, SOL, -31.4, 3.1, 17.6, -0.3);
  for (const [x, z, s] of [[-28.4, -30, 0.75], [-36.4, -9, 0.8], [-44, 17, 0.8], [-50.2, 34, 0.85]]) arbol(x - 1.6, z, -0.5, s);
  [[-22, 19.4], [-21.3, 19.1], [1.4, 21.2], [2.1, 21.6], [28, 21.6], [44.5, 21.8], [59.8, -2.2], [57.4, 11]].forEach(([x, z]) => gente(x, z));

  // ---------- edificio ----------
  const C = g.edificio, orden = C.map((p, i) => [p, C[(i + 1) % C.length]]);
  const ESTILO = ['barro', 'cinta', 'cinta', 'cinta', 'cortina', 'mixto', 'barro', 'barro', 'barro'];
  const th = 0.083, ct2 = Math.cos(th), st2 = Math.sin(th), loc = ([ox, oz], u, v) => [ox + u * ct2 - v * st2, oz + u * st2 + v * ct2];
  // salones: dos zonas (cuerpo principal y ala norte), aulas de 7.1 × 6 m
  const cuartos = [];
  { const o = g.origen, w = C[0]; for (const v of [0.5, 9.1, 15.1, 23.7]) for (let c = 0; c < 6; c++) cuartos.push([...loc(o, 0.7 + 7.15 * c + 3.55, v + 3), v, c]); for (let c = 0; c < 4; c++) for (const u of [0.5, 10]) cuartos.push([...loc(w, u + 3.4, 0.7 + 6 * c + 3), -1, c]); }
  const aulas = cuartos.filter(([x, z]) => [[-3.3, -2.8], [3.3, -2.8], [-3.3, 2.8], [3.3, 2.8]].every(([a, b]) => dentro(C, ...loc([x, z], a, b))));
  const pisos = [], vidrio = new T.MeshStandardMaterial({ color: 0x3a9bb0, roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.86 });
  const muros = (gr, k) => {
    const W = new Lote(), G = new Lote(), F = new Lote();
    W.mete(prisma(C, 0.3), 0xffffff);
    orden.forEach(([a, b], e) => {
      const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), ry = -Math.atan2(dz, dx), est = ESTILO[e];
      const nx = dz / l, nz = -dx / l, f = dentro(C, (a[0] + b[0]) / 2 + nx * 0.6, (a[1] + b[1]) / 2 + nz * 0.6) ? -1 : 1, en = (t, fu = 0) => [a[0] + dx * t + nx * f * fu, a[1] + dz * t + nz * f * fu];
      const n = Math.max(1, Math.round(l / 2.9)), paso = l / n;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, s = est === 'mixto' ? (i < n * 0.32 ? 'cortina' : 'cinta') : est, [x, z] = en(t);
        if (s === 'cortina') { G.caja(paso - 0.1, H - 0.5, 0.12, 0xffffff, ...[x, 0.3 + (H - 0.5) / 2, z], ry); F.caja(0.09, H - 0.4, 0.2, 0xdfe6e8, ...((q) => [q[0], H / 2, q[1]])(en(i / n, 0.05)), ry).caja(paso, 0.07, 0.18, 0xdfe6e8, ...((q) => [q[0], 1.25, q[1]])(en(t, 0.05)), ry); }
        else { W.caja(paso, 1, 0.28, 0xffffff, x, 0.8, z, ry).caja(paso, 0.75, 0.28, 0xffffff, x, H - 0.38, z, ry); G.caja(paso - 0.12, H - 2.05, 0.1, 0xffffff, x, 1.3 + (H - 2.05) / 2, z, ry); F.caja(0.13, H - 2, 0.24, 0xdfe6e8, ...((q) => [q[0], 1.3 + (H - 2.05) / 2, q[1]])(en(i / n)), ry); if (s === 'barro') F.caja(paso, 0.95, 0.12, 0xb9512f, ...((q) => [q[0], 0.78, q[1]])(en(t, 0.2)), ry).caja(paso, 0.72, 0.12, 0xb9512f, ...((q) => [q[0], H - 0.37, q[1]])(en(t, 0.2)), ry); }
      }
      const [mx, mz] = en(0.5, 0.18);
      if (est === 'cortina' && k === 3) F.caja(l + 1.6, 1.15, 1.5, 0xb9512f, ...((q) => [q[0], 0.35, q[1]])(en(0.5, 0.7)), ry);
      else F.caja(l + 0.4, 0.28, 0.5, 0xeceeed, mx, 0.12, mz, ry);
      if (e === 5 || e === 3) for (let i = 0; i < 3; i++) { const [x, z] = en(e === 5 ? 0.38 + i * 0.05 : 0.62 + i * 0.08, 0.55); F.caja(1.1, 0.8, 0.5, 0xf1f2f1, x, H - 0.75, z, ry).caja(0.6, 0.6, 0.52, 0xb7bec1, x, H - 0.75, z, ry); }
    });
    // interior: muros de salón, pizarrón, bancas
    const mesas = []; aulas.forEach(([x, z, v, c], i) => {
      const q = (a, b) => loc([x, z], a, b), tab = 0xf0eee8, lab = i === 8 || i === 9, bib = i === 15;
      for (const [a, b, w, d] of [[-3.55, 0, 0.12, 6], [3.55, 0, 0.12, 6], [0, -3, 7.1, 0.12], [0, 3, 7.1, 0.12]]) { const [X, Z] = q(a, b); F.caja(w, 2.5, d, tab, X, 1.55, Z, -th); }
      const [px, pz] = q(-3.42, 0); F.caja(0.06, 1.2, 3, lab ? 0xb9512f : 0x1d6b80, px, 1.9, pz, -th);
      if (lab) for (const b of [-1.7, 0, 1.7]) { const [X, Z] = q(0.5, b); F.caja(4.6, 0.85, 0.8, 0x8fa9b3, X, 0.72, Z, -th); }
      else if (bib) for (let b = -2.2; b <= 2.3; b += 1.1) { const [X, Z] = q(0.4, b); F.caja(4.8, 1.9, 0.4, 0xa9703f, X, 1.25, Z, -th); }
      else for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) mesas.push(q(-1.9 + a * 0.98, -2 + b * 1.34));
    });
    const im = new T.InstancedMesh(new T.BoxGeometry(0.55, 0.72, 0.6), new T.MeshStandardMaterial({ color: 0xc79a63, roughness: 0.8 }), mesas.length), M = new T.Matrix4(); mesas.forEach(([x, z], i) => im.setMatrixAt(i, M.makeRotationY(-th).setPosition(x, 0.66, z)));
    const sen = mesas.filter(() => azar() > 0.28), cu = new T.InstancedMesh(new T.CapsuleGeometry(0.17, 0.34, 2, 7), new T.MeshStandardMaterial({ roughness: 0.85 }), sen.length), ca = new T.InstancedMesh(new T.IcosahedronGeometry(0.13, 1), new T.MeshStandardMaterial({ color: 0x4a3226 }), sen.length), kc = new T.Color(), TR = [0x1d6b80, 0xb9512f, 0xf0ece2, 0x33485a, 0xe0a63a, 0x5f8f4a, 0x7d5a8c]; sen.forEach(([x, z], i) => { const [X, Z] = loc([x, z], 0.52, 0); cu.setMatrixAt(i, M.makeTranslation(X, 1, Z)); ca.setMatrixAt(i, M.makeTranslation(X, 1.46, Z)); cu.setColorAt(i, kc.set(TR[i % 7])); }); const dent = new T.Group(); dent.add(cu, ca); dent.visible = false; gr.add(dent); gr.userData.dentro = dent;
    const w = W.malla({ color: 0xe2e4e2 }), gl = G.malla(); gl.material = vidrio.clone(); gr.userData.vid = gl.material; gl.castShadow = false; gr.add(w, gl, F.malla(), im); gr.userData.mat = w.material;
  };
  const pb = new T.Group(), P = new Lote(); pb.userData = { id: 'pb', y: 0 };
  P.mete(prisma(C, 0.1), 0x7b8287, 0, 0.02, 0);
  for (let x = -26; x < 20; x += 7.2) for (let z = -42; z < 19; z += 7.2) if (dentro(C, x, z)) P.caja(0.45, H - 0.1, 0.45, 0xd6d2c6, x, H / 2, z).cil(0.36, 0.36, 1.1, SOL, x, 0.6, z, 10).cil(0.37, 0.37, 0.18, 0x23292e, x, 0.5, z, 10).cil(0.37, 0.37, 0.18, 0x23292e, x, 0.9, z, 10);
  const cabe = (x, z) => [[-1.25, -2.5], [1.25, -2.5], [-1.25, 2.5], [1.25, 2.5]].every(([a, b]) => dentro(C, x + a, z + b)); let bajo = 0;
  for (let c = -26; c < 20; c += 7.2) for (const u of [2.3, 4.9]) for (const z of [-37.8, -26.8, -14.8, -3.8, 1.2, 12.2]) if (cabe(c + u, z)) { bajo++; P.caja(0.08, 0.02, 4.8, 0xf6f4ea, c + u + (u < 3 ? -1.25 : 1.25), 0.13, z); if (azar() > 0.3) coche(c + u, z, azar() > 0.5 ? 0 : Math.PI, 0.12); }
  orden.forEach(([a, b], e) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); if (e === 4) return; if (e === 3) return void P.caja(l, 2.2, 0.06, 0x2f6d58, (a[0] + b[0]) / 2, 1.2, (a[1] + b[1]) / 2, -Math.atan2(dz, dx)); P.caja(l, H, 0.28, 0xc4c1b7, (a[0] + b[0]) / 2, H / 2, (a[1] + b[1]) / 2, -Math.atan2(dz, dx)); });
  pb.add(P.malla()); pb.userData.mat = new T.MeshStandardMaterial(); es.add(pb); pisos.push(pb);
  for (let k = 1; k <= 3; k++) { const gr = new T.Group(); gr.userData = { id: 'p' + k, y: k * H }; muros(gr, k); es.add(gr); pisos.push(gr); }
  // azotea: gimnasio, terraza, equipos
  const az = new T.Group(), A = new Lote(), AG = new Lote(); az.userData = { id: 'gym', y: 4 * H };
  A.mete(prisma(C, 0.3), 0xd9d7cf);
  orden.forEach(([a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); A.caja(l + 0.3, 1, 0.3, 0xeceeed, (a[0] + b[0]) / 2, 0.75, (a[1] + b[1]) / 2, -Math.atan2(dz, dx)); });
  { const [a, b, c, d] = g.gimnasio, l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = Math.hypot(d[0] - a[0], d[1] - a[1]) / 2, s = new T.Shape([[-w, 0], [w, 0], [w, 3.2], [0, 3.9], [-w, 3.2]].map(([x, y]) => new T.Vector2(x, y))); AG.mete(new T.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }).translate(0, 0, -l / 2).rotateY(Math.PI / 2), 0xffffff, (a[0] + c[0]) / 2, 0.3, (a[1] + c[1]) / 2, -th); } const mg = AG.malla({ color: 0xeef0ee }); az.userData.mat = mg.material;
  { const [a, b, c, d] = g.gimnasio; const cx = (a[0] + c[0]) / 2, cz = (a[1] + c[1]) / 2; for (let i = -6; i <= 6; i++) for (const s of [-1, 1]) { const [x, z] = loc([cx, cz], i * 2, s * 4.3); A.mete(new T.BoxGeometry(0.18, 0.12, 8.6), 0xffffff, x, 3.88, z, -th, s * 0.08); } for (let i = -5; i <= 5; i++) A.caja(1.9, 1.3, 0.1, 0x3a9bb0, cx + i * 2.3 - 0.8, 2, cz + 8.72 + i * 0.2, -th); }
  A.caja(6, 0.12, 17.5, 0xa9703f, 12.6, 0.36, 3.6, -th); for (const z of [-3.6, 0.6, 4.8, 9]) { A.caja(1, 0.55, 1, 0xb9512f, 14.6 - z * 0.08, 0.65, z).bola(0.7, 0x6f9c50, 14.6 - z * 0.08, 1.4, z).cil(0.7, 0.7, 0.06, 0xf6f5f0, 12 - z * 0.08, 1.1, z + 1.6, 14).cil(0.05, 0.05, 0.75, 0x55606a, 12 - z * 0.08, 0.72, z + 1.6, 6).mete(new T.ConeGeometry(1.35, 0.5, 8), z > 2 ? SOL : 0xf6f5f0, 12 - z * 0.08, 2.9, z + 1.6).cil(0.04, 0.04, 2.2, 0x55606a, 12 - z * 0.08, 1.7, z + 1.6, 6); }
  for (const [x, z] of [[-9, -36], [-5, -36.4], [-9.6, -30], [-20, -14], [-14, -14.6], [-21, 9]]) A.caja(2, 1.2, 1.4, 0xe3e6e6, x, 0.95, z, -th).cil(0.5, 0.5, 0.1, 0x55606a, x, 1.6, z, 14);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const [x, z] = loc([-11.6, -26.8], i * 3.1, j * 2.2); A.mete(new T.BoxGeometry(2.8, 0.08, 1.7), 0x17324a, x, 0.95, z, -th, 0.32).caja(2.7, 0.35, 0.08, 0xaab2b6, x, 0.55, z - 0.6, -th); }
  A.caja(5.4, 2.5, 2.2, 0xf3f2ec, 12.9, 1.6, -7.4, -th).caja(5, 1, 0.1, 0x23313b, 12.8, 1.9, -6.28, -th).caja(6, 0.14, 3.6, 0xb9512f, 12.9, 2.95, -6.9, -th).caja(5, 0.12, 0.5, 0xa9703f, 12.8, 1.35, -6.05, -th);
  for (let i = 0; i < 7; i++) A.caja(0.1, 0.1, 5.6, 0xa9703f, 10.2 + i * 0.8, 3.2, 8.4 + i * 0.07, -th); for (const [x, z] of [[10.4, 5.8], [15, 6.2], [10, 11], [14.6, 11.4]]) A.caja(0.14, 2.9, 0.14, 0xa9703f, x, 1.75, z, -th);
  az.add(A.malla(), mg); es.add(az); pisos.push(az);
  // anuncio sobre la franja de la fachada
  { const c = document.createElement('canvas'); c.width = 2048; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#fff8e8'; x.font = '600 66px Marcellus, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('UNIVERSIDAD ESPÍRITU INGENIUM', 1024, 52, 1900); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    const [a, b] = orden[4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l, f = nz > 0 ? 1 : -1, m = new T.Mesh(new T.PlaneGeometry(24, 1.12), new T.MeshStandardMaterial({ map: tx, transparent: true, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.25 })); m.position.set((a[0] + b[0]) / 2 + nx * f * 1.5, 0.35, (a[1] + b[1]) / 2 + nz * f * 1.5); m.rotation.y = -Math.atan2(dz * Math.sign(dx), Math.abs(dx)); pisos[3].add(m); }
  // torre redonda de la esquina
  const Q = new Lote(); Q.cil(2.5, 2.5, 4 * H + 1.4, 0xe7e6e0, -18.1, 2 * H + 0.5, -22.5, 32).cil(2.7, 2.7, 0.4, 0xf3f2ec, -18.1, 4 * H + 1.3, -22.5, 32).cil(2.3, 2.3, 0.44, 0xb9512f, -18.1, 4 * H + 1.32, -22.5, 32); for (let k = 1; k < 4; k++) Q.cil(2.56, 2.56, 1.3, 0x3a9bb0, -18.1, k * H + 2, -22.5, 32); const torre = Q.malla(); es.add(torre);
  // escalera del edificio a las canchas
  for (let i = 0; i < 13; i++) L.caja(1.7, 0.28 * (13 - i), 0.42, 0xc9c5b8, 17.2 - i * 0.03, 0.14 * (13 - i), 9.6 + i * 0.42, -th);

  // ---------- edificio nuevo posible ----------
  const nuevo = new T.Group(), N = new Lote(), NG = new Lote(), nb = g.nuevo;
  for (let k = 0; k <= geo.nuevoPisos; k++) N.mete(prisma(nb, 0.35), 0xf7f7f3, 0, k * H, 0);
  for (let k = 0; k < geo.nuevoPisos; k++) NG.mete(prisma(nb.map(([x, z]) => { const cx = nb.reduce((a, q) => a + q[0], 0) / 4, cz = nb.reduce((a, q) => a + q[1], 0) / 4; return [cx + (x - cx) * 0.965, cz + (z - cz) * 0.965]; }), H - 0.35), 0xffffff, 0, k * H + 0.35, 0);
  nb.forEach((a, e) => { const b = nb[(e + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = Math.round(l / 2.4); for (let i = 0; i <= n; i++) N.caja(0.14, geo.nuevoPisos * H, 0.5, i % 4 ? 0xf7f7f3 : 0xb9512f, a[0] + (dx * i) / n, (geo.nuevoPisos * H) / 2, a[1] + (dz * i) / n, -Math.atan2(dz, dx)); });
  for (let i = 0; i < 9; i++) N.bola(0.9 + azar() * 0.4, VERDES[i % 4], 24 + i * 3.4, geo.nuevoPisos * H + 1.1, -4 + (i % 3) * 6);
  const ng = NG.malla({ color: 0x55b3c6, transparent: true, opacity: 0.6, roughness: 0.1, metalness: 0.3 }); ng.castShadow = false; nuevo.add(N.malla(), ng); nuevo.visible = false; es.add(nuevo);
  es.add(L.malla());
  const brillo = focos.malla({ emissive: 0xffd48a, emissiveIntensity: 0.15 }); brillo.castShadow = false; es.add(brillo); const brilloC = focosC.malla(); brilloC.material = brillo.material; brilloC.castShadow = false; es.add(brilloC);
  const luces = [[41.5, 6.6, -5, 260], [41, 6.6, 17, 260], [24, 6.4, 3, 170], [-6, 5, 27, 240], [20, 5, -26, 170]].map(([x, y, z, i]) => { const l = new T.PointLight(0xffd9a0, 0, 46, 1.7); l.position.set(x, y, z); l.userData.i = i; es.add(l); return l; });

  // ---------- lo que se mueve ----------
  let oscuro = false; const luz = () => luces.forEach((l, i) => (l.intensity = oscuro && !(nuevo.visible && i < 3) ? l.userData.i : 0));
  const V = vida({ quietos, H, tapado: (x, z) => dentro(nb, x, z), canchas: [[33.9, 5, 13.2, 27.6, 7], [48.5, 6.4, 13.2, 27.6, 8], [22, 2.6, 8, 28, 5]], mesas: [[23.4, -21.6], [23.6, -26.2]], pasillos: [[loc(g.origen, 1, 7.8), loc(g.origen, 41, 7.8)], [loc(g.origen, 1, 22.4), loc(g.origen, 41, 22.4)]], calle: via.eje, banqueta: corre(via.oeste, -0.9) });
  es.add(V.g); let andando = !quieto, reloj = 3, ultimo = 0;

  // ---------- etiquetas y cuadro ----------
  const boton = (cl) => { const d = document.createElement(alTocar && !cl ? 'button' : 'span'); d.className = 'etq ' + cl; caja.append(d); return d; };
  const etq = pisos.map((p) => { const d = boton(''); d.dataset.piso = p.userData.id; d.onclick = () => alTocar?.(p.userData.id); return d; });
  const sitios = (geo.sitios || []).map(([t, x, y, z]) => { const d = boton('sitio'); d.textContent = t; return { d, p: V3(x, y, z) }; });
  const v = V3(); let abre = 0, meta = 0, pedir = true, visible = true, vuelo = null, lejos = 1;
  const sombra = () => { r.shadowMap.needsUpdate = true; pedir = true; }; sombra();
  const pinta = () => { const w = caja.clientWidth, h = caja.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 560 ? 50 : 34; cam.updateProjectionMatrix(); const antes = lejos; lejos = Math.max(1, 0.5 / (Math.tan((cam.fov * Math.PI) / 360) * cam.aspect)); if (!vuelo) cam.position.sub(ct.target).multiplyScalar(lejos / antes).add(ct.target); pedir = true; };
  new ResizeObserver(pinta).observe(caja); pinta();
  ct.addEventListener('change', () => (pedir = true)); ct.addEventListener('start', () => (vuelo = null));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; pedir = true; }).observe(caja);
  const vuela = (p, t) => { if (quieto) { cam.position.copy(p); ct.target.copy(t); pedir = true; } else vuelo = { p, t }; };
  const aleja = (p, t) => V3(...p).sub(V3(...t)).multiplyScalar(lejos).add(V3(...t));
  r.setAnimationLoop((ms) => {
    if (!visible) { ultimo = ms; return; }
    const dt = ms - ultimo; if (dt < 26 && !vuelo) { ct.update(); if (!pedir) return; }
    if (dt >= 26) { ultimo = ms; if (andando) { reloj += Math.min(dt, 80) / 1000; pedir = true; } }
    if (Math.abs(meta - abre) > 0.002) { abre = quieto ? meta : abre + (meta - abre) * 0.11; sombra(); }
    if (vuelo) { cam.position.lerp(vuelo.p, 0.09); ct.target.lerp(vuelo.t, 0.09); pedir = true; if (cam.position.distanceTo(vuelo.p) < 0.3) vuelo = null; }
    ct.update(); if (!pedir) return; pedir = false;
    pisos.forEach((p, k) => { p.position.y = p.userData.y + abre * k * 8.5; });
    torre.visible = abre < 0.03; pisos.forEach((p) => p.userData.dentro && (p.userData.dentro.visible = abre > 0.03)); V.paso(reloj, pisos.map((p) => p.position.y), abre); sol.castShadow = abre < 0.25;
    r.render(es, cam);
    const w = caja.clientWidth, h = caja.clientHeight, chico = w < 560, lado = (cam.position.y - ct.target.y) / cam.position.distanceTo(ct.target) < 0.94 && (!chico || meta > 0); let antes = -99;
    [...pisos.keys()].reverse().forEach((k) => { const p = pisos[k]; etq[k].hidden = !lado || !etq[k].title; if (etq[k].hidden) return; const txt = chico ? etq[k].title.split(',')[0] : etq[k].title; if (etq[k].textContent !== txt) etq[k].textContent = txt; v.set(-27, p.position.y + (k === 4 ? 2.2 : H / 2), 14).project(cam); const y = Math.max(((1 - v.y) / 2) * h, antes + 30); antes = y; const an = etq[k].offsetWidth; etq[k].style.transform = `translate(${Math.max(8, Math.min(w - an - 8, ((v.x + 1) / 2) * w - an * 0.75))}px,${y - 13}px)`; });
    const cajas = etq.filter((d) => !d.hidden).map((d) => { const [a, b] = d.style.transform.match(/-?[\d.]+/g).map(Number); return [a, b, a + d.offsetWidth, b + d.offsetHeight]; });
    sitios.forEach(({ d, p }) => { v.copy(p).project(cam); const x = ((v.x + 1) / 2) * w, y = ((1 - v.y) / 2) * h; d.hidden = w < 640 || abre > 0.05 || (nuevo.visible && !/Estac/.test(d.textContent)) || x < 0 || x > w || y < 10 || y > h - 60; if (d.hidden) return; const an = d.offsetWidth, al = d.offsetHeight, X = Math.max(8, Math.min(w - an - 8, x - an / 2)); let Y = y - 12; for (let i = 0; i < 4 && cajas.some((c) => X < c[2] + 4 && X + an > c[0] - 4 && Y < c[3] + 3 && Y + al > c[1] - 3); i++) Y -= al + 5; cajas.push([X, Y, X + an, Y + al]); d.style.transform = `translate(${X}px,${Y}px)`; });
  });
  return {
    etiquetas(t) { etq.forEach((d) => { d.title = t[d.dataset.piso] || ''; }); pedir = true; },
    escenario({ usa, nuevo: n }) { pisos.forEach((p) => { const on = usa.includes(p.userData.id); p.userData.vid?.color.set(on ? 0xe9b548 : 0x3a9bb0); p.userData.mat.color.set(on ? SOL : p.userData.id === 'gym' ? 0xeef0ee : 0xe2e4e2); }); etq.forEach((d) => d.classList.toggle('on', usa.includes(d.dataset.piso))); nuevo.visible = !!n; deportes.visible = alumbrado.visible = brilloC.visible = !n; V.sinCanchas?.(!!n); luz(); sombra(); },
    separar(si) { meta = si ? 1 : 0; const t = V3(si ? 2 : 18, si ? 24 : 2, -2); vuela(aleja(si ? [30, 74, 118] : VISTAS.inicio[0], t.toArray()), t); },
    canchas(hoy) { mCancha.map = hoy ? tHoy : tBonita; pedir = true; },
    noche(si) { caja.classList.toggle('noche', si); cielo.intensity = si ? 0.42 : 1.75; cielo.color.set(si ? 0x7f9cc4 : 0xdcecf7); sol.intensity = si ? 0.32 : 3; sol.color.set(si ? 0x9db7ff : 0xffeccb); oscuro = si; luz(); brillo.material.emissiveIntensity = si ? 3 : 0.15; pisos.forEach((p) => { if (p.userData.vid) { p.userData.vid.emissive.set(0xffb95e); p.userData.vid.emissiveIntensity = si ? 0.75 : 0; } }); V.noche(si); sombra(); },
    mover(si) { andando = si; pedir = true; },
    gente: V.cuantos,
    vista(n) { const [p, t] = VISTAS[n]; vuela(aleja(p, t), V3(...t)); },
    girar(a) { const o = cam.position.clone().sub(ct.target).applyAxisAngle(V3(0, 1, 0), a); vuela(ct.target.clone().add(o), ct.target.clone()); },
    acercar(k) { const o = cam.position.clone().sub(ct.target); o.setLength(Math.max(34, Math.min(230, o.length() * k))); vuela(ct.target.clone().add(o), ct.target.clone()); },
    aulas: aulas.length, bajo,
  };
}
