// RLR · puerta común de las páginas privadas: Login de la casa y pedir datos con el pase. Ricardo López Reyero
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218;
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LOCAL = location.hostname === 'localhost' ? new URLSearchParams(location.search).get('pase') : null;
const pase = () => LOCAL || window.LoginCT?.pase?.();
export const pide = async (u, o = {}) => fetch(u, { ...o, headers: { ...(o.headers || {}), authorization: 'Bearer ' + ((await pase()) || '') } });
export const fotos = () => $$('img[data-foto]').forEach(async (i) => { const f = await pide('/api/foto/' + i.dataset.foto); if (f.ok) i.src = URL.createObjectURL(await f.blob()); });
export function entrar(ruta, abrir) {
  let abierto = false;
  const puerta = (que, correo) => { $('#puerta p').textContent = { login: 'Esta página es privada. Entra con tu Login para abrirla.', cargando: 'Abriendo…', sin: `${correo || 'Tu correo'} todavía no tiene acceso. Pídelo a Ricardo López Reyero.`, error: 'No se pudo abrir. Vuelve a cargar la página.' }[que]; $('#entrar').hidden = que !== 'login'; };
  const cargar = async () => {
    if (abierto) return; if (!(await pase())) return puerta('login');
    puerta('cargando'); let r; try { r = await pide(ruta); } catch { return puerta('error'); }
    if (r.status === 403) { const x = await r.json(); return x.ir ? location.replace(x.ir) : puerta('sin', x.correo); } if (r.status === 401) return puerta('login'); if (!r.ok) return puerta('error');
    const d = await r.json(); if (abierto) return; abierto = true; $('#puerta').hidden = true; const h = $('#hoja'); h.innerHTML = d.html; h.hidden = false; abrir(d);
    if (d.dueno && document.body.dataset.pagina !== 'decision') { $('.menu .letra').insertAdjacentHTML('beforebegin', '<a href="/proyecto-1/decision/">Decisión</a>'); $('.indice .movil')?.insertAdjacentHTML('beforebegin', '<a class="movil" href="/proyecto-1/decision/">Decisión</a>'); }
    if (location.hash) $(location.hash)?.scrollIntoView();
  };
  $('#entrar').onclick = () => window.LoginCT?.entrar?.();
  addEventListener('load', () => { window.LoginCT?.al?.(async () => { if (!abierto) cargar(); else if (!(await pase())) location.reload(); }); cargar(); });
  // si alguien cierra su Login, la página privada no se queda abierta al regresar con «atrás»
  addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
}
