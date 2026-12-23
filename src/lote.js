// RLR · piezas sueltas que terminan en una sola malla, con color y tipo de material por vértice. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';
export const TIPO = { LISO: 0, CONCRETO: 1, ESTUCO: 2, ASFALTO: 3, PASTO: 4, MADERA: 5, LAMINA: 6, METAL: 7, BLOCK: 8, TIERRA: 9, PANEL: 10, LOSETA: 11 };
const E = new T.Euler(), Q = new T.Quaternion(), P = new T.Vector3(), U = new T.Vector3(1, 1, 1), M = new T.Matrix4(), K = new T.Color();
// las seis caras de una caja: normal y sus cuatro esquinas en signos
const CARAS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
  const u = n[1] ? [1, 0, 0] : [0, 1, 0], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  return [n, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [n[0] + u[0] * a + v[0] * b, n[1] + u[1] * a + v[1] * b, n[2] + u[2] * a + v[2] * b])];
});
export class Lote {
  constructor(nivel = 2) { this.nivel = nivel; this.t = this.n = this.ni = 0; this.crece(4096); }
  crece(c) {
    const pasa = (v, a) => { if (v) a.set(v); return a; }; this.c = c;
    this.p = pasa(this.p, new Float32Array(c * 3)); this.nn = pasa(this.nn, new Int8Array(c * 4)); this.k = pasa(this.k, new Uint16Array(c * 3)); this.tt = pasa(this.tt, new Uint8Array(c));
    this.cara = pasa(this.cara, new Int16Array(c * 4));
    this.indices = pasa(this.indices, new Uint32Array(c * 2));
  }
  // quien reserva solo vértices los escribe sueltos, de tres en tres, y el índice se arma solo
  cabe(n, ni) {
    this.suelto = ni === undefined; ni ??= n;
    const c = Math.max(this.n + n, Math.ceil((this.ni + ni) / 2));
    if (c > this.c) this.crece(Math.max(this.c * 2, c));
  }
  de(tipo) { this.t = tipo; return this; }
  vert(x, y, z, a, b, c, r, g, l) {
    const i = this.n++, j = i * 3, q = i * 4;
    if (this.suelto) this.indices[this.ni++] = i;
    this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z;
    this.nn[q] = Math.round(a * 127); this.nn[q + 1] = Math.round(b * 127); this.nn[q + 2] = Math.round(c * 127);
    this.k[j] = r; this.k[j + 1] = g; this.k[j + 2] = l; this.tt[i] = this.t;
  }
  // Distancia al centro y semiejes de la cara, en milímetros.
  plano(x, y, z, a, b, c) {
    const i = this.n * 4, u = Math.round((a ? -z * a : b ? x : x * c) * 1000);
    const v = Math.round((b ? -z * b : y) * 1000);
    if (Math.max(Math.abs(u), Math.abs(v)) > 32767) return;
    this.cara[i] = u; this.cara[i + 1] = v;
    this.cara[i + 2] = Math.abs(u); this.cara[i + 3] = Math.abs(v);
  }
  tinta(color) { K.set(color); return [K.r, K.g, K.b].map((v) => Math.min(1, Math.max(0, v)) * 65535); }
  mete(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const m = M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), U).elements;
    const a = geo.attributes.position, b = geo.attributes.normal, I = geo.index, n = I ? I.count : a.count;
    const [r, g, l] = this.tinta(color), base = this.n;
    this.cabe(a.count, n);
    for (let i = 0; i < n; i++) this.indices[this.ni++] = base + (I ? I.getX(i) : i);
    for (let j = 0; j < a.count; j++) {
      const X = a.getX(j), Y = a.getY(j), Z = a.getZ(j), A = b.getX(j), B = b.getY(j), C = b.getZ(j);
      if (geo.type === 'BoxGeometry') this.plano(X, Y, Z, A, B, C);
      this.vert(m[0] * X + m[4] * Y + m[8] * Z + m[12], m[1] * X + m[5] * Y + m[9] * Z + m[13], m[2] * X + m[6] * Y + m[10] * Z + m[14], m[0] * A + m[4] * B + m[8] * C, m[1] * A + m[5] * B + m[9] * C, m[2] * A + m[6] * B + m[10] * C, r, g, l);
    }
    return this;
  }
  caja(w, h, d, color, x, y, z, ry = 0) {
    const c = Math.cos(ry), s = Math.sin(ry), [r, g, l] = this.tinta(color); this.cabe(24, 36);
    for (const [n, e] of CARAS) {
      const i = this.n, f = this.indices;
      f[this.ni++] = i; f[this.ni++] = i + 1; f[this.ni++] = i + 2;
      f[this.ni++] = i; f[this.ni++] = i + 2; f[this.ni++] = i + 3;
      for (const q of e) {
        const X = q[0] * w / 2, Y = q[1] * h / 2, Z = q[2] * d / 2;
        this.plano(X, Y, Z, ...n);
        this.vert(x + c * X + s * Z, y + Y, z - s * X + c * Z, c * n[0] + s * n[2], n[1], -s * n[0] + c * n[2], r, g, l);
      }
    }
    return this;
  }
  cil(r1, r2, h, c, x, y, z, n = 10) { return this.mete(new T.CylinderGeometry(r1, r2, h, n), c, x, y, z); }
  bola(r, c, x, y, z, d = 1) { return this.mete(new T.IcosahedronGeometry(r, d), c, x, y, z); }
  malla(mat) {
    if (!this.n) return new T.Group();
    const g = new T.BufferGeometry(), n = this.n;
    g.setIndex(new T.BufferAttribute(this.indices.slice(0, this.ni), 1));
    g.setAttribute('aCara', new T.BufferAttribute(this.cara.slice(0, 4 * n), 4));
    g.setAttribute('position', new T.BufferAttribute(this.p.slice(0, n * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(this.nn.slice(0, n * 4), 4, true)); g.setAttribute('color', new T.BufferAttribute(this.k.slice(0, n * 3), 3, true)); g.setAttribute('aTipo', new T.BufferAttribute(this.tt.slice(0, n), 1));
    const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true;
    this.p = this.nn = this.k = this.tt = this.indices = this.cara = null;
    return m;
  }
}

// Agrupar vértices cercanos para las figuras pequeñas de los salones.
function silueta(g) {
  const a = g.attributes.position, celdas = new Map(), indice = [], puntos = [], tris = [];
  if (a.count<40 || !g.index || g.attributes.uv || g.attributes.color) return g;
  const caja = new T.Box3().setFromBufferAttribute(a), paso = caja.getSize(new T.Vector3());
  const v = new T.Vector3(), q = new T.Vector3();
  for (let i=0;i<a.count;i++) {
    v.fromBufferAttribute(a,i);
    q.copy(v).sub(caja.min).divide(paso).multiplyScalar(3.48).round();
    const k = q.x+q.y*8+q.z*64;
    if (!celdas.has(k)) {
      celdas.set(k,puntos.length);
      puntos.push({p:new T.Vector3(), n:0});
    }
    const j = celdas.get(k);
    puntos[j].p.add(v); puntos[j].n++; indice.push(j);
  }
  const t = g.index.array;
  for (let i=0;i<t.length;i+=3) {
    const x=indice[t[i]], y=indice[t[i+1]], z=indice[t[i+2]];
    if (x!==y && y!==z && z!==x) tris.push(x,y,z);
  }
  if (!tris.length || tris.length>t.length*.69) return g;
  const p = puntos.flatMap(({p,n})=>p.multiplyScalar(1/n).toArray());
  const geo = new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setIndex(tris);
  geo.computeVertexNormals();
  return geo;
}

// En el mapa móvil cada texel ya cubre varios centímetros.
export function siluetas(grupo) {
  const bajas = new Map();
  grupo.traverse(m => {
    if (!m.isInstancedMesh || !m.material.isMeshStandardMaterial || m.count<20) return;
    if (!bajas.has(m.geometry)) bajas.set(m.geometry,silueta(m.geometry));
  });
  return bajas;
}

export function salones(pisos) {
  const lotes = [], reducidas = new Map(), caja = new T.Box3();
  for (const piso of pisos) piso.userData.dentro?.traverse(m => {
    if (!m.isMesh) return;
    const g = m.geometry;
    // El signo de la altura distingue caras interiores, al abrigo de la lluvia.
    const medidas = g.attributes.aCara;
    if (medidas) for (let j=3;j<medidas.array.length;j+=4) medidas.array[j]=-Math.abs(medidas.array[j]);
    if (!m.isInstancedMesh) return;
    if (!reducidas.has(g)) {
      if (medidas) {
        // Patas de menos de medio píxel en la vista del conjunto.
        const h = new T.BufferGeometry(), idx = [], I = g.index.array;
        for (const [k,a] of Object.entries(g.attributes)) h.setAttribute(k,a);
        for (let i=0;i<I.length;i+=3)
          if (g.attributes.aTipo.getX(I[i])!==TIPO.METAL) idx.push(I[i],I[i+1],I[i+2]);
        h.setIndex(idx);
        reducidas.set(g,h);
      } else reducidas.set(g,silueta(g));
    }
    m.computeBoundingBox();
    lotes.push([m,piso,g,reducidas.get(g)]);
  });
  return (cam,alto) => {
    const foco = alto*cam.projectionMatrix.elements[5]*.5;
    for (const [m,piso,g,simple] of lotes) {
      if (!piso.userData.dentro.visible) continue;
      const distancia = caja.copy(m.boundingBox).translate(piso.position).distanceToPoint(cam.position);
      m.geometry = distancia > foco*(g.attributes.aTipo ? .052 : .031) ? simple : g;
    }
  };
}
