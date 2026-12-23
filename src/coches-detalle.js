// RLR · facias, ópticas, molduras y herrajes. Ricardo López Reyero
import {P,plata,titanio,negro,led,rojo,piano,panal,rubi,grafito,junta,espejo,placa,
  lados,lista,mezcla as mix,tau,curva} from './coches-malla.js';
const {abs,sin,cos,min,max,PI,sign}=Math;
const oscuro=[17,0x393d42], lente=[9,0x25303e], catadioptrico=[14,0xb10711];

export function frentes(q) {
  const {f,n,medio,fino,alto,bus,pickup,grande,sedan,suv,hatch,cupe,van,w,piso,cara}=q;
  for(const s of lados) {
    const frente=s>0;
    // Coordenadas locales de la facia. Las piezas regresan por el canto hasta la chapa.
    const perfil=(c,filas,d=.008,nx=n(12,6,4),canto=false)=>{
      if(fino&&filas.at(-1)[0]-filas[0][0]>.091) {
        const refina=[filas[0]];
        for(let j=1;j<filas.length;j++) {
          const a=filas[j-1],b=filas[j];
          for(const v of [.082,.123,.14,.21,.327,.416,.45,.55,.638,.708,.787,.83,.913]) {
            if(v>a[0]+.006&&v<b[0]-.006) refina.push([v,curva([a,b],v),curva([a,b],v,2)]);
          }
          refina.push(b);
        }
        filas=refina;
      }
      const p=(u,j,o=0)=>{
        const [v,izq,der]=filas[j];
        return cara(s,mix(izq,der,u),v,d+o);
      };
      const m=filas.length-1;
      f.paño(c,nx,m,(u,v,i,j)=>p(u,j),!frente);
      if(canto&&fino) {
        for(const h of [0,1]) {
          f.red(oscuro,nx,1,(u,v)=>p(u,h*m,-v*(d+.004)),!!h===frente);
          if(h||filas[0][1]!==0)
            f.red(piano,m,1,(u,v,i)=>p(h,i,-v*(d+.004)),!!h!==frente);
        }
      }
    };
    const cinta=(c,a,b,h0,h1,e0,e1,d=.016,nx=n(9,4,3),deforma=t=>0)=>{
      f.paño(c,nx,1,(u,v)=>cara(s,mix(a,b,u),mix(h0,h1,u)+mix(e0,e1,u)*v+deforma(u),d),!frente);
    };
    const tira=(c,a,b,h,e,d,nx)=>cinta(c,a,b,h,h,e,e,d,nx);
    const juego={...q,s,cinta,tira,perfil};
    if(frente && hatch) compacto(juego);
    else if(frente) {
      const entera=suv||van||bus;
      const principal=alto||sedan;
      const rebaje=alto?.827:sedan?.736:cupe?.563:.413;
      if(medio) {
        const borde=alto?.647:sedan?.701:.572;
        const pasos=alto||sedan?
          [[.167,0,borde-.121],[.196,0,borde-.077],[.357,0,borde],[rebaje-.054,0,borde-.034],[rebaje,0,borde-.102]]:
          [[.079,0,.662],[.143,0,.637],[.29,0,.55],[rebaje-.026,0,.501],[rebaje,0,.438]];
        perfil(piano,pasos,.011,n(12,6),true);
        perfil(panal,pasos.map(([y,l,r],i)=>[y+(i===0?.024:i===4?-.022:0),l,r-.024]),.014,n(12,6));
        if(fino) {
          const base=principal?.161:.09;
          cinta(titanio,0,principal?.59:.596,base,base-.012,.012,.014,.021);
          if(!principal) for(const y of [.154,.232,.302]) tira(oscuro,0,.534-y*.22,y,.008,.023);
          if(alto)for(const y of [.367,.622,.719]) tira(oscuro,0,.594,y,.014,.021);
          const h=alto?.621:sedan?.619:.268;
          perfil(junta,[[h-.041,0,.059],[h+.046,0,.059]],.026,3,true);
          tira(lente,0,.048,h-.034,.063,.03,2);
          tira(piano,0,.578,.973,.007,.004,12);
        }
        // Tomas verticales y módulos de proyección detrás del vidrio ahumado.
        const hueco=[[.119,.657,.897],[.251,.607,.926],[.424,.656,.936],
          [.653,.691,.939],[.771,.696,.916],[.798,.744,.898]];
        perfil(piano,hueco,.012,n(7,3),true);
        perfil(negro,[[.204,.707,.798],[.377,.693,.874],[.621,.711,.891],
          [.751,.729,.871]],.015,n(6,3));
        if(fino) {
          perfil(oscuro,[[.184,.702,.727],[.463,.703,.714],[.748,.716,.735]],.021,2);
          perfil(lente,[[.522,.731,.862],[.551,.716,.891],[.743,.729,.883],
            [.764,.74,.869]],.022,7,true);
          for(const y of [.553,.662]) {
            perfil(junta,[[y-.015,.735,.874],[y+.062,.736,.867]],.025,5);
            cinta(titanio,.746,.863,y-.01,y-.006,.011,.009,.028,6);
            for(const k of [.768,.832]) {
              const lente=(t,r,o)=>cara(s,k+.022*r*cos(t),y+.026+.031*r*sin(t),.029+o);
              f.paño(titanio,10,2,(u,v,i,j)=>lente(u*tau,[1.07,.85,.66][j],[-.003,.006,.001][j]),false,true);
              f.paño([2,0x97aaba],10,2,(u,v)=>lente(u*tau,.74*(1-v),.002+.005*sin(v*1.57)),false,true);
              tira(led,k-.014,k+.012,y+.026,.009,.037,2);
            }
          }
          perfil(piano,[[.046,0,.856],[.089,0,.91],[.127,0,.905]],.022,19,true);
          perfil(P,[[.086,.619,.776],[.121,.639,.753],[.184,.674,.71],[.42,.701,.715]],.025,6,true);
          perfil(piano,[[.126,.738,.846],[.184,.795,.865],[.331,.823,.869],[.47,.827,.892]],.029,5);
          cinta(titanio,0,.871,.061,.069,.014,.011,.031,17,u=>.021*u**6);
        }
      } else {
        perfil(piano,[[.055,0,.781],[rebaje,0,.503]],.058,4);
        perfil(piano,[[.184,.654,.874],[.755,.698,.912]],.044,2);
      }
      const a=entera?0:alto?.492:sedan?.381:.331;
      const y=bus?.832:hatch?.839:alto?.854:.869;
      const d=n(.014,.027,.055);
      if(medio) {
        cinta(piano,a,.977,y-.017,y-.061,.062,.121,d,n(22,10),u=>.009*sin(u*PI));
        cinta(lente,max(.413,a),.957,y-.038,y-.052,.094,.102,d+.004,n(13,5));
      }
      if(entera) cinta(led,0,.432,y+.016,y+.023,.013,.015,d+.009);
      cinta(led,max(.427,a),.946,y+.023,y+.013,.019,.018,d+.012,n(15,7,4),
        u=>.009*sin(PI*u));
      if(fino) {
        const arranque=alto?.541:.446;
        for(let j=0;j<(alto?5:6);j++) {
          const k=arranque+j*.051;
          perfil(led,[[y-.012-.004*j,k,k+.034],[y+.001,k+.015,k+.049]],d+.012,2);
        }
        cinta(titanio,.742,.945,y-.025,y-.021,.007,.004,d+.011,8);
        perfil([2,0xff9221],[[y-.028,.868,.94],[y-.014,.876,.935]],d+.014,4);
        if(!entera)cinta(titanio,.08,a,y+.006,y+.006,.008,.008,d+.013);
      }
    } else {
      // Portón en dos planos, cinta continua y guía exterior estriada.
      const d=n(.014,.027,.055), y=pickup?.748:grande?.816:sedan?.849:hatch?.808:.858;
      if(medio) {
        cinta(piano,0,.984,y-.027,y-.068,.076,.131,d,n(24,11));
        cinta(rubi,0,.967,y-.018,y-.049,.053,.099,d+.006,n(22,10));
      }
      cinta(rojo,0,.96,y+.012,y+.016,.014,.021,d+.014,n(23,10,6));
      if(hatch) {
        perfil(piano,[[.58,.766,.798],[.648,.721,.896],[y-.032,.571,.934],[y+.053,.646,.962]],d+.008,n(9,5,2));
        cinta(rojo,.62,.953,y+.003,y+.021,.023,.018,d+.022,n(10,5,3));
        perfil(rojo,[[.639,.791,.828],[.718,.857,.89],[y+.018,.921,.961]],d+.025,n(3,2,1));
        if(fino)for(let i=0;i<5;i++) {
          const k=.652+.046*i;
          perfil(catadioptrico,[[.722,k-.013,k+.018],[.788,k,k+.031]],d+.019,2);
        }
      } else cinta(rojo,.474,.926,y+.003,y-.032,.006,.016,d+.016,n(12,6,4));
      if(fino) {
        if(!hatch) for(let i=0;i<12;i++) {
          const h=.554+.029*i;
          perfil(catadioptrico,[[y-.005-.031*(i/12),h,h+.012],[y+.012,h+.015,h+.028]],d+.015,2);
        }
        if(!hatch)cinta([2,0x777678],.617,.745,y-.025,y-.04,.011,.01,d+.016,3);
        cinta(piano,0,.697,y-.059,y-.071,.011,.006,d-.007,13);
        for(const lateral of [true,false]) {
          if(lateral) perfil(junta,[[.436,.572,.577],[.457,.652,.658],[.537,.715,.721],
            [y-.031,.767,.773]],.008,1);
          else cinta(junta,0,.574,.436,.435,.006,.006,.009);
        }
        tira(piano,0,.061,.711,.024,.014,2);
      }
      if(medio) {
        perfil(grafito,[[.076,0,.968],[.208,0,.945],[.299,0,.757],[.31,0,.617]],.01,n(15,7),true);
        perfil(piano,[[.071,0,.744],[.154,0,.623],[.251,0,.521]],.013,n(10,5));
        cinta(catadioptrico,.623,.902,.302,.24,.024,.022,n(.021,.044),n(7,4));
        if(fino) {
          cinta(titanio,0,.615,.146,.132,.018,.022,.024);
          for(const h of [.096,.269,.456]) {
            perfil([17,0x22242a],[[.035,h,h+.025],[.148,h+.021,h+.044]],.032,2,true);
          }
        }
      }
    }
    if(medio) {
      const v=frente?hatch?.312:alto?.35:sedan?.343:.447:pickup?.277:.583;
      const [,y,z]=cara(s,0,v);
      const Z=z+s*(frente?.037:.024);
      f.caja(negro,.082,y,Z,.164,.167,.036);
      f.red(placa,1,1,(a,b)=>[.153*a,y+.15*(b-.5),Z+s*.019],!frente);
    }
  }
}

export function detalles({f,n,fino,bus,van,w,D,delan,central,tras,cintura,costado}) {
  if(fino&&!bus) {
    for(const z of [central+.219,tras+.307]) {
      const h=van?.733:.718;
      const mango=(c,a,b,e,d)=>{
        f.paño(c,7,2,(u,v)=>{
          const t=(u-.5)*2;
          const v0=h+(v-.5)*e*(1-.36*t**6)+a;
          return costado(z+b*t,v0,d+.0015*sin(v*PI));
        },true);
      };
      mango(junta,0,.106,.037,.004);
      mango(P,.002,.098,.026,.006);
      mango(titanio,-.009,.093,.006,.008);
    }
  }
  const z=bus?D-.207:D-.296, y=cintura(z)+(bus?.56:.086);
  const x=w+(bus?.178:.111);
  f.tubo(piano,[costado(z+.063,.964,-.022),[w-.009,y-.067,z+.032],[x-.039,y-.017,z-.013]],
    [.039,.023,.031],n(7,4));
  // Espejo de dos tonos, ceñido al marco y girado hacia el conductor.
  const r=bus?.111:.122,h=bus?.202:.058;
  const exp=t=>sign(t)*abs(t)**.696;
  const p=(a,k,v)=>{
    const u=k*exp(cos(a));
    return [x+r*u,y+h*k*exp(sin(a))+.009*u,z+v-.043*u];
  };
  const cuerpo=(c,a,l)=>f.paño(c,n(10,5),4,(u,v,i,j)=>
    p(a+l*u,[1,1.038,.974,.733,.001][j],[-.029,.026,.071,.101,.12][j]));
  cuerpo(P,0,PI); cuerpo(piano,PI,PI);
  f.paño(piano,n(20,10),2,(u,v,i,j)=>p(tau*u,[1,.986,0][j],[-.029,-.044,-.044][j]),true,true);
  f.paño(espejo,n(20,10),1,(u,v)=>p(tau*u,.872*v,-.047));
  if(fino) f.paño(plata,7,1,(u,v)=>p(.026+u*1.587,1.036,.026+.017*v));
}

// Frente corto del compacto. La esquina del DRL continúa en una entrada de aire.
function compacto({f,n,medio,fino,tira,cinta,perfil,cara}) {
  const d=n(.012,.025,.056);
  perfil(piano,[[.043,0,.706],[.126,0,.744],[.281,0,.646],[.378,0,.447]],d,n(13,6,4),true);
  if(medio) {
    perfil(panal,[[.118,0,.628],[.234,0,.571],[.292,0,.47]],d+.006,n(9,6));
    cinta(titanio,0,.837,.055,.079,.02,.011,d+.011,n(15,7),u=>.029*u**6);
    if(fino) {
      for(const y of [.146,.212]) tira(oscuro,0,.544,y,.012,.023,7);
      tira(lente,0,.076,.353,.061,.019,2);
      tira(piano,0,.61,.956,.007,.009,14);
    }
  }
  perfil(piano,[[.165,.706,.769],[.405,.811,.904],[.638,.809,.944],[.712,.779,.94]],d,n(6,3,2));
  perfil(piano,[[.639,.567,.882],[.688,.487,.942],[.829,.359,.973],[.91,.531,.937]],d,n(15,8,4),true);
  cinta(piano,0,.571,.835,.828,.046,.06,d+.005);
  cinta(led,0,.477,.856,.856,.012,.019,d+.012);
  cinta(led,.473,.948,.856,.843,.023,.027,d+.016,n(15,7,4),u=>.018*sin(u*PI));
  perfil(led,[[.523,.852,.876],[.709,.893,.931],[.868,.914,.948]],d+.019,3);
  if(medio) {
    for(let i=0;i<3;i++) {
      const k=.563+.103*i;
      perfil(lente,[[.68,k+.015,k+.095],[.794,k,k+.094]],d+.009,4);
      cinta(titanio,k+.013,k+.084,.712,.71,.032,.038,d+.014,4);
      cinta(led,k+.023,k+.076,.738,.738,.014,.018,d+.019,4);
    }
    if(fino) {
      perfil(oscuro,[[.224,.748,.777],[.439,.841,.862],[.588,.855,.874]],d+.013,3);
      for(let i=0;i<3;i++)cinta(titanio,.775,.875,.334+i*.071,.355+i*.071,.009,.009,d+.009,4);
    }
  }
}
