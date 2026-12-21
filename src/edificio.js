// RLR · edificio y predio en 3D, a partir de la geometría que entrega el servidor. Ricardo López Reyero
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const _RLR = 'Ricardo López Reyero';
const C = { gris: 0xd3d5d3, losa: 0xb4b9b9, vidrio: 0x2f8fa3, barro: 0xb9512f, sol: 0xf2b134, pasto: 0x7ea36b, piso: 0xcfccc3, asfalto: 0x8a9299, cancha: 0x7f9fb5, nuevo: 0x4db6c9 };
const H = 3.7;

export function edificio(caja, geo, alTocar) {
  const g = geo.m, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  caja.prepend(r.domElement);
  const es = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, 1, 600);
  cam.position.set(-52, 62, 96);
  const ct = new OrbitControls(cam, r.domElement);
  ct.target.set(14, 3, 0); ct.enableDamping = !quieto; ct.maxPolarAngle = 1.45; ct.minDistance = 45; ct.maxDistance = 210; ct.enablePan = false; ct.enableZoom = false;
  es.add(new T.HemisphereLight(0xeaf4fb, 0x9a8f7e, 1.7));
  const sol = new T.DirectionalLight(0xfff1d8, 2.5); sol.position.set(-60, 85, 45); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); Object.assign(sol.shadow.camera, { left: -85, right: 85, top: 85, bottom: -85, far: 260 }); sol.shadow.bias = -0.0006; es.add(sol);
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.82, ...o });
  const forma = (p) => new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z)));
  const prisma = (p, alto, m, y = 0) => { const q = new T.ExtrudeGeometry(forma(p), { depth: alto, bevelEnabled: false }); q.rotateX(-Math.PI / 2); const k = new T.Mesh(q, m); k.position.y = y; k.castShadow = k.receiveShadow = true; return k; };
  const cubo = (w, h, d, m, x, y, z, ry = 0) => { const k = new T.Mesh(new T.BoxGeometry(w, h, d), m); k.position.set(x, y, z); k.rotation.y = ry; k.castShadow = k.receiveShadow = true; return k; };

  // RLR · terreno por zonas
  es.add(prisma(g.predio, 0.5, mat(C.piso), -0.5));
  es.add(prisma(g.estacionamiento, 0.06, mat(C.asfalto)));
  es.add(prisma(g.patios, 0.06, mat(0xbdb8aa)));
  const canchas = prisma(g.canchas, 0.06, mat(C.cancha)); es.add(canchas);
  es.add(prisma(g.loma, 3, mat(C.pasto)));
  const arbol = (x, z, y = 0, s = 1) => { es.add(cubo(0.4 * s, 2 * s, 0.4 * s, mat(0x6b4f3a), x, y + s, z)); const c = new T.Mesh(new T.IcosahedronGeometry(1.9 * s, 1), mat(0x567f4a)); c.position.set(x, y + 3.1 * s, z); c.castShadow = true; es.add(c); };
  [[66, -20, 3, 1.3], [60, -14, 3, 1], [70, -27, 3, 1.1], [52, -13, 3, 0.9], [63, -5, 0, 1.1], [60, 6, 0, 1.2], [57, 17, 0, 1.1], [53, 25, 0, 1], [40, 26.3, 0, 0.8], [31, 26.6, 0, 0.8], [16, -33, 0, 0.9], [29, -33, 0, 1]].forEach((a) => arbol(...a));
  // canchas: líneas y tableros
  const linea = new T.LineBasicMaterial({ color: 0xffffff });
  const marco = (x, z, w, d, ry) => { const q = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(w, d)), linea); q.rotation.set(-Math.PI / 2, 0, ry); q.position.set(x, 0.12, z); es.add(q); return q; };
  const deportes = [marco(30, 6.5, 15, 25, 0.05), marco(48, 6, 14, 22, 0.05)];
  [[30, -6.5], [30, 19], [48, -5.5], [47, 17]].forEach(([x, z]) => { const a = cubo(0.2, 3.2, 0.2, mat(0x444c55), x, 1.6, z), b = cubo(1.8, 1.1, 0.1, mat(0xffffff), x, 3.3, z); es.add(a, b); deportes.push(a, b); });
  // RLR · mesa de ping pong en el patio (sin ping pong no hay campus)
  es.add(cubo(2.74, 0.08, 1.52, mat(0x1d5c8f), 8.5, 0.8, -24), cubo(2.3, 0.7, 0.1, mat(0x39424c), 8.5, 0.4, -24), cubo(0.03, 0.17, 1.7, mat(0xffffff), 8.5, 0.92, -24));
  // juegos
  es.add(cubo(6.5, 0.05, 5, mat(0x4f8a45), 27, 0.1, -14.6), cubo(2, 2.4, 2, mat(0xa9703f), 28.5, 1.2, -14.8), cubo(3.4, 0.15, 0.9, mat(0x2b62b5), 25.6, 1.1, -14.8));
  // coches del frente
  const tonos = [0xffffff, 0x2c3540, 0xb02e2e, 0x9aa3ab, 0x3a5a7d];
  for (let k = 0; k < 18; k++) { const f = k < 9 ? 0 : 1, i = k % 9; es.add(cubo(1.8, 1.3, 4.2, mat(tonos[(k * 3) % 5]), -14 + i * 3.1 + f * 0.3, 0.75, 26.5 + f * 7.4 + i * 0.25, -0.05)); }

  // RLR · edificio: estacionamiento + tres pisos + gimnasio en la azotea
  const contorno = g.edificio, orden = contorno.map((p, i) => [p, contorno[(i + 1) % contorno.length]]);
  const pisos = [];
  const dentro = (x, z) => { let d = false; for (let i = 0, j = contorno.length - 1; i < contorno.length; j = i++) { const [a, b] = contorno[i], [c, e] = contorno[j]; if ((b > z) !== (e > z) && x < ((c - a) * (z - b)) / (e - b) + a) d = !d; } return d; };
  const fachada = (grupo, tipo) => {
    const mv = mat(C.vidrio, { roughness: 0.16, metalness: 0.35 }), mb = mat(C.barro);
    orden.forEach(([a, b]) => {
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ry = -Math.atan2(dz, dx); if (L < 3) return;
      const nx = dz / L, nz = -dx / L, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, fuera = dentro(mx + nx * 0.6, mz + nz * 0.6) ? -1 : 1;
      const n = Math.floor((L - 1.2) / 3.1), paso = (L - 1.2) / n;
      for (let i = 0; i < n; i++) { const t = (0.6 + paso * (i + 0.5)) / L; grupo.add(cubo(paso - 0.22, 1.7, 0.16, mv, a[0] + dx * t + nx * fuera * 0.06, 2, a[1] + dz * t + nz * fuera * 0.06, ry)); }
      grupo.add(cubo(L + 0.3, 0.75, 0.42, tipo === 'barro' ? mb : mat(C.losa), mx + nx * fuera * 0.12, H - 0.38, mz + nz * fuera * 0.12, ry));
    });
  };
  const datos = [['Estacionamiento', 'pb'], ['Piso 1', 'p1'], ['Piso 2', 'p2'], ['Piso 3', 'p3']];
  datos.forEach(([nombre, id], k) => {
    const gr = new T.Group(); gr.userData = { id, nombre, y: k * H };
    const m = mat(k ? C.gris : 0x9ea5a8);
    if (k === 0) {
      gr.add(prisma(contorno, 0.12, mat(0x787f85)), prisma(contorno, 0.35, m, H - 0.35));
      for (let x = -26; x < 20; x += 7.2) for (let z = -42; z < 19; z += 7.2) if (dentro(x, z)) { gr.add(cubo(0.45, H - 0.3, 0.45, mat(0xc9c5b8), x, H / 2, z), cubo(0.6, 1, 0.6, mat(C.sol), x, 0.5, z)); if ((x + z * 3) % 2 > 0.6) gr.add(cubo(1.8, 1.3, 4.1, mat(tonos[Math.abs(Math.round(x + z)) % 5]), x + 2.6, 0.75, z)); }
    } else { gr.add(prisma(contorno, H, m)); fachada(gr, k === 2 ? 'barro' : 'losa'); }
    gr.userData.mat = m; es.add(gr); pisos.push(gr);
  });
  const techo = new T.Group(); techo.userData = { id: 'gym', nombre: 'Gimnasio', y: 4 * H };
  const mg = mat(0xf3f4f2); techo.userData.mat = mg;
  techo.add(prisma(g.gimnasio, 3, mg), prisma(g.edificio, 0.3, mat(0xc5c7c3)));
  es.add(techo); pisos.push(techo);
  const torre = new T.Mesh(new T.CylinderGeometry(2.7, 2.7, 4 * H + 1.2, 28), mat(0xe2e3e0)); torre.position.set(-17.6, 2 * H + 0.6, -22.8); torre.castShadow = true; es.add(torre);
  const tapa = new T.Mesh(new T.CylinderGeometry(2.8, 2.8, 0.4, 28), mat(C.barro)); tapa.position.set(-17.6, 4 * H + 1.3, -22.8); es.add(tapa);

  // RLR · edificio nuevo posible (translúcido)
  const nuevo = new T.Group(); for (let k = 0; k < geo.nuevoPisos; k++) { const q = prisma(g.nuevo, H - 0.35, new T.MeshStandardMaterial({ color: C.nuevo, transparent: true, opacity: 0.62, roughness: 0.3 }), k * H + 0.2); nuevo.add(q, prisma(g.nuevo, 0.3, mat(0xffffff), (k + 1) * H - 0.15)); }
  nuevo.visible = false; es.add(nuevo);

  // etiquetas
  const etq = pisos.map((p) => { const d = document.createElement('button'); d.type = 'button'; d.className = 'etq'; d.dataset.piso = p.userData.id; d.onclick = () => alTocar?.(p.userData.id); caja.append(d); return d; });
  const cx = -28, cz = 10; let abre = 0, meta = 0, pedir = true;
  const pinta = () => { const w = caja.clientWidth, h = caja.clientHeight; if (!w) return; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 560 ? 48 : 36; cam.updateProjectionMatrix(); pedir = true; };
  new ResizeObserver(pinta).observe(caja); pinta();
  ct.addEventListener('change', () => (pedir = true));
  const v = new T.Vector3(); let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; pedir = true; }).observe(caja);
  r.setAnimationLoop(() => {
    if (!visible) return;
    if (Math.abs(meta - abre) > 0.002) { abre = quieto ? meta : abre + (meta - abre) * 0.12; pedir = true; }
    ct.update(); if (!pedir) return; pedir = false;
    pisos.forEach((p, k) => { p.position.y = p.userData.y + abre * k * 5; });
    torre.visible = tapa.visible = abre < 0.05;
    r.render(es, cam);
    const w = caja.clientWidth, h = caja.clientHeight; let antes = -99;
    [...pisos.keys()].reverse().forEach((k) => { const p = pisos[k]; v.set(cx, p.position.y + (k === 4 ? 2.2 : H / 2), cz).project(cam); const y = Math.max((1 - v.y) / 2 * h, antes + 30); antes = y; etq[k].style.transform = `translate(${Math.max(8, Math.min(w - 190, (v.x + 1) / 2 * w - 150))}px,${y - 13}px)`; });
  });
  return {
    etiquetas(t) { etq.forEach((d) => { d.textContent = t[d.dataset.piso] || ''; d.hidden = !t[d.dataset.piso]; }); pedir = true; },
    escenario({ usa, nuevo: n }) { pisos.forEach((p) => { const on = usa.includes(p.userData.id); p.userData.mat.color.set(on ? C.sol : p.userData.id === 'pb' ? 0x9ea5a8 : C.gris); }); etq.forEach((d) => d.classList.toggle('on', usa.includes(d.dataset.piso))); nuevo.visible = !!n; deportes.forEach((d) => (d.visible = !n)); pedir = true; },
    separar(si) { meta = si ? 1 : 0; pedir = true; },
    girar(a) { const o = cam.position.clone().sub(ct.target).applyAxisAngle(new T.Vector3(0, 1, 0), a); cam.position.copy(ct.target).add(o); pedir = true; },
    acercar(k) { const o = cam.position.clone().sub(ct.target); o.setLength(Math.max(45, Math.min(210, o.length() * k))); cam.position.copy(ct.target).add(o); pedir = true; },
    arriba() { cam.position.set(14, 150, 1); pedir = true; },
  };
}
