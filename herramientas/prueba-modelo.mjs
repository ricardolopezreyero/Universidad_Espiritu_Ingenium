// RLR · npm run prueba — revisa el modelo con un caso inventado y, si está en esta máquina, con el expediente
import { arranque, credito, corrida, metaPara, cupo, mensualidad, tir, trato, cajones } from '../src/modelo.js';
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert';
assert(Math.abs(mensualidad(1e6, 0.12, 1) - 88848.79) < 0.01);
assert(Math.abs(tir([-100, 60, 60]) - 0.13066) < 1e-4);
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
// RLR · el trato: nadie cobra dos veces, no se pierde un peso y la operación recupera lo suyo antes de que haya reparto
const T = { rentaPropiedad: 0.07, ricardoIngresos: 0.06, ricardo: 0.2, director: 0.2, sueldoDirector: 5e4, isr: 0.3, servicios: 3e6, fideicomiso: 5e5, multiplo: 3 };
for (const n of [300, 1000, 2000, 4000]) {
  const q = trato(S, T, n); let puesto = q.abrir, devuelto = 0;
  for (const x of q.filas) {
    assert(Math.abs(x.operacion - x.admisiones - x.renta - x.inversion - x.isr - x.op - x.director - x.ricardo) < 1, 'lo que entra es lo que se reparte');
    assert(Math.abs(x.admisiones - x.ingreso * T.ricardoIngresos) < 1);
    if (x.op < 0) puesto -= x.op; else devuelto += x.op;
    if (x.director > 1) assert(devuelto + 1 >= puesto, 'primero recupera la operación');
  }
  assert(Math.abs(puesto - q.puesto) < 1 && Math.abs(q.total - q.compra - q.puesto) < 1);
  assert(Math.abs(Object.values(q.lineas).reduce((x, y) => x + y, 0) - q.abrir) < 1);
}
assert(trato(S, T, 2000).tirOperacion > trato(S, T, 1000).tirOperacion && trato(S, { ...T, ricardoIngresos: 0.03 }, 2000).tirOperacion > trato(S, T, 2000).tirOperacion);
const cj = cajones(600, 1000, S.cupo); assert.equal(cj.fijos, 1 + 8 + 15); assert.equal(cj.porTurno, 24 + 100); assert(cj.alcanza(124) === 600);
console.log('modelo ✓');
