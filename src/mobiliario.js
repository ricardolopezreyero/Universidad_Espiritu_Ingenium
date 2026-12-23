// RLR · canastas, bancas, juegos, faroles y equipos. Ricardo López Reyero
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Lote, TIPO } from './lote.js';
const _RLR = 'Ricardo López Reyero';

const PI = Math.PI, TAU = 2 * PI, rad = PI / 180;
const acero = 0x505659, negro = 0x272c30, blanco = 0xe4e3da;
const inox = 0xa5abad, madera = 0x986d48, cafe = 0x60463b;
const azul = 0x28558a, goma = 0x25282a;
const V = (x, y, z) => new T.Vector3(x, y, z);
const arriba = V(0, 1, 0);
const lados = [-1, 1];
const moldes=new Map();

// Dos calidades por sector para los conjuntos que más geometría aportan.
export function agrupa(L) {
  if(L.nivel===2) L.zonas={};
}
function zona(L,pieza,x,z,...opciones) {
  if(!L.zonas) return L;
  const id=Math.floor((x+6)/22)+','+Math.floor((z+5)/22);
  const [cerca,lejos]=L.zonas[id]??=[new Lote(),new Lote(1)];
  pieza(lejos,x,z,...opciones);
  return cerca;
}

// Los herrajes se agrupan por sectores y solo se dibujan de cerca.
export function fino(L,x,z) {
  if (L.nivel===1) return null;
  const k=Math.floor(x/17)+':'+Math.floor(z/17);
  L.extras ??= {};
  return L.extras[k] ??= new Lote();
}
export function acabados(L,grupo,mat) {
  for (const [a,b] of Object.values(L.zonas||{})) {
    const m=a.malla(mat),l=b.malla(mat),niveles=new T.LOD();
    const cerca=new T.Group().add(m),lejos=new T.Group().add(l);
    acabados(a,cerca,mat);
    m.geometry.computeBoundingSphere();
    const {center,radius}=m.geometry.boundingSphere;
    for(const o of [cerca,lejos]) o.position.copy(center).negate();
    niveles.position.copy(center);
    niveles.addLevel(cerca,0);
    niveles.addLevel(lejos,31+radius,.08);
    l.userData.sinAO=true;
    grupo.add(niveles);
  }
  for (const extra of Object.values(L.extras || {})) {
    if(!extra.n) continue;
    const m=extra.malla(mat), lod=new T.LOD();
    m.geometry.computeBoundingSphere();
    const {center,radius}=m.geometry.boundingSphere;
    lod.position.copy(center);
    m.position.copy(center).negate();
    m.castShadow=false;
    m.userData.sinAO=true;
    lod.addLevel(new T.Group().add(m),0);
    lod.addLevel(new T.Group(),radius+26);
    grupo.add(lod);
  }
}

// Coordenadas locales. Todas las piezas terminan en el lote.
export function taller(L, x, z, ry = 0, y = 0) {
  const c = Math.cos(ry), s = Math.sin(ry), bajo = L.nivel === 1;
  const pos = (a, b, d) => [x + c*a + s*d, y+b, z-s*a+c*d];
  function geo(g, col, a=0, b=0, d=0, rx=0, rz=0, giro=0) {
    if (rx || rz || giro) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,giro,rz,'YXZ')));
    L.mete(g,col,...pos(a,b,d),ry);
  }
  function caja(w,h,f,col,a,b,d,rx=0,rz=0,giro=0) {
    if (!rx && !rz) L.caja(w,h,f,col,...pos(a,b,d),ry+giro);
    else geo(new T.BoxGeometry(w,h,f),col,a,b,d,rx,rz,giro);
  }
  function bisel(w,h,d,col,a,b,f,r=.006,rx=0,rz=0) {
    if(bajo) return caja(w,h,d,col,a,b,f,rx,rz);
    const k=[w,h,d,r].join();
    if(!moldes.has(k)) moldes.set(k,new RoundedBoxGeometry(w,h,d,1,r));
    L.mete(moldes.get(k),col,...pos(a,b,f),ry,rx,rz);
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
  // Chapa a una o dos caras, con oclusión pintada en los vértices.
  function cara(A,B,C,D,col,tono=[1,1,1,1],doble=false) {
    const p=[A,B,C,D].map(v=>pos(...v)), t=L.tinta(col);
    const n=V(...p[1]).sub(V(...p[0])).cross(V(...p[2]).sub(V(...p[0]))).normalize();
    L.cabe(doble?12:6);
    for(const v of doble?[1,-1]:[1]) {
      for(const i of v>0?[0,1,2,2,3,0]:[0,2,1,2,0,3]) {
        const q=tono[i];
        L.vert(...p[i],n.x*v,n.y*v,n.z*v,t[0]*q,t[1]*q,t[2]*q);
      }
    }
  }
  function lamina(a,b,c,d,col) { cara(a,b,c,d,col,undefined,true); }
  const de = t => L.de(t);
  de(TIPO.METAL);
  return {geo,caja,bisel,cil,tubo,linea,aro,caras,cara,lamina,de,pos,bajo};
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

// Superficies de cuerda con caída. Un solo dibujo para todas las redes de un lote.
function pano(L,pos,n,m,w,h,punto,hilo=.112) {
  const {p,uv,i}=L.red ??= {p:[],uv:[],i:[]};
  const base=p.length/3;
  for(let v=0;v<=m;v++) for(let u=0;u<=n;u++) {
    const a=u/n,b=v/m;
    p.push(...pos(...punto(a,b)));
    uv.push(a*Math.round(w/hilo),b*Math.round(h/hilo));
    if(u && v) {
      const j=base+v*(n+1)+u;
      i.push(j-n-2,j-n-1,j,j,j-1,j-n-2);
    }
  }
}

function vidrio(L,w,h,x,y,z,ry) {
  const M=new T.Matrix4().makeRotationY(ry);
  (L.acrilico??=[]).push(M.scale(V(w,h,1)).setPosition(x,y,z));
}

export function complementos(L,grupo) {
  const g=new T.BufferGeometry();
  if(L.red) {
    const {p,uv,i}=L.red;
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(i); g.computeVertexNormals();
    const t=document.createElement('canvas');
    t.width=t.height=64;
    const c=t.getContext('2d');
    c.fillStyle='#000'; c.fillRect(0,0,64,64);
    c.fillStyle='#fff';
    c.fillRect(0,30.6,64,2.8); c.fillRect(30.6,0,2.8,64);
    c.beginPath(); c.arc(32,32,3.63,0,TAU); c.fill();
    const tex=new T.CanvasTexture(t);
    tex.wrapS=tex.wrapT=T.RepeatWrapping; tex.anisotropy=4;
    const m=new T.MeshStandardMaterial({color:0xeeeadd,alphaMap:tex,
      side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.78});
    m.forceSinglePass=true;
    const red=new T.Mesh(g,m);
    red.receiveShadow=true; grupo.add(red);
  }
  if(L.acrilico) {
    const m=new T.MeshStandardMaterial({color:0x98bfc6,opacity:.32,transparent:true,
      depthWrite:false,side:T.DoubleSide,metalness:.23,roughness:.17,envMapIntensity:1.48});
    m.forceSinglePass=true;
    const im=new T.InstancedMesh(new T.PlaneGeometry(),m,L.acrilico.length);
    L.acrilico.forEach((v,i)=>im.setMatrixAt(i,v));
    grupo.add(im);
  }
}

export function tablero(L,x,z,s,movil,y=.1) {
  const ry=(s<0?PI:0)-.083;
  const {caja:B,bisel:E,cil:C,tubo:F,linea:P,aro:R,de,bajo,pos}=taller(L,x,z,ry,y);
  const marco=0x747a7a, rojo=0xd64d20, orilla=0xf2f0e9;
  if(movil) {
    E(1.05,.32,1.65,0x343c46,0,.24,-1.38,.045);
    E(.98,.07,1.54,0x596268,0,.435,-1.38,.021);
    for(const a of lados) for(const d of [-1.98,-.76]) {
      F([a*.43,.105,d],[a*.53,.105,d],.105,goma,9);
      F([a*.42,.105,d],[a*.54,.105,d],.046,acero,7);
    }
    F([0,.35,-1.45],[0,3.45,-.34],.095,marco,8);
    F([0,.42,-1.43],[0,1.98,-.87],.155,0x354e67,8);
    for(const a of lados) F([a*.4,.38,-1.98],[0,2.36,-.72],.035,marco);
    F([0,3.43,-.54],[0,3.43,-.07],.069,acero);
  } else {
    P([[0,0,-1.224],[0,2.82,-1.224],[0,3.13,-1.17],[0,3.34,-1.02],[0,3.44,-.8],[0,3.44,-.08]],.084,marco,10);
    C(.138,.112,acero,0,.056,-1.224);
    B(.384,.035,.363,marco,0,.018,-1.224);
    const u=(a,b)=>.03+2.058*b, sag=t=>Math.sin(t*PI);
    const fondo=(a,b)=>-1.08+.25*b-.087*sag(b)-.053*sag(a);
    for(const a of lados) {
      P([[a*1.5,0,-.11],[a*1.5,2.1,-.11],[a*1.5,2.1,-.83],[a*1.5,.04,-1.08],[a*1.5,.04,-.11]],.039,blanco,9);
      pano(L,pos,5,6,1,2.1,(v,b)=>[a*(1.5+.043*sag(v)*sag(b)),u(v,b),-.11+v*(fondo(0,b)+.11)]);
      F([a*1.5,1.6,-.11],[a*1.5,2.1,-.63],.019,marco);
      for(const v of [-.11,-.83]) C(.043,.079,blanco,a*1.5,2.1,v,.043,10);
      for(const b of [.245,.878,1.538]) C(.043,.132,0x344d5c,a*1.5,b,-.11);
    }
    F([-1.5,2.1,-.11],[1.5,2.1,-.11],.042,blanco,9);
    F([-1.5,2.1,-.83],[1.5,2.1,-.83],.025,marco);
    F([-1.5,.04,-1.08],[1.5,.04,-1.08],.028,blanco);
    pano(L,pos,12,9,3,2.1,(a,b)=>[3*a-1.5,u(a,b)-.017*sag(a),fondo(a,b)]);
    pano(L,pos,12,3,3,.73,(a,b)=>[3*a-1.5,2.09-.069*sag(a)*sag(b),-.11+b*(fondo(a,1)+.11)]);
  }
  vidrio(L,1.77,1.03,...pos(0,3.425,-.008),ry);
  for(const a of lados) {
    F([0,3.43,-.62],[a*.612,3.45,-.086],.032,marco);
    F([0,3.43,-.47],[a*.27,3.04,-.086],.021,marco);
    B(.043,1.07,.071,marco,a*.886,3.425,-.033);
    B(1.81,.04,.071,marco,0,3.425+a*.51,-.033);
    B(.046,1,.016,orilla,a*.841,3.425,.003);
    B(1.716,.045,.016,orilla,0,3.425+a*.465,.003);
    B(.041,.45,.014,orilla,a*.295,3.275,.005);
    B(.631,.041,.014,orilla,0,3.275+a*.225,.005);
    B(.075,.788,.078,acero,a*.607,3.375,-.067);
    if(!bajo) for(const h of [3.03,3.714]) C(.022,.081,inox,a*.61,h,-.01,.022,8,PI/2);
  }
  B(1.42,.071,.069,marco,0,3.425,-.105);
  de(TIPO.LISO); E(1.864,.085,.11,0x223448,0,2.92,-.029,.018);
  de(TIPO.METAL); B(.188,.161,.15,rojo,0,3,.081);
  for(const a of lados) F([a*.055,2.95,.08],[a*.13,3.048,.2],.012,rojo);
  R(.225,.011,rojo,0,3.05,.38,PI/2,0,32);
  const n=bajo?8:12;
  const punto=(k,j)=>{
    const a=(k+.5*(j%2))*TAU/n,r=[.222,.183,.156,.132,.134,.129][j];
    return [Math.cos(a)*r,3.041-j*.082,Math.sin(a)*r+.38+.009*j];
  };
  de(TIPO.LISO);
  for(let i=0;i<n;i++){
    if(!bajo) C(.011,.022,rojo,...punto(i,0));
    for(let j=0;j<5;j+=bajo?2:1) for(const a of [0,j%2?1:-1])
      F(punto(i,j),punto(i+a,Math.min(j+(bajo?2:1),5)),.0042,blanco,3);
  }
  R(.129,.0045,blanco,0,2.631,.425,PI/2,0,n);
}

export function banca(L,x,z,ry=0,y=0) {
  L=zona(L,banca,x,z,ry,y);
  const {caja:B,bisel:E,linea:P,tubo:F,de,bajo}=taller(L,x,z,ry,y);
  const D=!bajo&&taller(fino(L,x,z),x,z,ry,y);
  for(const a of lados) {
    const u=a*.76;
    P([[u,.035,.235],[u,.395,.15],[u,.405,-.18],[u,.035,-.24]],.034,negro);
    P([[u,.39,.225],[u,.39,-.205],[u,.895,-.31]],.028,negro);
    P([[u,.41,.175],[u,.63,.145],[u,.655,-.24]],.021,negro);
    for(const d of [-.23,.23]) {
      B(.14,.025,.112,negro,u,.013,d);
      if(D) D.cil(.013,.017,inox,u+a*.056,.034,d,.013,6);
    }
    if(D) {
      for(let i=0;i<4;i++) D.cil(.0094,.004,0x81796b,u,.462,-.171+i*.114);
      for(let i=0;i<3;i++) D.cil(.01,.009,inox,u,.57+i*.128,-.199-i*.026,.01,8,PI/2);
      for(const d of [.145,-.24]) D.cil(.023,.014,negro,u,.649,d);
    }
  }
  F([-.78,.29,0],[.78,.29,0],.024,acero);
  de(TIPO.MADERA);
  for(let i=0;i<4;i++) E(2,.042,.104,[0x946846,0xa07851,0x916445,0x996e4b][i],0,.44,-.171+i*.114);
  for(let i=0;i<3;i++) E(2,.11,.039,i===1?0x906343:madera,0,.57+i*.128,-.22-i*.026,.006,-.2);
}

export function mesaPicnic(L,x,z,ry=0,y=0) {
  L=zona(L,mesaPicnic,x,z,ry,y);
  const {bisel:E,caja:B,tubo:F,de,bajo}=taller(L,x,z,ry,y);
  const D=!bajo&&taller(fino(L,x,z),x,z,ry,y);
  // Bastidor de tubo pintado. Asiento a 45 cm y mesa a 76 cm.
  for(const s of lados) {
    const a=s*.688;
    B(.058,.058,1.54,acero,a,.381,0);
    B(.061,.048,.734,acero,a,.69,0);
    F([a,.378,0],[s*.247,.681,0],.021,acero);
    for(const k of lados) {
      B(.062,.822,.061,acero,a,.363,k*.404,-k*.601);
      B(.161,.026,.126,0x383d40,a,.014,k*.63);
      if (D) {
        D.cil(.015,.018,inox,a+s*.058,.034,k*.639,.015,6);
        D.tubo([a,.381,k*.387],[a+s*.047,.381,k*.387],.016,inox);
      }
    }
  }
  B(1.418,.051,.049,negro,0,.655,0);
  const tabla=(z,h,c)=>{
    de(TIPO.MADERA); E(1.94,.046,.137,c,0,h-.023,z,.007);
    if(D) for(const s of lados) {
      D.cil(.011,.004,0x847662,s*.688,h+.001,z,.011,8);
      D.caja(.012,.001,.003,negro,s*.688,h+.003,z);
    }
  };
  for(let i=0;i<5;i++) tabla((i-2)*.15,.76,[0x945534,0x9c6040,0x8a5134,0x9c623d,0x935b3b][i]);
  for(const s of lados) {
    tabla(s*.566,.45,0x8d5034);
    tabla(s*.716,.45,0x9f6040);
  }
}

export function techito(L,x,z,w,d,ry=0,y=0) {
  L=zona(L,techito,x,z,w,d,ry,y);
  const {caja:B,de,bajo}=taller(L,x,z,ry,y), a=.065, h=2.85;
  const n=Math.max(1,Math.ceil((w-.5)/4.5));
  for(let i=0;i<=n;i++) {
    const u=(w-.52)*(i/n-.5);
    for(const k of lados) { const v=k*(d/2-.25),H=h-v*Math.tan(a);
      B(.087,H,.087,cafe,u,H/2,v); B(.18,.055,.18,acero,u,.028,v);
      B(.094,.161,.094,0x433a32,u,.109,v);
      B(.058,.736,.058,cafe,u,H-.258,v-k*.253,k*.793);
      if(!bajo) {
        const D=taller(fino(L,x,z),x,z,ry,y);
        for(const s of lados) D.cil(.013,.015,inox,u+.064*s,.061,v+k*.06,.013,6);
        D.caja(.009,.247,.12,acero,u+.045,H-.1,v);
        for(const h of [.049,.168]) D.tubo([u-.054,H-h,v],[u+.054,H-h,v],.012,inox);
      }
    }
    B(.068,.135,d-.12,cafe,u,h,0,a);
  }
  for(const k of [-1,0,1]) {const v=k*(d/2-.1); B(w,.1,.065,cafe,0,h+.08-v*Math.tan(a),v);}
  de(TIPO.LAMINA); B(w,.068,d/Math.cos(a),0xb8aca0,0,h+.164,0,a);
  de(TIPO.METAL);
  for(const k of lados) {
    B(w,.12,.045,0x755548,0,h+.146-k*d*.5*Math.tan(a),k*d*.5);
    B(.055,.121,d+.042,cafe,k*w*.5,h+.146,0,a);
  }
  if(!bajo) for(let u=-w/2+.45;u<w/2;u+=.45) B(.018,.021,d,0xa2978c,u,h+.204,0,a);
}

export function juegos(L,x,z,ry=0,y=0) {
  L=zona(L,juegos,x,z,ry,y);
  const {caja:B,bisel:E,tubo:F,linea:P,cil:C,lamina:D,de,bajo}=taller(L,x,z,ry,y);
  const m=0x48535b, p=0xb38a60, r=0x8b493c;
  for(const a of lados) for(const b of lados) {
    E(.103,2.798,.103,m,a*.61,1.399,b*.59);
    C(.087,.124,negro,a*.61,.062,b*.59,.112);
    for(const h of [1.32,2.19,2.61]) C(.017,.033,inox,a*.61,h,b*.644,.017,6,PI/2);
    P([[a*.61,1.36,b*.421],[a*.61,1.82,b*.406],[a*.61,1.89,b*.505],[a*.61,1.89,b*.59]],.016,0xe0a442);
  }
  de(TIPO.MADERA); B(1.32,.115,1.28,0x866344,0,1.32,0);
  for(let i=0;i<8;i++) for(const a of lados)
    B(.141,.72,.038,i%3===0?0xa67e55:p,(i-3.5)*.149,1.765,a*.59);
  for(const a of lados) {
    B(1.31,.075,.076,m,0,2.16,a*.59);
    B(1.617,.094,.072,m,0,2.665,a*.618);
    if(a===1) B(.067,.056,1.59,0x673c32,0,3.106,0);
    D([0,3.12,-.78],[a*.82,2.65,-.78],[a*.82,2.65,.78],[0,3.12,.78],r);
    B(.065,.09,1.59,0x69423a,a*.81,2.65,0);
  }
  de(TIPO.METAL);
  for(const a of lados) F([.61,1.36,a*.37],[1.52,.04,a*.37],.038,m);
  for(let i=0;i<6;i++) E(.146,.051,.75,0x997653,.7+i*.14,1.21-i*.202,0);
  for(const a of lados) {
    P([[.61,1.97,a*.438],[.808,1.91,a*.438],[1.45,.941,a*.438],[1.45,.22,a*.378]],.023,m);
    F([-2.946,0,a*.211],[-2.946,.214,a*.211],.032,m);
  }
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
  for(const u of [1.936,2.689]) {
    for(const a of lados) {
      F([u+a*.26,2.42,.59],[u+a*.22,.53,.59],.009,inox,4);
      F([u+a*.263,2.43,.59],[u+a*.258,2.333,.59],.024,negro);
      F([u+a*.235,1.24,.59],[u+a*.22,.548,.59],.014,0xdda338);
    }
    E(.47,.052,.22,0xd4a339,u,.51,.59,.024);
  }
}

export function pingpong(L,x,z,ry=0,y=0) {
  const {caja:B,bisel:E,tubo:F,aro:R,de,pos,bajo}=taller(L,x,z,ry,y);
  for(const a of lados) {
    de(TIPO.LISO); E(1.525,.046,1.367,0x285374,0,.737,a*.6865,.005);
    B(1.513,.019,1.356,0x233a4a,0,.708,a*.6865);
    B(.02,.004,2.74,blanco,a*.751,.762,0); B(1.525,.004,.02,blanco,0,.762,a*1.36);
    de(TIPO.METAL); B(.036,.06,2.65,negro,a*.72,.685,0);
    for(const b of lados) {
      B(.046,.62,.046,acero,a*.605,.375,b*.955);
      R(.042,.015,goma,a*.605,.056,b*.955,0,PI/2,10);
      F([a*.541,.056,b*.955],[a*.667,.056,b*.955],.023,acero);
      B(.062,.087,.043,negro,a*.605,.109,b*.955);
      F([a*.605,.22,b*.955],[a*.605,.69,b*.35],.016,acero);
    }
    B(1.23,.035,.035,acero,0,.235,a*.955);
    B(.018,.195,.02,negro,a*.86,.817,0);
    B(.148,.037,.059,acero,a*.8,.712,0);
    B(.058,.16,.063,0x202530,a*.611,.615,a*.954);
    if(!bajo) {
      const D=taller(fino(L,x,z),x,z,ry,y);
      D.cil(.012,.135,inox,a*.767,.696,0);
      D.caja(.072,.012,.016,acero,a*.767,.635,0);
      D.caja(.029,.081,.038,negro,a*.857,.814,0);
      for(const b of lados) {
        D.caja(.016,.069,.108,negro,a*.757,.69,b*1.263);
        D.tubo([a*.58,.609,b*.955],[a*.659,.609,b*.955],.013,inox);
      }
    }
  }
  B(.006,.004,2.74,blanco,0,.762,0);
  de(TIPO.LISO);
  pano(L,pos,8,2,1.724,.151,(a,b)=>[(a-.5)*1.724,.764+.15*b-.005*Math.sin(PI*a),0],.012);
  for(let i=0;i<8;i++) {
    const p=j=>[(j-4)*.2155,.914-.005*Math.sin(PI*j/8),0];
    F(p(i),p(i+1),.006,blanco,4);
  }
}

export function bici(L,x,z,ry=0,y=0,color=0x536c76) {
  L=zona(L,bici,x,z,ry,y,color);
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
  for (const s of lados) {
    F([s*.179,1.025,.385],[s*.295,1.025,.385],.023,goma,8);
    F([s*.071,.315,-.075],[s*.089,.315+s*.148,-.075],.013,acero);
  }
  if(!bajo) {
    const D=taller(fino(L,x,z),x,z,ry,y);
    const h=.315;
    for(const s of lados){
      D.caja(.092,.025,.067,negro,s*.123,h+s*.148,-.075);
      D.caja(.071,.011,.008,0xd58b2a,s*.123,h+s*.148,-.039);
      D.tubo([.058,h+s*.082,-.075],[.057,.35+s*.038,-.536],.005,acero,4);
      D.tubo([s*.17,1.024,.39],[s*.253,1.016,.444],.01,inox,5);
      D.linea([[s*.169,1.024,.39],[s*.111,.843,.487],[s*.05,.791,.421],[s*.04,.658,.447]],.004,negro,4);
      for(let i=0;i<6;i++) {
        const a=(i+.5)*PI/6,b=.3*Math.cos(a),d=.3*Math.sin(a);
        D.tubo([0,.35-b,s*.536-d],[0,.35+b,s*.536+d],.002,inox,3);
      }
    }
    D.aro(.037,.007,acero,.058,.35,-.536,0,PI/2,10);
    D.caja(.054,.044,.024,0xc92f23,0,.877,-.288);
    D.tubo([0,.96,.296],[0,.96,.377],.018,acero);
    D.caja(.067,.04,.05,0xe1d3aa,0,.959,.378);
    for(const s of lados) {
      D.tubo([s*.294,1.025,.385],[s*.301,1.025,.385],.024,acero);
      D.caja(.012,.04,.073,0xc58229,0,.207,s*.697,.713*s);
    }
  }
}

export function ciclopuerto(L,x,z,n,ry=0,y=0) {
  L=zona(L,ciclopuerto,x,z,n,ry,y);
  const {linea:P,tubo:F,geo:G,bajo}=taller(L,x,z,ry,y),w=n*.63;
  for(const a of lados) F([-w/2,.045,a*.27],[w/2,.045,a*.27],.029,acero);
  for(let i=0;i<=n;i++) { const u=i*.63-w/2;
    if (bajo) P([[u,.04,-.27],[u,.69,-.27],[u,.78,-.18],[u,.78,.18],[u,.69,.27],[u,.04,.27]],.026,inox);
    else {
      F([u,.78,-.17],[u,.78,.17],.026,inox,8);
      for(const s of lados) {
        F([u,.04,s*.27],[u,.68,s*.27],.026,inox,8);
        G(new T.TorusGeometry(.1,.026,6,6,PI/2),inox,u,.68,s*.17,0,0,-s*PI/2);
      }
    }
  }
}

export function farol(L,x,z,ry=0,y=0,alto=4.4) {
  L=zona(L,farol,x,z,ry,y,alto);
  const {cil:C,linea:P,caja:B,bisel:E,pos,bajo}=taller(L,x,z,ry,y);
  C(.105,.31,acero,0,.155,0,.14); C(.046,alto-.25,0x454c50,0,(alto+.25)/2,0,.08);
  P([[0,alto-.28,0],[0,alto-.04,.15],[0,alto,.54]],.033,acero);
  E(.286,.096,.564,0x45494b,0,alto,.66,.024);
  E(.235,.026,.445,0xe8e5d5,0,alto-.059,.67,.011);
  C(.168,.045,0x5d6061,0,.032,0,.172,12);
  C(.108,.042,negro,0,.32,0);
  B(.083,.21,.025,0x343b3e,0,.683,.068);
  if(!bajo) {
    const D=taller(fino(L,x,z),x,z,ry,y);
    for(const s of lados) {
      for(const v of lados) D.cil(.017,.026,inox,s*.098,.066,v*.103,.017,6);
      D.caja(.194,.017,.021,acero,0,alto+.047,.64+s*.116);
    }
    D.cil(.017,.017,inox,0,.762,.082,.017,6,PI/2);
  }
  return pos(0,alto-.075,.67);
}

export function reflector(L,x,z,ry=0,y=0,alto=7) {
  const {cil:C,caja:B,bisel:E,tubo:F,pos,bajo}=taller(L,x,z,ry,y);
  C(.14,.34,acero,0,.17,0,.18); C(.065,alto-.15,acero,0,(alto+.15)/2,0,.113,10);
  B(1.26,.08,.085,negro,0,alto-.14,0);
  for(const a of lados) {
    E(.52,.37,.125,0x363e41,a*.325,alto,.1,.02,.58);
    B(.46,.31,.017,0xdce0d9,a*.325,alto-.04,.161,.58);
    for(let i=-1;i<=1;i++) B(.012,.31,.07,negro,a*.325+i*.13,alto+.045,.023,.58);
  }
    if(!bajo) {
      const d=taller(fino(L,x,z),x,z,ry,y);
      for(const u of [-.325,.325]) {
        for(const s of lados) {
          d.caja(.024,.21,.042,acero,u+s*.273,alto-.059,.08,.23);
          d.tubo([u+s*.246,alto,.096],[u+s*.31,alto,.096],.018,inox);
        }
        for(let i=-2;i<=2;i++) d.caja(.008,.291,.008,0x8d9190,u+i*.086,alto-.046,.174,.58);
        d.linea([[u,alto-.087,.016],[u*.65,alto-.274,-.08],[0,alto-.233,-.078]],.012,negro);
      }
    }
    C(.229,.093,0x918e83,0,.046,0,.246,10);
    for(const a of lados) for(const b of lados) C(.018,.071,inox,a*.135,.102,b*.135);
    return pos(0,alto-.046,.169);
}

export function bote(L,x,z,y=0) {
  L=zona(L,bote,x,z,y);
  const {cil:C,caja:B,bisel:E,aro:R,de,geo:G,bajo}=taller(L,x,z,0,y);
  E(1.08,.047,.535,acero,0,.029,0,.014);
  for(const a of lados) {
    const u=a*.265,c=a<0?0x396756:0x305772;
    C(.198,.067,negro,u,.077,0,.192,12);
    C(.22,.621,c,u,.411,0,.19,16);
    C(.232,.067,negro,u,.718,0,.229,16);
    C(.184,.018,0x12191b,u,.754,0,.18,16);
    R(.201,.039,c,u,.767,0,PI/2,0,20);
    E(.117,.129,.017,0xdfded4,u,.47,.207,.006);
    for(let j=0;j<3;j++) {
      const t=j*TAU/3;
      B(.055,.014,.009,c,u+.022*Math.sin(t),.47+.022*Math.cos(t),.218,0,-t);
      B(.019,.017,.01,c,u+.022*Math.sin(t)+.021*Math.cos(t),.47+.022*Math.cos(t)-.021*Math.sin(t),.218,0,-t+.65);
    }
    if(!bajo) {
      const D=taller(fino(L,x,z),x,z,0,y);
      for(let j=0;j<16;j++) {
        const t=(j+.5)*TAU/16;
        D.tubo([u+.19*Math.sin(t),.12,.19*Math.cos(t)],[u+.218*Math.sin(t),.689,.218*Math.cos(t)],.006,c,5);
      }
      D.aro(.199,.009,acero,u,.182,0,PI/2,0,18);
    }
  }
}

export function azotea(az,Z,C,prisma,acabado) {
  agrupa(Z);
  const manto=new Lote(Z.nivel);
  manto.mete(prisma(C,.3),0xcac7bc);
  az.add(manto.malla(acabado(true)));
  const lado=Math.sign(C.reduce((s,[x,z],i)=>s+x*C[(i+1)%C.length][1]-z*C[(i+1)%C.length][0],0));
  C.forEach(([x,z],i)=>{
    const [X,Y]=C[(i+1)%C.length], w=Math.hypot(X-x,Y-z);
    const {caja:B,cil:G,de}=taller(Z,(X+x)/2,(Y+z)/2,-Math.atan2(Y-z,X-x));
    de(TIPO.ESTUCO);
    B(w+.29,1,.26,0xd9d8d1,0,.75,0);
    de(TIPO.CONCRETO);
    B(w,.246,.091,0xaaa79e,0,.414,.153*lado);
    B(w,.08,.096,0xbeb8aa,0,.335,.22*lado,.61*lado);
    de(TIPO.METAL);
    B(w+.4,.041,.396,0xa4a9a5,0,1.268,0);
    for (const s of [-1,1]) B(w+.38,.072,.016,0x787d7a,0,1.241,s*.186);
    for(let u=1;u<w;u+=2.37) B(.036,.017,.403,0x868985,u-w/2,1.294,0);
    if(w>9) for(const s of [-1,1]) {
      const a=(w*.5-1.18)*s,d=.383*lado;
      B(.364,.023,.341,0x8a8477,a,.311,d);
      G(.142,.034,0x515450,a,.33,d);
      for(let b=-2;b<=2;b++) B(.016,.015,.22,0xa3a295,a+.044*b,.353,d);
    }
  });
}

// Ductos con bridas y líneas de agua en silletas.
export function instalaciones(Z) {
  const {caja:B,tubo:F,linea:P,cil:G}=taller(Z,0,0);
  const claro=0xb7b9b3, acero=0x878987, blanco=0xdedbcf;
  for(const [x,z,a,b] of [[-10,-38,-3,-38],[-3,-38,-3,-31.4],[-11,-31.4,-1,-31.4],
        [-20,-16.4,-11.65,-16.4],[-22.5,-16.4,-19,-16.4],[-22.5,-16.4,-22.5,10],
        [-11.65,-31.4,-11.65,-28.4],[-7,-18.23,-2,-18.23]]) {
    const d=Math.hypot(a-x,b-z), vertical=a===x;
    for (const s of [-1,1]) {
      const u=vertical?s*.081:0, v=vertical?0:s*.081;
      F([x+u,.463,z+v],[a+u,.463,b+v],s===1?.044:.028,s===1?blanco:acero,7);
    }
    for(let i=0;i<d;i+=1.68) {
      const t=x+(a-x)*i/d,r=z+(b-z)*i/d;
      B(vertical?.34:.106,.12,vertical?.106:.34,0x949289,t,.36,r);
      B(vertical?.286:.036,.108,vertical?.036:.286,acero,t,.467,r);
    }
  }
  for(const [x,z,a,b] of [[-20,-14,-20,-16.4],[-21,9,-22.5,9],[-14,-14.6,-14,-16.4],
          [-9,-36,-9,-38],[-5,-36.4,-5,-38],[-9.6,-30,-9.6,-31.4]]) {
    const u=x===a?x-.49:x-.99,v=x===a?z-.71:z-.17;
    P([[u,.727,v],[u,.512,v],[a,.46,b]],.032,blanco);
    F([a,.36,b],[a,.578,b],.047,acero);
  }
  for(const [x,z] of [[-1,-30],[-3.2,-30.2]]) {
    P([[x,1.41,z],[x,1.41,z-.71],[x,.46,z-.71],[x,.46,-31.45]],.032,claro);
    P([[x+.32,.376,z+.685],[x+.73,.376,z+.685],[x+.73,.376,z+.16],[x+.73,.3,z+.16]],.03,claro);
    G(.063,.045,0x9a4731,x,1.16,z-.71);
  }
  for(const [x,z] of [[-6,-19.46],[-4.7,-19.35],[-3.4,-19.24]]) {
    P([[x+.51,.39,z-.16],[x+.54,.39,z+.48],[x+.54,.46,-18.23]],.024,0xbdb196);
  }
  for(const [x,z] of [[-10.4,-17],[-19.8,11.84],[-.76,-24],[-19.8,-8],[4.2,11.9]]) {
    B(1.25,.18,.946,0xa8a497,x,.39,z);
    B(1.31,.054,1.02,0x9d9d96,x,.505,z);
    B(1.19,.025,.92,0xbfc1b8,x,.54,z);
    B(.418,.075,.045,acero,x,.59,z+.32);
    for(const s of [-.37,.37]) B(.178,.06,.076,acero,x+s,.54,z-.46);
  }
  // Canaleta e inversor al pie del campo solar.
  B(.274,.13,7.97,claro,-1.83,.39,-23.54,-.083);
  B(.78,.79,.32,blanco,-1.57,.736,-19.38,-.083);
  B(.27,.164,.075,0x4c6669,-1.59,.839,-19.23);
  P([[-1.84,.43,-19.69],[-1.8,.48,-19.46],[-1.76,.48,-18.28],[-2,.46,-18.28]],.035,acero);
  F([-3.12,.42,-25.7],[-1.55,.42,-25.57],.03,acero);
}

export function extractor(L,x,z) {
  const {cil:G,cara,aro:R,bajo,caja:B}=taller(L,x,z,-.083,4.235);
  B(.91,.074,.873,0x8a9391,0,0,0);
  G(.286,.21,0x919a9b,0,.116,0,.345,16);
  G(.297,.04,0x707a7b,0,.232,0,.29,16);
  const p=(a,h,r)=>[r*Math.cos(a),h,r*Math.sin(a)];
  const n=bajo?10:19;
  for(let i=0;i<n;i++) {
    const a=i*TAU/n,b=a+TAU/n;
    for(const [u,v,r,s] of [[.226,.455,.28,.39],[.455,.673,.39,.249]]) {
      cara(p(a+u,u,r),p(a+v,v,s),p(b+v,v,s),p(b+u,u,r),0xc2c7c3,[.51,.56,1,1]);
    }
  }
  G(.175,.053,0xb9c1c0,0,.682,0,.264,16);
  if(!bajo) R(.293,.013,0x636c71,0,.214,0,PI/2);
}

export function rematesGimnasio(L,[x,z],l,w) {
  const {caja:B,linea:P,de}=taller(L,x,z,-.083);
  const plomo=0x5c6768;
  B(l+.81,.071,.586,0xa3abaa,0,4.26,0);
  for(const s of lados) {
    for(const e of lados) {
      const u=e*(l*.5-.22);
      P([[u,3.45,s*(w+.386)],[u,3.198,s*(w+.093)],[u,.45,s*(w+.093)],[u,.397,s*(w+.32)]],.064,inox,8);
      for(const h of [.58,2.98]) B(.174,.05,.133,plomo,u,h,s*(w+.08));
      B(.217,.12,w+.34,0xacb3b0,e*(l*.5+.326),3.86,s*(w+.3)*.5,s*Math.atan(.7/w));
    }
    B(l+.72,.045,.31,0x717878,0,3.43,s*(w+.326));
    B(.14,2.03,.09,plomo,s*(l*.5+.025),1.334,0);
    B(.09,2.04,.892,0x395365,l*.5+.014,1.33,s*.47);
    B(.126,.58,.92,0x9b9f99,l*.5+.03,.629,s*.47);
    B(.14,2.14,.067,plomo,l*.5+.022,1.37,s*.945);
    B(.19,.03,.737,inox,l*.5+.06,1.381,s*.46);
    for(let i=0;i<11;i++) B(.14,.05,1.931,0xa9aeaa,s*(l*.5+.026),2.845+i*.062,0,0,.24);
  }
  B(.14,.133,1.986,plomo,l*.5+.02,2.386,0);
  B(.956,.1,2.45,0x8a989a,l*.5+.402,2.561,0,0,-.06);
  de(TIPO.CONCRETO); B(.91,.121,2.24,0xb9b8ac,l*.5+.44,.36,0);
}

export function clima(L,x,z,ry=0,y=0,tipo='paquete') {
  L=zona(L,clima,x,z,ry,y,tipo);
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
    B(.591,.54,.777,0xb4b6b0,.62,.401,-1.38);
    B(.621,.091,.788,0x868983,.62,.09,-1.41);
    for(const v of [-1.17,-1.67]) B(.63,.581,.044,0x8d928f,.62,.401,v);
    for(const a of lados) {
      B(.058,.949,.037,inox,a*.964,.596,.708);
      F([a*.983,.23,.211],[a*1.16,.05,.211],.024,0x83817b);
    }
    B(.22,.089,.016,0x43647b,.684,.879,.71);
    B(.126,.136,.012,0xeee6b6,.68,.686,.71);
  } else F([.36,.24,-.1],[.51,.07,-.21],.025,0xaca18b);
}

export function solar(L,x,z,ry=0,y=0) {
  L=zona(L,solar,x,z,ry,y);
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

export function terraza(L,x,z,ry) {
  const {caja:B,de,bajo}=taller(L,x,z,ry,.3);
  de(TIPO.MADERA);
  B(6,.068,17.5,0x503520,0,.034,0);
  const n=bajo?68:112,d=17.5/n;
  const D=!bajo&&taller(fino(L,x,z),x,z,ry,.3);
  for(let i=0;i<n;i++) {
    const v=(i+.5)*d-8.75,b=[-.54,.9,-1.27,.24][i%4];
    for(const a of lados) {
      const col=[0x996d4d,0xac7850,0x976642,0x956745,0xa5724a][(i*3+a+1)%5];
      B(3-a*b-.007,.054,d-.006,col,(3*a+b)/2,.093,v);
      if(D) for (const u of [a*2.886,b+a*.055]) D.caja(.011,.003,.011,0x4f4439,u,.121,v);
    }
  }
}

export function barra(L,x,z,ry) {
  L=zona(L,barra,x,z,ry);
  const {bisel:R,caja:B,cil:G,tubo:F,de,bajo}=taller(L,x,z,ry,.3);
  de(TIPO.PANEL);
  B(5.42,2.57,.16,0xd5cfc3,0,1.29,-1.054);
  B(5.41,.95,.16,0xa1998c,0,.47,.993);
  B(5.42,.379,.217,0xddd9ca,0,2.33,1);
  B(5.91,.145,3.49,0x94402b,0,2.651,.32);
  for(const s of lados) {
    B(.19,2.51,2.16,0xd0cbbf,s*2.608,1.255,.008);
    B(.12,1.26,.203,0x505252,s*2.452,1.544,1.034);
  }
  de(TIPO.MADERA);
  for(let i=0;i<34;i++) B(.142,.917,.04,0x82583c,(i-16.5)*.154,.485,1.09);
  R(5.32,.084,.777,0x996747,0,.998,1.103,.016);
  B(4.61,.045,.325,0x876545,0,1.488,-.82);
  B(4.96,.84,.681,0x744c36,0,.421,-.616);
  de(TIPO.METAL);
  B(5.88,.036,3.48,0x6c5d4e,0,2.567,.319);
  B(5.04,.034,.737,inox,0,.859,-.609);
  for(const s of lados) B(2.176,.039,.186,blanco,s*1.16,2.535,.768);
  // Cafetera, molino, vasos, frascos y dispensadores.
  R(.874,.563,.47,0x545757,-1.63,1.151,-.584,.029);
  B(.9,.198,.13,inox,-1.63,1.323,-.28);
  B(.917,.074,.58,inox,-1.63,.891,-.565);
  for(const s of lados) {
    G(.071,.082,negro,-1.63+s*.211,1.19,-.27);
    F([-1.63+s*.22,1.178,-.27],[-1.63+s*.28,1.178,-.055],.019,negro);
    const a=2.052+s*.3;
    G(.118,.304,0xbbced0,a,1.192,1.02,.131,16);
    G(.136,.015,0x52493d,a,1.045,1.02);
    G(.126,.032,0x52493d,a,1.358,1.02);
    G(.051,.037,negro,a,1.392,1.02);
    B(.032,.129,.048,negro,a,1.25,1.15);
    B(.052,.038,.092,negro,a,1.318,1.17);
  }
  R(.35,.239,.22,0x293036,-1.356,1.159,1.095,.015);
  G(.097,.232,0x9da2a1,-.884,.992,-.65);
  B(.306,.135,.012,0x525e68,-1.355,1.165,1.214);
  B(.144,.024,.014,0x93b1b0,-1.412,1.186,1.216);
  for(let i=0;i<6;i++) G(.019,.03,i===5?0x923329:inox,-1.951+i*.121,1.329,-.207,.019,8,PI/2);
  for(const a of [-1.67,-1.4]) G(.059,.102,blanco,a,.947,-.34,.046,12);
  G(.12,.152,0x583529,-.884,1.187,-.65,.079);
  for(let i=0;i<(bajo?7:14);i++) {
    const a=i*.234-.935,h=.16+(i%4)*.036;
    G(.074,h,[0xccb097,0x724433,0xc5ba7b][i%3],a,1.51+h/2,-.759);
    G(.076,.023,negro,a,1.51+h,-.759);
    B(.101,.06,.012,0xd2ccb1,a,1.519+h*.48,-.689);
  }
  for (let j=0;j<3;j++) {
    const a=.763+j*.139;
    G(.053,.247,0xeadeca,a,1.162,1,.041);
    if(!bajo) for(let k=0;k<=6;k++) G(.057,.008,blanco,a,1.277-k*.015,1);
  }
}

export function sombrilla(L,x,z,y=0,color=0xb35b47) {
  L=zona(L,sombrilla,x,z,y,color);
  const {cil:C,tubo:F,bisel:B,cara:D,aro:R,de,bajo}=taller(L,x,z,0,y);
  C(.024,2.55,inox,0,1.275,0,.031,10);
  C(.276,.051,acero,0,.04,0,.307,16);
  C(.061,.672,acero,0,.383,0,.104,12);
  C(.57,.041,0xd6c9b3,0,.745,0,.567,32);
  C(.516,.025,acero,0,.712,0,.52,14);
  C(.059,.085,acero,0,2.021,0);
  C(.087,.035,inox,0,.774,0);
  if(!bajo) {
    R(.309,.013,negro,0,.018,0,PI/2);
    R(.564,.008,0xc6b797,0,.765,0,PI/2,0,28);
    for(const a of [-.29,-.13]) {
      C(.05,.117,blanco,a,.823,.215,.038,12);
      C(.05,.01,cafe,a,.885,.215,.049,12);
    }
  }
  // Gajos tensados entre varillas. La costura sigue la caída de la lona.
  const vivo=new T.Color(color).multiplyScalar(.73);
  for(let i=0;i<8;i++) {
    const a=i*PI/4,m=bajo?2:4;
    const p=(k,r,h=0)=>{
      const t=k/m,u=a+t*PI/4,s=Math.sin(t*PI);
      const R=1.35*r*(1-.056*s);
      return [R*Math.cos(u),2.566-r*(.167+.27*r+.057*s)+h,R*Math.sin(u)];
    };
    de(TIPO.LISO);
    for(let k=0;k<m;k++){
      const tono=i%3===1?vivo:color;
      D(p(k,.04),p(k+1,.04),p(k+1,.59),p(k,.59),tono,[.88,.94,1,.94],true);
      D(p(k,.59),p(k+1,.59),p(k+1,1),p(k,1),tono,[.94,1,1,.88],true);
      D(p(k,1),p(k+1,1),p(k+1,1,-.036),p(k,1,-.036),vivo,undefined,true);
    }
    de(TIPO.METAL);
    F(p(0,.02,-.021),p(0,.59,-.018),.012,inox,5);
    F(p(0,.59,-.018),p(0,1,-.018),.011,inox,5);
    F([0,2.043,0],p(0,.59,-.018),.009,inox,5);
    if(!bajo) for(const [u,v] of [[.04,.59],[.59,1]]) F(p(0,u),p(0,v),.007,vivo,4);
  }
  C(.052,.059,acero,0,2.579,0,.077);
  for(let i=0;i<4;i++) {
    const t=Math.sin(z*13+i*14),a=PI/4+i*PI/2+.085*t,d=.895+.083*t;
    const {bisel:B,linea:Q,tubo:H,de:M}=taller(L,x+Math.sin(a)*d,z+Math.cos(a)*d,a+PI+.14*t,y);
    for(const k of lados) {
      Q([[k*.197,.012,.21],[k*.19,.427,.16],[k*.19,.427,-.17],[k*.215,.012,-.24]],.016,acero);
      H([k*.19,.42,-.17],[k*.19,.84,-.238],.016,acero);
      for(const f of [.21,-.24]) H([k*(f<0?.215:.197),0,f],[k*(f<0?.215:.197),.039,f],.022,negro);
    }
    M(TIPO.LISO);
    B(.445,.042,.41,0xc1bfb3,0,.458,0,.015);
    for(const h of [.679,.793]) B(.441,.097,.041,0xd2cfc1,0,h,-.221-(h-.75)*.16,.014,-.16);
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
  L=zona(L,tinaco,x,z,y,color);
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


// Malla calibre 10 con cinta de privacidad. Cada alambre alterna por delante y por detrás.
export function ciclon(L, tramos) {
  const bajo=L.nivel===1, n=bajo?384:1024, ancho=2.16;
  const pix=new Uint8Array(n*n*4);
  let sem=81;
  for(let y=0,j=0;y<n;y++) for(let x=0;x<n;x++,j+=4) {
    const a=24*x/n, b=24*y/n, i=a+b, k=a-b;
    const u=i-Math.floor(i), v=k-Math.floor(k), h=Math.min(u,1-u), d=Math.min(v,1-v);
    const sobre=(Math.floor(k)+Math.floor(i))&1;
    const r=(sem=sem*16807%2147483647)/2147483647;
    let f=.76+.24*u+.14*v+(sobre?.08:-.02)+.08*r+.055*Math.sin(Math.floor(i)*PI/3);
    if(h<.094 || d<.12) f*=.69;
    if(h<.038 || d<.033) f*=.6;
    const alambre=(d<.03 && sobre) || (h<.023 && !sobre);
    if(alambre) f=(h<.012||d<.014)?1.41:1.1;
    const descubierto=b>23.23 || b<.38+.14*Math.sin(Math.floor(i)*3.2) || h<.032;
    const zinc=descubierto && Math.min(h,d)<.032;
    pix[j  ]=zinc?145:52*f;
    pix[j+1]=zinc?151:101*f;
    pix[j+2]=zinc?144:86*f;
    pix[j+3]=(!descubierto||zinc)?255:0;
  }
  const tex=new T.DataTexture(pix,n,n);
  tex.colorSpace=T.SRGBColorSpace;
  tex.magFilter=T.LinearFilter; tex.minFilter=T.LinearMipmapLinearFilter;
  tex.wrapS=T.RepeatWrapping; tex.anisotropy=bajo?2:8;
  tex.generateMipmaps=true; tex.needsUpdate=true;
  const p=[],uv=[],idx=[];
  for (const [[x,z],[X,Z],porton] of tramos) {
    const l=Math.hypot(X-x,Z-z), ry=-Math.atan2(Z-z,X-x), h=2.12;
    const {pos,cil:C,tubo:F,caja:B,lamina:D}=taller(L,x,z,ry,.115);
    const a=porton?l*(6.7-z)/(Z-z)-1.59:0, b=porton?a+3.18:0;
    const postes=new Set(), acero=0x9fa49f;
    function tramo(u,v,puerta=false) {
      const m=p.length/3;
      for (const [s,y] of [[u,0],[v,0],[v,1],[u,1]]) {
        p.push(...pos(s,.04+y*h,0));
        uv.push(s/ancho,y);
      }
      idx.push(m,m+1,m+2,m+2,m+3,m);
      const n=Math.ceil((v-u)/2.85);
      for(let i=0;i<=n;i++) postes.add(u+i*(v-u)/n);
      for (const y of [.053,h+.046]) F([u,y,0],[v,y,0],puerta?.025:.021,acero,8);
      if(!bajo) {
        for(let s=u+.14;s<v;s+=.49) B(.016,.067,.058,0x656c69,s,h+.048,0);
        // Una cinta floja cerca del piso.
        if(!puerta && v-u>4) for(const signo of [-1,1]) {
          const t=Math.ceil(u/ancho)*ancho+1.125;
          const cinta=(a,y,d,b,z,c)=>D([t-a,y,d*signo],[t-a+.076,y,d*signo],
            [t-b+.076,z,c*signo],[t-b,z,c*signo],0x4e846f);
          cinta(.3,.34,.007,.205,.19,.09);
          cinta(.205,.19,.09,.216,-.004,.163);
        }
      }
    }
    if(porton) {
      tramo(0,a); tramo(a+.036,(a+b)*.5-.016,true);
      tramo((a+b)*.5+.016,b-.036,true); tramo(b,l);
      for (const s of [a,b]) for (const y of [.31,1.87]) C(.055,.112,acero,s,y,0);
      B(.21,.082,.107,0x747972,(a+b)*.5,1.09,0);
    } else tramo(0,l);
    for(const u of postes) {
      const r=porton&&u>a&&u<b?.023:.033;
      C(r,2.23,acero,u,1.1,0,r,9);
      C(r+.008,.038,0xbfc2ba,u,2.219,0,r+.008);
      if(!bajo) for(const y of [.09,1.51,2.14]) C(r+.005,.027,0x676e6d,u,y,0);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx); g.computeVertexNormals();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,bumpMap:bajo?null:tex,
    bumpScale:.019,alphaTest:.41,roughness:.58,side:T.DoubleSide}));
  m.castShadow=m.receiveShadow=true;
  return m;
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
    if(!bajo) {
      B(.082,.026,.082,acero,u,alto+.044,0);
      B(.168,.036,.153,acero,u,.018,0);
      for(const h of [.226,alto-.194]) B(.102,.077,.055,0x454848,u,h,.028);
    }
    if(i<n) for(let j=1;j<m;j++) B(.021,alto-.07,.023,c,u+j*tramo/m,(alto+.07)/2,0);
  }
}

export function porton(L,x,z,ancho,alto,ry=0,y=0) {
  const {caja:B,de,bajo}=taller(L,x,z,ry,y),w=ancho,h=alto;
  de(TIPO.METAL); B(w-.09,h-.12,.038,0x282c2d,0,h/2+.02,0);
  const n=Math.round((h-.14)/(bajo?.14:.062));
  for(let i=1;i<n;i++) B(w-.113,.021,.031,0x393b3e,0,.081+(h-.14)*i/n,.027,.32);
  de(TIPO.METAL);
  for(const k of lados) {
    B(.092,h,.105,negro,k*(w-.092)/2,h/2,0);
    B(w,.065,.086,negro,0,k<0?.065:h-.032,0);
    B(.044,h-.1,.078,negro,k*.024,h/2+.02,0);
  }
  B(.074,.162,.029,acero,.091,h*.48,.061);
  B(.149,.029,.037,0xcfb682,.128,h*.49,.094);
  if(!bajo) {
    const D=taller(fino(L,x,z),x,z,ry,y);
    for(const a of lados) for(const s of lados) D.cil(.03,.143,negro,a*(w/2-.043),h*(.5+s*.309),.057);
    D.cil(.014,.033,negro,.086,h*.47,.074,.014,8,PI/2);
  }
}

export function parada(L,x,z,ry=0,y=0) {
  const {caja:B,bisel:E,cil:C,tubo:F,pos,de,bajo}=taller(L,x,z,ry,y);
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
    vidrio(L,2.024,1.96,...pos(k*1.062,1.275,-.615),ry);
    de(TIPO.LISO);
    B(2.022,.044,.005,0xc2cfcb,k*1.062,1.325,-.603);
    B(2.022,.021,.006,0x9faead,k*1.062,1.258,-.603);
    de(TIPO.METAL);
    B(.052,.113,1.726,marco,k*2.275,2.567,.075,.055);
    if(!bajo) {
      const D=taller(fino(L,x,z),x,z,ry,y);
      for(const a of lados) for(const b of lados) {
        D.cil(.03,.046,inox,k*1.062+a*.973,1.27+b*.942,-.61,.03,10,PI/2);
        D.cil(.014,.026,inox,k*2.12+a*.064,.063,-.615+b*.064,.014,6);
      }
    }
  }
  de(TIPO.LAMINA); B(4.6,.064,1.72,0xbabeb8,0,2.57,.075,.055);
  const [bx,,bz]=pos(-.38,0,-.23);
  banca(L,bx,bz,ry,y);
  de(TIPO.METAL); C(.034,2.34,inox,2.08,1.17,.66);
  E(.41,.49,.045,0x365874,2.08,2.16,.66,.018);
  C(.113,.083,0x738080,2.08,.042,.66,.133);
  E(.4,.667,.058,marco,1.774,1.531,-.576,.012);
  B(.365,.633,.018,0xd9d5c4,1.774,1.531,-.535);
  for(let i=0;i<7;i++) B(.309,.011,.006,i%2?0x477977:0xb38744,1.774,1.33+i*.073,-.521);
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



export function escalera(L,C,H) {
  const [x,z]=C[3],[u,v]=C[4], ry=Math.atan2(u-x,v-z);
  const {caja:B,tubo:F,linea:P,cil:G,de,bajo}=taller(L,x+(9.1-z)*(u-x)/(v-z),9.1,ry);
  const n=22,d=.257,h=(H+.2)/n,k=H+.3;
  const punto=(a,i,b)=>[a,k+b-h*i,.602+d*i];
  de(TIPO.CONCRETO);
  B(1.605,.183,1.25,0xb6b2a6,.767,k-.091,0);
  for(let i=1;i<n;i++) {
    de(TIPO.CONCRETO);
    B(1.427,.081,d+.019,0xbcb8aa,...punto(.818,i-.5,-.041-.5*h));
    de(TIPO.METAL);
    B(1.412,.027,.04,0xa78a52,...punto(.818,i,.003));
    B(1.42,.064,.019,0x656863,...punto(.818,i,-.042));
  }
  for (const a of [.154,1.484]) {
    B(.079,.216,Math.hypot((n-1)*d,n*h),acero,a,(k+.1)*.5,.602+(n-1)*d*.5,Math.atan2(n*h,(n-1)*d));
    B(.235,.062,.311,acero,...punto(a,n-1,-h+.031));
    const apoyo=a>1?1.011:a;
    B(.097,k-.12,.108,acero,apoyo,k*.5+.04,.387);
    B(.263,.092,.283,0x888983,apoyo,.145,.387);
    F([apoyo,1.897,.394],punto(a,6,-.13),.042,acero,7);
    if(a>1) F([apoyo,2.969,.394],[a,k-.136,.394],.044,acero);
    if(a>1) B(1.448,.109,.124,acero,.807,k-.208,.387);
    for(let i=0;i<n;i+=3) {
      F(punto(a,i,-.099),punto(a,i,1.01),.024,acero);
      if(!bajo) for(const f of [1,2]) if(i+f<n) F(punto(a,i+f,.027),punto(a,i+f,.796),.008,acero,4);
    }
    for (const b of [.423,.811,1.025]) {
      const r=b>1?.029:.014;
      P([punto(a,0,b),punto(a,n-1,b),[a,.1+h+b,6.227],[a,.1+h+b-.163,6.227]],r,inox,8);
      if(a>1) P([punto(a,0,b),[a,k+b,-.557],[.121,k+b,-.557]],r,inox,8);
    }
    F([a,k,-.557],[a,k+1.047,-.557],.028,acero);
  }
}

export function torre(L,x,z,H) {
  const {caja:B,cil:C,aro:R,linea:P,tubo:F,bajo}=taller(L,x,z);
  const h=4*H+1.34;
  for(let i=1;i<=3;i++) {
    for(const y of [1.208,2.898]) C(2.565,.039,0x898e8c,0,H*i+y,0,2.594,48);
    C(2.531,.03,0x989995,0,H*i+.251,0,2.548,48);
  }
  C(2.505,.043,0xb7b4a9,0,h+.02,0,2.539,48);
  R(2.656,.043,inox,0,h+.031,0,PI/2,0,48);
  R(2.623,.026,0x5f514a,0,h-.901,0,PI/2,0,48);
  for(let i=0;i<16;i++) {
    const a=i*PI/8;
    F([2.469*Math.cos(a),h+.036,2.469*Math.sin(a)],
      [2.693*Math.cos(a),h+.036,2.693*Math.sin(a)],.014,0x757b7d,5);
  }
  B(1.176,.146,1.147,0xb3aa99,0,h+.099,-.391);
  B(1.229,.049,1.195,0x878e8e,0,h+.189,-.391);
  B(1.162,.037,1.111,0xaeb1ac,0,h+.228,-.391);
  P([[-.18,h+.243,.031],[-.18,h+.327,.031],[.18,h+.327,.031],[.18,h+.243,.031]],.016,acero);
  if(!bajo) {
    C(.093,.451,0x939897,-1.535,h+.265,.271);
    C(.152,.042,0x6e7372,-1.535,h+.484,.271);
  }
}

// Maqueta de cada planta. El corte conserva la huella, los ejes y el acceso de cada salón.
export function salones({aulas,th,k,C,prisma,mat,nivel,azar,losa,dentro,alumnos:lista}) {
  const g=new T.Group(), I=new Lote(nivel), S=new Lote(nivel);
  const mesas=[], izquierda=-th, papel=0xece8dc, perfil=0x495052;
  const acento=[0,0x436865,0x49617a,0x91513c][k];
  S.de(TIPO.LOSETA).mete(prisma(C,.3),0xefece4);
  for(let i=0;i<C.length;i++) {
    const [x,z]=C[i],[a,b]=C[(i+1)%C.length],w=Math.hypot(a-x,b-z);
    const {caja:B,de}=taller(S,(a+x)/2,(b+z)/2,-Math.atan2(b-z,a-x));
    de(TIPO.ESTUCO); B(w+.17,.62,.198,0xece9e0,0,.606,0);
    de(TIPO.METAL); B(w+.21,.045,.214,perfil,0,.936,0);
    B(w+.2,.058,.219,0x868d8b,0,.311,0);
    const n=Math.max(1,Math.round(w/1.28));
    for(let j=0;j<=n;j++) B(.056,.669,.221,inox,(j/n-.5)*w,.606,0);
    de(TIPO.LISO); B(w,.518,.208,0x4a6e7f,0,.626,0);
    if(i===4 && k===3) {
      de(TIPO.PANEL); B(w+1.59,1.15,1.497,0x9b5037,0,.35,-.7);
      B(w+1.62,.034,1.55,0x66382f,0,.93,-.7);
    }
  }
  aulas.forEach(([x,z,v],i)=>{
    const lab=i===8||i===9, bib=i===15;
    const ang=izquierda+(v<0 && x-C[0][0]>7 ? PI:0);
    const {caja:B,tubo:F,cil:G,de,pos}=taller(I,x,z,ang,.3);
    const madera=0xb58961, puerta=0x976d4d;
    de(TIPO.LOSETA);
    B(7.06,.022,5.98,lab?0xb7c8c6:bib?0xc6ae8c:i%2?0xd9d5c8:0xe1ded6,0,0,0);
    const pared=(lado,fondo,acceso)=>{
      const largo=fondo?5.89:7.065;
      const plano=(w,h,d,c,a,b,t=0)=>{
        const Z=lado*((fondo?3.495:2.942)+t);
        if(fondo) B(d,h,w,c,Z,b,a); else B(w,h,d,c,a,b,Z);
      };
      const alto=lado<0 && fondo?1.61:acceso?1.365:1.241;
      const tramo=(u,w)=>{
        de(TIPO.ESTUCO); plano(w,alto,.092,papel,u,alto*.5);
        de(TIPO.LISO);
        plano(w,.083,.112,0x9f9f91,u,.058);
        plano(w,.037,.111,0xd3c9b6,u,alto+.015);
      };
      if(!acceso) return tramo(0,largo);
      const a=largo*.5-1.035;
      tramo(-.777,largo-1.554); tramo(largo*.5-.249,.498);
      de(TIPO.MADERA);
      plano(.937,alto,.05,puerta,a,alto*.5);
      for(const s of lados) plano(.061,alto+.05,.14,cafe,a+.496*s,alto*.5+.013);
      de(TIPO.METAL);
      plano(.21,.569,.063,0x536a71,a-.194,.997);
      plano(.193,.034,.156,inox,a+.29,.959);
      plano(.458,.163,.018,acento,a-.86,1.047,.055);
      plano(.977,.034,.139,cafe,a,alto+.015);
      plano(.923,.122,.064,inox,a,.094);
      if(!fondo) {
        plano(2.32,.655,.103,acento,-.551,.933);
        plano(2.4,.049,.121,madera,-.551,.599);
        for(const a of [-1.405,-.83,-.285,.283]) plano(.036,.662,.117,perfil,a,.933);
      }
    };
    for(const s of lados) {
      pared(s,true,v<0 && s>0);
      pared(s,false,v>=0 && s===(v===.5 || v===15.1?1:-1));
    }
    if(v>=0) {
      // Cenefa en el distribuidor. Los huecos laterales reciben mobiliario bajo.
      const salida=v===.5||v===15.1?1:-1;
      de(TIPO.LISO);
      B(7.15,.006,.082,acento,0,.005,salida*3.288);
      B(7.15,.006,.029,0x96794f,0,.005,salida*3.371);
      const libre=(a,b)=>{
        const [X,,Z]=pos(a,0,b);
        if(!dentro(C,X,Z)) return false;
        return aulas.every(([u,w])=>{
          const dx=X-u,dz=Z-w;
          return Math.abs(dx*Math.cos(th)+dz*Math.sin(th))>3.61 ||
                 Math.abs(dz*Math.cos(th)-dx*Math.sin(th))>3.12;
        });
      };
      if(v===23.7 && libre(3,4.6)&&libre(-3,4.6)) {
        // Plafón retirado. Se dejan a la vista los paños de vidrio y sus junquillos.
        B(4.275,.624,.104,0x678089,-.26,.861,2.944);
        B(4.39,.044,.184,0xba9063,-.26,.542,2.941);
        for(let j=-2;j<=2;j++) B(.033,.639,.152,perfil,j*1.053-.26,.866,2.94);
        B(.262,1.449,.289,0xd9d5c8,-3.284,.725,3.56);
        B(.328,.117,.343,acento,-3.284,.062,3.56);
        B(1.866,.169,.553,madera,-1.695,.286,3.46);
        B(1.919,.156,.589,acento,-1.695,.443,3.46);
        for(const s of lados) B(.064,.18,.391,perfil,-1.695+s*.786,.092,3.46);
        if(i%2) {
          B(1.45,.846,.434,0xb28255,2.5,.431,3.29);
          B(1.496,.044,.486,papel,2.5,.872,3.29);
          for(const a of [2.14,2.86]) B(.058,.042,.043,perfil,a,.688,3.51);
        } else jardinera(I,pos(2.735,0,3.52),ang);
      }
      if(libre(6.29,-2) && libre(6.29,2) && libre(4,0)) {
        for(let j=0;j<6;j++) {
          const a=(j-2.5)*.506;
          B(.406,1.312,.49,acento,3.81,.662,a);
          B(.031,.126,.11,inox,4.021,.857,a+.076);
          B(.031,.026,.356,perfil,4.017,1.161,a);
        }
        B(.478,.035,3.17,madera,3.82,1.346,0);
        jardinera(I,pos(4.02,0,-2.14),ang);
      }
    }
    // Pizarrón y consola del docente.
    de(TIPO.METAL);
    B(.048,.998,3.299,perfil,-3.412,1.023,0);
    de(TIPO.LISO);
    B(.019,.925,3.219,i%4===0?0x285044:0xf2f3ed,-3.379,1.026,0);
    B(.138,.031,3.22,inox,-3.34,.551,0);
    if (nivel===2) {
      for(let j=0;j<4;j++) B(.013,.016,.524-j*.076,i%4===0?0x9eb6a1:0x78929a,-3.365,1.326-.085*j,-1.021+j*.04);
      B(.081,.044,.152,0x313d46,-3.309,.59,1.13);
    }
    de(TIPO.MADERA); B(.42,.723,.58,madera,-2.982,.373,-1.989);
    B(.635,.043,1.359,0xa77a52,-2.982,.771,-1.693);
    de(TIPO.METAL); B(.266,.255,.037,perfil,-2.982,.654,-1.121);
    B(.062,.721,.046,perfil,-2.968,.379,-1.103);
    B(.053,.295,.435,0x363d42,-2.919,.967,-1.875);
    if(lab) {
      for (const b of [-1.82,0,1.82]) {
        de(TIPO.LISO);
        B(4.42,.796,.621,0xb6c1bd,.46,.404,b);
        B(4.656,.055,.782,0x32393b,.46,.824,b);
        for(const s of lados) {
          B(.501,.017,.408,0x829194,.46+s*1.23,.864,b);
          B(.451,.019,.362,0x26353b,.46+s*1.23,.868,b);
          F([.46+s*1.23,.85,b-.275],[.46+s*1.23,1.14,b-.275],.019,inox);
          F([.46+s*1.23,1.134,b-.275],[.46+s*1.23,1.134,b-.136],.018,inox);
        }
        for(let j=0;j<5;j++) {
          const a=j*.872-1.283;
          B(.021,.732,.64,perfil,a,.421,b);
          G(.166,.041,acento,a,.522,b+.621);
          G(.036,.484,perfil,a,.262,b+.621,.072);
          G(.185,.04,perfil,a,.033,b+.621);
        }
      }
    } else if(bib) {
      for(let b=-2.2;b<=2.3;b+=1.1) {
        de(TIPO.MADERA);
        B(4.82,1.426,.33,0x91633d,.4,.724,b);
        for(let h=0;h<=4;h++) B(4.83,.027,.454,madera,.4,.069+.342*h,b);
        de(TIPO.LISO);
        for(let h=0;h<4;h++) for(let j=0;j<16;j++) {
          const alto=.213+azar()*.094;
          const col=[0x873e30,0x2e4a63,0xc29d62,0x3d5a44,0xd6d0c2][Math.floor(azar()*5)];
          B(.272,alto,.397,col,-1.85+j*.3,.083+h*.342+alto/2,b);
        }
      }
    } else {
      for(let a=0;a<6;a++) for(let b=0;b<4;b++) {
        const [X,,Z]=pos(-2.018+a*.881,0,-2+b*1.328);
        mesas.push([X,Z,ang]);
      }
    }
  });
  const piso=S.malla(losa), muros=I.malla(mat.lote);
  piso.receiveShadow=muros.receiveShadow=true;
  g.add(piso,muros);
  pupitres(g,mesas,azar,nivel,k,lista);
  return g;
}


function jardinera(L,[x,y,z],a) {
  const {caja:B,lamina:D,de}=taller(L,x,z,a,y);
  de(TIPO.CONCRETO);
  B(.633,.451,.607,0xc0b8a5,0,.232,0);
  B(.564,.014,.553,0x594030,0,.462,0);
  de(TIPO.LISO);
  for(let i=0;i<15;i++) {
    const u=2.4*i, h=.646+i*.041, s=Math.sin(u), c=Math.cos(u);
    D([0,.47,0],[s*.214-c*.069,h,c*.214+s*.069],[s*.45,h-.05,c*.45],
      [s*.232+c*.069,h,c*.232-s*.069],i%2?0x486947:0x334f37);
  }
}

function pupitres(g,mesas,azar,nivel,k,lista) {
  const alumnos=mesas.filter(()=>azar()>.28);
  for(const [x,z,a] of alumnos) lista.push({x:x+.476*Math.cos(a),z:z-.476*Math.sin(a),piso:k,y:.313,r:a-PI/2,aula:true});
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.73});
  const M=new T.Matrix4(), c=new T.Color();
  const liviano=new T.Group(), detalle=new T.Group();
  const centro=mesas.reduce((p,[x,z])=>p.add(V(x,0,z)),V(0,0,0)).multiplyScalar(1/Math.max(1,mesas.length));
  let destino=liviano;
  if(nivel===2) {
    const niveles=new T.LOD();
    niveles.position.copy(centro);
    for(const o of [detalle,liviano]) o.position.copy(centro).negate();
    niveles.addLevel(detalle,0);
    niveles.addLevel(liviano,94,.085);
    g.add(niveles);
  } else g.add(liviano);
  const rep=(l,lista,offset=0,ropa=false)=>{
    if(!lista.length || offset) return;
    const m=new T.InstancedMesh(l.malla(mat).geometry,mat,lista.length);
    lista.forEach(([x,z,a],i)=>{
      const d=offset?.456+.023*Math.sin(i*17):0;
      m.setMatrixAt(i,M.makeRotationY(a+offset*.124*Math.sin(i*6.95)).setPosition(x+d*Math.cos(a),.313,z-d*Math.sin(a)));
      if(ropa) m.setColorAt(i,c.setHex(ropa[(i*7+Math.floor(i/6)+k)%ropa.length]));
    });
    m.receiveShadow=true;
    m.castShadow=!offset && destino===detalle;
    m.userData.sinAO=!!offset || destino===liviano;
    destino.add(m);
  };
  const tonos=[0x36556b,0x885545,0x424951,0xd8d3c7,0x56726a,0x3e4c57,0x867581,0xb48a43,0x475572];
  const t=new Lote(1), s=new Lote(1), h=new Lote(1);
  t.caja(.466,.054,.692,0xc39a6c,0,.719,0).caja(.072,.713,.45,0x725b46,-.12,.361,0)
    .caja(.404,.068,.389,0x3b5965,.436,.425,0).caja(.071,.307,.397,0x415760,.6,.663,0);
  s.caja(.253,.546,.374,0xffffff,0,.727,0);
  h.cil(.1,.085,.262,0xb78066,-.071,1.117,0,6).cil(.095,.114,.116,0x30251f,-.066,1.221,0,6);
  h.caja(.239,.017,.327,0xe4ded1,-.454,.758,0);
  rep(t,mesas); rep(s,alumnos,1,tonos); rep(h,alumnos,1);
  if(nivel===1) return;
  destino=detalle;
  const P=new Lote(nivel), {caja:B}=taller(P,0,0);
  const mag=0x494c50, piel=0xe2af8c, lomo=0x2c515d;
  B(.47,.043,.698,0xc49b70,0,.72,0);
  B(.338,.041,.4,lomo,.452,.426,0);
  B(.035,.219,.393,lomo,.616,.691,0,0,-.083);
  B(.036,.166,.536,0xa37754,-.179,.621,0);
  for(const a of lados) {
    B(.034,.70,.034,mag,-.163,.35,a*.271);
    B(.526,.028,.038,mag,.019,.014,a*.271);
    B(.034,.458,.034,mag,.452,.229,a*.155);
    B(.032,.302,.024,mag,.601,.538,a*.144);
    B(.327,.029,.035,mag,.454,.016,a*.155);
  }
  rep(P,mesas);
  const traje=new Lote(nivel), resto=new Lote(nivel);
  const T1=taller(traje,0,0,-PI/2), A=taller(resto,0,0,-PI/2);
  A.geo(perfil([[.994,.059,.07],[1.053,.092,.095],[1.182,.091,.103],[1.242,.063,.074]],7),piel,0,0,.062);
  A.geo(perfil([[1.116,.094,.089],[1.218,.104,.109],[1.261,.067,.075]],7),0x332922,0,0,.05);
  T1.geo(perfil([[.424,.148,.11],[.721,.151,.119,.02],[.933,.197,.119,.04],[1.002,.093,.076,.057]],7),0xffffff);
  for(const a of lados) {
    const d=a*.093;
    A.tubo([d,.466,.038],[d,.438,.298],.071,0x303743,5);
    A.tubo([d,.44,.298],[d,.032,.346],.054,0x303743,5);
    A.caja(.119,.077,.178,0x302b2a,d,.058,.387);
    T1.tubo([a*.167,.902,.04],[a*.193,.791,.245],.054,0xffffff,5);
    T1.tubo([a*.193,.791,.245],[d,.78,.43],.046,0xffffff,5);
    A.caja(.071,.038,.09,piel,d,.776,.442);
  }
  A.caja(.042,.048,.047,piel,0,1.106,.16);
  rep(resto,alumnos,1,[0xfae9d8,0xca9f86,0xdcae92,0xc49177,0xe7baa6]);
  rep(traje,alumnos,1,tonos);
  const pelo=new Lote(nivel);
  pelo.mete(perfil([[.939,.089,.066],[1.038,.098,.083],[1.173,.077,.082]],7),
    0x38281c,.038,0,0,-PI/2);
  rep(pelo,alumnos.filter((_,i)=>i%5===1 || i%7===3),1);
  const utiles=new Lote(nivel), {caja:H}=taller(utiles,0,0);
  H(.237,.017,.308,0x91442f,0,.751,.02);
  H(.218,.004,.288,0xf4eedb,0,.761,.022);
  H(.141,.009,.012,0x335873,.027,.77,.094);
  rep(utiles,alumnos.filter((_,i)=>i%3));
  const equipo=new Lote(nivel);
  equipo.caja(.225,.014,.327,0x555b60,.014,.751,0).caja(.017,.213,.327,0x404449,-.099,.856,0);
  equipo.caja(.011,.175,.301,0x6898a2,-.088,.856,0);
  rep(equipo,alumnos.filter((_,i)=>!(i%3)));
}

export function cuerpo() {
  // La postura y el nivel de detalle se resuelven con el resto del alumnado.
  const alumnos=[];
  return {alumnos, aula(asientos,piso,loc,th) {
    for(const sitio of asientos) {
      const [x,z]=loc(sitio,.51,0);
      alumnos.push({x,z,piso,y:.3,r:-th-PI/2,aula:true});
    }
  }};
}
