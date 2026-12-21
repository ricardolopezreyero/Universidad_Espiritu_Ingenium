// RLR · el trato: un solo fideicomiso, dos inversionistas y dos fundadores en partes iguales. Se recalcula al mover las condiciones. Ricardo López Reyero
import { fondo } from './modelo.js';
import { $, $$, entrar } from './acceso.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218, LL = 'universidad:trato:v2';
const n0 = (x) => Math.round(x).toLocaleString('es-MX'), M = (x, d = 1) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d }), pct = (x, d = 0) => +(x * 100).toFixed(d) + ' %', P1 = (x) => (x === null ? 'Pierde' : pct(x, 1)), miles = (x) => '$' + n0(Math.round(x / 1000) * 1000);
const PER = [['meta', 'Estudiantes al quinto año', 600, 4000, 50, n0], ['colegiatura', 'Colegiatura promedio, MXN al mes', 4000, 11000, 100, (v) => '$' + n0(v)], ['margen', 'Margen antes de honorarios', 0.15, 0.45, 0.01, pct], ['fundador', 'Porcentaje de cada fundador', 0.05, 0.25, 0.01, pct], ['honorario', 'Honorario de cada fundador, de lo cobrado', 0, 0.05, 0.005, (v) => pct(v, 1)], ['sueldoDirector', 'Sueldo del director, MXN al mes', 50000, 300000, 10000, (v) => '$' + n0(v)], ['costoCajon', 'Costo por cajón, MXN', 0, 400000, 10000, (v) => '$' + n0(v)], ['personalidad', 'Instalaciones con personalidad, MXN', 0, 25e6, 5e5, (v) => '$' + M(v) + ' M']];
entrar('/api/sociedad', (D) => {
  const p0 = D.supuestos.precioUSD; PER.push(['precioUSD', 'Precio del inmueble, USD', p0 * 0.6, p0 * 1.2, p0 / 100, (v) => '$' + M(v, 2) + ' M']);
  const base = { ...D.supuestos, ...D.trato, fundador: D.trato.partes.fundador }, inv = D.trato.partes.propiedad / (D.trato.partes.propiedad + D.trato.partes.operacion); let X = { ...base };
  try { const g = JSON.parse(localStorage.getItem(LL) || '{}'); for (const [k] of PER) if (typeof g[k] === 'number') X[k] = g[k]; } catch {}
  // lo que no es de los fundadores se reparte entre los dos inversionistas en la misma proporción de la propuesta
  const partes = (y) => ({ fundador: y.fundador, propiedad: (1 - 2 * y.fundador) * inv, operacion: (1 - 2 * y.fundador) * (1 - inv) }), corre = (o = {}) => { const y = { ...X, ...o }; y.partes = partes(y); return fondo(y, y, y.meta); };
  $('#perillas').innerHTML = PER.map(([k, t, a, b, p]) => `<label><span>${t}<output id="o-${k}"></output></span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${p}"></label>`).join('') + '<button type="button" class="reset">Volver a la propuesta</button>';
  const guarda = () => { try { localStorage.setItem(LL, JSON.stringify(Object.fromEntries(PER.map(([k]) => [k, X[k]])))); } catch {} };
  const liq = (f, dirige) => (((f.honorario + (dirige ? f.sueldo : 0)) * 0.7 + f.fundador * 0.9) / 12) / (1 + X.aumento) ** (f.anio - 1);
  const pinta = () => {
    const r = corre(), F = r.filas, P = partes(X), a5 = F[4], jj = D.nombres.corto;
    PER.forEach(([k, , , , , f]) => { $(`[data-k=${k}]`).value = X[k]; $('#o-' + k).textContent = f(X[k]); });
    const bien = r.tirOperacion !== null && r.tirOperacion >= 0.15 && r.tirPropiedad >= 0.09;
    $('#titular').innerHTML = bien ? `Con ${n0(X.meta)} estudiantes, <b>los cuatro ganan</b>.` : `Con ${n0(X.meta)} estudiantes, <b>este trato no convence a todos</b>.`;
    $('#cuatro').innerHTML = [
      ['Inversionista de la propiedad', P1(r.tirPropiedad), 'de ganancia al año', `Aporta $${M(r.compra)} millones MXN para el inmueble. Cobra primero, ${pct(X.preferente)} al año, y es dueño de ${pct(P.propiedad)} de todo.`],
      ['Inversionista de la operación', P1(r.tirOperacion), 'de ganancia al año', `Aporta $${M(r.puesto)} millones MXN en tres años, con cajones e instalaciones. ${r.regreso ? `Los recupera en el año ${r.regreso}` : 'No los recupera en diez años'} y es dueño de ${pct(P.operacion)} de todo.`],
      [D.nombres.director + ', director ejecutivo', miles(liq(a5, 1)), 'MXN líquidos al mes en el año 5', `Es dueño de ${pct(P.fundador)} de todo. Sueldo de $${n0(X.sueldoDirector)} al mes, ${pct(X.honorario, 1)} de lo cobrado y su parte de la utilidad.`],
      ['Ricardo López Reyero, proyecto y admisiones', miles(liq(a5)), 'MXN líquidos al mes en el año 5', `Es dueño de ${pct(P.fundador)} de todo. Cobra ${pct(X.honorario, 1)} de lo cobrado y su parte de la utilidad, igual que ${jj}.`],
    ].map(([t, n, u, x]) => `<article><h3>${t}</h3><b>${n}</b><span>${u}</span><p>${x}</p></article>`).join('');
    const cab = `<thead><tr><th scope="col">Año</th>${F.map((f) => `<th scope="col">${f.anio}</th>`).join('')}</tr><tr><th scope="row">Estudiantes</th>${F.map((f) => `<td>${n0(f.alumnos)}</td>`).join('')}</tr></thead>`, fila = (t, k, c = '', y = M) => `<tr class="${c}"><th scope="row">${t}</th>${F.map((f) => { const v = typeof k === 'function' ? k(f) : f[k]; return `<td${v < -5e4 ? ' class="neg"' : ''}>${y(v)}</td>`; }).join('')}</tr>`;
    $('#mes').innerHTML = cab + '<tbody>' + fila(jj, (f) => liq(f, 1), '', miles) + fila('Ricardo', (f) => liq(f), '', miles) + '</tbody>';
    $('#lecturaMes').textContent = r.regreso ? `El salto llega en el año ${Math.min(10, r.regreso)}, cuando la operación ya recuperó su dinero y cada quien cobra su porcentaje completo.` : 'En diez años la operación no recupera su dinero, así que los fundadores nunca cobran su porcentaje completo.';
    $('#anual').innerHTML = cab + '<tbody>' + fila('Colegiaturas', 'ingreso', 'gris') + fila('EBITDA', 'ebitda', 'gris') + fila('Obra y cajones', 'inversion', 'gris') + fila('Tecnología e IA', 'fondo') + fila('Propiedad', 'propiedad') + fila('Operación', 'operador') + fila(jj, (f) => f.honorario + f.sueldo + f.fundador) + fila('Ricardo', (f) => f.honorario + f.fundador) + fila('Falta devolver a la operación', 'pendiente', 'gris') + '</tbody>';
    const casos = [['Como está arriba', {}], ['1,000 estudiantes', { meta: 1000 }], ['1,400 estudiantes', { meta: 1400 }], ['Colegiatura de $6,000', { colegiatura: 6000 }], ['Margen de 25 %', { margen: 0.25 }], ['Cada cajón cuesta $300,000', { costoCajon: 3e5 }], ['Terreno vecino a $30,000 por cajón, sin contar su renta', { costoCajon: 30000 }], ['El inmueble cuesta 15 % menos', { precioUSD: X.precioUSD * 0.85 }], ['Se suman 400 estudiantes de sábado', { sabado: 400 }]];
    $('#casos').innerHTML = `<thead><tr><th scope="col">Si…</th><th scope="col">Propiedad, al año</th><th scope="col">Operación, al año</th><th scope="col">Recupera</th><th scope="col">${jj}, al mes en el año 5</th><th scope="col">Ricardo, al mes en el año 5</th></tr></thead><tbody>` + casos.map(([t, o]) => { const q = corre(o), f = q.filas[4]; return `<tr><th scope="row">${t}</th><td>${P1(q.tirPropiedad)}</td><td${(q.tirOperacion ?? -1) < 0.1 ? ' class="neg"' : ''}>${P1(q.tirOperacion)}</td><td>${q.regreso ? 'Año ' + q.regreso : 'No en 10'}</td><td>${miles(liq(f, 1))}</td><td>${miles(liq(f))}</td></tr>`; }).join('') + '</tbody>';
    const o = r.tirOperacion ?? -1;
    $('#lectura').textContent = o < 0.1 ? 'Así, la operación gana poco para el riesgo que toma. Nadie debería entrar en estas condiciones.' : o < 0.15 ? 'La operación gana más que una inversión segura, pero menos de lo que suele pedir quien arranca un negocio desde cero.' : o < 0.2 ? 'La operación gana más del doble que los Cetes. Buena parte depende de lo que valga la universidad al año 10, no solo de lo que reparte.' : 'La operación pasa de 20 % al año. Es una propuesta fuerte, siempre que los estudiantes lleguen.';
    const caj = r.lineas.cajones + r.suma('cajon'), libre = Math.min(10, (r.regreso ?? 10) + 1), T = { honorario: pct(X.honorario, 1), reinversion: pct(X.reinversion), preferente: pct(X.preferente), adelanto: pct(X.adelanto), previoOp: pct(1 - 2 * X.adelanto), propiedad: pct(P.propiedad), operacion: pct(P.operacion), fundador: pct(P.fundador), multiplo: n0(X.multiplo), valor: M(r.valor, 0), libre, hay: n0(X.cajonesHay), cajFin: n0(F[9].cajones), cajM: M(caj, 0), cobra: M(F[4].cajones * X.usoCajon * X.cuotaCajon * X.diasCajon * X.cupo.turnos), sueldo: n0(X.sueldoDirector) };
    $$('[data-t]').forEach((e) => (e.textContent = T[e.dataset.t]));
    $('#valorYo').textContent = '$' + M(r.sale.fundador, 0) + ' M'; $('#prestamo').textContent = '$' + M(r.c.precio * (1 + X.aumento) ** libre * 0.4, 0) + ' M';
    $('#metaAdm').textContent = `inscribir a unos ${n0(X.meta * 0.2)} el primer año y a unos ${n0(Math.round(X.meta * 0.028) * 10)} por año después`;
  };
  $('#perillas').addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; X[k] = +e.target.value; guarda(); pinta(); });
  $('.reset').onclick = () => { X = { ...base }; guarda(); pinta(); };
  pinta();
});
