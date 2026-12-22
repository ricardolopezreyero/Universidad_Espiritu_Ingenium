// RLR · casas, calles, lomas, postes y cables alrededor. Ricardo López Reyero
import * as T from 'three';
import { TIPO } from './lote.js';
const _RLR = 'Ricardo López Reyero';

export function barrio({ L, V, azar, nivel, via }) {
  const focos = [];
  const alta = nivel >= 2;
  const PI = Math.PI, TAU = PI * 2;
  const R = (a, b) => a + (b - a) * azar();
  const I = (a, b) => Math.floor(R(a, b + 1));
  const elige = a => a[Math.floor(azar() * a.length)];
  const sat = x => Math.max(0, Math.min(1, x));
  const tono = (c, k = R(.87, 1.06)) => new T.Color(c).multiplyScalar(k);
  const muros = [0xd9c6a7, 0xe2d6bd, 0xc98f76, 0xd8b17a, 0xb9aca0,
    0xe4dfd1, 0xb96f53, 0xd5a28a, 0xc5bcae, 0xaaa69d, 0xd7c69a];
  const techos = [0xbdb5a8, 0xc9c2b5, 0xa9a49a, 0xd0c8b9, 0xb49687, 0xaca69e];
  const hierros = [0x414447, 0x56534e, 0x66594d, 0x343c40, 0x766a5c];
  const prendidas = []; // ventanas con luz, solo de noche
  const vidrios = [0x40535b, 0x53666b, 0x35464d, 0x647578, 0x39484a];
  const ropa = [0xb2baca, 0xd3ccc0, 0x617c91, 0x9c5f54, 0x536064, 0xc6b397];
  const { CONCRETO, ESTUCO, ASFALTO, METAL, LAMINA, BLOCK, TIERRA, LISO } = TIPO;
  const caja = (...a) => L.caja(...a);
  const cil = (...a) => L.cil(...a);

  // Superficies agrupadas por material y tono.
  const lotes = new Map();
  function cara(t, c, a, b, d, e) {
    const k = t + ':' + c;
    if (!lotes.has(k)) lotes.set(k, { t, c, p: [] });
    const p = lotes.get(k).p;
    p.push(...a, ...b, ...d, ...a, ...d, ...e);
  }
  function vacia() {
    for (const { t, c, p } of lotes.values()) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      g.computeVertexNormals();
      L.de(t).mete(g, c);
    }
    lotes.clear();
  }
  function tubo(a, b, r, c, n = 5) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a));
    const h = v.length();
    if (h < .001) return;
    const g = new T.CylinderGeometry(r, r, h, n, 1, true);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(
      new T.Vector3(0, 1, 0), v.normalize()));
    L.mete(g, c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  }
  function marco(x, z, a, y = 0) {
    const c = Math.cos(a), s = Math.sin(a);
    const p = (u, h, v) => [x + c * u + s * v, y + h, z - s * u + c * v];
    const b = (w, h, d, col, u, j, v) => caja(w, h, d, col, ...p(u, j, v), a);
    return { p, b };
  }

  // Terreno continuo; el centro permanece por debajo de los pavimentos.
  const ang = -8 * PI / 180;
  const C = Math.cos(ang), S = Math.sin(ang);
  const mundo = (u, v) => [C * u + S * v, -S * u + C * v];
  function altura(x, z) {
    const r = Math.hypot(x, z);
    const f = sat((r - 108) / 140);
    const norte = sat((-z + .24 * x - 36) / 95);
    const este = sat((x - .14 * z - 57) / 88);
    const onda = .84 + .095 * Math.sin(x * .043 + z * .017)
      + .065 * Math.cos(z * .063 - x * .023);
    return -.72 + 25 * f * f * (3 - 2 * f) * Math.max(norte, este) * onda;
  }
  const suelo = [0x9c8d75, 0xa3947b, 0x9f9078, 0xa4967e, 0x998b74];
  L.de(TIERRA);
  const disco = new T.CircleGeometry(420, alta ? 112 : 64);
  disco.rotateX(-PI / 2);
  L.mete(disco, 0x9f917a, 0, -.735, 0);
  const paso = alta ? 8 : 12;
  function punto(u, v, dh = 0) {
    const [x, z] = mundo(u, v);
    return [x, altura(x, z) + dh, z];
  }
  for (let u = -288; u < 288; u += paso) {
    for (let v = -288; v < 288; v += paso) {
      const r = Math.hypot(u + paso / 2, v + paso / 2);
      if (r > 285) continue;
      const c = r < 102 ? 0xa39682 : elige(suelo);
      cara(TIERRA, c, punto(u, v), punto(u, v + paso),
        punto(u + paso, v + paso), punto(u + paso, v));
    }
  }

  // Viviendas inmediatas, con fachadas orientadas hacia su calle.
  function casa(x, z, w, d, a, fila, i) {
    const lateral = fila !== 0;
    const A = a + (lateral ? PI / 2 : PI);
    const W = lateral ? d : w, D = lateral ? w : d;
    const { p, b } = marco(x, z, A, -.56);
    const pisos = azar() < (fila === 2 ? .43 : .59) ? 2 : 1;
    const h = R(2.72, 3.04), H = pisos * h;
    const crudo = azar() < .21;
    const col = tono(elige(muros)), techo = tono(elige(techos));
    const metal = elige(hierros), F = D / 2;
    const retiro = pisos === 2 && azar() < .48 ? R(.55, 1.55) : 0;
    L.de(CONCRETO);
    b(W + .12, .25, D + .1, 0x928b80, 0, .055, 0);
    for (let q = 0; q < pisos; q++) {
      const r = q ? retiro : 0, f = F - r, base = q * h;
      L.de(crudo && q === pisos - 1 ? BLOCK : ESTUCO);
      b(W, h, D - r, q && azar() < .24 ? tono(elige(muros)) : col,
        0, base + h / 2, -r / 2);
      L.de(CONCRETO);
      b(W + .12, .15, D - r + .14, techo, 0, base + h, -r / 2);
      const local = fila === 2 && !q && i % 2 === 0;
      const garage = !q && (local || azar() < .51);
      const puerta = garage ? W * .49 : .97;
      const px = -W / 2 + puerta / 2 + .34;
      if (!q) {
        L.de(METAL);
        b(puerta, 2.22, .085, metal, px, 1.16, f + .045);
        b(puerta + .18, .12, .18, 0xaaa293, px, 2.31, f + .08);
        if (garage) {
          for (let k = 1; k < (alta ? 10 : 5); k++)
            b(puerta - .06, .025, .035, 0x77736a, px,
              .1 + k * 2.1 / (alta ? 10 : 5), f + .103);
        } else b(.055, .18, .05, 0xb1a48d, px + .33, 1.03, f + .11);
        if (local) {
          L.de(LAMINA);
          b(W + .14, .15, 1.05, elige([0x8e5141, 0x647a78, 0x947d57]),
            0, 2.52, f + .45);
        }
      }
      const n = q ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const wx = q ? (k ? .245 : -.245) * W : W * .25;
        const ww = Math.min(q ? 1.58 : 1.48, W * .28);
        const wy = base + 1.59, wz = f + .045;
        L.de(METAL);
        b(ww + .16, 1.34, .09, 0x877f72, wx, wy, wz);
        L.de(LISO);
        b(ww, 1.18, .055, elige(vidrios), wx, wy, wz + .065);
        L.de(METAL);
        b(.046, 1.21, .045, 0xc2bdb0, wx, wy, wz + .11);
        if (alta || !q) {
          for (let j = -2; j <= 2; j++)
            b(.025, 1.29, .025, metal, wx + j * ww / 5, wy, wz + .145);
          b(ww + .07, .032, .035, metal, wx, wy - .23, wz + .145);
        }
        L.de(CONCRETO);
        b(ww + .25, .08, .25, 0xb9b0a2, wx, wy - .67, wz + .045);
      }
      // Ventanas posteriores visibles desde el campus.
      for (let k = 0; k < 2; k++) {
        const u = (k ? .23 : -.23) * W;
        L.de(METAL);
        b(1.31, 1.13, .08, 0xb0a99d, u, base + 1.62, -F - .035);
        L.de(LISO);
        b(1.18, 1.01, .045, elige(vidrios), u, base + 1.62, -F - .095);
        if (alta) {
          L.de(METAL);
          b(.035, 1.03, .03, metal, u, base + 1.62, -F - .13);
        }
      }
    }
    const ph = R(.25, .53);
    L.de(crudo ? BLOCK : ESTUCO);
    for (const t of [-1, 1]) {
      b(.12, ph, D - retiro, col, t * (W / 2 - .06), H + ph / 2, -retiro / 2);
      b(W, ph, .12, col, 0, H + ph / 2, t > 0 ? F - retiro - .06 : -F + .06);
    }
    if (azar() < .46) {
      L.de(crudo ? BLOCK : ESTUCO);
      b(2.12, 2.08, 2.36, tono(elige(muros)), -W * .25, H + 1.08, -F + 1.48);
      L.de(CONCRETO);
      b(2.3, .13, 2.52, techo, -W * .25, H + 2.16, -F + 1.48);
    }
    const tx = W * .27, tz = -F + 1.35;
    const tin = azar() < .78 ? 0x252729 : 0xb9a785;
    L.de(CONCRETO);
    b(1.36, .27, 1.36, 0x948c80, tx, H + .19, tz);
    L.de(LISO);
    cil(.52, .59, 1.05, tin, ...p(tx, H + .87, tz), alta ? 12 : 7);
    cil(.22, .52, .17, tin, ...p(tx, H + 1.48, tz), alta ? 12 : 7);
    cil(.22, .22, .07, 0x303234, ...p(tx, H + 1.6, tz), 8);
    if (azar() < .57) {
      L.de(METAL);
      const u = W * .23, v = F - retiro - 1.12;
      tubo(p(u - .62, H + .43, v), p(u + .62, H + .43, v), .27, 0xc4c0b3, 9);
      for (const t of [-1, 1]) {
        b(.1, .24, .35, 0x777167, u + t * .43, H + .18, v);
        if (alta) cil(.23, .23, .05, 0xc4c0b3, ...p(u + t * .58, H + .43, v), 7);
      }
    }
    L.de(METAL);
    if (crudo || azar() < .32) {
      for (const t of [-1, 1]) for (let k = 0; k < (alta ? 3 : 1); k++) {
        const u = t * (W / 2 - .19) + k * .045;
        tubo(p(u, H, -F + .2), p(u + .025, H + R(.78, 1.42), -F + .2),
          .014, 0x694f3c, 4);
      }
    }
    if (azar() < .32) {
      const u = -W * .32, v = F - retiro - .75;
      tubo(p(u, H, v), p(u, H + 2.25, v), .025, metal);
      for (let j = 0; j < 3; j++)
        tubo(p(u - .43, H + 2.1 - j * .16, v), p(u + .43, H + 2.1 - j * .16, v),
          .015, 0x96938b, 4);
    }
    if (azar() < .41) {
      const v = .05;
      for (const t of [-1, 1])
        tubo(p(t * 1.45, H, v), p(t * 1.45, H + 1.55, v), .026, metal);
      tubo(p(-1.45, H + 1.48, v), p(1.45, H + 1.48, v), .012, metal, 3);
      L.de(LISO);
      for (let j = 0; j < 5; j++) {
        const h = R(.36, .78);
        b(R(.28, .48), h, .028, elige(ropa), -1.09 + j * .53, H + 1.46 - h / 2, v);
      }
    }
  }
  for (let i = 0; i < 13; i++) casa(-8 + i * 7.1, -49.5 + i * .86, 6.3, 8, -.12, 0, i);
  for (let i = 0; i < 10; i++) casa(87.5 - i * 3.1, -31 + i * 7.1, 9, 6.2, -.42, 1, i);
  for (let i = 0; i < 5; i++) casa(-43 - i * 3.6, -30 + i * 11, 10, 9, .18, 2, i);

  // Nave baja y patio de maniobras al sur.
  L.de(ASFALTO);
  caja(80, .11, 30, 0x858581, 50, -.635, 60);
  L.de(ESTUCO);
  caja(48, 2.38, 22, 0xb1afa5, 62, .59, 59);
  L.de(LAMINA);
  for (const t of [-1, 1]) {
    const g = new T.BoxGeometry(48.55, .12, 11.42);
    L.mete(g, t > 0 ? 0x859ba9 : 0x93a9b6, 62, 2.12, 59 + t * 5.65, 0, t * .056);
  }
  caja(48.7, .13, .36, 0x768e9e, 62, 2.48, 59);
  L.de(METAL);
  for (let i = 0; i <= (alta ? 40 : 20); i++) {
    const x = 38 + i * (alta ? 1.2 : 2.4);
    for (const t of [-1, 1])
      tubo([x, 2.48, 59], [x, 1.85, 59 + t * 11.3], .027, 0x718896, 4);
  }
  for (let i = 0; i < 4; i++) {
    caja(.075, 1.92, 3.75, 0x657078, 37.96, .39, 51 + i * 5.2);
    caja(.13, .1, 4, 0x93928b, 37.91, 1.4, 51 + i * 5.2);
  }
  L.de(CONCRETO);
  for (let i = 0; i < 10; i++)
    caja(5.1, .018, .09, 0xc6c2b3, 15, -.568, 47 + i * 2.65);

  // Manzanas periféricas. Volúmenes sin caras inferiores.
  const calle = [0x898782, 0x8f8c85, 0x858480];
  function libre(x, z, m) {
    if (x > -45 - m && x < 78 + m && z > -46 - m && z < 41 + m) return false;
    if (x > -66 - m && x < 95 + m && z > -59 - m && z < 77 + m) return false;
    return Math.hypot(x, z) < 264;
  }
  function volumen(u, v, w, d, h, col, roof, nave) {
    const [x, z] = mundo(u, v);
    const { p } = marco(x, z, ang);
    const a = w / 2, b = d / 2;
    const esquinas = [[-a, -b], [-a, b], [a, b], [a, -b]];
    const base = esquinas.map(([j, k]) => punto(u + j, v + k));
    const y = Math.max(...base.map(q => q[1])) + h;
    const top = esquinas.map(([j, k]) => p(j, y, k));
    const t = nave ? LAMINA : ESTUCO;
    for (let j = 0; j < 4; j++) {
      const k = (j + 1) % 4;
      const A = base[j].slice(), B = base[k].slice();
      A[1] -= .38; B[1] -= .38;
      cara(t, col, A, B, top[k], top[j]);
    }
    if (nave) {
      const m = p(-a, y + .63, 0), n = p(a, y + .63, 0);
      cara(LAMINA, roof, top[0], m, n, top[3]);
      cara(LAMINA, roof, m, top[1], top[2], n);
      cara(LAMINA, col, top[0], top[1], m, m);
      cara(LAMINA, col, top[2], top[3], n, n);
    } else cara(CONCRETO, roof, ...top);
    const dist = Math.hypot(x, z);
    if (dist < (alta ? 262 : 150)) {
      const pisos = h > 4.8 ? 2 : 1;
      for (let j = 0; j < pisos; j++) {
        const Y = y - 1.77 - j * 2.75;
        for (const side of [-1, 1]) {
          const f = side * (b + .024), q = elige(vidrios);
          const l = -a * .65, r = nave ? a * .68 : -a * .05;
          const pts = [p(l, Y, f), p(r, Y, f), p(r, Y + .91, f), p(l, Y + .91, f)];
          if (side < 0) pts.reverse();
          cara(LISO, q, ...pts);
          if (azar() < .34) { const o = p(0, 0, side * .05), c0 = p(0, 0, 0); prendidas.push(pts.map((v) => v.map((n, i) => n + o[i] - c0[i]))); }
        }
      }
      if (!nave && alta && dist < 215) {
        L.de(ESTUCO); const q = marco(x, z, ang, y), g = .16;
        q.b(w, .34, g, col, 0, .17, b - g / 2); q.b(w, .34, g, col, 0, .17, g / 2 - b); q.b(g, .34, d, col, a - g / 2, .17, 0); q.b(g, .34, d, col, g / 2 - a, .17, 0);
        if (azar() < .34 && z < 40) q.b(2.1, 2, 2.3, tono(elige(muros)), -a + 1.4, 1, -b + 1.5);
      }
      if (!nave && z < 40 && azar() < .62) {
        L.de(LISO);
        cil(.43, .52, 1.04, elige([0x303132, 0x393937, 0xb7a78c]),
          ...p(a * .49, y + .52, b * .45), alta ? 7 : 5);
      }
    }
  }
  const bu = 44, bv = 35;
  for (let i = -6; i <= 6; i++) for (let j = -8; j <= 8; j++) {
    const u = i * bu, v = j * bv;
    if (Math.hypot(u, v) > 278) continue;
    for (const dir of [0, 1]) {
      const n = alta ? 6 : 3;
      for (let k = 0; k < n; k++) {
        const U = u - bu / 2 + (dir ? 0 : k * bu / n);
        const Z = v - bv / 2 + (dir ? k * bv / n : 0);
        const W = dir ? 6.5 : bu / n, D = dir ? bv / n : 6.3;
        const [x, z] = mundo(U + W / 2, Z + D / 2);
        if (!libre(x, z, 6)) continue;
        const dh = dir ? .085 : .063;
        cara(ASFALTO, calle[dir], punto(U, Z, dh), punto(U, Z + D, dh),
          punto(U + W, Z + D, dh), punto(U + W, Z, dh));
      }
    }
    const industrial = azar() < .14;
    const nx = industrial ? 2 : alta ? 5 : 4;
    const nz = industrial ? 1 : 2;
    for (let k = 0; k < nx; k++) for (let q = 0; q < nz; q++) {
      const w = 35.5 / nx, d = 26.5 / nz;
      const U = u - 14 + (k + .5) * w, Z = v - 9.5 + (q + .5) * d;
      const [x, z] = mundo(U, Z);
      if (!libre(x, z, Math.hypot(w, d) * .51) || azar() < .095) continue;
      const bajo = z > 40 && z < 115 && x > -100 && x < 120;
      const h = bajo ? R(2.44, 3.32) : industrial ? R(3.8, 6.3) :
        (azar() < .53 ? R(2.65, 3.35) : R(5.3, 6.35));
      volumen(U, Z, w - R(.32, 1.1), d - R(1.1, 3.7), h,
        elige(muros), industrial ? elige([0x909da2, 0xa9b0ae, 0x8d9fa8]) : elige(techos), industrial);
    }
    if (azar() < (alta ? .78 : .45)) {
      const [x, z] = mundo(u + R(-14, 15), v - 10.4);
      if (libre(x, z, 3) && !(z > 40 && z < 115))
        V.arbol(x, z, altura(x, z), R(.64, 1.04), 0);
    }
  }
  vacia();

  // Banquetas ajustadas a las polilíneas existentes.
  function tramo(path, dist) {
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1], dx = path[i][0] - x, dz = path[i][1] - z;
      const h = Math.hypot(dx, dz);
      if (h < .001) continue;
      if (dist <= h || i === path.length - 1) {
        const t = sat(dist / h);
        return { x: x + dx * t, z: z + dz * t, a: Math.atan2(dx, dz) };
      }
      dist -= h;
    }
    return null;
  }
  const largo = path => path.slice(1).reduce((s, p, i) =>
    s + Math.hypot(p[0] - path[i][0], p[1] - path[i][1]), 0);
  const fuera = (x, z) => x < -45 || x > 78 || z < -46 || z > 41;
  for (const lado of [-1, 1]) {
    const path = lado < 0 ? via.oeste : via.este;
    const len = largo(path), n = Math.ceil(len / 2.4), d = len / n;
    for (let i = 0; i < n; i++) {
      const q = tramo(path, (i + .5) * d);
      if (!q) continue;
      const { p, b } = marco(q.x, q.z, q.a);
      const [x, , z] = p(lado * .86, 0, 0);
      if (!fuera(x, z)) continue;
      const rampa = i % 9 === 3 || i % 9 === 4;
      L.de(CONCRETO);
      b(1.68, rampa ? .105 : .19, d - .018, tono(0xaaa59a, R(.91, 1.03)),
        lado * .86, rampa ? -.492 : -.45, 0);
      b(.16, rampa ? .09 : .21, d - .012,
        !rampa && azar() < .42 ? elige([0xb7a05d, 0xc2a157, 0xa99a72]) : 0x99958b,
        lado * .095, rampa ? -.49 : -.445, 0);
      if (alta && i % 8 === 1 && !rampa) {
        L.de(METAL);
        cil(.255, .255, .024, 0x575858, ...p(lado * .81, -.346, .1), 12);
        b(.32, .012, .035, 0x393e3e, lado * .81, -.33, .1);
      }
    }
  }

  // Red aérea y luminarias de vapor.
  const postes = [], path = via.oeste, len = largo(path);
  for (let s = 5; s < len; s += 25.5) {
    const q = tramo(path, s);
    if (!q) continue;
    const { p, b } = marco(q.x, q.z, q.a);
    const [x, , z] = p(-.65, 0, 0);
    if (!fuera(x, z)) continue;
    const H = R(8.5, 9.25);
    L.de(CONCRETO);
    cil(.105, .185, H + .46, 0x99978e, x, (H - .46) / 2, z, alta ? 9 : 6);
    L.de(METAL);
    b(2.18, .095, .13, 0x635b4c, -.65, H - .47, 0);
    const hilos = [];
    for (const u of [-.88, 0, .88]) {
      const a = p(-.65 + u, H - .29, 0);
      cil(.052, .065, .18, 0x67685f, ...a, 6);
      hilos.push(a);
    }
    hilos.push(p(-.7, H - 2.45, 0));
    postes.push(hilos);
    if (postes.length % 3 === 1) {
      const tx = -1.03, ty = H - 1.62;
      L.de(METAL);
      b(.83, .1, .76, 0x666762, -.91, ty - .56, 0);
      cil(.34, .34, 1.02, 0x919b97, ...p(tx, ty, 0), alta ? 12 : 8);
      for (const dy of [-.48, .38, .52])
        cil(.365, .365, .055, 0x727d79, ...p(tx, ty + dy, 0), 10);
      for (const t of [-1, 1]) {
        cil(.046, .062, .19, 0x635b50, ...p(tx, ty + .63, t * .16), 6);
        tubo(p(tx, ty + .72, t * .16), p(-.65 + t * .88, H - .29, 0),
          .014, 0x393b38, 4);
      }
      b(.28, .39, .18, 0x787f7b, -.49, H - 2.53, .13);
    }
    const ly = H - 1.25;
    L.de(METAL);
    tubo(p(-.65, ly - .42, 0), p(.48, ly + .29, 0), .045, 0x858b88);
    tubo(p(.48, ly + .29, 0), p(1.83, ly + .42, 0), .039, 0x858b88);
    tubo(p(-.65, ly - .89, 0), p(.44, ly + .26, 0), .023, 0x737976);
    b(.71, .145, .34, 0x747b7b, 1.9, ly + .39, 0);
    L.de(LISO);
    b(.54, .062, .275, 0xe0d9bf, 1.96, ly + .29, 0);
    focos.push(p(1.96, ly + .22, 0));
    if (alta) {
      L.de(METAL);
      for (const y of [2.34, 2.52, ly - .42])
        cil(.166, .166, .052, 0x666b67, x, y, z, 9);
      b(.18, .24, .025, 0xb4aa87, -.65, 2.05, .16);
    }
  }

  // Flecha distinta para fuerza y telecomunicaciones.
  L.de(METAL);
  for (let i = 1; i < postes.length; i++) {
    const anterior = postes[i - 1], actual = postes[i];
    for (let j = 0; j < actual.length; j++) {
      if (!alta && j === 1) continue;
      const a = anterior[j], b = actual[j];
      const distancia = Math.hypot(b[0] - a[0], b[2] - a[2]);
      const flecha = distancia * (j === 3 ? .049 : .031);
      const n = alta ? 12 : 6;
      const curva = t => {
        const f = (Math.cosh(1) - Math.cosh(2 * t - 1)) / (Math.cosh(1) - 1);
        return [
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t - flecha * f,
          a[2] + (b[2] - a[2]) * t
        ];
      };
      let prev = a;
      for (let k = 1; k <= n; k++) {
        const sig = curva(k / n);
        tubo(prev, sig, j === 3 ? .023 : .014, 0x303331, alta ? 5 : 3);
        prev = sig;
      }
    }
  }

  // Topes bajos de asfalto con pintura erosionada.
  const eje = via.eje, longitud = largo(eje);
  for (const fr of [.068, .91]) {
    const q = tramo(eje, longitud * fr);
    if (!q || !fuera(q.x, q.z)) continue;
    const iz = tramo(via.oeste, largo(via.oeste) * fr);
    const de = tramo(via.este, largo(via.este) * fr);
    if (!iz || !de) continue;
    const ancho = Math.max(2, Math.hypot(iz.x - de.x, iz.z - de.z) - 1.1);
    const { p, b } = marco(q.x, q.z, q.a);
    const mitad = ancho / 2;
    const perfil = [[-.53, -.515], [-.31, -.455], [0, -.418],
      [.31, -.455], [.53, -.515]];
    for (let j = 1; j < perfil.length; j++) {
      const [v0, y0] = perfil[j - 1], [v1, y1] = perfil[j];
      cara(ASFALTO, 0x62615b, p(-mitad, y0, v0), p(-mitad, y1, v1),
        p(mitad, y1, v1), p(mitad, y0, v0));
      for (let u = -mitad + .19; u < mitad - .4; u += .85) {
        if (azar() < .11) continue;
        const w = R(.31, .46);
        cara(CONCRETO, elige([0xb5a165, 0xb9a76f, 0xa89968]),
          p(u, y0 + .006, v0), p(u, y1 + .006, v1),
          p(u + w, y1 + .006, v1), p(u + w, y0 + .006, v0));
      }
    }
    L.de(METAL);
    cil(.31, .31, .021, 0x50534f, ...p(-mitad * .63, -.506, 4.2),
      alta ? 14 : 8);
    if (alta) for (let k = -2; k <= 2; k++)
      b(.36, .009, .018, 0x393d3b, -mitad * .63, -.491, 4.2 + k * .075);
  }
  vacia();
  L.de(LISO);
  // luminarias lejanas: solo se notan de noche
  const lejanas = []; for (let i = 0; i < (alta ? 260 : 110); i++) { const a = azar() * TAU, d = 100 + 165 * Math.sqrt(azar()), x = Math.cos(a) * d, z = Math.sin(a) * d; if (libre(x, z, 4)) lejanas.push([x, altura(x, z) + R(5.6, 7.2), z]); }
  return { focos, lejanas, prendidas };
}
