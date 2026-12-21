// RLR · Universidad Espíritu Ingenium — Ricardo López Reyero
// El home es público. El Proyecto 1 es un cascarón: el expediente vive en KV y solo sale con Login de la casa y correo en la lista.
import { verificarPase } from './src/verificar.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218;
const LISTA = new Set(['ricardo@superleads.mx']);
const priv = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', ...priv } });

// RLR · quién entra. PROYECTO_CORREOS (separados por coma) agrega personas sin tocar el código.
async function acceso(req, env, url) {
  const pase = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const local = url.hostname === 'localhost' && env.PASE_LOCAL && pase === env.PASE_LOCAL;
  if (local) return { ok: true, quien: 'local' };
  const quien = await verificarPase(pase, url.hostname);
  if (!quien) return { ok: false, s: 401 };
  const correo = String(quien.email || '').toLowerCase();
  const extra = String(env.PROYECTO_CORREOS || '').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean);
  return LISTA.has(correo) || extra.includes(correo) ? { ok: true, quien: quien.name || correo } : { ok: false, s: 403, correo };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      const a = await acceso(req, env, url);
      if (!a.ok) return json({ error: a.s === 403 ? 'sin acceso' : 'login', correo: a.correo }, a.s);
      if (url.pathname === '/api/expediente') {
        const e = await env.EXPEDIENTE.get('proyecto-1', 'json');
        return e ? json({ ...e, quien: a.quien }) : json({ error: 'expediente vacío' }, 503);
      }
      const m = url.pathname.match(/^\/api\/foto\/([a-z0-9-]+)$/);
      const f = m && await env.EXPEDIENTE.get('foto:' + m[1], 'arrayBuffer');
      return f ? new Response(f, { headers: { 'content-type': 'image/jpeg', ...priv } }) : json({ error: 'no existe' }, 404);
    }
    const res = await env.ASSETS.fetch(req);
    if (!url.pathname.startsWith('/proyecto-1')) return res;
    const h = new Headers(res.headers); for (const k in priv) h.set(k, priv[k]);
    return new Response(res.body, { status: res.status, headers: h });
  },
};
