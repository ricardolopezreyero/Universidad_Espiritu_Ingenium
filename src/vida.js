// RLR · lo que se mueve en el modelo 3D: gente caminando, jugadores, ping pong, coches y bandera. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';
let s = 23; const az = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646, uno = (a) => a[Math.floor(az() * a.length)];
const ROPA = [0x1d6b80, 0xb9512f, 0xe0a63a, 0x33485a, 0xf0ece2, 0x5f8f4a, 0x7d5a8c, 0xc7d3d8, 0x2b62b5], PIEL = [0xc99a78, 0xb98463, 0xe0b594, 0x9a6b4d], PELO = [0x1f1713, 0x3a261b, 0x5a3b24, 0x121212], PANT = [0x2b3a46, 0x3c5d80, 0x20262b, 0x8a7b66];

// RLR · una ruta es una línea por donde se camina; «ida» regresa por el mismo lado, «vuelta» da la vuelta
function ruta(p, { y = 0.1, piso = 0, vuelta = false, ancho = 0.7 } = {}) {
  const q = vuelta ? [...p, p[0]] : p, L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const total = L.at(-1);
  return { y, piso, ancho, total, en(d, lado, o) {
    let t, sen = 1; if (vuelta) t = ((d % total) + total) % total; else { const m = ((d % (2 * total)) + 2 * total) % (2 * total); if (m > total) { t = 2 * total - m; sen = -1; } else t = m; }
    let i = 1; while (i < L.length - 1 && L[i] < t) i++; const k = (t - L[i - 1]) / (L[i] - L[i - 1] || 1), a = q[i - 1], b = q[i], dx = (b[0] - a[0]) / (L[i] - L[i - 1] || 1), dz = (b[1] - a[1]) / (L[i] - L[i - 1] || 1);
    o.x = a[0] + (b[0] - a[0]) * k - dz * lado * sen; o.z = a[1] + (b[1] - a[1]) * k + dx * lado * sen; o.r = Math.atan2(dx * sen, dz * sen); return o;
  } };
}

export function vida({ quietos, canchas, mesas, pasillos, calle, banqueta, tapado, H }) {
  const g = new T.Group(), gente = [];
  const alta = (x) => gente.push({ e: 0.93 + az() * 0.13, f: az() * 6.28, ropa: uno(ROPA), piel: uno(PIEL), pelo: uno(PELO), pant: uno(PANT), mochila: az() > 0.45, piso: 0, ...x });
  const camina = (r, n) => { for (let i = 0; i < n; i++) { const d = az() * r.total * 2, lado = (0.25 + az()) * r.ancho; alta({ t: 'camina', r, d, lado, v: 1.05 + az() * 0.5, piso: r.piso }); if (az() > 0.55) alta({ t: 'camina', r, d: d + 0.15, lado: lado + 0.62, v: gente.at(-1).v, piso: r.piso }); } };
  camina(ruta([[-33.4, 23], [-27.4, 17.4], [-6, 19.6], [1, 20.3], [8, 21.2], [14.8, 20.8], [18.4, 23.6], [23, 22.4], [36, 22.6], [49, 23.2], [55.6, 18.6], [59.4, 6], [60.8, -5]]), 20);
  camina(ruta([[20.8, -15], [18.9, -10.6], [18.2, 6], [17.8, 8.6]]), 5);
  camina(ruta([[7, -34.5], [20, -32], [28, -29.6], [28, -24], [26.4, -18.8], [24.4, -19.2], [23.4, -28.4], [8.4, -31.8]], { vuelta: true }), 11);
  camina(ruta(banqueta, { ancho: 0.35, y: -0.5 }), 9);
  camina(ruta([[14.2, 18.9], [-27, 15.9]], { ancho: 0.4 }), 5);
  camina(ruta([[10.5, -4.6], [9.7, 10.6]], { y: 0.42, piso: 4, ancho: 0.4 }), 5);
  for (const k of [1, 2, 3]) for (const p of pasillos) camina(ruta(p, { y: 0.32, piso: k, ancho: 0.45 }), 5);
  quietos.forEach(([x, z, y]) => alta({ t: 'quieto', x, z, y, r: az() * 6.28 }));
  canchas.forEach(([cx, cz, w, l, n], c) => { for (let i = 0; i < n; i++) alta({ t: 'juega', cx, cz, w, l, a: 0.33 + az() * 0.22, b: 0.27 + az() * 0.2, f2: az() * 6.28, mochila: false, c, ropa: i % 2 ? 0xf6f5f0 : [0xb9512f, 0xf2b134, 0x1b3f52][c], pant: i % 2 ? 0xf6f5f0 : 0x20262b }); });
  mesas.forEach(([x, z], m) => { for (const l of [-1, 1]) alta({ t: 'ping', x: x + l * 2.05, z, l, m, r: l < 0 ? Math.PI / 2 : -Math.PI / 2, mochila: false }); });

  // cada parte del cuerpo es una sola malla repetida
  const mat = () => new T.MeshStandardMaterial({ roughness: 0.85 }), N = gente.length, P = {};
  const parte = (n, geo, col) => { const m = new T.InstancedMesh(geo, mat(), N); m.frustumCulled = false; const c = new T.Color(); gente.forEach((p, i) => m.setColorAt(i, c.set(col(p)))); P[n] = m; g.add(m); };
  parte('torso', new T.CapsuleGeometry(0.17, 0.36, 3, 8).scale(1.15, 1, 0.8), (p) => p.ropa); parte('cabeza', new T.IcosahedronGeometry(0.125, 1), (p) => p.piel); parte('pelo', new T.SphereGeometry(0.137, 8, 5, 0, 6.3, 0, 1.75), (p) => p.pelo);
  const pierna = new T.CapsuleGeometry(0.068, 0.66, 2, 6).translate(0, -0.4, 0), brazo = new T.CapsuleGeometry(0.045, 0.46, 2, 6).translate(0, -0.25, 0);
  parte('pi', pierna, (p) => p.pant); parte('pd', pierna, (p) => p.pant); parte('bi', brazo, (p) => p.ropa); parte('bd', brazo, (p) => p.ropa); parte('mochila', new T.BoxGeometry(0.27, 0.38, 0.16), (p) => (p.ropa === 0x1d6b80 ? 0xb9512f : 0x24404f));
  const sombra = new T.InstancedMesh(new T.CircleGeometry(0.34, 14).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x14262f, transparent: true, opacity: 0.24, depthWrite: false }), N); sombra.frustumCulled = false; g.add(sombra);
  const B = new T.Matrix4(), X = new T.Matrix4(), M = new T.Matrix4(), cero = new T.Matrix4().makeScale(0, 0, 0), o = {};
  const pon = (n, i, x, y, z, rx = 0) => { X.makeRotationX(rx).setPosition(x, y, z); P[n].setMatrixAt(i, M.multiplyMatrices(B, X)); };

  // pelotas: una por cancha y una por mesa
  const pel = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mat(), canchas.length + mesas.length); pel.frustumCulled = false; { const c = new T.Color(); for (let i = 0; i < pel.count; i++) pel.setColorAt(i, c.set(i < canchas.length ? 0xd9762f : 0xffffff)); } g.add(pel);

  // coches por la calle y un transporte del campus
  const autos = [], caja = (w, h, d, c, x, y, z, e) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: e || 0, emissiveIntensity: 0 })); m.position.set(x, y, z); return m; };
  const auto = (c, bus) => { const a = new T.Group(), L = bus ? 7.6 : 4.3, h = bus ? 2.3 : 0.62; a.add(caja(bus ? 2.3 : 1.82, h, L, c, 0, 0.4 + h / 2, 0), caja(bus ? 2.34 : 1.6, bus ? 0.85 : 0.55, bus ? L * 0.88 : 2.3, 0x23313b, 0, bus ? 1.95 : 1.22, bus ? 0 : -0.15)); if (bus) a.add(caja(2.36, 0.24, L + 0.02, 0xf2b134, 0, 1.1, 0)); for (const x of [-0.6, 0.6]) a.add(caja(0.34, 0.18, 0.06, 0xfff3cf, x, 0.72, L / 2 + 0.02, 0xffe6a8), caja(0.34, 0.16, 0.06, 0xa9322d, x, 0.72, -L / 2 - 0.02, 0xff2a1a)); for (const x of [-0.85, 0.85]) for (const z of [-L * 0.31, L * 0.31]) { const w = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.24, 12).rotateZ(Math.PI / 2), new T.MeshStandardMaterial({ color: 0x1d2226 })); w.position.set(x * (bus ? 1.2 : 1), 0.34, z); a.add(w); } g.add(a); return a; };
  const ida = ruta(calle), larg = ida.total;
  [[0xa9322d, 6.2, 0, 1], [0xf4f5f5, 6.2, 38, 1], [0x3c5d80, 6.6, 12, -1], [0x2f3841, 6.6, 66, -1], [0x1b5c70, 6.2, 82, 1, 1]].forEach(([c, v, d, sen, bus]) => autos.push({ a: auto(c, bus), v, d, sen }));

  // bandera
  const lienzo = document.createElement('canvas'); lienzo.width = 210; lienzo.height = 120; { const x = lienzo.getContext('2d'); ['#006847', '#ffffff', '#ce1126'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 70, 0, 70, 120); }); x.fillStyle = '#7a5a2e'; x.beginPath(); x.arc(105, 60, 15, 0, 7); x.fill(); }
  const bt = new T.CanvasTexture(lienzo); bt.colorSpace = T.SRGBColorSpace; const bg = new T.PlaneGeometry(3.2, 1.8, 12, 1).translate(1.6, 0, 0), bandera = new T.Mesh(bg, new T.MeshStandardMaterial({ map: bt, side: T.DoubleSide, roughness: 0.9 })); bandera.position.set(-23.3, 10.3, 21.6); g.add(bandera);

  let sinC = false;
  return { g, cuantos: N, sinCanchas(x) { sinC = x; },
    paso(t, alturas, abre) {
      gente.forEach((p, i) => {
        if ((p.piso && p.piso < 4 && abre < 0.03) || (sinC && p.t === 'juega')) { for (const k in P) P[k].setMatrixAt(i, cero); sombra.setMatrixAt(i, cero); return; }
        let x, y, z, r, sw = 0, bob = 0, br = 0, inc = 0;
        if (p.t === 'camina') { p.r.en(p.d + p.v * t, p.lado, o); x = o.x; z = o.z; r = o.r; y = p.r.y; const f = p.f + t * p.v * 4.6; sw = Math.sin(f) * 0.52; bob = Math.abs(Math.cos(f)) * 0.035; br = -sw * 0.75; }
        else if (p.t === 'juega') { const w = t * p.a, v = t * p.b; x = p.cx + Math.sin(w + p.f) * (p.w / 2 - 1.1); z = p.cz + Math.sin(v + p.f2) * (p.l / 2 - 2.6); const dx = Math.cos(w + p.f) * p.a * (p.w / 2 - 1.1), dz = Math.cos(v + p.f2) * p.b * (p.l / 2 - 2.6), vel = Math.hypot(dx, dz); r = Math.atan2(dx, dz); y = 0.12; const f = p.f + t * 8.5; sw = Math.sin(f) * Math.min(0.8, 0.2 + vel * 0.2); bob = Math.abs(Math.sin(f)) * 0.07; br = -sw - 0.4; inc = Math.min(0.16, vel * 0.04); p.x = x; p.z = z; }
        else if (p.t === 'ping') { const f = t * 2.6 + (p.l > 0 ? Math.PI : 0); x = p.x; z = p.z + Math.sin(t * 1.3 + p.m * 2 + p.l) * 0.35; r = p.r; y = 0.1; br = -0.9 - Math.max(0, Math.sin(f)) * 0.7; bob = Math.abs(Math.sin(f)) * 0.03; inc = 0.12; }
        else { x = p.x; z = p.z; y = p.y; r = p.r + Math.sin(t * 0.35 + p.f) * 0.5; br = Math.max(0, Math.sin(t * 0.8 + p.f)) * -0.7; bob = Math.sin(t * 1.6 + p.f) * 0.008; }
        if (sinC && !p.piso && tapado(x, z)) { for (const k in P) P[k].setMatrixAt(i, cero); sombra.setMatrixAt(i, cero); return; }
        y += p.piso ? alturas[p.piso] : 0; const e = p.e; B.makeRotationY(r).multiply(X.makeRotationX(inc)).multiply(X.makeScale(e, e, e)).setPosition(x, y + bob, z);
        pon('torso', i, 0, 1.13, 0); pon('cabeza', i, 0, 1.6, 0.01); pon('pelo', i, 0, 1.625, -0.012); pon('pi', i, -0.085, 0.86, 0, sw); pon('pd', i, 0.085, 0.86, 0, -sw); pon('bi', i, -0.235, 1.36, 0, br); pon('bd', i, 0.235, 1.36, 0, p.t === 'camina' || p.t === 'juega' ? -br : br * 0.3);
        if (p.mochila) pon('mochila', i, 0, 1.17, -0.21); else P.mochila.setMatrixAt(i, cero);
        sombra.setMatrixAt(i, M.makeTranslation(x + 0.12, y + 0.02, z - 0.1));
      });
      for (const k in P) P[k].instanceMatrix.needsUpdate = true; sombra.instanceMatrix.needsUpdate = true;
      const eq = canchas.map((_, c) => gente.filter((p) => p.t === 'juega' && p.c === c));
      eq.forEach((q, c) => { if (sinC) return pel.setMatrixAt(c, cero); const T1 = 1.9 + c * 0.3, n = Math.floor(t / T1), k = t / T1 - n, a = q[(n * 3) % q.length], b = q[(n * 3 + 3) % q.length]; if (!a || !b) return; const r = 0.13; pel.setMatrixAt(c, M.makeScale(r, r, r).setPosition(a.x + (b.x - a.x) * k, 1.2 + Math.sin(k * Math.PI) * 1.7, a.z + (b.z - a.z) * k)); });
      mesas.forEach(([x, z], m) => { const k = (t * 1.15 + m * 0.4) % 2, u = k < 1 ? k : 2 - k, a = 0.94 + Math.abs(Math.sin(u * Math.PI * 1.5)) * 0.34; pel.setMatrixAt(canchas.length + m, M.makeScale(0.045, 0.045, 0.045).setPosition(x - 1.6 + 3.2 * u, a, z + Math.sin(t * 1.3 + m) * 0.3)); });
      pel.instanceMatrix.needsUpdate = true;
      autos.forEach((c) => { const d = (((c.d + c.v * t) % larg) + larg) % larg, q = c.sen > 0 ? d : larg - d; ida.en(q, c.sen > 0 ? 1.25 : -1.5, o); c.a.position.set(o.x, -0.52, o.z); c.a.rotation.y = o.r + (c.sen > 0 ? 0 : Math.PI); });
      const bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); bp.setZ(i, Math.sin(x * 2.1 - t * 4.2) * 0.13 * x * 0.6); } bp.needsUpdate = true; bg.computeVertexNormals();
    },
    noche(si) { autos.forEach(({ a }) => a.children.forEach((m) => { if (m.material.emissive?.getHex()) m.material.emissiveIntensity = si ? 2.4 : 0; })); sombra.material.opacity = si ? 0.1 : 0.24; },
  };
}
