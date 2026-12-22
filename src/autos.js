// RLR · coches estacionados y en movimiento. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';

export function autos({ azar, nivel }) {
  const alto = nivel === 2, PI = Math.PI, TAU = PI * 2, lados = [-1, 1];
  const specs = {
    sedan:  [4.6, 1.8, 1.45, .323, 1.36, -1.35],
    suv:    [4.7, 1.9, 1.75, .361, 1.39, -1.39],
    hatch:  [4.0, 1.72, 1.5, .307, 1.21, -1.22],
    pickup: [5.4, 1.95, 1.85, .382, 1.65, -1.59],
    camion: [7.6, 2.42, 3.12, .475, 2.29, -2.19]
  };
  const paleta = [
    [29, 0xe9e8e2], [47, 0x555960], [65, 0xb8bdc1],
    [79, 0x212429], [88, 0x80272b], [96, 0x233b56], [100, 0xb4a58d]
  ];
  const elegirTipo = () => {
    const a = azar();
    return a < .39 ? 'sedan' : a < .72 ? 'suv' : a < .89 ? 'hatch' : 'pickup';
  };
  function elegirColor(tipo, color) {
    if (color != null) return new T.Color(color);
    if (tipo === 'camion') return new T.Color(0xeeeae0);
    const a = azar() * 100;
    return new T.Color(paleta.find(p => a < p[0])?.[1] ?? 0xb4a58d)
      .multiplyScalar(.93 + .12 * azar());
  }

  const pintura = new T.MeshPhysicalMaterial({
    color: 0xffffff, metalness: .2, roughness: .42,
    clearcoat: .7, clearcoatRoughness: .36, envMapIntensity: 1.12
  });
  const vidrio = new T.MeshPhysicalMaterial({
    color: 0x243644, metalness: .2, roughness: .3,
    clearcoat: .5, clearcoatRoughness: .34, envMapIntensity: 1.55
  });
  const plastico = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .69, metalness: .06
  });
  const metal = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .32, metalness: .63
  });
  const luces = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .23, metalness: .19
  });
  const frente = new T.MeshStandardMaterial({
    color: 0xdce1da, roughness: .19, metalness: .22
  });
  const atras = new T.MeshStandardMaterial({
    color: 0x9b171b, roughness: .23, metalness: .15
  });
  const mats = [pintura, vidrio, plastico, metal, luces];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = alto ? 128 : 64;
  const ctx = canvas.getContext('2d'), N = canvas.width;
  const img = ctx.createImageData(N, N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = Math.abs((i + .5) / N * 2 - 1);
    const z = Math.abs((j + .5) / N * 2 - 1);
    const r = Math.pow(x ** 4 + z ** 4, .25);
    const t = T.MathUtils.clamp((1 - r) / .48, 0, 1);
    img.data[(j * N + i) * 4 + 3] = 174 * t * t * (3 - 2 * t);
  }
  ctx.putImageData(img, 0, 0);
  const sombra = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(canvas), transparent: true,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
    polygonOffsetUnits: -1, toneMapped: false
  });

  // Acumulador indexado; cada tira conserva sus propias aristas.
  class Parte {
    constructor() { this.p = []; this.c = []; this.i = []; }
    vert(v, col) {
      this.p.push(...v);
      const c = new T.Color(col);
      this.c.push(c.r, c.g, c.b);
      return this.p.length / 3 - 1;
    }
    tira(filas, col, inv = false) {
      const n = filas[0].length, base = this.p.length / 3;
      for (const fila of filas) for (const p of fila) this.vert(p, col);
      for (let j = 1; j < filas.length; j++) for (let k = 1; k < n; k++) {
        const a = base + (j - 1) * n + k - 1, b = a + 1, c = a + n, d = c + 1;
        if (inv) this.i.push(a, c, b, b, c, d);
        else this.i.push(a, b, c, b, d, c);
      }
    }
    quad(a, b, c, d, col, inv = false) { this.tira([[a,b],[d,c]], col, inv); }
    geo() {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
      g.setIndex(this.i); g.computeVertexNormals(); g.computeBoundingSphere();
      return g;
    }
  }
  const negro = 0x191c1f, goma = 0x252629, cromo = 0xb9bec0;
  const V = (x,y,z) => [x,y,z];
  const cache = new Map();
  function modelo(tipo) {
    if (cache.has(tipo)) return cache.get(tipo);
    const [L,W,H,R,zf,zt] = specs[tipo], w = W/2, l = L/2;
    const bus = tipo === 'camion', pick = tipo === 'pickup';
    const suv = tipo === 'suv', sed = tipo === 'sedan';
    const B = bus ? 1.31 : H * (pick ? .645 : suv ? .63 : .657);
    const piso = bus ? .37 : pick || suv ? .245 : .165;
    const partes = Array.from({length: 7}, () => new Parte());
    const [P,G,D,M,F,A,C] = partes;
    const ejes = [zf,zt], ancho = bus ? .265 : pick || suv ? .235 : .205;
    const wx = w - ancho * .43;

    // Casco inferior, con cintura y extremos redondeados.
    const perfil = bus ?
      [[-1,.91,.96],[-.975,.99,1],[-.91,1,1],[.91,1,1],[.975,.99,1],[1,.91,.96]] :
      [[-1,.78,.77],[-.974,.92,.91],[-.91,.982,.99],[-.72,1,1],
       [-.44,.996,1],[0,.992,1],[.48,1,1],[.72,.998,.99],
       [.88,.968,.92],[.965,.89,.80],[1,.73,.716]];
    function seccion([q,k,h]) {
      const x = w*k, y = B*h, z = q*l;
      const media = [[0,piso],[.78,piso],[.93,piso+.046],[.99,piso+.14],
        [1,y*.74],[.987,y-.075],[.935,y-.018],[.77,y],[0,y+.018]];
      const t = alto ? media : media.filter((_,i) => ![1,4,6].includes(i));
      return [...t.slice(0,-1).map(([a,b])=>V(a*x,b,z)),
        ...t.slice().reverse().map(([a,b])=>V(-a*x,b,z))];
    }
    const casco = perfil.map(seccion);
    P.tira(casco, 0xffffff);
    function tapa(fila, inv) {
      const centro = V(0,(piso+fila[Math.floor(fila.length/2)][1])*.5,fila[0][2]);
      const p = P.vert(centro,0xffffff);
      for (let i=0;i<fila.length-1;i++) {
        const a=P.vert(fila[i],0xffffff), b=P.vert(fila[i+1],0xffffff);
        P.i.push(p,inv?b:a,inv?a:b);
      }
    }
    tapa(casco[0],true); tapa(casco.at(-1),false);

    // Cabina: z inferior y superior de medallón y parabrisas.
    const [r0,r1,f1,f0] = (bus ? [-.975,-.94,.92,.976] :
      pick ? [-.285,-.255,.23,.535] : sed ? [-.70,-.385,.188,.555] :
      suv ? [-.882,-.76,.26,.58] : [-.865,-.655,.225,.58]).map(a=>a*l);
    const bajo = B-.015, techo=H-.045, xb=w*(bus?.973:.921), xt=w*(bus?.935:.77);
    function cab(t, s, u, extra=0) {
      const a=r0+(r1-r0)*t, b=f0+(f1-f0)*t;
      return V(s*(xb+(xt-xb)*t+extra), bajo+(techo-bajo)*t, a+(b-a)*u);
    }
    for (const s of lados) {
      P.tira([[cab(0,s,0),cab(0,s,1)],[cab(1,s,0),cab(1,s,1)]],0xffffff,s>0);
      const cortes=bus?[0,.135,.27,.405,.54,.675,.81,1]:
        pick?[0,.44,1]:sed?[0,.465,1]:[0,.23,.55,1];
      for(let i=1;i<cortes.length;i++) {
        const a=cortes[i-1]+.012,b=cortes[i]-.012;
        for (const [parte,m,t0,t1,off] of [[D,0,.057,.952,.009],[G,.009,.105,.91,.015]]) {
          parte.tira([[cab(t0,s,a+m,off),cab(t0,s,b-m,off)],
            [cab(t1,s,a+m,off),cab(t1,s,b-m,off)]],negro,s>0);
        }
      }
    }
    for (const s of lados) {
      const u=s>0?1:0;
      function cristal(t,k,off) {
        const p=cab(t,1,u);
        return V(p[0]*k,p[1],p[2]+s*(off+.036*(1-k*k)));
      }
      for(const [parte,a,b,k,off] of [[P,0,1,1,0],[D,.045,.965,.969,.009],[G,.09,.92,.932,.016]]) {
        const xs=alto?[-k,-k*.53,0,k*.53,k]:[-k,0,k];
        parte.tira([xs.map(x=>cristal(a,x,off)),xs.map(x=>cristal(b,x,off))],negro,s<0);
      }
    }
    P.tira([r1,(r1+f1)/2,f1].map(z=>[-1,-.91,0,.91,1].map(k=>
      V(xt*k,techo+.045*(1-Math.abs(k)**6),z))),0xffffff,true);

    // ------------------------------------------------------------
    // MOLDURAS Y PIEZAS DE CONTORNO REDONDEADO
    // ------------------------------------------------------------
    function oval(parte, centro, esc, col, n = alto ? 10 : 6) {
      const [x,y,z] = centro;
      const [a,b,c] = esc;
      parte.tira(
        [-.5,0,.5].map(t =>
          Array.from({length:n+1}, (_,i) => {
            const q = i * TAU / n;
            const k = Math.cos(t * PI);
            return V(
              x + a * k * Math.cos(q),
              y + b * Math.sin(t * PI),
              z + c * k * Math.sin(q)
            );
          })
        ),
        col,
        true
      );
    }
    function cara(
      parte, s, x0, x1, y0, y1, z, col, curva = .025
    ) {
      const p = (x,y) =>
        V(x, y, s * (z - curva * (x/w)**2));
      parte.quad(
        p(x0,y0),
        p(x1,y0),
        p(x1,y1),
        p(x0,y1),
        col,
        s < 0
      );
    }
    // ------------------------------------------------------------
    // FRENTE Y PARTE TRASERA
    // ------------------------------------------------------------
    for (const s of lados) {
      const frente = s > 0;
      const base = frente ? B * .716 : B * .77;
      // ----------------------------------------------------------
      // FASCIA INFERIOR
      // Mas delgada y menos dominante.
      // ----------------------------------------------------------
      oval(
        D,
        V(0, piso+.096, s*(l-.052)),
        V(w*.885, .064, .091),
        0x36393c
      );
      if (frente) {
        // --------------------------------------------------------
        // PARRILLA SUPERIOR
        // Ancha, baja y ligeramente trapezoidal.
        // --------------------------------------------------------
        const y0 = base - .153;
        const y1 = base - .047;
        // Contorno exterior.
        M.quad(
          V(-w*.405, y0-.009, l+.016),
          V( w*.405, y0-.009, l+.016),
          V( w*.455, y1+.008, l+.014),
          V(-w*.455, y1+.008, l+.014),
          0x72787c
        );
        // Fondo grafito, no negro absoluto.
        D.quad(
          V(-w*.389, y0, l+.021),
          V( w*.389, y0, l+.021),
          V( w*.438, y1, l+.019),
          V(-w*.438, y1, l+.019),
          0x202428
        );
        // Lamas horizontales.
        for (let i=0; i<(alto ? 3 : 2); i++) {
          const t = (i+1)/(alto ? 4 : 3);
          const y = y0 + (y1-y0)*t;
          const a = w*(.382+.043*t);
          cara(
            M, s,
            -a, a,
            y, y+.007,
            l+.029,
            i===0 ? 0x62696d : 0x444b50,
            .008
          );
        }
        // Moldura superior satinada.
        cara(
          M, s,
          -w*.448, w*.448,
          y1+.003, y1+.014,
          l+.026,
          0xa4aaad,
          .010
        );
        // --------------------------------------------------------
        // TOMA INFERIOR INDEPENDIENTE
        // --------------------------------------------------------
        const a0 = piso+.063;
        const a1 = Math.min(piso+.151, y0-.022);
        if (a1 > a0+.018) {
          D.quad(
            V(-w*.565, a0, l+.041),
            V( w*.565, a0, l+.041),
            V( w*.495, a1, l+.037),
            V(-w*.495, a1, l+.037),
            0x171b1e
          );
          if (alto) {
            const y = a0+(a1-a0)*.53;
            cara(
              M, s,
              -w*.51, w*.51,
              y, y+.007,
              l+.047,
              0x41474b,
              .008
            );
            for (const side of lados) {
              for (let i=1; i<=3; i++) {
                const x = side*w*i*.125;
                cara(
                  D, s,
                  x-.006, x+.006,
                  a0+.008, a1-.008,
                  l+.049,
                  0x30363a,
                  .008
                );
              }
            }
          }
        }
        // --------------------------------------------------------
        // JUNTA FRONTAL DEL COFRE
        // --------------------------------------------------------
        cara(
          D, s,
          -w*.84, w*.84,
          base+.015, base+.024,
          l+.017,
          0x44484a,
          .065
        );
        // Lineas laterales sobre el cofre.
        if (!bus) {
          for (const side of lados) {
            const x0 = side*w*.70;
            const x1 = side*w*.755;
            const z0 = l-.115;
            const z1 = Math.min(l-.14, f0+.025);
            D.quad(
              V(x0-.005, B+.009, z0),
              V(x0+.005, B+.009, z0),
              V(x1+.005, B+.009, z1),
              V(x1-.005, B+.009, z1),
              0x56595b
            );
          }
        }
      } else {
        // --------------------------------------------------------
        // TRASERA: SIN PARRILLA NEGRA
        // --------------------------------------------------------
        // Junta horizontal de la cajuela.
        cara(
          D, s,
          -w*.835, w*.835,
          base+.014, base+.024,
          l+.016,
          0x494c4e,
          .055
        );
        // Moldura central de la cajuela.
        cara(
          M, s,
          -w*.415, w*.415,
          base-.105, base-.088,
          l+.022,
          0x858b8e,
          .018
        );
        // Separaciones verticales de la cajuela.
        for (const side of lados) {
          const x = side*w*.435;
          cara(
            D, s,
            x-.006, x+.006,
            piso+.163, base-.022,
            l+.019,
            0x4b4e50,
            .020
          );
        }
        // Junta inferior bajo el porton.
        cara(
          D, s,
          -w*.435, w*.435,
          piso+.155, piso+.165,
          l+.020,
          0x4b4e50,
          .020
        );
        // Lineas superiores de la cajuela.
        if (!bus && !pick) {
          for (const side of lados) {
            const x0 = side*w*.685;
            const x1 = side*w*.745;
            D.quad(
              V(x0-.005, B+.009, -l+.105),
              V(x0+.005, B+.009, -l+.105),
              V(x1+.005, B+.009, r0-.025),
              V(x1-.005, B+.009, r0-.025),
              0x56595b,
              true
            );
          }
        }
      }
      // ----------------------------------------------------------
      // PLACA
      // ----------------------------------------------------------
      const py = frente
        ? piso+.112
        : Math.max(piso+.17, base-.274);
      const pz = frente ? l+.056 : l+.029;
      // Portaplaca fino.
      cara(
        D, s,
        -.169, .169,
        py-.007, py+.143,
        pz,
        0x292d30,
        .006
      );
      // Superficie clara.
      cara(
        M, s,
        -.157, .157,
        py, py+.134,
        pz+.004,
        0xd6d6ca,
        .006
      );
      // Caracteres insinuados.
      for (let i=0; i<(alto ? 6 : 4); i++) {
        const n = alto ? 6 : 4;
        const x = -.119 + i*(.238/n);
        cara(
          D, s,
          x, x+(alto ? .022 : .037),
          py+.048, py+.084,
          pz+.008,
          0x4a5052,
          .006
        );
      }
      // ----------------------------------------------------------
      // OPTICAS
      // ----------------------------------------------------------
      for (const side of lados) {
        const y = base - (frente ? .133 : .151);
        // Coordenadas normalizadas sobre la optica.
        // Permite fondo, reflector y mica sin caras coplanares.
        const punto = (u,v,d=0) => {
          const a = frente ? .455 : .425;
          const b = frente ? .908 : .925;
          const x = side*w*(a+(b-a)*u);
          const yy = y
            + u*(frente ? .031 : .018)
            + v*(frente ? .137 : .166);
          const zz = l+.028
            - u*(frente ? .103 : .088)
            - v*.009
            + d;
          return V(x, yy, s*zz);
        };
        const optica = (
          parte, u0, u1, v0, v1, d, col
        ) => {
          parte.quad(
            punto(u0,v0,d),
            punto(u1,v0,d),
            punto(u1,v1,d),
            punto(u0,v1,d),
            col,
            side*s < 0
          );
        };
        // Carcasa oscura: separa la optica de la pintura.
        optica(D, 0,1, 0,1, 0, frente ? 0x171e24 : 0x2a0c0e);
        if (frente) {
          optica(F, .04,.96, .08,.92, .006, 0x6f7a82);
          if (alto) for (const [u,r] of [[.30,.050],[.66,.040]]) {
            const q = punto(u,.44,.010);
            oval(D, q, V(r*1.25,r*1.2,.014), 0x20272c, 8);
            oval(A, V(q[0],q[1],q[2]+s*.008), V(r,r*.95,.016), 0xe9eef0, 8);
          }
          // Luz diurna y direccional.
          optica(A, .06,.94, .80,.91, .012, 0xf2f5f3);
          optica(F, .86,.95, .12,.74, .012, 0xb67a34);
        } else {
          optica(C, .04,.96, .40,.94, .007, 0xa3161b);
          optica(C, .04,.62, .07,.36, .007, 0x7d1216);
          optica(F, .65,.96, .07,.36, .007, 0xd9dcd6);
        }
      }
    }
    for(const s of lados) {
      const x=s*w;
      oval(D,V(s*(xb+.075),B+.105,f0-.16),V(.128,.071,.091),negro);
      oval(P,V(s*(xb+.085),B+.13,f0-.153),V(.124,.059,.088),0xffffff);
      if(!bus) for(const u of [.22,.63]) {
        const z=r0+(f0-r0)*u;
        oval(M,V(x*.996,B-.118,z),V(.026,.022,.092),0x9ba0a1,6);
      }
      D.quad(V(x*.976,piso+.028,zt+R),V(x*.976,piso+.028,zf-R),
        V(x*.996,piso+.091,zf-R),V(x*.996,piso+.091,zt+R),negro,s>0);
      if(bus) {
        const a=s*(w+.004);
        D.quad(V(a,.79,-l*.91),V(a,.79,l*.91),V(a,1.07,l*.91),
          V(a,1.07,-l*.91),0x27616a,s>0);
      }
      for(const z of ejes) {
        const n=alto?16:9;
        const arco=(r,dx)=>Array.from({length:n+1},(_,i)=>{
          const a=-.24+(PI+.48)*i/n;
          return V(s*(w+dx),R+r*Math.sin(a),z+r*Math.cos(a));
        });
        D.tira([arco(R*.76,.009),arco(R*1.105,.012)],0x111315,s>0);
        D.tira([arco(R*1.105,.012),arco(R*1.16,.006)],0x35373a,s>0);
      }
    }
    if(pick) {
      D.quad(V(-w*.81,B+.022,-l*.88),V(-w*.81,B+.022,r0-.025),
        V(w*.81,B+.022,r0-.025),V(w*.81,B+.022,-l*.88),0x303234);
      for(const s of lados) oval(P,V(s*w*.856,B+.035,(-l*.88+r0)/2),
        V(.065,.045,(r0+l*.88)/2+.04),0xffffff);
    }

    // Rueda local, eje X y cara exterior hacia +X.
    const rueda=new Parte(), n=alto?20:12;
    function anillo(x,r) {
      return Array.from({length:n+1},(_,i)=>V(x,r*Math.cos(i*TAU/n),r*Math.sin(i*TAU/n)));
    }
    const h=ancho/2;
    rueda.tira([anillo(-h,R*.61),anillo(-h,R*.89),anillo(-h*.7,R),
      anillo(h*.7,R),anillo(h,R*.91),anillo(h,R*.61)],goma);
    rueda.tira([anillo(h,R*.62),anillo(h+.009,R*.55)],cromo);
    rueda.tira([anillo(h-.004,R*.55),anillo(h-.004,0)],0x34383b);
    for(let i=0;i<5;i++) {
      const a=i*TAU/5, p=(r,t)=>V(h+.014,R*r*Math.cos(a+t),R*r*Math.sin(a+t));
      rueda.quad(p(.12,-.39),p(.56,-.115),p(.56,.115),p(.12,.39),0xb6bbbe);
    }
    rueda.tira([anillo(h+.018,R*.174),anillo(h+.018,0)],0x92999e);
    const resultado={geos:partes.map(p=>p.geo()), rueda:rueda.geo(),
      plano:new T.PlaneGeometry(W*1.46,L*1.27).rotateX(-PI/2),wx,R,ejes};
    cache.set(tipo,resultado);
    return resultado;
  }

  const estacionados=new Map();
  function pon(x,z,ry=0,y=.06,tipo,color) {
    if(!Object.hasOwn(specs,tipo)) tipo=elegirTipo();
    if(!estacionados.has(tipo)) estacionados.set(tipo,[]);
    estacionados.get(tipo).push({mat:new T.Matrix4().makeRotationY(ry).setPosition(x,y,z),
      color:elegirColor(tipo,color)});
  }
  function ruedasDe(m,fn) {
    for(const s of lados) for(const z of m.ejes) {
      const local=new T.Matrix4().makeRotationY(s<0?PI:0).setPosition(s*m.wx,m.R,z);
      fn(local,s,z);
    }
  }
  function malla() {
    const grupo=new T.Group();
    for(const [tipo,lista] of estacionados) {
      const m=modelo(tipo);
      function inst(geo,mat,mult=1) {
        const mesh=new T.InstancedMesh(geo,mat,lista.length*mult);
        mesh.castShadow=mesh.receiveShadow=mat!==sombra;
        let i=0;
        for(const a of lista) {
          if(mult===4) ruedasDe(m,local=>mesh.setMatrixAt(i++,a.mat.clone().multiply(local)));
          else {
            mesh.setMatrixAt(i,a.mat);
            if(mat===pintura) mesh.setColorAt(i,a.color);
            i++;
          }
        }
        mesh.computeBoundingSphere(); grupo.add(mesh);
      }
      mats.forEach((mat,i)=>inst(m.geos[i],mat));
      inst(m.rueda,metal,4);
      inst(m.plano,sombra);
    }
    return grupo;
  }
  function movil(color,tipo) {
    if(!Object.hasOwn(specs,tipo)) tipo=elegirTipo();
    const m=modelo(tipo), g=new T.Group(), p=pintura.clone();
    p.color.copy(elegirColor(tipo,color));
    function agrega(geo,mat) {
      const obj=new T.Mesh(geo,mat);
      obj.castShadow=obj.receiveShadow=mat!==sombra;
      g.add(obj); return obj;
    }
    [p,vidrio,plastico,metal].forEach((mat,i)=>agrega(m.geos[i],mat));
    agrega(m.geos[5],frente); agrega(m.geos[6],atras);
    agrega(m.plano,sombra);
    g.userData.ruedas=[];
    ruedasDe(m,(local,s,z)=>{
      const eje=new T.Group();
      eje.position.set(s*m.wx,m.R,z);
      const mesh=new T.Mesh(m.rueda,metal);
      mesh.rotation.y=s<0?PI:0;
      mesh.castShadow=mesh.receiveShadow=true;
      eje.add(mesh); g.add(eje); g.userData.ruedas.push(eje);
    });
    return g;
  }
  function noche(si) {
    frente.emissive.setHex(si?0xffe2ad:0);
    frente.emissiveIntensity=si?3.6:0;
    atras.emissive.setHex(si?0xff1309:0);
    atras.emissiveIntensity=si?1.65:0;
  }
  return { pon, malla, movil, noche };
}
