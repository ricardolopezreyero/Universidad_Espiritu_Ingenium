// RLR · piezas sueltas que terminan en una sola malla, con color y tipo de material por vértice. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';
export const TIPO = { LISO: 0, CONCRETO: 1, ESTUCO: 2, ASFALTO: 3, PASTO: 4, MADERA: 5, LAMINA: 6, METAL: 7, BLOCK: 8, TIERRA: 9, PANEL: 10, LOSETA: 11 };
const E = new T.Euler(), Q = new T.Quaternion(), P = new T.Vector3(), U = new T.Vector3(1, 1, 1), M = new T.Matrix4(), K = new T.Color();
// las seis caras de una caja: normal y sus cuatro esquinas en signos
const CARAS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
  const u = n[1] ? [1, 0, 0] : [0, 1, 0], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  return [n, [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].map(([a, b]) => [n[0] + u[0] * a + v[0] * b, n[1] + u[1] * a + v[1] * b, n[2] + u[2] * a + v[2] * b])];
});
export class Lote {
  constructor(nivel = 2) { this.nivel = nivel; this.t = 0; this.n = 0; this.crece(4096); }
  crece(c) {
    const pasa = (v, a) => { if (v) a.set(v); return a; }; this.c = c;
    this.p = pasa(this.p, new Float32Array(c * 3)); this.nn = pasa(this.nn, new Int8Array(c * 4)); this.k = pasa(this.k, new Uint16Array(c * 3)); this.tt = pasa(this.tt, new Uint8Array(c));
  }
  cabe(n) { if (this.n + n > this.c) this.crece(Math.max(this.c * 2, this.n + n)); }
  de(tipo) { this.t = tipo; return this; }
  vert(x, y, z, a, b, c, r, g, l) { const i = this.n++, j = i * 3, q = i * 4; this.p[j] = x; this.p[j + 1] = y; this.p[j + 2] = z; this.nn[q] = a * 127; this.nn[q + 1] = b * 127; this.nn[q + 2] = c * 127; this.k[j] = r; this.k[j + 1] = g; this.k[j + 2] = l; this.tt[i] = this.t; }
  tinta(color) { K.set(color); return [K.r, K.g, K.b].map((v) => Math.min(1, Math.max(0, v)) * 65535); }
  mete(geo, color, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const m = M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), U).elements, a = geo.attributes.position, b = geo.attributes.normal, I = geo.index, n = I ? I.count : a.count, [r, g, l] = this.tinta(color); this.cabe(n);
    for (let i = 0; i < n; i++) { const j = I ? I.getX(i) : i, X = a.getX(j), Y = a.getY(j), Z = a.getZ(j), A = b.getX(j), B = b.getY(j), C = b.getZ(j); this.vert(m[0] * X + m[4] * Y + m[8] * Z + m[12], m[1] * X + m[5] * Y + m[9] * Z + m[13], m[2] * X + m[6] * Y + m[10] * Z + m[14], m[0] * A + m[4] * B + m[8] * C, m[1] * A + m[5] * B + m[9] * C, m[2] * A + m[6] * B + m[10] * C, r, g, l); }
    return this;
  }
  caja(w, h, d, color, x, y, z, ry = 0) {
    const c = Math.cos(ry), s = Math.sin(ry), [r, g, l] = this.tinta(color); this.cabe(36);
    for (const [n, e] of CARAS) for (const q of e) { const X = (q[0] * w) / 2, Z = (q[2] * d) / 2; this.vert(x + c * X + s * Z, y + (q[1] * h) / 2, z - s * X + c * Z, c * n[0] + s * n[2], n[1], -s * n[0] + c * n[2], r, g, l); }
    return this;
  }
  cil(r1, r2, h, c, x, y, z, n = 10) { return this.mete(new T.CylinderGeometry(r1, r2, h, n), c, x, y, z); }
  bola(r, c, x, y, z, d = 1) { return this.mete(new T.IcosahedronGeometry(r, d), c, x, y, z); }
  malla(mat) {
    if (!this.n) return new T.Group();
    const g = new T.BufferGeometry(), n = this.n;
    g.setAttribute('position', new T.BufferAttribute(this.p.slice(0, n * 3), 3)); g.setAttribute('normal', new T.BufferAttribute(this.nn.slice(0, n * 4), 4, true)); g.setAttribute('color', new T.BufferAttribute(this.k.slice(0, n * 3), 3, true)); g.setAttribute('aTipo', new T.BufferAttribute(this.tt.slice(0, n), 1));
    const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; this.p = this.nn = this.k = this.tt = null; return m;
  }
}
