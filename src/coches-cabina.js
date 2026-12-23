// RLR · cristales, marcos, techo e interior. Ricardo López Reyero
import {P,negro,junta,piano,vidrio,humo,plata,titanio,cristal,techo,rojo,lados,lista,
  mezcla as mix,sat,suave,tau} from './coches-malla.js';
const {abs,cos,sin,PI,min,max,sign}=Math;
const gamma=(a,b)=>sign(a)*abs(a)**b;

export function cabina(q) {
  const {f,g,A,at,D,dt,w,H,central,tras,alto,sedan,cupe,hatch,grande,suv,
    pickup,van,bus,vertical,fino,medio,n,costado,cintura,comba}=q;
  const tendido=sedan||cupe;
  const limite=(s,t)=>mix(s>0?D:A,s>0?dt:at,t-(s>0?.071:tendido?.09:.041)*sin(PI*t));
  const curvatura=(k,t)=>mix(.041*(1-k*k),.037*(1-k*k)+.023*(1-k**8),t);
  // La misma trayectoria delimita techo, parabrisas y cristales laterales.
  function banda(u,t,o=0) {
    const z=mix(limite(-1,t),limite(1,t),u);
    const panza=(2*u-1)**2, arco=u>.5?(bus?.014:vertical?.047:.083):
      tendido?.1:bus?.016:vertical?.024:.046;
    const x=w-(bus?.071:vertical?.176:tendido?.241:.222)-(vertical?.025:.04)*panza;
    const ancho=mix(costado(z,1)[0],x,t)+(bus?.009:.114)*t*(1-t);
    return [ancho+o,mix(cintura(z),H-.06-arco*panza,t),z];
  }
  function luna(s,k,t,o=0) {
    const [x,y,z]=banda(s>0?1:0,t);
    const comb=mix(comba(s,k),(bus?.04:s>0?.088:vertical?.042:.078)*(1-k*k),t)
      +(bus?.012:.035)*sin(t*PI)*(1-k*k);
    return [k*x,y+curvatura(k,t)+o*t,z+s*(comb+o*(1-.38*t))];
  }
  const cubierta=(k,u,o=0)=>{
    const [x,y,z]=banda(u,1);
    return [k*x,y+curvatura(k,1)+o,z+mix(luna(-1,k,1)[2]-at,luna(1,k,1)[2]-dt,u)];
  };
  for(const s of lados) {
    const frente=s>0;
    const trozo=(m,c,p,a,b,h,i,nx,ny)=>m.paño(c,nx,ny,
      (u,v)=>luna(s,mix(a,b,u),mix(h,i,v),p),!frente);
    if(!medio) { trozo(f,frente?vidrio:humo,0,0,1,0,1,4,2); continue; }
    const k=frente?(bus?.951:.922):tendido?.893:pickup?.854:.876;
    const abajo=frente?.046:bus?.093:.057, arriba=pickup?.885:.941;
    const nx=n(10,5),ny=n(6,3);
    trozo(g,frente?vidrio:humo,0,0,k,abajo,arriba,nx,ny);
    trozo(f,negro,0,0,k,0,abajo,nx,1);
    trozo(f,piano,0,0,k,arriba,1,nx,1);
    const linea=k+(frente?.025:.044);
    if(fino) {
      trozo(f,junta,0,k,linea,0,1,1,ny+2);
      f.red(negro,ny,1,(u,v)=>luna(s,k,mix(abajo,arriba,u),-.013*v),!frente);
      if(frente&&!bus) {
        const base=lista(7,t=>luna(1,.051+.733*t,.047+.023*t,.008));
        f.tubo(negro,base,.006,4);
        f.tubo(negro,[luna(1,.264,.012,.006),base[4]],.009,5);
      }
    }
    trozo(f,pickup&&!frente?P:piano,0,fino?linea:k,1,0,1,n(3,1),ny+2);
  }
  // La cintura sube hacia la luneta. El poste B permanece fijo al retraerse los dos extremos.
  const maximo=vertical?.012:tendido?.304:hatch?.482:.173;
  const umbral=u=>.037+maximo*suave(1-u/(hatch?.216:.267));
  const dintel=u=>.889-(vertical?.04:.103)*suave(1-u/.17)-.067*suave((u-.827)/.173);
  if(!medio) {
    f.paño(humo,6,2,(u,v)=>banda(u,v),true);
  } else {
    const montante=(z,sesgo=0)=>t=>sat((z-t*sesgo-limite(-1,t))/(limite(1,t)-limite(-1,t)));
    const constante=x=>()=>x;
    const secciones=[[constante(0),constante(pickup?.119:.056),pickup?P:piano]];
    let ultimo=secciones[0][1];
    const hasta=(fin,c)=>{secciones.push([ultimo,fin,c]);ultimo=fin;};
    if(bus) {
      for(let i=1;i<=5;i++) {
        hasta(constante(i*.156),humo);hasta(constante(i*.156+.014),piano);
      }
    } else {
      if(!pickup&&!hatch) {
        const p=tras+.074;
        hasta(montante(p-.052,tendido?-.271:vertical?-.045:-.161),humo);
        hasta(montante(p+.009,tendido?-.271:vertical?-.045:-.161),piano);
      }
      hasta(montante(central-.054,.122),humo);
      hasta(montante(central+.064,.122),piano);
    }
    hasta(t=>.925+.02*t,vidrio);
    hasta(constante(1),piano);
    for(const [a,b,tinta] of secciones) {
      const claro=tinta===vidrio||tinta===humo;
      const vidrioLateral=(u,v,extra=0)=>{
        let k=mix(a(v),b(v),u),t=v;
        if(v>0&&v<1) {
          const p=umbral(k),q=dintel(k);
          if(v<.1)t=v*10*p;
          else if(v>.9)t=mix(q,1,(v-.9)*10);
          else t=mix(p,q,(v-.1)/.8);
          k=mix(a(t),b(t),u);
        }
        return banda(k,t,extra);
      };
      const nx=claro?n(6,3):1;
      const sector=(m,c,h,l,ny)=>m.paño(c,nx,ny,(u,v)=>vidrioLateral(u,mix(h,l,v)),true);
      sector(f,P,0,.1,n(2,1));
      if(fino) {
        sector(f,junta,.1,.132,1);
        sector(f,piano,.87,.9,1);
        if(claro) for(const j of [0,1]) {
          f.red(junta,5,1,(u,v)=>vidrioLateral(j,.132+.738*u,-.015*v),!j);
        }
      }
      sector(claro?g:f,tinta,fino?.132:.1,fino?.87:.9,n(5,2));
      sector(f,hatch?piano:techo,.9,1,n(2,1));
    }
    if(fino) {
      const tira=(u,v)=>banda(u,umbral(u)+.009+.023*v,.0034);
      f.paño(grande||van||sedan?titanio:piano,32,1,tira,true);
    }
  }
  const panoramico=!bus&&!pickup;
  const tap=(c,a,b,l,r,nx,ny)=>f.paño(c,nx,ny,
    (k,u)=>cubierta(mix(a,b,k),mix(l,r,u)),true);
  if(panoramico&&medio) {
    const k=vertical?.764:.813;
    tap(cristal,0,k,.113,.929,n(6,3),n(9,4));
    tap(piano,0,k,.929,1,n(6,3),1);
    tap(hatch?piano:techo,0,k,0,.113,n(6,3),1);
    tap(hatch?piano:techo,k,1,0,1,n(4,2),n(11,5));
    if(fino) f.tubo(negro,lista(10,u=>cubierta(k,u,.002)),.0045,4);
  } else tap(panoramico?techo:P,0,1,0,1,n(9,6,3),n(10,5,3));
  if(medio&&(grande||suv||van)) {
    const guia=(a,d,c)=>f.tubo(c,lista(n(12,5),u=>cubierta(.901,.052+.861*u,
      a*(.28+.72*suave(min(u,1-u)*8)))),d,n(6,3));
    guia(.014,.014,negro);guia(.028,.012,grande?titanio:piano);
  }
  if(medio&&!bus) {
    const p=cubierta(0,.173);
    f.paño(techo,5,3,(u,v)=>[.031*(1-v**2)*(.54+.46*sin(u*PI)),
      p[1]-.009+(.026+.053*(1-u))*v,p[2]-.093+.21*u-.042*v],true);
  }
  if(!pickup&&!bus) {
    // El labio prolonga el techo y oculta la tercera luz sobre el medallón.
    const l=sedan?.064:cupe?.112:vertical?.154:hatch?.248:.207;
    const aleron=(u,t,v)=>{
      const [x,y,z]=cubierta(.995*u,.019);
      return [x*(1+.011*t),y-.013+.017*t-.019*t*t-.041*v,z-t*l*(1-.165*u**4)];
    };
    const nx=n(12,6,4);
    f.paño(techo,nx,n(3,1,1),(u,v)=>aleron(u,v,0));
    if(medio) {
      f.paño(piano,nx,1,(u,v)=>aleron(u,1,v));
      f.paño(negro,nx,1,(u,v)=>aleron(u,v,1),true);
      f.red(techo,2,1,(u,v)=>aleron(1,u,v),true);
      f.paño(rojo,n(6,3),1,(u,v)=>aleron(u*.47,1.017,.328+.272*v));
    }
  }
  q.luna=luna;
  q.cubierta=cubierta;
}

export function alturaAsiento({B,bus,sedan,hatch,cupe}) {
  return B-(bus?.53:sedan?.97:hatch?.926:cupe?.939:.911);
}

export function interior(q) {
  const {f,W,w,A,D,B,H,sedan,cupe,bus,pickup,grande,van,fino,n}=q;
  const piel=0x333235, sombra=0x19191c, tapiz=0x484649;
  const base=alturaAsiento(q), asiento=D-.819, y=base+.476, x=W*.217;
  f.caja(sombra,0,B-.263,(A+D)/2,1.786*w,.092,D-A);
  f.caja(negro,0,B-.115,D-.218,w*1.721,.183,.548,.121);
  f.caja(piel,0,B-.107,A+.152,1.594*w,.19,.386);
  if(!bus) for(const s of lados) f.caja(sombra,s*(w-.103),B-.16,(A+D)/2,.081,.26,D-A);
  const respaldo=(x0,z0,altura,adelante)=>{
    if(!fino) {
      f.ovo(piel,x0,altura-.171,z0,.202,.22,.125,7,4,-.168);
      return;
    }
    const filas=[[0,.228,.076],[.295,.236,.112],[.438,.225,.106],[.517,.173,.088],
      [.574,.12,.094],[.716,.111,.096],[.759,.089,.073],[.773,.008,.012]];
    f.paño(piel,12,filas.length-1,(u,v,i,j)=>{
      const [a,h,d]=filas[j];
      return [x0+h*gamma(sin(tau*u),.624),altura-.773+a,z0-a*.187+d*gamma(cos(tau*u),.613),.42+.49*v];
    },false,true);
    if(adelante) {
      f.ovo(tapiz,x0,altura-.414,z0+.043,.153,.235,.037,8,5,-.15);
      f.ovo(piel,x0,y-.033,z0+.159,.245,.08,.262,8,4);
      for(const s of lados) f.tubo(tapiz,filas.slice(2,7).map(([a,h,d])=>
        [x0+s*h*.707,altura-.773+a,z0-a*.187+d*.882]),.0035,4);
    }
  };
  for(const s of lados) {
    if(!bus) respaldo(x*s,asiento-.051,min(y+.768,H-.169),true);
    if(!pickup||A<-1) respaldo(x*s,bus?A+.663:asiento-1.069,min(y+.714,H-(sedan||cupe?.269:.178)));
    if(grande||van) respaldo(x*s,A+.49,H-.314);
  }
  if(!fino)return;
  const z=D-.54, nivel=B+(bus?.106:-.074);
  f.caja(piano,.052,nivel+.033,z+.032,.517,.166,.034,-.187);
  f.caja([2,0x25313b],.052,nivel+.034,z+.016,.493,.14,.006,-.187);
  f.caja(titanio,0,B-.078,z+.043,1.417,.013,.032);
  f.caja(sombra,0,y+.117,asiento+.131,.272,.158,.663);
  f.caja(piano,x,nivel+.087,z+.14,.253,.11,.038,-.171);
  const eje=asiento+.381;
  f.tubo(negro,lista(20,t=>[x+.18*cos(tau*t),nivel+max(-.131,.172*sin(tau*t)),eje+.061*sin(tau*t)]),.016,6);
  f.ovo(piel,x,nivel-.009,eje,.091,.064,.039,10,5);
  for(const a of [0,1,2]) f.tubo(piel,[[x,nivel,eje],[x+(a-1)*.173,nivel-(a===1?.126:.006),eje-(a===1?.045:0)]],.025,5);
  const p=q.luna(1,0,.941);
  f.tubo(negro,[p,[0,p[1]-.074,p[2]-.061]],.01,5);
  f.caja(negro,0,p[1]-.071,p[2]-.065,.236,.064,.032);
}
