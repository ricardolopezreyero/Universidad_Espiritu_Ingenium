// RLR · pinta las canchas sobre un lienzo: como están hoy y como quedarían arregladas. Ricardo López Reyero
export function pintaCanchas(p) {
  const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), b = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], k = 40;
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
  const [bonita, u] = nuevo(); base(u, '#d9d5c9'); juntas(u, 0.22);
  TRES.forEach((t, i) => cancha(u, t, { orilla: '#1b5c70', piso: i === 2 ? '#e0a63a' : '#2c8197', zona: i === 2 ? '#1b5c70' : '#b9512f', linea: '#ffffff', ancho: 0.11, alfa: 1 }));
  futbol(u, '#f7d27a', 0.75);
  const [hoy, h] = nuevo(); base(h, '#bcbab2'); let s = 11; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) { h.globalAlpha = 0.05 + az() * 0.07; h.fillStyle = az() > 0.5 ? '#8d8b84' : '#d8d3c2'; h.beginPath(); h.ellipse(b[0] + az() * 50, b[1] + az() * 42, 1 + az() * 4, 0.6 + az() * 2.4, az() * 3, 0, 7); h.fill(); } h.globalAlpha = 1;
  juntas(h, 0.6); futbol(h, '#d9a63c', 0.8); TRES.forEach((t) => cancha(h, t, { linea: '#a35a52', ancho: 0.09, alfa: 0.55 }));
  return { bonita, hoy, bbox: b };
}
