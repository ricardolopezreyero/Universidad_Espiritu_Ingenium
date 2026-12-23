// RLR · tarjeta del modelo 3D con escenarios, vistas y canchas de hoy o arregladas. Ricardo López Reyero
import { edificio } from './edificio.js';
import { $, $$ } from './acceso.js';
const n0 = (x) => Math.round(x).toLocaleString('es-MX');
export function tresd(D, escenarios) {
  $('#tresd').innerHTML = `<div class="lienzo" id="lienzo" role="group" aria-label="Modelo 3D del edificio, las canchas y el predio"><div class="mandos"><button type="button" data-m="izq" aria-label="Girar a la izquierda">⟲</button><button type="button" data-m="der" aria-label="Girar a la derecha">⟳</button><button type="button" data-m="mas" aria-label="Acercar">+</button><button type="button" data-m="menos" aria-label="Alejar">−</button><button type="button" data-m="sep" aria-pressed="false">Separar pisos</button></div></div>
  <div class="esc"><div class="vistas" role="group" aria-label="Vistas"><button type="button" data-v3="inicio">General</button><button type="button" data-v3="frente">Frente</button><button type="button" data-v3="canchas">Canchas</button><button type="button" data-v3="arriba">Desde arriba</button><button type="button" data-v3="autos">Estacionamiento</button><button type="button" data-v3="pie">A pie de cancha</button><button type="button" data-v3="terraza">Terraza</button><button type="button" data-v3="entrada">Entrada</button></div>
  <div class="ver"><label class="hoy"><input type="checkbox" id="noche"> De noche, con el turno de la tarde</label><label class="hoy"><input type="checkbox" id="hoy"> Canchas como están hoy</label><label class="hoy"><input type="checkbox" id="pausa"> Detener el movimiento</label></div>
  <div class="opciones" id="escenarios" role="radiogroup" aria-label="Cuánto usa la universidad">${escenarios.map((e, i) => `<button type="button" role="radio" data-i="${i}">${e.t}<b>${n0(e.n)}</b></button>`).join('')}</div>
  <p class="grande"><b id="capN"></b> <span>estudiantes inscritos</span></p><p id="capT"></p>
  <details><summary>Cómo se calcula el cupo</summary><p>De cada 100 m² de piso, 55 son aula; el resto son pasillos, baños, oficinas y laboratorios. Cada estudiante sentado ocupa 1.8 m². Cada lugar se usa en dos turnos, con 85 % de ocupación. ${D.notaCupo || ''} El número final lo fijan Protección Civil y el reglamento de construcción de Tijuana.</p><p>El modelo sale de la foto aérea, las fotos del lugar y el avalúo. Los salones por dentro, los colores de las canchas y las plantas son ilustrativos.</p></details></div>`;
  let E; try { E = edificio($('#lienzo'), D.geo); E.etiquetas(D.etiquetas); if ($('#gente3d')) $('#gente3d').textContent = n0(E.gente); } catch (e) { console.warn(e); $('#lienzo').classList.add('sin3d'); }
  const pon = (i) => { const e = escenarios[i]; $$('#escenarios button').forEach((b, j) => b.setAttribute('aria-checked', j === i)); $('#capN').textContent = n0(e.n); $('#capT').textContent = e.x; E?.escenario(e); };
  $('#escenarios').onclick = (e) => { const b = e.target.closest('button'); if (b) pon(+b.dataset.i); };
  $('.vistas').onclick = (e) => { const v = e.target.dataset.v3; if (v) E?.vista(v); };
  $('#hoy').onchange = (e) => E?.canchas(e.target.checked);
  $('#noche').onchange = (e) => E?.noche(e.target.checked);
  $('#pausa').checked = matchMedia('(prefers-reduced-motion: reduce)').matches; $('#pausa').onchange = (e) => E?.mover(!e.target.checked);
  $('#lienzo .mandos').onclick = (e) => { const m = e.target.dataset.m; if (!m || !E) return; if (m === 'izq') E.girar(0.45); if (m === 'der') E.girar(-0.45); if (m === 'mas') E.acercar(0.8); if (m === 'menos') E.acercar(1.25); if (m === 'sep') { const s = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', s); e.target.textContent = s ? 'Juntar pisos' : 'Separar pisos'; E.separar(s); } };
  pon(0);
}
export const zonas = (D) => { $('#zonas').innerHTML = D.zonas.map((z) => `<polygon points="${D.geo.svg[z.id]}" style="--c:${z.c}"/>`).join('') + `<polygon class="lim" points="${D.geo.svg.predio}"/>`; $('#areas').innerHTML = D.zonas.map((z) => `<tr><th><i style="background:${z.c}"></i>${z.t}</th><td>${z.m}</td></tr>`).join('') + D.areas.map(([t, v, x]) => `<tr class="${x ? '' : 'total'}"><th>${t}</th><td>${v}</td></tr>`).join(''); };
