// RLR · el trato: dos inversionistas, director ejecutivo y admisiones. Se recalcula al mover las condiciones. Ricardo López Reyero
import { trato } from './modelo.js';
import { $, $$, entrar } from './acceso.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218, LL = 'universidad:trato:v1';
const n0 = (x) => Math.round(x).toLocaleString('es-MX'), M = (x, d = 1) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d }), pct = (x, d = 0) => +(x * 100).toFixed(d) + ' %', P1 = (x) => (x === null ? 'Pierde' : pct(x, 1));
const PER = [['meta', 'Estudiantes al quinto año', 600, 6000, 50, n0], ['rentaPropiedad', 'Renta para la propiedad, al año', 0.05, 0.14, 0.005, (v) => pct(v, 1)], ['ricardoIngresos', 'Ricardo, de los ingresos', 0, 0.1, 0.005, (v) => pct(v, 1)], ['ricardo', 'Ricardo, de la utilidad', 0, 0.3, 0.01, pct], ['director', 'Director, de la utilidad', 0, 0.3, 0.01, pct], ['sueldoDirector', 'Sueldo del director antes de abrir, MXN al mes', 40000, 250000, 5000, (v) => '$' + n0(v)], ['colegiatura', 'Colegiatura promedio, MXN al mes', 3000, 10000, 100, (v) => '$' + n0(v)], ['margen', 'Margen antes de la renta', 0.15, 0.45, 0.01, pct]];
entrar('/api/sociedad', (D) => {
  const base = { ...D.supuestos, ...D.trato }; let X = { ...base };
  try { const g = JSON.parse(localStorage.getItem(LL) || '{}'); for (const [k] of PER) if (typeof g[k] === 'number') X[k] = g[k]; } catch {}
  const corre = (o = {}) => { const y = { ...X, ...o }; return trato(y, y, y.meta); };
  $('#perillas').innerHTML = PER.map(([k, t, a, b, p]) => `<label><span>${t}<output id="o-${k}"></output></span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${p}"></label>`).join('') + '<button type="button" class="reset">Volver a la propuesta</button>';
  const guarda = () => { try { localStorage.setItem(LL, JSON.stringify(Object.fromEntries(PER.map(([k]) => [k, X[k]])))); } catch {} };
  const pinta = () => {
    const r = corre(), op = 1 - X.director - X.ricardo, s10 = Array.from({ length: 10 }, (_, i) => X.sueldoDirector * 12 * (1 + X.aumento) ** i).reduce((a, b) => a + b, 0), adm = r.suma('admisiones'), ric = r.suma('ricardo'), jj = r.suma('director');
    PER.forEach(([k, , , , , f]) => { $(`[data-k=${k}]`).value = X[k]; $('#o-' + k).textContent = f(X[k]); });
    const bien = r.tirOperacion !== null && r.tirOperacion >= 0.15 && r.tirPropiedad >= 0.1;
    $('#titular').innerHTML = bien ? `Con ${n0(X.meta)} estudiantes, <b>los cuatro ganan</b>.` : `Con ${n0(X.meta)} estudiantes, <b>este trato no convence a todos</b>.`;
    $('#cuatro').innerHTML = [
      ['Inversionista de la propiedad', P1(r.tirPropiedad), 'de ganancia al año', `Pone $${M(r.compra)} millones MXN y compra el inmueble sin deuda. Cobra ${pct(X.rentaPropiedad, 1)} al año, que sube con los precios, y conserva una propiedad que también sube de valor.`],
      ['Inversionista de la operación', P1(r.tirOperacion), 'de ganancia al año', `Pone $${M(r.puesto)} millones MXN. ${r.regreso ? `Los recupera en el año ${r.regreso}` : 'No los recupera en diez años'} y después recibe ${pct(op)} de la utilidad. Contando lo que valdría la universidad, gana ${P1(r.tirConVenta)}.`],
      [D.nombres.director + ', director ejecutivo', '$' + M(s10 + jj) + ' M', 'MXN en diez años', `No pone dinero. $${M(s10)} millones de sueldo y $${M(jj)} millones por ${pct(X.director)} de la utilidad.`],
      ['Ricardo López Reyero, proyecto y admisiones', '$' + M(adm + ric) + ' M', 'MXN en diez años', `No pone dinero. $${M(adm)} millones por ${pct(X.ricardoIngresos, 1)} de los ingresos y $${M(ric)} millones por ${pct(X.ricardo)} de la utilidad.`],
    ].map(([t, n, u, x]) => `<article><h3>${t}</h3><b>${n}</b><span>${u}</span><p>${x}</p></article>`).join('');
    const F = r.filas, fila = (t, k, c = '') => `<tr class="${c}"><th scope="row">${t}</th>${F.map((f) => { const v = typeof k === 'function' ? k(f) : f[k]; return `<td${v < -5e4 ? ' class="neg"' : ''}>${M(v)}</td>`; }).join('')}</tr>`;
    $('#anual').innerHTML = `<thead><tr><th scope="col">Año</th>${F.map((f) => `<th scope="col">${f.anio}</th>`).join('')}</tr><tr><th scope="row">Estudiantes</th>${F.map((f) => `<td>${n0(f.alumnos)}</td>`).join('')}</tr></thead><tbody>` + fila('Colegiaturas', 'ingreso', 'gris') + fila('Propiedad', 'renta') + fila('Operación', 'op') + fila(D.nombres.corto + ', utilidad', 'director') + fila('Ricardo', (f) => f.admisiones + f.ricardo) + fila('Falta devolver a la operación', 'pendiente', 'gris') + '</tbody>';
    const casos = [['Como está arriba', {}], ['1,000 estudiantes', { meta: 1000 }], ['1,500 estudiantes', { meta: 1500 }], ['3,000 estudiantes, con edificio nuevo', { meta: 3000 }], ['Margen de 25 %', { margen: 0.25 }], ['Colegiatura de $5,000', { colegiatura: 5000 }], ['Los inquilinos pagan $200,000 al mes', { renta: 200000 }]];
    $('#casos').innerHTML = '<thead><tr><th scope="col">Si…</th><th scope="col">Propiedad, al año</th><th scope="col">Operación, al año</th><th scope="col">Recupera</th><th scope="col">' + D.nombres.corto + ', utilidad</th><th scope="col">Ricardo</th></tr></thead><tbody>' + casos.map(([t, o]) => { const q = corre(o); return `<tr><th scope="row">${t}</th><td>${P1(q.tirPropiedad)}</td><td${(q.tirOperacion ?? -1) < 0.1 ? ' class="neg"' : ''}>${P1(q.tirOperacion)}</td><td>${q.regreso ? 'Año ' + q.regreso : 'No en 10'}</td><td>$${M(q.suma('director'))} M</td><td>$${M(q.suma('admisiones') + q.suma('ricardo'))} M</td></tr>`; }).join('') + '</tbody>';
    const o = r.tirOperacion ?? -1;
    $('#lectura').textContent = o < 0.1 ? 'Así, la operación gana poco para el riesgo que toma. Nadie debería entrar en estas condiciones.' : o < 0.15 ? 'La operación gana algo más que una inversión segura, pero menos de lo que suele pedir quien arranca un negocio desde cero.' : `La operación gana cerca de tres veces lo que pagan los Cetes${o < 0.2 ? ', sin llegar a 20 % al año. Lo que la hace atractiva es quedarse con la mayor parte de una universidad que ya funciona' : ''}.`;
    if (o >= 0.22) $('#lectura').textContent = 'La operación pasa de 22 % al año. Es una propuesta fuerte, siempre que los estudiantes lleguen.';
    const T = { ricardoIngresos: pct(X.ricardoIngresos, 1), rentaPropiedad: pct(X.rentaPropiedad, 1), op: pct(op), director: pct(X.director), ricardo: pct(X.ricardo), multiplo: n0(X.multiplo) };
    $$('[data-t]').forEach((e) => (e.textContent = T[e.dataset.t]));
    $('#con4').textContent = P1(corre({ ricardoIngresos: 0.04 }).tirOperacion); $('#metaAdm').textContent = `inscribir a unos ${n0(X.meta * 0.2)} el primer año y a unos ${n0(Math.round(X.meta * 0.028) * 10)} por año después`; $('#iva').textContent = M(F[0].renta * 0.16);
  };
  $('#perillas').addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; X[k] = +e.target.value; guarda(); pinta(); });
  $('.reset').onclick = () => { X = { ...base }; guarda(); pinta(); };
  pinta();
});
