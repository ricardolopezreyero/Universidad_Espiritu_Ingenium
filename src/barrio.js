// RLR · casas, calles, lomas, postes y cables alrededor. Ricardo López Reyero
import * as T from 'three';
import { Lote, TIPO } from './lote.js';
import { mancha } from './vegetacion.js';
const _RLR = 'Ricardo López Reyero';
const { LISO, CONCRETO, ESTUCO, ASFALTO, METAL, LAMINA, BLOCK, TIERRA } = TIPO;
const PI = Math.PI, TAU = 2 * PI;
const sat = t => Math.min(1, Math.max(0, t)), mezcla = (a, b, t) => a + (b - a) * t;
const tramo = (a, b, t) => a.map((v, i) => mezcla(v, b[i], t));
const largo = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const color = (t, k = 1) => new T.Color(t).multiplyScalar(k);
const muros = [0xe7e2d8,0xd4cec1,0xb7b5ad,0xe5d8bd,0xb7aba0,0xd9d6ce,0xc4c2b8,
  0xdedbd1,0xe1d6c4,0xa39c92,0xe1dacd,0xb6b6b1,0xccbda4,0xc6c3bd,
  0xd1ac74,0xb66c57,0x97afa6,0x9baab5,0xca966e,0xceaa9e];
const azoteas = [0xb8b0a6,0xc8c4ba,0xb6b0a9,0xc3bbae,0xd3cec4,0xaba7a0,0xa46556,0xa75a49];
const fierros = [0x34383a,0x59574f,0x5d514b,0x4f5c60,0x383638,0xccc6b7];
const telas = [0xac5441,0x536e76,0xb38a42,0x527662,0x3f556e];
const tonoBlock = 0xa6a197, oxido = 0x76513c, cobre = 0x463d34;
const semilla = n => () => (n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296;
const lienzo = (w, h = w) => {
  const a = document.createElement('canvas'); a.width = w; a.height = h;
  return a.getContext('2d', { willReadFrequently: true });
};
function mapa(c, ani = 4) {
  const m = new T.CanvasTexture(c.canvas);
  m.colorSpace = T.SRGBColorSpace; m.anisotropy = ani;
  m.wrapS = m.wrapT = T.RepeatWrapping;
  return m;
}

// Vidrio, herrería y rótulos. Las últimas filas son frentes para el fondo.
function rotulos(alta) {
  const R = semilla(592), n = alta ? 256 : 128, c = lienzo(n * 8, n * 4);
  c.scale(n / 256, n / 256);
  const rect = (x,y,w,h,col) => { c.fillStyle = col; c.fillRect(x,y,w,h); };
  function texto(t, x, y, h, w, col) {
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 ' + h + 'px Arial, sans-serif'; c.fillText(t, x, y, w);
  }
  function degrada(a,b) {
    const d = c.createLinearGradient(0, 0, 0, 256);
    d.addColorStop(0, a); d.addColorStop(1, b);
    return d;
  }
  const negocios = ['ABARROTES', 'TALLER', 'PAPELERÍA', 'TACOS', 'ESTÉTICA', 'REFACCIONES'];
  for (let i = 0; i < 32; i++) {
    c.save(); c.translate(i % 8 * 256, (i >> 3) * 256);
    c.beginPath(); c.rect(0,0,256,256); c.clip();
    rect(0,0,256,256,'#f3f0eb');
    if (i < 4) {
      rect(0,0,256,256,degrada('#7894a5','#222a31'));
      for (let j = 0; j < 20; j++)
        rect(R()*252, 93+R()*82, 47, 197, R() < .6 ? '#151f2970' : '#67707640');
      const cielo = i % 2 ? '#d0d4d3' : '#879392';
      for (let x = 0; x < 256; x += 3) if (i < 3 && (x < i * 54 || x > 228 - i * 32)) {
        c.globalAlpha = .45 + Math.cos(x * .4) * .12 + R()*.1; rect(x,0,3,256,cielo);
      }
      c.globalAlpha = 1;
      if (i === 3) for (let y=0; y<206; y+=12) rect(0,y,256,10,'#ccc2ad94');
      rect(0,0,256,37,degrada('#0008','#0000'));
      rect(0,0,128,256,'#9babbd22');
    } else if (i === 4) {
      rect(0,0,256,256,'#d5d4d0');
      for (let j=0;j<256;j+=7) {
        rect(0,j,256,2,'#858785'); rect(0,j+2,256,1,'#efefed');
      }
      rect(0,0,9,256,'#737473'); rect(247,0,9,256,'#686b67'); rect(0,249,256,7,'#555750');
    } else if (i === 5) {
      rect(0,0,256,256,'#d8d7d3');
      for (let j = 12;j < 240;j+=62) for (let y=12;y<220;y+=119) {
        rect(j,y,49,108,'#8a8982'); rect(j+2,y+3,47,105,'#fffefa');
        rect(j+6,y+6,39,97,'#c6c3c0');
      }
      rect(125,0,4,256,'#393834');
    } else if (i === 6) {
      for(let x=6;x<256;x+=11) {
        rect(x,0,3,256,'#aeadab'); rect(x+3,0,2,256,'#fff');
      }
      rect(0,12,256,3,'#85847f'); rect(0,227,256,4,'#aaa9a6');
    } else if (i === 7) {
      rect(10,6,232,244,'#777770');
      c.beginPath(); c.arc(130,128,105,0,TAU); c.fillStyle='#28292a';c.fill();
      for(let x=17;x<248;x+=8) rect(x,10,3.5,236,'#babcb9');
      for(let y=12;y<248;y+=7) rect(12,y,229,2,'#92928f');
    } else if (i < 14) {
      const a = ['#b03421','#134876','#2a6f62','#ba3923','#843345','#273f61'][i-8];
      const b = i % 2 ? '#f8d785' : '#f4ece0';
      rect(0,0,256,256,b); rect(0,7,256,21,a); rect(0,197,256,59,a);
      texto(negocios[i-8],128,116,119,236,a);
      texto(['FRUTAS   •   VERDURAS','SERVICIO AUTOMOTRIZ','COPIAS   •   RECARGAS',
        'ASADA   •   ADOBADA','CORTES   •   TINTES','VENTA AL PÚBLICO'][i-8],128,226,35,201,'#fff1dd');
    } else if (i === 14) {
      rect(0,0,256,256,'#fbf6eb'); texto('E',128,136,199,139,'#23252b');
      c.beginPath(); c.arc(128,128,105,0,TAU); c.moveTo(53,52);c.lineTo(202,205);
      c.lineWidth=16; c.strokeStyle='#af362d'; c.stroke();
    } else if (i === 15) {
      rect(0,0,256,256,'#204657'); texto('DURANGO',128,109,98,228,'#f4f3e8');
      rect(16,188,223,5,'#d8dadd');
    } else {
      const bajo = i < 23, nave = i >= 30, claro = i % 4 === 0;
      const h = bajo ? 194 : 122, y = bajo ? 57 : 53;
      rect(0,0,256,256,degrada('#d3d0ca','#fff'));
      rect(0,0,256,8,'#adaaa7'); rect(0,246,256,10,'#bbb9b4');
      let a = 14;
      if (bajo) {
        a = i % 2 ? 121 : 68;
        rect(8,y-5,a,h+6,'#46454a');
        rect(13,y+3,a-10,h-4,claro?'#b9bab7':'#555863');
        for(let j=79;j<245;j+=15) rect(12,j,a-10,4,'#3839417a');
      }
      const k = nave ? 1 : i === 28 ? 3 : i === 19 || i === 25 ? 1 : 2;
      for (let j=0;j<k;j++) {
        const w=(247-a)/k, x=a+w*(j+.16+R()*.14), v=nave?86:63+R()*18;
        const W=nave?39:Math.min(61,w*(.47+R()*.18)), H=nave?54:94+R()*13;
        rect(x-2,v-6,W+5,H+12,'#fcf9eb');
        rect(x,v,W,H,'#233347'); rect(x+1,v+9,W-1,H-10,R()<.36?'#838e92':'#4c5b6c');
        for(let m=0;m<4;m++)rect(x+3+m*4,v+11,3,H*.84,'#bdc3bf6c');
        rect(x+W*.46,v,1.52,H,'#ccc8bf');
        rect(x-4,v+H,W+7,7,'#958c80');
        if(i%3===2) for(let t=3;t<W;t+=5)rect(x+t,v,1.27,H,'#36363a');
        if(i===26 || i===31)rect(x-9,v-17,W+16,18,'#81382b');
      }
      if(i === 24 || i === 19) for(let j=14;j<241;j+=8) rect(j,143,2,97,'#303030cf');
      if(i === 25 || i === 17) {
        rect(21,16,216,38,'#85342b'); rect(21,54,216,15,'#4844447c');
      }
    }
    for (let j=0;j<60;j++)
      rect(R()*256, R()*.6, R()*4, R()**3*199, '#5d442c0b');
    c.restore();
  }
  return mapa(c);
}

// Lavado de la pintura bajo pretiles, resanes y polvo junto al firme.
function pinturaVieja(alta) {
  const n=alta?768:384,c=lienzo(n,n),R=semilla(763);
  c.scale(n/768,n/768);
  c.fillStyle='#fff'; c.fillRect(0,0,768,768);
  const grad=(a,b,x,y,w,h)=>{
    const g=c.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,a);g.addColorStop(1,b);
    c.fillStyle=g;c.fillRect(x,y,w,h);
  };
  grad('#372c2244','#aba59600',0,0,768,78);
  grad('#5343314b','#968f8000',0,768,768,-156);
  for(let i=0;i<245;i++){
    const x=R()*768, h=R()**3*428+13;
    grad('#7253321a','#ad9c8500',x,0,1+R()*9,h);
    grad('#48382422','#968f8000',x,768,2+R()*14,-h*.39);
  }
  for(let i=0;i<300;i++){
    const x=R()*768,y=R()*768;
    c.fillStyle=i%3?'#695d4b0a':'#ffefd908';
    c.fillRect(x,y,R()*47+5,R()*45+3);
  }
  for(let k=0;k<6;k++){
    let x=R()*720,y=R()*764;
    c.beginPath();c.moveTo(x,y);
    const b=k%2?1:-1;
    for(let i=0;i<21;i++){
      x+=R()*11-4;y+=R()*6*b;
      c.lineTo(x,y);
    }
    c.lineWidth=.86;c.strokeStyle='#3b363227';c.stroke();
  }
  c.fillStyle='#fff'; c.fillRect(0,752,16,16);
  return mapa(c,4);
}

// Proyección ortográfica de las casas fuera del mapa de sombras del campus.
// La altura de corte del rayo con cada volumen se calcula una vez.
function sombras(alta) {
  const n=alta?896:448, paso=704/n, bytes=new Uint8Array(n*n*4), R=semilla(951);
  const mapa=new T.DataTexture(bytes,n,n);
  mapa.magFilter=mapa.minFilter=T.LinearFilter;
  mapa.wrapS=mapa.wrapT=T.RepeatWrapping;
  mapa.needsUpdate=true;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++) {
    const k=(j*n+i)*4;
    bytes[k+2]=R()*255;
    bytes[k+3]=109+R()*146;
  }
  function proyecta(m,w,d,h) {
    const [x,y,z]=m.p(0,0,0);
    if(Math.abs(x)>344||Math.abs(z)>344)return;
    const cs=Math.cos(m.a),sn=Math.sin(m.a), W=w/2,D=d/2,H=y+h;
    const a=.8434,b=-.7229, X=x+H*a,Z=z+H*b;
    const ku=1/(a*cs-b*sn||.00001),kv=1/(b*cs+a*sn||.00001);
    const rx=Math.abs(cs)*W+Math.abs(sn)*D,rz=Math.abs(sn)*W+Math.abs(cs)*D;
    const id=q=>Math.max(0,Math.min(n,Math.round(q/paso+n/2)));
    const i0=id(X-rx-(h+3.5)*a),i1=id(X+rx),j0=id(Z-rz),j1=id(Z+rz-(h+3.5)*b);
    for(let j=j0;j<j1;j++) for(let i=i0;i<i1;i++) {
      const dx=(i+.5-n/2)*paso-X,dz=(j+.5-n/2)*paso-Z;
      const u=(dx*cs-dz*sn),v=(dx*sn+dz*cs);
      const l=(-W-u)*ku,r=(W-u)*ku,f=(-D-v)*kv,g=(D-v)*kv;
      const s=Math.max(0,Math.min(l,r),Math.min(f,g));
      if(s<=Math.min(h+3.5,Math.max(l,r),Math.max(f,g))) {
        const k=(j*n+i)*4;
        bytes[k]=Math.min(255,Math.max(bytes[k],(H-s+8)*2));
      }
    }
    const iz=id(x-rx-3),de=id(x+rx+3),norte=id(z-rz-3),sur=id(z+rz+3);
    for(let j=norte;j<sur;j++)for(let i=iz;i<de;i++) {
      const dx=(i+.5-n/2)*paso-x,dz=(j+.5-n/2)*paso-z;
      const borde=Math.max(Math.abs(dx*cs-dz*sn)-W,Math.abs(dx*sn+dz*cs)-D);
      const k=(j*n+i)*4+1;
      bytes[k]=Math.max(bytes[k],178*sat(1-borde*.36));
    }
  }
  return { mapa, proyecta };
}

// Iluminancia nocturna aproximada de los postes, en planta.
function alumbrado() {
  const n=256, datos=new Uint8Array(n*n*4);
  const mapa=new T.DataTexture(datos,n,n);
  mapa.minFilter=mapa.magFilter=T.LinearFilter;
  mapa.needsUpdate=true;
  function poste(x,z) {
    const i0=Math.floor(x)+128, j0=Math.floor(z)+128;
    for(let j=j0-14;j<j0+15;j++)for(let i=i0-14;i<i0+15;i++){
      const d=(x-i+127.5)**2+(z-j+127.5)**2;
      const a=sat(1-d/194)**3/(1+.026*d);
      const k=4*(j*n+i);
      datos[k]=Math.min(255,datos[k]+a*231);
    }
  }
  function recibe(mat) {
    const clave=mat.customProgramCacheKey(), compila=mat.onBeforeCompile;
    mat.customProgramCacheKey=()=>clave+'-farol';
    mat.onBeforeCompile=(s,r)=>{
      compila.call(mat,s,r);
      s.uniforms.farol={value:mapa};
      s.vertexShader='varying vec3 puntoFarol;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\npuntoFarol=position;');
      s.fragmentShader='varying vec3 puntoFarol;\nuniform sampler2D farol;\n'+s.fragmentShader
        .replace('#include <emissivemap_fragment>',`
          #include <emissivemap_fragment>
          #if NUM_DIR_LIGHTS > 0
            if(directionalLights[0].color.r < 1.) {
              float luz=texture2D(farol, puntoFarol.xz/256.+.5).r;
              totalEmissiveRadiance+=vec3(.61,.397,.211)*diffuseColor.rgb*luz*(1.-smoothstep(1.,8.,puntoFarol.y));
            }
          #endif
        `);
    };
    return mat;
  }
  return { recibe, poste };
}

// La neblina del valle oculta el final del relieve, incluso en modo nocturno.
function fondo(campo,map) {
  const m = new T.MeshLambertMaterial({ vertexColors: true, map: map || null });
  m.onBeforeCompile = s => {
    s.uniforms.colonia={value:campo};
    const vars='varying vec3 sitio;\nvarying vec3 orientacion;\n';
    s.vertexShader=vars+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      sitio = position; orientacion = abs(normal);
    `);
    s.fragmentShader = 'uniform sampler2D colonia;\n'+vars+s.fragmentShader.replace('#include <lights_fragment_begin>', `
      #if NUM_DIR_LIGHTS > 0
        vec3 cielo = vec3(.067,.079,.097) * (.82 + .18 * normal.y);
        float ndl = max(0.,dot(normal,directionalLights[0].direction));
        vec2 luz = sitio.xz + sitio.y*vec2(.8434,-.7229);
        float activo=1.-smoothstep(290.,350.,max(abs(luz.x),abs(luz.y)));
        float y = texture2D(colonia,luz/704.+.5).r*127.5-8.;
        float umbra = smoothstep(.29,1.55,y-sitio.y)*activo;
        float contacto = texture2D(colonia,sitio.xz/704.+.5).g;
        vec2 st = mix(vec2(dot(sitio.xz,orientacion.zx),sitio.y*.23),sitio.xz,orientacion.y);
        vec2 q = texture2D(colonia,st*.0021).ba;
        float grano = texture2D(colonia,st*.00038).b;
        float tono = .791 + .15*q.x + .14*grano + .091*q.y;
        tono *= 1.-contacto*activo*(.18+.18*orientacion.y);
        reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * tono *
          (cielo + ndl * .266 * (1.-.89*umbra));
      #endif
    `).replace('#include <lights_fragment_maps>', '')
      .replace('#include <lights_fragment_end>', '')
      .replace('#include <fog_fragment>', `
      #ifdef USE_FOG
        float f = smoothstep(122., 537., length(sitio.xz));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, f * .9);
      #endif
      #include <fog_fragment>
    `);
  };
  m.customProgramCacheKey = () => 'barrio-distancia';
  return m;
}

export function barrio({ L: base, V, azar, nivel, via, mat, loma, predio }) {
  const alta = nivel === 2, grupo = new T.Group(), focos = [], lejanas = [], prendidas = [], estacionados = [];
  grupo.name = 'Colonia';
  let rnd=semilla(722);
  const R = (a,b) => mezcla(a,b,rnd()), I = (a,b) => Math.floor(R(a,b+1));
  const elige = a => a[Math.floor(rnd()*a.length)], tono = (t,k = R(.84,1.06)) => color(t,k);
  const sol= sombras(alta), atlas = rotulos(alta), simple = fondo(sol.mapa), mapaLejos = fondo(sol.mapa,atlas);
  const pintura = new T.MeshStandardMaterial({ map: atlas, roughness: .68, vertexColors: true });
  const faroles=alumbrado();
  const matCerca=mat.lote, desgaste=faroles.recibe(mat.clona({map:pinturaVieja(alta)}));
  let L=base,A,uv,capas;
  const capa=(alto,y,fn)=>{
    const inicio=L.n;fn();
    capas.push([inicio,L.n-inicio,y,alto]);
  };
  const inicia = () => { L = new Lote(nivel); A = new Lote(nivel); uv = []; capas=[]; };
  // A partir de 110 m se reutilizan los mismos vértices sin herrajes finos.
  function reducido(m) {
    const src=m.geometry,p=src.attributes.position.array, idx=[];
    const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
    const I=src.index.array;
    for(let j=0;j<I.length;j+=3) {
      a.fromArray(p,I[j]*3); b.fromArray(p,I[j+1]*3).sub(a); c.fromArray(p,I[j+2]*3).sub(a);
      const l=Math.max(b.lengthSq(),c.lengthSq());
      if(b.cross(c).lengthSq()<l*.0025)continue;
      idx.push(I[j],I[j+1],I[j+2]);
    }
    const geo=new T.BufferGeometry();
    for (const [key,attr] of Object.entries(src.attributes))geo.setAttribute(key,attr);
    geo.setIndex(idx);
    const lejos=new T.Mesh(geo,m.material);
    lejos.name=m.name;lejos.castShadow=lejos.receiveShadow=true;
    lejos.intersectsFrustum=m.intersectsFrustum;lejos.userData.sinAO=true;
    const lod=new T.LOD(),centro=src.boundingBox.getCenter(new T.Vector3());
    lod.position.copy(centro);
    for(const mesh of [m,lejos]) {
      const nivel=new T.Group();
      nivel.position.copy(centro).negate();nivel.add(mesh);
      lod.addLevel(nivel,mesh===m?0:110,.072);
    }
    return lod;
  }
  function salida(nombre, lejos = false, distancia = 0) {
    const g = new T.Group();
    for (const placas of [false,true]) {
      const l = placas ? A : L;
      if (!l.n) continue;
      const manchado=!placas&&!lejos&&(capas.length>0||nombre.startsWith('Aceras')||nombre==='Banquetas');
      const m = l.malla(placas ? (lejos ? mapaLejos : pintura) : (lejos ? simple : manchado ? desgaste : matCerca));
      if(manchado){
        const g=m.geometry, p=g.attributes.position, t=g.attributes.aTipo;
        const coord=new Float32Array(p.count*2).fill(.01);
        for(const [inicio,n,y,alto] of capas)for(let j=inicio;j<inicio+n;j++) {
          const tipo=t.getX(j);
          if(tipo===ESTUCO || tipo===BLOCK || tipo===CONCRETO) {
            coord[j*2]=(p.getX(j)*.95+p.getZ(j)*.78)/4.92;
            coord[j*2+1]=.009+.982*sat((p.getY(j)-y)/alto);
          }
        }
        g.setAttribute('uv',new T.BufferAttribute(coord,2));
      }
      if (placas) m.geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      m.name = nombre; m.castShadow = !lejos && !placas && !distancia;
      m.receiveShadow = !lejos;
      m.userData.sinAO = lejos || !!distancia || placas || nombre==='Red eléctrica' || nombre.startsWith('Aceras') || nombre==='Banquetas' || nombre==='Muro y talud';
      m.geometry.computeBoundingBox();
      m.intersectsFrustum=fr=>fr.intersectsBox(m.geometry.boundingBox);
      g.add(manchado && capas.length && alta && m.geometry.attributes.position.count>7500 ? reducido(m) : m);
    }
    if (distancia && g.children.length) {
      const lod = new T.LOD(), p = new T.Box3().setFromObject(g).getCenter(new T.Vector3());
      lod.position.copy(p); g.position.copy(p).negate();
      lod.addLevel(g,0); lod.addLevel(new T.Group(),distancia,.12); grupo.add(lod);
    } else grupo.add(g);
  }
  // Cuadriláteros con tono de contacto en el arranque de los muros.
  const n = new T.Vector3(), t = new T.Vector3(), k = new T.Color();
  function cara(tipo, c, a, b, d, e, sombra = 1, cel = -1) {
    const l = cel < 0 ? L : A;
    n.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    t.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]); n.cross(t).normalize();
    k.set(c).multiplyScalar(65535); l.de(tipo); l.cabe(6);
    for (const q of (e===d ? [a,b,d] : [a,b,d,a,d,e])) {
      const f = q === a || q === b ? sombra : 1;
      l.vert(q[0],q[1],q[2],n.x,n.y,n.z,Math.min(65535,k.r*f),Math.min(65535,k.g*f),Math.min(65535,k.b*f));
    }
    if (cel >= 0) {
      const x = (cel%8+.016)/8, y = 1-((cel>>3)+.986)/4, X=x+.121, Y=y+.242;
      uv.push(x,y,X,y,X,Y,x,y,X,Y,x,Y);
    }
  }
  function tubo(a,b,r,c,lados = 4) {
    const eje = new T.Vector3(b[0]-a[0], b[1]-a[1], b[2]-a[2]).normalize();
    const u = new T.Vector3(eje.y,-eje.x,0);
    if (u.lengthSq() < .001) u.set(1,0,0);
    u.normalize(); const v = new T.Vector3().crossVectors(eje,u);
    let p, q;
    for (let j=0;j<=lados;j++) {
      const x = r * Math.cos(j*TAU/lados), y = r * Math.sin(j*TAU/lados);
      const dx = u.x*x+v.x*y, dy = u.y*x+v.y*y, dz = u.z*x+v.z*y;
      const h = [a[0]+dx,a[1]+dy,a[2]+dz], l = [b[0]+dx,b[1]+dy,b[2]+dz];
      if (j) cara(LISO,c,p,h,l,q);
      p=h; q=l;
    }
  }
  function marco(x,z,a,y=0) {
    const cs = Math.cos(a), sn = Math.sin(a);
    const p = (u,h,v) => [x + cs*u + sn*v, y+h, z - sn*u + cs*v];
    const caja = (w,h,d,c,u,j,v,tipo = CONCRETO) => L.de(tipo).caja(w,h,d,c,...p(u,j,v),a);
    const frente = (w,h,c,u,j,v,tipo = LISO,cel = -1,s = 1) => {
      const l=u-w/2, r=u+w/2, b=j-h/2, t=j+h/2;
      cara(tipo,c,p(l,b,v),p(r,b,v),p(r,t,v),p(l,t,v),s,cel);
    };
    const linea = (x,h,z,X,H,Z,r,c,n) => tubo(p(x,h,z),p(X,H,Z),r,c,n);
    const sub = (u,h,v,giro=0) => { const q=p(u,h,v);return marco(q[0],q[2],a+giro,q[1]); };
    return { p, b:caja, f:frente, l:linea, sub, a };
  }
  function estacion(m, u, y, v, a=0) {
    const [x,h,z] = m.p(u,y,v);
    estacionados.push([x,z,m.a+a,h,elige(['sedan','pickup','suv','hatch']),elige([0xc4c4bf,0x4d5158,0xd9d7d3,0x863e34,0x334c67])]);
  }

  // El relieve se aplana en las plataformas centrales y sube por los cañones.
  function altura(x,z) {
    const este = Math.max(0,x-113), norte = Math.max(0,-z-78), oeste = Math.max(0,-x-86), sur = Math.max(0,z-76);
    const d = Math.hypot(este,norte,oeste,sur);
    if (d<1) return -.72;
    const f = sat((d-15)/231), fase = x*.021 + z*.033;
    const estria = Math.abs(Math.sin(.057*x - .029*z + .8*Math.sin(fase) + .26*Math.sin(.068*z)));
    const cerros = 10*Math.sin(x*.019+z*.009)+9*Math.sin(z*.021-x*.012) +
      5*Math.cos(fase*1.22) + 2.6*Math.sin(z*.053+x*.038) + 1.1*Math.sin(z*.112-x*.039);
    const cuesta = .143*norte + .126*este + .074*oeste + .053*sur;
    return -.72 + (.53+.47*sat(d/48)) * (cuesta*(1 - sat((d-305)/436)*.46) + f*(cerros + 6.6*estria - 1));
  }
  const P = (x,z,h=0) => [x,altura(x,z)+h,z];
  function mundo(x,z) {
    const d = sat((Math.max(Math.abs(x),Math.abs(z))-114)/168);
    return [x+d*(14*Math.sin(z*.014)+4.6*Math.sin(x*.031+z*.027)),
      z+d*(13*Math.cos(.016*x)+5*Math.sin(z*.023-x*.029))];
  }

  // Huecos pasantes hasta la carpintería. El marco queda delante del cristal.
  const detalles = [], acometidas = [];
  function cerca(fn) { if (alta) detalles.push(fn); }
  function cerrar(nombre) {
    salida(nombre);
    if (detalles.length) {
      inicia();
      for (const fn of detalles) fn();
      salida(nombre + ' · detalles',false,113);
      detalles.length = 0;
    }
  }
  function hueco(m,w,h,tipo,metal,col,proteccion) {
    const { p,b,f }=m, v = -.145, a=w/2, vidrio=tipo===0;
    const marco = elige([0xdad8cb,0x564f49,0xd8d2c8,0x98968f]);
    const borde = vidrio ? marco : metal;
    cara(CONCRETO,col,p(-a,0,0),p(-a,0,v),p(-a,h,v),p(-a,h,0),.56);
    cara(CONCRETO,col,p(a,0,v),p(a,0,0),p(a,h,0),p(a,h,v),.63);
    cara(CONCRETO,col,p(-a,h,v),p(a,h,v),p(a,h,0),p(-a,h,0));
    cara(CONCRETO,0xbfb8a9,p(-a,0,v),p(-a,0,0),p(a,0,0),p(a,0,v));
    f(w,h,borde,0,h/2,v);
    if (vidrio) {
      f(w-.096,h-.094,0xf0f3f4,0,h/2,v+.011,LISO,I(0,3),.76);
      const hojas = w > 2.3 ? 3 : 2;
      for (let i=1;i<hojas;i++) f(.045,h,marco,w*i/hojas-a,h/2,v+.035);
      if (h>1.35 || rnd()<.39) f(w,.04,marco,0,h-.31,v+.032);
      b(w+.19,.08,.26,elige([0xd3cabc,col]),0,-.036,-.014);
      if (rnd()<.27) for (let k=0;k<hojas;k++) if (k===0 || rnd()<.54) {
        const l=k*w/hojas-a+.055, r=(k+1)*w/hojas-a-.055, H=h-.057;
        prendidas.push([p(l,.05,v+.02),p(r,.05,v+.02),p(r,H,v+.02),p(l,H,v+.02)]);
      }
      if (proteccion) {
        const d = Math.ceil(w/.16), alto = h+.08;
        for (const j of [.02,h-.03]) b(w+.11,.039,.056,metal,0,j,.036,METAL);
        for(let i=0;i<=d;i++) {
          const x=i*w/d-a;
          f(.025,alto,metal,x,h/2,.071);
          if(i && i<d)cerca(()=>b(.022,alto,.024,metal,x,h/2,.057,METAL));
        }
        if (alta) {
          for (const s of [-1,1]) b(.037,alto,.04,metal,s*a,h/2,.073,METAL);
          b(w+.04,.024,.03,metal,0,.41,.077,METAL);
        }
      }
      return;
    }
    const local = tipo === 3;
    const chapa = local ? elige([0xa19e94,0xc3bdaf,0x749298,0x899196]) : metal;
    f(w-.079,h-.045,chapa,0,h/2,v+.011,LISO,local ? 4 : elige([5,6]),.84);
    b(w+.15,.145,.215,col,0,h+.065,.012);
    if (tipo === 2) b(.043,h,.079,0x696761,0,h/2,v+.035,METAL);
    if (tipo === 1) {
      b(1.19,.11,.5,0xa59f96,0,-.037,.085);
      b(.14,.25,.034,0x37312c,a-.16,1,v+.04,METAL);
      b(.15,.034,.072,0xb3a88a,a-.2,1.05,v+.09,METAL);
      if (rnd()<.49) for(let k=0;k<4;k++)
        f(.13,.46,0x899697,-.27+k*.18,h-.44,v+.025,LISO,1);
    }
    if (local) {
      b(w,.088,.13,0x68675e,0,.086,v+.076,METAL);
      for(const s of [-1,1]) b(.097,.134,.057,0x45433d,s*w*.38,.16,v+.12,METAL);
    }
  }
  function pared(m,w,h,col,tipo,metal,vanos) {
    const { f } = m;
    const muro = (x1,x2,y1,y2) => {
      if (x2-x1>.002 && y2>y1) f(x2-x1,y2-y1,col,(x1+x2)/2,(y1+y2)/2,0,tipo,-1,y1===0?.72:.96);
    };
    let u=-w/2;
    for (const [x,an,y,al,uso,reja] of vanos.sort((a,b)=>a[0]-b[0])) {
      const i=x-an/2, d=x+an/2;
      if (i<u || d>w/2-.045) continue;
      muro(u,i,0,h); muro(i,d,0,y); muro(i,d,y+al,h);
      hueco(m.sub(x,y,0),an,al,uso,metal,col,reja);
      u=d;
    }
    muro(u,w/2,0,h);
  }
  function barandal(m,w,h,c) {
    const {b,f}=m;
    b(w,.072,.069,c,0,h,0,METAL);
    b(w,.041,.048,c,0,.113,0,METAL);
    const n=Math.ceil(w/.14);
    for (let i=1;i<n;i++) f(.024,h-.1,c,w*(i/n-.5),h/2+.05,.019);
    for (const s of [-1,1]) b(.05,h,.06,c,s*w/2,h/2,0,METAL);
  }
  function escalera(m,w,h,metal) {
    const {b,l}=m, n=16, al=h/n, d=Math.min(.265,(w-1.8)/n), x=-w/2+.21;
    b(1.31,.17,1.2,0xb9b2a5,x+.654,h-.075,.59);
    for (let j=0;j<n;j++) {
      const u=x+1.31+d*(j+.5), y=h-al*(j+1);
      b(d+.012,al+.031,1.07,0xb2afa7,u,y-.071,.538);
      if (j%3===0) b(.04,1.071,.04,metal,u,y+.51,1.036,METAL);
    }
    for (const v of [.16,.91]) l(x+1.1,h-.11,v,x+1.31+n*d,.01,v,.112,0x9a9488);
    l(x+1.31,h+.96,1.04,x+1.31+n*d,.96,1.04,.034,metal);
    barandal(m.sub(x+.655,h,1.08),1.31,.96,metal);
    barandal(m.sub(x,h,.54,PI/2),1.07,.96,metal);
    for (const u of [x+.089,x+1.14]) b(.13,h,.13,0xb0ada4,u,h/2,.97);
  }
  function marquesina(m,w,comercio) {
    const { b,f,p,l }=m;
    const lona=elige(telas), d=comercio?1.17:.75;
    if (comercio) {
      b(w+.18,.7,.25,0xd4cdbc,0,.24,.09);
      f(w,.64,0xffffff,0,.23,.226,LISO,I(8,13));
    }
    cara(LISO,lona,p(-w/2,.06,.08),p(-w/2,-.23,d),p(w/2,-.23,d),p(w/2,.06,.08));
    b(w,.17,.048,lona,0,-.312,d);
    f(w,.027,0xd6d1b9,0,-.36,d+.028);
    for (const s of [-1,1]) {
      const x=s*(w/2-.03);
      l(x,-.14,0,x,-.284,d,.021,0x675c54);
      l(x,-.54,0,x,-.284,d,.017,0x665950);
    }
  }
  function clima(m) {
    const {b,f,l}=m;
    b(.92,.58,.36,0xd1cec2,0,0,.19);
    f(.56,.52,0xf2ece1,-.115,.006,.38,LISO,7);
    for(const x of [-.35,.35]) b(.052,.05,.51,0x767d7d,x,-.311,.21,METAL);
    l(.42,0,.12,.56,-.07,.13,.034,0xd1c4a7);
    l(.56,-.07,.13,.61,.54,0,.032,0xc5b799);
  }
  function servicios(m,poste) {
    const {b,p,l}=m;
    b(.27,.36,.122,0x7a817e,0,1.51,.066,METAL);
    l(0,1.51,.09,0,1.51,.217,.103,0x505d5c,9);
    m.f(.137,.133,0xd4d7ca,0,1.51,.22);
    l(0,.04,.044,0,poste,.044,.026,0x666864);
    l(0,poste,.044,0,poste,.21,.026,0x414748);
    b(.33,.119,.038,0x4e5b60,0,2.03,.043,METAL);
    acometidas.push(p(0,poste,.21));
  }

  function techo(m,w,d,pared,crudo) {
    const {p,b,f,l}=m;
    const h=R(.18,.44), metal=elige(fierros), T1=crudo?BLOCK:ESTUCO;
    const impermeable=tono(elige(azoteas));
    b(w+.145,.144,d+.16,impermeable,0,0,-d/2);
    for (const s of [-1,1]) {
      b(.138,h,d,pared,s*(w/2-.076),.074+h/2,-d/2,T1);
      b(w-.275,h,.139,pared,0,.074+h/2,-d/2+s*(d/2-.071),T1);
    }
    // Cuarto de escalera, remiendos en la membrana y arranque de castillos.
    const x=-w*.25, z=-d+1.52;
    if (d>4.6 && rnd()<.39) {
      b(2.27,2.1,2.35,tono(elige(muros)),x,1.11,z,crudo?BLOCK:ESTUCO);
      b(2.52,.127,2.61,tono(elige(azoteas)),x,2.22,z,crudo?LAMINA:CONCRETO);
      f(.91,1.96,metal,x-.34,1.06,z+1.184,LISO,6);
      f(.69,.57,0x83888b,x+.55,1.46,z+1.184,LISO,2);
    }
    const tx=w*.27, tz=-d+1.26;
    if (rnd()<.81) {
      const tin=elige([0x2b2b2a,0x383838,0x292d2e,0x313031,0xc1ae89]);
      const n=alta?12:7;
      b(1.42,.26,1.37,0x928a7b,tx,.2,tz,BLOCK);
      L.de(LISO).cil(.532,.59,1.02,tin,...p(tx,.84,tz),n)
        .cil(.23,.54,.18,tin,...p(tx,1.43,tz),n).cil(.237,.237,.074,0x33312f,...p(tx,1.547,tz),n);
      cerca(()=>{
        for (let i=0;i<3;i++) {
          const r=.595-i*.019;
          L.de(LISO).cil(r,r,.055,tono(tin,.79),...p(tx,.49+.32*i,tz),12);
        }
        l(tx+.66,.12,tz,tx+.66,1.27,tz,.031,0xadada1);
        l(tx+.66,1.27,tz,tx,1.27,tz,.031,0xa2ada1);
      });
    }
    if (rnd()<.48) {
      const u=w*.24, v=-1.21, c=0xd2cfc2;
      l(u-.59,.51,v,u+.59,.51,v,.314,c,10);
      for(const s of [-1,1]) {
        b(.08,.23,.33,0x746e65,u+s*.39,.19,v);
        L.de(LISO).bola(.305,c,...p(u+.57*s,.51,v),1);
      }
      b(.32,.097,.21,0x9f9e98,u,.84,v,METAL);
      l(u,.82,v,u+.6,.24,v,.017,oxido);
    }
    if (crudo || rnd()<.17) for (const s of [-1,1]) for (const v of [-d+.122,-.122]) {
      const x=s*(w/2-.113), al=R(.79,1.52);
      b(.19,.44,.18,0x978d7f,x,.26,v);
      for (const r of [-1,1]) for (const t of [-1,1]) {
        const u=x+.062*r, z=v+.058*t, fin=u+R(-.05,.05), tope=al+R(-.06,.19);
        if(alta||t===1)l(u,.39,z,fin,tope,z,.012,oxido,3);
      }
      for (const j of [.61,.77]) l(x-.072,j,v+.056,x+.064,j,v+.056,.009,oxido,3);
    }
    if (rnd()<.44) {
      const v=-.64, x=-w*.34;
      l(x,0,v,x,2.53,v,.028,metal);
      l(x-.47,2.37,v,x+.47,2.37,v,.021,0x848682);
      for(let i=0;i<5;i++)
        l(x+i*.18-.36,2.37,v-.33,x+i*.18-.36,2.37,v+.33,.016,0x8e9390,3);
    }
    if (d>5.3 && rnd()<.5) {
      const v=-d*.47;
      for (const s of [-1,1]) l(s*1.75,0,v,s*1.75,1.66,v,.033,metal);
      for (const s of [-1,1]) l(s*1.75,1.61,v,0,1.47,v,.011,cobre,3);
      for (let i=0;i<6;i++) if (rnd()<.83) {
        const u=-1.36+i*.55, y=1.476+Math.abs(u)*.082, largo=R(.41,.88);
        const col=elige([0xa6b6c2,0xc1ad99,0xe2ded5,0x934f47,0x3f5168,0x434a51]);
        const n=i%3===2?2:3;
        for(let j=0;j<n;j++) {
          const x=u-.198+j*.396/n,z=v-.021*Math.cos(j*2);
          const D=i%3===2?.155:.137;
          const dy=largo*(j===0?.97:1);
          const a=p(x,y,v),b=p(x+D,y+.01,v),c=p(x+D+.027,y-dy,z+.036),d=p(x+.022,y-dy,z);
          cara(LISO,col,d,c,b,a,.71);cara(LISO,col,c,d,a,b,.71);
        }
        if (i%3===1) b(.541,.172,.029,col,u,y-.126,v);
        for(const s of [-1,1]) b(.019,.063,.028,0xaf996c,u+s*.147,y+.01,v);
      }
    }
    for(let i=0;i<3;i++) {
      const u=R(-w*.36,w*.36), v=R(-d*.71,-.83);
      cara(CONCRETO,tono(impermeable,R(.77,.95)),p(u-.39,.076,v),p(u-.39,.076,v+.49),
        p(u+.42,.076,v+.49),p(u+.42,.076,v));
    }
  }

  function casa(m,w,d,i,local=false) {
    const h=R(2.78,3.13), pisos=rnd()<.23?1:rnd()<.78?2:3;
    const metal=elige(fierros), escal=pisos>1 && !local && i%6===1;
    const cruda=rnd()<.29, col=tono(elige(muros)), balcon=pisos>1&&!escal&&rnd()<.53;
    const vent=R(1.13,1.45), tipo=local?3:!escal&&rnd()<.58?2:1;
    m.b(w+.11,.39,d+.22,0x91897e,0,-.11,-d*.5);
    let W=w, D=d, M=m, pintura=col;
    for (let k=0;k<pisos;k++) {
      const ultimo=k===pisos-1, obra=ultimo&&cruda, material=obra?BLOCK:ESTUCO;
      const frente=k===0?0:k===1&& !escal?R(-.97,.61):k===2?-R(.24,2.1):0;
      W=k&&ultimo&&rnd()<.58 && !escal?w*R(.64,.88):w;
      D=d+frente-(k&&ultimo?R(.02,1.17):0);
      M=m.sub((w-W)*(k%2?-.5:.5),h*k,frente);
      const {b,f,p,sub}=M;
      pintura=obra?tono(tonoBlock):k&&rnd()<.25?tono(elige(muros)):col;
      if (k) b(W+.192,.169,D+.36,0xd2cabb,0,0,-D/2+.038);
      const puertas=[], atras=[];
      if (!k) {
        const porton=tipo>1, ancho=local?w*.55:porton?Math.min(w*.49,3.67):.995;
        const x= -W/2 + ancho/2 + .337;
        puertas.push([x,ancho,.086,2.16,tipo]);
        if (porton && w>=7.67) puertas.push([x+ancho/2+.75,.98,.086,2.1,1]);
        const sobrante=w-ancho-.72-(porton && w>=7.67 ? 1.35 : 0);
        const v=Math.min(escal?1.45:2.65,sobrante-.22);
        puertas.push([w/2-.46-v*.5,v,escal?1.53:.94,escal?.73:vent,0,!escal]);
        if (!porton && !escal && w>7.1) puertas.push([-.21*w,1.13,1.34,.98,0,true]);
        if (local) marquesina(sub(x,2.61,0),ancho+.4,true);
        if (!escal) {
          const anchoZ=local ? .22 : .29;
          b(w,.29,anchoZ,tono(col,.67),0,.145,-anchoZ*.62);
        }
        servicios(sub(w/2-.216,0,.008),pisos>1?4.1:3.53);
        if (!local && !escal && rnd()<.45) {
          const u=w/2-.94;
          b(1.54,.41,.59,0x9f9483,u,.2,.38,BLOCK);
          V.vecino(rnd()<.42?'buganvilia':'arbusto',...ubicacion(p(u,.39,.408)),.59);
        }
      } else {
        const acceso=k===1&&(escal||balcon);
        const u1 = escal&&acceso ? -W/2+.84 : -W*.238;
        puertas.push([u1,acceso?1.046:Math.min(W*.33,1.97),acceso?.082:.94,acceso?2.108:vent,acceso?1:0,!acceso && obra]);
        puertas.push([W*.226,Math.min(2.96,W*.397),.86,vent+.108,0,false]);
        if (k===1 && balcon) {
          const ancho=W*(rnd()<.51?.94:.55), x=-W/2+.19+ancho*.5;
          b(ancho+.189,.18,1.32,0xd1c8b9,x,.012,.541);
          const c=elige([metal,0x444741,0xb6b0a3]);
          barandal(sub(x,.094,1.13),ancho,.938,c);
          for(const s of [-1,1]) barandal(sub(x+s*ancho/2,.094,.56,PI/2),1.127,.938,c);
          if (rnd()<.45) marquesina(sub(x,2.58,.04),ancho,false);
          else {
            const s=x+ancho/2-.39;
            L.de(ESTUCO).cil(.212,.148,.35,0xa56748,...p(s,.264,.72),8);
            V.vecino('buganvilia',...ubicacion(p(s,.43,.72)),.53);
          }
        } else if (rnd()<.47) b(W*.46,.135,.61,tono(pintura,.85),W*.23,2.49,.23);
      }
      if (obra) for(const s of [-1,1]) for(const v of [-D+.11,-.079])
        b(.195,h,.209,0x8e897f,s*(W/2-.091),h*.5,v);
      const base=p(0,0,0)[1];
      capa(h,base,()=>pared(M,W,h,pintura,material,metal,puertas));
      const acceso=!k && rnd()<.54;
      atras.push([-W*.255,acceso?.94:W*.28,acceso?.088:1.05,acceso?2.12:1.16,acceso?1:0,!k]);
      atras.push([W*.228,Math.min(W*.284,2.14),1.06,1.12,0,!k]);
      const post=sub(0,0,-D,PI);
      capa(h,base,()=>pared(post,W,h,pintura,material,metal,atras));
      for (const s of [-1,1]) {
        const lado=sub(W*.5*s,0,-D/2,s*PI/2);
        capa(h,base,()=>lado.f(D,h,tono(pintura,.92),0,h/2,0,material,-1,.7));
        if (k && s===1 && (i+k)%3===0) cerca(()=>{
          const u=D*.279;
          clima(lado.sub(u,1.979,0));
          lado.l(u+.59,2.38,.046,u+.59,h+.19,.046,.027,0xc3bcae);
          lado.l(u+.59,h+.19,.046,u+.59,h+.19,-.36,.027,0xc3bcae);
        });
        if (k || rnd()<.44) {
          const u=R(-D*.28,D*.28);
          lado.f(1.18,.68,0xd4cec3,u,1.85,.013);
          lado.f(1.073,.591,0xafb5be,u,1.85,.024,LISO,2);
          lado.b(1.23,.071,.22,0xb3aea6,u,1.493,.062);
        }
      }
      if (rnd()<.54) {
        const lado=rnd()<.52 && !(escal&&!k)?M:post;
        clima(lado.sub(-.071*W,2.201,.02));
      }
      if (k === 0 && escal) escalera(m,w,h,metal);
    }
    techo(M.sub(0,h,0),W,D,pintura,cruda);
    const x=w/2-.122;
    m.l(x,.09,-d-.118,x,pisos*h-.18,-d-.118,.056,0x938f86);
  }
  function ubicacion([x,y,z]) { return [x,z,y]; }
  function barda(m,w,c) {
    const {b,f}=m, porton=Math.min(3.76,w*.54), x=-(w-porton)/2+.26, alto=R(1.71,2.12);
    const a=w-porton-.32;
    b(a,alto,.18,c,w/2-a/2,alto/2,0,BLOCK);
    b(a+.14,.081,.25,0xbab4a8,w/2-a/2,alto,0);
    for(const s of [-1,1]) b(.24,2.33,.26,c,x+s*(porton/2+.05),1.135,0);
    b(porton,1.91,.085,0x49494b,x,.983,-.011,METAL);
    f(porton-.13,1.815,elige(fierros),x,.98,.046,LISO,rnd()>.48?6:5);
    b(.06,1.9,.055,0x544f47,x,.98,.053,METAL);
  }

  // Concreto cepillado, juntas, grietas ramificadas y material remendado.
  function pavimento() {
    const c=lienzo(alta?1024:512,alta?2048:1024);
    c.scale(alta?1:.5,alta?1:.5);
    c.fillStyle='#d3d0c8';c.fillRect(0,0,1024,2048);
    const linea=(a,b,x,y,w,col)=>{
      c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.moveTo(a,b);c.lineTo(x,y);c.stroke();
    };
    const raja=(x,y,a,n,ancho)=>{
      for(let j=0;j<n;j++){
        const l=R(4,22),u=a+R(-.65,.65),X=x+Math.cos(u)*l,Y=y+Math.sin(u)*l;
        linea(x,y,X,Y,ancho*R(.6,2.1),'#5244379c');
        linea(x,y+2,X,Y+2,.8,'#fffbee96');
        if(rnd()<.081 && ancho>1) raja(x,y,a+R(-1.2,1.2),I(3,9),ancho*.53);
        x=X;y=Y;
      }
    };
    for(let j=0;j<5;j++) {
      const y=Math.round(j*409.6);
      for(let i=0;i<3;i++) {
        const x=i*341;
        c.fillStyle=elige(['#ffffff14','#5447340c','#fff4e81d','#303a420d']);
        c.fillRect(x,y,342,410);
      }
      linea(0,y,1024,y,2.1,'#352f2970');
      if(j)raja(R(200,800),y,R(-1.94,1.41),I(9,35),R(.78,1.64));
    }
    for(const x of [340,684]) linea(x,0,x,2048,2,'#39312980');
    for(let j=0;j<19;j++) raja(R(0,1024),R(0,2048),R(0,TAU),I(3,19),R(.43,1.5));
    for(const s of [-1,1]){
      for (const x of [512+s*113,512+s*287,512+s*485]) {
        const g=c.createLinearGradient(x-71,0,x+71,0);
        g.addColorStop(0,'#53494000');g.addColorStop(.5,'#50483f2e');g.addColorStop(1,'#50483f00');
        c.fillStyle=g;c.fillRect(x-71,0,142,2048);
      }
    }
    for(let i=0;i<(alta?5200:1800);i++) {
      const x=R(-25,1024), y=R(0,2048);
      linea(x,y,x+R(2,82),y+R(-2,2),R(.4,1.8),i%2?'#fff8f229':'#503d3419');
    }
    const g=c.createLinearGradient(0,0,1024,0);
    g.addColorStop(0,'#635138a0');g.addColorStop(.062,'#76634f05');
    g.addColorStop(.939,'#77645505');g.addColorStop(1,'#655243b3');
    c.fillStyle=g;c.fillRect(0,0,1024,2048);
    return mapa(c,8);
  }
  const asfalto = new Lote(nivel), uc=[];
  function losa(a,b,c,d,i,j,col) {
    const z=L; L=asfalto;
    cara(CONCRETO,col,a,b,c,d);
    uc.push(0,i,0,j,1,j,0,i,1,j,1,i);
    L=z;
  }
  function tapa(m,w,y,z) {
    const {b}=m;
    b(w,.018,.74,0x434241,0,y,z,METAL);
    b(w-.066,.011,.65,0x242423,0,y+.009,z);
    for(let j=-4;j<=4;j++) b(w-.052,.012,.031,0x62605c,0,y+.019,z+j*.071,METAL);
    b(.039,.016,.64,0x635e55,0,y+.016,z,METAL);
  }
  function tope(m,w,y) {
    const {p}=m;
    for(let k=0;k<6;k++){
      const v= k*.165-.495, V=v+.165;
      const a=y+.004+.106*Math.sin(k*PI/6), b=y+.004+.106*Math.sin((k+1)*PI/6);
      cara(ASFALTO,0x686460,p(-w,a,v),p(-w,b,V),p(w,b,V),p(w,a,v));
      for(let j=-w+.11;j<w-.4;j+=.83) if(rnd()>.063) {
        const h=a+.005,H=b+.005;
        cara(CONCRETO,tono(0xccad64),p(j,h,v),p(j,H,V),p(j+.405,H,V),p(j+.405,h,v));
      }
    }
  }
  function parche(m,u,v,y,r) {
    const {p}=m;
    let q, l;
    const x=p(u,y+.007,v);
    const bordes=semilla(11741+(r*1e4|0));
    for(let j=0;j<=18;j++) {
      const a=TAU*j/18, R1=r*R(.65,1.185), dx=Math.cos(a)*R1, dz=-Math.sin(a)*R1*1.56;
      const e=1.02+bordes()*.32;
      const b=p(u+dx,y+.009,v+dz), d=p(u+dx*e,y+.004,v+dz*e);
      if(j) {
        cara(ASFALTO,tono(0x88847d,.87+bordes()*.067),x,q,b,b);
        cara(ASFALTO,tono(0x8e8981),q,l,d,b);
      }
      q=b;l=d;
    }
  }
  function banqueta(m,lado,w,d,v,y,rampa,rojo=false) {
    const {b}=m, h=rampa?.056:.144;
    b(w,.26,d-.013,tono(0xb5afa4),lado*(.071+w/2),y+h-.13,v);
    const color=rojo?(rnd()<.89?0x994e40:0xa47967):rnd()<.21?0xb29963:0x9c978d;
    b(.168,.255,d-.008,tono(color),lado*.074,y+h-.114,v);
    b(.214,.039,d,0x948c7e,-lado*.107,y-.017,v);
  }
  function interp(path,z) {
    let i=1;while (i<path.length-1 && path[i][1]<z) i++;
    const [p,q]=[path[i-1],path[i]];
    return mezcla(p[0],q[0],(z-p[1])/(q[1]-p[1]));
  }
  function sobre(path,z) {
    const x=interp(path,z);
    return marco(x,z,Math.atan2(interp(path,z+.1)-interp(path,z-.1),.2));
  }
  inicia();
  const zs=[...new Set([...via.este,...via.oeste].map(q=>q[1]))].sort((a,b)=>a-b);
  const piso=(path,z)=>[interp(path,z),-.52,z];
  for(let j=1;j<zs.length;j++){
    const u=zs[j-1], v=zs[j];
    losa(piso(via.oeste,u),piso(via.oeste,v),piso(via.este,v),piso(via.este,u),u/19,v/19,0xd1cdc7);
  }
  for(const lado of [-1,1]) {
    const path=lado<0?via.oeste:via.este;
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],d=largo(a,b),n=Math.round(d/2.16);
      for(let k=0;k<n;k++) {
        const z=mezcla(a[1],b[1],(k+.5)/n),m=sobre(path,z);
        const rampa=lado>0?(z>8.4&&z<18.4 || Math.abs(z-6)<2.61 || Math.abs(z+37)<1.5):k%8===3;
        banqueta(m,lado,lado<0?1.79:1.43,d/n,0,-.52,rampa,lado>0&&z<17&&z>-44.6);
        if((i*7+k)%13===4)tapa(m.sub(-.36*lado,0,0),.43,-.51,0);
      }
    }
  }
  for (let i = 0;i<22;i++) {
    const z=-58+i*5.18, m=sobre(via.eje,z);
    if (Math.abs(z-22)>1.7) m.b(.106,.012,2.05,tono(0xbcad84),0,-.514,0);
    if (i%3===1) parche(m,R(-2.61,2.52),R(0,2),-.52,R(.21,.54));
  }
  for(const z of [-54,50]) tope(sobre(via.eje,z),(interp(via.este,z)-interp(via.oeste,z))*.43,-.52);
  for(const z of [-28,-5.5,12.5]) {
    const {p,f,b}=sobre(via.este,z);
    L.de(METAL).cil(.031,.041,2.64,0x716d69,...p(.34,.83,0),7);
    b(.45,.496,.033,0xaba8a1,.34,1.95,.046,METAL);
    f(.432,.478,0xfff7ec,.34,1.95,.065,LISO,14);
  }

  // Hierbas en juntas y al pie de las bardas, fuera de los portones.
  const junta=semilla(1816);
  for(let i=2;i<via.barda.length;i++)if(i!==5){
    const a=via.barda[i-1], b=via.barda[i];
    for(let j=0;j<6;j++){
      const [x,z]=tramo(a,b,junta()), h=.073+junta()*.139;
      for(let k=0;k<5;k++)V.vecino('pasto',x-.165-junta()*.08,z+junta()*.34,-.392,h*(.63+junta()*.73),0x849557);
    }
  }
  const redes=[];
  function calle(a,b,ancho,op={}) {
    const d=largo(a,b), m=marco(...a,Math.atan2(b[0]-a[0],b[1]-a[1]));
    const h=op.y??-.52,w=ancho/2,n=Math.ceil(d/2.41),l=d/n;
    const {p,sub}=m;
    losa(p(-w,h,0),p(-w,h,d),p(w,h,d),p(w,h,0),.326,.326+d/19,op.color||0xa8a69f);
    for(const lado of [-1,1]) {
      for(let j=0;j<n;j++) {
        const v=(j+.5)*l;
        if (op.corte && op.corte(v,lado)) continue;
        banqueta(sub(lado*w,0,0),lado,1.3,l,v,h,j%5===3);
        if(j%14===8 && alta)tapa(sub(lado*(w-.38),0,0),.41,h+.012,v);
      }
    }
    for(let j=8;j<d-2;j+=R(8,24)) parche(m,R(-w+1,w-1),j,h,R(.27,.74));
    if(op.postes) {
      const lin=[];
      for(let j=8; j<d; j+=24)
        lin.push(sub(op.postes*(w+.43),0,j,op.postes<0?0:PI));
      redes.push(lin);
    }
    return { m,d,w,h };
  }
  function fila(c, lado, i, j, cuenta, op={}) {
    const {m,w,h}=c, a=(j-i)/cuenta;
    let inicio=i;
    for(let k=0;k<cuenta;k++) {
      const fin=k===cuenta-1?j:i+(k+1+R(-.13,.13))*a;
      const v=(inicio+fin)/2, ancho=fin-inicio, local=op.local && (k%5===2||k===5);
      inicio=fin;
      const retiro=op.angosto||local?R(.43,1.33):k%4===1?R(2.4,3.68):R(.83,2.41);
      const entrada=m.sub(lado*(w+1.44),h+.154,v,-lado*PI/2);
      const d=(op.fondo||12)-retiro-R(.18,1.13);
      const W=ancho-R(.29,.79);
      entrada.b(ancho-.034,.319,retiro+1,tono(0xa7a298),0,-.164,-retiro*.5-.403);
      casa(entrada.sub(0,0,-retiro),W,d,k,local);
      if (!local&&!op.angosto&&k%4===1) barda(entrada,W,tono(elige(muros)));
      if (!op.angosto) {
        entrada.b(.163,1.49,d+retiro-.53,0xb6afa4,ancho/2-.082,.46,-(d+retiro)/2-.29,BLOCK);
        if (k%3===0) V.vecino(k%2?'ficus':'jacaranda',...ubicacion(entrada.p(W/2-.51,0,-.72)),R(.57,.83));
      }
    }
  }
  salida("Aceras de Durango"); inicia();
  const norte=calle([-16,-61.4],[105,-47.5],7.82,{postes:-1,corte:(v,s)=>v<5 || v>115&&s<0});
  salida("Aceras norte"); inicia();
  const este=calle([105,-47.5],[69,40.5],7.86,{postes:-1,y:-.512,corte:v=>v<4||v>91});
  calle([105,-47.5],[118,-45.98],7.82,{y:-.501,corte:v=>v<3.87});
  calle([69,40.5],[118,42.5],7.54,{postes:1,y:-.503,corte:v=>v<4});
  salida("Aceras oriente"); inicia();
  calle([-16.2,-61.5],[-9.5,-84.6],8.4,{y:-.497,corte:v=>v<5});
  calle([-55.18,61.89],[-62,82.4],9.1,{y:-.521});
  const occ=calle([-70.5,-84.5],[-75.5,81],7.4,{postes:1});
  calle([-90.1,-64.7],[-16.4,-61.63],7.5,{y:-.529,corte:v=>Math.abs(v-20)<5.5});
  calle([-74.4,41.44],[-48,42.1],7.31,{y:-.531});
  for (const v of [16.3,47,77]) estacion(este.m,2.88,este.h,v,PI);
  estacion(este.m,-2.71,este.h,55.2);
  for (const v of [43,83]) estacion(norte.m,2.85,norte.h,v,PI);
  tope(este.m.sub(0,0,68),3.44,este.h);
  tope(norte.m.sub(0,0,66.4),3.37,norte.h);
  const g=asfalto.malla(faroles.recibe(mat.clona({ map:pavimento() })));
  g.geometry.setAttribute('uv', new T.Float32BufferAttribute(uc,2)); g.castShadow=false;
  g.name='Rodaduras';grupo.add(g);
  salida('Banquetas');

  inicia();
  // Semillas por calle para independizar las viviendas del detalle del pavimento.
  rnd=semilla(818520508);
  fila(norte,-1,6.11,94,11,{fondo:10.51,angosto:true});
  fila(norte,1,9.82,115,12,{fondo:12.55,local:true});
  cerrar('Norte');
  inicia();
  rnd=semilla(3635110095);
  fila(este,-1,9.1,91,10,{fondo:10.48,angosto:true});
  fila(este,1,14,84,9,{fondo:13.5,local:true});
  cerrar('Oriente');

  inicia();
  rnd=semilla(2121142110);
  const iz=via.oeste, total=iz.at(-1)[1]-iz[0][1];
  for (let i=0;i<14;i++) {
    const z=-61.8+total*(i+.5)/14;
    if(i===0||Math.abs(z-42.1)<5.1||z>48)continue;
    const x=interp(iz,z),a=Math.atan2(interp(iz,z+4)-interp(iz,z-4),8);
    const entrada=marco(x,z,a).sub(-2.16,-.356,0,PI/2);
    const local=[1,3,6,9].includes(i), r=Math.abs(z-9)<4?3.64:local?.94:R(1.42,3);
    const w=z < -30 ? 7.72 : 8.12, d=z>22?R(6.4,8):R(8.4,11.3);
    entrada.b(w+.19,.36,r+.97,tono(0xada89d),0,-.189,-r*.5-.26);
    casa(entrada.sub(0,0,-r),w,d,i,local);
    if (i===2||i===10)barda(entrada,w,tono(elige(muros)));
    if (i%3===2) V.vecino(i%2?'palma':'ficus',...ubicacion(entrada.p(-w*.4,0,-1.03)),.78);
  }
  fila(occ,1,26,84,7,{fondo:11});
  cerrar('Durango');

  // Patio de maniobras y nave al sur.
  L=base;
  L.de(ASFALTO).caja(80,.11,30,0x858581,50,-.635,60);
  L.de(ESTUCO).caja(48,2.38,22,0xb1afa5,62,.59,59);
  L.de(LAMINA);
  for (const t of [-1,1]) {
    L.mete(new T.BoxGeometry(48.55,.12,11.42),t>0?0x859ba9:0x93a9b6,62,2.12,59+t*5.65,0,t*.056);
    for (let i=0;i<=40;i++) {
      const x=38+i*1.2;
      tubo([x,2.48,59],[x,1.85,59+t*11.3],.027,0x718896);
    }
  }
  L.de(METAL).caja(48.7,.13,.36,0x768e9e,62,2.48,59);
  for(let i=0;i<4;i++) {
    L.caja(.075,1.92,3.75,0x657078,37.96,.39,51+i*5.2);
    L.caja(.13,.1,4,0x93928b,37.91,1.4,51+i*5.2);
  }
  for(let i=0;i<10;i++) L.de(CONCRETO).caja(5.1,.018,.09,0xc6c2b3,15,-.568,47+i*2.65);

  // Redes de distribución, alumbrado y acometidas.
  redes.push([-57,-32,-7,18,43,60].map(z=>sobre(via.oeste,z).sub(-.63,0,0)));
  function cable(a,b,r,panza,n=10) {
    let q=a;
    for(let j=1;j<=n;j++) {
      const t=j/n,p=tramo(a,b,t);
      p[1]-=panza*(Math.cosh(1)-Math.cosh(2*t-1))/(Math.cosh(1)-1);
      tubo(q,p,r,0x343334,3);q=p;
    }
  }
  inicia();
  const tomas=[];
  for(const red of redes) {
    let previo;
    red.forEach(({p,b,l,f},i)=>{
      const h=R(8.72,9.42), y=h-1.82;
      L.de(CONCRETO).cil(.107,.179,h+.51,0x9c9a91,...p(0,h/2-.255,0),alta?9:6);
      b(2.16,.115,.136,0x655748,0,h-.5,0);
      b(.79,.075,.077,0x4b4e49,0,h-2.67,.09,METAL);
      const hilos=[];
      for(const x of [-.91,0,.91]) {
        L.de(METAL).cil(.058,.068,.214,0x62635c,...p(x,h-.341,0),6);
        hilos.push(p(x,h-.256,0));
      }
      hilos.push(p(-.316,h-2.62,.12),p(.29,h-2.62,.12),p(.158,h-3.1,0));
      tomas.push(hilos[3]);
      if(previo) hilos.forEach((q,j)=>{
        if(!alta && j%2===0)return;
        cable(previo[j],q,j===5?.025:.012,j<3?.63:j===5?1.13:.82,alta?12:6);
      });
      previo=hilos;
      if (i%3===1) {
        b(.84,.078,.81,0x636765,-.35,y-.55,0,METAL);
        L.de(METAL).cil(.344,.344,1.025,0x919b97,...p(-.434,y,0),12);
        for(const dy of [-.48,.391,.52]) L.cil(.363,.363,.054,0x747e79,...p(-.434,y+dy,0),10);
        for(const t of [-1,1]) {
          L.cil(.046,.06,.19,0x635448,...p(-.43,y+.62,t*.17),6);
          l(-.43,y+.73,t*.17,t*.88,h-.29,0,.013,0x333232);
        }
        b(.29,.39,.19,0x78807b,.17,h-2.53,.18,METAL);
        f(.18,.28,0xd7c690,-.44,y,.35);
      }
      l(0,y+.19,0,1.13,y+.88,0,.043,0x858988);
      l(1.13,y+.88,0,2.44,y+1.02,0,.038,0x858988);
      l(0,y-.24,0,1.18,y+.87,0,.021,0x737875);
      b(.74,.15,.35,0x717877,2.53,y+.98,0,METAL);
      b(.55,.056,.29,0xe1dcc5,2.57,y+.88,0);
      const foco=p(2.57,y+.845,0);
      focos.push(foco);faroles.poste(foco[0],foco[2]);
      if(alta) {
        for(const h of [2.39,2.56,y+.18])L.de(METAL).cil(.169,.169,.045,0x626964,...p(0,h,0),9);
        b(.14,.22,.025,0xb8a77e,0,2.05,.158,METAL);
      }
    });
  }
  for(const a of acometidas) {
    let min=17, q;
    for(const p of tomas) {
      const d=Math.hypot(p[0]-a[0],p[2]-a[2]);
      if (d<min) {q=p;min=d;}
    }
    if(q && alta)cable(q,a,.011,.056*min,7);
  }
  const placa=sobre(via.oeste,18).sub(-.63,0,0,.54);
  placa.b(1.09,.284,.048,0x374640,0,3,.166,METAL);
  placa.f(1.065,.27,0xeae6da,0,3,.194,LISO,15);
  salida('Red eléctrica');


  // Descanso, acceso vehicular y suelo a lo largo de la reja.
  inicia();
  function acceso(z) {
    const x=interp(via.este,z);
    const borde=interp([[-29.1,3.5],[-30.3,8.4],[-28.2,15],[-32.5,18.2],[-39.5,42]],z);
    return [[x+1.38,-.399,z],[borde+.22,z>8.4&&z<18.2?.013:-.22,z]];
  }
  for (let i=0;i<8;i++) {
    const z=8.4+1.225*i, [a,b]=acceso(z), [c,d]=acceso(z+1.225);
    b[1]=d[1]=.01;
    cara(CONCRETO,tono(0xb5aea1),a,c,d,b);
    if (i>0) tubo(a,b,.009,0x786e62,3);
    if(i===0||i===7) {
      const p=i===0?b:c,q=i===0?a:d;
      cara(CONCRETO,0x999186,p,q,[q[0],-.7,q[2]],[p[0],-.7,p[2]]);
    }
  }
  for(let j=0;j<5;j++) {
    const z=18.2+4.6*j,[a,b]=acceso(z),[c,d]=acceso(z+4.6);
    b[1]=d[1]=-.46;
    cara(TIERRA,tono(0xa49379),a,c,d,b);
  }
  for(const z of [-40,-16,-6,17.9,35.6]){
    const m=sobre(via.oeste,z), x=.96;
    L.de(METAL).cil(.326,.345,.029,0x77746d,...m.p(x,-.518,0),16)
      .cil(.29,.29,.018,0x504e47,...m.p(x,-.496,0),16);
    for(let k=-3;k<=3;k++){
      const u=.074*k;
      m.b(2*Math.sqrt(.076-u*u),.01,.014,0x807b72,x,-.485,u,METAL);
    }
  }
  // Caseta de la loma.
  const caseta=marco(65,-12.8,-.07,3.05), {b,p,f,l}=caseta;
  b(13.17,2.92,5.65,0xb0a99b,.15,1.438,-.172,ESTUCO);
  const rest=[[-4.69,1.78,.98,1.21,0,true],[-1.55,1.65,.98,1.21,0,true],
    [1.18,1.69,.98,1.21,0,true],[4.69,1.91,.98,1.21,0,true]];
  const metal=0x464c49;
  capa(2.98,3.05,()=>pared(caseta.sub(0,0,3),13.6,2.956,0xd8d0c3,ESTUCO,metal,rest));
  const izq=caseta.sub(-6.81,0,0,-PI/2);
  capa(2.98,3.05,()=>pared(izq,6,2.954,0xcfc9bc,ESTUCO,metal,
    [[-1.65,.96,.04,2.12,1],[.53,1.12,1.36,.72,0,true]]));
  b(.17,2.93,6,0xbbb8b0,6.72,1.46,0);
  b(14,.16,6.5,0xb9bcb9,0,3.04,0,LAMINA);
  b(13.67,.22,.17,0x807a71,0,.116,3.016);
  b(13.96,.125,.14,0x999b98,0,2.932,3.195,METAL);
  for(const x of [-6.57,6.57])l(x,.02,3.12,x,2.98,3.12,.053,0x858279,6);
  clima(izq.sub(2.05,1.96,0));
  izq.b(.21,.34,.1,0x6c7573,-.78,1.43,.046,METAL);
  izq.l(-.78,0,.071,-.78,2.81,.071,.019,0x726d63);
  cable(p(-5.6,2.86,3.08),p(6.59,2.87,3.12),.018,.16);
  salida('Acceso y caseta');
  // Manzanas escalonadas. Las fachadas se orientan por la tangente de la calle.
  function volumen(x,z,w,d,a,dist,orilla=false,bajo=false) {
    const media=dist<(alta?210:151), cerca=dist<(alta?147:112);
    const h=R(2.68,3.17), pisos=bajo?1:rnd()<.49?1:rnd()<.76?2:3;
    const alturaBase=altura(x+Math.sin(a)*d*.31,z+Math.cos(a)*d*.31)+.39;
    const m=marco(x,z,a,alturaBase), pared=tono(elige(muros)), roof=tono(elige(azoteas));
    const fondo=d*.5, metal=elige(fierros);
    const escalon=pisos>1 && rnd()<(media?.62:.32);
    let W=w,D=d,u=0,v=0, c=pared;
    if (media) {
      m.b(w+.54,.265,d+2.22,0x9c9286,0,-.184,.443);
      if(rnd()<.41) m.b(w+.42,R(.46,1.05),.19,c,0,.24,fondo+1.31);
    }
    for(let k=0;k<pisos;k++) {
      const alto=(k+1)*h, ultimo=k===pisos-1, y=k*h;
      if (escalon && ultimo) {
        W=w*R(.55,.95); D=d*R(.53,.91);
        u=(w-W)*(rnd()<.5?.48:-.48); v=(d-D)*R(-.47,.45);
        c=tono(rnd()<.44?elige(muros):pared,.88);
      }
      const F=D*.5, A=W*.5, Q=m.sub(u,0,v);
      for (const s of [-1,1]) {
        const l=Q.sub(0,0,F*s,s<0?PI:0);
        const lateral=Q.sub(s*A,0,0,s*PI/2);
        const ven=media || k===0 || ultimo, cel=k===0?I(16,22):I(23,29);
        if (ven) l.f(W,h,c,0,y+h*.5,0,ESTUCO,cel,.65);
        else l.f(W,h,c,0,y+h*.5,0,ESTUCO,-1,.78);
        if (!k) {
          const c0=tono(pared,.69);
          l.f(w,6.06,c0,0,-3.03,0,CONCRETO,-1,.42);
          lateral.f(d,6.06,c0,0,-3.03,0,CONCRETO,-1,.42);
        }
        const detalle=orilla || (media && rnd()<.76);
        lateral.f(D,h,tono(c,.88),0,y+h*.5,0,ESTUCO,detalle?(orilla?I(23,29):I(30,31)):-1,.7);
        if (cerca && k===0 && s===1) {
          const a=W*R(.37,.62), p=(W-a)*-.41;
          l.b(a,2.23,.091,0x4e5052,p,1.133,.041);
          l.f(a-.12,2.095,metal,p,1.128,.096,METAL,rnd()<.5?4:6);
          l.b(a+.27,.18,.26,c,p,2.322,.048);
          if(rnd()<.21) marquesina(l.sub(p,2.63,.13),a+.08,true);
        }
        if(media && rnd()<.23){
          const ventana=R(-.24,.25)*D;
          lateral.b(.93,.62,.41,0xb9b6ae,ventana,y+2.32,.189);
          lateral.f(.52,.53,0xe4e4da,ventana-.134,y+2.31,.403,LISO,7);
        }
        if (media && k>0 && rnd()<.38) {
          const ancho=W*R(.38,.83);
          l.b(ancho,.115,.74,0xc0b8ab,-W*.058,y,.36);
          if(cerca && rnd()<.39)barandal(l.sub(-W*.058,y,.68),ancho,.93,metal);
          else l.b(ancho,.71,.128,rnd()<.53?c:metal,-W*.058,y+.36,.68);
        }
        if(ven && rnd()<.31) {
          const a=k ? 14 : cel%2 ? 121 : 68;
          const paños=cel===28?3:cel===19||cel===25?1:2;
          const u=(247-a)/paños, iz=W*((a+u*.264)/256-.5);
          const de=iz+Math.min(1.75,W*u*.00183);
          prendidas.push([l.p(iz,y+1.02,.038),l.p(de,y+1.02,.038),
            l.p(de,y+2.04,.038),l.p(iz,y+2.04,.038)]);
        }
      }
      if (ultimo || escalon&&k===pisos-2) {
        const {p,b}=Q;
        const alta=ultimo?roof:0xb1aca2;
        cara(CONCRETO,alta,p(-A,alto,-F),p(-A,alto,F),p(A,alto,F),p(A,alto,-F),R(.66,.85));
        if(media) {
          for(const s of [-1,1]) {
            b(W+.19,.31,.193,c,0,alto+.057,s*F);
            if(cerca)b(.151,.26,D,c,s*A,alto+.023,0);
          }
        }
      }
    }
    const H=pisos*h;
    sol.proyecta(m,w,d,escalon?H-h:H);
    if(escalon)sol.proyecta(m.sub(u,H-h,v),W,D,h);
    if (media&&rnd()<.53) {
      const v1=(rnd()<.5?-1:1)*.47*d;
      for(const s of [-1,1])m.b(.096,H+.71,.105,0x9f9786,w*.497*s,H*.5+.28,v1);
      m.b(.13,H+.16,.113,0x736c65,-w*.41,H*.5,d/2+.076);
    }
    if (media && rnd()<.34) {
      const tx=u-W*.256,tz=v-D*.24;
      m.b(2.23,1.97,2.51,tono(elige(muros)),tx,H+.98,tz);
      m.b(2.41,.155,2.66,tono(roof,.84),tx,H+1.98,tz);
    }
    if(rnd()<(media?.65:.21)) {
      const x=u+.248*W, z=v+.24*D, t=elige([0x363331,0x393b3b,0x353635,0xa39076]);
      if(media) {
        L.de(LISO).cil(.48,.54,1.12,t,...m.p(x,H+.57,z),6);
        m.b(.55,.143,.55,0x343332,x,H+1.175,z);
      } else m.b(.91,1.06,.91,t,x,H+.53,z);
    }
    if(cerca && rnd()<.26) {
      for (const s of [-1,1]) m.b(.043,1.43,.043,oxido,u+s*(W*.5-.32),H+.71,v+D*.5-.16);
    }
  }

  const bx=52, bz=41.5, ox=-90, oz=-84;
  function camino(x,z,vertical,d,radio) {
    const n=Math.ceil(d/(radio<219?3.5:7));
    const direccion=(s,v)=>vertical?mundo(x+s,z+v):mundo(x+v,z-s);
    const punto=(s,v,j=0)=>P(...direccion(s,v),.245+j+sat((radio-156)/168)*.18);
    for(let k=0;k<n;k++) {
      const a=d*k/n,b=d*(k+1)/n;
      const iz=punto(-3.53,a),de=punto(3.53,a),IZ=punto(-3.53,b),DE=punto(3.53,b);
      cara(ASFALTO,vertical?0x86827d:0x898785,iz,IZ,DE,de);
      if(radio<244&&a>3.22&&b<=d-3.22)for(const s of [-1,1]) {
        const l=s<0?-4.93:3.52, r=s<0?-3.52:4.93;
        cara(CONCRETO,0xaaa498,punto(l,a,.12),punto(l,b,.12),punto(r,b,.12),punto(r,a,.12));
      }
    }
  }
  function cuadra(i,j,dist) {
    const x=ox+i*bx,z=oz+j*bz;
    const cerca=dist<183, altaDensidad=dist<(alta?286:180);
    if (dist<(alta?416:286)) {
      camino(x,z,true,bz,dist); camino(x,z,false,bx,dist);
      if(i===-1 && j>=0 && j<4)camino(x+bx,z,true,bz,dist);
      if(j===-1 && i>=0 && i<4)camino(x,z+bz,false,bx,dist);
    }
    if (dist>246 && rnd()<.24) return;
    const n=altaDensidad?I(4,6):I(3,5);
    for (const s of [-1,1]) {
      const delta=(bx-11)/n;
      let l=5.56;
      for (let k=0;k<n;k++) {
        const r=5.56+(k+1+(k<n-1?R(-.21,.2):0))*delta;
        const d=(bz-14)*.5-R(.68,3.37), z1=z+bz*.5+s*(bz*.5-6.33-d/2);
        const a=mundo(x+l,z1),b=mundo(x+r,z1); l=r;
        const u=(b[0]+a[0])/2,v=(a[1]+b[1])/2, w=largo(a,b)-R(.57,1.19);
        const ang=-Math.atan2(b[1]-a[1],b[0]-a[0])+(s<0?PI:0);
        if(rnd()<(cerca?.052:dist<268?.13:.33)) {
          if(rnd()<.77) V.vecino('lejos',u,v,altura(u,v),R(.65,1.52),0xe2cfad);
          continue;
        }
        volumen(u,v,w,d,ang,dist,k===0 || k===n-1);
      }
      if(rnd()<.96) {
        const [u,v]=mundo(x+R(5,bx-5),z+bz*.5+s*(bz/2-5.32));
        V.vecino('lejos',u,v,altura(u,v)+.14,R(.66,1.43),elige([0xb8b697,0xaca580,0xe4e1c4]));
        if (cerca) for(const d of [3.94,7.3]) {
          V.vecino('lejos',u+d,v,altura(u+d,v)+.09,R(.48,1.18),0xdbdcc9);
          sol.proyecta(marco(u+d,v,0,altura(u+d,v)),2.3,2.7,3.22);
        }
      }
    }
    if(dist<308) {
      const [u,v]=mundo(x+6,z+4.21),y=altura(u,v);
      lejanas.push([u,y+6.4,v]);
      if(cerca) {
        const [a,b]=mundo(x+bx+6,z+4.21),c=altura(a,b);
        for(const [X,Z,Y] of [[u,v,y],[a,b,c]]) {
          const q=marco(X,Z,0,Y);
          q.b(.17,8,.17,0x79766e,0,4,0);
          q.b(.12,.113,1.65,0x645f54,0,7.69,0);
        }
        if (alta) for (const t of [-.59,.59]) cable([u,y+7.76,v+t],[a,c+7.76,b+t],.021,1.83,6);
      }
    }
  }
  // Se descartan por sector al girar la cámara. El fondo no necesita el pase de normales.
  rnd=semilla(2662562422);
  const sectores = Array.from({length:8},()=>[]);
  for(let j=-11;j<15;j++) for(let i=-8;i<12;i++) {
    if(i>=0&&j>=0&&i<4&&j<4)continue;
    const x=ox+(i+.5)*bx,z=oz+(j+.5)*bz, d=Math.hypot(x,z);
    if(d>(alta?462:335))continue;
    const id=Math.floor((Math.atan2(z,x)+PI)*8/TAU)%8;
    sectores[id].push([i,j,d]);
  }
  sectores.forEach((s,i)=>{
    inicia();
    for(const q of s)cuadra(...q);
    salida('Ladera '+i,true);
  });

  inicia();
  for(let j=0;j<6;j++) volumen(-60.7+7.33*j,-73.8,6.75,8.19,.053,104,true);
  for(let j=0;j<12;j++) volumen(-82.17, -53+7.17*j,6.81,5.01,PI/2,107,true);
  for(let j=0;j<5;j++) volumen(109.21,3.74+7.17*j,6.92,5.92,PI/2,112,true);
  for(let j=0;j<4;j++) volumen(108.1,50+7.28*j,6.95,9.13,PI/2,129,true);
  for(let j=0;j<3;j++) volumen(96.35,51.21+9.26*j,8.84,8.82,-PI/2,118,true,true);
  for(let j=0;j<7;j++) volumen(53+j*8.48,-75.21,8,6.1,PI,135,true);
  for(let j=0;j<4;j++) volumen(-64.27-.41*j,10.42+j*7.56,6.97,6.42,-PI/2,109,true);
  for(let j=0;j<3;j++) volumen(-47.92-1.56*j,-53.1+j*7.62,6.95,6.31,-PI/2,93,true);
  salida('Manzanas interiores',true);


  // La tabla de grano usa el tramo de la semilla que consumía la colonia.
  // Cada ventana encendida consume después dos valores en edificio.
  const reserva=(alta?66661:27210)-2*prendidas.length;
  const ruido=Float32Array.from({length:reserva},()=>azar()-.5);
  function campo(x,y) {
    const a=Math.floor(x), b=Math.floor(y), s=x-a, t=y-b;
    const i=((a+241*b)%reserva+reserva)%reserva;
    return mezcla(mezcla(ruido[i],ruido[(i+1)%reserva],s),
      mezcla(ruido[(i+241)%reserva],ruido[(i+242)%reserva],s),t);
  }
  function cerros() {
    const eje=(a,b)=>{
      const pasos=[a,b];
      for(let i=a; i>-716;) {
        i-=i< -454?24:i< -265?11:alta?6:8;
        pasos.unshift(i);
      }
      for(let i=b;i<716;) {
        i+=i>454?24:i>265?11:alta?6:8;
        pasos.push(i);
      }
      return pasos;
    };
    const X=eje(-85,112),Z=eje(-77,75);
    // Evita polígonos largos en los bordes de la plataforma central.
    for(let i=-73;i<109;i+=9)X.splice(X.findIndex(v=>v>i),0,i);
    for(let i=-71;i<73;i+=9)Z.splice(Z.findIndex(v=>v>i),0,i);
    const w=X.length,h=Z.length,g=new T.PlaneGeometry(1,1,w-1,h-1);
    const pos=g.attributes.position,c=new Float32Array(w*h*3);
    let i=0;
    for(const z of Z)for(const x of X) {
      const y=altura(x,z);
      pos.setXYZ(i,x,y-.046,z);
      const erosion=campo(x*.084+Math.sin(z*.053)*1.5,z*.042)+.4*campo(x*.54,z*.19);
      const t=sat(.39+campo(x*.039,z*.037)*.99+erosion);
      const col=color(0x887b5d).lerp(color(0xbbaa8d),t).multiplyScalar(.9+erosion*.3);
      c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b;
      i++;
    }
    g.setAttribute('color',new T.BufferAttribute(c,3)); g.computeVertexNormals();
    const m=new T.Mesh(g,simple);m.name='Cañadas';m.userData.sinAO=true;grupo.add(m);
  }
  cerros();

  // Mapa continuo en coordenadas del predio. El grano fino viene de TIERRA.
  function suelo() {
    const n=alta?448:224, s=alta?6:3, c=lienzo(224*s,192*s);
    const v=lienzo(n,n), img=v.createImageData(n,n), pix=img.data;
    for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i+=4) {
      const x=k*224/n-96,z=j*192/n-96;
      const a=campo(x*.109,z*.119),b=campo(x*.48,z*.63),g=campo(x*1.71,z*1.62);
      const m=mancha(x,z), seco=sat((m-.51)*2.43+.28*g);
      const t=154+a*34+b*27+g*37;
      pix[i]=t+seco*19;
      pix[i+1]=t-13+seco*11;
      pix[i+2]=t-32-seco*15+b*14;
      pix[i+3]=255;
    }
    v.putImageData(img,0,0);
    c.drawImage(v.canvas,0,0,c.canvas.width,c.canvas.height);
    c.scale(s,s); c.translate(96,96);
    for (const poligono of [predio,loma]) {
      c.beginPath();
      for(const p of poligono)c.lineTo(...p);
      c.closePath(); c.lineJoin='round';
      for(const t of [2.3,1.34,.74,.38]) {
        c.lineWidth=t;c.strokeStyle='#432f211b';c.stroke();
      }
    }
    // Pasadas de ruedas con dos anchos y una banda de polvo levantado.
    for(const [x,z,rot,ancho] of [[29.5,42,.18,1.64],[33,39,-.12,1.58],[66,36,2.73,1.72],[-70,-34,.38,1.68],[-32,51,.15,1.86]]) {
      c.save(); c.translate(x,z);c.rotate(rot);
      for(const lado of [-.5,.5]) {
        c.beginPath();c.moveTo(-7,ancho*lado);c.bezierCurveTo(5,ancho*lado,9,ancho*lado-5,27,ancho*lado-7);
        for(const [w,col] of [[1.42,'#c7b8a626'],[.51,'#ecdac043'],[.24,'#6857423e']]){
          c.lineWidth=w;c.strokeStyle=col;c.stroke();
        }
        c.setLineDash([.069,.139]);c.strokeStyle='#69574555';c.stroke();c.setLineDash([]);
      }
      c.restore();
    }
    for(let i=0;i<(alta?6200:1600);i++){
      const x=R(22,76), z=rnd()<.53?R(27,45):R(-38,-10);
      c.fillStyle=elige(['#69543759','#d2c5a277','#f0deae80','#866b4867']);
      c.fillRect(x,z,R(.064,.257),R(.064,.186));
    }
    const L=new Lote(nivel);
    L.de(TIERRA).caja(224,.3,192,0xffffff,16,-.87,0);
    const forma=new T.Shape(loma.map(([x,z])=>new T.Vector2(x,-z)));
    L.mete(new T.ShapeGeometry(forma).rotateX(-PI/2),0xffffff,0,3.05,0);
    const m=L.malla(mat.clona({map:mapa(c)})),g=m.geometry,p=g.attributes.position;
    const uv=new Float32Array(2*p.count);
    for(let i=0;i<p.count;i++) {
      uv[i*2]=(p.getX(i)+96)/224;uv[i*2+1]=.5-p.getZ(i)/192;
    }
    g.setAttribute('uv',new T.BufferAttribute(uv,2)); m.name='Terrenos';m.castShadow=false;grupo.add(m);
  }
  suelo();
  inicia();
  for(const [a,b] of loma.map((p,i)=>[p,loma[(i+1)%loma.length]])) {
    const u=tramo(a,b,.5), m=marco(...u,-Math.atan2(b[1]-a[1],b[0]-a[0]));
    m.b(largo(a,b)+.08,.123,.36,0xa7a194,0,3.048,0);
    const n=Math.floor(largo(a,b)/3.75);
    for(let j=0;j<n;j++) {
      const x=((j+.5)/n-.5)*largo(a,b);
      m.b(.246,3.02,.41,0xa29c91,x,1.504,0);
    }
  }
  // La piedra asoma en grupos bajos. Las orillas quedan libres de objetos sueltos.
  function piedra(x,y,z,r,c) {
    const h=y+r*R(.27,.73), a=[x-.14*r,h,z+.06*r];
    let p;
    for(let i=0;i<=5;i++) {
      const ang=i*TAU/5, q=[x+Math.cos(ang)*r,y-.019,z-Math.sin(ang)*r*.87];
      if(p)cara(CONCRETO,c,p,q,a,a,.54);
      p=q;
    }
  }
  const dentro=(x,z)=>{
    let d=false;
    for(let i=0,j=loma.length-1;i<loma.length;j=i++) {
      const [a,b]=loma[i],[u,v]=loma[j];
      if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))d=!d;
    }
    return d;
  };
  for(let i=0;i<(alta?365:97);i++) {
    const l=i%2, x=l?R(36,78):R(25.8,56), z=l?R(-35,-12.5):R(28.4,44.63);
    if(l && (!dentro(x,z)||x>56 && z>-17))continue;
    const y=l?3.05:-.72, r=R(.052,.163), c=tono(elige([0x90806b,0x957e62,0xa79b86,0xb1a497]));
    for(let j=0;j<(alta?5:2);j++)piedra(x+R(-.48,.48),y,z+R(-.54,.54),r*R(.33,1.19),c);
    if(i%22===1) L.de(LISO).caja(.185,.024,.13,elige([0xd3cbc1,0x93846e,0xb2aa8d]),x,y+.018,z,R(0,PI));
  }
  salida('Muro y talud');

  return { grupo, focos, lejanas, prendidas, estacionados };
}
