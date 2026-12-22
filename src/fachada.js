// RLR · cancelería, cristales con salón al fondo y paneles. Ricardo López Reyero
import * as T from 'three';
import { TIPO } from './lote.js';
const _RLR = 'Ricardo López Reyero';

const PI = Math.PI, RAD = PI / 180;

export function vidrios({ nivel = 2 }) {
  const crea = () => {
    const u = {
      uNoche: { value: 0 },
      uTinte: { value: new T.Color(0xd49a48) },
      uFuerza: { value: 0 }
    };
    const mat = new T.MeshStandardMaterial({
      color: 0x354d64,
      roughness: 0.115,
      metalness: 0.48,
      envMapIntensity: .65,
      side: T.DoubleSide,
      transparent: false,
      depthWrite: true
    });
    mat.userData.u = u;
    mat.customProgramCacheKey = () => `rlr-vidrio-interior-187-${nivel}`;
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, u);
      shader.vertexShader = `
        attribute vec2 aCuarto;
        attribute vec3 aTang;
        attribute float aId;
        varying vec2 rCuarto;
        varying vec3 rTang;
        varying vec3 rArriba;
        varying float rId;
      ` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>', `
        #include <begin_vertex>
        rCuarto = aCuarto;
        rId = aId;
        rTang = normalize(mat3(modelViewMatrix) * aTang);
        rArriba = normalize(mat3(modelViewMatrix) * vec3(0.,1.,0.));
      `);
      shader.fragmentShader = `
        uniform float uNoche;
        uniform vec3 uTinte;
        uniform float uFuerza;
        varying vec2 rCuarto;
        varying vec3 rTang;
        varying vec3 rArriba;
        varying float rId;

        float rHash(vec2 p) {
          vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
          q += dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float rCaja(vec2 p, vec2 h) {
          vec2 d = abs(p)-h;
          vec2 aa = max(fwidth(p),vec2(.004));
          return (1.-smoothstep(-aa.x,aa.x,d.x))*
                 (1.-smoothstep(-aa.y,aa.y,d.y));
        }
        vec3 rInterior(vec3 vista, vec3 nor) {
          const vec3 dim = vec3(7.15,3.65,6.);
          vec2 id = vec2(floor(rCuarto.x/dim.x),rId);
          float sem = rHash(id+1.7);
          float var = rHash(id+8.3);
          float enc = step(.23,rHash(id+21.4));
          vec3 ori = vec3(mod(rCuarto.x,dim.x),
                          clamp(rCuarto.y,.025,dim.y-.025),0.);
          vec3 dir = vec3(-dot(vista,normalize(rTang)),
                          -dot(vista,normalize(rArriba)),
                          max(.035,abs(dot(vista,nor))));
          vec3 inv = 1./max(abs(dir),vec3(.0001));
          vec3 dist = mix(ori,dim-ori,step(vec3(0.),dir))*inv;
          float t = min(dist.x,min(dist.y,dist.z));
          vec3 p = clamp(ori+dir*t,vec3(0.),dim);
          float fondo = step(dist.z,min(dist.x,dist.y));
          float horizontal = step(dist.y,min(dist.x,dist.z));
          float techo = horizontal*step(0.,dir.y);
          float piso = horizontal-techo;
          vec3 pared = mix(vec3(.49,.49,.445),vec3(.58,.61,.59),sem);
          vec3 c = pared*(.72+.28*fondo);
          float borde = min(p.y,dim.y-p.y);
          c *= .72+.28*smoothstep(0.,.28,borde);
          c *= 1.-.40*step(p.y,.12);
          vec2 tabla = p.xy-vec2(3.55,1.61);
          float marco = rCaja(tabla,vec2(2.19,.72))*fondo;
          c = mix(c,vec3(.15,.17,.16),marco);
          c = mix(c,mix(vec3(.081,.135,.115),vec3(.65,.68,.65),
                  step(.45,sem)),rCaja(tabla,vec2(2.14,.67))*fondo);
          vec2 baldosa = abs(fract(p.xz/.60)-.5);
          float junta = smoothstep(.47,.5,max(baldosa.x,baldosa.y));
          c = mix(c,vec3(.235,.247,.245)*(1.-.19*junta),piso);
          c = mix(c,vec3(.69,.705,.68)*(1.-.10*junta),techo);
          vec2 lp = mod(p.xz+vec2(.025,0.),vec2(2.4,2.0))-vec2(1.2,1.);
          float luz = rCaja(lp,vec2(.68,.105))*techo;
          ${nivel === 2 ? `
          float carril = rCaja(lp,vec2(.72,.15))*techo;
          c = mix(c,vec3(.32,.34,.33),carril);
          float franja = rCaja(vec2(p.x-3.55,p.y-.86),vec2(3.3,.035));
          c *= 1.-.12*franja*fondo;
          ` : ''}
          float cort = step(.64,var);
          float altura = 1.05+1.75*sem;
          float tela = cort*smoothstep(altura-.025,altura+.025,ori.y);
          float onda = .85+.10*sin(ori.x*32.)+.05*sin(ori.x*63.);
          c = mix(c,vec3(.62,.61,.55)*onda,tela);
          float prof = mix(1.,.49,smoothstep(0.,6.,p.z));
          c *= mix(prof,1.,tela)*(.79+.29*sem);
          vec3 dia = c*vec3(.17,.25,.28);
          vec3 noche = c*mix(vec3(.012,.018,.023),
                             vec3(1.16,.83,.49)*(.7+.5*var),enc);
          vec3 lampara = mix(vec3(.50,.56,.58),
                             vec3(3.5,2.55,1.62)*enc,uNoche);
          return mix(mix(dia,noche,uNoche),lampara,luz*(1.-tela));
        }
      ` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>', `
        // ------------------------------------------------------------
        // VIDRIO ARQUITECTONICO
        // Todos los colores se calculan en espacio lineal.
        // ------------------------------------------------------------
        vec3 rV = normalize(vViewPosition);
        vec3 rN = normalize(normal);
        float rNV = clamp(abs(dot(rV, rN)), 0.0, 1.0);
        float rF = pow(1.0 - rNV, 5.0);
        float rNight = clamp(uNoche, 0.0, 1.0);
        float rUni = clamp(uFuerza, 0.0, 1.0);
        // Identidad individual de cada hoja.
        vec2 rKey = vec2(floor(rCuarto.x / 1.2), rId);
        float rPanel = rHash(rKey);
        float rPanel2 = rHash(rKey + vec2(17.31, 8.72));
        float rPanel3 = rHash(rKey + vec2(43.17, 2.91));
        vec3 rInt = max(rInterior(rV, rN), vec3(0.0));
        // ------------------------------------------------------------
        // 1. REFLEJO EN COORDENADAS MUNDIALES
        // ------------------------------------------------------------
        vec3 rRay = normalize(
          inverseTransformDirection(
            reflect(-rV, rN),
            viewMatrix
          )
        );
        // Minimas diferencias de inclinacion entre cristales.
        // Evita que toda la fachada parezca un espejo continuo.
        rRay = normalize(
          rRay + vec3(
            (rPanel2 - 0.5) * 0.012,
            (rPanel3 - 0.5) * 0.009,
            (rPanel  - 0.5) * 0.012
          )
        );
        // ------------------------------------------------------------
        // 2. CIELO AZUL CON DEGRADADO VERTICAL
        // ------------------------------------------------------------
        float rElevation = rRay.y;
        float rSkyHeight = pow(
          clamp((rElevation + 0.035) / 0.85, 0.0, 1.0),
          0.67
        );
        vec3 rHorizon = vec3(0.330, 0.470, 0.620);
        vec3 rZenith  = vec3(0.045, 0.160, 0.360);
        vec3 rSky = mix(rHorizon, rZenith, rSkyHeight);
        // ------------------------------------------------------------
        // 3. NUBES PROCEDURALES DE BAJO CONTRASTE
        // Ruido interpolado, sin texturas ni uniforms nuevos.
        // ------------------------------------------------------------
        vec2 rCloudUV = rRay.xz /
          max(0.18, rRay.y + 0.32);
        rCloudUV *= vec2(3.8, 5.3);
        float rCloudNoise = 0.0;
        float rAmp = 0.57;
        for (int rI = 0; rI < 3; rI++) {
          vec2 rCell = floor(rCloudUV);
          vec2 rFrac = fract(rCloudUV);
          rFrac = rFrac * rFrac * (3.0 - 2.0 * rFrac);
          float rA = rHash(rCell);
          float rB = rHash(rCell + vec2(1.0, 0.0));
          float rC = rHash(rCell + vec2(0.0, 1.0));
          float rD = rHash(rCell + vec2(1.0, 1.0));
          float rNoise = mix(
            mix(rA, rB, rFrac.x),
            mix(rC, rD, rFrac.x),
            rFrac.y
          );
          rCloudNoise += rNoise * rAmp;
          rCloudUV = rCloudUV * 2.07 + vec2(13.7, 9.3);
          rAmp *= 0.50;
        }
        float rCloud = smoothstep(0.50, 0.78, rCloudNoise)
          * smoothstep(0.015, 0.30, rElevation);
        rSky = mix(
          rSky,
          vec3(0.67, 0.735, 0.79),
          rCloud * 0.27
        );
        // ------------------------------------------------------------
        // 4. SILUETA DE EDIFICIOS DE ENFRENTE
        // ------------------------------------------------------------
        float rAzimuth = atan(rRay.z, rRay.x) * 5.8;
        float rBlock = floor(rAzimuth);
        float rBlockUV = fract(rAzimuth);
        float rBuildingSeed = rHash(
          vec2(rBlock, 91.37)
        );
        float rBuildingHeight = mix(
          -0.018,
          0.165,
          rBuildingSeed
        );
        float rBuilding = 1.0 - smoothstep(
          rBuildingHeight - 0.018,
          rBuildingHeight + 0.018,
          rElevation
        );
        // Pequeñas separaciones entre volumenes.
        rBuilding *= smoothstep(0.0, 0.055, rBlockUV)
          * (1.0 - smoothstep(0.945, 1.0, rBlockUV));
        vec3 rUrban = mix(
          vec3(0.095, 0.112, 0.128),
          vec3(0.235, 0.244, 0.248),
          rBuildingSeed
        );
        // Ventanas insinuadas, no dibujadas con nitidez.
        vec2 rWindowUV = fract(vec2(
          rBlockUV * 5.0,
          (rElevation + 0.35) * 24.0
        ));
        float rWindows =
          smoothstep(0.12, 0.25, rWindowUV.x) *
          (1.0 - smoothstep(0.66, 0.86, rWindowUV.x)) *
          smoothstep(0.18, 0.34, rWindowUV.y) *
          (1.0 - smoothstep(0.62, 0.83, rWindowUV.y));
        rUrban *= 1.0 - rWindows * 0.19;
        vec3 rGround = vec3(0.105, 0.119, 0.135);
        vec3 rReflection = mix(
          rGround,
          rSky,
          smoothstep(-0.24, 0.035, rElevation)
        );
        rReflection = mix(
          rReflection,
          rUrban,
          rBuilding * 0.67
        );
        // ------------------------------------------------------------
        // 5. VARIACION OPTICA POR HOJA
        // ------------------------------------------------------------
        rReflection *= mix(0.86, 1.12, rPanel) * vec3(0.60, 0.96, 1.14);
        rReflection *= vec3(
          1.0 + (rPanel2 - 0.5) * 0.055,
          1.0 + (rPanel3 - 0.5) * 0.035,
          1.0
        );
        // Absorcion propia del vidrio, sin dominante turquesa.
        vec3 rBase = mix(
          vec3(0.008, 0.014, 0.023),
          vec3(0.015, 0.025, 0.038),
          rPanel
        );
        vec3 rDif =
          reflectedLight.directDiffuse +
          reflectedLight.indirectDiffuse;
        float rReflectivity = mix(0.59, 0.96, rF);
        // ------------------------------------------------------------
        // 6. TRANSICION DIA / NOCHE
        // ------------------------------------------------------------
        vec3 rNightReflection =
          rReflection * vec3(0.037, 0.055, 0.090);
        rReflection = mix(
          rReflection,
          rNightReflection,
          rNight
        );
        vec3 rCristal = rBase * mix(1.0, 0.38, rNight);
        rCristal += rReflection * rReflectivity;
        // Se conserva la respuesta real a luces de la escena.
        // Baja contribucion indirecta para no duplicar el cielo.
        rCristal += min(reflectedLight.directSpecular, vec3(1.4))
          * (0.85 + 1.15 * rF);
        rCristal += reflectedLight.indirectSpecular
          * (0.19 + 0.44 * rF);
        rCristal += rDif * 0.035;
        // ------------------------------------------------------------
        // 7. INTERIOR NORMAL
        // Apenas visible de dia, mas presente de noche.
        // ------------------------------------------------------------
        float rTransmission = 1.0 - 0.88 * rF;
        float rInteriorAmount = mix(
          0.105,
          0.83,
          rNight
        );
        rInteriorAmount *= mix(0.79, 1.13, rPanel2);
        rCristal += rInt
          * rInteriorAmount
          * rTransmission;
        // ------------------------------------------------------------
        // 8. PISO DE LA UNIVERSIDAD: LUCES INTERIORES ENCENDIDAS
        // No se modifica el color del reflejo.
        // ------------------------------------------------------------
        if (rUni > 0.0) {
          // Normaliza uTinte para conservar su influencia sin
          // convertirlo en una pelicula de color sobre el cristal.
          vec3 rTintNorm = max(uTinte, vec3(0.001));
          rTintNorm /= max(
            max(rTintNorm.r, rTintNorm.g),
            rTintNorm.b
          );
          // Luz de oficina calida, aproximadamente 3500-3800 K.
          vec3 rWarm = vec3(1.0, 0.715, 0.445);
          rWarm *= mix(
            vec3(1.0),
            rTintNorm,
            0.065
          );
          float rLum = dot(
            rInt,
            vec3(0.2126, 0.7152, 0.0722)
          );
          // Conserva el relieve y los detalles de rInterior.
          float rStructure = clamp(
            0.24 + 1.25 * sqrt(max(rLum, 0.0)),
            0.24,
            1.15
          );
          float rRoomVariation = mix(
            0.82,
            1.12,
            rPanel3
          );
          // Modulo horizontal de luminarias.
          float rLocalX = fract(rCuarto.x / 1.2);
          float rFixtureX =
            smoothstep(0.13, 0.23, rLocalX) *
            (1.0 - smoothstep(0.77, 0.87, rLocalX));
          // Posicion vertical proyectada desde la visual.
          // No depende de conocer la escala de rCuarto.y.
          vec3 rWorldV = normalize(
            inverseTransformDirection(rV, viewMatrix)
          );
          float rCeiling = smoothstep(
            0.00,
            0.42,
            -rWorldV.y
          );
          float rFixtures = rFixtureX
            * mix(0.10, 0.32, rCeiling)
            * smoothstep(0.025, 0.32, rLum);
          float rLightPower = mix(
            0.47,
            0.72,
            rNight
          );
          vec3 rLitInterior = rWarm
            * (rStructure * rLightPower + rFixtures)
            * rRoomVariation;
          // Pequena recuperacion del detalle interior original.
          rLitInterior += rInt * 0.16;
          // Las luces estan DETRAS del vidrio.
          rCristal += rLitInterior
            * rUni
            * rTransmission;
        }
        outgoingLight = max(rCristal, vec3(0.0));
        #include <opaque_fragment>
      `);
    };
    return mat;
  };
  return { dia: crea(), clona: crea };
}

export class Vidriera {
  constructor({ nivel = 2, azar = null } = {}) {
    this.nivel = nivel;
    this.azar = azar;
    this.p = []; this.n = []; this.s = [];
    this.t = []; this.ids = []; this.i = [];
    this.signo = 1;
    this.inclinacion = 0;
  }

  pon(cx, cy, cz, ancho, alto, ry, sMetros, id) {
    if (ancho <= 0 || alto <= 0) return this;
    const j = this.p.length / 3;
    const ruido = this.azar ? (this.azar()-.5)*.6*RAD : 0;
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
      this.ids.push(id);
    }
    this.i.push(j,j+1,j+2,j,j+2,j+3);
    return this;
  }

  malla(material) {
    if (!this.p.length) return new T.Group();
    const g = new T.BufferGeometry();
    for (const [nombre,datos,tam] of [
      ['position',this.p,3],['normal',this.n,3],
      ['aCuarto',this.s,2],['aTang',this.t,3],['aId',this.ids,1]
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
      if (fino) metal(w,.025,.035,0x686e6c,centro,bajo-.05,.204);
    }
    metal(w,.064,.115,marco,centro,bajo+.021,d+.018);
    metal(w,.056,.115,marco,centro,alto-.022,d+.018);
    const trav = cort?1.23:alto-.57;
    if (cort) metal(w,.055,.125,marco,centro,trav,d+.022);
    for (let i=0;i<=n;i++) {
      const s = inicio+i*q;
      metal(i===0||i===n?.083:.048,h,.112,marco,s,cy,d+.025);
      if (fino) metal(.016,h,.014,borde,s-.012,cy,d+.087);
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
    if (fino) metal(L+.30,.025,.04,0x686f70,L/2,-.015,.365);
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
        for (let j=-4;j<=4;j++)
          metal(2*Math.sqrt(.28**2-(j*.058)**2),.012,.018,0xb3b8b4,
                s-.13,y+j*.058,.717);
        for (const r of [.14,.225,.281])
          F.de(TIPO.METAL).mete(new T.TorusGeometry(r,.008,4,24),
            0xadb2ae,...punto(s-.13,y,.726),cara);
      }
      for (const j of [-1,1]) metal(.054,.29,.055,0x727873,s+j*.41,y-.56,.23);
      tubo(s+.56,y-.27,.262,.024,.69,0xb7b6a9);
      metal(.28,.04,.041,0xb7b6a9,s+.44,y-.61,.258);
    }
    const s = L-.32;
    tubo(s,H/2,.285,.054,H,0x929691);
    for (const y of [.49,H-.46]) tubo(s,y,.285,.066,.055,0x5b6160);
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
