// RLR · arma y sube a KV lo confidencial desde privado/ (no está en el repo). --local para probar, --sin-fotos, --solo-armar.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { credito, corrida, cupo } from '../src/modelo.js';
const lee = (f) => readFileSync('privado/' + f, 'utf8'), n0 = (x) => Math.round(x).toLocaleString('es-MX'), M = (x) => (x / 1e6).toLocaleString('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const d = JSON.parse(lee('datos.json')), geo = JSON.parse(lee('geometria.json')), preg = JSON.parse(lee('preguntas.json')), S = d.supuestos;
d.escenarios.forEach((e) => { e.n = Math.round(cupo(S.pisoM2 * e.pisos + (e.nuevo ? d.nuevoM2 : 0), S.cupo).alumnos / 10) * 10; });

// RLR · el borrador sale ya calculado: no viaja ningún supuesto que no esté escrito en la página
const r = corrida(S, S.meta), a = r.arranque, l = a.lineas, fuera = (x) => { const q = corrida({ ...S, ...x }, S.meta); return q.capital - q.compra; }, base = r.capital - r.compra;
const V = {
  precioUSD: '$' + M(S.precioUSD) + ' millones USD', precioMXN: '$' + M(r.c.precio) + ' millones MXN', porPiso: 'unos ' + n0(d.escenarios[0].n), pago: '$' + n0(r.c.pago), alumnos: n0(r.c.alumnos),
  extra: '$' + n0(base / 1e6), abrir: '$' + n0(a.total / 1e6) + ' millones', abrirN: M(a.total), extraN: M(base), lugares: n0(cupo(S.pisoM2, S.cupo).lugares), prospectos: n0(a.prospectos), primeros: n0(a.primeros),
  ...Object.fromEntries(Object.entries(l).map(([k, v]) => [k, M(v)])), trabajo: M(r.trabajo), crece: M(r.creceConCapital), compra: M(r.compra), enganche: M(r.c.enganche), cierre: M(r.c.precio * S.cierre), capital: M(r.capital),
  menosGracia: M(l.creditoPrevio), menosRenta: M(base - fuera({ renta: 200000 })), masMarketing: M(corrida({ ...S, costoProspecto: S.costoProspecto * 2 }, S.meta).arranque.total - a.total),
  nPreguntas: preg.grupos.reduce((s, g) => s + g.p.length, 0),
};
const llena = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (V[k] === undefined) throw new Error('falta ' + k); return V[k]; });
let i = 0;
const preguntas = `<section class="hoja-b"><p class="sello-b">Borrador, versión 1. 20 de diciembre de 2026.</p><h1>Lo que nos falta saber</h1><p class="lead">Contesta lo que sepas, en el orden que quieras. Un «no sé» también ayuda. Se guarda solo y lo vemos los dos.</p><p>Si tienes el documento, súbelo a la <a href="${preg.drive}" target="_blank" rel="noopener">carpeta compartida</a>.</p></section>
<div class="avance" role="status"><span id="avance"></span><div><i id="barra"></i></div></div>` + preg.grupos.map((g) => `<section class="grupo"><h2>${g.t}</h2>${g.x ? `<p class="intro">${g.x}</p>` : ''}${g.p.map((p) => `<article class="cuestion"><div><h3><label for="q-${p.id}"><span>${++i}.</span> ${p.q}</label></h3><p>${p.por}</p>${p.hay ? `<p class="hay"><b>Lo que tenemos:</b> ${p.hay}</p>` : ''}${p.doc ? `<p class="hay"><b>Documento que ayuda:</b> ${p.doc}</p>` : ''}</div><div><textarea id="q-${p.id}" data-id="${p.id}" maxlength="6000" placeholder="Tu respuesta"></textarea><p class="estado" aria-live="polite"></p></div></article>`).join('')}</section>`).join('') + '<section class="cierre-b"><h2>Eso es todo</h2><p>Puedes regresar cuando quieras a completar o corregir.</p><a class="boton" href="/proyecto-1/borrador/">Volver al borrador</a></section>';

const listo = {
  'proyecto-1': { ...d, geo, html: lee('expediente.html') },
  borrador: { html: llena(lee('borrador.html')), geo, etiquetas: d.etiquetas, zonas: d.zonas, areas: d.areas, notaCupo: d.notaCupo, escenarios: d.escenarios.map(({ t, usa, nuevo, n, b }) => ({ t, usa, nuevo, n, x: b })) },
  preguntas: { html: preguntas, ids: preg.grupos.flatMap((g) => g.p.map((p) => p.id)) },
  acceso: JSON.parse(lee('acceso.json')),
};
if (new Set(listo.preguntas.ids).size !== listo.preguntas.ids.length) throw new Error('pregunta repetida');
const donde = process.argv.includes('--local') ? ['--local'] : ['--remote'];
const env = { ...process.env }; delete env.CLOUDFLARE_API_TOKEN; delete env.CLOUDFLARE_ACCOUNT_ID;
const arma = process.argv.includes('--solo-armar');
const pon = (k, f) => { if (arma) return; execFileSync('npx', ['wrangler', 'kv', 'key', 'put', k, '--path', f, '--binding', 'EXPEDIENTE', ...donde], { env, stdio: ['ignore', 'ignore', 'inherit'] }); console.log('✓', k); };
for (const k in listo) { const f = `privado/_listo-${k}.json`; writeFileSync(f, JSON.stringify(listo[k])); pon(k, f); }
if (arma) console.log(V, d.escenarios.map((e) => e.n));
if (!process.argv.includes('--sin-fotos')) for (const f of readdirSync('privado/img')) pon('foto:' + f.replace('.jpg', ''), 'privado/img/' + f);
