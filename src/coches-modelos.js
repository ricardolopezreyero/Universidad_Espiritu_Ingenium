// RLR · secciones de carrocería y pasos de rueda. Ricardo López Reyero
import {Piel,P,piano,titanio,junta,grafito,lados,lista,mezcla as mix,sat,suave,curva} from './coches-malla.js';
import {cabina,interior} from './coches-cabina.js';
import {frentes,detalles} from './coches-detalle.js';
const {abs,max,min,sign,cos,sin,PI}=Math;

// Largo, ancho, alto, radio, ejes, cintura, bases y encuentros del vidrio con el techo, y tipo de rin.
export const fichas={
  suv:   [4.66,1.957,1.644,.396,1.48,-1.405,1.139,-1.912,-1.475,.413,1.156,0],
  hatch: [4.19,1.844,1.499,.356,1.344,-1.301,1.024,-1.738,-1.276,.428,1.226,2],
  sedan: [4.818,1.933,1.428,.352,1.506,-1.449,1.014,-1.628,-.923,.265,1.144,1],
  grande:[4.988,2.021,1.81,.428,1.555,-1.516,1.206,-2.109,-1.938,.578,1.25,4],
  pickup:[5.394,2.04,1.858,.427,1.713,-1.597,1.236,-1.019,-.966,.591,1.26,3],
  cupe:  [4.741,1.987,1.594,.39,1.47,-1.433,1.116,-1.777,-1.093,.315,1.112,0],
  van:   [4.874,1.965,1.888,.375,1.583,-1.575,1.111,-2.129,-2.033,.961,1.697,2],
  camion:[8.118,2.378,3.071,.463,2.542,-2.293,1.229,-3.793,-3.718,3.438,3.774,5]
};
export const MODELOS=Object.keys(fichas);

// Perfil de la chapa, desde el bajo negro hasta el quiebre del hombro.
const seccion=[[0,-.114],[.026,-.053],[.081,-.025],[.106,-.027],[.126,-.048],
  [.17,-.026],[.21,-.009],[.237,-.011],[.38,-.028],[.55,-.012],[.738,.002],
  [.798,0],[.811,.004],[.829,.005],[.882,-.003],[.956,-.033],[.99,-.057],[1,-.068]];
const nariz=[[0,-.111],[.024,-.031],[.06,-.015],[.1,-.021],[.136,-.06],
  [.246,-.047],[.364,-.014],[.42,-.014],[.553,-.036],[.767,-.013],
  [.83,-.007],[.919,0],[.971,-.006],[1,-.037]];
const popa=[[0,-.19],[.056,-.096],[.132,-.073],[.17,-.055],[.215,-.047],
  [.272,-.009],[.329,0],[.39,-.008],[.439,-.054],[.62,-.061],[.696,-.064],
  [.784,-.016],[.855,-.023],[.912,-.006],[.974,0],[1,-.016]];
const potencia=(x,t)=>sign(x)*abs(x)**t;

export function vehiculo(tipo,nivel) {
  const [L,W,H,R,zf,zt,B,A,at,dt,D]=fichas[tipo], w=W/2,l=L/2;
  const bus=tipo==='camion',van=tipo==='van',pickup=tipo==='pickup',grande=tipo==='grande',
    sedan=tipo==='sedan',cupe=tipo==='cupe',hatch=tipo==='hatch',suv=tipo==='suv',
    bajo=sedan||hatch, alto=grande||pickup, vertical=alto||van||bus;
  const fino=nivel===2, medio=nivel>0, n=(a,b,c)=>fino?a:medio?b:c;
  const f=new Piel(), g=medio?new Piel():f;
  const piso=bus?.295:sedan?.128:hatch?.151:van?.172:pickup?.251:grande?.232:.198;
  const hueco=R+(bus?.075:pickup?.072:grande?.055:bajo?.032:.042);
  const arco=hueco+(bus?.036:sedan?.019:hatch?.035:alto?.066:.059);
  const zN=l-(bus?.221:vertical?.292:bajo?.308:.332);
  const zS=-l+(bus?.21:van?.258:alto?.301:.328);
  const hombro=bus?0:alto?.035:van?.024:sedan?.062:.059;
  const musculo=z=>1-suave((min(abs(z-zf),abs(z-zt))-.071)/(bus?1.2:.898));
  const cintura=z=>B-hombro*z/l+(bus||pickup?0:.018*musculo(z))
    -(bus?.016:alto?.043:sedan?.127:van?.172:hatch?.092:.089)*suave((z-D+.092)/(zN-D+.092))
    -(bus||pickup?0:.023*suave((A-z)/max(.195,A-zS)));
  function costado(z,v,off=0) {
    const a=musculo(z),b=suave(max(0,(abs(z)-l+.78)/.5));
    const c=curva(seccion,v), barriga=bus?0:vertical?.55:1;
    const entra=.034*(1-a)*(1-suave((v-.68)/.25));
    const ancho=w+c*(bus?.23:vertical?.77:1)-b*(bus?.01:.023)
      -.012*(1-a)-barriga*(entra+.014*(1-a)*max(0,1-abs(v-.342)*7))
      -.011*max(0,-z/l)**3;
    const pliegue=bus?0:suave((min(z-zt,zf-z)-.467)/.593)*suave((v-.126)/.096)*(1-suave((v-.259)/.328));
    return [ancho+off,mix(piso,cintura(z),v)+pliegue*(.019-.055*z),z];
  }
  // El parámetro u recorre media facia. La tangente en u=1 es longitudinal.
  const esquina=u=>max(0,(u-.616)/.384);
  function cara(s,u,v,o=0) {
    const z=s>0?zN:zS, [x,y]=costado(z,v), k=esquina(u);
    const resalto=curva(s>0?nariz:popa,v);
    const dz=1-.244*u*u-.756*k*k*k, forma=u+.384*k*k*(1-k);
    const altura=(1-u*u)*v*(s>0?(alto?.011:-.018):.021);
    return [x*forma+o*k,y+altura,z+s*((l-abs(z)+resalto)*dz+o*(1-.78*k))];
  }
  const comba=(s,u)=> (s>0?bus?.054:.134:pickup||bus?.036:vertical?.067:.102)*(1-u*u);
  function tapa(s,u,t) {
    const base=s>0?D:A,z=s>0?zN:zS, fin=cara(s,u,1);
    const p=costado(mix(base,z,t),1);
    const x=p[0]*u+t*(fin[0]-u*costado(z,1)[0]);
    const y=p[1]+(1-u*u)*mix(.041,s>0?(alto?.011:-.018):.021,t);
    const nervio=max(0,1-abs(u-(.748-t*.178))/.165);
    const realce=s>0&&!bus?sin(PI*t)*(.032*nervio+.017*(1-u*u)):s<0&&sedan?.014*sin(t*PI)*(1-u*u):0;
    return [x,y+realce,mix(base+s*comba(s,u),fin[2],t)];
  }
  const tras=pickup?-.914:bus?zt+.21:sedan?-1.266:van?-1.469:grande?-1.346:zt+.165;
  const central=pickup?-.141:bus?-.29:van?.118:sedan?-.178:-.107;
  const delan=bus?zf-.59:min(zf-arco-.086,D-.162);
  const coche={tipo,f,g,L,W,H,R,zf,zt,B,A,at,dt,D,w,l,zN,zS,bus,van,pickup,grande,sedan,
    cupe,hatch,suv,bajo,alto,vertical,fino,medio,n,piso,hueco,arco,cintura,costado,cara,
    comba,tapa,tras,central,delan};
  costados(coche);
  paneles(coche);
  cabina(coche);
  frentes(coche);
  if(medio) detalles(coche);
  f.refleja();
  if(medio) g.refleja();
  if(medio) interior(coche);
  return [f.geo(),medio?g.geo():null];
}

function costados({f,zf,zt,w,l,zN,zS,piso,R,hueco,arco,bus,sedan,pickup,vertical,
  fino,medio,n,costado,cintura,tras,central,delan}) {
  const N=n(22,10,5), a=bus?.88:vertical?.747:sedan?.929:.826;
  const estaciones=[], cortes=[tras,central,delan];
  if(pickup)cortes.unshift(-1.068);
  const agrega=(z,h=piso)=>estaciones.push({z,h});
  agrega(zS); agrega(zN);
  if(medio) for(const k of fino?lista(13,t=>.031+.938*t):[.226,.46,.786]) agrega(mix(zt+arco,zf-arco,k));
  for(const eje of [zt,zf]) {
    const paso=(u,r)=>{
      const t=u*PI;
      return [eje-r*potencia(cos(t),a),R+r*potencia(max(0,sin(t)),a)];
    };
    // El mismo contorno recorta el metal, forma la ceja y vuelve al pozo oscuro.
    const arcos=r=>[[eje-r,piso],...lista(N,t=>paso(t,r)),[eje+r,piso]];
    const perfil=arcos(arco);
    for(const [z,y] of perfil) agrega(z,y);
    if(medio) {
      const borde=(c,secciones)=>{
        const filas=secciones.map(([r])=>arcos(r));
        f.paño(c,N+2,filas.length-1,(u,v,i,j)=>{
          const [z,y]=filas[j][i], [r,d,luz=1]=secciones[j];
          const p=costado(z,(y-piso)/(cintura(z)-piso));
          // abajo la ceja se mete con el estribo; si no, queda una punta suelta
          p[0]=d==null?p[0]:mix(p[0],max(w-(y<R?.05:.032),p[0]),suave((y-piso-.02)/.16))+d;
          return [...p,y<piso+.075?luz*.05:luz];
        });
      };
      const labio=sedan?P:[17,0x27282b];
      borde(labio,fino?[[arco,null,.88],[arco-.006,.007],[hueco+.012,.018],[hueco,.012,.84]]:
        [[arco,null],[hueco,.014]]);
      borde(junta,[[hueco,.012],[hueco,-.354,.29]]);
      f.red(junta,N+2,1,(u,v,i)=>[w-.33,mix(perfil[i][1],piso,v),perfil[i][0]]);
    }
  }
  if(fino) for(const z of cortes) {
    for(const [d,m,luz] of [[-.016,0,1],[-.0055,-.0002,.91],[-.0031,-.007,.014],[.0031,-.007,.014],[.0055,-.0002,.91],[.016,0,1]]) {
      const u=z+d, dz=min(abs(u-zf),abs(u-zt))/arco;
      estaciones.push({z:u,h:dz>=1?piso:R+arco*(1-dz**(2/a))**(a/2),m,luz,corte:z});
    }
  }
  if(fino) for(let i=estaciones.length-1;i>=0;i--) {
    const {z,corte}=estaciones[i];
    if(corte==null&&cortes.some(h=>abs(z-h)<.022)) estaciones.splice(i,1);
  }
  estaciones.sort((p,q)=>p.z-q.z || (abs(p.z-zt+arco)<.01||abs(p.z-zf+arco)<.01?1:-1)*(p.h-q.h));
  const filas=n(seccion.slice(3).map(p=>p[0]),[.106,.21,.38,.745,.824,.939,1],[0,.824,1]);
  function estacion(i,t) {
    const {z,h,m=0,luz=1}=estaciones[i];
    const v=max((h-piso)/(cintura(z)-piso),t);
    // Desplazar también las columnas vecinas para no invertir caras en la junta oblicua.
    const x=!fino?z:z-(pickup||bus?0:.091*suave((v-.71)/.29)*(1-suave(abs(z-tras)/.383)))
      +.027*(v-.65)*(1-suave(abs(z-central)/.39))
      +.019*sin(PI*v)*(1-suave(abs(z-delan)/.088));
    const p=costado(x,v,m*(1-suave((v-.988)/.012)));
    return [...p,luz*(v<.106?.76:1)];
  }
  const nZ=estaciones.length-1;
  f.paño(P,nZ,filas.length-1,(_,v,i,j)=>estacion(i,filas[j]),true);
  if(medio) {
    const negro=n([0,.026,.081,.106],[0,.106]);
    f.paño(grafito,nZ,negro.length-1,(_,v,i,j)=>estacion(i,negro[j]),true);
    if(fino) {
      const canto=(u,v)=>costado(mix(zt+arco+.05,zf-arco-.08,u),
        .075+.019*u+.017*v+.025*(1-u)**6,.0035);
      f.paño(titanio,12,1,canto,true);
    }
    f.red(junta,nZ,1,(u,v,i)=>{
      const [x,,z]=costado(estaciones[i].z,0);
      return [v?0:min(x,w-.347),piso,z];
    });
  }
}

function paneles({f,medio,fino,n,pickup,cara,tapa}) {
  for(const s of lados) {
    const delante=s>0;
    const divisiones=n(16,9,5);
    const bandas=(tabla,c)=>{
      f.paño(c,divisiones,tabla.length-1,(u,v,i,j)=>cara(s,u,tabla[j]),!delante);
    };
    if(medio) {
      const vs=delante?nariz:popa, ind=4;
      bandas(fino?vs.slice(0,ind+1).map(k=>k[0]):[0,vs[ind][0]],grafito);
      bandas(fino?vs.slice(ind).map(k=>k[0]):[vs[ind][0],.33,.66,.913,1],P);
    } else bandas([0,.82,1],P);
    if(!delante&&pickup)continue;
    const fila=n([0,.125,.25,.375,.432,.5,.554,.584,.625,.663,.701,.727,.75,.806,.847,.864,.875,.9375,1],
      [0,.31,.527,.691,.857,1],[0,.51,1]);
    const V=n(delante?11:6,delante?4:2,1);
    // Canal embutido entre cofre y salpicadera.
    if(delante&&fino) fila.splice(15,0,.851,.854,.86,.863);
    f.paño(P,fila.length-1,V,(u,t,i)=>{
      const p=tapa(s,fila[i],t);
      if(delante&&fino&&(fila[i]===.854||fila[i]===.86)) {p[1]-=t&&t<1?.006:0;p.push(.01);}
      return p;
    },delante);
  }
}
