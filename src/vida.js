// RLR · lo que se mueve en el modelo 3D: gente caminando, jugadores, ping pong, coches y bandera. Ricardo López Reyero
import * as T from 'three';
import { personas } from './personas.js';
const {PI,sin,cos,abs,min,max,atan2}=Math;
const tau=2*PI, suave=T.MathUtils.smoothstep, V=()=>new T.Vector3();
const colores=[0x274654,0x983f35,0xb68536,0x3b4853,0xe6decc,0x52624b,0x795364,0x94a5ac,0x34527e,0x242429,0xe9e7df,0x7c9381];

// Tabla de longitud de arco. La misma curva determina el rumbo y dónde se planta cada pie.
function ruta(p,{y=.06,piso=0,vuelta=false,calle=false}={}) {
  const trazo=new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(x,0,z)),vuelta);
  const total=trazo.getLength(), n=Math.ceil(total*4), pts=trazo.getSpacedPoints(n);
  const rumbos=pts.map((a,i)=>{
    const u=pts[i-1]||pts[vuelta?n-1:0],v=pts[i+1]||pts[vuelta?1:n];
    return atan2(v.x-u.x,v.z-u.z);
  });
  return {total,y,piso,vuelta,en(d,lado,o,radio=lado) {
    const l=vuelta?total:2*total;
    let t=T.MathUtils.euclideanModulo(d,l);
    const regresa=t>total;
    if(regresa) t=l-t;
    let giro=regresa?PI:0;
    if(!vuelta&&!calle) {
      // En los extremos, media circunferencia a la misma velocidad.
      const orilla=min(t,total-t), arco=min(total*.32,PI*radio/2);
      if(orilla<arco) {
        giro+=(regresa?-1:1)*(t<total/2?-1:1)*(1-orilla/arco)*PI/2;
        t=t<total/2?arco:total-arco;
      }
    }
    const u=min(n-.0001,n*t/total), i=u|0;
    const a=pts[i],b=pts[i+1],k=u-i, delta=rumbos[i+1]-rumbos[i];
    o.r=rumbos[i]+k*(delta>PI?delta-tau:delta<-PI?delta+tau:delta)+giro;
    o.x=a.x+(b.x-a.x)*k-cos(o.r)*lado;
    o.z=a.z+(b.z-a.z)*k+sin(o.r)*lado;
  }};
}

export function vida({ cuerpo,movil,quietos,canchas,mesas,pasillos,calle,banqueta,tapado,nivel=2 }) {
  let semilla=23;
  const az=()=>((semilla=semilla*16807%2147483647)-1)/2147483646;
  const uno=a=>a[Math.floor(az()*a.length)];
  const g=new T.Group(), gente=[], baloncesto=[], pong=[];
  function alta(id,tipo,op) {
    const e=(id%2?.894:.949)+az()*.124;
    const p={id,tipo,e,sx:e*(.888+.239*az()),f:az()*tau,fase:0,estilo:az(),gesto:az()>.5?1:-1,
      ropa:uno(colores),piel:uno([0xce906b,0x9d6142,0xe3ad86,0xc58562,0xb97851,0xd79f7d,0xad704e,0xf0c4a2]),
      pelo:uno([0x241914,0x39251d,0x543526,0x191514,0x26201d]),pant:uno([0x2c3a47,0x3e5771,0x202327,0x937e64,0x2b3e52]),
      bolsa:uno([0x213c49,0x25262c,0x884132,0x445343]),vivo:uno([0xd5d0c8,0x27323f,0xc28c53]),
      tenis:uno([0xe2dfd6,0x23252b,0x30384c,0xa4a4a2]),r:0,piso:0,y:.06,...op};
    p.longitud=p.e*(p.corre?1.916:1.238+.146*p.estilo);
    gente.push(p);
    return p;
  }
  const flujo=(camino,n,ancho=.43)=>{
    for(let i=0;i<n;i++) {
      const d=(i+.2+.45*az())*camino.total*(camino.vuelta?1:2)/n;
      const v=1.154+.08*(n%3);
      const separacion=max(.269,ancho*(.77+.34*az()));
      const altaC=(d,lado)=>alta(Math.floor(8*az()),'camina',{ruta:camino,d,lado,v,piso:camino.piso,y:camino.y,grupo:i});
      const a=altaC(d,separacion);
      if(az()<.33&&ancho>.298) {
        const b=altaC(d+.138,separacion+.649);
        a.radio=b.radio=separacion+.325;
      }
    }
  };
  flujo(ruta([[-32,22.7],[-29.4,20.34],[-26.2,18.04],[-23.9,18.41],[-21.4,19.02],[-19.1,19.24],[-13.7,19.55],
    [-6,19.97],[.8,20.27],[8,20.92],[14.6,20.8],[18.4,22.5],[22,22.85],[27.75,20.53],
    [35,21.04],[42.7,21.2],[49,22.5],[55.1,18.6],[57.77,10.4],[59.55,4.8],[59.67,1],[60.483,-2.1],[60.35,-4.8]]),17,.292);
  flujo(ruta([[20.4,-14.7],[19.9,-10.6],[18.75,-6],[18.48,5],[18.14,8.29]]),4,.305);
  flujo(ruta([[7,-34.5],[19,-32],[25.9,-30.27],[27.4,-26.9],[27.55,-19.66],
    [25.7,-18],[20.43,-17.4],[20.3,-26.6],[9,-31.6]],{vuelta:true}),8,.267);
  flujo(ruta(banqueta,{y:-.5}),9,.264);
  flujo(ruta([[14.2,18.5],[-27,15.65]]),5,.376);
  flujo(ruta([[10.24,-4.43],[10.26,4.72],[10.67,6.6],[10.6,10.36]],{y:.42,piso:4}),3,.255);
  for(const k of [1,2,3]) for(const p of pasillos) flujo(ruta(p,{y:.3,piso:k}),5,.356);

  // Parejas que conversan, gente con teléfono y asientos que acompañan a la terraza.
  for(let i=0;i<quietos.length;i++) {
    let [x,z]=quietos[i];
    if(i===0||i===7||i===12||i>=19) continue;
    if(i===1) { x=27.32;z=21.71; }
    if(i>=8&&i<=11) z=21.37+.18*sin(i);
    if(i===13||i===14) z=20.38;
    if(i===2||i===3) z=22.39;
    if(i===18) z=22.66;
    if(i===15) { x=1.36;z=21.34; }
    if(i===16) { x=2.32;z=21.4; }
    if(i===17) { x=28.33;z=21.61; }
    const solo=i===3||i===6||i===10||i===18;
    const p=alta(solo?8+(i%2):i===17?6:[1,3,0,6,4,5,2,7][i%8],solo?'quieto':'habla',{x,z,r:solo?2.6+.8*az():az()*tau});
    if(i===17) {p.ropa=0x37463b;p.vivo=0xd9d3c7;}
    if(i===1) {p.ropa=0x964f3b;p.vivo=0xe2dfd7;}
  }
  const grupos=gente.filter(p=>p.tipo==='habla');
  for(const p of grupos) {
    if(p.par)continue;
    const dist=q=>Math.hypot(q.x-p.x,q.z-p.z);
    const a=grupos.filter(q=>q!==p&&!q.par).sort((a,b)=>dist(a)-dist(b))[0];
    if(!a||dist(a)>3.32) {p.r=PI+.4;p.tipo='quieto';continue;}
    if(dist(a)>1.56||dist(a)<.9) a.x=p.x+Math.sign(a.x-p.x)*1.097;
    p.r=atan2(a.x-p.x,a.z-p.z);a.r=p.r+PI;
    p.par=a.par=true;
  }
  for(const [x,z,ang=-.08] of [[-20.4,17.9],[-8,18.8],[3.6,19.8],[22,24.6],[59.3,-2,-1.87],[56.8,10.4,-1.87]])
    alta(uno([5,6,8,9]),'sienta',{x,z,r:ang,y:x>50?.1:.06});
  for(const z of [-3.6,.6,4.8,9]) for(const s of [-1,1])
    alta(uno([6,0,8,9]),'sienta',{x:12-z*.08,z:z+1.6+.887*s,r:s>0?PI:0,piso:4,y:.42});
  for(const [x,z] of [[28.9,-23.1],[30.8,-21.2],[24.2,23.8],[42.9,24.7]]) for(const s of [-1,1])
    alta(uno([6,8,9]),'sienta',{x:x-.04*s,z:z+.668*s,r:s>0?PI-.067:-.067,y:z>0?.025:.06});

  // Un tiro, un rebote y un pase por cancha. Los demás recorren carriles de entrenamiento.
  canchas.forEach(([cx,cz,w,l,n],c)=>{
    const [tx,tz,signo]=[[34.9,-7.42,-1],[47.4,18.72,1],[23.4,-10.22,-1]][c];
    const equipo=(i)=>({y:.101,cancha:true,numero:i+2,ropa:i%2?[0x1d385c,0x772631,0x14443d][c]:[0xb24729,0xb78428,0x316787][c],
      pant:i%2?0x17263b:0x232c38,vivo:i%2?0xefe2bf:0xf7e4d7});
    const a=alta(10+c%2,'tira',{...equipo(0),x:tx-.36,z:tz-signo*4.95,r:atan2(.36,signo*4.95),mano:V()});
    const b=alta(11-c%2,'recibe',{...equipo(1),x:tx+.94,z:tz-signo*1.22,r:atan2(-1.3,-signo*3.73),mano:V()});
    baloncesto.push({a,b,tx,tz});
    for(let i=2;i<n;i++) {
      const q=i-2,s=q%2?1:-1, radio=w*.119, X=cx+s*w*(c===2?.158:.203)+(c===2?.401:0), Z=cz+signo*(2.35-4.634*Math.floor(q/2)),
        camino=ruta([[X-radio,Z+.12],[X,Z+1.89],[X+radio,Z],[X,Z-1.73]],{vuelta:true});
      alta(10+((i+c)%4),'corre',{...equipo(i),ruta:camino,d:az()*camino.total,lado:0,corre:true,v:2.229+.719*az()});
    }
  });
  for(const [x,z] of mesas)
    pong.push([-1,1].map(s=>alta(s>0?15:14,'ping',{x:x+s*2.151,z,r:-s*PI/2,mano:V()})));

  alta(8,'quieto',{x:25.074,z:22.347,r:.32,ropa:0xb67537,pant:0x2d3843});
  const N=gente.length;
  const coches=[],via=ruta(calle,{calle:true});
  for(const [color,v,d,s,tipo] of [[0x80272b,6.2,0,1,'sedan'],[0xe9e8e2,6.2,38,1,'suv'],[0x33506f,6.6,12,-1,'hatch'],
    [0x24282c,6.6,66,-1,'pickup'],[0xeeeae0,6.2,82,1,'camion']]) {
    const a=movil(color,tipo);g.add(a);
    const conductor=alta(d===38||d===66?1:6,'sienta',{auto:true,e:.95,sx:.924});
    coches.push({a,v,d,s,conductor});
  }
  const exterior=gente.length;
  for(const asiento of cuerpo.alumnos) alta(uno([0,3,4,5,6,7]),'sienta',asiento);
  const jugadores=personas(g,gente,nivel,exterior);
  // bandera
  const lienzo = document.createElement('canvas'); lienzo.width = 210; lienzo.height = 120; { const x = lienzo.getContext('2d'); ['#006847', '#ffffff', '#ce1126'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 70, 0, 70, 120); }); x.fillStyle = '#7a5a2e'; x.beginPath(); x.arc(105, 60, 15, 0, 7); x.fill(); }
  const bt = new T.CanvasTexture(lienzo); bt.colorSpace = T.SRGBColorSpace; const bg = new T.PlaneGeometry(3.2, 1.8, 12, 1).translate(1.6, 0, 0), bandera = new T.Mesh(bg, new T.MeshStandardMaterial({ map: bt, side: T.DoubleSide, roughness: 0.9 })); bandera.position.set(-23.3, 10.3, 21.6); g.add(bandera);

  const goma=new T.MeshStandardMaterial({color:0xd46528,roughness:.775});
  goma.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 disco;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n disco=position;');
    sh.fragmentShader='varying vec3 disco;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
      vec3 p=normalize(disco);
      float k=min(min(abs(p.x),abs(p.y)),abs(abs(p.z)-.59-.21*p.x*p.x));
      diffuseColor.rgb*=.076+.924*smoothstep(.013,.023,k);
    `);
  };
  const balones=new T.InstancedMesh(new T.SphereGeometry(.121,24,16),goma,baloncesto.length);
  const pelotas=new T.InstancedMesh(new T.SphereGeometry(.022,12,8),new T.MeshStandardMaterial({color:0xffeed0}),pong.length);
  for(const m of [balones,pelotas]) {m.frustumCulled=false;m.receiveShadow=true;g.add(m);}
  const m=new T.Matrix4(), o={}, plano=V(), desde=V(), hasta=V();
  function vuelo(a,b,u,dt) {
    plano.lerpVectors(a,b,u);
    plano.y+=4.905*dt*dt*u*(1-u);
  }
  function balon({a,b,tx,tz,k},i) {
    const sube=a.tiro;
    desde.copy(a.mano);desde.y+=(-.092+.18*sube);
    hasta.copy(b.mano);hasta.y-=.038;
    if(k<2.04) {
      const bote=abs(k%.68/.34-1);
      plano.copy(desde);plano.y=.222+(desde.y-.222)*(2*bote-bote*bote);
    } else if(k<2.48) plano.copy(desde);
    else if(k<3.51) {
      const u=(k-2.48)/1.03;
      desde.lerp(plano.set(a.x+.519*sin(a.r),a.y+2.164*a.e+.241,a.z+.519*cos(a.r)),suave(u,0,.12));
      vuelo(desde,plano.set(tx,3.15,tz),u,1.03);
    } else if(k<3.986) {
      const u=k-3.51;
      plano.set(tx+.129*u,max(.222,3.15-3.824*u-4.905*u*u),tz+(b.z-tz)*u*.528);
    } else if(k<4.526) {
      vuelo(desde.set(tx+.061,.222,tz+(b.z-tz)*.252),hasta,(k-3.986)/.54,.54);
    } else if(k<4.718) plano.copy(hasta);
    else vuelo(hasta,desde,(k-4.718)/.722,.722);
    balones.setMatrixAt(i,m.makeRotationX(k*7.7).setPosition(plano));
  }
  function tenis([a,b],j) {
    const k=a.k, u=k%1;
    desde.copy(k<1?a.mano:b.mano);
    hasta.copy(k<1?b.mano:a.mano);
    const h=desde.y;
    plano.lerpVectors(desde,hasta,u);
    const v=u<.692?u/.692:(u-.692)/.308;
    const dur=u<.692?.502:.224;
    plano.y=(u<.692?h+(.847-h)*v:.847+(hasta.y-.847)*v)+4.905*dur*dur*v*(1-v);
    pelotas.setMatrixAt(j,m.makeTranslation(plano.x,plano.y,plano.z));
  }
  let sinC=false;
  return {g,cuantos:N,sinCanchas(si){sinC=si;balones.visible=!si;},noche(si){jugadores.noche(si);},
    paso(t,alturas,abre,cam) {
      for(const p of gente) {
        p.oculto=(p.piso&&p.piso<4&&abre<.03)||(sinC&&p.cancha);
        if(p.oculto) continue;
        if(p.ruta) {
          p.distancia=p.d+p.v*t+(p.corre?0:.222*sin(p.grupo+.533*t));
          p.ruta.en(p.distancia,p.lado,p,p.radio);
          p.fase=(p.distancia/p.longitud+p.f)%1;
        }
        if(sinC&&!p.piso&&tapado(p.x,p.z)) p.oculto=true;
        if(p.piso) {p.local??=p.y;p.y=alturas[p.piso]+p.local;}
      }
      for(let i=0;i<baloncesto.length;i++) {
        const equipo=baloncesto[i],{a,b}=equipo,k=equipo.k=(t+1.782*i)%5.44;
        a.bote=k<2.04?.5+.5*cos(tau*k/.68):1-suave(k,2.04,2.33)+suave(k,5.06,5.44);
        a.flex=suave(k,2.053,2.227)*(1-suave(k,2.227,2.336));
        a.tiro=suave(k,2.123,2.48)*(1-suave(k,2.61,3.067));
        a.salto=max(0,.241-4.905*(k-2.493)**2);
        b.bote=.173+.728*suave(k,3.953,4.476)*(1-suave(k,4.71,4.93));
      }
      pong.forEach(([a,b],i)=>{
        const k=a.k=(t/.726+i*.74)%2;
        a.golpe=1-suave(min(k,2-k),0,.51);
        b.golpe=1-suave(abs(k-1),0,.51);
      });
      for(const {a,d,v,s,conductor} of coches) {
        const u=(d+v*t)%via.total;
        via.en(s>0?u:via.total-u,s>0?1.25:-1.5,o);
        a.position.set(o.x,-.52,o.z);a.rotation.y=o.r+(s>0?0:PI);
        for(const w of a.userData.ruedas) w.rotation.x=v*t/a.userData.radio;
        plano.copy(a.userData.asiento).applyQuaternion(a.quaternion).add(a.position);
        conductor.x=plano.x;conductor.y=plano.y;conductor.z=plano.z;conductor.r=a.rotation.y;
        conductor.oculto=cam.position.distanceToSquared(plano)>(nivel===2?30:14)**2;
      }
      jugadores.paso(t,cam);
      if(!sinC) baloncesto.forEach(balon);
      pong.forEach(tenis);
      pelotas.instanceMatrix.needsUpdate=balones.instanceMatrix.needsUpdate=true;
      const bp=bg.attributes.position;
      for(let i=0;i<bp.count;i++){const x=bp.getX(i);bp.setZ(i,sin(x*2.1-t*4.2)*.078*x);}
      bp.needsUpdate=true;bg.computeVertexNormals();
    },
  };
}
