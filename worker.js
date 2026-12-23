// RLR · Universidad Espíritu Ingenium — Ricardo López Reyero
// El home es público. El Proyecto 1 es un cascarón: el expediente vive en KV y solo sale con Login de la casa y correo en la lista.
import { verificarPase } from './src/verificar.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218;
const LISTA = new Set(['ricardo@superleads.mx']);
const priv = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', ...priv } });

// RLR · quién entra. Rol «todo» ve el expediente; rol «borrador» solo el borrador y las preguntas.
// Las demás personas viven en KV (llave «acceso»: { correo: rol }), nunca en este repo.
async function acceso(req, env, url) {
  const pase = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (url.hostname === 'localhost' && env.PASE_LOCAL) for (const [fin, rol, correo] of [['', 'todo', 'local'], ['-socio', 'todo', 'socio'], ['-borrador', 'borrador', 'local']]) if (pase === env.PASE_LOCAL + fin) return { ok: true, rol, quien: 'Prueba local', correo };
  const q = await verificarPase(pase, url.hostname);
  if (!q) return { ok: false, s: 401 };
  const correo = String(q.email || '').toLowerCase(), rol = LISTA.has(correo) ? 'todo' : (await env.EXPEDIENTE.get('acceso', 'json'))?.[correo];
  return rol ? { ok: true, rol, quien: q.name || correo, correo } : { ok: false, s: 403, correo };
}

// RLR · respuestas del cuestionario: una llave por pregunta, con las diez versiones anteriores por si alguien se arrepiente
async function responder(req, env, a) {
  const b = await req.json().catch(() => null), { ids = [] } = (await env.EXPEDIENTE.get('preguntas', 'json')) || {};
  if (!b || !ids.includes(b.id) || typeof b.texto !== 'string' || b.texto.length > 6000) return json({ error: 'respuesta no válida' }, 400);
  const k = 'resp:' + b.id, v = await env.EXPEDIENTE.get(k, 'json'), n = { texto: b.texto.trim(), quien: a.quien, correo: a.correo, fecha: new Date().toISOString() };
  if (v) { const { antes = [], ...u } = v; n.antes = [u, ...antes].slice(0, 10); }
  await env.EXPEDIENTE.put(k, JSON.stringify(n));
  return json({ ok: true, quien: n.quien, fecha: n.fecha });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      const a = await acceso(req, env, url);
      if (!a.ok) return json({ error: a.s === 403 ? 'sin acceso' : 'login', correo: a.correo }, a.s);
      const K = env.EXPEDIENTE, dec = a.rol === 'todo' ? await K.get('decision', 'json') : null, dueno = !!dec && (LISTA.has(a.correo) || a.correo === 'local' || dec.para.includes(a.correo)), sirve = (e) => (e ? json({ ...e, para: undefined, quien: a.quien, dueno }) : json({ error: 'vacío' }, 503));
      if (url.pathname === '/api/expediente') return a.rol === 'todo' ? sirve(await K.get('proyecto-1', 'json')) : json({ error: 'sin acceso', ir: '/proyecto-1/borrador/' }, 403);
      if (url.pathname === '/api/sociedad') return a.rol === 'todo' ? sirve(await K.get('sociedad', 'json')) : json({ error: 'sin acceso', ir: '/proyecto-1/borrador/' }, 403);
      // RLR · la decisión es solo para los correos de su propia lista, no para todo el rol «todo»
      if (url.pathname === '/api/decision') return dueno ? sirve(dec) : json({ error: 'sin acceso', ir: a.rol === 'todo' ? '/proyecto-1/' : '/proyecto-1/borrador/' }, 403);
      // RLR · el Proyecto 2 lo ven los mismos correos que la decisión
      if (url.pathname === '/api/proyecto-2') return dueno ? sirve(await K.get('proyecto-2', 'json')) : json({ error: 'sin acceso', correo: a.correo }, 403);
      if (url.pathname === '/api/poblacion') return sirve(await K.get('poblacion', 'json'));
      // RLR · la ruta: los hitos cumplidos se comparten entre todos los que tienen acceso
      if (url.pathname === '/api/ruta') { const l = await K.list({ prefix: 'hito:' }); return sirve({ ...(await K.get('ruta', 'json')), hechos: Object.fromEntries(l.keys.map((k) => [k.name.slice(5), k.metadata])) }); }
      if (url.pathname === '/api/hito' && req.method === 'POST') {
        const b = await req.json().catch(() => null), R = await K.get('ruta', 'json'); if (typeof b?.hecho !== 'boolean' || !R?.tareas.some((t) => t.id === b.id && t.hito)) return json({ error: 'hito' }, 400);
        const m = { quien: a.quien, t: new Date().toISOString() }; if (b.hecho) await K.put('hito:' + b.id, '1', { metadata: m }); else await K.delete('hito:' + b.id); return json({ ok: true, ...m });
      }
      if (url.pathname === '/api/borrador') return sirve(await K.get('borrador', 'json'));
      if (url.pathname === '/api/preguntas') {
        const p = await K.get('preguntas', 'json'); if (!p) return sirve(null);
        const r = await Promise.all(p.ids.map((id) => K.get('resp:' + id, 'json')));
        return sirve({ html: p.html, respuestas: Object.fromEntries(p.ids.flatMap((id, i) => (r[i] ? [[id, { texto: r[i].texto, quien: r[i].quien, fecha: r[i].fecha }]] : []))) });
      }
      if (url.pathname === '/api/respuesta') return req.method === 'POST' ? responder(req, env, a) : json({ error: 'método' }, 405);
      const m = url.pathname.match(/^\/api\/foto\/([a-z0-9-]+)$/);
      const f = m && await env.EXPEDIENTE.get('foto:' + m[1], 'arrayBuffer');
      return f ? new Response(f, { headers: { 'content-type': 'image/jpeg', ...priv } }) : json({ error: 'no existe' }, 404);
    }
    const res = await env.ASSETS.fetch(req);
    if (!/^\/proyecto-[12]/.test(url.pathname)) return res;
    const h = new Headers(res.headers); for (const k in priv) h.set(k, priv[k]);
    return new Response(res.body, { status: res.status, headers: h });
  },
};
