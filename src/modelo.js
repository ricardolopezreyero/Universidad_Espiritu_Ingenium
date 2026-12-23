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

// «antes»: años entre que se pone el dinero y el día que se abre. Los flujos de cada año se cuentan al cierre.
export function tir(f, antes = 0) {
  const v = (r) => f.reduce((a, x, t) => a + x / (1 + r) ** (t ? t + antes : 0), 0);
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
  const c = credito(s), a = arranque(s, meta), anios = 10, filas = [], compra = c.enganche + c.precio * (s.cierre + (s.ivaCompra || 0));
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
  return { c, arranque: a, compra, obra: hecho, crecer, inicial, hoyo: -hoyo, creceConCapital, trabajo, capital: inicial - hoyo, filas, valor, tirProyecto: tir(flujos, s.mesesPrevios / 12), tirInversionista: tir(inv, s.mesesPrevios / 12), regreso };
}

// alumnos meta para que el inversionista gane al menos «objetivo» al año
export function metaPara(s, objetivo) {
  for (let n = 100; n <= 6000; n += 10) if ((corrida(s, n).tirInversionista ?? -1) >= objetivo) return n;
  return null;
}

// RLR · un solo fideicomiso: el inmueble, la universidad y el estacionamiento adentro, y cada quien con su porcentaje.
// Orden: gastos y sueldo → honorarios de los dos fundadores → impuestos → obra → fondo de tecnología → pago preferente de la propiedad → devolución a la operación (con un adelanto a los fundadores) → porcentajes.
export function fondo(s, t, meta) {
  // lo que se cobra sale del promedio del año; los pisos y los cajones, del mes con más estudiantes
  const de = (a, y) => a[Math.min(y - 1, a.length - 1)], rampa = (y) => de(t.rampa || RAMPA, y), pico = (y) => Math.max(rampa(y), de(t.pico || t.rampa || RAMPA, y));
  const c = credito(s), a = arranque(s, meta), compra = c.precio * (1 + s.cierre + (s.ivaCompra || 0)), P = t.partes, previo = s.mesesPrevios / 12;
  const ob = (y) => obra(s, meta * pico(y)), pide = (y) => { const o = ob(y); return cajones(meta * pico(y), s.pisoM2 * o.pisos + o.nuevaM2, s.cupo).porTurno; };
  const l = { ...a.lineas }; delete l.creditoPrevio; delete l.imprevistos;
  const nuevos1 = t.nuevos ? Math.round((t.nuevos[0] * meta) / (t.metaNuevos || meta)) : a.primeros; l.marketing = (nuevos1 / s.conversion) * s.costoProspecto + s.marca;
  let hay = Math.max(t.cajonesHay, pide(1)); // los cajones del primer año se hacen antes de abrir
  Object.assign(l, { servicios: t.servicios, personalidad: t.personalidad, ia: t.ia, cajones: (hay - t.cajonesHay) * t.costoCajon, direccion: t.sueldoDirector * s.mesesPrevios, fideicomiso: t.fideicomiso });
  l.imprevistos = Object.values(l).reduce((x, y) => x + y, 0) * s.imprevistos;
  const abrir = Object.values(l).reduce((x, y) => x + y, 0);
  let hecho = obra(s, 1), activo = l.instalaciones + l.equipamiento + l.servicios + l.personalidad + l.ia + l.cajones, puesto = abrir, devuelto = 0, perdida = abrir - activo, debe = (compra * t.preferente * s.mesesPrevios) / 12, trabajo = 0;
  const filas = [];
  for (let y = 1; y <= 10; y++) {
    const k = (1 + s.aumento) ** (y - 1), r = rampa(y), full = meta * s.colegiatura * s.mesesCobro * k, ingreso = full * r * (y < 3 ? t.tarifaInicial || 1 : 1);
    const otros = (t.rentas * 12 + hay * t.usoCajon * t.cuotaCajon * t.diasCajon * s.cupo.turnos + (y > 2 ? t.sabado * t.cuotaSabado * 12 * t.margenSabado * Math.min(1, (y - 2) / 3) : 0)) * k;
    const operacion = ingreso * (1 - s.variable) - full * (1 - s.margen - s.variable) * (s.fijoMinimo + (1 - s.fijoMinimo) * r) + otros, honorario = ingreso * (y < 4 ? t.honorarioArranque : y === 4 ? (t.honorarioArranque + t.honorario) / 2 : t.honorario), sueldo = t.sueldoDirector * 12 * k;
    const ebitda = operacion - 2 * honorario - sueldo;
    const sig = ob(y + 1), dp = Math.max(0, sig.pisos - hecho.pisos), dn = Math.max(0, sig.nuevaM2 - hecho.nuevaM2), nuevos = Math.max(0, pide(y + 1) - hay); hecho = sig;
    const pisos = (dp * (s.pisoM2 * s.remodelaCosto + equipoPiso(s) + t.personalidad / 2) + dn * s.obraNueva + (dn / s.pisoM2) * equipoPiso(s)) * k, cajon = nuevos * t.costoCajon * k, inversion = pisos + cajon;
    // la obra de este año se usa, y se deduce, desde el siguiente. El reparto a trabajadores no aplica el primer año y se deduce del ISR.
    const antes = ebitda - activo / 10; let isr = 0, ptu = 0; if (antes < 0) perdida -= antes; else { ptu = y > 1 ? antes * (t.ptu || 0) : 0; const usa = Math.min(perdida, antes - ptu); perdida -= usa; isr = (antes - ptu - usa) * t.isr; }
    hay += nuevos; activo += inversion;
    const libre = ebitda - ptu - isr - inversion, f = { anio: y, alumnos: Math.round(meta * r), cajones: hay, pico: Math.round(meta * pico(y)), ingreso, otros, ebitda, honorario, sueldo, pisos, cajon, inversion, isr, ptu, libre, fondo: 0, propiedad: 0, operador: 0, fundador: 0 };
    debe += compra * t.preferente;
    if (libre < 0) { f.operador = libre; puesto -= libre; trabajo += Math.max(0, -libre - inversion); }
    else {
      f.fondo = libre * t.reinversion; let q = libre - f.fondo;
      f.propiedad = Math.min(q, debe); debe -= f.propiedad; q -= f.propiedad;
      const pend = Math.max(0, puesto - devuelto), dev = Math.min(q, pend / (1 - 2 * t.adelanto)); f.operador = dev * (1 - 2 * t.adelanto); devuelto += f.operador; f.fundador = dev * t.adelanto; q -= dev;
      f.propiedad += q * P.propiedad; f.operador += q * P.operacion; f.fundador += q * P.fundador;
    }
    f.pendiente = Math.max(0, puesto - devuelto); f.debe = debe; f.valor = Math.max(0, (ebitda + (filas.length ? filas[y - 2].ebitda : ebitda)) / 2) * t.multiplo; filas.push(f);
  }
  const inmueble = c.precio * (1 + s.aumento) ** 10, u = filas[9], venta = Math.max(u.valor, inmueble) * (1 - (t.costoVenta || 0)), prefiere = Math.min(venta, u.debe), valor = venta - prefiere;
  // al salir, la propiedad recupera lo que puso, hasta donde alcance la venta
  const suya = Math.min(valor, Math.max(compra, valor * P.propiedad)), resto = (valor - suya) / (1 - P.propiedad), sale = { propiedad: suya + prefiere, operacion: resto * P.operacion, fundador: resto * P.fundador };
  const fl = (q, ini, fin) => { const x = [-ini, ...filas.map((f) => f[q])]; x[10] += fin; return x; };
  const rec = filas.find((f) => f.pendiente < 1 && f.libre > 0);
  return { c, compra, lineas: l, abrir, trabajo, puesto, total: compra + puesto, filas, venta, primeros: nuevos1, prospectos: nuevos1 / s.conversion, inmueble, valor, sale, regreso: rec ? rec.anio : null, tirPropiedad: tir(fl('propiedad', compra, sale.propiedad), previo), tirOperacion: tir(fl('operador', abrir, sale.operacion), previo), tirSinVender: tir(fl('operador', abrir, 0), previo), suma: (q) => filas.reduce((x, f) => x + f[q], 0) };
}

// RLR · cajones que pide el reglamento de Tijuana (art. 112) a educación superior: director, uno por cada 3 estudiantes, uno por salón y uno por cada 30 m² de lo demás.
export function cajones(alumnos, m2, k, porSalon = 40) {
  const { lugares, aulas = m2 * k.aulas } = cupo(m2, k), salones = Math.ceil(lugares / porSalon), fijos = 1 + salones + Math.ceil((m2 - aulas) / 30);
  return { salones, fijos, porTurno: fijos + Math.ceil(alumnos / k.turnos / 3), todos: fijos + Math.ceil(alumnos / 3), alcanza: (hay) => Math.max(0, Math.floor((hay - fijos) * 3 * k.turnos)) };
}

// RLR · estudiantes de cada año si entran tantos nuevos. «sigue1» es la parte que pasa del primer año al segundo y «sigue» la que sigue cada año después; la carrera dura «dura» cuatrimestres.
// Da el promedio del año (lo que se cobra), el mes con más gente (pisos y cajones) y el cierre.
export function ritmo(nuevos, sigue, dura = 10, entradas = [5 / 11, 3 / 11, 3 / 11], sigue1 = sigue, anios = nuevos.length) {
  const q1 = sigue1 ** (1 / 3), q = sigue ** (1 / 3); let g = []; const out = [];
  for (let y = 0; y < anios; y++) {
    const n = nuevos[Math.min(y, nuevos.length - 1)], t = [];
    for (const e of entradas) { g = g.map(([x, k]) => [x * (k < 3 ? q1 : q), k + 1]).filter(([, k]) => k < dura); g.push([n * e, 0]); t.push(g.reduce((a, [x]) => a + x, 0)); }
    out.push({ prom: t.reduce((a, b) => a + b, 0) / t.length, pico: Math.max(...t), fin: t[t.length - 1] });
  }
  return out;
}
export const cohortes = (nuevos, sigue, dura = 10, entradas, sigue1) => ritmo(nuevos, sigue, dura, entradas, sigue1).map((x) => Math.round(x.fin));
// cuántos nuevos al año sostienen una meta, y cuántos años-estudiante deja cada inscrito
export const permanencia = (sigue, dura = 10, sigue1 = sigue) => { let s = 0, x = 1; for (let k = 0; k < dura; k++) { s += x; x *= (k < 3 ? sigue1 : sigue) ** (1 / 3); } return s / 3; };
export const sostiene = (meta, sigue, dura = 10, sigue1 = sigue) => meta / permanencia(sigue, dura, sigue1);
// RLR · la curva de un escenario: los primeros años con sus inscritos y después los que hagan falta para sostener la meta, sin pasar del cupo
export function curva(e, t, anios = 10) {
  const d = t.dura || 10, man = sostiene(e.meta, t.sigue, d, t.sigue1), nuevos = [...e.nuevos, man], r = ritmo(nuevos, t.sigue, d, undefined, t.sigue1, anios), tope = (x) => Math.min(1, x / e.meta);
  return { meta: e.meta, nuevos: e.nuevos, metaNuevos: e.meta, mantiene: man, rampa: r.map((x) => tope(x.prom)), pico: r.map((x) => tope(x.pico)), fin: r.map((x) => Math.round(Math.min(e.meta, x.fin))) };
}
// RLR · el fideicomiso para un escenario; «o» cambia cualquier supuesto y, si trae «meta», los inscritos se mueven en la misma proporción, salvo que también traiga «nuevos»
export function caso(s, t, cual = 'meta', o = {}) {
  const y = { ...s, ...t, ...o }, e = t.escenarios[cual], meta = o.meta ?? e.meta, c = curva({ meta, nuevos: o.nuevos || e.nuevos.map((n) => (n * meta) / e.meta) }, y);
  return Object.assign(fondo(y, { ...y, ...c }, meta), { curva: c });
}
