// RLR · la ruta: Gantt con hitos compartidos y retraso del título. Ricardo López Reyero
import { $, $$, pide, entrar } from './acceso.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181220, LL = 'universidad:ruta:v1', DIA = 864e5;
const f = (s) => new Date(s + 'T12:00:00Z').getTime(), dm = (t, o = { day: 'numeric', month: 'short' }) => new Date(t).toLocaleDateString('es-MX', { ...o, timeZone: 'UTC' }).replace('.', '');
entrar('/api/ruta', (D) => {
  let s = 0; try { s = Math.min(26, Math.max(0, +localStorage.getItem(LL) || 0)); } catch {}
  const hechos = D.hechos || {}, guardando = new Set(), entradas = D.entradas.map(f), base = entradas[0], r = $('#retraso');
  const pinta = () => {
    const extra = s * 7 * DIA, abre = entradas.find((e) => e + D.holgura * 7 * DIA >= base + extra) ?? entradas.at(-1);
    const X = D.tareas.map((t) => { const m = t.mueve ? extra : 0; let i = f(t.i) + m, z = t.f ? f(t.f) + m : null; if (t.apertura) i = abre; if (t.hasta) z = abre - 3 * DIA; return { ...t, i, z }; });
    const a = f('2027-01-01'), b = abre + 21 * DIA, p = (t) => ((t - a) / (b - a)) * 100, meses = []; for (let d = new Date(a); d.getTime() < b; d.setUTCMonth(d.getUTCMonth() + 1)) meses.push(d.getTime());
    const eje = `<div class="eje" aria-hidden="true">${meses.map((m) => `<span style="left:${p(m)}%">${dm(m, { month: 'short' })}</span>`).join('')}</div>`, raya = meses.map((m) => `<i style="left:${p(m)}%"></i>`).join('');
    $('#carta').innerHTML = `<div class="fila cabeza"><span></span>${eje}</div>` + [...new Set(X.map((t) => t.c))].map((c) => `<h3>${c}</h3>` + X.filter((t) => t.c === c).map((t) => {
      const h = hechos[t.id], cuando = t.z ? `${dm(t.i)} a ${dm(t.z)}` : dm(t.i), via = `<div class="via" aria-hidden="true">${raya}${t.z ? `<b class="tira" style="left:${p(t.i)}%;width:${Math.max(1, p(t.z) - p(t.i))}%"></b>` : `<b class="punto" style="left:${p(t.i)}%"></b>`}</div>`;
      return t.hito ? `<button type="button" class="fila hito${t.puerta ? ' puerta' : ''}${h ? ' hecho' : ''}" data-h="${t.id}" aria-pressed="${!!h}"><span><b>${t.t}</b><small>${h ? 'Cumplido' : cuando} · ${t.q}</small></span>${via}</button>` : `<div class="fila"><span>${t.t}<small>${cuando} · ${t.q}</small></span>${via}</div>`;
    }).join('')).join('');
    r.value = s; $('#oRetraso').textContent = s ? `${s} semana${s > 1 ? 's' : ''} más` : 'lo previsto'; $('#tRuta').textContent = 'Abrir el ' + dm(abre, { day: 'numeric', month: 'long', year: 'numeric' });
    $('#lRetraso').textContent = abre === base ? (s ? 'Todavía se llega a septiembre, sin margen para otro error.' : 'Hay dos semanas de margen antes de perder septiembre.') : `Se pierde septiembre. La siguiente entrada es el ${dm(abre, { day: 'numeric', month: 'long', year: 'numeric' })}.`;
  };
  r.oninput = () => { s = +r.value; try { localStorage.setItem(LL, s); } catch {} pinta(); };
  $('#carta').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-h]'); if (!b || guardando.has(b.dataset.h)) return; const id = b.dataset.h, antes = hechos[id]; guardando.add(id);
    if (antes) delete hechos[id]; else hechos[id] = {}; pinta(); $(`[data-h=${id}]`).focus();
    try { const x = await pide('/api/hito', { method: 'POST', body: JSON.stringify({ id, hecho: !antes }) }); if (!x.ok) throw 0; } catch { if (antes) hechos[id] = antes; else delete hechos[id]; pinta(); $('#lRetraso').textContent = 'No se guardó el hito. Intenta otra vez.'; } finally { guardando.delete(id); }
  });
  pinta();
});
