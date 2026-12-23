// RLR · herramientas de superficies para los coches y las personas. Ricardo López Reyero
import * as T from 'three';

const {sin, cos, PI, abs, max, min, sqrt, atan2} = Math;
export const lados = [-1,1], tau = PI*2, mezcla = (a,b,k) => a+(b-a)*k;
const K = new T.Color(), V = (x,y,z) => new T.Vector3(x,y,z);

// Superficies paramétricas indexadas. El cuarto componente permite pintar oclusión.
export class Forma {
  p=[]; i=[]; c=[]; d=[];
  red(color, n, m, punto, inv=false) {
    const b=this.p.length/3, id=Array.isArray(color)?color[0]:0;
    K.setHex(Array.isArray(color)?color[1]:color);
    for(let j=0;j<=m;j++) for(let i=0;i<=n;i++) {
      const [x,y,z,a=1]=punto(i/n,j/m,i,j);
      this.p.push(x,y,z);
      this.c.push(K.r*a,K.g*a,K.b*a);
      if(this.pesos) this.pesos(this.d,id,x,y,z);
      else this.d.push(id,i/n,j/m,y);
      if(!i || !j) continue;
      const k=b+j*(n+1)+i, l=k-n-1;
      if(inv) this.i.push(l-1,k-1,l,l,k-1,k);
      else this.i.push(l-1,l,k-1,l,k,k-1);
    }
  }
  caja(c,x,y,z,w,h,d,rx=0,ry=0) {
    const p=V(), e=new T.Euler(rx,ry,0,'YXZ');
    for(const s of lados) for(let k=0;k<3;k++) this.red(c,1,1,(a,b)=>{
      const u=a*2-1,v=b*2-1;
      p.set(k===0?s:k===1?v:u,k===1?s:k===2?v:u,k===2?s:k===0?v:u);
      p.set(p.x*w/2,p.y*h/2,p.z*d/2).applyEuler(e);
      return [x+p.x,y+p.y,z+p.z];
    },s<0);
  }
  ovo(c,x,y,z,w,h,d,n=10,m=6,rx=0) {
    this.red(c,n,m,(u,v)=>{
      const a=u*tau,b=(v-.5)*PI,l=cos(b), Y=h*sin(b), Z=d*l*cos(a);
      return [x+w*l*sin(a),y+Y*cos(rx)-Z*sin(rx),z+Z*cos(rx)+Y*sin(rx)];
    });
  }
  tubo(c,p,r,n=5) {
    const t=V(),u=V(),v=V();
    this.red(c,n,p.length-1,(a,b,i,j)=>{
      const q=p[j];
      if(!i) {
        const A=p[max(j-1,0)], B=p[min(j+1,p.length-1)];
        t.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize();
        if(!j) u.set(abs(t.x)<.85?1:0,abs(t.x)<.85?0:1,0);
        v.crossVectors(t,u).normalize();
        u.crossVectors(v,t);
      }
      const R=Array.isArray(r)?r[j]:r, f=R*cos(tau*a), g=R*sin(tau*a);
      return [q[0]+u.x*f+v.x*g,q[1]+u.y*f+v.y*g,q[2]+u.z*f+v.z*g];
    });
  }
  geo() {
    const g=new T.BufferGeometry();
    for(const [k,a,n] of [['position',this.p,3],['color',this.c,3],['dato',this.d,4]])
      g.setAttribute(k,new T.Float32BufferAttribute(a,n));
    g.setIndex(this.i);
    g.computeVertexNormals();
    return g;
  }
}


export const P=[1,0xffffff], plata=[2,0xd4d6d8], titanio=[2,0x757b81],
  vidrio=[3,0x28333d], led=[4,0xecf7ff], rojo=[5,0xfa0820], placa=[6,0xe4e6e3],
  goma=[7,0x2a292a], piano=[9,0x101319], humo=[10,0x172129], techo=[11,0xffffff],
  cristal=[12,0x142029], panal=[13,0x15171b], rubi=[14,0x780212], disco=[15,0x979491],
  espejo=[16,0x818790], negro=0x141418, junta=0x090a0d, grafito=0x25272b;
export const lista=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
export const sat=x=>min(1,max(0,x));
export const suave=x=>sat(x)**2*(3-2*sat(x));
export const curva=(datos,t,j=1)=>{
  let i=1;
  while(i<datos.length-1&&datos[i][0]<t)i++;
  const a=datos[i-1],b=datos[i];
  return mezcla(a[j],b[j],sat((t-a[0])/(b[0]-a[0])));
};

// Normales de las dos tangentes de la sección, sin sesgo por el tamaño del triángulo.
const a=V(),b=V(),d=V(),e=V();
export class Piel extends Forma {
  n=[];
  paño(c,n,m,fn,inv=false,cierre=false) {
    const k=this.p.length;
    this.red(c,n,m,fn,inv);
    const w=(n+1)*3, p=this.p, normal=this.n;
    function tangente(v,h,l,r) {
      v.fromArray(p,h+l).sub(e.fromArray(p,h)).normalize().negate();
      v.add(d.fromArray(p,h+r).sub(e).normalize());
    }
    for(let j=0,h=k;j<=m;j++) for(let i=0;i<=n;i++,h+=3) {
      tangente(a,h,i?-3:cierre?(n-1)*3:0,i<n?3:cierre?(1-n)*3:0);
      tangente(b,h,j?-w:0,j<m?w:0);
      if(inv)b.negate();
      a.cross(b);
      if(a.lengthSq()>1e-9) {
        a.normalize();
        if(abs(p[h])<.00001 && abs(a.x)<.72) a.setX(0).normalize();
        normal.push(h,a.x,a.y,a.z);
      }
    }
  }
  // Duplicar la media carrocería e invertir el orden de sus triángulos.
  refleja() {
    const k=this.p.length, v=k/3;
    for(let j=0;j<k;j+=3) {
      this.p.push(-this.p[j],this.p[j+1],this.p[j+2]);
      this.c.push(this.c[j],this.c[j+1],this.c[j+2]);
    }
    for(let j=0;j<v*4;j+=4) this.d.push(this.d[j],this.d[j+1],this.d[j+2],this.d[j+3]);
    for(let j=0,l=this.i.length;j<l;j+=3) this.i.push(this.i[j]+v,this.i[j+2]+v,this.i[j+1]+v);
    for(let j=0,l=this.n.length;j<l;j+=4) this.n.push(this.n[j]+k,-this.n[j+1],this.n[j+2],this.n[j+3]);
  }
  geo() {
    // En los polos y los recortes del guardabarros pueden coincidir dos vértices.
    const {i,p}=this;
    let k=0;
    for(let h=0;h<i.length;h+=3) {
      const u=i[h],v=i[h+1],w=i[h+2];
      e.fromArray(p,u*3);
      a.fromArray(p,v*3).sub(e); b.fromArray(p,w*3).sub(e);
      if(a.cross(b).lengthSq()<1e-19) continue;
      i[k++]=u; i[k++]=v; i[k++]=w;
    }
    i.length=k;
    const g=super.geo(), N=g.attributes.normal.array;
    for(let i=0;i<this.n.length;i+=4) {
      const j=this.n[i]; N[j]=this.n[i+1]; N[j+1]=this.n[i+2]; N[j+2]=this.n[i+3];
    }
    return g;
  }
}
