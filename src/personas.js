// RLR · personajes del campus. Ricardo López Reyero
import * as T from 'three';
import { Forma, huella, lotes } from './autos.js';

const {sin,cos,abs,PI,max,min,sqrt,exp,atan2,acos}=Math;
const tau=2*PI, lados=[-1,1], V=()=>new T.Vector3(), M=()=>new T.Matrix4();
const mezcla=(a,b,k)=>a+(b-a)*k, suave=T.MathUtils.smoothstep;
const puntos=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
const piel=[1,0xffffff], pelo=[2,0xffffff], camisa=[3,0xffffff], pant=[4,0xffffff],
  bolsa=[5,0xffffff], vivo=[6,0xffffff], tenis=[7,0xffffff], tela=0xe5e2da;
const altoCara=1.49, pelvis=.897, rodilla=.477, tobillo=.087, hombro=1.376, codo=1.086, muñeca=.824;

// Secciones de frente a nuca en mm. La malla se concentra en el plano de los ojos.
const craneo=[
  [0,16,103,69],[5,31,112,51],[12,42,115,27],[20,51,114,7],[27,56,113,-9],
  [34,60,113,-24],[42,63,113.7,-37],[51,65,112,-49],[60,68,110,-58],
  [69,71,109,-66],[78,73,108,-73],[86,74,107,-76],[95,75,105,-79],
  [105,75,104,-81],[115,75,108,-82],[125,75,111,-82],[137,76,111,-80],
  [151,77,108,-78],[170,77,102,-72],[189,69,92,-59],[207,55,76,-41],
  [221,35,54,-19],[228,15,32,-2],[230,.2,14,14]
];
function rostro(f,id,nivel) {
  const mujer=id%2, fino=nivel===2, cerca=nivel>0;
  const tono=mujer?.929+.022*sin(id):1+.038*cos(id), estilo=[0,1,3,2,4,3,5,1,0,2,0,2,3,5,4,2][id];
  const gauss=(a,b)=>exp(-a*a-b*b);
  function perfil(y) {
    let i=1;
    while(i<craneo.length-1&&craneo[i][0]<y) i++;
    const a=craneo[i-1],b=craneo[i],t=(y-a[0])/(b[0]-a[0]);
    const c=craneo[max(0,i-2)],d=craneo[min(craneo.length-1,i+1)];
    const valor=j=>mezcla(a[j],b[j],t*t*(3-2*t))+t*(1-t)*(b[0]-a[0])*(
      (1-t)*(b[j]-c[j])/(b[0]-c[0])-t*(d[j]-a[j])/(d[0]-a[0]));
    return [valor(1)*(tono-(.061*mujer+.043*sin(id*8))*max(0,1-y/91)),valor(2)+2.6*cos(id*2)*max(0,1-y/96),valor(3)];
  }
  const zCara=(x,y,p=perfil(y))=>{
    const [r,a,b]=p, u=abs(x), k=max(0,1-(x/r)**2);
    const frente=(a+b)/2+(a-b)/2*k**.399;
    if(!cerca) return frente;
    return frente+min(1,3*k)*(
      5*gauss((u-43)/22,(y-79)/16)-8*gauss((u-30)/19,(y-106)/12)
      +4*gauss((u-27)/19,(y-121)/8)+11*gauss(x/9,(y-91)/27)
      +(mujer?16.1:19.2+2*cos(id))*gauss(x/(12+sin(id)),(y-71)/10.8)+9*gauss((u-12)/6,(y-67)/7)
      +4*gauss(x/4,(y-63)/6)+4*gauss(x/22,(y-39)/7));
  };
  const punto=(x,y,d=0)=>[x*.001,altoCara+y*.001,(zCara(x,y)+d)*.001];
  const alturas=fino?[0,3,6,11,15,20,25,29,32,35,38,41,44,47,52,56,59,62,64,66,68,71,75,79,83,88,93,97,100,103,106,109,113,117,122,127,132,138,147,158,168,179,190,202,212,221,228,230]:
    cerca?[0,9,22,38,52,61,71,83,94,105,118,134,152,173,199,218,230]:[0,18,62,112,154,202,230];
  f.red(piel,fino?72:cerca?24:10,alturas.length-1,(u,v,i,j)=>{
    const y=alturas[j],p=perfil(y);
    let a=(u-.5)*tau;
    a-=(cerca?.52:.275)*sin(a);
    const x=p[0]*sin(a), z=cos(a)>0?zCara(x,y,p):(p[1]+p[2]+(p[1]-p[2])*cos(a))*.5;
    let luz=.98-.229*gauss((abs(x)-29)/21,(y-106)/12)-.23*gauss(x/17,(y-61)/4)
      -.115*gauss(x/20,(y-28)/4)-.15*gauss(x/63,(y-164)/11);
    if(!mujer&&id%6===0&&y<62) luz*=.84+.16*suave(y,36,62);
    return [x*.001,altoCara+y*.001,z*.001,luz];
  });
  if(!cerca) {
    for(const s of lados) {
      f.red(pelo,2,1,(u,v)=>punto(s*(15+30*u),101+3*u+7*v,1.7),s<0);
      f.red(pelo,2,1,(u,v)=>punto(s*(13+34*u),116+4*sin(u*PI)+4*v,1.7),s<0);
    }
    f.red(piel,2,2,(u,v)=>punto((u-.5)*29,60+55*v,18*sin(PI*u)*(1-v)));
    f.red([1,0x91463a],4,1,(u,v)=>punto((u-.5)*42,37+6*v-2*sin(u*PI),2));
  } else {
    for(const s of lados) {
      const oreja=s*tono*.075;
      f.ovo([1,0xfbd8cf],oreja,1.577,.013,.013,.032,.019,8,6,.18);
      if(fino) {
        f.ovo([1,0xb47766],oreja*1.122,1.579,.016,.004,.018,.009,7,5);
        f.tubo(piel,puntos(10,u=>[oreja*1.164,1.577+.023*cos(u*5),.012+.013*sin(u*5)]),.0036);
      }
      // Párpados y globo ocular, con el iris recortado por la abertura.
      const centro=30*tono, ojo=(u,t,d=0)=>{
        const x=centro+(u-.5)*27,y=104+1.9*(u-.5)+t*max(0,sin(PI*u))**.72;
        return punto(s*x,y,d+1.2+4.51*sin(PI*u)-.084*t*t);
      };
      const iris=(x,y,d)=>ojo(.5+x/27,max(-3.6,min(5.1,y)),d);
      const tira=(c,n,fn)=>f.red(c,n,1,(u,v)=>fn(u,v),s<0);
      tira(pelo,fino?17:5,(u,v)=>{
        const x=14+36*u,y=117+(5.4+sin(id))*sin(2.87*u)+1.5*mujer-3*u+1.36*cos(id);
        return punto(s*x*tono,y+v*(mujer?3.8:5.3)*(1-u**2),1.22);
      });
      const fijo=f.pesos, movil=(a,j)=>a.push(j,2,2,-1);
      f.pesos=movil;
      f.red(0xc5b7aa,12,4,(u,v)=>ojo(u,-3.7+8.8*v),s<0);
      for(const [color,r,d] of [[0x42291e,5.6,.48],[0x161212,3.3,.93]]) {
        f.red(color,12,3,(u,v)=>iris(v*r*cos(u*tau),.56+v*r*sin(u*tau),d),s>0);
      }
      if(fino) {
        if(id===6||id===7) {
          f.pesos=fijo;
          const montura=0x40312a;
          f.tubo(montura,puntos(24,u=>{
            const a=tau*u,k=Math.sign(cos(a))*abs(cos(a))**.714;
            return [s*(.033+.0256*k),1.596+.0162*sin(a)+.003*cos(a)**2,.115-.008*k];
          }),.00194,5);
          f.tubo(montura,[[s*.059,1.602,.106],[s*.069,1.602,.105],[s*.078,1.6,.018],[s*.076,1.585,-.001]],.0026,5);
          f.tubo(montura,[[s*.008,1.6,.123],[0,1.602,.126]],.00165,5);
        }
        f.pesos=movil;
        f.ovo(0xfef9ee,...iris(-s*1.98,2.36,1.6),.00125,.0011,.00084,6,4);
        tira([1,0xb58674],12,(u,v)=>ojo(u,-5.27+v*2,.52));
        tira([1,0xc59480],12,(u,v)=>ojo(u,5+v*3.84,.87));
        tira(0x492c24,16,(u,v)=>ojo(u,4.02+v*1.44,1.27));
        f.pesos=fijo;
        f.ovo([1,0x865448],...punto(s*8,63,1.3),.0035,.0013,.0023,8,4,.16);
      }
      f.pesos=fijo;
    }
    const labio=(u,t)=>{
      const a=2*u-1,x=24*tono*a,y=38+(2.5+1.73*sin(11*id))*a*a-.72*cos(PI*a*2);
      const h=t>0?4.4+2*sin(abs(a)*PI*1.8):5.6;
      return punto(x,y+t*h*(1-a*a),.97+(1-.72*abs(t))*(1-a*a));
    };
    for(const s of lados) f.red([1,s>0?0xc7877c:0xe7a492],20,3,(u,v)=>labio(u,s*v),s<0);
    f.tubo([1,0x633832],puntos(15,u=>labio(u,0)),.00087,4);
  }

  const largo=estilo===1, rizo=estilo===3, coleta=estilo===2, gorra=estilo===4;
  const volumen=rizo?15:largo?13:estilo===5?14:coleta?8:6;
  const casco=(u,v)=>{
    const a=(u-.5)*tau,c=cos(a);
    const y0=42+(mujer?124:115)*suave(c,-.45,.765)+4*cos(6*a)+3*sin(8*a+id)
        +6*sin(2*a+id)+2*cos(27*a)-(estilo===5?25:estilo===0?14:0)*gauss((a+.35)/.42,0);
    const y=mezcla(y0,230,1-(1-v)**1.53),[w,del,at]=perfil(y);
    const mechon=sin(34*a+6*v+sin(7*a))+.6*cos(51*a-7*v), ond=rizo?sin(19*a+17*v)*cos(31*v-6*a):0;
    const q=volumen+1.6*mechon+8*ond, ancho=q*(1-v**3);
    const z=(del+at)/2+((del-at)/2+ancho)*c+(estilo===5?7:2)*suave(c,.5,.9)*sin(PI*v);
    return [(sin(a)*(w+ancho)+v*v*(largo?-8:6))*.001,
      altoCara+(y+v*volumen+sin(v*PI)*q)*.001,z*.001,.91+.196*mechon+.25*ond];
  };
  f.red(pelo,fino?76:cerca?36:10,fino?17:cerca?8:4,casco);
  if(fino) {
    for(let i=0;i<29;i++) {
      const u=(i+.38)/29;
      f.tubo([2,i%2?0xf7e2c3:0xb69788],puntos(7,v=>casco(u+.031*sin(v*PI),.036+v*.74)),
        [.001,.003,.003,.003,.0026,.002,.0016,.0009],4);
    }
    if(rizo) for(let i=0;i<51;i++) {
      const [x,y,z]=casco(i*.618%1,.22+.195*sin(i*13)+.43*(i%2));
      f.ovo(pelo,x,y,z,.0155,.015+.004*sin(i*2),.016,6,4);
    }
  }
  if(largo||mujer&&rizo) {
    f.red(pelo,fino?52:cerca?20:8,cerca?10:3,(u,v)=>{
      const a=1.136+u*4.01,y=mezcla(largo?1.292:1.408,1.648,v),
        r=.091+.029*(1-v)+.008*sin(24*u+8*v)+.004*sin(u*130-11*v);
      return [r*sin(a),y+(.015*sin(49*u)+.022*cos(a*6))*(1-v),
        .012+r*1.11*cos(a)-.054*(1-v),.91+.24*sin(u*142+10*v)];
    });
    for(const s of lados) f.tubo(pelo,[[s*.064,1.664,.069],[s*.081,1.58,.049],[s*.076,1.486,.067],
      [s*.104,1.402,.103],[s*.116,1.327,.132]],[.012,.021,.019,.015,.001],cerca?9:4);
  }
  if(coleta) {
    f.red(pelo,fino?34:10,cerca?10:4,(u,v)=>{
      const a=u*tau+.69*v, r=(.011+.026*sin(v*PI)+.007*v+.004*cos(11*a-4*v))*min(1,v*4);
      return [.019*sin(v*PI)+r*sin(a),1.363+.29*v+.013*cos(5*a)*(1-v),-.17+.108*v**3+.94*r*cos(a),.841+.23*cos(a*12+v)];
    });
    if(cerca) f.ovo(0x372c27,.007,1.644,-.106,.027,.027,.02,12,6);
  }
  if(gorra) {
    f.red(pant,fino?26:12,6,(u,v)=>{
      const r=cos(v*1.57);
      return [.092*r*sin(u*tau),1.628+.12*sin(v*1.57),.017+.116*r*cos(u*tau)];
    });
    f.ovo(pant,0,1.623,.124,.091,.008,.078,cerca?18:8,4,.096);
  }
}

// Piel de dos influencias por vértice. Las prendas comparten huesos con el cuerpo.
function modelo(id,nivel,sentado=false) {
  const f=new Forma(), fino=nivel===2, cerca=nivel>0, mujer=id%2;
  const jugador=id>=10&&id<=13, ping=id>=14, saco=[3,6,9].includes(id), sudadera=id===2,
    larga=saco||sudadera||id===4||id===7, falda=id===1, lleva=!sentado&&[0,2,3,4,5,7].includes(id);
  const n=fino?20:cerca?12:5;
  const rig=(a,b=a,p)=>{f.pesos=(arr,id,x,y,z)=>arr.push(id,a,b,p?p(y,x,z):0);};
  function forma(color,filas,m=n,x=0,pliegue=0) {
    const pp=(!fino&&filas.length>5)?filas.filter((_,i)=>i===filas.length-1||cerca&&(i===1||i===filas.length-2)||i%(cerca?2:3)===0):filas;
    f.red(color,m,pp.length-1,(u,v,i,j)=>{
      const [y,w,d=w,cz=0,cx=0,luz=1]=pp[j],a=u*tau;
      const onda=sin(a*3+y*11)+.71*cos(a*5-y*27)+.38*sin(a*8+y*49);
      return [x+cx+(w+onda*pliegue)*sin(a),y+pliegue*(sin(a*4+y*10)+1.27*cos(a*2-y*14)),
        cz+(d+onda*pliegue)*cos(a),luz+pliegue*onda*12];
    });
  }
  const hilo=(c,p,r=.0025)=>f.tubo(c,p,r,4);
  if(id===16) {
    rig(1);
    forma(camisa,[[.861,.158,.12],[1.07,.153,.105],[1.37,.204,.108],[1.452,.068,.055]],5);
    rig(2);
    forma(piel,[[1.414,.052,.048],[1.495,.054,.077,.031],[1.632,.079,.099,.013]],6);
    forma(pelo,[[1.56,.069,.063,-.027],[1.655,.091,.104,.008],[1.739,.016,.017]],6);
    for(const s of lados) {
      const a=s<0?3:6;
      rig(a);
      forma(pant,[[rodilla,.064,.064],[pelvis,.087,.114]],4,.09*s);
      rig(a+1);
      forma(pant,[[.051,.053,.091,.045],[rodilla,.062,.063]],4,.09*s);
      rig(a+6);
      forma(camisa,[[codo,.061,.06],[hombro,.062,.077]],4,.181*s);
      rig(a+7);
      forma(piel,[[.704,.026,.036],[codo,.047,.047]],4,.181*s);
    }
    return f.geo();
  }
  const ancho=mujer?.155:.178, h=sudadera?.015:saco?.011:0;
  const pecho=(mujer?.155:.18)+h, fondo=(mujer?.117:.109)+h;
  const costura=[3,0xbcb9b6], dobladillo=[4,0xbeb8ae];
  rig(2); rostro(f,id,nivel);
  rig(1,2,y=>suave(y,1.44,1.518));
  forma(piel,[[1.395,.084,.071,0,0,.74],[1.436,.066,.061,0,0,.81],[1.463,.054,.055,0,0,.74],[1.486,.049,.051,0,0,.64],
    [1.53,.052,.054,.006,0,.53],[1.57,.054,.062,.004,0,.62]],cerca?14:6);
  // Pelvis y línea de la cintura.
  rig(0,1,y=>suave(y,.932,1.06));
  const cadera=mujer?.178:.164;
  forma(pant,[[.804,.119,.062],[.834,cadera-.02,.096],[.879,cadera,.114,-.012],
    [.928,cadera-.004,.11,-.003],[1.022,cadera-.044,.09],[1.042,.114,.078]]);
  if(falda) {
    forma(pant,[[.611,.212,.164,.008],[.62,.214,.167],[.729,.202,.141],[.824,.19,.126],
      [.913,cadera+.008,.119,-.008],[1.041,.143,.098]],n,0,.004);
  }
  const w=mujer?.134+h:.156+h, bajo=jugador?.934:falda?.937:.89;
  const talle=(y,x)=>suave(y,.91,1.067);
  rig(0,1,talle);
  const cuello=mujer?.062:.071;
  const torso=[
    [bajo,.158+h,.105,0,0,.65],[bajo+.012,cadera+h+.012,.126],[bajo+.033,cadera+.009+h,.124],
    [bajo+.063,cadera+h,.12,.003],[1.006,w+.025,.122,.002],[1.028,w+.013,.119,.004],
    [1.049,w+.018,.126,.001],[1.089,w,.104+h,.003],[1.135,w+.004,.106+h],
    [1.178,w+.009,.111+h,.006],[1.221,pecho-.007,fondo,.012],[1.266,pecho,fondo+.006,.013],
    [1.309,pecho+.005,fondo+.003,.009],[1.355,ancho+.009+h,.107+h,.003],
    [1.383,ancho+.008+h,.091+h],[1.406,ancho-.012,.083+h],
    [1.423,.118,.076],[1.448,cuello,.058],[1.435,.052,.045]
  ];
  forma(camisa,torso,fino?30:cerca?16:8,0,sudadera?.0046:.0029);
  if(cerca) {
    const borde=jugador?vivo:costura;
    forma(borde,[[1.418,cuello+.027,.068],[1.437,cuello+.024,.074],[1.445,cuello+.014,.067],
      [1.456,cuello+.003,.064],[1.452,.05,.05]],n);
    if(sudadera) {
      f.ovo(camisa,0,1.385,-.091,.171,.119,.092,n,6,.27);
      forma(camisa,[[1.405,.105,.104,-.011],[1.442,.11,.114,-.021],[1.467,.091,.093,-.025],[1.445,.053,.056]],n);
      for(const s of lados) hilo(tela,[[s*.042,1.45,.074],[s*.039,1.381,.13],[s*.032,1.287,.154]],.0035);
      hilo(costura,[[-.113,.954,.104],[-.066,1.054,.123],[.066,1.054,.123],[.113,.954,.104]],.004);
    }
    if(saco||id===4||id===7) {
      for(const s of lados) {
        f.red(costura,4,4,(u,v)=>{
          const x=.032+u*(.058-.024*v), y=1.383+.053*v+.018*(1-u);
          return [s*x,y,.103-.028*v-.16*x+.015*(1-u)*(1-v)];
        },s<0);
      }
      if(fino) for(let i=0;i<6;i++) {
        const j=[4,7,9,10,11,13][i], [y,w,d,z=0]=torso[j];
        f.ovo(0xb3aaa3,0,y,d+z+.002,.0044,.0044,.005,6,3);
      }
    }
    if(jugador) for(const s of lados)
      f.red(vivo,4,torso.length-4,(u,v,i,j)=>{
        const [y,r,d,z=0]=torso[j],a=(u-.5)*.36;
        return [s*(r+.0075)*cos(a),y,z+d*sin(a)];
      },s>0);
  }
  for(const s of lados) {
    const muslo=s<0?3:6, brazo=muslo+6, x=s*.09, mano=s*ancho;
    const desnuda=jugador||falda, m=fino?16:cerca?11:5, r=desnuda?.052:.059;
    rig(0,muslo,y=>1-suave(y,.822,.97));
    forma(pant,[[.621,.074,.083,.002],[.687,.081,.093,.003],[.757,.087,.108,.007],
      [.813,.089,.109,-.004],[.87,.087,.113,-.006],[.949,.061,.079,-.003]],m,x,.0017);
    if(jugador) {
      forma(pant,[[.553,.092,.106],[.568,.099,.11],[.613,.093,.107],[.694,.094,.113],[.766,.092,.122],[.873,.087,.124,-.006]],m,x,.003);
      forma(vivo,[[.564,.102,.114],[.583,.101,.115]],m,x);
      if(cerca) f.red(vivo,3,2,(u,v)=>[s*.19,.579+v*.256,(u-.5)*.04-.013*v],s>0);
    }
    rig(muslo,muslo+1,y=>1-suave(y,.401,.558));
    forma(desnuda?piel:pant,[
      [.095,r-.009,.052,-.008],[.129,r-.012,.054,-.009],[.156,r-.005,.055,-.013],
      [.194,r-.007,.053,-.012],[.266,r+.001,.066,-.018],[.321,r+.007,.073,-.019],
      [.368,r+.009,.071,-.014],[.403,r+.004,.064,-.008],[.439,r,.06,.004],
      [.459,r+.002,.062,.008],[.481,r+.002,.066,.008],[.503,r+.004,.064,.003],
      [.519,r+.006,.061,.003],[.557,.066,.075,.002],[.596,.07,.081,.002],
      [.632,.075,.084,.003],[.657,.076,.086,.003]
    ],m,x,desnuda?.00065:.0026);
    if(fino&&!desnuda) {
      hilo(dobladillo,[[x+s*.048,.13,0],[x+s*.064,.322,-.009],[x+s*.062,.477,0],[x+s*.071,.58,0],[x+s*.076,.649,0]],.0022);
      forma(dobladillo,[[.111,.052,.061,-.008],[.128,.051,.059,-.008]],m,x);
    }
    if(jugador) {
      forma(tela,[[.078,.057,.069,-.006],[.177,.054,.067,-.012],[.241,.061,.07,-.016]],m,x);
      if(cerca) forma(camisa,[[.211,.062,.071,-.016],[.226,.063,.072,-.016]],m,x);
    }
    // Suela, empeine, puntera y cordones.
    rig(muslo+2);
    f.red(0xbbb7ab,m,1,(u,v)=>[x+.049*sin(tau*u)*v,.002,.052+.117*cos(tau*u)*v]);
    forma(tela,[[.002,.049,.117,.052],[.008,.056,.128,.055],[.028,.059,.133,.056],[.038,.057,.131,.057]],m,x);
    forma(tenis,[[.032,.057,.13,.056],[.052,.057,.129,.054],[.063,.055,.12,.053],
      [.074,.052,.097,.034],[.097,.051,.068,.003],[.127,.047,.061,-.007],[.116,.042,.048,-.006]],m,x);
    if(cerca) {
      hilo(vivo,[[x+s*.051,.071,-.022],[x+s*.058,.051,.066],[x+s*.048,.072,.094]],.007);
      if(fino) for(let j=0;j<4;j++) hilo(tela,[[x-.03,.069+j*.009,.118-j*.015],[x+.03,.073+j*.009,.112-j*.015]],.002);
    }
    // Manga continua hasta el deltoides. El peso del torso aumenta junto a la axila.
    const ar=mujer?.046:.054, m1=fino?15:cerca?11:5;
    const telaBrazo=jugador?piel:camisa, pielBrazo=larga?camisa:piel;
    rig(1,brazo,(y,x)=>1-suave(y,1.317,1.46)*(1-suave(abs(x),.117,.237)));
    const rad=ar+(jugador?0:larga?.021:.013);
    forma(telaBrazo,[
      [1.224,rad-.008,rad-.009],[1.234,rad-.003,rad-.006],[1.254,rad-.004,rad-.005],
      [1.307,rad+.001,rad+.003],[1.347,rad-.001,rad+.007,0,-s*.006],
      [1.372,rad-.011,rad-.004,0,-s*.009],[1.396,rad-.027,rad-.017,0,-s*.015],
      [1.413,.019,.028,0,-s*.04],[1.415,.001,.001,0,-s*.054]
    ],m1,mano,jugador?.0001:.0017);
    rig(brazo,brazo+1,y=>1-suave(y,codo-.067,codo+.076));
    const p=larga?.015:0, an=ar+p;
    forma(pielBrazo,[
      [.81,.026+p,.031+p],[.847,.03+p,.031+p],[.891,.033+p,.035+p],
      [.949,.04+p,.044+p],[1.01,an-.003,an-.002],[1.061,an-.006,an-.006,-.007],
      [1.088,an-.007,an-.005,-.009],[1.119,an-.005,an-.005,-.004],
      [1.169,an-.003,an+.003,.001],[1.211,an-.002,an+.004],[1.262,an-.003,an+.004]
    ],m1,mano,larga?.0026:0);
    if(cerca&&!jugador) {
      if(larga) forma(costura,[[.814,.03,.033],[.815,.046,.051],[.84,.049,.052],[.861,.051,.056],[.867,.047,.05]],m1,mano);
      else forma(costura,[[1.223,rad-.005,rad-.004],[1.236,rad-.001,rad]],m1,mano);
    }
    rig(brazo+2);
    forma(piel,[[.719,.018,.035,.005],[.739,.022,.044],[.765,.023,.045],[.795,.024,.038],[.833,.026,.031]],cerca?9:5,mano);
    const celular=(id===8||id===9)&&s===1;
    if(fino&&s===-1&&[0,3,4,6,8,11].includes(id)) {
      forma(0x222223,[[.846,.038,.041],[.868,.039,.043]],m1,mano);
      f.ovo(0x424951,mano-.038,.857,0,.008,.019,.019,10,6);
    }
    if(cerca) {
      for(let j=0;j<4;j++) {
        const z=.034-j*.019,y=.661+[0,-.009,-.003,.014][j],bend=celular||ping&&s===1?.036:.014+.004*j;
        f.tubo(piel,[[mano,.744,z],[mano-s*.003,.71,z],[mano-s*bend,y+.014,z], [mano-s*(bend+.007),y,z+.002]],
          [.0113,.01,.008,.0035],fino?7:4);
      }
      f.tubo(piel,[[mano,.789,.022],[mano-s*.011,.754,.047],[mano-s*.025,.727,.05],[mano-s*.039,.712,.049]],
        [.021,.016,.012,.008],fino?7:4);
    } else f.ovo(piel,mano-s*.007,.704,0,.02,.048,.038,5,3);
    if(celular) {
      f.caja(0x131821,mano-.039,.734,.016,.079,.152,.014,.12,-.22);
      f.caja(0x43677a,mano-.036,.734,.024,.071,.134,.002,.12,-.22);
    }
    if(ping&&s>0) {
      f.caja(0xa77640,mano+.03,.734,.011,.171,.028,.032,0,-.27);
      f.ovo(0x352721,mano+.166,.734,.05,.087,.012,.084,cerca?20:8,cerca?7:3);
      f.ovo(0xb42621,mano+.166,.741,.05,.085,.009,.082,cerca?20:8,cerca?7:3);
    }
  }
  if(lleva) {
    rig(1);
    forma(bolsa,[[.938,.114,.046,-.168],[.955,.148,.078,-.176],[.994,.149,.088,-.178],
      [1.193,.146,.084,-.179],[1.304,.128,.073,-.16],[1.34,.096,.048,-.144],[1.35,.021,.01,-.14]],n);
    if(cerca) {
      f.ovo(bolsa,0,1.052,-.246,.131,.093,.042,n,6);
      hilo(0x252527,[[-.134,.984,-.216],[-.14,1.242,-.201],[-.097,1.297,-.209],
        [0,1.317,-.212],[.097,1.297,-.209],[.14,1.242,-.201],[.134,.984,-.216]],.005);
      f.caja(0xb7885a,0,1.056,-.284,.054,.034,.009);
    }
    for(const s of lados) {
      const tira=[[.126,.984,-.193],[.168,1.127,-.009],[.143,1.186,.078+h],[.115,1.239,.112+h],
        [.113,1.304,.12+h],[.124,1.366,.098+h],[.122,1.397,.064+h],[.117,1.426,.018],
        [.119,1.407,-.052],[.103,1.339,-.148],[.082,1.274,-.18]];
      f.red(bolsa,cerca?4:1,tira.length-1,(u,v,i,j)=>{
        const [x,y,z]=tira[j],a=sin(PI*u);
        return [s*x+.041*(u-.5),y+a*.009,z+(j>7?-1:1)*a*.009,.6+.41*a];
      });
    }
  }
  return f.geo();
}

// Una fila por persona, quince matrices en coordenadas de reposo y ocho tintes.
const columnas=68;
function material(datos,n) {
  const poses=new T.DataTexture(datos,columnas,n,T.RGBAFormat,T.FloatType);
  const cv=document.createElement('canvas');
  cv.width=cv.height=512;
  const x=cv.getContext('2d');
  x.font='900 118px Arial';x.textAlign='center';x.fillStyle='white';
  for(let i=0;i<16;i++) x.fillText(String(2+i),64+(i%4)*128,490-128*(i>>2),111);
  const dorsal=new T.CanvasTexture(cv);
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.84});
  // GTAO debe ver exactamente la misma silueta que el pase de color.
  const normales={value:false};
  mat.allowOverride=false;
  // La misma postura para el mapa solar: la sombra sigue cada pierna y cada brazo.
  const hondo=new T.MeshDepthMaterial({depthPacking:T.RGDepthPacking,side:T.DoubleSide});
  hondo.customProgramCacheKey=()=>'persona-honda';
  hondo.onBeforeCompile=sh=>{
    sh.uniforms.filas={value:poses};
    sh.vertexShader=`
      uniform sampler2D filas; attribute vec4 dato; attribute float fila;
      vec4 lee(int i){ return texelFetch(filas,ivec2(i,int(fila)),0); }
      mat4 hueso(float i){ int o=int(i)*4; return mat4(lee(o),lee(o+1),lee(o+2),lee(o+3)); }
    `+sh.vertexShader.replace('#include <begin_vertex>',`
      mat4 pose=hueso(dato.y);
      if(dato.w>0.) pose+=(hueso(dato.z)-pose)*dato.w;
      vec3 transformed=(pose*vec4(position,1.)).xyz;
    `);
  };
  mat.userData.hondo=hondo;
  mat.onBeforeRender=(renderer,scene)=>{normales.value=!!scene.overrideMaterial?.isMeshNormalMaterial;};
  mat.onBeforeCompile=sh=>{
    sh.uniforms.soloNormal=normales;
    sh.uniforms.filas={value:poses}; sh.uniforms.dorsal={value:dorsal};
    const v='varying vec3 reposo; varying vec2 tejido; varying vec3 vivo; varying float barba;\n';
    sh.vertexShader=v+`
      uniform sampler2D filas;
      attribute vec4 dato;
      attribute float fila;
      vec4 lee(int i){ return texelFetch(filas,ivec2(i,int(fila)),0); }
      mat4 hueso(float i){
        int o=int(i)*4;
        return mat4(lee(o),lee(o+1),lee(o+2),lee(o+3));
      }
    `+sh.vertexShader
      .replace('#include <color_vertex>',`
        vec4 tinte=lee(60+int(dato.x));
        vColor=vec4(color*tinte.rgb,1.);
        tejido=vec2(dato.x,tinte.w); vivo=lee(66).xyz; barba=lee(61).w;
        reposo=position;
      `)
      .replace('#include <beginnormal_vertex>',`
        mat4 pose=hueso(dato.y);
        if(dato.w>0.) pose+=(hueso(dato.z)-pose)*dato.w;
        vec3 objectNormal=mat3(pose)*normal;
      `)
      .replace('#include <begin_vertex>',`
        vec3 p=position;
        if(dato.w<0.) {
          float cierre=lee(60).w;
          p.y+=cierre*(1.5925-p.y)*.94;
          p.z-=cierre*.004;
        } else if(dato.y==2. && p.z>.08 && p.y<1.548) {
          float voz=lee(65).w*(1.-smoothstep(.009,.041,abs(p.x)));
          p.y-=voz*(.006-.006*smoothstep(1.524,1.53,p.y));
        }
        vec3 transformed=(pose*vec4(p,1.)).xyz;
      `);
    sh.fragmentShader=v+'uniform bool soloNormal; uniform sampler2D dorsal;\n'+sh.fragmentShader
      .replace('#include <color_fragment>',`
        if(soloNormal){gl_FragColor=vec4(normalize(vNormal)*.5+.5,1.);return;}
        #include <color_fragment>
        vec2 q=vec2(sign(reposo.z)*reposo.x/.187,(reposo.y-1.258)/.205)+.5;
        vec2 dx=dFdx(q)*.25,dy=dFdy(q)*.25;
        if(tejido.y<0. && reposo.z>.046 && reposo.y<1.432) {
          float fran=-tejido.y*(.8+smoothstep(1.225,1.45,reposo.y)*.53+.06*cos(22.*reposo.y));
          float dist=abs(reposo.x)-fran;
          diffuseColor.rgb=mix(vivo*.91,diffuseColor.rgb,smoothstep(-.002,.002,dist));
          diffuseColor.rgb*=.54+.46*smoothstep(.002,.005,abs(dist));
        }
        if(abs(tejido.x-3.)<.1 && tejido.y>0. && all(lessThan(abs(q-.5),vec2(.465)))) {
          float n=tejido.y-1.;
          vec2 st=(q+vec2(mod(n,4.),floor(n*.25)))*.25;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.835,.703),textureGrad(dorsal,st,dx,dy).a*(1.-smoothstep(.386,.46,max(abs(q.x-.5),abs(q.y-.5)))));
        }
        bool piel=abs(tejido.x-1.)<.1;
        bool pelo=abs(tejido.x-2.)<.1;
      `)
      .replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=piel?.61:pelo?.477:.827;
      `)
      .replace('#include <normal_fragment_maps>',`
        vec3 r=reposo;
        vec3 sim=fract(floor(r*923.)*.1031);sim+=dot(sim,sim.yzx+33.33);
        float grano=fract((sim.x+sim.y)*sim.z)-.5;
        if(piel && r.y>1.48 && r.z>.014 && abs(r.x)<.084) {
          float a=abs(r.x),b=r.y-1.49;
          float mejilla=1.-smoothstep(.007,.031,length(vec2(a-.044,b-.078)));
          diffuseColor.rgb*=vec3(1.,1.-.104*mejilla,1.-.08*mejilla);
          float patilla=1.-smoothstep(.034,.054,b-.77*a+sin(87.*a)*.006);
          float bigote=1.-smoothstep(.002,.007,abs(b-.052+.15*a));
          float peloCara=barba*smoothstep(.045,.085,r.z)*smoothstep(-.01,.01,b)*max(patilla,bigote*(1.-smoothstep(.018,.03,a)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.015,.013),peloCara*(.64+.31*grano));
          diffuseColor.rgb*=1.+grano*.049;
        }
        if(tejido.x>2.5 || pelo) {
          float f=sin(62.*r.y+15.*r.z+sin(43.*r.x+7.*r.y)*2.)*.34+
             cos(118.*r.y-42.*r.x+34.*r.z+sin(53.*r.x)*1.93)*.38+
             sin(77.*r.x+28.*r.z+7.*r.y)*.28;
          if(pelo) f=sin(r.x*1321.+r.z*703.+25.*sin(r.z*14.+r.y*19.));
          float amp=.066+.156*(1.-smoothstep(0.,.11,abs(.985-r.y)));
          diffuseColor.rgb*=1.+amp*f+grano*.074;
          normal=normalize(normal+vec3(f*.042,f*.061+grano*.034,grano*.059));
        }
      `)
      .replace('#include <opaque_fragment>',`
        if(piel){
          float borde=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=diffuseColor.rgb*vec3(.16,.084,.057)*(.32+borde);
        }
        #include <opaque_fragment>
      `);
  };
  mat.customProgramCacheKey=()=> 'gente';
  return {mat,poses};
}

// Distancias al punto de apoyo, fijas en el mundo durante la fase de carga.
const muestra={};
function pie(p,s,out) {
  const corre=p.corre, d=p.longitud, u=(p.fase+(s<0?.5:0))%1;
  const carga=corre?.352:.575, swing=max(0,(u-carga)/(1-carga)), f=suave(swing,0,1);
  const medio=p.distancia+(.5*carga-u)*d;
  const lado=p.lado-s*p.sx*(corre?.056:.083);
  p.ruta.en(medio,lado,muestra,p.radio??p.lado);
  const x=muestra.x,z=muestra.z,yaw=muestra.r;
  if(swing>0) p.ruta.en(medio+d,lado,muestra,p.radio??p.lado);
  const delta=muestra.r-yaw;
  out.giro=s*.088+yaw-p.r+f*atan2(sin(delta),cos(delta));
  const dx=mezcla(x,muestra.x,f)-p.x,dz=mezcla(z,muestra.z,f)-p.z;
  const a=sin(p.r),b=cos(p.r), onda=sin(swing*PI);
  out.x=(b*dx-a*dz)/p.sx;
  out.z=(a*dx+b*dz)/p.e;
  out.a=swing>0?mezcla(.47,-.192,f)+(corre?.7:.374)*onda:
    -.192*(1-suave(u,0,.09))+.47*suave(u,.726*carga,carga);
  const avance=((out.a>0?.184:-.069)*(1-cos(out.a))+tobillo*sin(out.a))*(1-onda);
  out.x+=avance*sin(out.giro);
  out.z+=avance*cos(out.giro);
  out.y=tobillo*cos(out.a)+max(.184*sin(out.a),-.069*sin(out.a))
    +onda*(corre?.187:.041);
}

const huesos=Array.from({length:15},M), pieI={},pieD={}, origen=V(), c=V(), q=new T.Quaternion(),
  euler=new T.Euler(), r=M(), uni=V().setScalar(1);
function articula(i,x,y,z,rx,ry=0,rz=0,padre=-1) {
  q.setFromEuler(euler.set(rx,ry,rz,'YZX'));
  const a=huesos[i];
  a.compose(origen.set(x,y,z),q,uni).multiply(r.makeTranslation(-x,-y,-z));
  if(padre>=0) a.premultiply(huesos[padre]);
}
function posicion(i,x,y,z,pitch,apertura) {
  const m=huesos[i];
  m.makeRotationZ(apertura).multiply(r.makeRotationX(pitch));
  m.setPosition(origen).multiply(r.makeTranslation(-x,-y,-z));
}
function postura(p,t,base) {
  const {id,tipo,gesto}=p, andar=p.ruta, correr=p.corre, sentar=tipo==='sienta',
    habla=tipo==='habla', celular=id===8||id===9, ping=tipo==='ping', deporte=tipo==='tira'||tipo==='recibe';
  const f=p.f+t*(1.49+p.estilo*.45), paso=p.fase*tau, brazo=andar?cos(paso+(correr?.46:-.196)):0;
  const tiro=p.tiro||0, golpe=p.golpe||0, bote=p.bote||0, salto=p.salto||0;
  let altura=pelvis, lateral=.021*sin(p.f), inclina=.026, torsion=0;
  if(andar) {
    pie(p,1,pieD); pie(p,-1,pieI);
    lateral=(correr?.016:.032)*cos(paso-1.76);
    altura=correr?.929-.067*cos(paso*2-2.21):.901;
    inclina=correr?.197:.048;
    torsion=brazo*(correr?.193:.104);
  } else {
    altura=p.auto?.467:sentar?.48/p.e+.084:deporte||ping?.815+.028*sin(f)+salto-.109*(p.flex||0):.882+.006*cos(f);
    if(!sentar&&!deporte&&!ping) lateral+=.033*p.gesto;
    lateral+=ping?.087*golpe:deporte?.047*sin(f):.017*sin(f*.72);
    inclina=sentar?.17:ping?.217:deporte?.143-.15*tiro:celular?.076:.025;
    torsion=ping?-.57*golpe:.074*sin(f*.624);
    for(const s of lados) {
      const a=s>0?pieD:pieI;
      a.x=s*(ping||deporte?.237:sentar?.107:.122);
      a.z=sentar?.459+.058*s*sin(p.f):s*(ping?.132:deporte?.113:.121*sin(p.f));
      a.y=tobillo+salto;
      a.a=.0;
    }
  }
  if(p.auto){lateral*=.18;inclina=.03;torsion*=.28;}
  const yaw=-torsion*.41;
  for(const s of lados) {
    const a=s>0?pieD:pieI;
    const dx=a.x-lateral-s*.09,dz=a.z+s*.09*sin(yaw);
    altura=min(altura,a.y+sqrt(max(.24,.809**2-dx*dx-dz*dz)));
  }
  const gira=(i,rx,ry,rz)=> {
    articula(i,0,pelvis,0,rx,ry,rz);
    const v=huesos[i].elements;
    v[12]+=lateral;v[13]+=altura-pelvis;
  };
  gira(0,0,yaw,-lateral*.64);
  gira(1,inclina+.014*sin(f),torsion,lateral*.77);
  articula(2,0,1.453,0,(celular?.398:deporte?-.164*tiro:sentar?.151:-inclina*.653)+.038*sin(f*2),
    -.74*torsion+.149*sin(f*.643)+.046*cos(f*1.49),.041*cos(f),1);
  for(const s of lados) {
    const i=s<0?3:6,a=s<0?pieI:pieD,x=s*.09;
    origen.set(x,pelvis,0).applyMatrix4(huesos[0]);
    const dx=a.x-origen.x,dz=a.z-origen.z,dy=origen.y-a.y;
    const vertical=Math.hypot(dx,dy), L=min(.80999,Math.hypot(vertical,dz)), dir=atan2(-dz,vertical);
    const ang=atan2(dx,dy), femur=pelvis-rodilla,tibia=rodilla-tobillo;
    const pliegue=(u,v)=>acos(T.MathUtils.clamp((u*u+L*L-v*v)/(2*L*u),-1,1));
    posicion(i,x,pelvis,0,dir-pliegue(femur,tibia),ang);
    origen.set(x,rodilla,0).applyMatrix4(huesos[i]);
    posicion(i+1,x,rodilla,0,dir+pliegue(tibia,femur),ang);
    origen.set(x,tobillo,0).applyMatrix4(huesos[i+1]);
    huesos[i+2].makeRotationY(andar?a.giro:s*.088).multiply(r.makeRotationX(a.a))
      .setPosition(origen).multiply(r.makeTranslation(-x,-tobillo,0));
    // Contrarrotación de la cintura escapular y gestos asimétricos.
    const b=i+6,h=s*(id%2?.155:.178), mov=sin(f*(1.1+s*.27));
    let u=.09+.061*mov+.073*s*sin(p.f),v=-.216-.229*p.estilo,w=.048*mov,rot=-s*(.089+.217*p.estilo),z=.154;
    if(andar) {
      u=(correr?.541:.313)*s*brazo+.119;
      v=correr?-1.369+.141*s*brazo:-.326-.173*max(0,-s*brazo);
    } else if(p.auto) {u=-.524;v=-1.67;rot=-s*(id%2?.004:.046);z=.082;}
    else if(p.aula) {u=-.426;v=-1.416-.089*mov;rot=-s*.212;z=.072;}
    else if(sentar&&(!celular||s<0)) {u=-.456-.044*mov;v=-1.027-.176*mov;rot=-s*.361;z=.084;}
    else if(celular&&s===1) {u=-.391;v=-1.961;w=-.516;rot=-.46;z=.117;}
    else if(ping) {
      if(s>0) {u=-.837-.374*golpe;v=-.754;w=-.178+.301*golpe;rot=-.042;z=.173;}
      else {u=-.23;v=-.69;z=.55;}
    } else if(deporte) {
      const sube=s>0||tipo==='recibe'?1:suave(tiro,0,.42);
      u=mezcla(.16,-.57-.121*bote,sube)-1.823*tiro;
      v=mezcla(-.491,-.64-.59*bote,sube)+.32*tiro;
      w=mezcla(.051,.83,sube)-1.042*tiro;
      z=.248-.124*tiro;
      rot=s*(.041-.413*tiro);
    } else if(habla&&s===gesto) {
      const a=.5+.5*sin(1.24*f);
      u=-.091-.397*a;v=-.78-.821*a;rot=-s*(.446+.366*mov);z=.271;
    }
    articula(b,h,hombro,0,u,rot,s*z,1);
    articula(b+1,h,codo,0,v,0,0,b);
    articula(b+2,h,muñeca,0,w,0,0,b+1);
    if(s>0&&(ping||deporte)) p.mano.set(h+(ping?.166:0),ping?.734:.684,ping?.05:.019).applyMatrix4(huesos[b+2]).applyMatrix4(base);
  }
}

export function personas(g,gente,nivel,exterior) {
  // Reserva sólo las filas de quienes pueden acercarse al mismo tiempo.
  const n=exterior+40, datos=new Float32Array(n*columnas*4), {mat,poses}=material(datos,n);
  const grupos=lotes(g), contacto=huella(2);
  // En el plano horizontal la escala vertical queda libre para atenuar el contacto.
  contacto.onBeforeCompile=sh=>{
    const op='varying float fuerza;\n';
    sh.vertexShader=op+sh.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nfuerza=instanceMatrix[1].y;');
    sh.fragmentShader=op+sh.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\ndiffuseColor.a*=fuerza;');
  };
  const frustum=new T.Frustum(), esfera=new T.Sphere(), orden=[], base=M(), sombra=M();
  const color=new T.Color(), plano=()=>new T.PlaneGeometry(1,1).rotateX(-PI/2);
  function paleta(p,i) {
    [0xffffff,p.piel,p.pelo,p.ropa,p.pant,p.bolsa,p.vivo,p.tenis].forEach((k,j)=>{
      const u=(i*columnas+60+j)*4;
      color.set(k).toArray(datos,u);
      if(j===1) datos[u+3]=p.id===6?.815:p.id===0||p.id===12?.449:0;
      if(j===3) datos[u+3]=p.numero||([3,6,9].includes(p.id)?-.061:p.id===4||p.id===7?-.006:0);
    });
  }
  gente.forEach((p,i)=>{ p.indice=i; if(i<exterior) paleta(p,i); });
  const listos=new Uint8Array(12);
  let nocturna=false;
  return {
    noche(si){nocturna=si;},
    paso(t,cam){
      grupos.inicia(); orden.length=0;
      frustum.setFromProjectionMatrix(r.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
      // Aparta la silueta de todos antes de dar más detalle a los cercanos.
      let margen=594000;
      for(const p of gente) if(!p.oculto) {
        esfera.center.set(p.x,p.y+.892,p.z); esfera.radius=1.38;
        p.dist=frustum.intersectsSphere(esfera)?cam.position.distanceTo(esfera.center):Infinity;
        if(p.dist!==Infinity) margen-=p.aula?142:1260;
        if(p.dist!==Infinity||p.mano) orden.push(p);
      }
      orden.sort((a,b)=>a.dist-b.dist);
      contacto.opacity=nocturna?.658:.714;
      let cerca=0,media=0,puestos=0;listos.fill(0);
      for(const p of orden) {
        const {x,y,z,id,indice,dist,e,sx}=p;
        base.makeRotationY(p.r).scale(c.set(sx,e,e)).setPosition(x,y,z);
        if(dist===Infinity) { postura(p,t,base);continue; }
        const lod=nivel===2&&dist<10.5&&cerca++<7&&margen>=22500?2:
          dist<(nivel===2?26:17)&&media++<(nivel===2?19:10)&&margen>=6200?1:0;
        margen-=lod===2?22500:lod?6200:0;
        const aula=p.aula&&!lod, plantilla=aula?16:id, sinBolsa=!aula&&p.tipo==='sienta'&&[0,2,3,4,5,7].includes(id);
        const variante=(indice-exterior)%12;
        const filaPose=!p.aula?indice:aula?exterior+28+variante:exterior+puestos++;
        if(!aula||!listos[variante]) {
          const modeloPose=aula?gente[exterior+variante]:p;
          if(aula) listos[variante]=1;
          if(p.aula) paleta(modeloPose,filaPose);
          // Las dos componentes libres controlan el párpado y la mandíbula.
          const u=(filaPose*columnas+60)*4+3;
          const fase=t*(1.17+.61*p.estilo)+p.f;
          datos[u]=lod===2?1-suave(abs((fase%5.9)-3),.006,.167):0;
          datos[u+20]=lod===2&&p.tipo==='habla'?(.49+.44*cos(13.5*fase))*suave(sin(fase),-.6,.34):0;
          postura(modeloPose,t,base);
          for(let j=0;j<15;j++) huesos[j].toArray(datos,(filaPose*columnas+j*4)*4);
        }
        const m=grupos.pon((sinBolsa?'sentado':'persona')+plantilla+'-'+lod,aula?gente.length:n,()=>{
          const mesh=modelo(plantilla,lod,sinBolsa);
          mesh.setAttribute('fila',new T.InstancedBufferAttribute(new Float32Array(aula?gente.length:n),1));
          return mesh;
        },mat,base);
        const fila=m.geometry.attributes.fila;
        fila.setX(m.count-1,filaPose);
        if(!p.auto&&!aula&&dist<48) {
          if(dist<22) {
            sombra.makeScale(.88,.207,.79).setPosition(x,y+.005,z);
            grupos.pon('pisada',n*3,plano,contacto,sombra);
          }
          for(const s of lados) {
            c.set(s*.09,.002,.049).applyMatrix4(huesos[s<0?5:8]).applyMatrix4(base);
            const h=max(0,c.y-y),w=min(.36,.188+h*.64);
            sombra.makeRotationY(p.r).scale(origen.set(w,1-.88*suave(h,.002,.187),w*1.95)).setPosition(c.x,y+.007,c.z);
            grupos.pon('pisada',n*3,plano,contacto,sombra);
          }
        }
      }
      poses.needsUpdate=true; grupos.termina();
    }
  };
}
