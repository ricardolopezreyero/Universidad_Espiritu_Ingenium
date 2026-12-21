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

const RAMPA = [0.2, 0.45, 0.7, 0.9, 1];
export const rampa = (y) => RAMPA[Math.min(y - 1, 4)];

// RLR · obra que pide una cantidad de alumnos: primero los pisos libres, luego edificio nuevo
export function obra(s, alumnos) {
  const porPiso = cupo(s.pisoM2, s.cupo).alumnos, pisos = Math.min(s.pisosLibres, Math.max(1, Math.ceil(alumnos / porPiso)));
  const nuevaM2 = (Math.max(0, alumnos - porPiso * s.pisosLibres) / porPiso) * s.pisoM2;
  return { porPiso, pisos, nuevaM2 };
}
const lugaresPiso = (s) => cupo(s.pisoM2, s.cupo).lugares;
const equipoPiso = (s) => lugaresPiso(s) * s.equipoLugar;

// RLR · dinero para echar a andar, aparte de la compra: todo lo que se gasta antes del primer día de clases
export function arranque(s, meta) {
  const c = credito(s), primeros = Math.round(meta * rampa(1));
  const l = {
    instalaciones: s.pisoM2 * s.remodelaCosto + s.exteriores,
    equipamiento: equipoPiso(s) + s.laboratorios,
    marketing: (primeros / s.conversion) * s.costoProspecto + s.marca,
    equipoHumano: s.nominaPrevia * s.mesesPrevios,
    permisos: s.permisos,
  };
  const base = Object.values(l).reduce((a, b) => a + b, 0);
  l.imprevistos = base * s.imprevistos;
  l.creditoPrevio = Math.max(0, c.pago - s.renta) * s.mesesPrevios;
  return { lineas: l, primeros, prospectos: primeros / s.conversion, total: Object.values(l).reduce((a, b) => a + b, 0) };
}

// RLR · corrida a 10 años para un solo inversionista. Al llegar a la meta, el margen es el que pide el supuesto.
export function corrida(s, meta) {
  const c = credito(s), a = arranque(s, meta), anios = 10, filas = [], compra = c.enganche + c.precio * s.cierre;
  const inicial = compra + a.total;
  let saldo = c.prestamo; const i = s.tasa / 12;
  const paga = () => { if (saldo < 0.5) return 0; const x = Math.min(c.pago, saldo * (1 + i)); saldo = saldo * (1 + i) - x; return x; };
  for (let m = 0; m < s.mesesPrevios; m++) paga();
  let hecho = obra(s, 1), crecer = 0;
  for (let y = 1; y <= anios; y++) {
    const k = (1 + s.aumento) ** (y - 1), r = rampa(y), full = meta * s.colegiatura * s.mesesCobro * k;
    const ingreso = full * r, variable = ingreso * s.variable, fijo = full * (1 - s.margen - s.variable) * (s.fijoMinimo + (1 - s.fijoMinimo) * r);
    let deuda = 0; for (let m = 0; m < 12; m++) deuda += paga();
    // la obra del año que viene se paga este año
    const sig = obra(s, meta * rampa(y + 1)), dp = Math.max(0, sig.pisos - hecho.pisos), dn = Math.max(0, sig.nuevaM2 - hecho.nuevaM2); hecho = sig;
    const inversion = (dp * (s.pisoM2 * s.remodelaCosto + equipoPiso(s)) + dn * s.obraNueva + (dn / s.pisoM2) * equipoPiso(s)) * k;
    crecer += inversion;
    const renta = s.renta * 12 * k, operacion = ingreso - variable - fijo;
    filas.push({ anio: y, alumnos: Math.round(meta * r), ingreso, operacion, renta, deuda, inversion, flujo: operacion + renta - deuda - inversion, saldo: Math.max(0, saldo) });
  }
  let ac = 0, hoyo = 0; let sube = 0, obraHoyo = 0; filas.forEach((f) => { ac += f.flujo; sube += f.inversion; if (ac < hoyo) { hoyo = ac; obraHoyo = sube; } f.acumulado = ac; });
  const creceConCapital = Math.min(obraHoyo, -hoyo), trabajo = -hoyo - creceConCapital;
  const valor = c.precio * (1 + s.aumento) ** anios;
  const flujos = [-inicial, ...filas.map((f) => f.flujo)]; flujos[anios] += valor - filas[anios - 1].saldo;
  const inv = flujos.map((x) => (x < 0 ? x : x * s.parte));
  let suma = -inicial, regreso = null; filas.forEach((f) => { suma += f.flujo < 0 ? f.flujo : f.flujo * s.parte; if (regreso === null && suma >= 0) regreso = f.anio; });
  return { c, arranque: a, compra, obra: hecho, crecer, inicial, hoyo: -hoyo, creceConCapital, trabajo, capital: inicial - hoyo, filas, valor, tirProyecto: tir(flujos), tirInversionista: tir(inv), regreso };
}

// alumnos meta para que el inversionista gane al menos «objetivo» al año
export function metaPara(s, objetivo) {
  for (let n = 100; n <= 6000; n += 10) if ((corrida(s, n).tirInversionista ?? -1) >= objetivo) return n;
  return null;
}

// RLR · trato con dos inversionistas dentro del fideicomiso, sin banco.
// Propiedad: compra el inmueble y cobra una renta anual sobre lo que puso; conserva el inmueble.
// Operación: paga todo lo necesario para abrir y sostener; primero recupera su dinero y después reparte la utilidad.
export function trato(s, t, meta) {
  const c = credito(s), a = arranque(s, meta), compra = c.precio * (1 + s.cierre);
  // mientras se prepara la apertura no cobra renta: se le suma a lo que puso
  const base = compra * (1 + (t.rentaPropiedad * s.mesesPrevios) / 12);
  const l = { ...a.lineas }; delete l.creditoPrevio; delete l.imprevistos;
  Object.assign(l, { servicios: t.servicios, direccion: t.sueldoDirector * s.mesesPrevios, fideicomiso: t.fideicomiso });
  l.imprevistos = Object.values(l).reduce((x, y) => x + y, 0) * s.imprevistos;
  const abrir = Object.values(l).reduce((x, y) => x + y, 0);
  let hecho = obra(s, 1), activo = l.instalaciones + l.equipamiento + l.servicios, puesto = abrir, devuelto = 0, perdida = abrir - activo, crecer = 0, trabajo = 0;
  const filas = [];
  for (let y = 1; y <= 10; y++) {
    const k = (1 + s.aumento) ** (y - 1), r = rampa(y), full = meta * s.colegiatura * s.mesesCobro * k, ingreso = full * r;
    const operacion = ingreso * (1 - s.variable) - full * (1 - s.margen - s.variable) * (s.fijoMinimo + (1 - s.fijoMinimo) * r) + s.renta * 12 * k;
    const admisiones = ingreso * t.ricardoIngresos, renta = base * t.rentaPropiedad * k;
    const sig = obra(s, meta * rampa(y + 1)), dp = Math.max(0, sig.pisos - hecho.pisos), dn = Math.max(0, sig.nuevaM2 - hecho.nuevaM2); hecho = sig;
    const inversion = (dp * (s.pisoM2 * s.remodelaCosto + equipoPiso(s)) + dn * s.obraNueva + (dn / s.pisoM2) * equipoPiso(s)) * k; activo += inversion; crecer += inversion;
    const antes = operacion - admisiones - renta - activo / 10; let isr = 0;
    if (antes < 0) perdida -= antes; else { const usa = Math.min(perdida, antes); perdida -= usa; isr = (antes - usa) * t.isr; }
    const flujo = operacion - admisiones - renta - inversion - isr, f = { anio: y, alumnos: Math.round(meta * r), ingreso, operacion, admisiones, renta, inversion, isr, flujo, op: 0, director: 0, ricardo: 0 };
    if (flujo < 0) { f.op = flujo; puesto -= flujo; trabajo += Math.max(0, -flujo - inversion); }
    else { const pend = Math.min(flujo, Math.max(0, puesto - devuelto)), q = flujo - pend; devuelto += pend; f.director = q * t.director; f.ricardo = q * t.ricardo; f.op = flujo - f.director - f.ricardo; }
    f.pendiente = Math.max(0, puesto - devuelto); filas.push(f);
  }
  const valor = c.precio * (1 + s.aumento) ** 10, prop = [-compra, ...filas.map((f) => f.renta)]; prop[10] += valor;
  const op = [-abrir, ...filas.map((f) => f.op)], u = filas[9], vende = Math.max(0, u.operacion - u.admisiones - u.renta) * t.multiplo, opV = [...op]; opV[10] += vende * (1 - t.director - t.ricardo);
  const rec = filas.find((f) => f.pendiente < 1 && f.flujo > 0);
  return { c, compra, base, lineas: l, abrir, trabajo, crecer, puesto, filas, primeros: a.primeros, prospectos: a.prospectos, tirPropiedad: tir(prop), tirOperacion: tir(op), tirConVenta: tir(opV), vende, suma: (q) => filas.reduce((x, f) => x + f[q], 0), regreso: rec ? rec.anio : null, valor, total: compra + puesto };
}

// RLR · cajones que pide el reglamento de Tijuana (art. 112) a educación superior: director, uno por cada 3 estudiantes, uno por salón y uno por cada 30 m² de lo demás.
export function cajones(alumnos, m2, k, porSalon = 40) {
  const { lugares, aulas = m2 * k.aulas } = cupo(m2, k), salones = Math.ceil(lugares / porSalon), fijos = 1 + salones + Math.ceil((m2 - aulas) / 30);
  return { salones, fijos, porTurno: fijos + Math.ceil(alumnos / k.turnos / 3), todos: fijos + Math.ceil(alumnos / 3), alcanza: (hay) => Math.max(0, Math.floor((hay - fijos) * 3 * k.turnos)) };
}
