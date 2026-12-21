// RLR · Universidad Espíritu Ingenium — modelo del Proyecto 1. Ricardo López Reyero
// Funciones puras: ningún dato de la propiedad vive aquí (repo público); llegan del servidor.
export const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218;

export const mensualidad = (monto, tasa, anios) => {
  const i = tasa / 12, n = anios * 12;
  if (monto <= 0) return 0;
  return i === 0 ? monto / n : (monto * i) / (1 - (1 + i) ** -n);
};

// RLR · la pregunta de Ricardo: ¿cuántos estudiantes pagan el crédito?
export function credito(s) {
  const precio = s.precioUSD * s.tc, enganche = precio * s.enganche, prestamo = precio - enganche;
  const pago = mensualidad(prestamo, s.tasa, s.anios);
  const porAlumno = s.colegiatura * s.margen * (s.mesesCobro / 12);
  const falta = Math.max(0, pago - s.renta);
  return { precio, enganche, prestamo, pago, porAlumno, falta, alumnos: Math.ceil(falta / porAlumno - 1e-9), intereses: pago * s.anios * 12 - prestamo, total: pago * s.anios * 12 + enganche };
}

// Cupo: m² de piso → lugares → alumnos inscritos
export function cupo(m2, c) {
  const aulas = m2 * c.aulas, lugares = Math.floor(aulas / c.m2Alumno);
  return { m2, aulas, lugares, alumnos: Math.floor(lugares * c.turnos * c.ocupacion) };
}

export function tir(f) {
  const v = (r) => f.reduce((a, x, t) => a + x / (1 + r) ** t, 0);
  if (!(f.some((x) => x < 0) && f.some((x) => x > 0))) return null;
  let a = -0.95, b = 5;
  if (v(a) * v(b) > 0) return null;
  for (let k = 0; k < 200; k++) { const m = (a + b) / 2; if (v(a) * v(m) <= 0) b = m; else a = m; }
  return (a + b) / 2;
}

// RLR · qué hay que adecuar para esa meta: primero los pisos que existen, luego obra nueva en el terreno libre
export function obra(s, meta) {
  const porPiso = cupo(s.pisoM2, s.cupo).alumnos, pisos = Math.min(s.pisosLibres, Math.ceil(meta / porPiso));
  const nuevaM2 = Math.max(0, meta - porPiso * s.pisosLibres) / porPiso * s.pisoM2;
  return { porPiso, pisos, nuevaM2, costo: pisos * s.pisoM2 * s.remodelaCosto + nuevaM2 * s.obraNueva };
}

const RAMPA = [0.2, 0.45, 0.7, 0.9, 1];
// RLR · corrida a 10 años para un solo inversionista. Al llegar a la meta, el margen es el que pide el supuesto.
export function corrida(s, meta) {
  const c = credito(s), anios = 10, filas = [];
  const o = obra(s, meta), inicial = c.enganche + c.precio * s.cierre + o.costo + s.equipo;
  let saldo = c.prestamo; const i = s.tasa / 12;
  for (let y = 1; y <= anios; y++) {
    const k = (1 + s.aumento) ** (y - 1), r = RAMPA[Math.min(y - 1, 4)], full = meta * s.colegiatura * s.mesesCobro * k;
    const ingreso = full * r, variable = ingreso * s.variable, fijo = full * (1 - s.margen - s.variable) * (0.5 + 0.5 * r);
    let deuda = 0; for (let m = 0; m < 12; m++) { if (saldo > 0.5) { deuda += c.pago; saldo -= c.pago - saldo * i; } }
    const renta = s.renta * 12 * k, operacion = ingreso - variable - fijo;
    filas.push({ anio: y, alumnos: Math.round(meta * r), ingreso, operacion, renta, deuda, flujo: operacion + renta - deuda, saldo: Math.max(0, saldo) });
  }
  // capital: lo inicial + lo que falta de caja hasta que el proyecto se sostiene solo
  let ac = 0, hoyo = 0; filas.forEach((f) => { ac += f.flujo; hoyo = Math.min(hoyo, ac); f.acumulado = ac; });
  const valor = c.precio * (1 + s.aumento) ** anios;
  const flujos = [-inicial, ...filas.map((f) => f.flujo)]; flujos[anios] += valor - filas[anios - 1].saldo;
  // el inversionista pone todo lo negativo y recibe su parte de lo positivo
  const inv = flujos.map((x) => (x < 0 ? x : x * s.parte));
  let suma = -inicial, regreso = null; filas.forEach((f) => { suma += f.flujo < 0 ? f.flujo : f.flujo * s.parte; if (regreso === null && suma >= 0) regreso = f.anio; });
  return { c, obra: o, inicial, hoyo: -hoyo, capital: inicial - hoyo, filas, valor, tirProyecto: tir(flujos), tirInversionista: tir(inv), regreso };
}

// alumnos meta para que el inversionista gane al menos «objetivo» al año
export function metaPara(s, objetivo) {
  for (let n = 100; n <= 6000; n += 10) if ((corrida(s, n).tirInversionista ?? -1) >= objetivo) return n;
  return null;
}
