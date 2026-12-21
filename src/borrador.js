// RLR · borrador para revisar y página de preguntas (contestar y guardar). Ricardo López Reyero
import { $, $$, entrar, pide, fotos } from './acceso.js';
const esPreguntas = document.body.dataset.pagina === 'preguntas';
entrar(esPreguntas ? '/api/preguntas' : '/api/borrador', async (D) => {
  if (!esPreguntas) { const [{ tresd, zonas }, { mapa }] = await Promise.all([import('./tresd.js'), import('./mapa.js')]); mapa($('#cajaMapa'), D.mapa); tresd(D, D.escenarios); zonas(D); fotos(); return; }
  const cuenta = () => { const t = $$('textarea[data-id]'), n = t.filter((x) => x.value.trim()).length; $('#avance').textContent = `${n} de ${t.length} contestadas`; $('#barra').style.width = (n / t.length) * 100 + '%'; };
  const fecha = (f) => new Date(f).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
  $$('textarea[data-id]').forEach((t) => {
    const e = $('.estado', t.parentElement), a = D.respuestas[t.dataset.id]; let previo = a?.texto || '', espera, cola = Promise.resolve();
    if (a) { t.value = a.texto; e.textContent = `${a.quien}, ${fecha(a.fecha)}`; }
    const alto = () => { t.style.height = 'auto'; t.style.height = Math.max(92, t.scrollHeight + 2) + 'px'; }; alto();
    const guarda = () => { clearTimeout(espera); cola = cola.then(async () => { const v = t.value.trim(); if (v === previo) return; e.textContent = 'Guardando…'; try { const r = await pide('/api/respuesta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: t.dataset.id, texto: v }) }); if (!r.ok) throw 0; const g = await r.json(); previo = v; e.textContent = v ? `Guardado. ${g.quien}, ${fecha(g.fecha)}` : 'Respuesta borrada.'; e.className = 'estado'; } catch { e.textContent = 'No se guardó. Tu texto sigue aquí; vuelve a intentar en un momento.'; e.className = 'estado mal'; } }); };
    t.addEventListener('input', () => { alto(); cuenta(); e.textContent = 'Escribiendo…'; clearTimeout(espera); espera = setTimeout(guarda, 1200); });
    t.addEventListener('blur', guarda);
  });
  cuenta();
});
