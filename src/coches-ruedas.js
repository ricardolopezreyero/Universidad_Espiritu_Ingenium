// RLR · neumáticos, frenos y rines de corte diamantado. Ricardo López Reyero
import {Piel, plata, titanio, piano, disco, goma, negro, junta, tau, mezcla as lerp} from './coches-malla.js';
const {sin,cos,PI}=Math;

// Radios en unidades de neumático. La cara exterior apunta hacia +x.
export function rueda(nivel,tipo) {
  const llanta=new Piel(), cerca=nivel===2, medio=nivel===1;
  const punto=(a,r,x,l=1)=>[x,r*cos(tau*a),r*sin(tau*a),l];
  const vuelta=(c,perfil,n=cerca?44:medio?20:12)=>{
    llanta.paño(c,n,perfil.length-1,(u,v,i,j)=>punto(u,...perfil[j]),false,true);
  };
  if(!nivel) {
    vuelta(negro,[[0,-.28],[1,-.25],[1,.32],[.685,.33]]);
    vuelta([2,0x777b80],[[.685,.33],[0,.34]]);
    return llanta.geo();
  }
  const aero=tipo===2, todo=tipo===3, bus=tipo===5;
  const r=bus?.595:todo?.659:tipo===1?.77:.72;
  const radios=[5,9,5,6,7,8][tipo];
  const pavon=[2,0x35383e], lloro=[2,0x0f1217];
  if(cerca) {
    vuelta(goma,[[0,-.33,.22],[.875,-.32,.3],[.968,-.278,.55],[.997,-.23,.7],
      [1,-.19,.76],[1,.206,.8],[.99,.253,.86],[.953,.3,.94],[.908,.327],
      [(r+.91)*.5,.343],[r+.037,.337,.92],[r,.318,.71]]);
    vuelta(lloro,[[r+.004,.31],[r+.009,.33],[r-.019,.344],[r-.054,.331],
      [r-.056,-.11,.28],[0,-.136,.07]]);
    vuelta(plata,[[r-.006,.339],[r-.012,.344],[r-.024,.344]]);
    vuelta(disco,[[.551,.083,.48],[.556,.134,.58],[.534,.146,.76],
      [.269,.146,.66],[.22,.16,.41],[0,.16,.27]],30);
    llanta.ovo([2,tipo===4?0x8c2a1b:0x47484b],.163,.012,-.45,.068,.222,.091,10,5);
    llanta.caja([2,0x828286],.225,.01,-.45,.008,.17,.031);
  } else {
    vuelta(goma,[[.03,-.26],[.94,-.3],[1,.199],[.921,.317],[r,.332]]);
    vuelta(pavon,[[r,.313],[0,.14]]);
    vuelta(plata,[[r,.339],[r-.037,.34]]);
  }
  for(let i=0;i<radios;i++) {
    const ancho=todo?.47:aero?.65:tipo===0?.41:bus?.405:.25;
    const paso=(v)=>i+(aero?.241:todo?0:tipo===1?.083:tipo===0?.062:-.037)*v*v;
    if(!cerca) {
      llanta.red(plata,1,1,(t,u)=>punto((paso(t)+(u-.5)*ancho*(1.46-.65*t))/radios,.08+t*(r-.104),.344));
      continue;
    }
    // La base oscura se bifurca hacia el aro. Dos cantos cepillados suben sobre ella.
    const gajo=(t,u,x=0)=>{
      const sep=(aero?.717:todo?.6:tipo===1?.419:tipo===4?.641:.557);
      const w=lerp(todo?.794:tipo===1?.716:.642,sep,t)-(tipo===0?.182:.088)*sin(t*PI);
      return punto((paso(t)+w*u)/radios,lerp(.123,r-.024,t),
        .254+.079*t+.07*sin(t*PI)-.08*t*(1-t)+x);
    };
    llanta.paño(lloro,3,5,(t,u,k,j)=>gajo(t,[-.52,-.52,-.44,.44,.52,.52][j],
      [-.078,-.002,.006,.006,-.002,-.078][j]));
    for(const s of [-1,1]) {
      if(bus && s>0)continue;
      const lateral=(t,u)=>{
        const ini=bus?0:tipo===1?.4:tipo===0?.047:.235;
        const fin=aero?(s<0?.225:.403):todo?.173:tipo===0?(s<0?.253:.341):.269;
        const c=lerp(ini,fin,t);
        return s<0?-lerp(.49,c,u):lerp(c,.49,u);
      };
      llanta.paño(plata,3,3,(t,u,k,j)=>{
        const v=[0,.106,.874,1][j];
        return gajo(t,lateral(t,v),[.007,.023,.03,.008][j]-.009*t);
      });
    }
    if(todo||aero) llanta.paño(titanio,3,1,(u,v)=>gajo(.59+.41*u,(v-.5)*.27,.01));
  }
  if(cerca) {
    vuelta(pavon,[[.214,.258],[.193,.308],[.157,.335],[.093,.339],[0,.342]],24);
    vuelta(plata,[[.106,.33],[.097,.352],[.087,.354]],20);
    vuelta(piano,[[.089,.351],[0,.352]],20);
    const n=bus?8:todo?6:5;
    for(let i=0;i<n;i++) {
      const [x,y,z]=punto((i+.5)/n,.147,.322);
      const perno=(color,r,X)=>llanta.red(color,6,1,(u,v)=>[X-.012*(1-v),y+r*(1-v)*cos(u*tau),z+r*(1-v)*sin(u*tau)]);
      perno(junta,.041,x+.025); perno(plata,.023,x+.034);
    }
  } else vuelta(titanio,[[.191,.34],[0,.349]],10);
  return llanta.geo();
}
