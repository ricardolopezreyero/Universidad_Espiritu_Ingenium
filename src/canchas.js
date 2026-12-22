// RLR · pinta las canchas sobre un lienzo: como están hoy y como quedarían arregladas. Ricardo López Reyero
export function pintaCanchas(p, k = 40) {
  const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), b = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
  const nuevo = () => { const c = document.createElement('canvas'); c.width = Math.round((b[2] - b[0]) * k); c.height = Math.round((b[3] - b[1]) * k); const x = c.getContext('2d'); x.scale(k, k); x.translate(-b[0], -b[1]); x.lineCap = 'butt'; return [c, x]; };
  // [centro x, centro z, ancho, largo, zona de tiro]
  const TRES = [[33.9, 5, 13.2, 27.6, 4.6], [48.5, 6.4, 13.2, 27.6, 4.6], [22, 2.6, 8, 28, 3.2]], giro = 0.083;
  const cancha = (x, [cx, cz, w, l, z], c) => {
    x.save(); x.translate(cx, cz); x.rotate(giro);
    if (c.piso) { x.fillStyle = c.orilla; x.fillRect(-w / 2 - 0.5, -l / 2 - 0.5, w + 1, l + 1); x.fillStyle = c.piso; x.fillRect(-w / 2, -l / 2, w, l); x.fillStyle = c.zona; x.fillRect(-z / 2, -l / 2, z, 5.8); x.fillRect(-z / 2, l / 2 - 5.8, z, 5.8); x.beginPath(); x.arc(0, 0, 1.8, 0, 7); x.fill(); }
    x.strokeStyle = c.linea; x.lineWidth = c.ancho; x.globalAlpha = c.alfa;
    x.strokeRect(-w / 2, -l / 2, w, l); x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(w / 2, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 1.8, 0, 7); x.stroke();
    for (const s of [-1, 1]) { x.save(); x.scale(1, s); x.strokeRect(-z / 2, -l / 2, z, 5.8); x.beginPath(); x.arc(0, -l / 2 + 5.8, Math.min(1.8, z / 2), 0, Math.PI); x.stroke(); const r = Math.min(6.5, w / 2 - 0.25); x.beginPath(); x.moveTo(-r, -l / 2); x.lineTo(-r, -l / 2 + 1.6); x.arc(0, -l / 2 + 1.6, r, Math.PI, 0, true); x.lineTo(r, -l / 2); x.stroke(); x.restore(); }
    x.restore();
  };
  const base = (x, color) => { x.fillStyle = color; x.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); };
  const juntas = (x, a) => { x.save(); x.strokeStyle = '#6f6d66'; x.globalAlpha = a; x.lineWidth = 0.05; for (let i = b[0]; i < b[2]; i += 6) { x.beginPath(); x.moveTo(i, b[1]); x.lineTo(i - 2, b[3]); x.stroke(); } for (let i = b[1]; i < b[3]; i += 6) { x.beginPath(); x.moveTo(b[0], i); x.lineTo(b[2], i + 3.6); x.stroke(); } x.restore(); };
  const futbol = (x, color, a) => { x.save(); x.translate(41.2, 5.7); x.rotate(giro); x.strokeStyle = color; x.globalAlpha = a; x.lineWidth = 0.11; x.strokeRect(-14.2, -13.2, 28.4, 26.4); x.beginPath(); x.moveTo(-14.2, 0); x.lineTo(14.2, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 3, 0, 7); x.stroke(); x.restore(); };
  const [bonita, u] = nuevo(); base(u, '#c9c4b7'); juntas(u, 0.22);
  TRES.forEach((t, i) => cancha(u, t, { orilla: '#1c5063', piso: i === 2 ? '#c9973c' : '#2b6f85', zona: i === 2 ? '#1c5063' : '#a54c30', linea: '#ffffff', ancho: 0.11, alfa: 1 }));
  futbol(u, '#f7d27a', 0.75);
  // desgaste leve del acrílico: tallones, polvo en las orillas y zonas de tiro más usadas
  { let q = 5; const a = () => (q = (q * 16807) % 2147483647) / 2147483647, W = b[2] - b[0], L = b[3] - b[1]; for (let i = 0; i < 260; i++) { u.globalAlpha = 0.02 + a() * 0.035; u.fillStyle = a() > 0.45 ? '#efe6d2' : '#1d2a2e'; u.beginPath(); u.ellipse(b[0] + a() * W, b[1] + a() * L, 0.2 + a() * 2.6, 0.12 + a() * 1.1, a() * 3, 0, 7); u.fill(); } u.strokeStyle = '#15191b'; for (let i = 0; i < 420; i++) { u.globalAlpha = 0.04 + a() * 0.08; u.lineWidth = 0.015 + a() * 0.03; const x = b[0] + a() * W, z = b[1] + a() * L, r = a() * 6.28; u.beginPath(); u.moveTo(x, z); u.quadraticCurveTo(x + Math.cos(r) * 0.3, z + Math.sin(r) * 0.3, x + Math.cos(r + 0.5) * 0.7, z + Math.sin(r + 0.5) * 0.7); u.stroke(); } u.globalAlpha = 1; }
  const [hoy, h] = nuevo(); base(h, '#bcbab2'); let s = 11; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) { h.globalAlpha = 0.05 + az() * 0.07; h.fillStyle = az() > 0.5 ? '#8d8b84' : '#d8d3c2'; h.beginPath(); h.ellipse(b[0] + az() * 50, b[1] + az() * 42, 1 + az() * 4, 0.6 + az() * 2.4, az() * 3, 0, 7); h.fill(); } h.globalAlpha = 1;
  h.strokeStyle = '#5d5a53'; for (let i = 0; i < 46; i++) { h.globalAlpha = 0.25 + az() * 0.35; h.lineWidth = 0.012 + az() * 0.03; let x = b[0] + az() * 48, z = b[1] + az() * 40, r = az() * 6.28; h.beginPath(); h.moveTo(x, z); for (let j = 0; j < 9; j++) { r += (az() - 0.5) * 1.2; x += Math.cos(r) * 0.7; z += Math.sin(r) * 0.7; h.lineTo(x, z); } h.stroke(); } h.globalAlpha = 1;
  juntas(h, 0.6); futbol(h, '#d9a63c', 0.8); TRES.forEach((t) => cancha(h, t, { linea: '#a35a52', ancho: 0.09, alfa: 0.55 }));
  return { bonita, hoy, bbox: b };
}
