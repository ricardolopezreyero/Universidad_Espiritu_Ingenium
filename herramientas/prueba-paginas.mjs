// RLR · npm run prueba-paginas — (o con una página: borrador, preguntas, todo) con «npm run dev» encendido y KV local cargado: permisos, guardado, desborde y errores
import { createRequire } from 'node:module'; import assert from 'node:assert';
const { chromium } = createRequire(process.env.HOME + '/Code/block/')('playwright');
const U = 'http://localhost:8847', J = async (r, p, o = {}) => { const x = await fetch(U + r, { ...o, headers: { authorization: 'Bearer ' + p, 'content-type': 'application/json' } }); return [x.status, await x.json().catch(() => null)]; };
for (const r of ['/api/expediente', '/api/borrador', '/api/preguntas', '/api/foto/aerea']) assert.equal((await J(r, 'malo'))[0], 401, r);
{ const [s, d] = await J('/api/expediente', 'prueba-borrador'); assert.equal(s, 403); assert.equal(d.ir, '/proyecto-1/borrador/'); }
assert.equal((await J('/api/expediente', 'prueba'))[0], 200);
const [, b] = await J('/api/borrador', 'prueba-borrador'); assert(b.html && !b.supuestos && !/TIR|inversionista gana|\{\{/i.test(JSON.stringify(b)), 'el borrador no lleva lo del inversionista');
const G = (id, texto, p = 'prueba-borrador') => J('/api/respuesta', p, { method: 'POST', body: JSON.stringify({ id, texto }) });
assert.equal((await G('no-existe', 'x'))[0], 400); assert.equal((await G('dueno', 'x'.repeat(6001)))[0], 400); assert.equal((await G('dueno', 'x', 'malo'))[0], 401);
const nav = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), SC = process.env.SC, fallas = [];
for (const [m, w, h] of [['e', 1360, 860], ['m', 390, 844]]) for (const [n, r, p] of [['borrador', '/proyecto-1/borrador/', 'prueba-borrador'], ['preguntas', '/proyecto-1/preguntas/', 'prueba-borrador'], ['todo', '/proyecto-1/', 'prueba']].filter(([n]) => !process.argv[2] || process.argv[2] === n)) {
  const c = await nav.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }), g = await c.newPage(); g.on('pageerror', (e) => fallas.push(n + m + ' ' + e.message));
  await g.goto(U + r + '?pase=' + p); await g.waitForSelector('#hoja:not([hidden])', { timeout: 20000 }); await g.waitForTimeout(2200);
  const d = await g.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (d > 0) fallas.push(`${n}${m} se desborda ${d}px`);
  if (n === 'preguntas' && m === 'e') { const t = 'Prueba ' + Date.now(); await g.fill('#q-falta', t); await g.waitForFunction(() => /Guardado/.test(document.querySelector('#q-falta').parentElement.querySelector('.estado').textContent), null, { timeout: 8000 }); await g.reload(); await g.waitForSelector('#q-falta'); assert.equal(await g.inputValue('#q-falta'), t, 'la respuesta sigue ahí al volver'); assert.match(await g.textContent('#avance'), /1 de 23/); await g.fill('#q-falta', ''); await g.waitForFunction(() => /borrada/.test(document.querySelector('#q-falta').parentElement.querySelector('.estado').textContent)); }
  if (SC) await g.screenshot({ path: `${SC}/p-${n}-${m}.png`, fullPage: true, clip: { x: 0, y: 0, width: w, height: Math.min(16000, await g.evaluate(() => document.documentElement.scrollHeight)) } });
  await c.close();
}
await nav.close(); assert.deepEqual(fallas, []); console.log('páginas ✓');
