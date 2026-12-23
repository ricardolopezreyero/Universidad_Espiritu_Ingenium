// RLR · edificio y predio en 3D, a partir de la geometría que entrega el servidor. Ricardo López Reyero
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { pintaCanchas, practica } from './canchas.js';
import { vida } from './vida.js';
import { Lote, TIPO } from './lote.js';
import { materiales } from './materiales.js';
import { ambiente } from './ambiente.js';
import { vidrios, Vidriera, tramo, desgaste, estacionamiento } from './fachada.js';
import { vegetacion } from './vegetacion.js';
import { autos } from './autos.js';
import { barrio } from './barrio.js';
import * as U from './mobiliario.js';
const _RLR = 'Ricardo López Reyero';
const { LISO, CONCRETO, ESTUCO, ASFALTO, PASTO, MADERA, LAMINA, METAL, BLOCK, TIERRA, PANEL, LOSETA } = TIPO;
const H = 3.7, SOL = 0xf2b134;
const V3 = (x, y, z) => new T.Vector3(x, y, z);
const forma = (p) => new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z)));
const prisma = (p, alto) => new T.ExtrudeGeometry(forma(p), { depth: alto, bevelEnabled: false }).rotateX(-Math.PI / 2);
const dentro = (p, x, z) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, e] = p[j]; if ((b > z) !== (e > z) && x < ((c - a) * (z - b)) / (e - b) + a) d = !d; } return d; };
let semilla = 7; const azar = () => ((semilla = (semilla * 16807) % 2147483647) - 1) / 2147483646;

export function edificio(caja, geo, alTocar) {
  semilla = 7;
  const g = geo.m, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // calidad: 2 en computadora y tableta, 1 en celular; el bucle la ajusta si el equipo no da
  const nivel = matchMedia('(max-width: 640px)').matches || (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600) ? 1 : 2;
  const r = new T.WebGLRenderer({ antialias: nivel === 1, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.autoUpdate = false;
  caja.prepend(r.domElement);
  const es = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.4, 900);
  const VISTAS = { autos: [[-2, 3.4, 40], [-12, 1, 27], 1], pie: [[42.5, 2.3, 15], [35, 2.2, 2], 1], terraza: [[21, 21, 20], [10, 15.8, 1], 1], entrada: [[-30, 2, 40], [-8, 7.5, 10], 1], frente: [[-34, 60, 104], [16, 2, 0]], canchas: [[84, 40, 62], [30, 1, 1]], arriba: [[20, 158, 6], [20, 0, -4]] };
  const ct = new OrbitControls(cam, r.domElement);
  cam.position.set(...(VISTAS.inicio = [[52, 62, 104], [18, 2, -2]])[0]); ct.target.set(...VISTAS.inicio[1]);
  ct.enableDamping = !quieto; ct.minDistance = 5; ct.enablePan = false; ct.enableZoom = false;
  const A3 = ambiente({ r, es, cam, nivel, caja }), sol = A3.sol, mat = materiales({ r, nivel, azar }), cristal = vidrios({ nivel }), nuevoLote = () => new Lote(nivel);

  // ---------- piezas de jardín, calle y gente ----------
  const L = nuevoLote(), veg = vegetacion({ azar, nivel }), { arbol, palma, arbusto } = veg, A = autos({ azar, nivel });
  const coche = (x, z, ry = 0, y = 0.06) => A.pon(x, z, ry, y);
  // la gente se apunta aquí y la dibuja vida.js
  const quietos = [], gente = (x, z, y = 0.1) => quietos.push([x, z, y]);
  const focos = nuevoLote(), foco = (w, h, d, x, y, z) => focos.caja(w, h, d, 0xfff1cf, x, y, z);

  // ---------- suelo, calle y barrio ----------
  // la calle sigue la foto aérea: orillas, eje, banquetas y coches estacionados vienen con la geometría
  const via = g.calle, corre = (l, dx) => l.map(([x, z]) => [x + dx, z]), rumbo = (z) => { const e = via.eje; let i = 1; while (i < e.length - 1 && e[i][1] < z) i++; const [p, q] = [e[i - 1], e[i]], k = (z - p[1]) / (q[1] - p[1]); return [p[0] + (q[0] - p[0]) * k, Math.atan2(q[0] - p[0], q[1] - p[1])]; };
  for (const [x, z] of via.estacionados) coche(x, z, rumbo(z)[1], -0.52);
  // barda de la fachada sobre Durango, con sus dos portones negros
  for (let i = 1; i < via.barda.length; i++) { const [a, b] = [via.barda[i - 1], via.barda[i]], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), ry = -Math.atan2(dz, dx), pt = i === 1 ? 1.8 : i === 5 ? 4.2 : 0, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; L.de(ESTUCO).caja(l + 0.1, 2.9, 0.2, 0xbdb4a4, mx, 0.8, mz, ry).de(CONCRETO).caja(l + 0.16, 0.08, 0.28, 0xa9a294, mx, 2.28, mz, ry); if (pt) for (const f of [0, Math.PI]) U.porton(L, mx + Math.sin(ry + f) * 0.13, mz + Math.cos(ry + f) * 0.13, pt, 2.7, ry + f, -0.52); }
  for (const [x, z] of [[-31.2, -9.6], [-31.9, -3.2], [-33.2, 4.6]]) U.cono(L, x, z, -0.52);
  L.de(CONCRETO).mete(prisma(g.predio, 0.5), 0xb8b3a8, 0, -0.5, 0);
  L.de(ASFALTO).mete(prisma(g.estacionamiento, 0.06), 0x85868a);
  L.de(CONCRETO).mete(prisma(g.patios, 0.06), 0xb3aea3);
  const LS = nuevoLote(), LB = nuevoLote();
  const { focos: postesLuz, lejanas, prendidas, grupo, estacionados } = barrio({ L: LB, V: veg, azar, nivel, via, mat, loma: g.loma, predio: g.predio });
  es.add(LB.malla(mat.lote), grupo);
  for (const plaza of estacionados) A.pon(...plaza);
  for (const [x, y, z] of postesLuz) foco(0.5, 0.05, 0.25, x, y, z);
  const hogares = (() => { // ventanas encendidas de la colonia
    const p = [], c = [], t = new T.Color(); for (const q of prendidas) { t.setHex([0xffc677, 0xffd9a0, 0xfff0d2, 0xcfe2ff][(azar() * 4) | 0]).multiplyScalar(0.35 + azar() * 0.6); for (const i of [0, 1, 2, 0, 2, 3]) { p.push(...q[i]); c.push(t.r, t.g, t.b); } }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    const m = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })); m.visible = false; m.userData.sinAO = true; es.add(m); return m;
  })();
  for (const [x, y, z] of lejanas) foco(0.5, 0.16, 0.5, x, y, z);
  // terrenos alrededor: pasto seco, matorral y coches en el patio vecino
  { const seco = [], n = nivel === 2 ? 2600 : 700; for (let i = 0; i < n; i++) { const sur = azar() < 0.35, x = sur ? 24 + azar() * 44 : 5 + azar() * 90, z = sur ? 28 + azar() * 16 : -60 + azar() * 6; if (!dentro(g.predio, x, z) && x > rumbo(z)[0] + 9) { const u = sur ? 25.9 + (x - 24) * 0.68 : 5 + (x - 5) * 0.78, v = sur ? z : -43.78 + u * 0.131 + (z + 60) * 0.155; seco.push([u, -0.72, v]); if (i % 34 === 0) arbusto(u, v, -0.75, 0.4 + azar() * 0.7); } } veg.matas(seco, true); }
  LS.de(ASFALTO).mete(prisma([[-37, 43.2], [9.6, 46.4], [9.6, 74.5], [-46, 74.5]], 0.05), 0x7f7b74, 0, -0.735, 0);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 13; i++) { const x = -30 + i * 2.9 - f * 1.2, z = 50.6 + f * 9.4; LS.de(LISO).caja(0.1, 0.02, 4.7, 0xc9c4b2, x - 1.45, -0.675, z); if (azar() > 0.38) coche(x, z, f % 2 ? Math.PI : 0, -0.685); }
  for (const [x, z, s] of [[-33, 45.4, 0.9], [-20, 45.6, 0.75], [-5, 46, 0.95], [8, 47, 0.7], [27, 41.6, 0.85], [34, 42, 0.7], [43, 42.6, 0.9], [54, 42.4, 0.8], [64, 33, 0.9], [69, 22, 0.8]]) arbol(x, z, -0.72, s, 'ficus');
  for (let i = 0; i < 9; i++) if (azar() > 0.25) coche(15, 48.3 + i * 2.65, Math.PI / 2, -0.575);

  // ---------- loma: muro de contención, pasto y árboles ----------
  L.de(BLOCK).mete(prisma(g.loma, 3.03), 0xa8a399);
  [[45, -15.6, 1.2], [49, -17.4, 1.4], [53.5, -15.2, 1.15], [57, -19.5, 1.3], [61, -21, 1.1], [68, -24, 1.35], [72, -28, 1.2], [47, -25, 0.8], [55, -28.5, 0.9], [63, -29, 1]].forEach(([x, z, s], i) => arbol(x, z, 3.05, s, ['pirul', 'ficus', 'pirul', 'eucalipto', 'ficus'][i % 5]));
  for (let i = 0; i < 46; i++) { const x = 37 + azar() * 40, z = -35 + azar() * 24; if (dentro(g.loma, x, z) && !(x > 57 && z > -17)) arbusto(x, z, 3, 0.35 + azar() * 0.6); }
  { const seco = [], n = nivel === 2 ? 1500 : 500; for (let i = 0; i < n; i++) { const x = 34 + azar() * 46, z = -37 + azar() * 28; if (dentro(g.loma, x, z) && !(x > 57.6 && x < 72.4 && z > -16.5)) seco.push([x, 3.04, z]); } veg.matas(seco, true); }

  // ---------- canchas ----------
  const caras = pintaCanchas(g.canchas, nivel === 2 ? 64 : 36), sc = new T.ShapeGeometry(forma(g.canchas)).rotateX(-Math.PI / 2);
  { const p = sc.attributes.position, uv = new Float32Array(p.count * 2), b = caras.bbox; for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - b[0]) / (b[2] - b[0]); uv[i * 2 + 1] = 1 - (p.getZ(i) - b[1]) / (b[3] - b[1]); } sc.setAttribute('uv', new T.BufferAttribute(uv, 2)); sc.setAttribute('color', new T.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); sc.setAttribute('aTipo', new T.BufferAttribute(new Float32Array(p.count).fill(CONCRETO), 1)); }
  const tex = (c) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t; };
  const tBonita = tex(caras.bonita), tHoy = tex(caras.hoy), mCancha = mat.clona({ map: tBonita, roughness: .92 });
  const canchas = new T.Mesh(sc, mCancha); canchas.position.y = 0.1; canchas.receiveShadow = true; es.add(canchas);
  const D = nuevoLote(), tablero = (x, z, s, movil) => U.tablero(D, x, z, s, movil, 0);
  tablero(34.9, -7.8, 1); tablero(49.7, -6.3, 1); tablero(32.8, 17.7, -1); tablero(47.4, 19.1, -1); tablero(practica[0] + 1.11, practica[1] - 13.24, 1, 1); tablero(practica[0] - 1.11, practica[1] + 13.24, -1, 1);
  const deportes = D.malla(mat.lote); U.complementos(D, deportes); deportes.position.y = 0.1; es.add(deportes);
  // árboles que ya rodean las canchas: orilla oriente y orilla sur
  [[61.6, -4.6, 1.1], [60.2, 2.6, 1], [61.6, 6.2, 1.25], [58, 7.4, 1], [60.9, 11.2, 1.35], [56.9, 15.4, 1.2], [57.7, 18.8, 1.4], [56.37, 25.57, 1.08], [24.2, 26.4, 1], [30.6, 25, 0.95], [36.3, 26.1, 1.1], [39, 26.2, 1], [45.5, 27.08, 0.95], [51.5, 27.2, 1]].forEach(([x, z, s], i) => arbol(x, z, 0, s, i % 4 === 3 ? 'pirul' : 'ficus'));
  palma(42.4, 26.9, 0, 1.05); palma(48.6, 27, 0, 0.95);
  for (let i = 0; i < 16; i++) arbusto(62.6 - i * 0.62 + azar(), -8 + i * 2.05, 0, 0.45 + azar() * 0.35);
  L.de(BLOCK).caja(0.35, 1.7, 33, 0xaaa59a, 63.6, 0.8, 5.4, -0.33).de(CONCRETO).caja(0.44, 0.09, 33, 0x9b968b, 63.6, 1.69, 5.4, -0.33);
  // dos techitos con mesas al sur, bancas al oriente, luminarias
  U.agrupa(L);
  for (const [x, z, w] of [[25.7, 23.8, 6], [41.4, 24.7, 5.8]]) { U.techito(L, x, z, w, 3.6, -0.06, 0); for (const a of [-1.5, 1.5]) U.mesaPicnic(L, x + a, z, -0.06, 0.02); }
  for (const [x, z] of [[59.3, -2], [58.6, 4.8], [56.8, 10.4]]) U.banca(L, x, z, -Math.PI / 2 - 0.3, 0.1);
  const postes = nuevoLote(), focosC = nuevoLote(); for (const [x, z, a] of [[41.5, -9, 0], [41, 20, Math.PI], [27.8, -9.6, 0], [57, -8, -0.5]]) { const [X, Y, Z] = U.reflector(postes, x, z, a, 0, 7); for (const s of [-.325, .325]) focosC.mete(new T.BoxGeometry(.428, .278, .008), 0xfff1cf, X + s * Math.cos(a), Y, Z - s * Math.sin(a), a, .58); }
  const alumbrado = postes.malla(mat.lote); U.acabados(postes,alumbrado,mat.lote); es.add(alumbrado);
  for (let i = 0; i < 7; i++) gente(24.5 + i * 2.6 + azar(), 21.6 + azar() * 1.4);

  // ---------- juegos, patio y mesa de ping pong ----------
  L.de(PASTO).caja(13.4, 0.08, 4.8, 0x4c7a42, 31.7, 0.12, -14.4, -0.07); U.juegos(L, 31.6, -14.7, -0.07, 0.16);
  U.techito(L, 30.8, -21.2, 6.1, 6.2, -0.07, 0.06); for (const b of [-1.9, 0, 1.9]) U.mesaPicnic(L, 30.8 + b * 0.07, -21.2 + b, -0.07, 0.06);
  L.de(ESTUCO).caja(8.4, 3, 7.2, 0xcfcabd, 14.2, 1.5, -26.8, -0.07).de(CONCRETO).caja(8.8, 0.25, 7.6, 0xc6c2b7, 14.2, 3.1, -26.8, -0.07); U.tinaco(L, 16.4, -28.6, 3.2); U.clima(L, 12.4, -27.6, -0.07, 3.22, 'mini');
  // cuartos de un piso pegados al edificio, con sus extractores, y el pasillo con barda hacia las canchas
  L.de(ESTUCO).caja(8, 3, 6.4, 0xcbc6ba, 6.4, 1.5, -20.9, -0.08).caja(7.6, 3.2, 6.4, 0xcbc6ba, 14.3, 1.6, -20.2, -0.08).de(CONCRETO).caja(8.3, 0.2, 6.7, 0xc7c4bb, 6.4, 3.1, -20.9, -0.08).caja(7.9, 0.2, 6.7, 0xcfccc4, 14.3, 3.3, -20.2, -0.08).de(METAL);
  for (const [x, z] of [[4.2, -24.2], [8.4, -23.9], [12.2, -23.5], [16.2, -23.2]]) L.caja(1.4, 1, 0.1, 0x3c4a50, x, 1.8, z, -0.08).caja(1.56, 0.08, 0.16, 0xaeb0ab, x, 1.27, z, -0.08);
  for (const z of [-21.2, -19.8]) L.cil(0.4, 0.4, 0.5, 0xc9ced0, 10.6, 3.6, z, 6);
  L.de(ESTUCO).caja(0.2, 1.2, 9, 0xc9c3b5, 18.9, 0.6, -20.6, -0.05).caja(0.2, 1.2, 8, 0xc9c3b5, 22, 0.6, -21, -0.05).caja(3.1, 1.2, 0.2, 0xc9c3b5, 20.6, 0.6, -25, -0.05);
  // RLR · sin ping pong no hay campus
  const mesasPatio = [[21.22, -26.12], [21.09, -28.24]];
  for (const [x, z] of mesasPatio) U.pingpong(L, x, z, Math.PI / 2, 0.06);
  arbol(20.2, -33, 0, 1); arbol(27.6, -32.2, 0, 1.1); arbol(32.9, -33.4, 0, 0.95); palma(9, -36, 0, 0.75);
  // malla verde entre el edificio y las canchas, y alrededor de los juegos
  es.add(U.ciclon(L, [
    [[24.6, -11.9], [38.6, -11.1]], [[38.6, -11.1], [39, -16.4]],
    [g.edificio[3], g.edificio[4], true]
  ]));
  // barda y reja al frente
  U.reja(L, -32.4, 18.4, -36.4, 32, 0.04, 2.1); L.de(ESTUCO).caja(0.3, 2, 12.5, 0xb3ab9b, 20.6, 1, 34.2, 0.38).caja(41, 1.5, 0.3, 0xb3ab9b, -1, 0.75, 39.8, -0.09).de(LISO);
  // dos filas espalda con espalda y dos coches al oriente, como en la foto aérea
  for (let i = 0; i < 20; i++) { const f = i < 10 ? 0 : 1, k = i % 10, x = -16.3 + k * 2.74, z = 24.3 + f * 5.1 + k * 0.24; if (i !== 6 && i !== 13) coche(x, z, -0.08 + f * Math.PI); L.caja(0.1, 0.02, 4.8, 0xd9d4c2, x - 1.37, 0.08, z - 0.1, -0.08); if (k === 9) L.caja(0.1, 0.02, 4.8, 0xd9d4c2, x + 1.37, 0.08, z + 0.1, -0.08); }
  coche(13.2, 30.8, -0.08); coche(17, 30.9, -0.04);
  // jardinera de la entrada y media luna verde frente a la fachada
  L.de(CONCRETO).caja(2.6, 0.9, 6.2, 0xaea99c, -28.1, 0.45, 28.7, -0.12).de(TIERRA).caja(2.1, 0.1, 5.7, 0x6a5840, -28.1, 0.92, 28.7, -0.12); for (const z of [26.8, 28.6, 30.4]) arbusto(-28.1, z, 0.9, 0.7);
  L.de(CONCRETO).mete(new T.CylinderGeometry(4.1, 4.1, 0.35, 24, 1, false, -Math.PI / 2, Math.PI).scale(1, 1, 0.55), 0xa39d90, 7.7, 0.18, 17.9, -0.08).de(PASTO).mete(new T.CylinderGeometry(3.8, 3.8, 0.4, 24, 1, false, -Math.PI / 2, Math.PI).scale(1, 1, 0.55), 0x5b7a40, 7.7, 0.2, 17.9, -0.08);
  { const v = []; for (let i = 0; i < 260; i++) { const a = azar() * Math.PI, d = Math.sqrt(azar()) * 3.6; v.push([7.7 + Math.cos(a) * d, 0.39, 17.9 + Math.sin(a) * d * 0.55]); } for (let i = 0; i < 320; i++) v.push([25.2 + azar() * 13, 0.15, -16.6 + azar() * 4.4]); veg.matas(v, false); }
  [[-26, 19.8], [-19, 20.4], [-11, 20.8]].forEach(([x, z]) => { U.maceta(L, x, z, 0.05, 0xa9a69b, 2.6); arbusto(x - 0.7, z, 0.55, 0.5); arbusto(x + 0.6, z, 0.55, 0.55); });
  arbol(-28.1, 28.7, 0.9, 0.7); arbol(16.6, 24.4, 0, 0.85);
  for (let i = 0; i < 6; i++) gente(-9 + i * 2.2 + azar(), 20.2 + azar());

  // ---------- detalles: faroles, paso de peatones, bicis, botes, parada, bandera y anuncio ----------
  for (const [x, z] of [[-27, 22.5], [-15, 29.2], [0, 30], [14.6, 31], [8, -33.5], [30, -30.8], [-25, -44], [-37, -10], [-46.7, 24], [-55, 46]]) { const [X, Y, Z] = U.farol(L, x, z, x < -36 ? Math.PI / 2 : 0.4, x < -36 ? -0.5 : 0, 4.6); foco(0.24, 0.03, 0.44, X, Y, Z); }
  for (let i = 0; i < 9; i++) L.de(LISO).caja(0.55, 0.04, 3.2, 0xc9c3a8, -44.2 + i * 1.02, -0.535, 20.4 + i * 0.36, -0.36);
  U.ciclopuerto(L, 21.6, 28.3, 8, -0.05, 0.06); for (let i = 0; i < 7; i++) U.bici(L, 19.55 + i * 0.63, 28.3 + i * 0.03, (azar() - 0.5) * 0.16, 0.06, [0x8c3b2b, 0x2d5f73, 0x33373b, 0xb58a33][i % 4]);
  for (const [x, z] of [[17.4, 25.4], [30.6, 21.8], [57.6, 0.4], [29.6, -27.4], [-24.6, 18.4], [13.2, 20.6]]) U.bote(L, x, z, 0.08);
  for (const [x, z] of [[-20.4, 17.9], [-8, 18.8], [3.6, 19.8], [22, 24.6]]) U.banca(L, x, z, -0.08, 0.06);
  U.asta(L, -23.4, 21.6, 0.04, 11.4); U.parada(L, -43.4, 9.2, Math.PI / 2 - 0.28, -0.5);
  L.de(PANEL).caja(0.5, 3.6, 2.2, 0x24343f, -31.4, 1.8, 17.6, -0.3).de(METAL).caja(0.56, 0.4, 2.24, 0xc99a45, -31.4, 3.1, 17.6, -0.3);
  for (const [x, z, s] of [[-28.4, -30, 0.75], [-36.4, -9, 0.8], [-44, 17, 0.8], [-50.2, 34, 0.85]]) arbol(x - 1.6, z, -0.5, s, 'ficus');
  [[-22, 19.4], [-21.3, 19.1], [1.4, 21.2], [2.1, 21.6], [28, 21.6], [44.5, 21.8], [59.8, -2.2], [57.4, 11]].forEach(([x, z]) => gente(x, z));

  // ---------- edificio ----------
  const C = g.edificio, orden = C.map((p, i) => [p, C[(i + 1) % C.length]]);
  const ESTILO = ['barro', 'cinta', 'cinta', 'cinta', 'cortina', 'mixto', 'barro', 'barro', 'barro'];
  const th = 0.083, ct2 = Math.cos(th), st2 = Math.sin(th), loc = ([ox, oz], u, v) => [ox + u * ct2 - v * st2, oz + u * st2 + v * ct2];
  // salones: dos zonas (cuerpo principal y ala norte), aulas de 7.1 × 6 m
  const cuartos = [];
  { const o = g.origen, w = C[0]; for (const v of [0.5, 9.1, 15.1, 23.7]) for (let c = 0; c < 6; c++) cuartos.push([...loc(o, 0.7 + 7.15 * c + 3.55, v + 3), v, c]); for (let c = 0; c < 4; c++) for (const u of [0.5, 10]) cuartos.push([...loc(w, u + 3.4, 0.7 + 6 * c + 3), -1, c]); }
  const aulas = cuartos.filter(([x, z]) => [[-3.3, -2.8], [3.3, -2.8], [-3.3, 2.8], [3.3, 2.8]].every(([a, b]) => dentro(C, ...loc([x, z], a, b))));
  const pisos = [], cristales = [], EST = 0xe2e2dd, suave = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k);
  const muros = (gr, k) => {
    const W = nuevoLote(), F = nuevoLote(), I = nuevoLote(), V = new Vidriera({ nivel, azar });
    W.de(LOSETA).mete(prisma(C, 0.3), 0xd9d7d0);
    orden.forEach(([a, b], e) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = dz / l, nz = -dx / l, f = dentro(C, (a[0] + b[0]) / 2 + nx * 0.6, (a[1] + b[1]) / 2 + nz * 0.6) ? -1 : 1; tramo({ W, F, V, a, b, f, est: ESTILO[e], e, k, H, azar }); });
    const casco = new T.Group(), w = W.malla(mat.clona({ color: EST })), vid = cristal.clona();
    const dent = U.salones({ aulas, th, k, C, prisma, mat, nivel, azar, dentro, losa: w.material, alumnos: CP.alumnos });
    dent.visible = false;
    U.acabados(F, casco, mat.lote);
    casco.add(w, V.malla(vid), F.malla(mat.lote));
    gr.add(casco, dent); cristales.push(vid);
    Object.assign(gr.userData, { dentro: dent, casco, vid, mat: w.material });
  };
  const CP = U.cuerpo();
  const pb = new T.Group(), P = nuevoLote(); pb.userData = { id: 'pb', y: 0 };
  const cajones = [], acabado = desgaste(nivel);
  const cabe = (x, z) => [[-1.25, -2.5], [1.25, -2.5], [-1.25, 2.5], [1.25, 2.5]].every(([a, b]) => dentro(C, x + a, z + b)); let bajo = 0;
  for (let c = -26; c < 20; c += 7.2) for (const u of [2.3, 4.9]) for (const z of [-37.8, -26.8, -14.8, -3.8, 1.2, 12.2]) if (cabe(c + u, z)) { bajo++; cajones.push([c + u, z, z < -34 || z === -14.8 || z === 1.2 ? -1 : 1]); if (azar() > 0.3) coche(c + u, z, azar() > 0.5 ? 0 : Math.PI, 0.12); }
  orden.forEach(([a, b], e) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); if (e === 3 || e === 4) return; P.de(ESTUCO).caja(l, H, 0.28, 0xbab5a8, (a[0] + b[0]) / 2, H / 2, (a[1] + b[1]) / 2, -Math.atan2(dz, dx)); });
  pb.userData.mat = new T.MeshStandardMaterial(); es.add(pb); pisos.push(pb);
  for (let k = 1; k <= 3; k++) { const gr = new T.Group(); gr.userData = { id: 'p' + k, y: k * H }; muros(gr, k); es.add(gr); pisos.push(gr); }
  estacionamiento({ P, pb, mat, C, dentro, H, cajones, acabado, foco, prisma, primero: pisos[1] });
  U.acabados(P,pb,mat.lote);
  // azotea: gimnasio, terraza, equipos
  const az = new T.Group(), Z = nuevoLote(), AG = nuevoLote(), VG = new Vidriera({ nivel, azar }); az.userData = { id: 'gym', y: 4 * H };
  U.azotea(az,Z,C,prisma,acabado);
  // gimnasio: muros, ventanas corridas y techo de lámina a dos aguas
  { const [a, b, c, d] = g.gimnasio, l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = Math.hypot(d[0] - a[0], d[1] - a[1]) / 2, cc = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], s2 = new T.Shape([[-w, 0], [w, 0], [w, 3.2], [0, 3.9], [-w, 3.2]].map(([x, y]) => new T.Vector2(x, y))), inc = Math.atan(0.7 / w);
    AG.de(ESTUCO).mete(new T.ExtrudeGeometry(s2, { depth: l, bevelEnabled: false }).translate(0, 0, -l / 2).rotateY(Math.PI / 2), 0xf4f3ee, cc[0], 0.3, cc[1], -th);
    for (const s of [-1, 1]) {
      const [x, z] = loc(cc, 0, (s * (w + 0.3)) / 2); AG.de(LAMINA).mete(new T.BoxGeometry(l + 0.7, 0.07, (w + 0.32) / Math.cos(inc)), 0xdfe2e0, x, 3.89, z, -th, s * inc);
      const [cx, cz] = loc(cc, 0, s * (w + 0.38)); Z.de(METAL).caja(l + 0.7, 0.16, 0.16, 0x9aa09f, cx, 3.46, cz, -th);
      for (let i = -5; i <= 5; i++) { const [X, Q] = loc(cc, i * 2.3, s * (w + 0.05)); VG.pon(X, 2.1, Q, 1.9, 1.25, -th + (s < 0 ? Math.PI : 0), i * 2.3, 900 + s); Z.caja(2.02, 0.07, 0.12, 0x474f52, X, 1.44, Q, -th).caja(2.02, 0.07, 0.12, 0x474f52, X, 2.76, Q, -th); for (const u of [-1, 0, 1]) { const [A1, B1] = loc([X, Q], u * 0.97, 0); Z.caja(0.05, 1.3, 0.12, 0x474f52, A1, 2.1, B1, -th); } }
    }
    U.rematesGimnasio(Z, cc, l, w);
    for (let i = -5; i <= 5; i += 2) U.extractor(Z, ...loc(cc, i * 2.2, 0));
  }
  const mg = AG.malla(mat.clona({ color: EST })); az.userData.mat = mg.material;
  // terraza de madera con sombrillas, pérgola y cafetería
  U.terraza(Z, 12.6, 3.6, -th); for (const z of [-3.6, 0.6, 4.8, 9]) { U.maceta(Z, 14.6 - z * 0.08, z, 0.42, 0x9e998d, 1.2); U.sombrilla(Z, 12.38 - z * 0.08, z + 1.6, 0.42, z > 2 ? 0xc99a45 : 0xddd8cb); }
  for (const [x, z] of [[-9, -36], [-5, -36.4], [-9.6, -30], [-20, -14], [-14, -14.6], [-21, 9]]) U.clima(Z, x, z, -th, 0.3); for (const [x, z] of [[-1, -30], [-3.2, -30.2]]) U.tinaco(Z, x, z, 0.3); for (const [x, z] of [[-6, -19.46], [-4.7, -19.35], [-3.4, -19.24]]) U.clima(Z, x, z, -th, 0.3, 'mini');
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const [x, z] = loc([-12, -27], i * 1.2, j * 2.6); U.solar(Z, x, z, -th, 0.3); }
  U.instalaciones(Z);
  U.barra(Z, 12.9, -7.4, -th); foco(4.6, 0.05, 0.08, 12.8, 4 * H + 2.8, -5.6);
  Z.de(MADERA); for (let i = 0; i < 13; i++) Z.caja(0.07, 0.16, 5.6, 0x8f6239, 10.2 + i * 0.4, 3.26, 8.4 + i * 0.035, -th); for (const z of [5.9, 11.1]) Z.caja(5.4, 0.18, 0.1, 0x7f5632, 12.5 - z * 0.03, 3.1, z, -th); for (const [x, z] of [[10.4, 5.8], [15, 6.2], [10, 11], [14.6, 11.4]]) Z.caja(0.14, 2.9, 0.14, 0x7f5632, x, 1.75, z, -th);
  // follaje de la terraza: va con el piso, así se mueve al separar
  { const vt = vegetacion({ azar, nivel }); for (const z of [-3.6, 0.6, 4.8, 9]) vt.arbusto(14.6 - z * 0.08, z, 0.92, 0.6); az.add(vt.malla()); }
  U.acabados(Z,az,mat.lote);
  const vidG = cristal.clona(); cristales.push(vidG); az.userData.vid = vidG; az.add(Z.malla(mat.lote), mg, VG.malla(vidG)); es.add(az); pisos.push(az);
  // anuncio sobre la franja de la fachada
  const mAnuncio = new T.MeshStandardMaterial({ transparent: true, emissive: 0xb2aa98, emissiveIntensity: 0.12, roughness: 0.4 });
  { const c = document.createElement('canvas'); c.width = 2048; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#fff8e8'; x.font = '600 66px Marcellus, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('UNIVERSIDAD ESPÍRITU INGENIUM', 1024, 52, 1900); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    const [a, b] = orden[4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l, f = nz > 0 ? 1 : -1, m = new T.Mesh(new T.PlaneGeometry(24, 1.12), mAnuncio); mAnuncio.map = mAnuncio.emissiveMap = tx; m.position.set((a[0] + b[0]) / 2 + nx * f * 1.5, 0.35, (a[1] + b[1]) / 2 + nz * f * 1.5); m.rotation.y = -Math.atan2(dz * Math.sign(dx), Math.abs(dx)); pisos[3].add(m); }
  // torre redonda de la esquina
  const Q = nuevoLote(), VT = new Vidriera({ nivel, azar }), tx0 = -18.1, tz0 = -22.5, NT = 20;
  Q.de(ESTUCO).cil(2.5, 2.5, 4 * H + 1.4, 0xd6d6cf, tx0, 2 * H + 0.5, tz0, 48).de(METAL).cil(2.72, 2.72, 0.16, 0xb8bbb7, tx0, 4 * H + 1.26, tz0, 48).de(PANEL).cil(2.62, 2.62, 0.7, 0x994d35, tx0, 4 * H + 0.8, tz0, 48);
  for (let k = 1; k < 4; k++) { for (let i = 0; i < NT; i++) { const a = (i / NT) * Math.PI * 2, n = VT.s.length; VT.pon(tx0 + Math.sin(a) * 2.53, k * H + 2.05, tz0 + Math.cos(a) * 2.53, 0.8, 1.5, a, i * 0.8, 950 + k); for (let q = n + 1; q < VT.s.length; q += 2) VT.s[q] -= k * H; const b = a + Math.PI / NT; Q.de(METAL).caja(0.06, 1.6, 0.1, 0x414b4e, tx0 + Math.sin(b) * 2.55, k * H + 2.05, tz0 + Math.cos(b) * 2.55, b); } for (const y of [1.27, 2.83]) Q.cil(2.6, 2.6, 0.07, 0x5a6366, tx0, k * H + y, tz0, 48); }
  U.torre(Q, tx0, tz0, H);
  const vidT = cristal.clona(), torre = new T.Group(); cristales.push(vidT); torre.add(Q.malla(mat.lote), VT.malla(vidT)); es.add(torre);
  // escalera del edificio a las canchas
  U.escalera(L, C, H);

  // ---------- edificio nuevo posible ----------
  const nuevo = new T.Group(), N = nuevoLote(), NV = new Vidriera({ nivel, azar }), nb = g.nuevo, ncx = nb.reduce((a, q) => a + q[0], 0) / 4, ncz = nb.reduce((a, q) => a + q[1], 0) / 4, nd = nb.map(([x, z]) => [ncx + (x - ncx) * 0.965, ncz + (z - ncz) * 0.965]);
  for (let k = 0; k <= geo.nuevoPisos; k++) N.de(CONCRETO).mete(prisma(nb, 0.35), 0xdedcd5, 0, k * H, 0);
  nd.forEach((a, e) => { const b = nd[(e + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), s = dz * ((a[0] + b[0]) / 2 - ncx) - dx * ((a[1] + b[1]) / 2 - ncz) > 0 ? 1 : -1, ry = Math.atan2((dz / l) * s, (-dx / l) * s), n = Math.round(l / 1.5), q = l / n;
    for (let k = 0; k < geo.nuevoPisos; k++) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = a[0] + dx * t, z = a[1] + dz * t, m = NV.s.length; NV.pon(x, k * H + 0.35 + (H - 0.35) / 2, z, q - 0.05, H - 0.4, ry, i * q, 700 + k * 9 + e); for (let j2 = m + 1; j2 < NV.s.length; j2 += 2) NV.s[j2] -= k * H; N.de(METAL).caja(0.05, H - 0.35, 0.12, 0x4a5356, a[0] + dx * (i / n), k * H + 0.35 + (H - 0.35) / 2, a[1] + dz * (i / n), ry); } });
  nb.forEach((a, e) => { const b = nb[(e + 1) % 4], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), n = Math.round(l / 2.4); for (let i = 0; i <= n; i++) N.de(i % 4 ? METAL : PANEL).caja(0.12, geo.nuevoPisos * H, 0.5, i % 4 ? 0xd3d2cb : 0x994d35, a[0] + (dx * i) / n, (geo.nuevoPisos * H) / 2, a[1] + (dz * i) / n, -Math.atan2(dz, dx)); });
  for (let i = 0; i < 5; i++) for (let j2 = 0; j2 < 6; j2++) U.solar(N, 38 + i * 1.25, -4 + j2 * 2.6, 0, geo.nuevoPisos * H + 0.35);
  { const vn = vegetacion({ azar, nivel }); for (let i = 0; i < 9; i++) { const x = 24 + (i % 3) * 3.6, z = -4 + Math.floor(i / 3) * 6; U.maceta(N, x, z, geo.nuevoPisos * H + 0.35, 0x9e998d, 2.2); vn.arbusto(x, z, geo.nuevoPisos * H + 1, 0.9); } nuevo.add(vn.malla()); }
  const vidN = cristal.clona(); cristales.push(vidN); nuevo.add(N.malla(mat.lote), NV.malla(vidN)); nuevo.visible = false; es.add(nuevo);
  U.acabados(L,es,mat.lote); U.complementos(L,es);
  es.add(L.malla(mat.lote), LS.malla(mat.lote), veg.malla(), A.malla());
  cristal.entorno(r, es, [...pisos, torre]);
  const mBrillo = new T.MeshStandardMaterial({ vertexColors: true, emissive: 0xffd48a, emissiveIntensity: 0.15 }), brillo = focos.malla(mBrillo), brilloC = focosC.malla(mBrillo); brillo.castShadow = brilloC.castShadow = false; es.add(brillo, brilloC);
  const luces = [[41.5, 10.5, -2, 190], [41, 10.5, 14, 190], [25, 10, 4, 95], [-6, 10.5, 28, 260], [20, 9, -27, 95]].map(([x, y, z, i]) => { const l = new T.PointLight(0xffe2bb, 0, 54, 1.75); l.position.set(x, y, z); l.userData.i = i; es.add(l); return l; });

  // ---------- lo que se mueve ----------
  let oscuro = false; const luz = () => luces.forEach((l, i) => (l.intensity = oscuro && !(nuevo.visible && i < 3) ? l.userData.i : 0));
  const V = vida({ nivel, cuerpo: CP, movil: A.movil, quietos, H, tapado: (x, z) => dentro(nb, x, z), canchas: [[33.9, 5, 13.2, 27.6, 7], [48.5, 6.4, 13.2, 27.6, 8], [...practica, 5]], mesas: mesasPatio, pasillos: [[loc(g.origen, 1, 7.8), loc(g.origen, 41, 7.8)], [loc(g.origen, 1, 22.4), loc(g.origen, 41, 22.4)]], calle: via.eje, banqueta: corre(via.oeste, -0.9) });
  es.add(V.g); let andando = !quieto, reloj = 3, ultimo = 0;
  cam.updateMatrixWorld(); A.paso(cam, true); A3.prepara({ vida: V.g, coches: A.malla(), pisos, torre, nuevo, brillo, brilloC, canchas });

  // ---------- etiquetas y cuadro ----------
  const boton = (cl) => { const d = document.createElement(alTocar && !cl ? 'button' : 'span'); d.className = 'etq ' + cl; caja.append(d); return d; };
  const etq = pisos.map((p) => { const d = boton(''); d.dataset.piso = p.userData.id; d.onclick = () => alTocar?.(p.userData.id); return d; });
  const sitios = (geo.sitios || []).map(([t, x, y, z]) => { const d = boton('sitio'); d.textContent = t; return { d, p: V3(x, y, z) }; });
  const v = V3(); let abre = 0, meta = 0, pedir = true, visible = true, vuelo = null, lejos = 1;
  const sombra = () => { r.shadowMap.needsUpdate = true; pedir = true; }; sombra();
  const pinta = () => { const w = caja.clientWidth, h = caja.clientHeight; if (!w) return; r.setSize(w, h, false); A3.tam(w, h); cam.aspect = w / h; cam.fov = w < 560 ? 50 : 34; cam.updateProjectionMatrix(); const antes = lejos; lejos = Math.max(1, 0.5 / (Math.tan((cam.fov * Math.PI) / 360) * cam.aspect)); if (!vuelo) cam.position.sub(ct.target).multiplyScalar(lejos / antes).add(ct.target); pedir = true; };
  new ResizeObserver(pinta).observe(caja); pinta();
  ct.addEventListener('change', () => (pedir = true)); ct.addEventListener('start', () => (vuelo = null));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; pedir = true; }).observe(caja);
  const vuela = (p, t) => { if (quieto) { cam.position.copy(p); ct.target.copy(t); pedir = true; } else vuelo = { p, t }; };
  const aleja = (p, t) => V3(...p).sub(V3(...t)).multiplyScalar(lejos).add(V3(...t));
  // si el equipo no alcanza, baja la resolución por pasos antes de perder fluidez
  let tm = 0, cn = 0, su = 0; const mide = (ms) => { const d = ms - tm; tm = ms; if (d > 400 || !andando) { cn = su = 0; return; } su += d; if (++cn < 45) return; const p = su / cn, pr = r.getPixelRatio(); cn = su = 0; if (p > 52 && pr > 0.8) { r.setPixelRatio(Math.max(0.8, pr * 0.78)); pinta(); } };
  r.setAnimationLoop((ms) => {
    if (!visible) { ultimo = ms; return; }
    const dt = ms - ultimo, paso = nivel === 2 ? 15 : 26; if (dt < paso && !vuelo) { ct.update(); if (!pedir) return; }
    if (dt >= paso) { ultimo = ms; if (andando) { reloj += Math.min(dt, 80) / 1000; pedir = true; } }
    if (Math.abs(meta - abre) > 0.002) { abre = quieto ? meta : abre + (meta - abre) * 0.11; sombra(); }
    // la cámara nunca baja de la altura de los ojos
    ct.maxPolarAngle = Math.acos(Math.max(-1, Math.min(1, (1.5 - ct.target.y) / cam.position.distanceTo(ct.target))));
    if (vuelo) { cam.position.lerp(vuelo.p, 0.09); ct.target.lerp(vuelo.t, 0.09); pedir = true; if (cam.position.distanceTo(vuelo.p) < 0.3) vuelo = null; }
    ct.update(); if (!pedir) return; pedir = false;
    pisos.forEach((p, k) => { p.position.y = p.userData.y + abre * k * 8.5; });
    torre.visible = abre < 0.03; pisos.forEach(({ userData: p }) => { if (p.dentro) { p.dentro.visible = abre > .24; p.casco.visible = !p.dentro.visible; } }); cam.updateMatrixWorld(); V.paso(reloj, pisos.map((p) => p.position.y), abre, cam); A.paso(cam, true); sol.shadow.intensity = 0.96 - 0.5 * Math.min(1, abre); veg.viento(reloj);
    pedir = A3.render(!andando, abre, meta); mide(ms);
    const w = caja.clientWidth, h = caja.clientHeight, chico = w < 560, cerca = cam.position.distanceTo(ct.target) < 34 * lejos || cam.position.y < 12, lado = !cerca && (cam.position.y - ct.target.y) / cam.position.distanceTo(ct.target) < 0.94 && (!chico || meta > 0); let antes = -99;
    [...pisos.keys()].reverse().forEach((k) => { const p = pisos[k]; etq[k].hidden = !lado || !etq[k].title; if (etq[k].hidden) return; const txt = chico ? etq[k].title.split(',')[0] : etq[k].title; if (etq[k].textContent !== txt) etq[k].textContent = txt; v.set(-27, p.position.y + (k === 4 ? 2.2 : H / 2), 14).project(cam); const y = Math.max(((1 - v.y) / 2) * h, antes + 30); antes = y; const an = etq[k].offsetWidth; etq[k].style.transform = `translate(${Math.max(8, Math.min(w - an - 8, ((v.x + 1) / 2) * w - an * 0.75))}px,${y - 13}px)`; });
    const cajas = etq.filter((d) => !d.hidden).map((d) => { const [a, b] = d.style.transform.match(/-?[\d.]+/g).map(Number); return [a, b, a + d.offsetWidth, b + d.offsetHeight]; });
    sitios.forEach(({ d, p }) => { v.copy(p).project(cam); const x = ((v.x + 1) / 2) * w, y = ((1 - v.y) / 2) * h; d.hidden = cerca || w < 640 || abre > 0.05 || (nuevo.visible && !/Estac/.test(d.textContent)) || x < 0 || x > w || y < 10 || y > h - 60; if (d.hidden) return; const an = d.offsetWidth, al = d.offsetHeight, X = Math.max(8, Math.min(w - an - 8, x - an / 2)); let Y = y - 12; for (let i = 0; i < 8 && cajas.some((c) => X < c[2] + 4 && X + an > c[0] - 4 && Y < c[3] + 3 && Y + al > c[1] - 3); i++) Y -= al + 5; cajas.push([X, Y, X + an, Y + al]); d.style.transform = `translate(${X}px,${Y}px)`; });
  });
  return {
    etiquetas(t) { etq.forEach((d) => { d.title = t[d.dataset.piso] || ''; }); pedir = true; },
    escenario({ usa, nuevo: n }) { pisos.forEach((p) => { const on = usa.includes(p.userData.id); if (p.userData.vid) p.userData.vid.userData.u.uFuerza.value = on ? 0.85 : 0; p.userData.mat.color.copy(on ? suave(EST, SOL, 0.34) : suave(EST, EST, 0)); }); etq.forEach((d) => d.classList.toggle('on', usa.includes(d.dataset.piso))); nuevo.visible = !!n; deportes.visible = alumbrado.visible = brilloC.visible = !n; V.sinCanchas?.(!!n); luz(); sombra(); },
    separar(si) { meta = si ? 1 : 0; const t = V3(si ? 2 : 18, si ? 24 : 2, -2); vuela(aleja(si ? [30, 74, 118] : VISTAS.inicio[0], t.toArray()), t); },
    canchas(hoy) { mCancha.map = hoy ? tHoy : tBonita; pedir = true; },
    noche(si) { caja.classList.toggle('noche', si); hogares.visible = si; A3.noche(si); oscuro = si; luz(); mBrillo.emissiveIntensity = si ? 3 : 0.15; cristales.forEach((m) => (m.userData.u.uNoche.value = si ? 1 : 0)); mAnuncio.emissiveIntensity = si ? 1.1 : 0.12; A.noche(si); V.noche(si); sombra(); },
    mover(si) { andando = si; pedir = true; },
    gente: V.cuantos,
    vista(n) { const [p, t, pegada] = VISTAS[n]; vuela(pegada ? V3(...p) : aleja(p, t), V3(...t)); },
    girar(a) { const o = cam.position.clone().sub(ct.target).applyAxisAngle(V3(0, 1, 0), a); vuela(ct.target.clone().add(o), ct.target.clone()); },
    acercar(k) { const o = cam.position.clone().sub(ct.target); o.setLength(Math.max(6, Math.min(230, o.length() * k))); vuela(ct.target.clone().add(o), ct.target.clone()); },
    aulas: aulas.length, bajo,
  };
}
