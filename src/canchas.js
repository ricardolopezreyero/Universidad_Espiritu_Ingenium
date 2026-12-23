// RLR · pinta las canchas sobre un lienzo: como están hoy y como quedarían arregladas. Ricardo López Reyero
// El pasillo de la escalera queda fuera del área de práctica.
export const practica = [22.45, 2.64, 7.32, 28];
export function pintaCanchas(p, k = 40) {
  const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), b = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
  const nuevo = () => { const c = document.createElement('canvas'); c.width = Math.round((b[2] - b[0]) * k); c.height = Math.round((b[3] - b[1]) * k); const x = c.getContext('2d'); x.scale(k, k); x.translate(-b[0], -b[1]); x.lineCap = 'butt'; return [c, x]; };
  // [centro x, centro z, ancho, largo, zona de tiro]
  const TRES = [[33.9, 5, 13.2, 27.6, 4.6], [48.5, 6.4, 13.2, 27.6, 4.6], [...practica, 3.2]], giro = 0.083;
  const cancha = (x, [cx, cz, w, l, z], c) => {
    x.save(); x.translate(cx, cz); x.rotate(giro);
    if (c.piso) { x.fillStyle = c.orilla; x.fillRect(-w / 2 - 0.5, -l / 2 - 0.5, w + 1, l + 1); x.fillStyle = c.piso; x.fillRect(-w / 2, -l / 2, w, l); x.fillStyle = c.zona; x.fillRect(-z / 2, -l / 2, z, 5.8); x.fillRect(-z / 2, l / 2 - 5.8, z, 5.8); x.beginPath(); x.arc(0, 0, 1.8, 0, 7); x.fill(); }
    x.strokeStyle = c.linea; x.lineWidth = c.ancho; x.globalAlpha = c.alfa;
    x.strokeRect(-w / 2, -l / 2, w, l); x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(w / 2, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 1.8, 0, 7); x.stroke();
    for (const s of [-1, 1]) { x.save(); x.scale(1, s); x.strokeRect(-z / 2, -l / 2, z, 5.8); x.beginPath(); x.arc(0, -l / 2 + 5.8, Math.min(1.8, z / 2), 0, Math.PI); x.stroke();
      const alto=-l/2;
      x.save();
      x.lineWidth=c.ancho*.78;
      x.beginPath(); x.arc(0,alto+1.55,1.24,0,Math.PI); x.stroke();
      for(const a of [-1,1]) for(const v of [1.71,2.54,3.47,4.39]) {
        x.beginPath();
        x.moveTo(a*z/2,alto+v); x.lineTo(a*(z/2+.148),alto+v);
        x.stroke();
      }
      x.setLineDash([.35,.35]);
      x.beginPath(); x.arc(0,alto+5.8,Math.min(1.8,z/2),Math.PI,Math.PI*2); x.stroke();
      x.restore();
      const r = Math.min(6.5, w / 2 - 0.25); x.beginPath(); x.moveTo(-r, -l / 2); x.lineTo(-r, -l / 2 + 1.6); x.arc(0, -l / 2 + 1.6, r, Math.PI, 0, true); x.lineTo(r, -l / 2); x.stroke(); x.restore(); }
    x.restore();
  };
  const base = (x, color) => { x.fillStyle = color; x.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); };
  const juntas = (x, a) => { x.save(); x.strokeStyle = '#6f6d66'; x.globalAlpha = a; x.lineWidth = 0.05; for (let i = b[0]; i < b[2]; i += 6) { x.beginPath(); x.moveTo(i, b[1]); x.lineTo(i - 2, b[3]); x.stroke(); } for (let i = b[1]; i < b[3]; i += 6) { x.beginPath(); x.moveTo(b[0], i); x.lineTo(b[2], i + 3.6); x.stroke(); } x.restore(); };
  const futbol = (x, color, a) => { x.save(); x.translate(41.2, 5.7); x.rotate(giro); x.strokeStyle = color; x.globalAlpha = a; x.lineWidth = 0.066; x.strokeRect(-14.2, -13.2, 28.4, 26.4); x.beginPath(); x.moveTo(-14.2, 0); x.lineTo(14.2, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 3, 0, 7); x.stroke(); x.restore(); };
  const [bonita, u] = nuevo(); base(u, '#c9c4b7'); juntas(u, 0.22);
  TRES.forEach((t, i) => cancha(u, t, { orilla: '#1c5063', piso: i === 2 ? '#bd903e' : '#316e80', zona: i === 2 ? '#1e4d5e' : '#a6503b', linea: '#f6f3e8', ancho: 0.066, alfa: 1 }));
  futbol(u, '#f7d27a', 0.75);
  const [hoy, h] = nuevo(); base(h, '#bcbab2'); let s = 11; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) { h.globalAlpha = 0.05 + az() * 0.07; h.fillStyle = az() > 0.5 ? '#8d8b84' : '#d8d3c2'; h.beginPath(); h.ellipse(b[0] + az() * 50, b[1] + az() * 42, 1 + az() * 4, 0.6 + az() * 2.4, az() * 3, 0, 7); h.fill(); } h.globalAlpha = 1;
  h.strokeStyle = '#5d5a53'; for (let i = 0; i < 46; i++) { h.globalAlpha = 0.25 + az() * 0.35; h.lineWidth = 0.012 + az() * 0.03; let x = b[0] + az() * 48, z = b[1] + az() * 40, r = az() * 6.28; h.beginPath(); h.moveTo(x, z); for (let j = 0; j < 9; j++) { r += (az() - 0.5) * 1.2; x += Math.cos(r) * 0.7; z += Math.sin(r) * 0.7; h.lineTo(x, z); } h.stroke(); } h.globalAlpha = 1;
  juntas(h, 0.6); futbol(h, '#d9a63c', 0.8); TRES.forEach((t) => cancha(h, t, { linea: '#a35a52', ancho: 0.09, alfa: 0.55 }));
  // Juntas serradas y decoloración localizada en los apoyos y cambios de dirección.
  function uso(g,vieja) {
    let sem=vieja?211:391;
    const r=()=>(sem=sem*16807%2147483647)/2147483647;
    const trazo=(x,y,a,d)=>{
      g.beginPath(); g.moveTo(x,y);
      g.quadraticCurveTo(x+.47*d*Math.cos(a),y+.47*d*Math.sin(a),
        x+d*Math.cos(a+.12),y+d*Math.sin(a+.12));
      g.stroke();
    };
    g.save();
    for(const [x,y,w,l] of TRES) {
      g.save(); g.translate(x,y); g.rotate(giro);
      g.beginPath(); g.rect(-w/2-.36,-l/2-.36,w+.72,l+.72); g.clip();
      for(const s of [-1,1]) {
        for(const d of [1.7,5.7,8.1,12.86]) {
          const z=s*(l/2-d);
          const grad=g.createRadialGradient(0,z,.32,0,z,3.57);
          grad.addColorStop(0,vieja?'#fff2d436':'#e2d4bd20');
          grad.addColorStop(1,'#e4decb00');
          g.fillStyle=grad; g.fillRect(-3.6,z-3.6,7.2,7.2);
          for(let j=0;j<71;j++){
            const u=r()*6.28,R=r()*3.7,a=R*Math.cos(u),v=z+R*Math.sin(u);
            g.strokeStyle=r()>.36?'#2725242b':'#ede6ce42';
            g.lineWidth=.01+.036*r();
            trazo(a,v,u+.57,.032+r()*.19);
            if (r()<.28) trazo(a+.043,v+.05,u+.57,.04+r()*.08);
          }
        }
      }
      g.restore();
    }
    g.translate(41.2,5.7); g.rotate(giro);
    for (let i=0;i<2;i++) {
      g.rotate(Math.PI/2);
      for(let a=-24.54;a<27;a+=4.6){
        g.fillStyle=vieja?'#36333675':'#17232652'; g.fillRect(a,-32,.027,64);
        g.fillStyle='#faf4de4c'; g.fillRect(a+.022,-32,.014,64);
        g.strokeStyle='#242c303f'; g.lineWidth=.019;
        for(let j=0;j<7;j++) trazo(a,r()*37-18,1.21+r()*.53,.35+r()*.67);
      }
    }
    g.restore();
    // Picado milimétrico y pérdida de pigmento. El ruido también rompe los bordes de las líneas.
    const c=document.createElement('canvas');
    c.width=c.height=256;
    const x=c.getContext('2d'),t=x.createImageData(256,256);
    for(let i=0;i<t.data.length;i+=4) {
      const v=r();
      t.data[i]=t.data[i+1]=t.data[i+2]=v>.62?205:39;
      t.data[i+3]=r()>.978?93:17*r();
    }
    x.putImageData(t,0,0);
    g.save(); g.resetTransform(); g.fillStyle=g.createPattern(c,'repeat');
    g.fillRect(0,0,g.canvas.width,g.canvas.height); g.restore();
  }
  uso(u,false); uso(h,true);
  return { bonita, hoy, bbox: b };
}
