// RLR · gráficas de la casa: líneas, columnas y barras con globo y tabla de números. Ricardo López Reyero
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181220;
export const n0 = (x) => Math.round(x).toLocaleString('es-MX');
const corto = (v) => (v >= 1e6 ? (v / 1e6).toLocaleString('es-MX', { maximumFractionDigits: 1 }) + ' M' : v >= 1e4 ? n0(v / 1e3) + ' mil' : n0(v));
const cortes = (max, n = 4) => { const b = 10 ** Math.floor(Math.log10(max / n)), p = [1, 2, 2.5, 5, 10].map((k) => k * b).find((k) => max / k <= n + 0.5); const r = []; for (let v = 0; v < max + p; v += p) r.push(v); return r; };
const tabla = (cab, filas) => `<details class="nums"><summary>Ver los números</summary><div class="tabla-w"><table class="lista"><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((v, i) => (i ? `<td>${v}</td>` : `<th scope="row">${v}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></details>`;
// RLR · dibuja al ancho real para que la letra no se encoja en el teléfono
function lienzo(el, alto, pinta, pie) {
  el.insertAdjacentHTML('beforeend', `<div class="graf"><svg role="img" aria-label="${el.querySelector('figcaption')?.textContent || ''}"></svg><div class="globo" hidden></div></div>${pie}`);
  const caja = el.querySelector('.graf'), svg = caja.firstChild, g = caja.lastChild; let W = 0;
  const hazlo = () => { const w = Math.round(caja.clientWidth); if (!w || w === W) return; W = w; svg.setAttribute('viewBox', `0 0 ${w} ${alto}`); svg.setAttribute('height', alto); svg.innerHTML = pinta(w, alto); };
  new ResizeObserver(hazlo).observe(caja); hazlo();
  const di = (e) => { const r = svg.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * W, q = pinta.toca(x, W); if (!q) return calla(); svg.querySelector('.guia')?.setAttribute('transform', `translate(${q.x} 0)`); svg.classList.add('toca'); svg.querySelectorAll('[data-i]').forEach((b) => b.classList.toggle('sobre', +b.dataset.i === q.i)); g.innerHTML = q.t; g.hidden = false; g.style.left = Math.min(W - g.offsetWidth, Math.max(0, q.x - g.offsetWidth / 2)) + 'px'; };
  const calla = () => { g.hidden = true; svg.classList.remove('toca'); svg.querySelectorAll('.sobre').forEach((b) => b.classList.remove('sobre')); };
  svg.addEventListener('pointermove', di); svg.addEventListener('pointerdown', di); svg.addEventListener('pointerleave', calla);
}
const rejas = (T, y, w, iz) => T.map((v) => `<line class="reja" x1="${iz}" x2="${w}" y1="${y(v)}" y2="${y(v)}"/><text class="eje" x="${iz - 8}" y="${y(v) + 4}" text-anchor="end">${corto(v)}</text>`).join('');
const IZ = 54, DE = 14, AR = 26, AB = 30;

// series: [{ t, c: 1|2, d: punteada, p: [[x, y]], dicho: [índices con número a la vista; negativo - 1 = debajo] }]
export function lineas(el, { series, alto = 320, equis }) {
  const X = [...new Set(series.flatMap((s) => s.p.map((q) => q[0])))].sort((a, b) => a - b), a = X[0], b = X.at(-1), T = cortes(Math.max(...series.flatMap((s) => s.p.map((q) => q[1])))), max = T.at(-1);
  const x = (v, w) => IZ + ((v - a) / (b - a)) * (w - IZ - DE - 10) + 4, y = (v) => AR + (1 - v / max) * (alto - AR - AB);
  const pinta = (w) => { let ult = -99; return rejas(T, y, w, IZ) + '<g class="guia"><line y1="' + AR + '" y2="' + (alto - AB) + '"/></g>' + (equis || X).map((v) => { const k = x(v, w); if (k - ult < 44) return ''; ult = k; return `<text class="eje" x="${k}" y="${alto - 8}" text-anchor="middle">${v}</text>`; }).join('')
    + series.map((s) => `<path class="linea s${s.c}${s.d ? ' puntos' : ''}" d="M${s.p.map((q) => x(q[0], w) + ' ' + y(q[1])).join('L')}"/>` + s.p.map((q, i) => (s.sin && !s.dicho?.some((d) => (d < 0 ? -d - 1 : d) === i) ? '' : `<circle class="s${s.c}" cx="${x(q[0], w)}" cy="${y(q[1])}" r="4.5"/>`)).join('') + (s.dicho || []).map((d) => { const q = s.p[d < 0 ? -d - 1 : d], k = x(q[0], w); return `<text class="dicho" x="${k}" y="${y(q[1]) + (d < 0 ? 22 : -12)}" text-anchor="${k > w - 60 ? 'end' : k < IZ + 34 ? 'start' : 'middle'}">${s.f ? s.f(q[1]) : n0(q[1])}</text>`; }).join('')).join(''); };
  pinta.toca = (px, w) => { const v = X.reduce((m, q) => (Math.abs(x(q, w) - px) < Math.abs(x(m, w) - px) ? q : m)); return { x: x(v, w), t: `<b>${v}</b>` + series.map((s) => { const q = s.p.find((r) => r[0] === v); return q ? `<span><i class="s${s.c}"></i>${s.t}: ${n0(q[1])}</span>` : ''; }).join('') }; };
  if (series.length > 1) el.insertAdjacentHTML('beforeend', `<p class="clave">${series.map((s) => `<span><i class="s${s.c}${s.d ? ' puntos' : ''}"></i>${s.t}</span>`).join('')}</p>`);
  lienzo(el, alto, pinta, tabla(['Año', ...series.map((s) => s.t)], X.map((v) => [v, ...series.map((s) => { const q = s.p.find((r) => r[0] === v); return q ? n0(q[1]) : ''; })])));
}

// filas: [etiqueta, valor, tono (1, 2 o 0 = apartado), nota]
export function columnas(el, { filas, alto = 300, u = '', cab = ['', 'Personas'], dicho = [], clave }) {
  const T = cortes(Math.max(...filas.map((f) => f[1]))), max = T.at(-1), y = (v) => AR + (1 - v / max) * (alto - AR - AB), paso = (w) => (w - IZ - 4) / filas.length;
  const pinta = (w) => { const p = paso(w), an = Math.min(p - 2, 46); let ult = -99, nums = '', pu = [-99, 0]; return rejas(T, y, w, IZ) + filas.map((f, i) => { const k = IZ + 2 + p * i + (p - an) / 2, h = y(f[1]), r = Math.min(4, an / 2), m = k + an / 2, cabe = m - ult >= Math.max(30, String(f[0]).length * 8 + 6); if (cabe) ult = m;
    return `<path data-i="${i}" class="col s${f[2] ?? 1}" d="M${k} ${alto - AB}V${h + r}q0 ${-r} ${r} ${-r}h${an - 2 * r}q${r} 0 ${r} ${r}V${alto - AB}Z"/>` + (cabe ? `<text class="eje" x="${m}" y="${alto - 8}" text-anchor="middle">${f[0]}</text>` : '') + ((dicho.includes(i) && (m - pu[0] > 54 || Math.abs(h - pu[1]) > 17) && (nums += `<text class="dicho" x="${Math.min(m, w - 26)}" y="${h - 8}" text-anchor="middle">${n0(f[1])}${u}</text>`, pu = [m, h])), ''); }).join('') + nums; };
  pinta.toca = (px, w) => { const p = paso(w), i = Math.floor((px - IZ - 2) / p), f = filas[i]; return f && { i, x: IZ + 2 + p * i + p / 2, t: `<b>${f[0]}</b><span>${f[1].toLocaleString('es-MX')}${u}</span>${f[3] ? `<span>${f[3]}</span>` : ''}` }; };
  if (clave) el.insertAdjacentHTML('beforeend', `<p class="clave">${clave.map(([c, t]) => `<span><i class="s${c}"></i>${t}</span>`).join('')}</p>`);
  lienzo(el, alto, pinta, tabla(cab, filas.map((f) => [f[0] + (f[3] ? ` (${f[3]})` : ''), f[1].toLocaleString('es-MX') + u])));
}

// filas: [nombre, valor, texto a la derecha, tono]
export const barras = (el, filas) => { const m = Math.max(...filas.map((f) => f[1])); el.insertAdjacentHTML('beforeend', filas.map(([t, v, x, c]) => `<div class="barra"><span>${t}</span><i class="s${c || 1}" style="width:${Math.max(0.6, (v / m) * 100)}%"></i><b>${x || n0(v)}</b></div>`).join('')); };
