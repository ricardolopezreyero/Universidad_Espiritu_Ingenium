// RLR · npm run prueba — revisa el modelo con un caso inventado y, si está en esta máquina, con el expediente
import { arranque, credito, corrida, metaPara, cupo, mensualidad, tir, fondo, cajones, cohortes, sostiene, ritmo, permanencia, curva, caso } from '../src/modelo.js';
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert';
assert(Math.abs(mensualidad(1e6, 0.12, 1) - 88848.79) < 0.01);
assert(Math.abs(tir([-100, 60, 60]) - 0.13066) < 1e-4);
assert(Math.abs(tir([-100, 121], 1) - 0.1) < 1e-6, 'los meses antes de abrir también cuentan');
const S = { precioUSD: 1e6, tc: 20, enganche: 0.2, tasa: 0.1, anios: 10, colegiatura: 5000, margen: 0.3, mesesCobro: 12, renta: 0, cierre: 0.05, pisoM2: 1000, pisosLibres: 2, obraNueva: 15000, cupo: { aulas: 0.55, m2Alumno: 1.8, turnos: 2, ocupacion: 0.85 }, remodelaCosto: 5000, mesesPrevios: 6, exteriores: 1e6, equipoLugar: 5000, laboratorios: 2e6, conversion: 0.05, costoProspecto: 100, marca: 5e5, nominaPrevia: 1e5, permisos: 1e6, imprevistos: 0.1, variable: 0.25, fijoMinimo: 0.2, aumento: 0.04, parte: 0.7 };
const c = credito(S); let s = c.prestamo; for (let k = 0; k < 120; k++) s = s * (1 + S.tasa / 12) - c.pago;
assert(Math.abs(s) < 1, 'el crédito termina en cero');
assert(c.alumnos * c.porAlumno >= c.pago && (c.alumnos - 1) * c.porAlumno < c.pago);
assert.equal(cupo(1000, S.cupo).lugares, 305);
const r = corrida(S, 1000); assert(r.filas[9].saldo < 1 && r.capital >= r.inicial);
const f = r.filas[4]; assert(Math.abs(f.operacion / f.ingreso - S.margen) < 1e-9, 'al llegar a la meta el margen es el pedido');
const m = metaPara(S, 0.2); assert(corrida(S, m).tirInversionista >= 0.2 && corrida(S, m - 10).tirInversionista < 0.2);
if (existsSync('privado/datos.json')) { const P = JSON.parse(readFileSync('privado/datos.json')).supuestos, q = metaPara(P, 0.2); console.log('expediente:', credito(P).alumnos, 'pagan el crédito;', q, 'dan 20 %; capital', (corrida(P, q).capital / 1e6).toFixed(1), 'M'); }
const a = arranque(S, 1000); assert.equal(a.primeros, 200); assert(Math.abs(a.lineas.marketing - (200 / 0.05 * 100 + 5e5)) < 1);
assert(Math.abs(Object.values(a.lineas).reduce((x, y) => x + y, 0) - a.total) < 1 && Math.abs(r.compra + a.total - r.inicial) < 1);
assert(Math.abs(r.compra + a.total + r.creceConCapital + r.trabajo - r.capital) < 1 && r.trabajo >= 0);
// ninguna mensualidad se pierde: lo pagado antes y después de abrir liquida el crédito
const pagado = a.lineas.creditoPrevio + r.filas.reduce((x, f) => x + f.deuda, 0); assert(Math.abs(pagado - c.pago * 120) < 1);
// RLR · el fideicomiso: no se pierde un peso, los dos fundadores reciben lo mismo y la operación recupera antes de los porcentajes
const T = { honorario: 0.03, honorarioArranque: 0.03, sueldoDirector: 5e4, partes: { propiedad: 0.3, operacion: 0.4, fundador: 0.15 }, preferente: 0.07, adelanto: 0.05, reinversion: 0.1, isr: 0.3, multiplo: 5, rentas: 1e4, cajonesHay: 50, costoCajon: 1e5, usoCajon: 0.5, cuotaCajon: 20, diasCajon: 200, sabado: 0, cuotaSabado: 4000, margenSabado: 0.3, servicios: 3e6, personalidad: 4e6, ia: 1e6, fideicomiso: 5e5 };
assert(Math.abs(T.partes.propiedad + T.partes.operacion + 2 * T.partes.fundador - 1) < 1e-9);
for (const n of [300, 1000, 2000, 4000]) {
  const q = fondo(S, T, n); let puesto = q.abrir, devuelto = 0;
  for (const x of q.filas) {
    assert(Math.abs(x.ebitda - x.isr - x.ptu - x.inversion - x.libre) < 1 && Math.abs(x.libre - x.fondo - x.propiedad - x.operador - 2 * x.fundador) < 1, 'lo que entra es lo que se reparte');
    assert(Math.abs(x.pisos + x.cajon - x.inversion) < 1);
    if (x.operador < 0) puesto -= x.operador; else devuelto += x.operador;
    if (x.libre > 0 && x.fundador > x.libre * T.adelanto + 1) assert(devuelto + 1 >= puesto, 'primero recupera la operación');
    const sig = q.filas[x.anio]; if (sig) assert(x.cajones >= cajones(n * [0.2, 0.45, 0.7, 0.9, 1][Math.min(x.anio, 4)], S.pisoM2 * Math.min(2, Math.max(1, Math.ceil((n * [0.2, 0.45, 0.7, 0.9, 1][Math.min(x.anio, 4)]) / cupo(S.pisoM2, S.cupo).alumnos))), S.cupo).porTurno, 'los cajones están listos antes del ciclo');
  }
  assert(Math.abs(puesto - q.puesto) < 1 && Math.abs(q.total - q.compra - q.puesto) < 1 && Math.abs(Object.values(q.lineas).reduce((x, y) => x + y, 0) - q.abrir) < 1);
  for (const costoVenta of [0, 0.2, 0.9]) { const v = fondo(S, { ...T, costoVenta }, n), z = v.sale; assert(Math.abs(z.propiedad + z.operacion + 2 * z.fundador - v.venta) < 1 && z.operacion > -1 && z.fundador > -1, 'la venta reparte justo lo que entra'); assert(z.propiedad + 1 >= Math.min(v.venta, q.compra), 'la propiedad recupera hasta donde alcance'); }
  assert(Math.abs(q.filas[9].valor - ((q.filas[9].ebitda + q.filas[8].ebitda) / 2) * T.multiplo) < 1 || q.filas[9].valor === 0, 'el valor usa los dos últimos años');
}
{ const q = fondo(S, { ...T, honorario: 0.02, honorarioArranque: 0.04, rampa: [0.3, 0.6, 0.8, 0.9, 1] }, 1000); assert.deepEqual(q.filas.slice(0, 6).map((x) => +(x.honorario / x.ingreso).toFixed(4)), [0.04, 0.04, 0.04, 0.03, 0.02, 0.02]); assert.equal(q.filas[1].alumnos, 600); }
// RLR · pico del año, colegiatura inicial, reparto a trabajadores y captación
{ const rampa = [0.2, 0.5, 0.8, 0.95, 1], pico = [0.3, 0.6, 0.9, 1, 1], b = fondo(S, { ...T, rampa }, 1500), p = fondo(S, { ...T, rampa, pico }, 1500), u = fondo(S, { ...T, rampa, tarifaInicial: 0.9 }, 1500), w = fondo(S, { ...T, rampa, ptu: 0.1 }, 1500);
  assert(p.filas[0].cajones > b.filas[0].cajones && p.filas[0].ingreso === b.filas[0].ingreso && p.filas[0].pico === 450, 'el pico pide cajones, no ingresos');
  assert.deepEqual(u.filas.slice(0, 4).map((x, i) => +(x.ingreso / b.filas[i].ingreso).toFixed(6)), [0.9, 0.9, 1, 1]);
  assert(w.filas[0].ptu === 0 && w.filas[5].ptu > 0 && w.tirOperacion < b.tirOperacion && b.filas.every((x) => x.ptu === 0));
  const N = { ...T, nuevos: [400, 500, 600], metaNuevos: 2000 }; assert.equal(fondo(S, N, 1000).primeros, 200); assert.equal(fondo(S, N, 2000).primeros, 400); }
assert(fondo(S, T, 2000).tirOperacion > fondo(S, T, 1000).tirOperacion && fondo(S, { ...T, honorario: 0.01 }, 2000).tirOperacion > fondo(S, T, 2000).tirOperacion && fondo(S, { ...T, sabado: 300 }, 2000).tirOperacion > fondo(S, T, 2000).tirOperacion);
const cj = cajones(600, 1000, S.cupo); assert.equal(cj.fijos, 1 + 8 + 15); assert.equal(cj.porTurno, 24 + 100); assert(cj.alcanza(124) === 600);
assert.equal(Math.round(sostiene(2000, 1)), 600); assert.deepEqual(cohortes([300, 300], 1), [300, 600]); assert(Math.abs(cohortes(Array(8).fill(sostiene(2000, 0.85)), 0.85, 10, [1 / 3, 1 / 3, 1 / 3])[7] - 2000) < 2);
// RLR · el abandono del primer año: con la misma retención todos los años no cambia nada, y con más abandono al inicio hacen falta más nuevos
assert.deepEqual(cohortes([300, 300], 0.85, 10, undefined, 0.85), cohortes([300, 300], 0.85)); assert(Math.abs(permanencia(1) - 10 / 3) < 1e-9 && permanencia(0.9, 10, 0.75) < permanencia(0.85) && sostiene(2000, 0.9, 10, 0.75) > sostiene(2000, 0.85));
{ const r = ritmo([300, 300, 300], 0.9, 10, undefined, 0.75); r.forEach((x) => assert(x.prom <= x.pico + 1e-9 && x.fin <= x.pico + 1e-9 && x.prom > 0)); assert(r[2].fin > r[1].fin && r[1].fin > r[0].fin);
  // quien inscribe justo lo que sostiene la meta, llega a la meta y ahí se queda
  const m = sostiene(1500, 0.9, 10, 0.75), z = ritmo([m], 0.9, 10, [1 / 3, 1 / 3, 1 / 3], 0.75, 8); assert(Math.abs(z[7].fin - 1500) < 2);
  const c = curva({ meta: 1500, nuevos: [400, 500, 600] }, { sigue: 0.9, sigue1: 0.75 }); assert.equal(c.rampa.length, 10); c.rampa.forEach((x, i) => assert(x <= c.pico[i] + 1e-9 && c.pico[i] <= 1 && (i === 0 || x >= c.rampa[i - 1] - 0.02), 'la curva no pasa del cupo ni se cae')); assert(c.rampa[9] > 0.97); }
// el IVA de la compra solo encarece la compra
{ const T2 = { ...T, sigue: 0.9, sigue1: 0.75, escenarios: { meta: { meta: 2000, nuevos: [550, 750, 900] }, prudente: { meta: 1400, nuevos: [350, 450, 550] } } }, a0 = caso(S, T2, 'meta'), a1 = caso(S, T2, 'meta', { ivaCompra: 0.1 }), p0 = caso(S, T2, 'prudente');
  assert(Math.abs(a1.compra - a0.compra - a0.c.precio * 0.1) < 1 && Math.abs(a1.puesto - a0.puesto) < 1 && a1.tirPropiedad < a0.tirPropiedad); assert(p0.tirOperacion < a0.tirOperacion && p0.total < a0.total && p0.filas[9].alumnos === 1400 && a0.filas[9].alumnos === 2000);
  assert.equal(caso(S, T2, 'meta', { meta: 1000 }).filas[9].alumnos, 1000); }
if (existsSync('privado/datos.json')) { const { supuestos: s0, trato: t } = JSON.parse(readFileSync('privado/datos.json'));
  for (const k of Object.keys(t.escenarios)) { const q = caso(s0, t, k), e = t.escenarios[k]; console.log(k, '· estudiantes promedio por año:', q.filas.map((f) => f.alumnos).join(', '), '· nuevos para sostener', Math.round(q.curva.mantiene)); assert(q.filas[9].alumnos === e.meta && q.filas.every((f) => f.pico <= e.meta), 'cada ritmo llega a su meta sin pasar del cupo'); assert(e.nuevos[2] <= q.curva.mantiene * 1.25, 'el tercer año no pide mucho más de lo que sostiene la meta'); } }
console.log('modelo ✓');
