// RLR · sombra solar, luz indirecta y luminarias del campus. Ricardo López Reyero
import * as T from 'three';
import { sondas, muestreo } from './sondas.js';
import { siluetas } from './lote.js';

// Captura HDR sin peatones en tránsito. Después del arranque se actualiza
// una cara por cuadro, una vez que los pisos llegan a su destino.
function reflejos(r,es,{vida,cielo},u) {
  const rt = new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const cc = new T.CubeCamera(.18,900,rt);
  cc.position.set(-3,2.43,24.6);
  const pos = new T.Vector3();
  u.rPatio = {value:null};
  u.rCentro = {value:cc.position};
  u.rLocal = {value:0};
  let cara = 0, inicio = true;
  return (cambio,ocupado) => {
    if (cambio) cara=0;
    if (ocupado && !inicio) {
      u.rLocal.value = Math.max(0,u.rLocal.value-.12);
      return true;
    }
    if (cara<6) {
      vida.visible = false;
      pos.copy(cielo.position); cielo.position.copy(cc.position);
      u.rPatio.value=null;
      u.rLocal.value=0;
      if (inicio) {
        r.autoClear = true;
        cc.update(r,es);
        r.autoClear = false;
        cara=6;
      } else {
        rt.texture.mipmapsAutoUpdate = cara===5;
        r.setRenderTarget(rt,cara);
        r.clear(); r.render(es,cc.children[cara++]);
      }
      cielo.position.copy(pos);
      vida.visible=true;
      if (cara===6) u.rPatio.value=rt.texture;
    }
    if (cara===6) u.rLocal.value = inicio ? 1 : Math.min(1,u.rLocal.value+.16);
    inicio=false;
    return u.rLocal.value<1;
  };
}

// La profundidad se guarda también en RG para buscar la distancia al obstáculo.
// La comparación con la superficie receptora usa el filtro PCF de la GPU.
function mapasSol(r, es, alta, {vida,pisos,torre,nuevo,coches}, dir, u) {
  const tam = alta ? 4096 : 2048, ancho = 164;
  const mapa = (n, formato) => {
    const d = new T.DepthTexture(n,n);
    d.compareFunction = T.LessEqualCompare;
    d.minFilter = d.magFilter = T.LinearFilter;
    return new T.WebGLRenderTarget(n,n,{format:formato,depthTexture:d,
      minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  };
  const fijo = mapa(tam,T.RGFormat), movil = mapa(alta?tam:tam/2,T.RedFormat);
  const centro = new T.Vector3(10,7,0);
  const cam = new T.OrthographicCamera(-82,82,82,-82,0,300);
  cam.position.copy(centro).addScaledVector(dir,150);
  cam.lookAt(centro); cam.updateMatrixWorld();
  const matriz = new T.Matrix4().makeScale(.5,.5,.5).setPosition(.5,.5,.5)
    .multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
  Object.assign(u, {
    rMatSol:{value:matriz}, rSol:{value:dir}, rPasoSol:{value:ancho/tam},
    rFijo:{value:fijo.depthTexture}, rDist:{value:fijo.texture}, rMovil:{value:movil.depthTexture}
  });
  const cache = new Map(), blanco = new T.Color(), cuerpos = siluetas(vida);
  function profundidad(grupo, rt, dinamico, limpia=true, solo=null) {
    const cambios = [];
    // elegir antes el nivel de detalle: si cambia al dibujar, entra una pieza sin preparar
    grupo.traverseVisible(m => { if (m.isLOD) m.update(cam); });
    grupo.traverseVisible(m => {
      if (!m.isMesh) return;
      const material = m.material;
      cambios.push([m,material,m.geometry]);
      if (solo && !solo.test(m.name) || !material.depthWrite || material.transparent ||
          !(m.castShadow || dinamico || material.userData.u)) { m.visible = false; return; }
      const map = material.alphaTest > 0 ? material.map : null;
      if (!cache.has(map)) cache.set(map, new T.MeshDepthMaterial({
        map, alphaTest:map?material.alphaTest:0, depthPacking:T.RGDepthPacking, side:T.DoubleSide
      }));
      m.material = material.userData.hondo || cache.get(map);
      if (dinamico && cuerpos.has(m.geometry)) m.geometry = cuerpos.get(m.geometry);
    });
    r.setRenderTarget(rt);
    if (limpia) r.clear();
    r.render(grupo,cam);
    for (const [m,mat,g] of cambios) { m.material = mat; m.geometry = g; m.visible = true; }
  }
  const plantas = pisos.slice(1);
  let estado = -1;
  return function actualiza(movimiento, abriendo, meta) {
    const clave = (abriendo?4:meta*2) + Number(nuevo.visible);
    const cambia = clave!==estado;
    if (!cambia && !movimiento && !abriendo) return;
    estado = clave;
    const a = r.getClearAlpha();
    r.getClearColor(blanco);
    r.setClearColor(0xffffff);
    if (cambia) {
      vida.visible = false;
      const teniaTorre = torre.visible;
      if (abriendo) {
        torre.visible = false;
        for (const p of plantas) p.visible=false;
      }
      profundidad(es, fijo, false);
      torre.visible = teniaTorre;
      if (abriendo) for (const p of plantas) p.visible=true;
      vida.visible = true;
    }
    profundidad(vida, movil, true);
    // los coches estacionados ya están en el mapa fijo
    if (coches) profundidad(coches, movil, true, false, /^(trafico|movil)/);
    if (abriendo) for (const p of plantas) {
      const interior = p.userData.dentro, visible = interior?.visible;
      if (interior) interior.visible=false;
      profundidad(p, movil, false, false);
      if (interior) interior.visible=visible;
    }
    r.setClearColor(blanco,a);
  };
}

// Una regleta bajo el patín inferior de cada trabe larga de la planta baja.
function regletas(pb) {
  const puntos = [], a = new T.Vector3(), b = a.clone();
  pb.traverse(obj => {
    if (!obj.isMesh) return;
    const {aCara,normal,position} = obj.geometry.attributes;
    if (!aCara) return;
    for (let i=0;i<position.count;i++) {
      if (normal.getY(i)>-.99 || aCara.getX(i)>-3000 ||
          aCara.getY(i)>-190 || aCara.getW(i)>220 || position.getY(i)<2.8) continue;
      a.fromBufferAttribute(position,i).lerp(b.fromBufferAttribute(position,i+2),.5);
      puntos.push([a.x,a.y-.039,a.z]);
    }
  });
  const mat = new T.MeshStandardMaterial({color:0xe1e2de,emissive:0xfff6e1});
  const m = new T.InstancedMesh(new T.BoxGeometry(1.34,.07,.14),mat,puntos.length);
  const q = new T.Matrix4();
  puntos.forEach((p,i)=>m.setMatrixAt(i,q.makeTranslation(...p)));
  pb.add(m);
  return {puntos,mat};
}

// Agrupar las lámparas por celdas evita un bucle por todas las luces del barrio.
function luminarias({brillo, brilloC}, canchas, interior) {
  const n = 48, max = 8, datos = new Float32Array(n*n*max*4), lista = [];
  function fuentes(m, cancha) {
    const pos = m.geometry.attributes.position;
    const a = new T.Vector3(), b = a.clone();
    for (let i=0; i+23<pos.count; i+=24) {
      a.fromBufferAttribute(pos,i);
      b.fromBufferAttribute(pos,i+7);
      a.lerp(b,.5);
      if (Math.abs(a.x)>157 || Math.abs(a.z)>157) continue;
      lista.push([a.x,a.y-.13,a.z,cancha?112:a.y>14?12:a.y>6?33:26]);
    }
  }
  fuentes(brillo,false);
  if (canchas) fuentes(brilloC,true);
  for (const [x,y,z] of interior) lista.push([x,y-.21,z,-5.2]);
  for (let j=0; j<n*n; j++) {
    const x = ((j%n)-23.5)*6, z = (Math.floor(j/n)-23.5)*6;
    const cerca = [];
    for (const l of lista) {
      const d = (l[0]-x)**2 + (l[2]-z)**2;
      if (d < (l[3]>80?900:l[3]<0?124:400)) cerca.push([d/(l[3]<0?38:l[3]),l]);
    }
    cerca.sort((a,b)=>a[0]-b[0]);
    for (let i=0; i<Math.min(cerca.length,max); i++) datos.set(cerca[i][1], (j*max+i)*4);
  }
  const t = new T.DataTexture(datos,n*max,n,T.RGBAFormat,T.FloatType);
  t.needsUpdate = true;
  return t;
}

// Suavizar el disco de contacto que ya sigue a cada peatón. Por la noche
// se alarga del lado opuesto a la luminaria más próxima.
function contacto(vida,u) {
  vida.traverse(m => {
    if (!m.isInstancedMesh || m.geometry.type!=='CircleGeometry' ||
        !m.material.transparent || !m.material.isMeshBasicMaterial) return;
    const mat = m.material;
    const anterior = mat.onBeforeCompile;
    mat.customProgramCacheKey = ()=>'campus-contacto-v1';
    mat.onBeforeCompile = function(s,r) {
      anterior.call(this,s,r);
      s.uniforms.rLamparas=u.rLamparas;
      s.uniforms.rNoche=u.rNoche;
      s.vertexShader = `
        varying vec2 huella, origenPie;
        uniform float rNoche;
        uniform highp sampler2D rLamparas;
      ` + s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec2 centro = instanceMatrix[3].xz-vec2(.12,-.1);
        vec2 eje = vec2(1,0);
        float largo = .0;
        if (rNoche>.5) {
          ivec2 celda = clamp(ivec2(floor(centro/6.)+24.),ivec2(0),ivec2(47));
          float maximo = .0;
          for (int i=0;i<4;++i) {
            vec4 l = texelFetch(rLamparas,ivec2(celda.x*8+i,celda.y),0);
            vec2 d = centro-l.xz;
            float h = max(l.y-instanceMatrix[3].y,1.);
            float fuerza = abs(l.w)/(h*h+dot(d,d));
            if (fuerza>maximo && dot(d,d)>.01) {
              maximo=fuerza;
              eje=normalize(d);
              largo=min(1.13,length(d)/h)*smoothstep(.04,.4,fuerza);
            }
          }
        }
        huella=uv*2.-1.;
        vec2 local=huella*vec2(.62+largo,.54)+vec2(largo*.65,0.);
        origenPie=local;
        transformed.xz = vec2(-.12,.10) + mat2(eje,vec2(-eje.y,eje.x))*local;
      `);
      s.fragmentShader = 'varying vec2 huella, origenPie; uniform float rNoche;\n'+
        s.fragmentShader.replace('#include <opaque_fragment>',`
          float pasos = exp(-dot(origenPie,origenPie)*11.);
          float cola = pow(max(.0,1.-dot(huella,huella)),2.3);
          diffuseColor = vec4(.001,.001,.001,.41*pasos+(.055+.23*rNoche)*cola);
          outgoingLight = diffuseColor.rgb;
          #include <opaque_fragment>
        `);
    };
  });
}

const funciones = /* glsl */`
uniform highp sampler2DShadow rFijo, rMovil;
uniform highp sampler2DShadow rDomo;
uniform float rBaldosa;
uniform sampler2D rDist, rLamparas;
uniform mat4 rMatSol;
uniform vec3 rSol;
uniform float rPasoSol, rFase, rNoche, rAbre;
uniform int rMaxLuces;
#ifdef RLR_REFLEJOS
uniform samplerCube rPatio;
uniform vec3 rCentro;
uniform float rLocal;
#endif
float obstaculo(vec3 p, vec2 uv) {
  vec2 rg = texture(rDist, uv).rg;
  return (p.z - dot(rg,vec2(.99609375,.00390625))) * 300.;
}
float sombraSol(vec3 pos, vec3 n) {
  if (dot(n,rSol)<-.20) return 1.;
  float nl = clamp(dot(n,rSol),.16,1.);
  vec3 p = (rMatSol * vec4(pos+n*(.003 + rPasoSol*(.91-.7*nl)),1.)).xyz;
  float borde = max(abs(p.x-.5),abs(p.y-.5));
  float lejos = 1.;
  if (borde>.455) {
    vec3 q = mat3(rMatSol)*(pos-vec3(14,10,0)+n*.42);
    vec2 st = q.xy*(164./254.);
    float d = max(abs(st.x),abs(st.y));
    float sombra = texture(rDomo, vec3(1.+(st-.5)*rBaldosa,.5+q.z*(300./340.)-.00037));
    lejos = mix(sombra,1.,smoothstep(.438,.495,d));
  }
  if (borde>=.50) return lejos;
  // Corrección del plano receptor en todo el disco de la penumbra.
  vec2 pendiente = (mat3(rMatSol)*n).xy * (164.*164./300.)/nl;
  p.z -= (.004 + rPasoSol*(1.-nl)*.76)/300.;
  float paso = rPasoSol/164.;
  float mov = texture(rMovil,vec3(p.xy,p.z - rPasoSol*(1.3-nl)/300.));
  float f = texture(rFijo,p);
#ifdef RLR_ALTA
  vec4 d4 = vec4(obstaculo(p,p.xy+vec2(.98,1.86)*paso), obstaculo(p,p.xy-vec2(.98,1.86)*paso),
                 obstaculo(p,p.xy+vec2(1.86,-.98)*paso), obstaculo(p,p.xy-vec2(1.86,-.98)*paso));
  float separacion = max(max(d4.x,d4.y),max(d4.z,d4.w));
  if (borde<.455) {
    if (f>.999 && separacion<.01) return mov;
    if (f<.001 && min(min(d4.x,d4.y),min(d4.z,d4.w))>.02) return 0.;
  }
  separacion = max(separacion,obstaculo(p,p.xy));
  float radio = clamp(separacion*.0074/164.,.91*paso,8.*paso);
  float a = 6.2831853*fract(rFase + 52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
  vec2 v = vec2(cos(a),sin(a))*radio;
  for (int i=0;i<5;i++) {
    vec2 d = v*sqrt((float(i)+.5)/5.);
    f += texture(rFijo,p + vec3(d,dot(d,pendiente)));
    v = mat2(-.73737,.67549,-.67549,-.73737)*v;
  }
  f *= .166667;
#else
  vec2 d = vec2(.43,-.43)*paso;
  f = .33333*(f + texture(rFijo,p+vec3(d,dot(d,pendiente))) + texture(rFijo,p-vec3(d,dot(d,pendiente))));
#endif
  return mix(min(mov,f), lejos, smoothstep(.455,.50,borde));
}

vec3 limiteBrillo(vec3 c, float techo) {
  return c / (1. + max(c.r,max(c.g,c.b))/techo);
}
`;

const aplica = /* glsl */`
vec3 rP = cameraPosition + (vec4(geometryPosition,0.) * viewMatrix).xyz;
vec3 rN = (vec4(geometryNormal,0.)*viewMatrix).xyz;
vec3 rV = (vec4(geometryViewDir,0.)*viewMatrix).xyz;
#ifdef FLAT_SHADED
  vec3 rBase = rN;
#else
  vec3 rBase = normalize((vec4(vNormal,0.)*viewMatrix).xyz);
  #ifdef DOUBLE_SIDED
    rBase *= faceDirection;
  #endif
#endif
Campo campo = ambienteLocal(rP,rBase);
vec4 cieloSH = campo.celeste;
vec4 sueloSH = campo.solar;
float vistaCielo = cieloSH.x;
float hc = max(0., vistaCielo*.5 + dot(cieloSH.yzw, rN.xzy));
float hs = max(0., sueloSH.x*.5 + dot(sueloSH.yzw, rN.xzy*vec3(1,1,-1)));
float apertura = smoothstep(.0,.58,vistaCielo);
float libre = clamp(.5+.5*rN.y,0.,1.);
float techo = smoothstep(12.,17.,rP.y-rAbre*34.);
hs = mix(hs,(1.-libre)*.78,techo);
hs *= .12+.88*apertura;
float difuso = clamp(hc,0.,1.);
vec3 rDia = vec3(.219,.263,.325)*difuso + vec3(.27,.233,.189)*hs
          + vec3(.016,.016,.017) + vec3(.045,.044,.042)*sqrt(vistaCielo);
// Interreflexión del aplanado blanco en los salones expuestos.
rDia += vec3(.105,.102,.098)*rAbre*(1.-vistaCielo)*smoothstep(4.,8.,rP.y);
rDia *= 1.6;
vec3 rLuna = vec3(.014,.022,.041)*difuso + vec3(.013,.010,.008)*vistaCielo + vec3(.005);
vec3 rLuz = mix(rDia,rLuna,rNoche);
vec3 rRef = reflect(-rV,rN);
float rAbierto = clamp(vistaCielo + dot(cieloSH.yz,rRef.xz)*1.5,0.,1.);
float rEspec = .025 + .975*mix(rAbierto,vistaCielo,material.roughness);
float rSombra = sombraSol(rP,rBase);
reflectedLight.directDiffuse *= rSombra;
#ifdef USE_CLEARCOAT
  reflectedLight.directSpecular = limiteBrillo(reflectedLight.directSpecular*rSombra, .66);
  clearcoatSpecularDirect = limiteBrillo(clearcoatSpecularDirect*rSombra, .43);
#else
  reflectedLight.directSpecular = limiteBrillo(reflectedLight.directSpecular*rSombra, .97);
#endif
#ifdef USE_ENVMAP
  iblIrradiance += PI * rLuz;
  radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness)*rEspec;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance(geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness)*rEspec;
  #endif
  #ifdef RLR_REFLEJOS
    // Paralaje del estacionamiento, con la fachada girada 4.76 grados.
    vec3 q = vec3(rP.x,rP.y,rP.z-.083*rP.x);
    vec3 v = vec3(rRef.x,rRef.y,rRef.z-.083*rRef.x);
    vec3 borde = max(vec3(-31.,.08,16.45)-q, q-vec3(19.,16.,39.5));
    float w = (1.-smoothstep(.0,4.,max(borde.x,max(borde.y,borde.z))))*rLocal;
    if (w>.0) {
      vec3 t = (mix(vec3(-32.,0.,16.22),vec3(20.,34.,40.),step(vec3(0.),v))-q)/
               (v+vec3(.00001));
      float d = clamp(min(min(t.x,t.z),t.y),1.,35.);
      vec3 corregido = rP-rCentro+rRef*d;
      vec3 ray = mix(normalize(corregido),rRef,smoothstep(12.,34.,d));
      vec3 local = textureLod(rPatio,ray,clamp(6.7*material.roughness,.7,5.4)).rgb;
      local = min(local,vec3(1.8))*(.49+.51*rEspec);
      radiance = mix(radiance,local*1.16,w*.91);
      #ifdef USE_CLEARCOAT
        clearcoatRadiance = mix(clearcoatRadiance,local,w*.85);
      #endif
    }
  #endif
#else
  irradiance += PI * rLuz;
#endif
if (rNoche > .5) {
  ivec2 celda = ivec2(floor(rP.xz/6.)+24.);
  if (all(greaterThanEqual(celda,ivec2(0))) && all(lessThan(celda,ivec2(47)))) {
    for (int i=0; i<rMaxLuces; ++i) {
      vec4 l = texelFetch(rLamparas,ivec2(celda.x*8+i,celda.y),0);
      if (l.w==0.) break;
      vec3 d = l.xyz-rP;
      float d2 = dot(d,d);
      float corte = max(0.,1.-d2/(l.w>80.?676.:l.w<0.?49.:225.));
      vec3 ld = d*inversesqrt(max(.02,d2));
      float pot = abs(l.w)*corte*corte/(.54+d2);
      pot *= smoothstep(-.23,.48,ld.y) * (l.w<0.?1.:(.10+.90*smoothstep(.01,.30,vistaCielo)));
      vec3 tinte = l.w>80.?vec3(.94,.975,1.):l.w<0.?vec3(1,.872,.705):vec3(1.,.69,.394);
      vec3 e = tinte*pot*max(0.,dot(ld,rN));
      // Retorno difuso del piso. La fuente virtual queda debajo del pavimento.
      float alcance = max(1.,l.y+rP.y);
      float rebote = abs(l.w)*corte*(.114-.094*rN.y)/(dot(d.xz,d.xz)+alcance*alcance);
      reflectedLight.directDiffuse += (e+tinte*rebote)*material.diffuseContribution*RECIPROCAL_PI;
      float a2 = max(.013,pow4(material.roughness));
      float h = max(.001,dot(normalize(ld+rV),rN));
      float den = (a2-1.)*h*h+1.;
      reflectedLight.directSpecular += limiteBrillo(e*material.specularColorBlended*(.09*a2/(den*den)),1.6);
    }
  }
}
`;

// Hojas: una sola muestra de sombra, cielo visible, contraluz y faroles.
const hojaAlSol = /* glsl */`
vec3 rP = cameraPosition - (vec4(vViewPosition,0.)*viewMatrix).xyz;
vec3 rN = normalize((vec4(normal,0.)*viewMatrix).xyz);
Campo campo = ambienteLocal(rP,rN);
float ve = campo.celeste.x;
vec3 q = (rMatSol*vec4(rP+rSol*.16,1.)).xyz;
float vis = max(abs(q.x-.5),abs(q.y-.5))<.49 ? texture(rFijo,q) : 1.;
float luz = dot(rN,rSol);
vec3 haciaOjo = normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
float contra = max(0.,-dot(rSol,haciaOjo));
float pasa = max(0.,-luz)*.34 + .26*pow(contra,4.);
vec3 solar = directionalLights[0].color*vis;
reflectedLight.directDiffuse = diffuseColor.rgb*RECIPROCAL_PI*solar*(max(0.,luz)*.9+.06);
vec3 dia = vec3(.26,.305,.36)*clamp(.30+ve*.52+dot(campo.celeste.yzw,rN.xzy)*.5,.2,1.) + vec3(.085,.08,.05);
vec3 luna = vec3(.016,.023,.040)*(.4+ve*.6);
reflectedLight.indirectDiffuse = diffuseColor.rgb*(mix(dia,luna,rNoche) + solar*vec3(1.09,1.,.45)*pasa*RECIPROCAL_PI);
if (rNoche>.5) {
  ivec2 celda = ivec2(floor(rP.xz/6.)+24.);
  if (all(greaterThanEqual(celda,ivec2(0))) && all(lessThan(celda,ivec2(47)))) for (int i=0; i<rMaxLuces; ++i) {
    vec4 l = texelFetch(rLamparas,ivec2(celda.x*8+i,celda.y),0);
    if (l.w<=0.) break;
    vec3 d = l.xyz-rP; float d2 = dot(d,d);
    float corte = max(0.,1.-d2/(l.w>80.?676.:225.));
    vec3 tinte = l.w>80.?vec3(.94,.975,1.):vec3(1.,.69,.394);
    float cara = dot(rN,d*inversesqrt(max(.02,d2)));
    reflectedLight.directDiffuse += diffuseColor.rgb*tinte*(RECIPROCAL_PI*l.w*corte*corte/(2.+d2)*(max(0.,cara)+.28));
  }
}
`;

export function luz(r, es, alta, partes, direccion) {
  const u = {rFase:{value:0}, rNoche:{value:0}, rAbre:{value:0}, rLamparas:{value:null}};
  const actualiza = mapasSol(r,es,alta,partes,direccion,u);
  const cielo = sondas(r,es,alta,partes,direccion,u);
  const luces = [], interior = regletas(partes.pisos[0]);
  const espejos = alta ? reflejos(r,es,partes,u) : null;
  contacto(partes.vida,u);
  u.rMaxLuces = {value:alta?8:4};
  // Encadenar los parches de vegetación, vidrio y materiales de otros módulos.
  const vistos = new WeakSet();
  function prepara(m) {
    if (vistos.has(m) || !m.isMeshStandardMaterial && !m.userData.hoja) return;
    vistos.add(m);
    if (m.userData.hoja) {
      const antes = m.onBeforeCompile;
      m.customProgramCacheKey = () => 'hoja-luz-' + alta;
      m.onBeforeCompile = function(s,q) {
        antes.call(this,s,q); Object.assign(s.uniforms,u);
        s.fragmentShader = (alta?'#define RLR_ALTA\n':'') + '#define RLR_HOJA\n' + muestreo + funciones + s.fragmentShader.replace('hojaAlSol();',hojaAlSol);
      };
      m.needsUpdate = true;
      return;
    }
    const previo = m.onBeforeCompile;
    const local = alta && (m.isMeshPhysicalMaterial || !!m.userData.u);
    const clave = m.customProgramCacheKey() + (local ? '-patio' : '');
    m.customProgramCacheKey = () => clave + '-luz-' + alta;
    m.onBeforeCompile = function(shader, renderer) {
      previo.call(this,shader,renderer);
      Object.assign(shader.uniforms,u);
      shader.fragmentShader = (alta?'#define RLR_ALTA\n':'') + (local?'#define RLR_REFLEJOS\n':'') + muestreo + funciones +
        shader.fragmentShader.replace('#include <lights_fragment_maps>', '{' + aplica + '}');
    };
  }
  // gente y coches crean sus mallas al acercarse: hay que preparar también las que llegan después
  const vivos = [partes.vida, partes.coches].filter(Boolean), hijos = new Map();
  const nuevas = () => { for (const g of vivos) if (hijos.get(g) !== g.children.length) { hijos.set(g,g.children.length); g.traverse(m => { if (m.isMesh) prepara(m.material); }); } };
  es.traverse(m => {
    if (m.isPointLight) m.visible = false;
    if (m.isMesh) Array.isArray(m.material) ? m.material.forEach(prepara) : prepara(m.material);
  });
  return (cambia, moviendo, noche, fase, abre, meta) => {
    nuevas();
    u.rNoche.value = Number(noche); u.rFase.value = fase; u.rAbre.value = abre;
    const k = Number(partes.nuevo.visible);
    interior.mat.emissiveIntensity = noche ? 1.55 : .035;
    if (!luces[k]) luces[k] = luminarias(partes,!k,interior.puntos);
    u.rLamparas.value = luces[k];
    actualiza(moviendo, Math.abs(abre-meta)>.002, meta);
    const pendiente = cielo(meta);
    return espejos?.(cambia,pendiente || Math.abs(abre-meta)>.002) || pendiente;
  };
}
