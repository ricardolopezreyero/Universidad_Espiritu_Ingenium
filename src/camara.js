// RLR · oclusión de contacto, integración temporal y revelado. Ricardo López Reyero
import * as T from 'three';

const comun = /* glsl */`
varying vec2 uvC;
uniform sampler2D fondo, toma, cerca, halo;
uniform vec2 px, apertura;
uniform vec3 haciaSol;
uniform float fase, noche, peso;
uniform vec2 rango;
float zCam(vec2 uv) {
  return rango.x / (texture2D(fondo,uv).x+rango.y);
}
vec3 ojo(vec2 uv) {
  return vec3((uv*2.-1.)*apertura, -1.) * zCam(uv);
}`;

const oclusion = /* glsl */`
vec2 origen;
vec3 tangente(vec3 p, vec2 paso){
  vec3 a = ojo(origen+paso)-p, b = p-ojo(origen-paso);
  return abs(a.z)<abs(b.z)?a:b;
}
void main(){
  // Tomar los tres puntos en centros de texel, incluso con resolución impar.
  origen = (2.*floor(gl_FragCoord.xy)+.5)*px;
  vec3 p = ojo(origen);
  float z = -p.z;
  if (z>220.) {gl_FragColor=vec4(1.,z,0.,1.);return;}
  vec3 n = normalize(cross(tangente(p,vec2(px.x,0.)),tangente(p,vec2(0.,px.y))));
  float paso = 2.*apertura.y*px.y*z;
  float radio = clamp(z*.038,.29,1.2);
  float h = fract(fase + 52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
  float a = h*6.28318;
  vec2 dir = vec2(cos(a),sin(a));
  float ao = 0.;
  for(int i=0;i<5;i++){
    float hor = 0.;
    for(int j=0;j<3;j++) {
      float t = (float(j)+.5+.42*fract(h*5.))*.33333;
      vec2 d = dir * (1.6+t*t*radio/paso);
      vec3 rep = ojo(origen+floor(d+.5)*px)-p;
      float d2 = max(dot(rep,rep),.000002);
      float ang = (dot(rep,n)-.48*paso)*inversesqrt(d2);
      hor = max(hor,(ang-.07)*max(0.,1.-d2/(radio*radio)));
    }
    ao += hor;
    dir = mat2(.309017,.951057,-.951057,.309017)*dir;
  }
  // Un rayo solar corto recupera las uniones menores que un texel de sombra.
  float contacto = 0.;
  float ns = dot(n,haciaSol);
  if(ns>.16 && z<45. && noche<.5){
    for(int k=0;k<7;k++){
      float t = (float(k)+.6+.42*h)/7.;
      vec3 q = p+haciaSol*(.006+paso*1.4+t*t*min(.48, .04*z));
      vec2 uv = .5-.5*q.xy/(q.z*apertura);
      float dc = -q.z-zCam(uv);
      float grosor = .022+t*.11;
      if(dc>max(.004,1.6*paso) && dc<grosor && all(lessThan(abs(uv-.5),vec2(.5))))
        contacto = max(contacto, (1.-t*.56)*smoothstep(.16,.45,ns));
    }
  }
  gl_FragColor = vec4(max(.30, 1.-ao*.243)*(1.-.38*contacto), z, 0., 1.);
}`;

const resplandor = /* glsl */`
vec3 luces(vec2 d) {
  vec3 c = texture2D(toma,uvC+px*d).rgb;
  float l = dot(c,vec3(.24,.67,.09));
  return min(c,vec3(6.)) * smoothstep(mix(1.55,.72,noche),mix(3.,1.9,noche),l);
}
void main(){
  gl_FragColor = vec4((luces(vec2(-1,-1))+luces(vec2(-1,1))+
    luces(vec2(1,-1))+luces(vec2(1,1)))*.25,1.);
}`;

const expone = /* glsl */`
float contacto(){
#ifdef CONTACTO
  float z = zCam(uvC);
  vec2 medida = vec2(textureSize(cerca,0));
  vec2 pos = uvC*medida-.5;
  vec2 f = fract(pos);
  vec2 suma = vec2(.007);
  for(int i=0;i<4;i++){
    vec2 d = vec2(i%2,i/2);
    vec2 q = texture2D(cerca,(floor(pos)+.5+d)/medida).rg;
    vec2 t = 1.-abs(f-d);
    float k = (q.g-z)/(.015+.006*z);
    suma += vec2(q.r,1.) * ((.085+t.x*t.y)/(1.+k*k));
  }
  return suma.x/suma.y;
#else
  return 1.;
#endif
}
vec3 expuesta(){
  vec3 color = texture2D(toma,uvC).rgb;
#ifndef CONTACTO
  // Antialias de borde para celular, sin otro destino a pantalla completa.
  vec3 a = texture2D(toma,uvC+vec2(-px.x,0)).rgb;
  vec3 b = texture2D(toma,uvC+vec2( px.x,0)).rgb;
  vec3 c = texture2D(toma,uvC+vec2(0,-px.y)).rgb;
  vec3 d = texture2D(toma,uvC+vec2(0, px.y)).rgb;
  vec2 grad = vec2(a.g-b.g,c.g-d.g);
  if(dot(grad,grad)>.0035) {
    vec2 t = normalize(vec2(grad.y,-grad.x))*px*.74;
    vec3 v = texture2D(toma,uvC+t).rgb+texture2D(toma,uvC-t).rgb;
    color = mix(color,.5*v,.62);
  }
#endif
  return color * contacto();
}
`;

const revela = /* glsl */`
float grano(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*.1031);
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec3 pelicula(vec3 x) {
  return (x*(2.4*x+.52))/(x*(2.4*x+.72)+.52);
}
void main(){
  vec3 c = expuesta();
  if (noche>.5) {
    vec3 b = texture2D(halo,uvC).rgb*.20;
    for (int i=0; i<8; ++i) {
      float a = float(i)*2.399963;
      b += .1*texture2D(halo, uvC+vec2(cos(a),sin(a))*(2.+float(i)*1.92)*px).rgb;
    }
    c += b*.125;
  }
  vec2 q = (uvC-.5)*2.;
  float r2 = dot(q,q);
  c *= mix(.948,1.78,noche)*(1.-.055*smoothstep(.07,1.9,r2));
  if(noche>.5) c = min(c,vec3(.85))+log(1.+max(c-.85,vec3(0.)));
  c = max(vec3(0),c-.0019);
  float y = dot(c,vec3(.213,.715,.072));
  c = mix(pelicula(c), c*(pelicula(vec3(y)).x/max(.0001,y)), .13);
  c = sRGBTransferOETF(vec4(c,1.)).rgb;
  c += (grano(floor(gl_FragCoord.xy))-.5)*mix(.006,.008,noche);
  gl_FragColor = vec4(clamp(c,0.,1.),1.);
}`;

function halton(i, b) {
  let q=0, k=1;
  while (i>0) { k/=b; q+=k*(i%b); i=Math.floor(i/b); }
  return q;
}

export function camara(r,es,cam,alta,direccion) {
  const gl = r.getContext(), flotante = r.extensions.has('EXT_color_buffer_float');
  const hdr = flotante || r.extensions.has('EXT_color_buffer_half_float');
  const rt = (op={}) => new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:false,...op});
  const compacto = flotante && (!alta || (gl.getInternalformatParameter(gl.RENDERBUFFER,gl.R11F_G11F_B10F,gl.SAMPLES)||[]).includes(4));
  const foto = rt({samples:alta?4:0,depthBuffer:true,depthTexture:alta?new T.DepthTexture(1,1):null,
    ...(compacto ? {format:T.RGBFormat,type:T.UnsignedInt101111Type} : {})});
  const cerca = rt({format:T.RGFormat}), halo = rt(), media = rt();
  const u = {
    fondo:{value:foto.depthTexture}, toma:{value:foto.texture}, cerca:{value:cerca.texture},
    px:{value:new T.Vector2()}, apertura:{value:new T.Vector2()}, rango:{value:new T.Vector2()},
    haciaSol:{value:new T.Vector3()}, fase:{value:0}, noche:{value:0}, peso:{value:1},
    halo:{value:halo.texture}
  };
  const plano = new T.Mesh(new T.PlaneGeometry(2,2));
  plano.frustumCulled = false;
  const pase = (codigo,op={}) => new T.ShaderMaterial({
    vertexShader:'varying vec2 uvC;void main(){uvC=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: comun + codigo, uniforms:u, depthWrite:false, depthTest:false,
    toneMapped:false, ...op
  });
  const def = alta ? {CONTACTO:1} : {};
  const ao = pase(oclusion), difusion = pase(resplandor);
  const final = pase(expone+revela, {defines:def});
  const acumula = pase(expone+'void main(){gl_FragColor=vec4(expuesta(),peso);}',{
    defines:def, transparent:true, blending:T.CustomBlending,
    blendSrc:T.SrcAlphaFactor, blendDst:T.OneMinusSrcAlphaFactor
  });
  const integrada = pase('vec3 expuesta(){return texture2D(toma,uvC).rgb;}'+revela);
  const tamano = new T.Vector2(), pv = new T.Matrix4(), anterior = new T.Matrix4();
  const muestras = alta?24:8;
  let i=0;
  function tam() {
    const {x:w,y:h} = r.getDrawingBufferSize(tamano);
    if (w<1 || h<1) return;
    foto.setSize(w,h);
    if (alta) cerca.setSize(Math.ceil(w/2),Math.ceil(h/2));
    halo.setSize(Math.ceil(w/4),Math.ceil(h/4));
    media.setSize(w,h); u.px.value.set(1/w,1/h);
    i=0;
  }
  function pasePlano(material, rt) {
    plano.material = material;
    r.setRenderTarget(rt);
    r.render(plano,cam);
  }
  function render(quieta,noche,cambio) {
    const ma = cam.projectionMatrix, e = ma.elements;
    pv.multiplyMatrices(ma,cam.matrixWorldInverse);
    const seMovio = pv.elements.some((v,k)=>Math.abs(v-anterior.elements[k])>1.e-7);
    if (!quieta || cambio || seMovio) i=0;
    if (!i) anterior.copy(pv);
    u.noche.value = Number(noche);
    u.peso.value = 1/(i+1);
    u.fase.value = i*.61803399;
    u.haciaSol.value.copy(direccion).transformDirection(cam.matrixWorldInverse);
    u.rango.value.set(e[14]*.5,(e[10]-1)*.5);
    u.apertura.value.set(1/e[0],1/e[5]);
    const x=e[8], y=e[9];
    if (i>0) {
      e[8] += (halton(i,2)-.5)*2/tamano.x;
      e[9] += (halton(i,3)-.5)*2/tamano.y;
      cam.projectionMatrixInverse.copy(ma).invert();
    }
    r.setRenderTarget(foto);
    r.clear();
    r.render(es,cam);
    if (i>0) {
      e[8]=x; e[9]=y;
      cam.projectionMatrixInverse.copy(ma).invert();
    }
    u.toma.value = foto.texture;
    if (alta) pasePlano(ao,cerca);
    if (quieta) {
      pasePlano(acumula,media);
      u.toma.value = media.texture;
      i = Math.min(muestras,i+1);
    }
    if (noche) pasePlano(difusion,halo);
    pasePlano(quieta ? integrada : final,null);
    return quieta && i < muestras;
  }
  function compila() {
    // Lanzar juntos los enlaces de los programas con el destino HDR activo.
    const previo = r.getRenderTarget();
    r.setRenderTarget(foto);
    r.compile(es,cam);
    r.setRenderTarget(previo);
  }
  return {tam,render,compila, fase:()=>i*.61803399};
}
