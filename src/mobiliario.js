// RLR · canastas, bancas, juegos, faroles y equipos. Ricardo López Reyero
import * as T from 'three';
import { TIPO } from './lote.js';
const _RLR = 'Ricardo López Reyero';

const PI = Math.PI, TAU = 2 * PI, rad = PI / 180;
const acero = 0x505659, negro = 0x272c30, blanco = 0xe4e3da;
const inox = 0xa5abad, madera = 0x986d48, cafe = 0x60463b;
const azul = 0x28558a, goma = 0x25282a;
const V = (x, y, z) => new T.Vector3(x, y, z);
const arriba = V(0, 1, 0);
const lados = [-1, 1];

// Coordenadas locales; todas las piezas terminan en el lote.
function taller(L, x, z, ry = 0, y = 0) {
  const c = Math.cos(ry), s = Math.sin(ry), bajo = L.nivel === 1;
  const pos = (a, b, d) => [x + c*a + s*d, y+b, z-s*a+c*d];
  function geo(g, col, a=0, b=0, d=0, rx=0, rz=0, giro=0) {
    if (rx || rz || giro) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,giro,rz,'YXZ')));
    L.mete(g,col,...pos(a,b,d),ry);
  }
  function caja(w,h,f,col,a,b,d,rx=0,rz=0,giro=0) {
    geo(new T.BoxGeometry(w,h,f),col,a,b,d,rx,rz,giro);
  }
  function cil(r,h,col,a,b,d,r2=r,n=8,rx=0) {
    geo(new T.CylinderGeometry(r,r2,h,bajo ? Math.max(5,Math.ceil(n*.65)) : n),col,a,b,d,rx);
  }
  function tubo(p,q,r,col,n=6,r2=r) {
    const A=V(...p), B=V(...q), v=B.clone().sub(A), h=v.length();
    if (h < 1e-6) return;
    const g=new T.CylinderGeometry(r2,r,h,bajo?4:n,1,true);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(arriba,v.normalize()));
    geo(g,col,...A.lerp(B,.5).toArray());
  }
  function linea(P,r,col,n=6) {
    for(let i=1;i<P.length;i++) tubo(P[i-1],P[i],r,col,n);
  }
  function aro(r,t,col,a,b,d,rx=0,giro=0,n=20) {
    geo(new T.TorusGeometry(r,t,bajo?3:5,bajo?Math.ceil(n*.65):n),col,a,b,d,rx,0,giro);
  }
  function caras(P,I,col) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(P.flat(),3));
    g.setIndex(I); g.computeVertexNormals(); geo(g,col);
  }
  function lamina(a,b,c,d,col) { caras([a,b,c,d],[0,1,2,0,2,3,2,1,0,3,2,0],col); }
  const de = t => L.de(t);
  de(TIPO.METAL);
  return {geo,caja,cil,tubo,linea,aro,caras,lamina,de,pos,bajo};
}

// Perfil elíptico por secciones [altura, radio X, radio Z, desplazamiento Z].
function perfil(filas,n=10) {
  const p=[], idx=[];
  for (const [h,a,b,d=0] of filas)
    for(let i=0;i<n;i++) { const u=i*TAU/n; p.push(a*Math.cos(u),h,d+b*Math.sin(u)); }
  for(let j=1;j<filas.length;j++) for(let i=0;i<n;i++) {
    const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;
    idx.push(a,a+n,b,b,a+n,b+n);
  }
  const k=(filas.length-1)*n;
  for(let i=1;i<n-1;i++) idx.push(0,i,i+1,k,k+i+1,k+i);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setIndex(idx);
  g.computeVertexNormals(); return g;
}

export function tablero(L,x,z,s,movil,y=.1) {
  const {caja:B,cil:C,tubo:Tt,linea:P,aro:R,de,bajo}=taller(L,x,z,s<0?PI:0,y);
  const marco=0x777e80, rojo=0xbc4929, red=0xc7c9c2;
  if(movil) {
    B(1.05,.32,1.65,0x39434a,0,.24,-1.38);
    B(.98,.07,1.54,0x596268,0,.435,-1.38);
    for(const a of lados) for(const d of [-1.98,-.76])
      Tt([a*.43,.105,d],[a*.53,.105,d],.105,goma,9);
    Tt([0,.35,-1.45],[0,3.45,-.34],.095,marco,8);
    Tt([0,.42,-1.43],[0,1.98,-.87],.155,0x354e67,8);
    for(const a of lados) Tt([a*.4,.38,-1.98],[0,2.36,-.72],.035,marco);
  } else {
    P([[0,0,-1.22],[0,2.82,-1.22],[0,3.13,-1.17],[0,3.34,-1.02],[0,3.44,-.8],[0,3.44,-.08]],.084,marco,8);
    C(.135,.15,acero,0,.075,-1.22);
    for(const a of lados) {
      P([[a*1.5,0,-.11],[a*1.5,2.1,-.11],[a*1.5,2.1,-.83],[a*1.5,.04,-1.08],[a*1.5,.04,-.11]],.038,blanco);
      for(let i=1;i<8;i++) Tt([a*1.5,i*.26,-.11],[a*1.5,i*.26,-1.08+i*.031],.005,red,4);
    }
    Tt([-1.5,2.1,-.11],[1.5,2.1,-.11],.043,blanco);
    Tt([-1.5,2.1,-.83],[1.5,2.1,-.83],.025,marco);
    const n=bajo?10:18;
    for(let i=0;i<=n;i++) { const a=3*i/n-1.5;
      P([[a,.04,-1.08],[a,2.1,-.83],[a,2.1,-.11]],.005,red,4); }
    for(let i=1;i<=n*.7;i++) { const h=i*2.1/Math.ceil(n*.7);
      Tt([-1.5,h,-1.08+h*.119],[1.5,h,-1.08+h*.119],.005,red,4); }
  }
  for(const a of lados) Tt([0,3.43,-.55],[a*.61,3.47,-.065],.034,marco);
  de(TIPO.LISO); B(1.8,1.05,.044,0xdce3e1,0,3.425,-.022);
  for(const a of lados) {
    B(.045,1.07,.062,marco,a*.88,3.425,-.02);
    B(1.8,.042,.062,marco,0,3.425+a*.51,-.02);
    B(.035,.45,.009,0x995444,a*.295,3.275,.006);
    B(.625,.035,.009,0x995444,0,3.275+a*.225,.006);
  }
  de(TIPO.METAL); B(.17,.15,.15,rojo,0,3,.081);
  for(const a of lados) Tt([a*.055,2.95,.08],[a*.13,3.048,.2],.012,rojo);
  R(.225,.012,rojo,0,3.05,.38,PI/2,0,28);
  const n=bajo?8:12;
  for(let i=0;i<n;i++) for(const a of lados) {
    const u=i*TAU/n,v=u+a*PI/n;
    P([[.22*Math.cos(u),3.04,.38+.22*Math.sin(u)],[.145*Math.cos(v),2.83,.38+.145*Math.sin(v)],[.12*Math.cos(u),2.64,.38+.12*Math.sin(u)]],.0045,blanco,4);
  }
  R(.12,.005,blanco,0,2.64,.38,PI/2,0,12);
}

export function banca(L,x,z,ry=0,y=0) {
  const {caja:B,linea:P,tubo:F,de}=taller(L,x,z,ry,y);
  for(const a of lados) {
    const u=a*.76;
    P([[u,.035,.235],[u,.395,.15],[u,.405,-.18],[u,.035,-.24]],.034,negro);
    P([[u,.39,.225],[u,.39,-.205],[u,.895,-.31]],.028,negro);
    P([[u,.41,.175],[u,.63,.145],[u,.655,-.24]],.021,negro);
    for(const d of [-.23,.23]) B(.105,.035,.12,negro,u,.018,d);
  }
  F([-.78,.29,0],[.78,.29,0],.024,acero);
  de(TIPO.MADERA);
  for(let i=0;i<4;i++) B(2,.042,.104,[0x946846,0xa07851,0x916445,0x996e4b][i],0,.44,-.171+i*.114);
  for(let i=0;i<3;i++) B(2,.11,.039,i===1?0x906343:madera,0,.57+i*.128,-.22-i*.026,-.2);
}

export function mesaPicnic(L,x,z,ry=0,y=0) {
  const {caja:B,de}=taller(L,x,z,ry,y);
  de(TIPO.CONCRETO);
  for(const a of lados) {
    B(.17,.105,1.56,0xc8c7bf,a*.68,.065,0);
    B(.145,.29,1.37,blanco,a*.68,.245,0);
    B(.16,.32,.57,0xd9d9d1,a*.68,.52,0);
    B(1.94,.095,.305,blanco,0,.427,a*.64);
    B(1.93,.014,.285,0xd6d5cc,0,.48,a*.64);
  }
  B(2,.105,.78,blanco,0,.703,0);
  de(TIPO.LISO); B(1.975,.019,.758,0x9e5149,0,.764,0);
}

export function techito(L,x,z,w,d,ry=0,y=0) {
  const {caja:B,de,bajo}=taller(L,x,z,ry,y), a=.065, h=2.85;
  const n=Math.max(1,Math.ceil((w-.5)/4.5));
  for(let i=0;i<=n;i++) {
    const u=(w-.52)*(i/n-.5);
    for(const k of lados) { const v=k*(d/2-.25),H=h-v*Math.tan(a);
      B(.087,H,.087,cafe,u,H/2,v); B(.18,.055,.18,acero,u,.028,v); }
    B(.068,.135,d-.12,cafe,u,h,0,a);
  }
  for(const k of [-1,0,1]) {const v=k*(d/2-.1); B(w,.1,.065,cafe,0,h+.08-v*Math.tan(a),v);}
  de(TIPO.PANEL); B(w,.068,d/Math.cos(a),0xb8aca0,0,h+.164,0,a);
  de(TIPO.METAL);
  for(const k of lados) B(w,.12,.045,0x755548,0,h+.146-k*d*.5*Math.tan(a),k*d*.5);
  if(!bajo) for(let u=-w/2+.45;u<w/2;u+=.45) B(.018,.021,d,0xa2978c,u,h+.204,0,a);
}

export function juegos(L,x,z,ry=0,y=0) {
  const {caja:B,tubo:F,linea:P,lamina:D,de,bajo}=taller(L,x,z,ry,y);
  const m=0x48535b, p=0xb38a60, r=0x8b493c;
  for(const a of lados) for(const b of lados) B(.103,2.69,.103,m,a*.61,1.345,b*.59);
  de(TIPO.MADERA); B(1.32,.115,1.28,0x866344,0,1.32,0);
  for(let i=0;i<8;i++) for(const a of lados)
    B(.141,.72,.038,i%3===0?0xa67e55:p,(i-3.5)*.149,1.765,a*.59);
  for(const a of lados) {
    B(1.31,.075,.076,m,0,2.16,a*.59);
    D([0,3.12,-.78],[a*.82,2.65,-.78],[a*.82,2.65,.78],[0,3.12,.78],r);
    B(.065,.09,1.59,0x69423a,a*.81,2.65,0);
  }
  de(TIPO.METAL);
  for(const a of lados) F([.61,1.36,a*.37],[1.52,.04,a*.37],.038,m);
  for(let i=0;i<6;i++) B(.12,.055,.75,0x997653,.7+i*.14,1.21-i*.202,0,0,.98);
  const N=bajo?9:16, slide=t=>[-.54-2.8*t,1.39-1.21*(.5-.5*Math.cos(PI*t))+.065*Math.sin(4*PI*t)];
  de(TIPO.LISO);
  for(let i=0;i<N;i++) {
    const [u,h]=slide(i/N),[v,k]=slide((i+1)/N);
    D([u,h,-.34],[v,k,-.34],[v,k,.34],[u,h,.34],azul);
    for(const a of lados) {
      D([u,h,a*.34],[v,k,a*.34],[v,k+.155,a*.37],[u,h+.155,a*.37],0x234878);
      F([u,h+.15,a*.37],[v,k+.15,a*.37],.035,azul);
    }
  }
  de(TIPO.METAL); F([.53,2.43,.59],[3.34,2.43,.59],.06,m);
  for(const a of lados) F([3.15,2.44,.59],[3.32,.025,.59+a*1.05],.048,m);
  F([3.25,1.05,-.015],[3.25,1.05,1.195],.025,m);
  for(const u of [1.35,2.48]) {
    for(const a of lados) P([[u+a*.26,2.42,.59],[u+a*.22,.53,.59]],.009,inox,4);
    B(.47,.052,.22,0xd4a339,u,.51,.59);
  }
}

export function pingpong(L,x,z,ry=0,y=0) {
  const {caja:B,tubo:F,aro:R,de}=taller(L,x,z,ry,y);
  for(const a of lados) {
    B(1.525,.046,1.367,0x285374,0,.737,a*.6865);
    B(.02,.004,2.74,blanco,a*.751,.762,0); B(1.525,.004,.02,blanco,0,.762,a*1.36);
    B(.036,.06,2.65,negro,a*.72,.685,0);
    for(const b of lados) {
      B(.046,.62,.046,acero,a*.605,.375,b*.955);
      R(.042,.015,goma,a*.605,.056,b*.955,0,PI/2,10);
      F([a*.605,.22,b*.955],[a*.605,.69,b*.35],.016,acero);
    }
    B(1.23,.035,.035,acero,0,.235,a*.955);
    B(.018,.195,.02,negro,a*.86,.817,0);
  }
  B(.006,.004,2.74,blanco,0,.762,0);
  de(TIPO.LISO); B(1.73,.145,.007,0x434e53,0,.836,0); B(1.74,.012,.01,blanco,0,.912,0);
}

export function bici(L,x,z,ry=0,y=0,color=0x536c76) {
  const {tubo:F,linea:P,aro:R,geo:G,bajo}=taller(L,x,z,ry,y);
  for(const a of lados) {
    R(.325,.023,goma,0,.35,a*.536,0,PI/2,24);
    R(.3,.009,inox,0,.35,a*.536,0,PI/2,20);
    const n=bajo?3:6;
    for(let i=0;i<n;i++) {const u=i*PI/n,b=.3*Math.cos(u),d=.3*Math.sin(u);
      F([0,.35-b,a*.536-d],[0,.35+b,a*.536+d],.003,inox,3);}
    F([-.067,.35,a*.536],[.067,.35,a*.536],.018,acero);
  }
  const A=[0,.315,-.075],B=[0,.815,-.23],C=[0,.79,.355];
  P([A,B,C,[0,.655,.405],A],.021,color);
  for(const a of lados) {
    P([A,[a*.046,.35,-.536],B],.012,color);
    F([a*.042,.35,.536],[0,.68,.4],.014,color);
  }
  P([C,[0,.975,.305],[0,1.025,.385]],.014,inox);
  F([-.285,1.025,.385],[.285,1.025,.385],.016,negro);
  F(B,[0,.942,-.265],.017,inox);
  G(perfil([[-.025,.066,.095],[.01,.085,.135],[.027,.06,.105]],8),goma,0,.95,-.265);
  R(.084,.012,acero,.052,.315,-.075,0,PI/2,12);
  F([-.1,.315,-.075],[.1,.315,-.075],.014,acero);
}

export function ciclopuerto(L,x,z,n,ry=0,y=0) {
  const {linea:P,tubo:F}=taller(L,x,z,ry,y),w=n*.63;
  for(const a of lados) F([-w/2,.045,a*.27],[w/2,.045,a*.27],.029,acero);
  for(let i=0;i<=n;i++) { const u=i*.63-w/2;
    P([[u,.04,-.27],[u,.69,-.27],[u,.78,-.18],[u,.78,.18],[u,.69,.27],[u,.04,.27]],.026,inox); }
}

export function farol(L,x,z,ry=0,y=0,alto=4.4) {
  const {cil:C,linea:P,caja:B,pos}=taller(L,x,z,ry,y);
  C(.105,.31,acero,0,.155,0,.14); C(.046,alto-.25,0x454c50,0,(alto+.25)/2,0,.08);
  P([[0,alto-.28,0],[0,alto-.04,.15],[0,alto,.54]],.033,acero);
  B(.275,.095,.55,0x45494b,0,alto,.66); B(.23,.025,.44,0xe8e5d5,0,alto-.058,.67);
  return pos(0,alto-.075,.67);
}

export function reflector(L,x,z,ry=0,y=0,alto=7) {
  const {cil:C,caja:B,pos}=taller(L,x,z,ry,y);
  C(.14,.34,acero,0,.17,0,.18); C(.065,alto-.15,acero,0,(alto+.15)/2,0,.113,10);
  B(1.26,.08,.085,negro,0,alto-.14,0);
  for(const a of lados) {
    B(.52,.37,.125,0x363e41,a*.325,alto,.1,.58);
    B(.46,.31,.017,0xdce0d9,a*.325,alto-.04,.161,.58);
    for(let i=-1;i<=1;i++) B(.012,.31,.07,negro,a*.325+i*.13,alto+.045,.023,.58);
  }
  return pos(0,alto-.06,.19);
}

export function bote(L,x,z,y=0) {
  const {cil:C,caja:B,de}=taller(L,x,z,0,y);
  for(const a of lados) {
    const u=a*.265,c=a<0?0x37695d:0x365c77;
    C(.224,.7,c,u,.38,0,.19,12); C(.235,.075,negro,u,.758,0,.235,12);
    C(.155,.009,0x171d1e,u,.8,0,.155,12); B(.135,.15,.012,0xbac5bc,u,.5,.216);
  }
  B(1.02,.058,.46,acero,0,.03,0);
}

export function clima(L,x,z,ry=0,y=0,tipo='paquete') {
  const {caja:B,cil:C,aro:R,tubo:F,bajo}=taller(L,x,z,ry,y);
  const mini=tipo==='mini',w=mini?.85:2,d=mini?.3:1.4,h=mini?.65:1.2;
  for(const a of lados) B(.083,.095,d+.07,acero,a*w*.35,.048,0);
  B(w,h-.12,d,0xc9c9bf,0,h/2+.04,0); B(w+.024,.034,d+.025,0xe1dfd5,0,h-.017,0);
  const r=mini?.245:.45,u=mini?-.105:-.32,H=mini?.36:h+.013,Z=mini?.158:0;
  C(r,.019,0x343b3b,u,H,Z,r,18,mini?PI/2:0);
  for(let i=0;i<5;i++) {
    const a=i*TAU/5,v=r*.49*Math.cos(a),q=r*.49*Math.sin(a);
    if(mini) B(r*.79,r*.23,.012,0x737d7d,u+v,H+q,Z+.014,0,a+.28);
    else B(r*.79,.016,r*.23,0x747e7b,u+v,H+.014,q,0,0,-a-.28);
  }
  for(const k of [.38,.68,1]) R(r*k,.008,inox,u,H+(mini?0:.035),Z+(mini?.032:0),mini?0:PI/2,0,20);
  C(r*.17,.05,inox,u,H+(mini?0:.025),Z+(mini?.025:0),r*.17,10,mini?PI/2:0);
  const n=bajo?6:11;
  for(let i=0;i<n;i++) B(mini?.195:1.22,.022,.029,0x777f7d,mini?.295:-.26,.17+i*(h-.31)/n,d/2+.01);
  if(!mini) {
    B(.54,.7,.38,0xa0a59f,.62,.48,-.83); B(.62,.36,.56,0xb6b9b2,.62,.22,-1.04);
    B(.017,.86,.008,acero,.48,.58,.706);
  } else F([.36,.24,-.1],[.51,.07,-.21],.025,0xaca18b);
}

export function solar(L,x,z,ry=0,y=0) {
  const {caja:B,tubo:F,de,bajo}=taller(L,x,z,ry,y);
  const a=15*rad,c=Math.cos(a),s=Math.sin(a),h=.43;
  const panel=(w,t,d,col,u,v,b)=>B(w,t,d,col,u,h-v*s+b*c,v*c+b*s,a);
  for(const k of lados) {
    B(.075,.065,1.92,acero,k*.415,.04,0);
    for(const j of lados) F([k*.415,.065,j*.86],[k*.415,h-j*.86*s-.026,j*.86*c],.022,inox);
  }
  panel(1.13,.048,2.2,inox,0,0,0);
  de(TIPO.LISO); panel(1.092,.009,2.16,0x20354b,0,0,.027);
  const plata=0x788797;
  for(let i=1;i<6;i++) panel(.004,.002,2.16,plata,(i-3)*.182,0,.033);
  for(let i=1;i<12;i++) panel(1.092,.002,i===6?.013:.004,plata,0,(i-6)*.18,.033);
  if(!bajo) for(const k of lados) panel(.009,.003,2.16,0xabb2b6,k*.548,0,.033);
}

export function sombrilla(L,x,z,y=0,color=0xb35b47) {
  const {cil:C,tubo:F,linea:P,caras:D,geo:G,de,bajo}=taller(L,x,z,0,y);
  C(.025,2.57,inox,0,1.285,0,.032,10);
  C(.27,.065,acero,0,.033,0,.31,12);
  C(.075,.68,acero,0,.38,0,.095);
  C(.57,.052,0xd7d4c7,0,.744,0,.565,20);
  C(.54,.025,acero,0,.706,0,.54,16);
  const punto=(a,r,h)=>[r*Math.cos(a),h,r*Math.sin(a)];
  const tono=new T.Color(color).multiplyScalar(.86);
  for(let i=0;i<8;i++) {
    const a=i*PI/4,b=a+PI/4,m=(a+b)/2;
    const p=punto(a,1.37,2.09),q=punto(b,1.37,2.09),v=punto(m,1.28,2.035);
    de(TIPO.LISO);
    D([[0,2.56,0],p,q,v],[0,2,1,1,2,3,0,1,2,1,3,2],i%2?tono:color);
    de(TIPO.METAL); F([0,2.535,0],p,.011,inox,4);
    if(!bajo) F([0,2.08,0],punto(a,.68,2.31),.009,inox,4);
  }
  C(.045,.07,acero,0,2.58,0);
  for(let i=0;i<4;i++) {
    const a=i*PI/2,s=Math.sin(a),c=Math.cos(a);
    const {caja:B,linea:Q,tubo:H,de:M}=taller(L,x+s*.91,z+c*.91,a+PI,y);
    for(const k of lados) {
      Q([[k*.195,.015,.21],[k*.19,.438,.16],[k*.19,.438,-.17],[k*.215,.015,-.24]],.016,acero);
      H([k*.19,.42,-.17],[k*.19,.84,-.255],.016,acero);
    }
    M(TIPO.LISO); B(.445,.039,.41,0xc1bfb3,0,.46,0);
    B(.445,.185,.032,0xd2cfc1,0,.733,-.22,-.2);
  }
}

export function maceta(L,x,z,y=0,color=0xa9a69b,ancho=1.1) {
  const {caja:B,de}=taller(L,x,z,0,y),w=ancho,d=w*.59,h=Math.min(.65,w*.48);
  const t=Math.min(.065,w*.09);
  de(TIPO.CONCRETO);
  B(w-.065,.075,d-.065,0x77776f,0,.038,0);
  B(w,h-.145,d,color,0,(h-.145)/2+.07,0);
  for(const k of lados) {
    B(w,.087,t,color,0,h-.0435,k*(d-t)/2);
    B(t,.087,d-2*t,color,k*(w-t)/2,h-.0435,0);
  }
  de(TIPO.TIERRA); B(w-2*t,.025,d-2*t,0x514136,0,h-.061,0);
}

export function tinaco(L,x,z,y=0,color=0x303536) {
  const {geo:G,cil:C,aro:R,linea:P,de,bajo}=taller(L,x,z,0,y);
  de(TIPO.CONCRETO); C(.62,.105,0x93938b,0,.0525,0,.64,16);
  de(TIPO.LISO);
  G(perfil([[.105,.48,.48],[.15,.555,.555],[.25,.575,.575],
    [1.085,.575,.575],[1.19,.55,.55],[1.32,.38,.38],[1.35,.245,.245]],bajo?12:20),color);
  const oscuro=new T.Color(color).multiplyScalar(.78);
  for(const h of [.28,.65,1.025]) R(.573,.017,oscuro,0,h,0,PI/2,0,20);
  C(.26,.071,oscuro,0,1.375,0,.268,16);
  C(.215,.018,color,0,1.418,0,.215,16);
  P([[0,.23,.55],[0,.23,.685],[0,.076,.685],[.32,.076,.685]],.023,0xaca99b);
  C(.042,.063,acero,0,.268,.66);
}

export function cono(L,x,z,y=0) {
  const {caja:B,cil:C,de}=taller(L,x,z,0,y);
  de(TIPO.LISO); B(.37,.043,.37,goma,0,.022,0);
  C(.149,.052,0x41413b,0,.068,0,.171,10);
  const naranja=0xd5662c,radio=h=>.133-.101*(h-.085)/.675;
  const hs=[.085,.31,.408,.525,.612,.76];
  for(let i=1;i<hs.length;i++) {
    const a=hs[i-1],b=hs[i];
    C(radio(b),b-a,i%2?naranja:0xe4e1cf,0,(a+b)/2,0,radio(a),10);
  }
  C(.021,.004,0x633f30,0,.762,0);
}

export function reja(L,x1,z1,x2,z2,y=0,alto=2) {
  const dx=x2-x1,dz=z2-z1,w=Math.hypot(dx,dz);
  if(w<.001) return;
  const {caja:B,bajo}=taller(L,(x1+x2)/2,(z1+z2)/2,Math.atan2(-dz,dx),y);
  const n=Math.ceil(w/2.45),tramo=w/n,m=Math.max(1,Math.round(tramo/.12));
  const c=0x303435;
  for(const h of [.22,alto-.19]) B(w,.045,.038,c,0,h,0);
  for(let i=0;i<=n;i++) {
    const u=i*tramo-w/2;
    B(.069,alto+.035,.069,negro,u,(alto+.035)/2,0);
    if(!bajo) B(.082,.026,.082,acero,u,alto+.044,0);
    if(i<n) for(let j=1;j<m;j++) B(.021,alto-.07,.023,c,u+j*tramo/m,(alto+.07)/2,0);
  }
}

export function porton(L,x,z,ancho,alto,ry=0,y=0) {
  const {caja:B,de,bajo}=taller(L,x,z,ry,y),w=ancho,h=alto;
  de(TIPO.LAMINA); B(w-.09,h-.12,.038,0x34383a,0,h/2+.02,0);
  const n=Math.max(2,Math.round(w/(bajo?.19:.115)));
  for(let i=1;i<n;i++) B(.024,h-.135,.021,0x414548,w*(i/n-.5),h/2+.02,.026);
  de(TIPO.METAL);
  for(const k of lados) {
    B(.092,h,.105,negro,k*(w-.092)/2,h/2,0);
    B(w,.065,.086,negro,0,k<0?.065:h-.032,0);
    B(.044,h-.1,.078,negro,k*.024,h/2+.02,0);
  }
  B(.19,.065,.049,acero,.094,h*.48,.059);
}

export function parada(L,x,z,ry=0,y=0) {
  const {caja:B,cil:C,tubo:F,pos,de}=taller(L,x,z,ry,y);
  const marco=0x485254;
  for(const u of [-2.12,0,2.12]) {
    B(.082,2.49,.082,marco,u,1.245,-.615);
    B(.18,.055,.18,acero,u,.028,-.615);
    B(.075,.104,1.65,marco,u,2.46,.075,.055);
    F([u,2.005,-.615],[u,2.445,.19],.029,marco);
  }
  for(const k of lados) {
    B(4.52,.086,.068,marco,0,2.5-k*.041,k*.745+.075);
    B(4.25,.048,.048,marco,0,k<0?.27:2.28,-.615);
    de(TIPO.LISO); B(2.024,1.96,.016,0x98afb0,k*1.062,1.275,-.615);
    B(2.022,.044,.005,0xc2cfcb,k*1.062,1.325,-.603);
    de(TIPO.METAL);
  }
  de(TIPO.PANEL); B(4.6,.064,1.72,0xbabeb8,0,2.57,.075,.055);
  const [bx,,bz]=pos(-.38,0,-.23);
  banca(L,bx,bz,ry,y);
  de(TIPO.METAL); C(.034,2.34,inox,2.08,1.17,.66);
  B(.41,.49,.045,0x365874,2.08,2.16,.66);
  B(.315,.235,.012,blanco,2.08,2.19,.69);
  B(.24,.108,.01,0x46667b,2.08,2.216,.698);
  for(const k of lados) C(.034,.014,negro,2.08+k*.096,2.065,.697,.034,8,PI/2);
}

export function asta(L,x,z,y=0,alto=8) {
  const {cil:C,tubo:F,geo:G,de,bajo}=taller(L,x,z,0,y);
  de(TIPO.CONCRETO); C(.25,.18,0xaaa99f,0,.09,0,.32,12);
  de(TIPO.METAL); C(.028,alto-.16,inox,0,(alto+.16)/2,0,.072,10);
  C(.103,.14,acero,0,.244,0,.118,10);
  G(new T.SphereGeometry(.061,bajo?6:10,5),0xb39b66,0,alto+.045,0);
  F([.048,alto-.08,0],[.085,1.12,0],.005,0xc9c6b9,4);
  F([.055,1.08,0],[.12,1.24,0],.012,acero);
}

export function cuerpo() {
  const torso=perfil([[-.31,.163,.109],[-.245,.171,.112],[-.115,.137,.093],
    [.075,.166,.111,.008],[.195,.202,.112,.006],[.247,.21,.092],
    [.284,.137,.076],[.31,.069,.061]],10);
  const cabeza=perfil([[-.115,.049,.052,-.012],[-.084,.051,.055,-.012],
    [-.076,.057,.075,.023],[-.04,.076,.089,.013],[.023,.084,.096,.004],
    [.072,.077,.085],[.103,.055,.065],[.115,.026,.035]],10);
  const pelo=perfil([[-.057,.065,.039,-.054],[-.013,.084,.061,-.039],
    [.041,.089,.098,-.004],[.082,.08,.088,-.004],[.112,.058,.067],
    [.127,.025,.035]],10);
  const pierna=perfil([[-.86,.059,.129,.058],[-.834,.064,.134,.061],
    [-.801,.061,.118,.05],[-.768,.052,.065],[-.69,.047,.05,-.008],
    [-.553,.065,.075,-.016],[-.445,.058,.063,.006],[-.39,.063,.068,.014],
    [-.19,.081,.088,.004],[-.065,.091,.1],[0,.087,.099]],8);
  const brazo=perfil([[-.6,.021,.025,.078],[-.571,.033,.045,.072],
    [-.515,.033,.042,.063],[-.49,.027,.032,.054],[-.38,.042,.047,.023],
    [-.305,.044,.046,-.004],[-.26,.042,.044,-.012],[-.135,.055,.058,-.007],
    [-.058,.062,.066],[0,.051,.052]],8);
  const mochila=perfil([[-.206,.105,.054],[-.186,.146,.077],
    [-.128,.158,.092,-.009],[.092,.149,.085],[.168,.124,.069],
    [.206,.076,.048]],8);
  return {torso,cabeza,pelo,pierna,brazo,mochila};
}
