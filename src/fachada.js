// RLR · cancelería, cristales con salón al fondo y paneles. Ricardo López Reyero
import * as T from 'three';
import { fino as herrajes, taller } from './mobiliario.js';
import { Lote, TIPO } from './lote.js';
const _RLR = 'Ricardo López Reyero';

const PI = Math.PI, RAD = PI / 180;

// Seis láminas con alfa. Los pupitres se proyectan a distintas profundidades.
function interiores(nivel) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = nivel === 2 ? 2304 : 768;
  c.height = c.width / 3;
  g.scale(c.width / 1536, c.width / 1536);
  let sem = 53;
  const azar = () => (sem = sem * 16807 % 2147483647) / 2147483647;
  const rect = (x,y,w,h,c) => { g.fillStyle=c; g.fillRect(x,y,w,h); };
  const el = (x,y,w,h,c) => {
    g.beginPath(); g.ellipse(x,y,w,h,0,0,7); g.fillStyle=c; g.fill();
  };
  const pol=(p,c)=>{
    g.fillStyle=c; g.beginPath();
    for (const [x,y] of p) g.lineTo(x,y);
    g.closePath(); g.fill();
  };
  const grafito = '#34383a';
  for(let j=0;j<6;j++) {
    g.save(); g.translate((j%3)*512,j>2?256:0);
    if(j<2) {
      rect(0,0,512,256,'#cecbbf'); rect(0,245,512,11,'#616266');
      rect(419,79,79,177,grafito); rect(422,82,73,174,'#885737');
      rect(431,98,25,73,'#43525b'); rect(430,171,29,2,'#ae8f6a');
      rect(479,172,10,3,'#dde3d8'); rect(401,135,6,9,'#f2efe9');
      rect(60,66,297,121,'#3f474c'); rect(63,69,291,114,j?'#e2e6e3':'#2b544a');
      rect(55,183,307,4,'#9c9d97');
      const tiza=j?'#34536f':'#b7c6b7';
      g.fillStyle=g.strokeStyle=tiza;
      g.font='italic 11px serif';
      g.fillText('a² + b² = c²',87,102);
      g.fillText('A = b·h / 2',87,125);
      g.fillText('Δx',256,156);
      g.beginPath(); g.moveTo(200,144); g.lineTo(200,88); g.lineTo(312,144);
      g.closePath();g.stroke();
      g.beginPath();g.arc(312,144,29,PI,PI+.45);g.stroke();
      el(388,52,14,15,grafito); el(388,52,12,13,'#ece9d9');
      rect(387,42,1,10,grafito); rect(387,52,8,1,grafito);
      rect(274,201,91,55,'#926648'); rect(268,198,104,5,'#614332');
      rect(286,177,33,21,grafito);
      rect(326,194,18,4,'#432e22'); rect(329,191,16,3,'#dbc8b3');
      rect(25,60,7,167,'#b8b4a9'); rect(24,224,9,4,'#706b68');
    } else {
      for(let i=0;i<6;i++) {
        const a=49+i*79+(azar()-.5)*7, u=a+(azar()-.5)*8;
        const tono=['#314555','#4c6067','#dde1d5','#6b3c30','#332c32'][azar()*5|0];
        if(azar()>.21+j*.045) {
          const y=150+azar()*11, lado=azar()>.5?-1:1;
          const piel=['#9c6449','#c68b66','#ad7856','#d2a784'][azar()*4|0];
          const pelo=['#261e1c','#40302a','#16171b','#2c2220'][azar()*4|0];
          const suelto=azar()<.33;
          rect(u-3,y+5,7,12,piel);
          el(u,y,8.4,11.5,piel);
          pol([[a-16,y+18],[u-4,y+12],[u+4,y+12],[a+16,y+18],
            [a+21,194],[a+14,198],[a+14,213],[a-13,213],[a-13,197],[a-21,194]],tono);
          el(u,y-3,8.55,azar()*3.6+7.5,pelo);
          if(suelto) {
            el(u,y+4,9.25,16,pelo);
            el(u+lado*3,y+14,6,11,pelo);
          } else if(azar()<.27) el(u-lado*5,y-11,5,5,pelo);
          for(const k of [-1,1]) {
            el(a+k*14,y+23,4.25,6,tono);
            rect(a+k*11-3,215,6,39,grafito);
          }
        }
        for(const k of [-1,1]) rect(a+k*22,198,2.4,56,grafito);
        rect(a-28,195,56,5,'#c38c5a'); rect(a-23,200,46,8,'#6e5642');
        if(azar()>.43) rect(a-14,193,24,2,'#ece4cd');
        rect(a-16,181,32,16,'#2e414c'); rect(a-17,216,34,4,'#334353');
        for(const k of [-1,1]) rect(a-1+k*14,191,2,63,'#60676a');
      }
    }
    g.restore();
  }
  const t = new T.CanvasTexture(c);
  t.flipY=false; t.colorSpace=T.SRGBColorSpace;
  return t;
}

export function vidrios({ nivel = 2 }) {
  const mapa = { value: null }, aulas = { value: interiores(nivel) };
  // Sonda estática de la colonia real del modelo, sin el propio edificio.
  function entorno(r, es, ocultar) {
    const cubo = new T.WebGLCubeRenderTarget(nivel===2?768:256, {
      generateMipmaps:true, minFilter:T.LinearMipmapLinearFilter
    });
    const cam = new T.CubeCamera(.6,900,cubo);
    cam.position.set(-6,9,0);
    const visibles = ocultar.filter(o => o.visible);
    for (const o of visibles) o.visible=false;
    // Para esta única captura basta el color por vértice y la dirección del sol.
    const usados=new Map(), guardar=[];
    const sombra=r.shadowMap.enabled;
    r.shadowMap.enabled=false;
    try {
      es.traverseVisible(o=>{ if(o.isLOD) o.update(cam); });
      es.traverseVisible(o=>{
        const a=o.material;
        if(!o.isMesh || !a?.isMeshStandardMaterial) return;
        if(!usados.has(a)) {
          const b=new T.MeshBasicMaterial({color:a.color,vertexColors:a.vertexColors,
            side:a.side,map:a.map,alphaTest:a.alphaTest});
          b.onBeforeCompile=s=>{
            s.vertexShader='varying float luz;\n'+s.vertexShader.replace('#include <begin_vertex>',`
              #include <begin_vertex>
              vec3 nor=normal;
              #ifdef USE_INSTANCING
                nor=mat3(instanceMatrix)*nor;
              #endif
              luz=.32+1.05*max(0.,dot(normalize(mat3(modelMatrix)*nor),vec3(-.564,.67,.484)));
            `);
            s.fragmentShader='varying float luz;\n'+s.fragmentShader.replace('#include <color_fragment>',`
              #include <color_fragment>
              diffuseColor.rgb*=luz;
            `);
          };
          usados.set(a,b);
        }
        guardar.push([o,a]); o.material=usados.get(a);
      });
      cam.update(r, es);
    } finally {
      r.shadowMap.enabled=sombra;
      for (const [o,m] of guardar) o.material=m;
      for (const m of usados.values()) m.dispose();
      for (const o of visibles) o.visible=true;
    }
    mapa.value = cubo.texture;
  }

  const crea = () => {
    const u = {
      uNoche:{value:0}, uFuerza:{value:0}, uTinte:{value:new T.Color(0xffce94)},
      uMapa:mapa, uAula:aulas
    };
    const mat = new T.MeshBasicMaterial({side:T.DoubleSide});
    mat.userData.u = u;
    mat.customProgramCacheKey=()=> 'rlr-cristal-'+nivel;
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms,u);
      const vars = `
        varying vec3 pos, n, eje;
        varying vec2 m, borde;
        flat varying vec3 panel;
      `;
      shader.vertexShader = vars + `
        attribute vec2 aCuarto;
        attribute vec3 aTang, aPanel;
        attribute vec2 aUV;
      ` + shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        pos=(modelMatrix*vec4(position,1.)).xyz;
        n=mat3(modelMatrix)*normal;
        eje=mat3(modelMatrix)*aTang;
        m=aCuarto;
        panel=aPanel;
        borde=aUV;
      `);
      shader.fragmentShader = vars + `
        uniform float uFuerza, uNoche;
        uniform vec3 uTinte;
        uniform samplerCube uMapa;
        uniform sampler2D uAula;
        float hash(vec2 v){
          vec3 p=fract(v.xyx*.1031);
          p+=dot(p,p.yzx+33.33);
          return fract((p.x+p.y)*p.z);
        }
        float marco(vec2 p,vec2 h,vec2 px){
          vec2 d=1.-smoothstep(vec2(0.),clamp(px,vec2(.002),vec2(.09)),abs(p)-h);
          return d.x*d.y;
        }
        vec4 lamina(float i,vec2 p){
          return texture2D(uAula,(vec2(mod(i,3.),floor(i/3.))
            +clamp(vec2(p.x,1.-p.y),.006,.994))/vec2(3.,2.));
        }
        vec3 sala(vec3 V,float nv){
          vec3 dim=vec3(panel.z,3.34,6.);
          vec2 id=vec2(floor(m.x/dim.x),panel.x);
          float a=hash(id+4.), b=hash(id+17.);
          vec3 o=vec3(mod(m.x,dim.x),clamp(m.y-.3,.015,dim.y-.01),0.);
          vec3 d=vec3(-dot(V,eje),-V.y,max(nv,.025));
          vec3 dt=mix(o,dim-o,step(vec3(0.),d))/max(abs(d),vec3(.0001));
          float t=min(dt.x,min(dt.y,dt.z));
          vec3 p=clamp(o+d*t,vec3(0.),dim);
          float fondo=step(dt.z,min(dt.x,dt.y));
          float plano=step(dt.y,min(dt.x,dt.z));
          float techo=plano*step(0.,d.y);
          vec2 uv=vec2(mix(p.z/6.,p.x/dim.x,fondo),p.y/dim.y);
          if (dot(eje,vec3(n.z,0.,-n.x))<0.) uv.x=1.-uv.x;
          vec3 c=lamina(step(.4,a),uv).rgb;
          c=mix(c*.82,mix(vec3(.5),vec3(.16),step(p.y,.12)),1.-fondo);
          vec2 q=p.xz/.6;
          vec2 junta=1.-smoothstep(vec2(.003),.01+fwidth(q),abs(fract(q+.5)-.5));
          c=mix(c,mix(vec3(.23,.24,.24),vec3(.66),techo)
            *(1.-.32*max(junta.x,junta.y)),plano);
          vec2 l=mod(p.xz,vec2(2.4,2.)) - vec2(1.2,1.);
          vec2 px=fwidth(p.xz);
          float luz=marco(l,vec2(.6,.095),px)*techo;
          c*=1.-.68*techo*marco(l,vec2(.64,.14),px);
          vec3 e=min(p,dim-p);
          float esquina=mix(min(e.y,mix(e.z,e.x,fondo)),min(e.x,e.z),plano);
          c*=(.54+.46*smoothstep(.0,.48,esquina))*(.52+.42*techo+.18*a);
          c*=1.-.38*exp(-p.z*1.6);
          c*=1.-.37*(plano-techo)*smoothstep(.56,1.1,p.z)*(1.-smoothstep(4.6,5.76,p.z));
          c*=1.+fondo*(.19*cos(p.x*2.62+3.14)-.095)*smoothstep(.0,2.8,p.y);
          ${nivel===2?`
          if (min(p.y,o.y)<1.68) {
            float h=(.765-o.y)/min(d.y,-.00001);
            vec2 u=o.xz+d.xz*h;
            float tablero=fract((u.x/dim.x*512.-49.)/79.+.5)-.5;
            for(int j=3;j>=0;j--){
              float z=1.+float(j)*1.19;
              vec2 v=(o.xy+d.xy*(z/d.z))/dim.xy;
              vec4 f=lamina(2.+mod(float(j)+floor(b*4.),4.),v);
              float cubierta=marco(vec2(tablero,u.y-z-.29),vec2(.349,.265),fwidth(u));
              if(h>0. && h<t && d.y<0. && u.x<dim.x*.931 && u.x>dim.x*.039) c=mix(c,vec3(.255,.157,.084),cubierta);
              if(p.z>z && v.y<.53) c=mix(c,f.rgb*(.63-.073*float(j)),f.a);
            }
          }`:`
          for(int j=1;j>=0;j--){
            float z=1.61+float(j)*2.27;
            vec2 v=(o.xy+d.xy*(z/d.z))/dim.xy;
            vec4 f=lamina(2.+float(j)+floor(b*2.)*2.,v);
            if(p.z>z && v.y<.53) c=mix(c,f.rgb*.51,f.a);
          }`}
          float persiana=step(.61,b);
          float altura=.57+2.16*a+.36*panel.y;
          float y=o.y-altura;
          float tela=persiana*smoothstep(-.009,.009,y);
          float cordon=smoothstep(.005,.021,abs(abs(borde.x)-.81));
          float vena=.46+.085*sin(y*164.)*(1.-smoothstep(.01,.04,fwidth(o.y)));
          vena*=(.84+.16*cordon)*(1.-.62*(1.-smoothstep(.008,.03,y)));
          c=mix(c,vec3(.81,.82,.79)*vena,tela);
          float enc=mix(uFuerza,max(step(.41,hash(id+7.)),uFuerza),uNoche);
          vec3 calida=mix(vec3(1.,.6,.31),uTinte,.48-.45*b);
          vec3 ir=mix(vec3(.067,.105,.127),vec3(.009,.016,.03),uNoche)
             +calida*enc*mix(.188,.735,uNoche)*(.62+.53*a);
          vec3 led=calida*enc*mix(.99,3.15,uNoche)+vec3(.13)*(1.-uNoche);
          return mix(c*ir,led,luz*(1.-tela));
        }
      ` + shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 V=normalize(cameraPosition-pos);
        float nv=abs(dot(V,n));
        float F=pow(clamp(1.-nv,0.,1.),4.);
        vec2 curva=borde*(.002+.0045*panel.y)
           +.0018*sin(3.*borde.yx+panel.y*5.)*borde;
        vec3 R=reflect(-V,normalize(n+eje*curva.x+vec3(0.,curva.y,0.)));
        vec3 delta=pos-vec3(-6.,9.,0.);
        float t=min(pos.y/max(.001,-R.y),max(25.,68.-dot(delta,R)));
        vec3 dir=normalize(t*R+delta*(1.-smoothstep(.04,.39,R.y)));
        vec3 ref=textureCube(uMapa,dir,.68).rgb;
        ${nivel===2?'ref=mix(ref,textureLod(uMapa,dir,1.+panel.y*.6).rgb,.43);':''}
        ref*=mix(vec3(.088,.277,.428),vec3(.022,.042,.082),uNoche);
        ref*=(.87+.22*panel.y)*(.88+1.16*F);
        ref+=vec3(.021,.043,.054)*pow(max(0.,1.-abs(R.y)*5.),2.)*(1.-uNoche);
        vec3 interior=sala(V,nv);
        vec2 g=abs(borde);
        float canto=1.-smoothstep(.94,.999,max(g.x,g.y));
        outgoingLight=(ref+interior*(1.-.93*F)+vec3(.002,.007,.011))*(.47+.53*canto);
        #include <opaque_fragment>
      `);
    };
    return mat;
  };
  return {dia:crea(),clona:crea,entorno};
}

export class Vidriera {
  constructor({ nivel = 2, azar = null } = {}) {
    this.nivel = nivel;
    this.azar = azar;
    this.p = []; this.n = []; this.s = [];
    this.t = []; this.ids = []; this.uv = []; this.i = [];
    this.signo = 1;
    this.inclinacion = 0;
  }

  pon(cx, cy, cz, ancho, alto, ry, sMetros, id) {
    if (ancho <= 0 || alto <= 0) return this;
    const j = this.p.length / 3;
    const vHoja = this.azar ? this.azar() : .5;
    const ruido = (vHoja-.5)*.46*RAD;
    const ang = ry + ruido, rx = this.inclinacion;
    const C = Math.cos(ang), S = Math.sin(ang);
    const U = Math.cos(rx), D = Math.sin(rx);
    const signo = this.signo;
    for (const [h,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      const x = h*ancho*.5, y = v*alto*.5;
      this.p.push(cx+C*x+S*D*y,cy+U*y,cz-S*x+C*D*y);
      this.n.push(S*U,-D,C*U);
      this.t.push(C*signo,0,-S*signo);
      this.s.push(sMetros+x*signo,cy+y*U);
      this.ids.push(id,vHoja,this.ancho || 7.15);
      this.uv.push(h,v);
    }
    this.i.push(j,j+1,j+2,j,j+2,j+3);
    return this;
  }

  malla(material) {
    if (!this.p.length) return new T.Group();
    const g = new T.BufferGeometry();
    for (const [nombre,datos,tam] of [
      ['position',this.p,3],['normal',this.n,3],
      ['aCuarto',this.s,2],['aTang',this.t,3],['aPanel',this.ids,3],['aUV',this.uv,2]
    ]) g.setAttribute(nombre,new T.Float32BufferAttribute(datos,tam));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    const m = new T.Mesh(g,material);
    m.receiveShadow = true;
    m.castShadow = false;
    m.name = 'Vidrio · salones';
    return m;
  }
}

export function tramo({ W,F,V,a,b,f,est,e,k,H,azar }) {
  const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.hypot(dx,dz);
  if (L < .01) return;
  const tx = dx/L, tz = dz/L, nx = tz*f, nz = -tx*f;
  const ry = -Math.atan2(dz,dx), cara = ry+(f>0 ? PI : 0);
  const fino = V.nivel !== 1;
  const punto = (s,y,d) => [a[0]+tx*s+nx*d,y,a[1]+tz*s+nz*d];
  const caja = (l,w,h,p,c,s,y,d) => {
    if (w>.001 && h>.001) l.caja(w,h,p,c,...punto(s,y,d),ry);
  };
  const metal = (...args) => caja(F.de(TIPO.METAL),...args);
  const muro = (...args) => caja(W.de(TIPO.ESTUCO),...args);
  const tono = (c,v=.08) => new T.Color(c).multiplyScalar(1+(azar()-.5)*v);
  const tubo = (s,y,d,r,h,c) =>
    F.de(TIPO.METAL).cil(r,r,h,c,...punto(s,y,d),fino?12:7);
  const marco = 0x414b4e, borde = 0x788184, sombra = 0x303638;
  const detalle = (s) => {
    const [x,,z]=punto(s,0,0), l=herrajes(F,x,z);
    return l && taller(l,x,z,cara);
  };
  const ranura = 0x23282b;
  const paneles = (s,w,y,h,d,p) => {
    const n = Math.max(1,Math.round(w/(fino?1.48:2.85))), q = w/n;
    caja(F.de(TIPO.PANEL),w,h,p-.025,0x663e34,s,y,d-.013);
    for (let i=0;i<n;i++)
      caja(F.de(TIPO.PANEL),q-.017,h-.018,p,tono(0x994d35,.15),
           s-w/2+q*(i+.5),y,d);
  };
  V.azar = azar;
  V.signo = -f;
  const id = k*113+e*7+1;
  const corte = est==='mixto' ? L*.32 : L;
  const partes = est==='mixto' ? [[0,corte,'cortina'],[corte,L,'cinta']]
                              : [[0,L,est]];
  for (const [inicio,fin,tipo] of partes) {
    const w = fin-inicio, centro = (inicio+fin)/2;
    const cort = tipo==='cortina', barro = tipo==='barro';
    const bajo = cort?.29:1.30, alto = cort?H-.055:H-.75;
    const h = alto-bajo, cy = (alto+bajo)/2, d = cort?.065:-.01;
    const n = Math.max(1,Math.round(w/(cort?1.21:1.37))), q = w/n;
    V.ancho=q*(cort?6:5);
    if (!cort) {
      muro(w+.09,1.02,.28,tono(0xf0f0ed),centro,.79,0);
      muro(w+.09,.75,.28,tono(0xe9eae8),centro,H-.375,0);
      for (const s of [inicio,fin]) muro(.19,h+.02,.28,0xe7e8e5,s,cy,0);
      if (barro) {
        paneles(centro,w+.12,.79,.98,.196,.12);
        paneles(centro,w+.12,H-.375,.74,.196,.12);
      }
      metal(w+.05,.058,.31,0x929694,centro,bajo-.012,.056);
      metal(w,.032,.17,sombra,centro,alto-.008,.064);
      if (fino) {
        metal(w,.025,.035,0x686e6c,centro,bajo-.05,.204);
        metal(w,.012,.012,ranura,centro,bajo-.043,.173);
        if (!barro) for(let i=4;i<n;i+=4) {
          const s=inicio+i*q;
          for(const [y,h] of [[.79,.98],[H-.375,.75]]) {
            metal(.014,h,.012,0x918c83,s,y,.14);
            metal(.008,h,.012,0xdfdfd9,s+.011,y,.143);
          }
        }
      }
    }
    metal(w,.064,.115,marco,centro,bajo+.021,d+.018);
    metal(w,.056,.115,marco,centro,alto-.022,d+.018);
    const trav = cort?1.23:alto-.57;
    if (cort) {
      metal(w,.055,.125,marco,centro,trav,d+.022);
      if(fino) metal(w,.073,.018,ranura,centro,trav,d+.012);
    }
    if(fino) for(const y of [bajo+.051,alto-.048])
      metal(w,.018,.026,ranura,centro,y,d+.014);
    for (let i=0;i<=n;i++) {
      const s = inicio+i*q;
      metal(i===0||i===n?.083:.048,h,.112,marco,s,cy,d+.025);
      if (fino) {
        metal(.061,h-.038,.018,ranura,s,cy,d+.01);
        const D=detalle(s);
        D.caja(.012,h-.014,.01,borde,-.015,cy,d+.086);
        if(i && i<n) {
          D.caja(.037,.006,.012,0x141c20,0,trav-.038,d+.084);
          D.caja(.064,.011,.016,ranura,.14,bajo+.036,d+.078);
        }
      }
      if (i===n) break;
      const m = s+q/2, abre = azar()<(cort?.055:.105) && q>.65 && h>.9;
      const glass = (y0,y1,fu=d,ang=0) => {
        V.inclinacion = ang;
        V.pon(...punto(m,(y0+y1)/2,fu),q-.038,(y1-y0)/Math.cos(ang),
              cara,m,id);
      };
      if (!abre) glass(bajo+.022,alto-.022);
      else {
        const bis = alto-.045, hoja = Math.min(.69,h*.49);
        const ang = -25*RAD, base = bis-hoja, sal = hoja*Math.sin(-ang);
        glass(bajo+.022,base);
        metal(q,.044,.10,marco,m,base,d+.02);
        glass(bis-hoja*Math.cos(ang),bis,d+sal*.5,ang);
        metal(q-.035,.041,.045,marco,m,bis-hoja*Math.cos(ang),d+sal);
        if (fino) {
          const D=detalle(m);
          D.caja(q-.07,.063,.077,ranura,0,base+.038,d-.037);
          for(const lado of [-1,1]) {
            const a=lado*(q-.076)*.5;
            D.caja(.114,.042,.05,borde,a*.75,bis,d+.047);
            D.tubo([a,bis-.22,d+.053],[a,bis-.55,d+sal*.78],.013,0x989c95);
            D.tubo([a,bis-.58,d+.032],[a,bis-.4,d+sal*.56],.009,0xbfc1bc);
            D.cil(.018,.033,ranura,a,bis-.55,d+sal*.78);
          }
        }
        for (const lado of [-1,1])
          F.de(TIPO.METAL).mete(new T.BoxGeometry(.037,hoja,.04),marco,
            ...punto(m+lado*(q-.075)/2,bis-hoja*Math.cos(ang)/2,d+sal/2),cara,ang);
      }
    }
  }
  V.inclinacion = 0;
  if (est==='cortina' && k===3) {
    paneles(L/2,L+1.6,.35,1.15,.7,1.5);
    metal(L+1.65,.052,1.55,0x815142,L/2,.937,.71);
    metal(L+1.63,.044,.075,0x573b32,L/2,-.234,1.417);
    metal(L+1.57,.027,1.38,0x754336,L/2,-.23,.69);
  } else {
    caja(F.de(TIPO.CONCRETO),L+.32,.28,.48,0xd5d6d3,L/2,.12,.17);
    metal(L+.34,.035,.062,0x939997,L/2,.256,.39);
    if (fino) {
      metal(L+.30,.025,.04,0x686f70,L/2,-.015,.365);
      metal(L+.31,.046,.022,0xa9aba7,L/2,.009,.411);
      for(let s=3.6;s<L;s+=3.6) metal(.011,.27,.014,0x868889,s,.12,.411);
    }
  }
  if ((e===3 || e===5) && L>4) {
    const paso = Math.min(1.52,L/3.5);
    const inicial = T.MathUtils.clamp(L*(e===5?.38:.62),.68,L-2*paso-.68);
    for (let i=0;i<3;i++) {
      const s = inicial+i*paso, y = H-.76;
      const blanco = tono(0xd8d9d3,.12);
      metal(1.08,.76,.42,blanco,s,y,.43);
      metal(.66,.63,.028,0x777e7d,s-.13,y,.65);
      metal(.25,.59,.026,0xc1c4bf,s+.35,y,.65);
      metal(1.16,.058,.56,0x777c78,s,y-.43,.39);
      const disco = (r,p,c,d) => F.de(TIPO.METAL).mete(
        new T.CylinderGeometry(r,r,p,fino?24:12),c,...punto(s-.13,y,d),cara,PI/2);
      disco(.286,.035,0x4b5354,.676);
      disco(.076,.046,0x9da29e,.702);
      if (fino) {
        const D=detalle(s), lado=-f;
        for (const a of [-.408,.408]) {
          metal(.049,1.03,.049,0x8e9190,s+a,2.985,.182);
          D.tubo([a,3.4,.19],[a,2.51,.65],.021,0x727b7e);
          D.caja(.07,.08,.08,0x42464b,a,y-.386,.5);
          D.caja(.098,.16,.017,0xa4a6a1,a,3.46,.15);
          D.tubo([a,3.49,.14],[a,3.49,.178],.015,sombra);
        }
        for(let j=0;j<5;j++) {
          const a=j*PI*.4;
          D.caja(.199,.051,.012,0x737778,(-.13+.153*Math.cos(a))*lado,y+.153*Math.sin(a),.701,0,(a-.23)*lado);
        }
        for(let j=0;j<8;j++) metal(.056,.023,.238,0x747774,s+.515,y+.12-.036*j,.425);
        D.caja(.133,.058,.021,0x415b6d,.35*lado,3.13,.667);
        D.caja(.13,.011,.022,blanco,.35*lado,3.14,.669);
        D.linea([[.51*lado,2.84,.41],[.62*lado,2.79,.39],[.66*lado,2.72,.3],
          [.66*lado,3.31,.26],[.48*lado,3.42,.171]],.027,0xb8afa0);
        D.linea([[.5*lado,2.65,.37],[.6*lado,2.56,.33],[.69*lado,2.65,.29],
          [.69*lado,3.24,.25],[.61*lado,3.37,.17]],.012,ranura);
        for (let j=-4;j<=4;j++)
          metal(2*Math.sqrt(.28**2-(j*.058)**2),.012,.018,0xb3b8b4,
                s-.13,y+j*.058,.717);
        for (const r of [.14,.225,.281])
          F.de(TIPO.METAL).mete(new T.TorusGeometry(r,.008,4,24),
            0xadb2ae,...punto(s-.13,y,.726),cara);
      }

      tubo(s+.56,y-.27,.262,.024,.69,0xb7b6a9);
      metal(.28,.04,.041,0xb7b6a9,s+.44,y-.61,.258);
    }
    if (fino) {
      const s=inicial+paso, D=detalle(s);
      D.linea([[-2.38,3.38,.15],[-2.24,3.31,.2],[-.65,3.25,.21],
               [.58,3.33,.23],[2.11,3.26,.21],[2.4,3.34,.17]],.016,sombra);
      const [x,,z]=punto(s,0,0), pared=taller(W,x,z,cara);
      pared.de(TIPO.ESTUCO);
      for(let j=0;j<23;j++){
        const a=Math.sin(134*j+e*46)*1.85, h=.17+.64*Math.abs(Math.cos(48*j));
        const b=a+.018+.068*(j%4)/3;
        pared.cara([a,1.235,.143],[a+.006,1.235-h,.143],[b-.01,1.235-h*.62,.143],
          [b,1.235,.143],0xf0f0ed,[.78,1,1,.91]);
      }
    }
    const s = L-.32;
    tubo(s,H/2,.285,.054,H,0x929691);
    for (const y of [.49,H-.46]) {
      tubo(s,y,.285,.066,.055,0x5b6160);
      metal(.076,.058,.164,0x727477,s,y,.185);
    }
    tubo(s,.25,.285,.066,.127,0xa3aba6);
    if (k===1) tubo(s,-H*.5,.285,.054,H,0x8b9290);
  }
  if(e===3 && k===1) {
    const s=(9.1-a[1])/tz;
    metal(1.171,2.302,.117,marco,s,1.446,.229);
    metal(1.053,2.138,.024,0x426177,s,1.437,.298);
    metal(1.069,.479,.045,0x697577,s,.565,.304);
    metal(1.016,.047,.037,0xb9c1bc,s,1.347,.339);
    metal(1.476,.082,.619,0x747978,s,2.649,.42);
    metal(.424,.201,.045,0x307059,s,2.303,.328);
  }
  if (est!=='cortina' && L>5) {
    const n = Math.max(1,Math.floor(L/9));
    for (let i=0;i<n;i++) {
      const s = (i+.5)*L/n;
      if (est==='mixto' && s<corte) continue;
      metal(.32,.14,.17,0x555c5d,s,.91,.27);
      metal(.265,.058,.13,0xd5d6ca,s,.835,.29);
    }
  }
}

// Ruidos periódicos compartidos por el acero, las bases y el manto de azotea.
export function desgaste(nivel) {
  const n=nivel===2?256:128, p=new Uint8Array(n*n*4);
  let sem=467;
  const azar=()=>(sem=sem*16807%2147483647)/2147483647;
  const v=Float32Array.from({length:n*n},azar);
  const valor=(x,y)=>v[(x&(n-1))+n*(y&(n-1))];
  const nube=(x,y,s) => {
    const i=x-x%s,j=y-y%s,a=x%s/s,b=y%s/s;
    return (1-b)*(valor(i,j)*(1-a)+valor(i+s,j)*a)
       +b*(valor(i,j+s)*(1-a)+valor(i+s,j+s)*a);
  };
  for(let y=0,i=0;y<n;y++) for(let x=0;x<n;x++,i+=4) {
    const g=valor(x,y);
    p[i]=255*(nube(x,y,32)*.51+nube(x,y,16)*.22+nube(x,y,8)*.12+nube(x,y,4)*.09+g*.06);
    p[i+1]=255*(.51*nube(x,y,4)+.22*nube(x,y,2)+.27*g);
    p[i+2]=255*g;
    p[i+3]=255;
  }
  const mapa=new T.DataTexture(p,n,n);
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping;
  mapa.generateMipmaps=true;
  mapa.magFilter=T.LinearFilter; mapa.minFilter=T.LinearMipmapLinearFilter;
  mapa.anisotropy=nivel===2?4:1;
  mapa.needsUpdate=true;
  return (techo=false)=>{
    const m=new T.MeshStandardMaterial({vertexColors:true,roughness:techo?.88:.67,metalness:techo?0:.21});
    m.customProgramCacheKey=()=>'rlr-acabado-'+techo;
    m.onBeforeCompile=s=>{
      s.uniforms.trama={value:mapa};
      s.vertexShader='attribute float aTipo; varying vec4 pieza;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        pieza=vec4(position,aTipo);
      `);
      s.fragmentShader='uniform sampler2D trama; varying vec4 pieza;\n'+s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 p=pieza.xyz;
        ${techo?`
          vec2 q=mat2(.99656,-.0829,.0829,.99656)*p.xz;
          vec3 a=texture2D(trama,q*.09).rgb;
          vec3 b=texture2D(trama,q*.51).rgb;
          float t=a.r+.18*(b.r-.5)+.14*(a.g-.5);
          float cerco=1.-smoothstep(.003,.021,abs(t-.744));
          float charco=smoothstep(.74,.76,t);
          float fila=floor(q.y);
          vec2 paso=vec2(.116*(q.x+mod(fila,2.)*4.),q.y);
          vec2 f=fract(paso)/vec2(.116,1.);
          vec2 aa=max(fwidth(q),vec2(.008));
          vec2 junta=1.-smoothstep(vec2(0.),aa+.012,f);
          float linea=max(junta.x,junta.y);
          float sombra=.12*(a.r-.5)+.095*(a.g-.5)+.13*(b.b-.5);
          diffuseColor.rgb*=(1.+sombra-.19*linea-.115*cerco-.12*charco+.037*sin(fila*45.))
            *mix(vec3(1.),vec3(1.,.928,.84),charco);
        `:`
          vec2 q=vec2(p.x+p.z,p.y+.37*p.x-.2*p.z);
          vec3 a=texture2D(trama,q*.71).rgb;
          vec3 b=texture2D(trama,vec2(q.x*2.4,p.y*.48)).rgb;
          float v=.36*a.r+.28*a.g+.18*a.b+.18*b.r;
          float filo=1.-smoothstep(.006,.065,abs(p.y-3.114));
          float parchado=texture2D(trama,q*.143).r;
          float oxido=smoothstep(.591,.742,v+.123*filo+.055*(b.g-.5)+.25*(parchado-.5));
          float pintura=step(1.16,p.y)*step(6.5,pieza.w);
          diffuseColor.rgb*=.86+.28*a.b-.14*filo;
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.061,.022)*(.5+1.45*b.g),oxido*pintura*.9);
          float vano=min(16.+.08*p.x-p.z,17.4-.082*p.z-p.x);
          diffuseColor.rgb*=mix(1.,.39,smoothstep(1.,14.,vano));
          diffuseColor.rgb*=1.-.46*exp(-max(p.y-.11,0.)*8.);
        `}
      `);
    };
    return m;
  };
}

// Marcas de rodadura, juntas y luces indirectas en coordenadas del cajón.
function pisoBajo({P,C,cajones,mat,prisma,pb},columnas) {
  const c=document.createElement('canvas'), g=c.getContext('2d');
  const k=P.nivel===2?32:16;
  c.width=64*k; c.height=72*k;
  g.scale(k,k); g.translate(34,50);
  g.fillStyle='#666562'; g.fillRect(-34,-50,64,72);
  function mancha(x,z,r,d,color) {
    g.save(); g.translate(x,z); g.scale(r,d);
    const l=g.createRadialGradient(0,0,.12,0,0,1);
    l.addColorStop(0,color); l.addColorStop(1,color.slice(0,7)+'00');
    g.fillStyle=l; g.fillRect(-1,-1,2,2); g.restore();
  }
  for(const [x,z] of C.slice(3,5)) mancha(x,z,19,14,'#d3cbba99');
  for(let x=-26;x<26;x+=3.6) for(let z=-42;z<20;z+=3.6) {
    g.fillStyle='#00000045';
    g.fillRect(x,z,3.6,.024); g.fillRect(x,z,.024,3.6);
  }
  for(const z of [6.7,-9.3,-20.8,-32.3]) {
    for(const x of [-18,-4,10]) {
      g.save(); g.translate(x,z); g.fillStyle='#e5dbb9ad';
      g.beginPath();
      for (const [a,b] of [[-1.4,-.11],[.28,-.11],[.28,-.48],[1.4,0],[.28,.48],[.28,.11],[-1.4,.11]]) g.lineTo(a*(z<-5?1:-1),b);
      g.fill(); g.restore();
    }
  }
  let sem=411;
  const azar=()=>(sem=sem*16807%2147483647)/2147483647;
  g.textAlign='center'; g.font='bold .33px sans-serif';
  cajones.forEach(([x,z,s],i)=>{
    g.save(); g.translate(x,z); g.scale(s,s);
    g.fillStyle='#d4b259cb';
    for(const a of [-1,1]) g.fillRect(a*1.28-.04,-2.4,.08,4.85);
    g.fillText(String(i+1).padStart(2,'0'),0,-1.99);
    mancha(0,1.94,1.14,.38,'#151718c4');
    for (const a of [-1,1]) {
      mancha(a*.78,-.22,.29,3.7,'#2627265b');
      if(azar()>.52) continue;
      const x=azar()*.8-.4;
      for(let j=0;j<13;j++) mancha(x+azar()*.5-.25,1.02+azar()*.51,.05+.28*azar(),.04+.21*azar(),'#251c1579');
    }
    g.restore();
  });
  for(const [x,z] of columnas) {
    mancha(x,z,1.28,1.17,'#28221da9');
    mancha(x,z,.54,.54,'#12161ae0');
    mancha(x+3.6,z,3.7,2.35,'#e4d3b236');
  }
  const t=new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace; t.anisotropy=P.nivel===2?8:2;
  const geo=prisma(C,.1), p=geo.attributes.position;
  for(let i=0;i<p.count;i++) geo.attributes.uv.setXY(i,(p.getX(i)+34)/64,1-(p.getZ(i)+50)/72);
  geo.setAttribute('color',new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3));
  geo.setAttribute('aTipo',new T.BufferAttribute(new Uint8Array(p.count).fill(TIPO.CONCRETO),1));
  const m=new T.Mesh(geo,mat.clona({map:t}));
  m.position.y=.02; m.receiveShadow=true;
  pb.add(m);
}

// Losacero. Cada pliegue se recorta contra el contorno en planta.
function losacero(L,C) {
  const X=C.map(p=>p[0]), min=Math.min(...X),max=Math.max(...X);
  const {cara}=taller(L,0,0);
  L.de(TIPO.LAMINA);
  const cortes=x=>{
    const v=[];
    C.forEach(([a,b],i)=>{
      const [c,d]=C[(i+1)%C.length];
      if ((a>x)!==(c>x)) v.push(b+(d-b)*(x-a)/(c-a));
    });
    return v.sort((a,b)=>a-b);
  };
  const f=L.nivel===2?[[0,3.69],[.094,3.69],[.134,3.6],[.265,3.6],[.305,3.69]]:[[0,3.61],[.305,3.66],[.61,3.61]];
  for(let x=min;x<max;x+=f.at(-1)[0]) for(let i=1;i<f.length;i++){
    const [q,h]=f[i-1], [r,k]=f[i];
    const xs=[x+q,...X.filter(u=>u>x+q && u<x+r).sort((a,b)=>a-b),x+r];
    for(let j=1;j<xs.length;j++) {
      const a=xs[j-1],b=xs[j];
      if(b-a<.0001) continue;
      const u=cortes(a+.00001),v=cortes(b-.00001);
      for(let t=0;t+1<Math.min(u.length,v.length);t+=2){
        const y=l=>h+(k-h)*(l-x-q)/(r-q);
        cara([a,y(a),u[t]],[b,y(b),v[t]],[b,y(b),v[t+1]],[a,y(a),u[t+1]],
          h===k?h>3.65?0x7b7972:0xbab8ad:0x96968d);
      }
    }
  }
}

function letreros(gr,puntos) {
  const t=document.createElement('canvas'), c=t.getContext('2d');
  t.width=512; t.height=224;
  c.fillStyle='#164f40'; c.fillRect(0,0,512,112);
  c.strokeStyle=c.fillStyle='#fff5dc'; c.lineWidth=4; c.strokeRect(6,6,500,100);
  c.font='bold 73px sans-serif'; c.fillText('SALIDA',34,83);
  c.beginPath(); c.moveTo(333,55); c.lineTo(464,55); c.moveTo(422,22); c.lineTo(464,55); c.lineTo(422,88);
  c.lineWidth=13; c.stroke();
  c.fillStyle='#edae2c'; c.fillRect(0,112,512,112);
  c.fillStyle='#1a2023'; c.font='bold 58px sans-serif'; c.fillText('PRECAUCIÓN',53,190);
  const geo=new T.BufferGeometry(), tex=new T.CanvasTexture(t);
  const p=[],uv=[];
  for(const s of [1,-1]) for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
    p.push(.812*s*a,.18*b,.033*s); uv.push(.5+.5*a,.5+.25*(b-s));
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);
  tex.anisotropy=4; tex.colorSpace=T.SRGBColorSpace;
  const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:tex,color:0xc4c2ba}),puntos.length);
  puntos.forEach(([x,z],i)=>m.setMatrixAt(i,new T.Matrix4().makeTranslation(x,2.865,z-.56)));
  gr.add(m);
}

export function estacionamiento(op) {
  const {P,pb,mat,C,dentro,cajones,acabado,foco,primero,H}=op;
  const alto=P.nivel===2, A=new Lote(P.nivel), S=new Lote(P.nivel);
  const dentroPB=(x,z)=>dentro(C,x,z), columnas=[], salidas=[];
  const gris=0xb7b1a4, base=0x7b7468, carbon=0x383939;
  const viga=(x,z,ry,l,borde=false)=>{
    const {caja:B}=taller(A,x,z,ry);
    B(l,.484,.024,borde?0xc5b9a6:0x9e9486,0,3.35,0);
    for(const y of [3.114,3.577]) B(l,.035,.278,gris,0,y,0);
    const n=Math.ceil(l/2.8);
    for(let i=0;i<n;i++) B(.019,.43,.212,base,l*(i/n-.5),3.35,0);
  };
  // IPR con placa de unión, patines y defensa de concreto.
  for(let x=-26;x<20;x+=7.2) for(let z=-42;z<19;z+=7.2) {
    if(!dentroPB(x,z)) continue;
    // La última hilera se retranquea para dejar pasar la reja.
    const eje=x>16?x-.59:x;
    columnas.push([eje,z]);
    const {caja:B,cil:G}=taller(A,eje,z);
    const {caja:M,tubo:F}=taller(P,x,z);
    const D=alto?taller(herrajes(P,eje,z),eje,z):null;
    B(.023,1.97,.267,base,0,2.127,0);
    for(const s of [-1,1]) B(.292,1.98,.025,gris,0,2.119,s*.133);
    B(.46,.042,.429,base,0,3.075,0);
    B(.318,.449,.171,base,0,3.34,0);
    if(D) for(const a of [-1,1]) {
      D.caja(.21,.35,.036,0x726559,a*.15,3.35,0);
      for (const h of [3.22,3.47]) for(const u of [.13,.21])
        D.tubo([a*u,h,-.04],[a*u,h,.04],.021,0x504337);
      D.tubo([a*.125,2.97,0],[a*.34,3.08,0],.057,base,4);
      D.caja(.095,.119,.012,0xd1ccba,0,2.34,a*.15);
    }
    A.de(TIPO.CONCRETO);
    const r=.33;
    for(let q=0;q<6;q++) G(q===5?.306:r,.172,q%2?0x302e2d:0xd3a639,0,.206+q*.172,0,r,alto?16:9);
    G(.341,.083,0x6f6b61,0,.155,0,.379,alto?16:9);
    if(dentroPB(x+7.2,z)) {
      viga(x+3.6,z,0,7.2);
      F([0,2.972,.35],[7.2,2.972,.35],.041,0x904235,8);
      F([0,3.015,.48],[7.2,3.015,.48],.019,0x777977);
      // Luminaria suspendida con difusor y grapas.
      M(1.31,.073,.174,0x797d7a,3.6,2.984,0);
      foco(1.235,.026,.131,x+3.6,2.938,z);
      for (const a of [-1,1]) {
        M(.029,.104,.058,base,3.6+a*.506,3.055,0);
        if(D) {
          D.caja(.028,.106,.039,base,3.6+a*1.99,3.05,.35);
          D.tubo([3.6+a*1.99,2.972,.32],[3.6+a*1.99,2.972,.38],.052,carbon);
        }
      }
      if(z>7 && z<12 && x<-5 && x>-15 || z<-30 && x<-4) {
        M(1.69,.411,.06,carbon,3.6,2.865,-.56);
        for(const a of [-.68,.68]) {
          M(.044,.153,.037,base,3.6+a,3.124,-.56);
          M(.044,.043,.606,base,3.6+a,3.172,-.282);
        }
        salidas.push([x+3.6,z]);
      }
    }
    if(dentroPB(x,z+7.2)) {
      viga(eje,z+3.6,PI/2,7.2);
      F([-.34,2.86,0],[-.34,2.86,7.2],.059,0xb7b3a8,8);
      if(D) for (const v of [1.4,5.8]) {
        D.caja(.031,.273,.026,0x84807a,-.34,2.98,v);
        D.tubo([-.34,2.86,v-.044],[-.34,2.86,v+.044],.066,carbon);
      }
    }
  }
  for(const e of [3,4]) {
    const [x,z]=C[e],[u,v]=C[e+1], l=Math.hypot(u-x,v-z), ry=-Math.atan2(v-z,u-x);
    viga((x+u)/2,(z+v)/2,ry,l+.16,true);
    const {caja:B,tubo:F}=taller(A,x,z,ry);
    F([0,3.618,-.099],[l,3.618,-.099],.026,carbon);
    for(let a=.3;a<l;a+=3.58) {
      B(.22,.48,.116,base,a,3.35,0);
      for(const h of [3.22,3.49]) for(const b of [-.052,.052])
        F([a+b,h,-.077],[a+b,h,.077],.019,carbon);
    }
  }
  for(const [x,z,s] of cajones) {
    const {caja:B}=taller(P,x,z+s*1.99);
    B(1.68,.083,.19,0x353635,0,.162,0);
    B(1.62,.046,.132,0x45463f,0,.226,0);
    for(const a of [-1,1]) B(.276,.084,.194,0xc69626,a*.54,.199,0);
  }
  losacero(S,C);
  const acero=acabado(), losa=S.malla(acero);
  losa.position.y=-H;
  losa.castShadow=false; losa.userData.sinAO=true;
  primero.add(losa);
  pb.add(A.malla(acero),P.malla(mat.lote));
  pisoBajo(op,columnas);
  letreros(pb,salidas);
}
