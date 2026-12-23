// RLR · arma y sube a KV lo confidencial desde privado/ (no está en el repo). --local para probar, --sin-fotos, --solo-armar.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { credito, corrida, cupo, caso, cajones, sostiene } from '../src/modelo.js';
const lee = (f) => readFileSync('privado/' + f, 'utf8'), n0 = (x) => Math.round(x).toLocaleString('es-MX'), M = (x) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 1 }), dec = (x, k = 10) => n0(Math.round(x / k) * k);
const d = JSON.parse(lee('datos.json')), geo = JSON.parse(lee('geometria.json')), preg = JSON.parse(lee('preguntas.json')), S = d.supuestos, S7 = { ...S, colegiatura: d.trato.colegiatura };
d.escenarios.forEach((e) => { e.n = Math.round(cupo(S.pisoM2 * e.pisos + (e.nuevo ? d.nuevoM2 : 0), S.cupo).alumnos / 10) * 10; });

// RLR · el borrador sale ya calculado: no viaja ningún supuesto que no esté escrito en la página
const r = corrida(S, S.meta), a = r.arranque, l = a.lineas, fuera = (x) => { const q = corrida({ ...S, ...x }, S.meta); return q.capital - q.compra; }, base = r.capital - r.compra;
const V = {
  precioUSD: '$' + M(S.precioUSD) + ' millones USD', precioMXN: '$' + M(r.c.precio) + ' millones MXN', porPiso: 'unos ' + n0(d.escenarios[0].n), pago: '$' + n0(r.c.pago), alumnos: n0(r.c.alumnos),
  extra: '$' + n0(base / 1e6), abrir: '$' + n0(a.total / 1e6) + ' millones', abrirN: M(a.total), extraN: M(base), lugares: n0(cupo(S.pisoM2, S.cupo).lugares), prospectos: n0(a.prospectos), primeros: n0(a.primeros),
  ...Object.fromEntries(Object.entries(l).map(([k, v]) => [k, M(v)])), trabajo: M(r.trabajo), crece: M(r.creceConCapital), compra: M(r.compra), enganche: M(r.c.enganche), cierre: M(r.c.precio * (S.cierre + (S.ivaCompra || 0))), capital: M(r.capital),
  menosGracia: M(l.creditoPrevio), menosRenta: M(base - fuera({ renta: 200000 })), masMarketing: M(corrida({ ...S, costoProspecto: S.costoProspecto * 2 }, S.meta).arranque.total - a.total),
  nPreguntas: preg.grupos.reduce((s, g) => s + g.p.length, 0),
};
// RLR · borrador v2: dos inversionistas, mapa, reglamento y carreras. Los porcentajes del trato no salen de «sociedad».
{
  const T = caso(S7, d.trato, 'meta'), TP = caso(S7, d.trato, 'prudente'), E = d.trato.escenarios, entran = 14304, q = T.lineas, [e1, e2, , e4] = d.escenarios, k3 = Math.round(cupo(S.pisoM2 * 3, S.cupo).alumnos / 10) * 10, km = (a, b) => { const r = Math.PI / 180, x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2; return (12742 * Math.asin(Math.sqrt(x))).toFixed(1); };
  const Q = d.comparables, pt = (t) => d.mapa.puntos.find((p) => p.t.includes(t)), yo = d.mapa.puntos.find((p) => p.k === 'propia'), C = cajones(e2.n, S.pisoM2 * 2, S.cupo), C1 = cajones(e1.n, S.pisoM2, S.cupo), turno = e2.n / S.cupo.turnos, g50 = Math.ceil(turno / 2 / 50), tres = d.carreras.slice(0, 3);
  const t2 = caso(S7, d.trato, 'meta', { costoCajon: 30000 }), man = sostiene(E.meta.meta, d.trato.sigue, 10, d.trato.sigue1), n6 = sostiene(6000, d.trato.sigue, 10, d.trato.sigue1), lista = (a) => a.slice(0, -1).join(', ') + ' y ' + a.at(-1), prom = (c, n = 5) => lista(c.rampa.slice(0, n).map((x) => dec(x * c.meta))), tir = (x) => (x === null ? 'pierde' : +(x * 100).toFixed(x >= 0.0995 ? 0 : 1) + ' %');
  Object.assign(V, {
    marketing: M(q.marketing), prospectos: n0(T.prospectos), primeros: n0(T.primeros),
    n2: n0(e2.n), n3: n0(k3), n6: n0(e4.n), kmX: km(yo, pt('Xochicalco')), kmU: km(yo, pt('UABC')), kmS: km(yo, pt('San Ysidro')),
    m2D: '$' + n0(r.c.precio / Q.construido), pM: '$' + M(Q.unoUSD * S.tc), m2M: '$' + n0((Q.unoUSD * S.tc) / Q.unoM2), nM: n0(Math.round(cupo(Q.unoM2, S.cupo).alumnos / 10) * 10), m2P: '$' + n0(Q.dosMXN / Q.dosM2), pA: '$' + M(Q.tresUSD * S.tc),
    turno: n0(turno), caj2: n0(C.porTurno), caj2t: n0(C.todos), hay: 'Unos ' + d.cajonesHay, conHay: n0(Math.round(C1.alcanza(d.cajonesHay) / 10) * 10), caf: n0((turno / 3) * 1.3), wcM: 2 * g50, wcH: g50, ming: 3 * g50, salones: C.salones, bib: n0(turno * 0.1 * 2.3),
    prom3: '$' + n0(tres.reduce((x, c) => x + c[1] * c[2], 0) / tres.reduce((x, c) => x + c[2], 0)) + ' MXN',
    filasCarreras: d.carreras.map(([t, p, , c, x, z]) => `<tr><th scope="row">${t}</th><td>$${n0(p)} MXN</td><td>${c}</td><td>${x}</td><td>${z}</td></tr>`).join(''),
    tTotal: '$' + n0(T.total / 1e6), tTotalP: '$' + n0(TP.total / 1e6), metaP: n0(E.prudente.meta), metaM: n0(E.meta.meta), tCompra: n0(T.compra / 1e6), tOper: n0(T.puesto / 1e6), tOperN: M(T.puesto),
    promMeta: prom(T.curva), promPru: prom(TP.curva, 6), nMeta: lista(E.meta.nuevos.map((x) => n0(x))), nPru: lista(E.prudente.nuevos.map((x) => n0(x))), mant: dec(man), mantP: dec(TP.curva.mantiene), s1: d.trato.sigue1 * 100, s2: d.trato.sigue * 100, llegan: n0(d.trato.sigue1 * d.trato.sigue ** 2 * 100),
    remodela: '$' + n0(S.remodelaCosto), equipoU: '$' + n0(S.equipoLugar), cajonU: '$' + n0(d.trato.costoCajon), obraU: '$' + n0(S.obraNueva), ivaC: M(r.c.precio * (S.ivaCompra || 0)), cierrePct: +(S.cierre * 100).toFixed(0),
    tirOpM: tir(T.tirOperacion), tirOpP: tir(TP.tirOperacion), regresoP: TP.regreso ? 'recupera su dinero hasta el año ' + TP.regreso : 'no recupera su dinero en diez años',
    f1: dec(T.curva.fin[0], 50), f2: dec(T.curva.fin[1], 50), f3: dec(T.curva.fin[2], 50), g1: dec(TP.curva.fin[0], 50), g2: dec(TP.curva.fin[1], 50), g3: dec(TP.curva.fin[2], 50),
    de100: (man / entran * 100).toFixed(0), de100b: (E.meta.nuevos[2] / entran * 100).toFixed(0), n6: dec(n6, 100), n6de: Math.round(entran / n6), n6int: dec(n6 / S.conversion, 1000), tAbrir: M(T.abrir), tTrabajo: M(T.trabajo), tCrecer: M(T.puesto - T.abrir - T.trabajo), servicios: M(q.servicios), equipoDir: M(q.equipoHumano + q.direccion), fideicomisoM: M(q.fideicomiso), impr2: M(q.imprevistos), menosCajon: n0((T.puesto - t2.puesto) / 1e6), personalidad: M(d.trato.personalidad), persona2: M(d.trato.personalidad / 2), iaM: M(q.ia), cajInicio: M(q.cajones), cajTotal: n0((q.cajones + T.suma('cajon')) / 1e6), fideicomiso: lee('fideicomiso.html'),
  });
  if (d.carreras.reduce((x, c) => x + c[1] * c[2], 0) / 100 !== d.trato.colegiatura) throw new Error('el promedio de las carreras no da la colegiatura');
  if (Math.abs(tres.reduce((x, c) => x + c[1] * c[2], 0) / tres.reduce((x, c) => x + c[2], 0) / d.trato.colegiatura - d.trato.tarifaInicial) > 1e-4) throw new Error('la colegiatura inicial no sale de las tres primeras carreras');
}
// RLR · decisión: mismo cupo del modelo, comparado con uno más cómodo
const DEC = {};
{
  const Q = { ...S.cupo, aulas: 0.45, m2Alumno: 2, ocupacion: 0.8 }, et = [['Un piso', 1, 0], ['Dos pisos', 2, 0], ['Todo el edificio de hoy', 3, 0], ['Dos pisos y edificio nuevo', 2, 1], ['Todo, con edificio nuevo', 3, 1]].map(([t, p, n]) => { const m = S.pisoM2 * p + (n ? d.nuevoM2 : 0), a = cupo(m, S.cupo).alumnos; return { t, a, c: cupo(m, Q).alumnos, k: cajones(a, m, S.cupo) }; });
  const [u, dos, , , todo] = et, lug = cupo(S.pisoM2, S.cupo).lugares, gO = S.pisoM2 * S.remodelaCosto, gE = lug * S.equipoLugar, nE = cupo(d.nuevoM2, S.cupo), nT = d.nuevoM2 * S.obraNueva + nE.lugares * S.equipoLugar, meta = Math.round(dos.c / 100) * 100, p1 = (x) => +(x * 100).toFixed(0) + ' %';
  Object.assign(V, { cajones: d.cajonesHay, hoy: dec(u.k.alcanza(d.cajonesHay)), c1: dec(u.c), a1: dec(u.a), c2: dec(dos.c), a2: dec(dos.a), c4: dec(todo.c), a4: dec(todo.a), k4: n0(todo.k.porTurno), m2caj: n0(Math.round(todo.k.porTurno * 28 / 100) * 100),
    filasCupo: et.map((e) => `<tr${e === dos ? ' class="esta"' : ''}><th scope="row">${e.t}</th><td>${dec(e.a)}</td><td>${dec(e.c)}</td><td>${n0(e.k.porTurno)}</td></tr>`).join(''),
    obraNueva: n0(nT / 1e6), gObra: M(gO), gEquipo: M(gE), gImpr: M((gO + gE) * 0.1), gTotal: M((gO + gE) * 1.1), gLugares: n0(lug), pisoAnio: M(u.a * S7.colegiatura * S.mesesCobro * S.margen), c2Meta: n0(meta), tirC: p1(caso(S7, d.trato, 'prudente', { meta }).tirOperacion), tir2: p1(caso(S7, d.trato, 'meta').tirOperacion) });
  const x1 = (gO + gE) / u.a, x2 = nT / nE.alumnos; DEC.costo = { filas: [['Convertir el gimnasio', x1, '$' + dec(x1), 1], ['Edificio en las canchas', x2, '$' + dec(x2), 1]] };
}
const llena = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (V[k] === undefined) throw new Error('falta ' + k); return V[k]; });
let i = 0;
const preguntas = `<section class="hoja-b"><p class="sello-b">Borrador, versión 4. 22 de diciembre de 2026.</p><h1>Lo que nos falta saber</h1><p class="lead">Contesta lo que sepas, en el orden que quieras. Un «no sé» también ayuda. Se guarda solo y lo vemos los dos.</p><p>Si tienes el documento, súbelo a la <a href="${preg.drive}" target="_blank" rel="noopener">carpeta compartida</a>.</p></section>
<div class="avance" role="status"><span id="avance"></span><div><i id="barra"></i></div></div>` + preg.grupos.map((g) => `<section class="grupo"><h2>${g.t}</h2>${g.x ? `<p class="intro">${g.x}</p>` : ''}${g.p.map((p) => `<article class="cuestion"><div><h3><label for="q-${p.id}"><span>${++i}.</span> ${p.q}</label></h3><p>${p.por}</p>${p.hay ? `<p class="hay"><b>Lo que tenemos:</b> ${p.hay}</p>` : ''}${p.doc ? `<p class="hay"><b>Documento que ayuda:</b> ${p.doc}</p>` : ''}</div><div><textarea id="q-${p.id}" data-id="${p.id}" maxlength="6000" placeholder="Tu respuesta"></textarea><p class="estado" aria-live="polite"></p></div></article>`).join('')}</section>`).join('') + '<section class="cierre-b"><h2>Eso es todo</h2><p>Puedes regresar cuando quieras a completar o corregir.</p><a class="boton" href="/proyecto-1/borrador/">Volver al borrador</a></section>';

const listo = {
  'proyecto-1': { ...d, geo, html: lee('expediente.html') },
  borrador: { html: llena(lee('borrador.html')), geo, mapa: d.mapa, etiquetas: d.etiquetas, zonas: d.zonas, areas: d.areas, notaCupo: d.notaCupo, escenarios: d.escenarios.map(({ t, usa, nuevo, n, b }) => ({ t, usa, nuevo, n, x: b })) },
  sociedad: { html: lee('sociedad.html').replace('{{fideicomiso}}', lee('fideicomiso.html')), supuestos: S, trato: d.trato, nombres: d.nombres },
  preguntas: { html: preguntas, ids: preg.grupos.flatMap((g) => g.p.map((p) => p.id)) },
  poblacion: { html: llena(lee('poblacion.html')), ...JSON.parse(lee('poblacion.json')) },
  ruta: { html: llena(lee('ruta.html')), ...JSON.parse(lee('ruta.json')) },
  decision: { html: llena(lee('decision.html')), graficas: DEC, para: Object.keys(JSON.parse(lee('acceso.json'))).filter((c) => JSON.parse(lee('decision-para.json')).includes(c)) },
  acceso: JSON.parse(lee('acceso.json')),
};
if (new Set(listo.preguntas.ids).size !== listo.preguntas.ids.length) throw new Error('pregunta repetida');
if (!listo.decision.para.length) throw new Error('la decisión se quedó sin lectores');
const donde = process.argv.includes('--local') ? ['--local'] : ['--remote'];
const env = { ...process.env }; delete env.CLOUDFLARE_API_TOKEN; delete env.CLOUDFLARE_ACCOUNT_ID;
const arma = process.argv.includes('--solo-armar');
const cola = [], pon = (k, f) => cola.push([k, f]);
for (const k in listo) { const f = `privado/_listo-${k}.json`; writeFileSync(f, JSON.stringify(listo[k])); pon(k, f); }
if (!process.argv.includes('--sin-fotos')) for (const f of readdirSync('privado/img')) pon('foto:' + f.replace('.jpg', ''), 'privado/img/' + f);
if (arma) console.log(V, d.escenarios.map((e) => e.n));
else { // RLR · en producción sube de cinco en cinco; en local de uno en uno porque es un solo archivo
  const sube = async () => { for (let x; (x = cola.shift());) { await promisify(execFile)('npx', ['wrangler', 'kv', 'key', 'put', x[0], '--path', x[1], '--binding', 'EXPEDIENTE', ...donde], { env }); console.log('✓', x[0]); } };
  await Promise.all(Array.from({ length: donde[0] === '--local' ? 1 : 5 }, sube));
}
