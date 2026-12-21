// RLR · mapa de Tijuana visto desde el satélite, con acercamiento a la zona. Los puntos llegan con el expediente, no viven en este repo. Ricardo López Reyero
import { $, $$ } from './acceso.js';
const _RLR = 'Ricardo López Reyero', B = { o: -117.14, e: -116.78, s: 32.4, n: 32.57 }, ASP = 2400 / 1343;
const u = (lon) => (lon - B.o) / (B.e - B.o), v = (lat) => (B.n - lat) / (B.n - B.s);
export function mapa(caja, M) {
  const yo = M.puntos.find((p) => p.k === 'propia'), linea = [[-117.1236, 32.5343], [-116.78, 32.5606]].map(([a, b]) => `${u(a) * 2400},${v(b) * 1343}`).join(' ');
  caja.innerHTML = `<div class="mapa" id="mapa"><div class="suelo"><img data-foto="mapa-ciudad" alt="Tijuana desde el satélite"><img class="zona" data-foto="mapa-zona" alt="" style="left:${u(-117.045) * 100}%;top:${v(32.551) * 100}%;width:${(0.14 / 0.36) * 100}%;height:${(0.066 / 0.17) * 100}%"><svg viewBox="0 0 2400 1343" aria-hidden="true"><polyline points="${linea}"/></svg></div>
  <span class="lugar" data-lon="-117.075" data-lat="32.556">Estados Unidos</span><span class="lugar" data-lon="-117.1315" data-lat="32.47">Pacífico</span><span class="lugar" data-lon="-117.004" data-lat="32.5255">Vía Rápida</span>
  ${M.puntos.map((p) => `<span class="pin ${p.k} ${p.l || ''}${/vendida/.test(p.t) ? ' vendida' : ''}" data-lon="${p.lon}" data-lat="${p.lat}"><i></i><b>${p.t}</b></span>`).join('')}
  <div class="mandos"><button type="button" data-z="ciudad" aria-pressed="true">Toda la ciudad</button><button type="button" data-z="zona" aria-pressed="false">La zona</button></div></div>
  <p class="credito">Sentinel-2 cloudless 2016 por EOX, con datos de Copernicus, CC BY 4.0. Ubicaciones de OpenStreetMap y de los anuncios.</p>`;
  const el = $('#mapa'), suelo = $('.suelo', el); let z = 'ciudad';
  const pinta = () => {
    const W = el.clientWidth, H = el.clientHeight, s = z === 'zona' ? 2.6 : 1, w = Math.max(W, H * ASP) * s, h = w / ASP, lim = (a, m) => Math.min(0, Math.max(m, a));
    const cx = z === 'zona' ? u(yo.lon + 0.004) : u(W < 600 ? -116.94 : -116.968), cy = z === 'zona' ? v(yo.lat + 0.002) : 0.4, x = lim(W / 2 - cx * w, W - w), y = lim(H / 2 - cy * h, H - h);
    suelo.style.cssText = `width:${w / s}px;height:${h / s}px;transform:translate(${x}px,${y}px) scale(${s})`;
    $$('[data-lon]', el).forEach((p) => { p.style.left = x + u(+p.dataset.lon) * w + 'px'; p.style.top = y + v(+p.dataset.lat) * h + 'px'; });
    el.classList.toggle('cerca', z === 'zona');
  };
  $('.mandos', el).onclick = (e) => { const q = e.target.dataset.z; if (!q) return; z = q; $$('[data-z]', el).forEach((b) => b.setAttribute('aria-pressed', b.dataset.z === z)); pinta(); };
  pinta(); addEventListener('resize', pinta);
}
