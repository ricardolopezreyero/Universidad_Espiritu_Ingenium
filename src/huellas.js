// RLR · juntas rotas, reparaciones y residuos del pavimento. Ricardo López Reyero
import * as T from 'three';

// Máscaras métricas independientes en R, G y B. La semilla es local al pavimento.
export function huellas(alta) {
  const c = document.createElement('canvas'), n = alta ? 2048 : 1024, lado = 24;
  c.width = c.height = n;
  const g = c.getContext('2d', {alpha:false});
  g.scale(n/lado,n/lado);
  g.lineJoin = g.lineCap = 'round';
  g.globalCompositeOperation = 'lighter';
  let semilla = 86531;
  const rnd = () => (semilla = Math.imul(semilla,1664525)+1013904223>>>0)/4294967296;
  const entre = (a,b)=>a+rnd()*(b-a);
  // Continuidad de los trazos que cruzan una orilla.
  function sitúa(x,y,radio,dibuja) {
    const s = semilla;
    for (let j=-1;j<=1;j++) for(let i=-1;i<=1;i++){
      const a=x+lado*i,b=y+lado*j;
      if(a < -radio || b < -radio || a > lado+radio || b > lado+radio) continue;
      semilla=s;
      g.save(); g.translate(a,b); dibuja(); g.restore();
    }
  }
  function linea(ancho, fuerza) {
    g.strokeStyle = 'rgba(255,0,0,'+fuerza+')';
    g.lineWidth = ancho;
    g.stroke();
  }
  function grieta(largo, angulo, ancho, rama) {
    let x=0,y=0,a=angulo;
    const hijos = [];
    g.beginPath(); g.moveTo(0,0);
    for(let l=0;l<largo;) {
      const paso=entre(.035,.21);
      l+=paso;
      a += entre(-.56,.56) + .19*(angulo-a);
      const u=Math.cos(a)*paso, v=Math.sin(a)*paso;
      g.lineTo(x+u*.38+entre(-.018,.018),y+v*.38+entre(-.018,.018));
      x+=u; y+=v;
      g.lineTo(x,y);
      if(!rama && rnd()<.068) hijos.push([x,y,a+(rnd()<.5?-1:1)*entre(.48,1.6)]);
    }
    linea(ancho*2.9,.14);
    linea(ancho,entre(.68,1));
    for(const [u,v,b] of hijos) {
      g.save();g.translate(u,v);
      grieta(entre(.21,1.55),b,ancho*.46,true);
      g.restore();
    }
  }
  for(let i=0;i<38;i++){
    const largo=entre(.7,7.2);
    sitúa(rnd()*lado,rnd()*lado,largo+2,()=>grieta(largo,entre(0,6.28),entre(.006,.022),false));
  }
  for(let i=0;i<11;i++) sitúa(rnd()*lado,rnd()*lado,5,()=>{
    const w=entre(.36,1.26), h=entre(.34,2.6);
    g.rotate(entre(-.26,.26));
    g.beginPath();
    for(let j=0;j<4;j++) {
      for (let k=0;k<16;k++) {
        const t=k/8-1, a=1+entre(-.052,.047);
        const x = [t,a,-t,-a][j]*w, y = [-a,t,a,-t][j]*h;
        g.lineTo(x,y);
      }
    }
    g.closePath();
    g.fillStyle='rgba(0,255,0,'+entre(.38,.97)+')';
    g.fill();
    linea(.032,.23);
    linea(.011,.34);
    for(let j=0;j<3;j++){
      g.save(); g.translate(w*(rnd()<.5?1:-1),entre(-h,h));
      grieta(entre(.15,.6),rnd()*6.28,.007,true);
      g.restore();
    }
  });
  for(let i=0;i<68;i++) sitúa(rnd()*lado,rnd()*lado,1.6,()=>{
    g.rotate(6.28*rnd());
    g.scale(entre(.35,1.3),entre(.26,1.04));
    const opacidad=entre(.13,.42);
    for(let j=0;j<28;j++){
      const r = j<5 ? entre(.065,.25) : entre(.008,.061);
      const d = j<5 ? rnd()*.2 : rnd()*.58;
      const x = d*Math.cos(j*2.4), y = d*Math.sin(j*2.4);
      const grad = g.createRadialGradient(x,y,r*.55,x,y,r);
      grad.addColorStop(0,'rgba(0,0,255,'+opacidad+')');
      grad.addColorStop(1,'rgba(0,0,255,0)');
      g.fillStyle=grad; g.fillRect(x-r,y-r,2*r,2*r);
    }
  });
  const mapa=new T.CanvasTexture(c);
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping;
  mapa.anisotropy=alta?4:1;
  mapa.flipY=false;
  return mapa;
}
