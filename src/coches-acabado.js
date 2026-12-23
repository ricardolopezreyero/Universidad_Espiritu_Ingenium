// RLR · barniz, cristal y ópticas de los vehículos. Ricardo López Reyero
import * as T from 'three';

const {sin, cos, PI, abs, max, min, sqrt, atan2} = Math;
const lados = [-1,1], tau = PI*2, mezcla = (a,b,k) => a+(b-a)*k;
const K = new T.Color(), V = (x,y,z) => new T.Vector3(x,y,z);

function placas() {
  const cv=document.createElement('canvas');
  cv.width=256; cv.height=2040;
  const x=cv.getContext('2d');
  x.textAlign='center';
  for(let i=0;i<16;i++) {
    x.fillStyle='#eeeeea'; x.fillRect(0,0,256,120);
    x.fillStyle='#b44838'; x.fillRect(0,1,256,7);
    x.fillStyle='#284b6a'; x.fillRect(0,108,256,12);
    x.font='bold 15px Arial'; x.fillText('BAJA CALIFORNIA',128,26);
    x.font='bold 68px Arial'; x.fillStyle='#20262e';
    x.fillText(String.fromCharCode(65+i,67+(7*i)%22,76+i%9)+'-'+(101+47*i)+'-'+(i%9),128,90,239);
    for(const a of [36,220]) x.fillRect(a,18,6,5);
    x.translate(0,120);
  }
  x.fillStyle='#14191a';x.fillRect(0,0,256,120);
  x.font='bold 37px Arial'; x.fillStyle='#ffda7c'; x.fillText('UNIVERSIDAD',128,88,236);
  const tx=new T.CanvasTexture(cv); tx.colorSpace=T.SRGBColorSpace; tx.anisotropy=4;
  return tx;
}

// Horizonte de casas y copas para reflejos rasantes. El resto procede del cielo HDR.
function horizonte() {
  const cv=document.createElement('canvas');
  cv.width=1024; cv.height=192;
  const x=cv.getContext('2d'), grad=x.createLinearGradient(0,0,0,192);
  grad.addColorStop(0,'#7ba0cd');grad.addColorStop(.56,'#e1edfa');
  grad.addColorStop(.71,'#eff5fd');grad.addColorStop(.77,'#433f3a');grad.addColorStop(1,'#89827b');
  x.fillStyle=grad;x.fillRect(0,0,1024,192);
  for(let i=0;i<63;i++) {
    const x0=i*17,y=124-7*sin(i*.64)-14*cos(i*1.8);
    x.fillStyle=['#6c6461','#ae937e','#d9caba','#7f7671'][i%4];
    x.fillRect(x0,y,18,144-y);
    x.fillStyle='#283139'; x.fillRect(x0+4,y+5,9,4);
    if(i%4===1) for(let j=0;j<43;j++) {
      x.fillStyle=j%3?'#273128':'#384533';x.beginPath();
      x.arc(x0+10*sin(5*j+i),117+11*sin(j*1.66)+9*cos(7*i),3+2.7*cos(j*3),0,tau);
      x.fill();
    }
  }
  const tx=new T.CanvasTexture(cv);
  tx.wrapS=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;
  return tx;
}

const datos=`
  varying vec3 vP;
  varying vec3 vLocal;
  varying vec4 vD;
`;
const vert=`
  vColor=vec4(color,1.);
  vD=dato;
  vP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  vLocal=position;
  if(dato.x==1.||dato.x==11.) {
    vec3 k=instanceColor.rgb;
    bool negro=dato.x==11. && fract(dot(k,vec3(27.,34.,15.)))<.69;
    vD.y=vColor.r;
    vColor.rgb*=negro?vec3(.006,.007,.01):k;
    vD.w=float(!negro && abs(k.r-k.b)<.035 && k.r>.18 && k.r<.43);
  }
  if(dato.x==6.) {
    vD.y=.5+position.x*sign(position.z)*3.24;
    vD.z=(1.003+.994*dato.z+floor(16.*fract(dot(instanceColor,vec3(24.,38.,19.)))))/17.;
  }
  if(dato.x==8.) vD.z=dato.z/17.;
`;

const acabado=`
  int id=int(vD.x+.5);
  bool pintura=id==1 || id==11;
  bool ventana=id==3 || id==10;
  bool vidrio=ventana || id==12;
  float grano=0.;
  float roughnessFactor=pintura?.22+vD.w*.124:id==2?.254:vidrio||id==16?.112:
    id==9||id==14?.171:id==4||id==5?.227:id==15?.463:id==17?.386:id==13?.31:.667;
  if(id==6 || id==8) diffuseColor.rgb*=texture2D(placas,vD.yz).rgb;
  if(pintura||id==7) {
    vec3 p=fract(vLocal*vec3(299.,313.,297.));
    p+=dot(p,p.yzx+33.33);
    grano=(fract((p.x+p.y)*p.z)-.5)*(1.-smoothstep(1.,6.,vViewPosition.z));
    if(pintura) {
      float polvo=1.-smoothstep(.05,.525,vLocal.y);
      roughnessFactor+=polvo*.079+grano*.047;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.129,.108),polvo*.038);
    } else {
      float radio=length(vLocal.yz);
      float rayas=abs(fract(vLocal.x*7.25+.5)-.5);
      float ang=atan(vLocal.y,vLocal.z)*.159155;
      float ranura=abs(fract(ang*56.+abs(vLocal.x)*2.4)-.5);
      float relieve=.45*(1.-smoothstep(.052,.108,rayas))+.28*(1.-smoothstep(.036,.094,ranura));
      float costado=sin(315.*radio);
      diffuseColor.rgb*=mix(1.+costado*.085,1.-relieve,smoothstep(.922,.953,radio));
      roughnessFactor-=.048*costado;
    }
    diffuseColor.rgb*=1.+grano*.074;
  }
  if(id==13) {
    vec2 p=vLocal.xy*vec2(29.,47.);
    vec2 h=vec2(1.,1.73205);
    vec2 a=mod(p,h)-.5*h,b=mod(p+.5*h,h)-.5*h;
    vec2 w=dot(a,a)<dot(b,b)?a:b;
    float r=max(abs(w.x),dot(abs(w),vec2(.5,.866025)));
    float t=.001+.43*fwidth(r);
    float filo=smoothstep(.371-t,.419+t,r);
    diffuseColor.rgb*=.16+filo*(1.63+1.35*w.y);
    roughnessFactor=mix(.83,.242,filo);
  }
  if(id==15) {
    float r=length(vLocal.yz);
    float a=atan(vLocal.y,vLocal.z)*3.8197186;
    float hoyo=length(fract(vec2(a+r*3.,r*16.))-.5);
    diffuseColor.rgb*=(.833+.109*sin(r*663.))*(1.-.65*step(hoyo,.12));
  }
`;

const estudio=`
  float h=d.y;
  vec3 r=mix(vec3(.114,.125,.146),vec3(.66,.694,.76),(1.-smoothstep(-.82,-.12,h)));
  r=mix(r,vec3(.031,.037,.049),smoothstep(-.144,-.029,h));
  r=mix(r,vec3(.55,.615,.7),smoothstep(.033,.536,h));
  float caja=smoothstep(.07,.115,h)*smoothstep(-.414,-.365,-h);
  float marco=abs(fract(atan(d.x,d.z)*.477465+.17)-.5);
  r+=vec3(.875,.915,.96)*caja*smoothstep(.06,.084,marco);
  r+=vec3(2.)*smoothstep(.72,.76,h)*smoothstep(.14,.22,abs(d.z));
  r+=vec3(1.24)*smoothstep(.956,.97,dot(d,normalize(vec3(-.8,.07,-.326))));
  return r;
`;

const exterior=`
  vec2 uvCielo=vec2(atan(d.x,d.z)*.159155,.251+.748*d.y);
  vec3 reflejo=textureLod(paisaje,uvCielo,nivel).rgb;
  reflejo*=mix(.428,1.64,smoothstep(-.27,.63,d.y));
  float muro=(17.5+.083*vP.x-vP.z)/(d.z-.083*d.x);
  vec3 pos=vP+d*muro;
  if(muro>0. && pos.x>-28. && pos.x<18. && pos.y>0. && pos.y<15.) {
    vec2 uv=fract(pos.xy/vec2(1.42,3.7));
    float linea=smoothstep(.011,.048,min(uv.x,1.-uv.x));
    float entrepiso=smoothstep(.303,.443,abs(uv.y-.52));
    reflejo=pos.y<3.7?vec3(.061,.055,.05):
      mix(vec3(.091,.172,.263)*(.414+.586*linea),vec3(.655,.65,.642),entrepiso);
  }
  // bajo el edificio no hay cielo que reflejar, solo la luz de la salida
  if(vP.y<4. && vP.x>-29. && vP.x<18.5 && vP.z<17.1+.083*vP.x && vP.z>-20.)
    reflejo*=.07+.42*smoothstep(.25,.95,d.z)*smoothstep(-.12,.1,d.y);
  return reflejo*(1.-.947*oscuro);
`;

const luz=`
  if(pintura||vidrio||id==2||id==9||id==14||id==16) {
    vec3 ojo=normalize(vViewPosition);
    vec3 d=inverseTransformDirection(reflect(-ojo,normal),viewMatrix);
    float f=pow(1.-clamp(dot(ojo,normal),0.,1.),4.);
    vec3 r=refleja(d,vidrio?.69:id==2?2.36:1.53);
    if(vidrio) {
      float privacidad=float(id!=3);
      outgoingLight=gl_FrontFacing?
        min(outgoingLight*.149,vec3(.091))+r*(.088+.357*f)+vec3(.003,.006,.011)*(1.-oscuro)
        :vec3(.012,.017,.024)*(1.-.89*oscuro);
      diffuseColor.a=gl_FrontFacing?min(.98,.623+.208*privacidad+f*.365):.69;
      if(ventana) {
        vec2 sello=abs(vD.yz-.5);
        if(abs(vLocal.x)<.4) sello.x=0.;
        outgoingLight*=1.-.316*smoothstep(.477,.5,max(sello.x,sello.y));
        if(vLocal.z< -1.5 && abs(vLocal.x)<.733) {
          float raya=abs(fract(vD.z*11.)-.5);
          outgoingLight*=.913+.087*smoothstep(.002,.04,raya);
        }
      }
    } else if(id==16) outgoingLight=r*.69;
    else {
      float capa=id==2?.194:id==9?.069:id==14?.029:.058;
      if(pintura) capa*=1.-vD.w*.42;
      outgoingLight+=r*(capa+.449*f);
    }
  }
  if(pintura) outgoingLight*=.016+.984*smoothstep(.12,.83,vD.y);
  if(id==9) outgoingLight*=.485;
  if(id==15) outgoingLight*=.496;
  if(id==8) outgoingLight=diffuseColor.rgb*(1.1+oscuro*.73);
  if(id==4||id==5) outgoingLight+=diffuseColor.rgb*(id==4?1.33+oscuro*4.1:.607+oscuro*2.2);
  #include <opaque_fragment>
`;

export function acabados(vitrina) {
  const oscuro={value:0},atlas={value:placas()},paisaje={value:vitrina?null:horizonte()};
  function material(transparente) {
    const m=new T.MeshStandardMaterial({vertexColors:true,transparent:transparente,
      depthWrite:!transparente,side:transparente?T.DoubleSide:T.FrontSide});
    m.forceSinglePass=true;
    m.onBeforeCompile=sh=>{
      Object.assign(sh.uniforms,{oscuro,placas:atlas,paisaje});
      sh.vertexShader=datos+'attribute vec4 dato;\n'+sh.vertexShader.replace('#include <color_vertex>',vert);
      sh.fragmentShader=datos+`uniform float oscuro; uniform sampler2D placas,paisaje;
        vec3 refleja(vec3 d,float nivel){${vitrina?estudio:exterior}}\n`+sh.fragmentShader
        .replace('#include <roughnessmap_fragment>',acabado)
        .replace('#include <metalnessmap_fragment>',
          'float metalnessFactor=pintura?.39:id==2||id==15?.753:vidrio?.138:id==9?.34:.012;')
        .replace('#include <opaque_fragment>',luz);
    };
    m.customProgramCacheKey=()=> 'carroceria'+vitrina;
    return m;
  }
  return {oscuro,metal:material(false),cristal:material(true)};
}
