// RLR · Proyecto 2: mapa de lugares, plan y calificación. Los datos llegan con el expediente, no viven en este repo. Ricardo López Reyero
import * as L from 'leaflet/dist/leaflet-src.esm.js';
import 'leaflet/dist/leaflet.css';
import './proyecto-2.css';
import { $, $$, entrar } from './acceso.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181222;
const TONO = { campus: '#f2b134', parque: '#4fae6a', puerta: '#e07a52', deporte: '#5bb3d0' };
entrar('/api/proyecto-2', (D) => {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, S = D.sitios;
  const m = L.map('m2', { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 10, maxZoom: 18 });
  m.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagen © Esri, Maxar, Earthstar Geographics' }).addTo(m);
  const gente = L.layerGroup(D.jovenes.map(([a, b, n]) => L.circleMarker([a, b], { radius: Math.max(2, Math.sqrt(n) / 4.2), stroke: false, fillColor: '#ffd36b', fillOpacity: 0.62, interactive: false })));
  D.puntos.forEach(([k, t, a, b]) => L.circleMarker([a, b], { radius: k === 'uno' ? 8 : 5, color: '#fff', weight: 2, fillColor: k === 'uno' ? '#b04524' : k === 'uni' ? '#14718a' : '#0d2b3e', fillOpacity: 1 }).bindTooltip(t, { direction: 'top', className: 'et' }).addTo(m));
  const lineas = S.map((s, i) => s.p && L.polygon(s.p, { color: '#fff', weight: 2.5, fillColor: i ? '#14718a' : '#f2b134', fillOpacity: 0.35 }).on('click', () => ficha(i)).addTo(m));
  const pines = L.layerGroup(S.map((s, i) => L.marker(s.c, { title: s.t, alt: s.t, zIndexOffset: i ? 0 : 1000, icon: L.divIcon({ className: 'num' + (i ? '' : ' uno'), html: i + 1, iconSize: [34, 34] }) }).on('click', () => ficha(i)))).addTo(m);
  const plan = L.layerGroup([...D.zonas.map((z) => L.polygon(z.p, { color: '#fff', weight: 2, fillColor: TONO[z.k], fillOpacity: 0.5, interactive: false })), ...D.zonas.map((z) => L.tooltip({ permanent: true, direction: 'center', className: 'et zona', offset: [0, 0] }).setLatLng(z.c || L.latLngBounds(z.p).getCenter()).setContent(`${z.t}<br>${z.ha} ha`)), ...D.edificios.map((e) => L.polygon(e.p, { color: '#0d2b3e', weight: 1.5, fillColor: '#fff', fillOpacity: 0.95 }).bindTooltip(e.t, { className: 'et' })), ...(innerWidth > 900 ? D.edificios.map((e) => L.tooltip({ permanent: true, direction: 'right', className: 'et' }).setLatLng([(e.p[1][0] + e.p[2][0]) / 2, e.p[1][1]]).setContent(e.t)) : [])]);
  const ficha = (i) => { const s = S[i]; $('#ficha').innerHTML = `<h3>${i + 1}. ${s.t}</h3><p>${s.hoy}${s.ha ? `, ${s.ha} hectáreas` : ''}.</p><p><b>A favor:</b> ${s.si}</p><p><b>En contra:</b> ${s.no}</p>`; };
  const ir = (b, z) => m.fitBounds(b, { padding: [24, 24], maxZoom: z || 17, animate: !quieto });
  const ver = (q) => {
    const enPlan = q === 'plan', w = 0, o = S.reduce((m, s, i) => (s.b > S[m].b ? i : m), 0);
    enPlan ? plan.addTo(m) : plan.remove(); enPlan ? pines.remove() : pines.addTo(m); lineas.forEach((l) => l && (enPlan ? l.remove() : l.addTo(m)));
    $$('.m2 [data-v]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === q));
    if (q === 'ciudad') ir(L.latLngBounds(S.map((s) => s.c)), 13); else ir(L.latLngBounds(S[q === 'segunda' ? o : w].p));
    if (enPlan) $('#ficha').innerHTML = '<h3>Plan de idea</h3><p>Los edificios y las zonas son un primer acomodo, no un proyecto de arquitectura. Toca un edificio para ver qué es.</p>'; else ficha(q === 'segunda' ? o : w);
  };
  const alMapa = () => $('#mapa-2').scrollIntoView();
  $$('[data-v]').forEach((b) => (b.onclick = () => { ver(b.dataset.v); if (!b.closest('.m2')) alMapa(); }));
  $$('[data-ir]').forEach((b) => (b.onclick = () => { const s = S[b.dataset.ir]; ver('ciudad'); s.p ? ir(L.latLngBounds(s.p), 15) : m.setView(s.c, 14, { animate: !quieto }); $$('.m2 [data-v]').forEach((x) => x.setAttribute('aria-pressed', false)); ficha(+b.dataset.ir); alMapa(); }));
  $('#jov').onchange = (e) => (e.target.checked ? gente.addTo(m) : gente.remove());
  const califica = (l) => { const f = $$('#filas tr'); f.forEach((r) => (r.querySelector('[data-n]').textContent = S[r.dataset.s][l])); f.sort((a, b) => S[b.dataset.s][l] - S[a.dataset.s][l]).forEach((r, i) => { r.classList.toggle('gana', !i); $('#filas').append(r); }); $$('[data-l]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === l)); };
  $$('[data-l]').forEach((b) => (b.onclick = () => califica(b.dataset.l)));
  califica('a'); ver('ciudad'); new ResizeObserver(() => m.invalidateSize()).observe($('#m2'));
});
