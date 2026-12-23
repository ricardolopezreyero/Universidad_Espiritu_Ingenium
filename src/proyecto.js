// RLR · Proyecto 1: pide el expediente con el Login de la casa y arma la hoja. Ricardo López Reyero
import { credito, corrida, metaPara, cupo, sostiene } from './modelo.js';
import { $, $$, entrar, fotos } from './acceso.js';
import { tresd, zonas } from './tresd.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218; // RLR
const n0 = (x) => Math.round(x).toLocaleString('es-MX'), mil = (x, d = 1) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d }), pct = (x, d = 0) => (x * 100).toFixed(d) + ' %';
const LL = 'universidad:proyecto-1:v2';
let D, S, abierto = false;

const PERILLAS = {
  a: [['precioUSD', 'Precio, USD', 2e6, 8e6, 1e5, (v) => '$' + mil(v, 1) + ' M'], ['tc', 'Tipo de cambio, MXN por USD', 16, 25, 0.0001, (v) => '$' + v.toFixed(2)], ['enganche', 'Enganche', 0.05, 0.6, 0.05, pct], ['tasa', 'Tasa anual', 0.06, 0.18, 0.005, (v) => pct(v, 1)], ['anios', 'Plazo, años', 5, 20, 1, (v) => v], ['colegiatura', 'Colegiatura al mes, MXN', 1500, 15000, 250, (v) => '$' + n0(v)], ['margen', 'Margen antes del crédito', 0.1, 0.5, 0.01, pct], ['mesesCobro', 'Meses cobrados al año', 10, 12, 1, (v) => v], ['renta', 'Renta que pagan inquilinos al mes, MXN', 0, 600000, 10000, (v) => '$' + n0(v)]],
  b: [['meta', 'Estudiantes al quinto año', 300, 6000, 10, n0], ['parte', 'Parte del inversionista', 0.4, 1, 0.05, pct], ['remodelaCosto', 'Adecuar un piso, MXN por m²', 1000, 15000, 500, (v) => '$' + n0(v)], ['mesesPrevios', 'Meses de preparación antes de abrir', 3, 18, 1, (v) => v], ['equipoLugar', 'Equipar cada lugar, MXN', 2000, 15000, 500, (v) => '$' + n0(v)], ['costoProspecto', 'Costo por interesado, MXN', 50, 600, 10, (v) => '$' + n0(v)], ['conversion', 'De interesado a inscrito', 0.02, 0.12, 0.005, (v) => pct(v, 1)], ['aumento', 'Aumento anual de precios', 0, 0.08, 0.005, (v) => pct(v, 1)]],
};
function perillas(caja, lista) {
  caja.innerHTML = lista.map(([k, t, a, b, p]) => `<label><span>${t}<output id="o-${k}"></output></span><input type="range" id="p-${k}" data-k="${k}" min="${a}" max="${b}" step="${p}"></label>`).join('') + '<button type="button" class="reset">Volver a los números iniciales</button>';
  caja.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; S[k] = +e.target.value; guarda(); calcula(); });
  $('.reset', caja).onclick = () => { S = structuredClone(D.supuestos); guarda(); calcula(); };
}
const guarda = () => { try { const { cupo: _, ...x } = S; localStorage.setItem(LL, JSON.stringify(x)); } catch {} };

const nivel = (n) => (n <= cupo(S.pisoM2, S.cupo).alumnos ? 'n1' : n <= cupo(S.pisoM2, S.cupo).alumnos * 2 ? 'n2' : 'n3');
const cerca = (arr, v) => arr.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
function tabla(el, filas, cols, kf, kc, tf, tc, esq) {
  const af = cerca(filas, S[kf]), ac = cerca(cols, S[kc]);
  el.innerHTML = `<thead><tr><th scope="col">${esq}</th>${cols.map((c) => `<th scope="col">${tc(c)}</th>`).join('')}</tr></thead><tbody>` + filas.map((f) => `<tr><th scope="row">${tf(f)}</th>${cols.map((c) => { const n = credito({ ...S, [kf]: f, [kc]: c }).alumnos; return `<td class="${nivel(n)}${f === af && c === ac && f === S[kf] && c === S[kc] ? ' aqui' : ''}">${n0(n)}</td>`; }).join('')}</tr>`).join('') + '</tbody>';
}
const dl = (el, f) => (el.innerHTML = f.map(([t, v, u]) => `<div><dt>${t}</dt><dd>${v}<small>${u || ''}</small></dd></div>`).join(''));

// RLR · recalcula todo
function calcula() {
  const c = credito(S), m20 = metaPara(S, 0.2), r20 = m20 && corrida(S, m20), r = corrida(S, S.meta);
  const V = { alumnos: n0(c.alumnos), alumnos2: n0(c.alumnos), meta20: m20 ? n0(m20) : 'más de 6,000', engancheM: mil(c.enganche), capital20: r20 ? mil(r20.capital, 0) : '—', precioUSD: '$' + mil(S.precioUSD, 2) + ' M USD', precioMXN: '$' + mil(c.precio) + ' millones MXN', lblCredito: `Crédito de ${pct(1 - S.enganche)}`, prestamo: '$' + mil(c.prestamo) + ' M', condiciones: `MXN, al ${pct(S.tasa, S.tasa * 100 % 1 ? 1 : 0)} y ${S.anios} años`, pago: '$' + n0(c.pago), porAlumno: '$' + n0(c.porAlumno), formula: `$${n0(S.colegiatura)} × ${pct(S.margen)}${S.mesesCobro < 12 ? `, ${S.mesesCobro} meses` : ''}, MXN al mes` };
  $$('[data-v]').forEach((e) => (e.textContent = V[e.dataset.v] ?? ''));
  for (const g of ['a', 'b']) PERILLAS[g].forEach(([k, , , , , f]) => { $('#p-' + k).value = S[k]; $('#o-' + k).textContent = f(S[k]); });
  dl($('#salida'), [['Estudiantes para pagar el crédito', n0(c.alumnos)], ['Pago mensual', '$' + n0(c.pago), 'MXN'], ['Enganche', '$' + mil(c.enganche) + ' M', 'MXN'], ['Intereses en todo el plazo', '$' + mil(c.intereses) + ' M', 'MXN']]);
  tabla($('#t1'), [0.08, 0.1, 0.12, 0.14], [0.1, 0.2, 0.3, 0.4], 'tasa', 'enganche', pct, pct, 'Tasa \\ Enganche');
  tabla($('#t2'), [2000, 4000, 5000, 6000, 8000], [0.2, 0.25, 0.3, 0.35], 'colegiatura', 'margen', (v) => '$' + n0(v), pct, 'Colegiatura \\ Margen');
  dl($('#salida2'), [['Dinero que pone en total', '$' + mil(r.capital, 0) + ' M', 'MXN'], ['Ganancia anual (TIR a 10 años)', r.tirInversionista === null ? '—' : pct(r.tirInversionista, 1), `con ${pct(S.parte)} del negocio`], ['Recupera lo que puso', r.regreso ? 'Año ' + r.regreso : 'Después del 10', 'sin vender el inmueble'], ['Ganancia del proyecto completo', r.tirProyecto === null ? '—' : pct(r.tirProyecto, 1), 'antes de repartir']]);
  flujo(r); 
  const ti = r.tirInversionista ?? -1;
  $('#lectura').textContent = ti < S.tasa ? `Con ${n0(S.meta)} estudiantes el inversionista gana menos que la tasa del crédito (${pct(S.tasa)}). No le conviene.` : ti < 0.2 ? `Con ${n0(S.meta)} estudiantes gana algo más que la tasa del crédito, poco para el riesgo que toma. ${m20 ? `Con ${n0(m20)} pasa de 20 % al año.` : 'Con estos supuestos no llega a 20 % al año.'}` : `Con ${n0(S.meta)} estudiantes el inversionista pasa de 20 % al año. Aquí ya hay algo que presentarle.`;
  const l = r.arranque.lineas, F = (t, v, x = '') => `<tr class="${x}"><th>${t}</th><td>$${mil(v)} M</td></tr>`, extra = r.capital - r.compra;
  $('#capital').innerHTML = `<tr class="sub"><th colspan="2">Antes de abrir</th></tr>` + F('Instalaciones: adecuar el primer piso y arreglar lo exterior', l.instalaciones) + F('Equipamiento: salones, cómputo, laboratorios y biblioteca', l.equipamiento) + F(`Marketing: ${n0(r.arranque.prospectos)} interesados para inscribir a ${n0(r.arranque.primeros)}`, l.marketing) + F(`Equipo humano durante ${S.mesesPrevios} meses`, l.equipoHumano) + F('Permisos, planes de estudio y abogados', l.permisos) + F(`Imprevistos, ${pct(S.imprevistos)}`, l.imprevistos) + F(`Crédito de ${S.mesesPrevios} meses sin estudiantes`, l.creditoPrevio) + F('Para abrir', r.arranque.total, 'total') + `<tr class="sub"><th colspan="2">Ya abiertos</th></tr>` + F('Capital de trabajo hasta sostenerse solo', r.trabajo) + (r.creceConCapital > 1 ? F('Crecer: siguiente piso y obra nueva', r.creceConCapital) : '') + F('Dinero para echar a andar, aparte de la compra', extra, 'total');
  $('#compra').textContent = `Además está la compra: $${mil(r.c.enganche)} M de enganche y $${mil(r.c.precio * (S.cierre + (S.ivaCompra || 0)))} M de impuestos, IVA de la construcción y gastos. En total, $${mil(r.capital)} millones MXN.`;
  $('#extraM').textContent = '$' + mil(extra, 0) + ' millones MXN';
  const nuevos = Math.round(sostiene(S.meta, 0.9, 10, 0.75) / 10) * 10;
  $('#admisiones').textContent = `Para llegar a ${n0(S.meta)} estudiantes en cinco años hay que inscribir a unos ${n0(S.meta * 0.2)} el primer año y a unos ${n0(nuevos)} por año después, si de cada 100 que entran 75 pasan a segundo año y luego siguen 90 de cada 100. Con ${pct(S.conversion, 1)} de conversión son ${n0(nuevos / S.conversion)} interesados al año, cerca de ${n0(nuevos / S.conversion / 365)} por día. Es el cuello de botella del proyecto y es justo la parte que pone Ricardo.`;
}
function flujo(r) {
  const W = Math.max(320, Math.min(760, $('#flujo').clientWidth || 640)), H = 250, corto = W < 520, m = Math.max(...r.filas.map((f) => Math.abs(f.flujo))), up = Math.max(0, ...r.filas.map((f) => f.flujo)), dn = Math.max(0, ...r.filas.map((f) => -f.flujo)), esc = (H - 78) / (up + dn || 1), y0 = 26 + up * esc, bw = W / 10;
  $('#flujo').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flujo por año">` + r.filas.map((f, i) => { const h = Math.max(1, Math.abs(f.flujo) * esc), p = f.flujo >= 0; return `<g><title>Año ${f.anio}: ${n0(f.alumnos)} estudiantes, $${mil(f.flujo)} M MXN</title><rect x="${i * bw + 7}" y="${p ? y0 - h : y0}" width="${bw - 14}" height="${h}" rx="3" class="${p ? 'mas' : 'menos'}"/><text x="${i * bw + bw / 2}" y="${p ? y0 - h - 7 : y0 + h + 17}" class="val">${mil(f.flujo, corto ? 0 : 1)}</text><text x="${i * bw + bw / 2}" y="${H - 5}" class="eje">${corto ? f.anio : 'Año ' + f.anio}</text></g>`; }).join('') + `<line x1="0" x2="${W}" y1="${y0}" y2="${y0}"/></svg>`;
}
const barras = (el, f, max, u = '') => (el.innerHTML = f.map(([t, v, x, propia]) => `<div class="barra${propia ? ' propia' : ''}"><span>${t}</span><i style="width:${Math.max(2, v / max * 100)}%"></i><b>${x || n0(v)}${u}</b></div>`).join(''));

entrar('/api/expediente', (d) => {
  D = d; abierto = true;
  S = { ...structuredClone(D.supuestos) }; try { const g = JSON.parse(localStorage.getItem(LL) || '{}'); for (const k in g) if (k in S && typeof g[k] === 'number') S[k] = g[k]; } catch {}
  perillas($('#perillas'), PERILLAS.a); perillas($('#perillas2'), PERILLAS.b);
  calcula();
  barras($('#barras'), D.matricula, D.matricula[0][1]); barras($('#cuotas'), D.cuotas, 29000);
  zonas(D);
  $('#fotos').innerHTML = D.fotos.map(([id, t]) => `<figure><img data-foto="${id}" alt="${t}" width="750" height="520"><figcaption>${t}</figcaption></figure>`).join('');
  fotos();
  tresd(D, D.escenarios);
});
addEventListener('resize', () => abierto && flujo(corrida(S, S.meta)));
