// RLR · Proyecto 1: pide el expediente con el Login de la casa y arma la hoja. Ricardo López Reyero
import { credito, corrida, metaPara, cupo } from './modelo.js';
import { edificio } from './edificio.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218; // RLR
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const n0 = (x) => Math.round(x).toLocaleString('es-MX'), mil = (x, d = 1) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d }), pct = (x, d = 0) => (x * 100).toFixed(d) + ' %';
const LL = 'universidad:proyecto-1';
let D, S, E3, abierto = false;

const LOCAL = location.hostname === 'localhost' ? new URLSearchParams(location.search).get('pase') : null;
const pase = () => LOCAL || window.LoginCT?.pase?.();
const pide = async (u) => fetch(u, { headers: { authorization: 'Bearer ' + (await pase() || '') } });

async function cargar() {
  if (abierto) return;
  if (!(await pase())) return puerta('login');
  puerta('cargando');
  let r; try { r = await pide('/api/expediente'); } catch { return puerta('error'); }
  if (r.status === 403) return puerta('sin', (await r.json()).correo);
  if (r.status === 401) return puerta('login');
  if (!r.ok) return puerta('error');
  D = await r.json(); abierto = true; montar();
}
function puerta(que, correo) {
  const t = { login: 'Este expediente es privado. Entra con tu Login para abrirlo.', cargando: 'Abriendo el expediente…', sin: `${correo || 'Tu correo'} todavía no tiene acceso. Pídelo a Ricardo López Reyero.`, error: 'No se pudo abrir el expediente. Vuelve a cargar la página.' }[que];
  $('#puerta p').textContent = t; $('#entrar').hidden = que !== 'login';
}

const PERILLAS = {
  a: [['precioUSD', 'Precio, USD', 2e6, 8e6, 1e5, (v) => '$' + mil(v, 1) + ' M'], ['tc', 'Tipo de cambio, MXN por USD', 16, 25, 0.0001, (v) => '$' + v.toFixed(2)], ['enganche', 'Enganche', 0.05, 0.6, 0.05, pct], ['tasa', 'Tasa anual', 0.06, 0.18, 0.005, (v) => pct(v, 1)], ['anios', 'Plazo, años', 5, 20, 1, (v) => v], ['colegiatura', 'Colegiatura al mes, MXN', 1500, 15000, 250, (v) => '$' + n0(v)], ['margen', 'Margen antes del crédito', 0.1, 0.5, 0.01, pct], ['mesesCobro', 'Meses cobrados al año', 10, 12, 1, (v) => v], ['renta', 'Renta que pagan inquilinos al mes, MXN', 0, 600000, 10000, (v) => '$' + n0(v)]],
  b: [['meta', 'Estudiantes al quinto año', 300, 6000, 10, n0], ['parte', 'Parte del inversionista', 0.4, 1, 0.05, pct], ['remodelaCosto', 'Adecuar un piso, MXN por m²', 1000, 15000, 500, (v) => '$' + n0(v)], ['aumento', 'Aumento anual de precios', 0, 0.08, 0.005, (v) => pct(v, 1)]],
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
  $('#capital').innerHTML = [['Enganche', r.c.enganche], ['Impuestos y gastos de compra (5 %)', r.c.precio * S.cierre], [`Adecuar ${r.obra.pisos} ${r.obra.pisos > 1 ? 'pisos' : 'piso'}${r.obra.nuevaM2 ? ` y construir ${n0(r.obra.nuevaM2)} m²` : ''}`, r.obra.costo], ['Equipo', S.equipo], ['Sostener los primeros años', r.hoyo]].map(([t, v]) => `<tr><th>${t}</th><td>$${mil(v)} M MXN</td></tr>`).join('') + `<tr class="total"><th>Total</th><td>$${mil(r.capital)} M MXN</td></tr>`;
  const nuevos = Math.round(S.meta * 0.28 / 10) * 10;
  $('#admisiones').textContent = `Para llegar a ${n0(S.meta)} estudiantes en cinco años hay que inscribir a unos ${n0(S.meta * 0.2)} el primer año y a unos ${n0(nuevos)} por año después, si 15 % se da de baja cada año. Si 4 de cada 100 interesados se inscriben, son ${n0(nuevos / 0.04)} interesados al año, cerca de ${n0(nuevos / 0.04 / 365)} por día. Es el cuello de botella del proyecto y es justo la parte que pone Ricardo.`;
}
function flujo(r) {
  const W = Math.max(320, Math.min(760, $('#flujo').clientWidth || 640)), H = 250, corto = W < 520, m = Math.max(...r.filas.map((f) => Math.abs(f.flujo))), up = Math.max(0, ...r.filas.map((f) => f.flujo)), dn = Math.max(0, ...r.filas.map((f) => -f.flujo)), esc = (H - 78) / (up + dn || 1), y0 = 26 + up * esc, bw = W / 10;
  $('#flujo').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Flujo por año">` + r.filas.map((f, i) => { const h = Math.max(1, Math.abs(f.flujo) * esc), p = f.flujo >= 0; return `<g><title>Año ${f.anio}: ${n0(f.alumnos)} estudiantes, $${mil(f.flujo)} M MXN</title><rect x="${i * bw + 7}" y="${p ? y0 - h : y0}" width="${bw - 14}" height="${h}" rx="3" class="${p ? 'mas' : 'menos'}"/><text x="${i * bw + bw / 2}" y="${p ? y0 - h - 7 : y0 + h + 17}" class="val">${mil(f.flujo, corto ? 0 : 1)}</text><text x="${i * bw + bw / 2}" y="${H - 5}" class="eje">${corto ? f.anio : 'Año ' + f.anio}</text></g>`; }).join('') + `<line x1="0" x2="${W}" y1="${y0}" y2="${y0}"/></svg>`;
}
const barras = (el, f, max, u = '') => (el.innerHTML = f.map(([t, v, x, propia]) => `<div class="barra${propia ? ' propia' : ''}"><span>${t}</span><i style="width:${Math.max(2, v / max * 100)}%"></i><b>${x || n0(v)}${u}</b></div>`).join(''));

function montar() {
  $('#puerta').hidden = true; const main = $('#hoja'); main.innerHTML = D.html; main.hidden = false;
  S = { ...structuredClone(D.supuestos) }; try { const g = JSON.parse(localStorage.getItem(LL) || '{}'); for (const k in g) if (k in S && typeof g[k] === 'number') S[k] = g[k]; } catch {}
  perillas($('#perillas'), PERILLAS.a); perillas($('#perillas2'), PERILLAS.b);
  calcula();
  barras($('#barras'), D.matricula, 4300); barras($('#cuotas'), D.cuotas, 29000);
  // terreno
  $('#zonas').innerHTML = D.zonas.map((z) => `<polygon points="${D.geo.svg[z.id]}" style="--c:${z.c}"/>`).join('') + `<polygon class="lim" points="${D.geo.svg.predio}"/>`;
  $('#areas').innerHTML = D.zonas.map((z) => `<tr><th><i style="background:${z.c}"></i>${z.t}</th><td>${z.m}</td></tr>`).join('') + D.areas.map(([t, v, x]) => `<tr class="${x ? '' : 'total'}"><th>${t}</th><td>${v}</td></tr>`).join('');
  $('#fotos').innerHTML = D.fotos.map(([id, t]) => `<figure><img data-foto="${id}" alt="${t}" width="750" height="520"><figcaption>${t}</figcaption></figure>`).join('');
  $$('img[data-foto]').forEach(async (i) => { const f = await pide('/api/foto/' + i.dataset.foto); if (f.ok) i.src = URL.createObjectURL(await f.blob()); });
  // RLR · cupo + 3D
  const k = (m) => cupo(m, S.cupo).alumnos, piso = S.pisoM2, nuevo = D.nuevoM2;
  const dec = (x) => Math.round(x / 10) * 10;
  // RLR · los textos de cada escenario llegan del servidor; aquí solo se calcula el cupo
  const ESC = D.escenarios.map((e) => ({ ...e, n: dec(k(piso * e.pisos) + (e.nuevo ? k(nuevo) : 0)) }));
  $('#escenarios').innerHTML = ESC.map((e, i) => `<button type="button" role="radio" data-i="${i}">${e.t}<b>${n0(e.n)}</b></button>`).join('');
  const pon = (i) => { const e = ESC[i]; $$('#escenarios button').forEach((b, j) => b.setAttribute('aria-checked', j === i)); $('#capN').textContent = n0(e.n); $('#capT').textContent = e.x; E3?.escenario(e); };
  $('#escenarios').onclick = (e) => { const b = e.target.closest('button'); if (b) pon(+b.dataset.i); };
  try { E3 = edificio($('#lienzo'), D.geo); E3.etiquetas(D.etiquetas); } catch (e) { console.warn(e); $('#lienzo').classList.add('sin3d'); }
  pon(0);
  $('.mandos').onclick = (e) => { const m = e.target.dataset.m; if (!m || !E3) return; if (m === 'izq') E3.girar(0.35); if (m === 'der') E3.girar(-0.35); if (m === 'mas') E3.acercar(0.85); if (m === 'menos') E3.acercar(1.18); if (m === 'sep') { const s = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', s); e.target.textContent = s ? 'Juntar pisos' : 'Separar pisos'; E3.separar(s); } };
}
$('#entrar').onclick = () => window.LoginCT?.entrar?.();
addEventListener('resize', () => abierto && flujo(corrida(S, S.meta)));
addEventListener('load', () => { window.LoginCT?.al?.(() => cargar()); cargar(); });
