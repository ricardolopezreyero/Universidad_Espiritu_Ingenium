// RLR · coches estacionados y en movimiento. Ricardo López Reyero
import * as T from 'three';
import {Forma, lados} from './coches-malla.js';
import {vehiculo, fichas, MODELOS} from './coches-modelos.js';
import {alturaAsiento} from './coches-cabina.js';
import {rueda} from './coches-ruedas.js';
import {acabados} from './coches-acabado.js';
export {Forma, MODELOS};

const {sin, PI, abs} = Math;

// Una instancia sólo entra en un nivel por cuadro. Se conservan los buffers.
export function lotes(g) {
  const grupos=new Map();
  return {
    pon(clave,cap,geo,mat,matriz,color,sombra=false,omitir=false) {
      let m=grupos.get(clave);
      if(!m) {
        m=new T.InstancedMesh(geo(),mat,cap);
        m.name=clave; m.count=0; m.frustumCulled=false;
        m.castShadow=sombra; m.receiveShadow=true; m.userData.sinAO=omitir;
        m.instanceMatrix.setUsage(T.DynamicDrawUsage);
        g.add(m); grupos.set(clave,m);
      }
      if(color) m.setColorAt(m.count,color);
      m.setMatrixAt(m.count++,matriz);
      return m;
    },
    inicia() { for(const m of grupos.values()) m.count=0; },
    termina() {
      for(const m of grupos.values()) {
        if(!(m.visible=m.count>0)) continue;
        for(const a of [m.instanceMatrix,m.instanceColor,m.geometry.attributes.fila]) if(a) {
          a.clearUpdateRanges();
          a.addUpdateRange(0,m.count*a.itemSize);
          a.needsUpdate=true;
        }
      }
    }
  };
}

export function huella(exponente) {
  const n=64, a=new Uint8Array(n*n*4);
  for(let i=0;i<n*n;i++) {
    const r=(abs(i%n-31.5)**exponente+abs((i>>6)-31.5)**exponente)**(1/exponente)/32;
    a[i*4+3]=255*(1-T.MathUtils.smoothstep(r,.26,1));
  }
  const map=new T.DataTexture(a,n,n);
  map.magFilter=map.minFilter=T.LinearFilter; map.needsUpdate=true;
  return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,
    polygonOffsetFactor:-1,polygonOffsetUnits:-1});
}

const tonos=[0xf4f3ee,0xeceded,0xf6f5f1,0xe4e2dc,0x5d646b,0x454c54,0x1b1d21,0x15171b,
  0xc6c9cb,0xb2b8bd,0xa2a6a4,0x8f9497,0x24508a,0x2f5546,0x93202f,0xc6b99f];
// Reparto parejo: dos vecinos nunca repiten tono y el lote no se ve todo oscuro.
const orden=[0,4,8,12,2,15,10,1,14,6,9,3,13,5,0,11,8,2,6,12];
const hash=i=>T.MathUtils.euclideanModulo(sin(i*87.19+78.233)*43758.545,1)-.5;

export function autos({azar,nivel}) {
  return conjunto(azar,nivel,false);
}

export function muestra(nombre,color=0xc3c8ca) {
  const a=conjunto(()=>.5,2,true);
  if(typeof color==='string'&&/^[0-9a-f]{6}$/i.test(color)) color=parseInt(color,16);
  a.pon(0,0,0,0,nombre,color);
  a.paso();
  return a.malla();
}

function conjunto(azar,nivel,estudio) {
  const {oscuro,metal,cristal}=acabados(estudio);
  const sombra=huella(4),g=new T.Group(),lista=[],cache=new Map(),serie=lotes(g);
  const blanco=new T.Color(),M=new T.Matrix4(),R=new T.Matrix4(),q=new T.Matrix4(),S=new T.Vector3();
  const plano=()=>new T.PlaneGeometry(1,1).rotateX(-PI/2);
  const elige=()=>{const a=azar();return a<.386?'suv':a<.598?'sedan':a<.729?'grande':
    a<.828?'cupe':a<.925?'hatch':a<.976?'pickup':'van';};
  function pon(x,z,ry=0,y=.06,tipo,color) {
    const i=lista.length;
    if(!Object.hasOwn(fichas,tipo)) tipo=elige();
    const tinta=color==null?new T.Color(tonos[orden[(i+(azar()>.8?3:0))%orden.length]]).multiplyScalar(.92+.149*azar()):new T.Color(color);
    if(tipo==='pickup' && (y===.12 || y===.06&&x<12)) tipo='suv';
    // El farol ocupa este cajón. Usar el hueco de enfrente.
    if(y===.06 && abs(x-.14)<.05 && abs(z-30.84)<.05) { z-=5.1; ry-=PI; }
    const giro=hash(i)*.063, m=estudio?new T.Matrix4():new T.Matrix4().makeRotationY(ry+giro)
      .setPosition(x+hash(i+313)*.166,y,z+hash(i+124)*.121);
    lista.push({i,tipo,color:tinta,m,giro:!estudio&&hash(i+74)>.173?hash(i+9)*.542:0});
  }
  function movil(color,tipo) {
    if(!Object.hasOwn(fichas,tipo)) tipo=elige();
    const a=new T.Group(),[,W,,radio,,,B,,,,D]=fichas[tipo];
    a.userData.ruedas=Array.from({length:4},()=>new T.Object3D());
    a.userData.radio=radio;
    const y=alturaAsiento({B,[tipo]:true,bus:tipo==='camion'});
    a.userData.asiento=new T.Vector3(.217*W,y,D-.819);
    lista.push({i:lista.length,tipo,color:new T.Color(color),m:a.matrix,a,giro:0});
    return a;
  }
  const frustum=new T.Frustum(),esfera=new T.Sphere(),activos=[];
  function paso(cam,actualizaSombra) {
    serie.inicia();
    if(!estudio) frustum.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const cap=lista.length, bk=nivel===2;
    activos.length=0;
    let cerca=0,media=0;
    for(const auto of lista) {
      const {tipo,m,a}=auto,[l,,h]=fichas[tipo];
      if(a) a.updateMatrix();
      esfera.center.setFromMatrixPosition(m).y+=h*.5;
      esfera.radius=l*.61;
      const visible=estudio||frustum.intersectsSphere(esfera);
      if(!visible&&(!actualizaSombra||a)) continue;
      activos.push(auto);
      auto.d=estudio?0:visible?cam.position.distanceTo(esfera.center):Infinity;
    }
    activos.sort((a,b)=>a.d-b.d);
    for(const {i,tipo,m,color,giro,a,d} of activos) {
      const [l,w,h,r,zf,zt,,,,,,rin]=fichas[tipo];
      const lod=bk&&d<17&&cerca++<8?2:d<(bk?25:16)&&media++<(bk?16:9)?1:0;
      const k=tipo+lod,clave=(a?'trafico':'')+k;
      if(!cache.has(k)) cache.set(k,vehiculo(tipo,lod));
      const [carro,ventanas]=cache.get(k);
      serie.pon(clave,cap,()=>carro,metal,m,color,!a);
      if(ventanas) serie.pon('v'+k,cap,()=>ventanas,cristal,m,blanco);
      let j=0;
      for(const s of lados) for(const z of [zf,zt]) {
        const eje=a?a.userData.ruedas[j++].rotation.x:estudio?0:hash(i+1)*PI;
        R.makeRotationY((s<0?PI:0)+(z>0?giro:0)).multiply(q.makeRotationX(s*eje));
        R.scale(S.setScalar(r)).setPosition(s*(w*.5-r*.34),r,z);
        const id='rin'+lod+(lod?rin:0);
        serie.pon((a?'movil':'')+id,4*cap,()=>rueda(lod,rin),metal,M.multiplyMatrices(m,R),blanco,!a);
        if(lod===2) {
          R.makeScale(r*1.36,1,r*1.78).setPosition(s*(w*.5-r*.34),.007,z);
          serie.pon('apoyo',4*cap,plano,sombra,M.multiplyMatrices(m,R));
        }
      }
      R.makeScale(w*(estudio?1.18:1.37),1,l*(estudio?.989:1.229)).setPosition(0,.009,0);
      serie.pon('huellas',cap,plano,sombra,M.multiplyMatrices(m,R));
    }
    serie.termina();
  }
  function noche(si) { oscuro.value=si?1:0; sombra.opacity=si?.54:.835; }
  noche(false);
  return {pon,malla:()=>g,movil,paso,noche};
}
