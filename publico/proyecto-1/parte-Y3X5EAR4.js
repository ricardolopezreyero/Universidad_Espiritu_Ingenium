import{a as mn,b as kh}from"./parte-OBGTW4GO.js";var Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vu=0,Fc=1,yu=2;var Ss=1,Mu=2,dr=3,es=0,gn=1,rn=2,fn=0,fr=1,ua=2,Oc=3,Bc=4,qo=5;var Qn=100,Su=101,bu=102,Tu=103,Eu=104,bs=200,wu=201,Au=202,Cu=203,zc=204,kc=205,da=206,Ru=207,fa=208,Pu=209,Iu=210,Du=211,Lu=212,Nu=213,Uu=214,fo=0,po=1,mo=2,Js=3,go=4,xo=5,_o=6,vo=7,Vc=0,Fu=1,Ou=2,ti=0,pa=1,ma=2,ga=3,Ts=4,xa=5,_a=6,va=7;var Gc=300,Es=301,pr=302,Yo=303,jo=304,Jn=1e3,gi=1001,yo=1002,Ke=1003,Bu=1004;var ya=1005;var sn=1006,Zo=1007;var Xn=1008;var pn=1009,Hc=1010,Wc=1011,mr=1012,Jo=1013,hi=1014,ei=1015,je=1016,Ko=1017,$o=1018,Fi=1020,Xc=35902,qc=35899,Yc=1021,jc=1022,xn=1023,Li=1026,ui=1027,Qo=1028,tl=1029,ns=1030,el=1031;var nl=1033,Ma=33776,Sa=33777,ba=33778,Ta=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,Ea=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,vl=37814,yl=37815,Ml=37816,Sl=37817,bl=37818,Tl=37819,El=37820,wl=37821,Al=36492,Cl=36494,Rl=36495,Pl=36283,Il=36284,wa=36285,Dl=36286;var Ur=2300,Mo=2301,ho=2302,Tc=2303,Ec=2400,wc=2401,Ac=2402;var zu=3200,Zc=3201;var Aa=0,ku=1,di="",Ye="srgb",Fr="srgb-linear",Or="linear",Ae="srgb";var uo=7680;var Vu=519,Gu=512,Hu=513,Wu=514,Jc=515,Xu=516,qu=517,Kc=518,$c=519,Yu=35044;var Qc="300 es",Zn=2e3,Ks=2001;function Af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Br("canvas");return i.style.display="block",i}var Vh={},$s=null;function th(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Zu(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Zu(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fs(...i){let t=i.join(" ");t in Vh||(Vh[t]=!0,he(...i))}function Ju(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ku={[fo]:fo,[mo]:_o,[go]:go,[Js]:xo,[po]:po,[_o]:mo,[vo]:vo,[xo]:Js},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,Ir=Math.PI/180,Qs=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function eh(i,t){return(i%t+t)%t}function Rf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pf(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function Df(i,t=1){return t-Math.abs(eh(i,t*2)-t)}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ff(i,t){return i+Math.random()*(t-i)}function Of(i){return i*(.5-Math.random())}function Bf(i){i!==void 0&&(Gh=i);let t=Gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(i){return i*Ir}function kf(i){return i*Qs}function Vf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),u=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*u,o*h,o*l);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qu(i,t){if(t.constructor===Float32Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var As={DEG2RAD:Ir,RAD2DEG:Qs,generateUUID:ws,clamp:xe,euclideanModulo:eh,mapLinear:Rf,inverseLerp:Pf,lerp:Dr,damp:If,pingpong:Df,smoothstep:Lf,smootherstep:Nf,randInt:Uf,randFloat:Ff,randFloatSpread:Of,seededRandom:Bf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Vf,ceilPowerOfTwo:Gf,floorPowerOfTwo:nh,setQuaternionFromProperEuler:Hf,normalize:Qu,denormalize:$u},ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var At=ch,$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],u=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||c!==p||l!==u||h!==x){let f=c*p+l*u+h*x+d*y;f<0&&(p=-p,u=-u,x=-x,y=-y,f=-f);let m=1-o;if(f<.9995){let g=Math.acos(f),M=Math.sin(g);m=Math.sin(m*g)/M,o=Math.sin(o*g)/M,c=c*m+p*o,l=l*m+u*o,h=h*m+x*o,d=d*m+y*o}else{c=c*m+p*o,l=l*m+u*o,h=h*m+x*o,d=d*m+y*o;let g=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=g,l*=g,h*=g,d*=g}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],p=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+h*d+c*u-l*p,t[e+1]=c*x+h*p+l*d-o*u,t[e+2]=l*x+h*u+o*p-c*d,t[e+3]=h*x-o*d-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),p=c(n/2),u=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=p*h*d+l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d-p*u*x;break;case"YXZ":this._x=p*h*d+l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d+p*u*x;break;case"ZXY":this._x=p*h*d-l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d-p*u*x;break;case"ZYX":this._x=p*h*d-l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d+p*u*x;break;case"YZX":this._x=p*h*d+l*u*x,this._y=l*u*d+p*h*x,this._z=l*h*x-p*u*d,this._w=l*h*d-p*u*x;break;case"XZY":this._x=p*h*d-l*u*x,this._y=l*u*d-p*h*x,this._z=l*h*x+p*u*d,this._w=l*h*d+p*u*x;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var j=hh,ec=new j,Hh=new $e,uh=class uh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],u=n[5],x=n[8],y=s[0],f=s[3],m=s[6],g=s[1],M=s[4],v=s[7],w=s[2],E=s[5],_=s[8];return r[0]=a*y+o*g+c*w,r[3]=a*f+o*M+c*E,r[6]=a*m+o*v+c*_,r[1]=l*y+h*g+d*w,r[4]=l*f+h*M+d*E,r[7]=l*m+h*v+d*_,r[2]=p*y+u*g+x*w,r[5]=p*f+u*M+x*E,r[8]=p*m+u*v+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,p=o*c-h*r,u=l*r-a*c,x=e*d+n*p+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=p*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var pe=uh,nc=new pe,Wh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var Me=Wf();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Br("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var qf=0,sc=new j,wn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,s=gi,r=sn,a=Xn,o=xn,c=pn,l=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=ws(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Gc;wn.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],u=c[5],x=c[9],y=c[2],f=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(u+1)/2,w=(m+1)/2,E=(h+p)/4,_=(d+y)/4,T=(x+f)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=T/r),this.set(n,s,r,e),this}let g=Math.sqrt((f-x)*(f-x)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(f-x)/g,this.y=(d-y)/g,this.z=(p-h)/g,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var He=dh,bo=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ps=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xo=class Xo{constructor(t,e,n,s,r,a,o,c,l,h,d,p,u,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,p,u,x,y,f)}set(t,e,n,s,r,a,o,c,l,h,d,p,u,x,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=p,m[3]=u,m[7]=x,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*d,x=o*h,y=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+x*l,e[5]=p-y*l,e[9]=-o*c,e[2]=y-p*l,e[6]=x+u*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,u=c*d,x=l*h,y=l*d;e[0]=p+y*o,e[4]=x*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-x,e[6]=y+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,u=c*d,x=l*h,y=l*d;e[0]=p-y*o,e[4]=-a*d,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,u=a*d,x=o*h,y=o*d;e[0]=c*h,e[4]=x*l-u,e[8]=p*l+y,e[1]=c*d,e[5]=y*l+p,e[9]=u*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,u=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=y-p*d,e[8]=x*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+x,e[10]=p-y*d}else if(t.order==="XZY"){let p=a*c,u=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+y,e[5]=a*h,e[9]=u*d-x,e[2]=x*d-u,e[6]=o*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,jf)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Vi.crossVectors(n,Bn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Vi.crossVectors(n,Bn)),Vi.normalize(),Va.crossVectors(Bn,Vi),s[0]=Vi.x,s[4]=Va.x,s[8]=Bn.x,s[1]=Vi.y,s[5]=Va.y,s[9]=Bn.y,s[2]=Vi.z,s[6]=Va.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],u=n[13],x=n[2],y=n[6],f=n[10],m=n[14],g=n[3],M=n[7],v=n[11],w=n[15],E=s[0],_=s[4],T=s[8],O=s[12],D=s[1],C=s[5],X=s[9],et=s[13],P=s[2],B=s[6],q=s[10],N=s[14],tt=s[3],H=s[7],V=s[11],I=s[15];return r[0]=a*E+o*D+c*P+l*tt,r[4]=a*_+o*C+c*B+l*H,r[8]=a*T+o*X+c*q+l*V,r[12]=a*O+o*et+c*N+l*I,r[1]=h*E+d*D+p*P+u*tt,r[5]=h*_+d*C+p*B+u*H,r[9]=h*T+d*X+p*q+u*V,r[13]=h*O+d*et+p*N+u*I,r[2]=x*E+y*D+f*P+m*tt,r[6]=x*_+y*C+f*B+m*H,r[10]=x*T+y*X+f*q+m*V,r[14]=x*O+y*et+f*N+m*I,r[3]=g*E+M*D+v*P+w*tt,r[7]=g*_+M*C+v*B+w*H,r[11]=g*T+M*X+v*q+w*V,r[15]=g*O+M*et+v*N+w*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],u=t[14],x=t[3],y=t[7],f=t[11],m=t[15],g=c*u-l*p,M=o*u-l*d,v=o*p-c*d,w=a*u-l*h,E=a*p-c*h,_=a*d-o*h;return e*(y*g-f*M+m*v)-n*(x*g-f*w+m*E)+s*(x*M-y*w+m*_)-r*(x*v-y*E+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],u=t[11],x=t[12],y=t[13],f=t[14],m=t[15],g=e*o-n*a,M=e*c-s*a,v=e*l-r*a,w=n*c-s*o,E=n*l-r*o,_=s*l-r*c,T=h*y-d*x,O=h*f-p*x,D=h*m-u*x,C=d*f-p*y,X=d*m-u*y,et=p*m-u*f,P=g*et-M*X+v*C+w*D-E*O+_*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*et-c*X+l*C)*B,t[1]=(s*X-n*et-r*C)*B,t[2]=(y*_-f*E+m*w)*B,t[3]=(p*E-d*_-u*w)*B,t[4]=(c*D-a*et-l*O)*B,t[5]=(e*et-s*D+r*O)*B,t[6]=(f*v-x*_-m*M)*B,t[7]=(h*_-p*v+u*M)*B,t[8]=(a*X-o*D+l*T)*B,t[9]=(n*D-e*X-r*T)*B,t[10]=(x*E-y*v+m*g)*B,t[11]=(d*v-h*E-u*g)*B,t[12]=(o*O-a*C-c*T)*B,t[13]=(e*C-n*O+s*T)*B,t[14]=(y*M-x*w-f*g)*B,t[15]=(h*w-d*M+p*g)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,p=r*l,u=r*h,x=r*d,y=a*h,f=a*d,m=o*d,g=c*l,M=c*h,v=c*d,w=n.x,E=n.y,_=n.z;return s[0]=(1-(y+m))*w,s[1]=(u+v)*w,s[2]=(x-M)*w,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(p+m))*E,s[6]=(f+g)*E,s[7]=0,s[8]=(x+M)*_,s[9]=(f-g)*_,s[10]=(1-(p+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),c=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let l=1/a,h=1/o,d=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),u=(n+s)/(n-s),x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===Zn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ks)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),u=-(n+s)/(n-s),x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===Zn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ks)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Xo.prototype.isMatrix4=!0;var ue=Xo,Fs=new j,si=new ue,Yf=new j(0,0,0),jf=new j(1,1,1),Vi=new j,Va=new j,Bn=new j,qh=new ue,Yh=new $e,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zf=0,jh=new j,Os=new $e,Ai=new ue,Ga=new j,Tr=new j,Jf=new j,Kf=new $e,Zh=new j(1,0,0),Jh=new j(0,1,0),Kh=new j(0,0,1),$h={type:"added"},$f={type:"removed"},Bs={type:"childadded",child:null},rc={type:"childremoved",child:null},Mn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Vn,n=new $e,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new pe}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return jh.copy(t).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Tr,Ga,this.up):Ai.lookAt(Ga,Tr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ai),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new j(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qf={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,n),m=this._getHandJoint(l,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,x=.005;l.inputState.pinching&&p>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=eh(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ac(a,r,t+1/3),this.g=ac(a,r,t),this.b=ac(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Me.workingToColorSpace(vn.copy(this),t),Math.round(xe(vn.r*255,0,255))*65536+Math.round(xe(vn.g*255,0,255))*256+Math.round(xe(vn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ye){Me.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Ha);let n=Dr(Gi.h,Ha.h,e),s=Dr(Gi.s,Ha.s,e),r=Dr(Gi.l,Ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Yt;Yt.NAMES=td;var kr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ms=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new j,Ci=new j,oc=new j,Ri=new j,zs=new j,ks=new j,Qh=new j,lc=new j,cc=new j,hc=new j,uc=new He,dc=new He,fc=new He,qi=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Ci.subVectors(n,e),oc.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Ci),c=ri.dot(oc),l=Ci.dot(Ci),h=Ci.dot(oc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(l*c-o*h)*p,x=(a*h-o*c)*p;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,n),fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(dc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Ci.subVectors(t,e),ri.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ri.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),lc.subVectors(t,n);let c=zs.dot(lc),l=ks.dot(lc);if(c<=0&&l<=0)return e.copy(n);cc.subVectors(t,s);let h=zs.dot(cc),d=ks.dot(cc);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(zs,a);hc.subVectors(t,r);let u=zs.dot(hc),x=ks.dot(hc);if(x>=0&&u<=x)return e.copy(r);let y=u*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(ks,o);let f=h*x-u*d;if(f<=0&&d-h>=0&&u-x>=0)return Qh.subVectors(r,s),o=(d-h)/(d-h+(u-x)),e.copy(s).addScaledVector(Qh,o);let m=1/(f+y+p);return a=y*m,o=p*m,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Xa.subVectors(this.max,Er),Vs.subVectors(t.a,Er),Gs.subVectors(t.b,Er),Hs.subVectors(t.c,Er),Hi.subVectors(Gs,Vs),Wi.subVectors(Hs,Gs),cs.subVectors(Vs,Hs);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!pc(e,Vs,Gs,Hs,Xa)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,Vs,Gs,Hs,Xa))?!1:(qa.crossVectors(Hi,Wi),e=[qa.x,qa.y,qa.z],pc(e,Vs,Gs,Hs,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new j,new j,new j,new j,new j,new j,new j,new j],ai=new j,Wa=new _i,Vs=new j,Gs=new j,Hs=new j,Hi=new j,Wi=new j,cs=new j,Er=new j,Xa=new j,qa=new j,hs=new j;function pc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var tn=new j,Ya=new At,tp=0,en=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.array)}};var Vr=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new _i,wr=new j,mc=new j,Yi=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(mc)),this.expandByPoint(wr.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,jn=new ue,gc=new Mn,Ws=new j,zn=new _i,Ar=new _i,dn=new j,Ce=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?Gr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return gc.lookAt(t),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(zn.min,Ar.min),zn.expandByPoint(dn),dn.addVectors(zn.max,Ar.max),zn.expandByPoint(dn)):(zn.expandByPoint(Ar.min),zn.expandByPoint(Ar.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(t,l),dn.add(Ws)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new j,c[O]=new j;let h=new j,d=new j,p=new j,u=new At,x=new At,y=new At,f=new j,m=new j;function g(O,D,C){l[O]=l[D]=l[C]=1,h.fromBufferAttribute(n,O),d.fromBufferAttribute(n,D),p.fromBufferAttribute(n,C),u.fromBufferAttribute(r,O),x.fromBufferAttribute(r,D),y.fromBufferAttribute(r,C),d.sub(h),p.sub(h),x.sub(u),y.sub(u);let X=1/(x.x*y.y-y.x*x.y);isFinite(X)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(p,-x.y).multiplyScalar(X),m.copy(p).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(X),o[O].add(f),o[D].add(f),o[C].add(f),c[O].add(m),c[D].add(m),c[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let O=0,D=M.length;O<D;++O){let C=M[O],X=C.start,et=C.count;for(let P=X,B=X+et;P<B;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new j,w=new j,E=new j,_=new j;function T(O){E.fromBufferAttribute(s,O),_.copy(E);let D=o[O];v.copy(D),v.sub(E.multiplyScalar(E.dot(D))).normalize(),w.crossVectors(_,D);let X=w.dot(c[O])<0?-1:1;a.setXYZW(O,v.x,v.y,v.z,X)}for(let O=0,D=n.count;O<D;++O)l[O]&&T(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,h=new j,d=new j;if(t)for(let p=0,u=t.count;p<u;p+=3){let x=t.getX(p+0),y=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h),u=0,x=0;for(let y=0,f=c.length;y<f;y++){o.isInterleavedBufferAttribute?u=c[y]*o.data.stride+o.offset:u=c[y]*h;for(let m=0;m<h;m++)p[x++]=l[u++]}return new en(p,h,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let p=l[h],u=t(p,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new j,ip=new j,sp=new pe,kn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xc.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rp=0,Ni=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=fr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new j,_c=new j,ja=new j,Za=new j,nr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=Za.dot(this.direction),c=-Za.dot(ja),l=Za.lengthSq(),h=Math.abs(1-a*a),d,p,u,x;if(h>0)if(d=a*c-o,p=a*o-c,x=r*h,d>=0)if(p>=-x)if(p<=x){let y=1/h;d*=y,p*=y,u=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-r,-c),r),u=p*(p+2*c)+l):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+p*(p+2*c)+l);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_c).addScaledVector(ja,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,u=t.z-a.z,x=e.x-a.x,y=e.y-a.y,f=e.z-a.z,m=n.x-a.x,g=n.y-a.y,M=n.z-a.z,v=Math.abs(c),w=Math.abs(l),E=Math.abs(h),_,T,O,D,C,X,et,P,B,q,N,tt;if(v>=w&&v>=E?(O=c,X=d,B=x,tt=m,c>=0?(_=l,T=h,D=p,C=u,et=y,P=f,q=g,N=M):(_=h,T=l,D=u,C=p,et=f,P=y,q=M,N=g)):w>=E?(O=l,X=p,B=y,tt=g,l>=0?(_=h,T=c,D=u,C=d,et=f,P=x,q=M,N=m):(_=c,T=h,D=d,C=u,et=x,P=f,q=m,N=M)):(O=h,X=u,B=f,tt=M,h>=0?(_=c,T=l,D=d,C=p,et=x,P=y,q=m,N=g):(_=l,T=c,D=p,C=d,et=y,P=x,q=g,N=m)),O===0)return null;let H=_/O,V=T/O,I=1/O,G=D-H*X,$=C-V*X,z=et-H*B,Y=P-V*B,F=q-H*tt,J=N-V*tt,Z=F*Y-J*z,ft=G*J-$*F,Vt=z*$-Y*G;if(s){if(Z<0||ft<0||Vt<0)return null}else if((Z<0||ft<0||Vt<0)&&(Z>0||ft>0||Vt>0))return null;let Ot=Z+ft+Vt;if(Ot===0)return null;let Zt=I*(Z*X+ft*B+Vt*tt);return(Ot>0?Zt<0:Zt>0)?null:this.at(Zt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tu=new ue,us=new nr,Ja=new Yi,eu=new j,Ka=new j,$a=new j,Qa=new j,vc=new j,to=new j,nu=new j,eo=new j,Ne=class extends Mn{constructor(t=new Ce,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(vc.fromBufferAttribute(d,t),a?to.addScaledVector(vc,h):to.addScaledVector(vc.sub(e),h))}e.add(to)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ja.containsPoint(us.origin)===!1&&(us.intersectSphere(Ja,eu)===null||us.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),us.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=p.length;x<y;x++){let f=p[x],m=a[f.materialIndex],g=Math.max(f.start,u.start),M=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=g,w=M;v<w;v+=3){let E=o.getX(v),_=o.getX(v+1),T=o.getX(v+2);s=no(this,m,t,n,l,h,d,E,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let f=x,m=y;f<m;f+=3){let g=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);s=no(this,a,t,n,l,h,d,g,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=p.length;x<y;x++){let f=p[x],m=a[f.materialIndex],g=Math.max(f.start,u.start),M=Math.min(c.count,Math.min(f.start+f.count,u.start+u.count));for(let v=g,w=M;v<w;v+=3){let E=v,_=v+1,T=v+2;s=no(this,m,t,n,l,h,d,E,_,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let f=x,m=y;f<m;f+=3){let g=f,M=f+1,v=f+2;s=no(this,a,t,n,l,h,d,g,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ap(i,t,e,n,s,r,a,o){let c;if(t.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===es,o),c===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eo);return l<e.near||l>e.far?null:{distance:l,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ka),i.getVertexPosition(c,$a),i.getVertexPosition(l,Qa);let h=ap(i,t,e,n,Ka,$a,Qa,nu);if(h){let d=new j;qi.getBarycoord(nu,Ka,$a,Qa,d),s&&(h.uv=qi.getInterpolatedAttribute(s,o,c,l,d,new At)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,c,l,d,new At)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,c,l,d,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new j,materialIndex:0};qi.getNormal(Ka,$a,Qa,p.normal),h.face=p,h.barycoord=d}return h}var Ui=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ke,h=Ke,d,p){super(null,a,o,c,l,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new ue,iu=new ue,io=[],su=new _i,op=new ue,Cr=new Ne,Rr=new Yi,Gn=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),su.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Rr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),iu.multiplyMatrices(n,Xs),Cr.matrixWorld=iu,Cr.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let c=io[a];c.instanceId=r,c.object=this,e.push(c)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,Qo,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new Yi,lp=new At(.5,.5),so=new j,ji=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],u=r[7],x=r[8],y=r[9],f=r[10],m=r[11],g=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,u-h,m-x,w-g).normalize(),s[1].setComponents(l+a,u+h,m+x,w+g).normalize(),s[2].setComponents(l+o,u+d,m+y,w+M).normalize(),s[3].setComponents(l-o,u-d,m-y,w-M).normalize(),n)s[4].setComponents(c,p,f,v).normalize(),s[5].setComponents(l-c,u-p,m-f,w-v).normalize();else if(s[4].setComponents(l-c,u-p,m-f,w-v).normalize(),e===Zn)s[5].setComponents(l+c,u+p,m+f,w+v).normalize();else if(e===Ks)s[5].setComponents(c,p,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=lp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new ue,Eo=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends wn{constructor(t=[],e=Es,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends wn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends wn{constructor(t,e,n=hi,s,r,a,o=Ke,c=Ke,l,h=Li,d=1){if(h!==Li&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends li{constructor(t,e=hi,n=Es,s,r,a=Ke,o=Ke,c,l=Li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],p=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function x(y,f,m,g,M,v,w,E,_,T,O){let D=v/_,C=w/T,X=v/2,et=w/2,P=E/2,B=_+1,q=T+1,N=0,tt=0,H=new j;for(let V=0;V<q;V++){let I=V*C-et;for(let G=0;G<B;G++){let $=G*D-X;H[y]=$*g,H[f]=I*M,H[m]=P,l.push(H.x,H.y,H.z),H[y]=0,H[f]=0,H[m]=E>0?1:-1,h.push(H.x,H.y,H.z),d.push(G/_),d.push(1-V/T),N+=1}}for(let V=0;V<T;V++)for(let I=0;I<_;I++){let G=p+I+B*V,$=p+I+B*(V+1),z=p+(I+1)+B*(V+1),Y=p+(I+1)+B*V;c.push(G,$,Y),c.push($,z,Y),tt+=6}o.addGroup(u,tt,O),u+=tt,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gs=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new j,h=new At;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],x=0,y=[],f=n/2,m=0;g(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(p,3)),this.setAttribute("uv",new de(u,2));function g(){let v=new j,w=new j,E=0,_=(e-t)/n;for(let T=0;T<=r;T++){let O=[],D=T/r,C=D*(e-t)+t;for(let X=0;X<=s;X++){let et=X/s,P=et*c+o,B=Math.sin(P),q=Math.cos(P);w.x=C*B,w.y=-D*n+f,w.z=C*q,d.push(w.x,w.y,w.z),v.set(B,_,q).normalize(),p.push(v.x,v.y,v.z),u.push(et,1-D),O.push(x++)}y.push(O)}for(let T=0;T<s;T++)for(let O=0;O<r;O++){let D=y[O][T],C=y[O+1][T],X=y[O+1][T+1],et=y[O][T+1];(t>0||O!==0)&&(h.push(D,C,et),E+=3),(e>0||O!==r-1)&&(h.push(C,X,et),E+=3)}l.addGroup(m,E,0),m+=E}function M(v){let w=x,E=new At,_=new j,T=0,O=v===!0?t:e,D=v===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,f*D,0),p.push(0,D,0),u.push(.5,.5),x++;let C=x;for(let X=0;X<=s;X++){let P=X/s*c+o,B=Math.cos(P),q=Math.sin(P);_.x=O*q,_.y=f*D,_.z=O*B,d.push(_.x,_.y,_.z),p.push(0,D,0),E.x=B*.5+.5,E.y=q*.5*D+.5,u.push(E.x,E.y),x++}for(let X=0;X<s;X++){let et=w+X,P=C+X;v===!0?h.push(P,P+1,et):h.push(P+1,P,et),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wo=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let M=new j,v=new j,w=new j;for(let E=0;E<e.length;E+=3)u(e[E+0],M),u(e[E+1],v),u(e[E+2],w),c(M,v,w,g)}function c(g,M,v,w){let E=w+1,_=[];for(let T=0;T<=E;T++){_[T]=[];let O=g.clone().lerp(v,T/E),D=M.clone().lerp(v,T/E),C=E-T;for(let X=0;X<=C;X++)X===0&&T===E?_[T][X]=O:_[T][X]=O.clone().lerp(D,X/C)}for(let T=0;T<E;T++)for(let O=0;O<2*(E-T)-1;O++){let D=Math.floor(O/2);O%2===0?(p(_[T][D+1]),p(_[T+1][D]),p(_[T][D])):(p(_[T][D+1]),p(_[T+1][D+1]),p(_[T+1][D]))}}function l(g){let M=new j;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(g),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let g=new j;for(let M=0;M<r.length;M+=3){g.x=r[M+0],g.y=r[M+1],g.z=r[M+2];let v=f(g)/2/Math.PI+.5,w=m(g)/Math.PI+.5;a.push(v,1-w)}x(),d()}function d(){for(let g=0;g<a.length;g+=6){let M=a[g+0],v=a[g+2],w=a[g+4],E=Math.max(M,v,w),_=Math.min(M,v,w);E>.9&&_<.1&&(M<.2&&(a[g+0]+=1),v<.2&&(a[g+2]+=1),w<.2&&(a[g+4]+=1))}}function p(g){r.push(g.x,g.y,g.z)}function u(g,M){let v=g*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function x(){let g=new j,M=new j,v=new j,w=new j,E=new At,_=new At,T=new At;for(let O=0,D=0;O<r.length;O+=9,D+=6){g.set(r[O+0],r[O+1],r[O+2]),M.set(r[O+3],r[O+4],r[O+5]),v.set(r[O+6],r[O+7],r[O+8]),E.set(a[D+0],a[D+1]),_.set(a[D+2],a[D+3]),T.set(a[D+4],a[D+5]),w.copy(g).add(M).add(v).divideScalar(3);let C=f(w);y(E,D+0,g,C),y(_,D+2,M,C),y(T,D+4,v,C)}}function y(g,M,v,w){w<0&&g.x===1&&(a[M]=g.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function f(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new At:new j);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new j,s=[],r=[],a=[],o=new j,c=new ue;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new j)}r[0]=new j,a[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(xe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(xe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*d+this.aX,l=p*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ao=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var au=new j,ou=new j,yc=new sh,Mc=new sh,Sc=new sh,Co=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ou.subVectors(s[0],s[1]).add(s[0]),l=ou);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),f=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),yc.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,x,y,f),Mc.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,x,y,f),Sc.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,x,y,f)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Mc.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Sc.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(yc.calc(c),Mc.calc(c),Sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function cp(i,t){let e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function Lr(i,t,e,n){return cp(i,t)+hp(i,e)+up(i,n)}function dp(i,t){let e=1-i;return e*e*e*t}function fp(i,t){let e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return dp(i,t)+fp(i,e)+pp(i,n)+mp(i,s)}var Yr=class extends Hn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Hn{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends Hn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Hn{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Hn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Hn{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y),Lr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(lu(o,c.x,l.x,h.x,d.x),lu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Co,CubicBezierCurve:Yr,CubicBezierCurve3:Ro,EllipseCurve:ir,LineCurve:jr,LineCurve3:Po,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Io,SplineCurve:Jr}),Do=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zr(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new ir(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zi=class extends Kr{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}};function gp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ed(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Mp(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,d=c;for(let p=e;p<s;p+=e){let u=i[p],x=i[p+1];u<o&&(o=u),x<c&&(c=x),u>h&&(h=u),x>d&&(d=x)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return $r(r,a,e,o,c,l,0),a}function ed(i,t,e,n,s){let r;if(s===Dp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cu(a/n|0,i[a],i[a+1],r);return r&&sr(r,r.next)&&(ta(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?_p(i,n,s,r):xp(i)){t.push(c.i,i.i,l.i),ta(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=vp(xs(i),t),$r(i,t,e,n,s,r,2)):a===2&&yp(i,t,e,n,s,r):$r(xs(i),t,e,n,s,r,1);break}}}function xp(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),p=Math.max(s,r,a),u=Math.max(o,c,l),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=d&&x.y<=u&&Pr(s,o,r,c,a,l,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function _p(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,p=a.y,u=Math.min(o,c,l),x=Math.min(h,d,p),y=Math.max(o,c,l),f=Math.max(h,d,p),m=Rc(u,x,t,e,n),g=Rc(y,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=g;){if(M.x>=u&&M.x<=y&&M.y>=x&&M.y<=f&&M!==s&&M!==a&&Pr(o,h,c,d,l,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=y&&v.y>=x&&v.y<=f&&v!==s&&v!==a&&Pr(o,h,c,d,l,p,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=y&&M.y>=x&&M.y<=f&&M!==s&&M!==a&&Pr(o,h,c,d,l,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=g;){if(v.x>=u&&v.x<=y&&v.y>=x&&v.y<=f&&v!==s&&v!==a&&Pr(o,h,c,d,l,p,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&id(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function yp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rp(a,o)){let c=sd(a,o);a=xs(a,a.next),c=xs(c,c.next),$r(a,t,e,n,s,r,0),$r(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ed(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Cp(l))}s.sort(Sp);for(let r=0;r<s.length;r++)e=bp(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function bp(i,t){let e=Tp(i,t);if(!e)return t;let n=sd(e,i);return xs(n,n.next),xs(e,e.next)}function Tp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&nd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Ep(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Ep(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function wp(i,t,e,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ap(s)}function Ap(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nd(i,t,e,n,s,r,a,o)}function Rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Qr(i,t)&&Qr(t,i)&&Ip(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||sr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function id(i,t,e,n){let s=ao(Xe(i,t,e)),r=ao(Xe(i,t,n)),a=ao(Xe(e,n,i)),o=ao(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&ro(i,e,t)||r===0&&ro(i,n,t)||a===0&&ro(e,i,n)||o===0&&ro(e,t,n))}function ro(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ao(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sd(i,t){let e=Pc(i.i,i.x,i.y),n=Pc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cu(i,t,e,n){let s=Pc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ic=class{static triangulate(t,e,n=2){return gp(t,e,n)}},xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hu(t),uu(n,t);let a=t.length;e.forEach(hu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,uu(n,e[c]);let o=Ic.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rr=class i extends Ce{constructor(t=new Zi([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Lp,M,v=!1,w,E,_,T;if(m){M=m.getSpacedPoints(h),v=!0,p=!1;let ht=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ht),E=new j,_=new j,T=new j}p||(f=0,u=0,x=0,y=0);let O=o.extractPoints(l),D=O.shape,C=O.holes;if(!xi.isClockWise(D)){D=D.reverse();for(let ht=0,Lt=C.length;ht<Lt;ht++){let Tt=C[ht];xi.isClockWise(Tt)&&(C[ht]=Tt.reverse())}}function et(ht){let Tt=10000000000000001e-36,Ut=ht[0];for(let Et=1;Et<=ht.length;Et++){let Bt=Et%ht.length,Xt=ht[Bt],oe=Xt.x-Ut.x,ee=Xt.y-Ut.y,st=oe*oe+ee*ee,U=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Ut.x),Math.abs(Ut.y)),Ct=Tt*U*U;if(st<=Ct){ht.splice(Bt,1),Et--;continue}Ut=Xt}}et(D),C.forEach(et);let P=C.length,B=D;for(let ht=0;ht<P;ht++){let Lt=C[ht];D=D.concat(Lt)}function q(ht,Lt,Tt){return Lt||fe("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Lt,Tt)}let N=D.length;function tt(ht,Lt,Tt){let Ut,Et,Bt,Xt=ht.x-Lt.x,oe=ht.y-Lt.y,ee=Tt.x-ht.x,st=Tt.y-ht.y,U=Xt*Xt+oe*oe,Ct=Xt*st-oe*ee;if(Math.abs(Ct)>Number.EPSILON){let Pt=Math.sqrt(U),Ht=Math.sqrt(ee*ee+st*st),gt=Lt.x-oe/Pt,Jt=Lt.y+Xt/Pt,Mt=Tt.x-st/Ht,It=Tt.y+ee/Ht,R=((Mt-gt)*st-(It-Jt)*ee)/(Xt*st-oe*ee);Ut=gt+Xt*R-ht.x,Et=Jt+oe*R-ht.y;let S=Ut*Ut+Et*Et;if(S<=2)return new At(Ut,Et);Bt=Math.sqrt(S/2)}else{let Pt=!1;Xt>Number.EPSILON?ee>Number.EPSILON&&(Pt=!0):Xt<-Number.EPSILON?ee<-Number.EPSILON&&(Pt=!0):Math.sign(oe)===Math.sign(st)&&(Pt=!0),Pt?(Ut=-oe,Et=Xt,Bt=Math.sqrt(U)):(Ut=Xt,Et=oe,Bt=Math.sqrt(U/2))}return new At(Ut/Bt,Et/Bt)}let H=[];for(let ht=0,Lt=B.length,Tt=Lt-1,Ut=ht+1;ht<Lt;ht++,Tt++,Ut++)Tt===Lt&&(Tt=0),Ut===Lt&&(Ut=0),H[ht]=tt(B[ht],B[Tt],B[Ut]);let V=[],I,G=H.concat();for(let ht=0,Lt=P;ht<Lt;ht++){let Tt=C[ht];I=[];for(let Ut=0,Et=Tt.length,Bt=Et-1,Xt=Ut+1;Ut<Et;Ut++,Bt++,Xt++)Bt===Et&&(Bt=0),Xt===Et&&(Xt=0),I[Ut]=tt(Tt[Ut],Tt[Bt],Tt[Xt]);V.push(I),G=G.concat(I)}let $;if(f===0)$=xi.triangulateShape(B,C);else{let ht=[],Lt=[];for(let Tt=0;Tt<f;Tt++){let Ut=Tt/f,Et=u*Math.cos(Ut*Math.PI/2),Bt=x*Math.sin(Ut*Math.PI/2)+y;for(let Xt=0,oe=B.length;Xt<oe;Xt++){let ee=q(B[Xt],H[Xt],Bt);ft(ee.x,ee.y,-Et),Ut===0&&ht.push(ee)}for(let Xt=0,oe=P;Xt<oe;Xt++){let ee=C[Xt];I=V[Xt];let st=[];for(let U=0,Ct=ee.length;U<Ct;U++){let Pt=q(ee[U],I[U],Bt);ft(Pt.x,Pt.y,-Et),Ut===0&&st.push(Pt)}Ut===0&&Lt.push(st)}}$=xi.triangulateShape(ht,Lt)}let z=$.length,Y=x+y;for(let ht=0;ht<N;ht++){let Lt=p?q(D[ht],G[ht],Y):D[ht];v?(_.copy(w.normals[0]).multiplyScalar(Lt.x),E.copy(w.binormals[0]).multiplyScalar(Lt.y),T.copy(M[0]).add(_).add(E),ft(T.x,T.y,T.z)):ft(Lt.x,Lt.y,0)}for(let ht=1;ht<=h;ht++)for(let Lt=0;Lt<N;Lt++){let Tt=p?q(D[Lt],G[Lt],Y):D[Lt];v?(_.copy(w.normals[ht]).multiplyScalar(Tt.x),E.copy(w.binormals[ht]).multiplyScalar(Tt.y),T.copy(M[ht]).add(_).add(E),ft(T.x,T.y,T.z)):ft(Tt.x,Tt.y,d/h*ht)}for(let ht=f-1;ht>=0;ht--){let Lt=ht/f,Tt=u*Math.cos(Lt*Math.PI/2),Ut=x*Math.sin(Lt*Math.PI/2)+y;for(let Et=0,Bt=B.length;Et<Bt;Et++){let Xt=q(B[Et],H[Et],Ut);ft(Xt.x,Xt.y,d+Tt)}for(let Et=0,Bt=C.length;Et<Bt;Et++){let Xt=C[Et];I=V[Et];for(let oe=0,ee=Xt.length;oe<ee;oe++){let st=q(Xt[oe],I[oe],Ut);v?ft(st.x,st.y+M[h-1].y,M[h-1].x+Tt):ft(st.x,st.y,d+Tt)}}}F(),J();function F(){let ht=s.length/3;if(p){let Lt=0,Tt=N*Lt;for(let Ut=0;Ut<z;Ut++){let Et=$[Ut];Vt(Et[2]+Tt,Et[1]+Tt,Et[0]+Tt)}Lt=h+f*2,Tt=N*Lt;for(let Ut=0;Ut<z;Ut++){let Et=$[Ut];Vt(Et[0]+Tt,Et[1]+Tt,Et[2]+Tt)}}else{for(let Lt=0;Lt<z;Lt++){let Tt=$[Lt];Vt(Tt[2],Tt[1],Tt[0])}for(let Lt=0;Lt<z;Lt++){let Tt=$[Lt];Vt(Tt[0]+N*h,Tt[1]+N*h,Tt[2]+N*h)}}n.addGroup(ht,s.length/3-ht,0)}function J(){let ht=s.length/3,Lt=0;Z(B,Lt),Lt+=B.length;for(let Tt=0,Ut=C.length;Tt<Ut;Tt++){let Et=C[Tt];Z(Et,Lt),Lt+=Et.length}n.addGroup(ht,s.length/3-ht,1)}function Z(ht,Lt){let Tt=ht.length;for(;--Tt>=0;){let Ut=Tt,Et=Tt-1;Et<0&&(Et=ht.length-1);for(let Bt=0,Xt=h+f*2;Bt<Xt;Bt++){let oe=N*Bt,ee=N*(Bt+1),st=Lt+Ut+oe,U=Lt+Et+oe,Ct=Lt+Et+ee,Pt=Lt+Ut+ee;Ot(st,U,Ct,Pt)}}}function ft(ht,Lt,Tt){c.push(ht),c.push(Lt),c.push(Tt)}function Vt(ht,Lt,Tt){Zt(ht),Zt(Lt),Zt(Tt);let Ut=s.length/3,Et=g.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Gt(Et[0]),Gt(Et[1]),Gt(Et[2])}function Ot(ht,Lt,Tt,Ut){Zt(ht),Zt(Lt),Zt(Ut),Zt(Lt),Zt(Tt),Zt(Ut);let Et=s.length/3,Bt=g.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);Gt(Bt[0]),Gt(Bt[1]),Gt(Bt[3]),Gt(Bt[1]),Gt(Bt[2]),Gt(Bt[3])}function Zt(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Gt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cc[s.type]().fromJSON(s)),new i(n,t.options)}},Lp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,c),new At(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],u=t[s*3+1],x=t[s*3+2],y=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new At(a,1-c),new At(l,1-d),new At(p,1-x),new At(y,1-m)]:[new At(o,1-c),new At(h,1-d),new At(u,1-x),new At(f,1-m)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _s=class i extends wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,p=e/c,u=[],x=[],y=[],f=[];for(let m=0;m<h;m++){let g=m*p-a;for(let M=0;M<l;M++){let v=M*d-r;x.push(v,-g,0),y.push(0,0,1),f.push(M/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let g=0;g<o;g++){let M=g+l*m,v=g+l*(m+1),w=g+1+l*(m+1),E=g+1+l*m;u.push(M,v,E),u.push(v,w,E)}this.setIndex(u),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ea=class i extends Ce{constructor(t=new Zi([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function l(h){let d=s.length/3,p=h.extractPoints(e),u=p.shape,x=p.holes;xi.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,m=x.length;f<m;f++){let g=x[f];xi.isClockWise(g)===!0&&(x[f]=g.reverse())}let y=xi.triangulateShape(u,x);for(let f=0,m=x.length;f<m;f++){let g=x[f];u=u.concat(g)}for(let f=0,m=u.length;f<m;f++){let g=u[f];s.push(g.x,g.y,0),r.push(0,0,1),a.push(g.x,g.y)}for(let f=0,m=y.length;f<m;f++){let g=y[f],M=g[0]+d,v=g[1]+d,w=g[2]+d;n.push(M,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Up(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Up(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vs=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new j,p=new j,u=[],x=[],y=[],f=[];for(let m=0;m<=n;m++){let g=[],M=m/n,v=a+M*o,w=t*Math.cos(v),E=Math.sqrt(t*t-w*w),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let O=T/e,D=s+O*r;d.x=-E*Math.cos(D),d.y=w,d.z=E*Math.sin(D),x.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),f.push(O+_,1-M),g.push(l++)}h.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let M=h[m][g+1],v=h[m][g],w=h[m+1][g],E=h[m+1][g+1];(m!==0||a>0)&&u.push(M,v,E),(m!==n-1||c<Math.PI)&&u.push(v,w,E)}this.setIndex(u),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],p=new j,u=new j,x=new j;for(let y=0;y<=n;y++){let f=a+y/n*o;for(let m=0;m<=s;m++){let g=m/s*r;u.x=(t+e*Math.cos(f))*Math.cos(g),u.y=(t+e*Math.cos(f))*Math.sin(g),u.z=e*Math.sin(f),l.push(u.x,u.y,u.z),p.x=t*Math.cos(g),p.y=t*Math.sin(g),x.subVectors(u,p).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let m=(s+1)*y+f-1,g=(s+1)*(y-1)+f-1,M=(s+1)*(y-1)+f,v=(s+1)*y+f;c.push(m,g,v),c.push(g,M,v)}this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(du(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Cn={clone:Cs,merge:Sn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},or=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var na=class extends Ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var lr=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=t,o=2*e-n;break;case Ac:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wc:a=t,c=2*n-e;break;case Ac:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),y=x*x,f=y*x,m=-p*f+2*p*y-p*x,g=(1+p)*f+(-1.5-2*p)*y+(-.5+p)*x+1,M=(-1-u)*f+(1.5+u)*y+.5*x,v=u*f-u*y;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+g*a[l+w]+M*a[c+w]+v*a[d+w];return r}},Uo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*d+a[c+p]*h;return r}},Fo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),y=1-x;for(let f=0;f!==o;++f)r[f]=a[l+f]*y+a[c+f]*x;return r}let p=o*2,u=t-1;for(let x=0;x!==o;++x){let y=a[l+x],f=a[c+x],m=u*p+x*2,g=d[m],M=d[m+1],v=t*p+x*2,w=h[v],E=h[v+1],_=kp(n,e,g,w,s);r[x]=rd(_,y,M,E,f)}return r}};function rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=rd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=zp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){fe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){fe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Cf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){fe("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,u=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[p+x]||y!==e[u+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Mo;var Ki=class extends Wn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var ko=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)$e.slerpFlat(r,0,a,l-o,a,l,c);return r}},ia=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Wn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ur;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let u=l[d],x=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new Go,Ho=class{constructor(t){this.manager=t!==void 0?t:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new ue,mu=new j,gu=new j,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new j,co=new $e,mi=new j,aa=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(lo,co,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new j,xu=new At,_u=new At,yn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dc=class extends ra{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ms=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lc=class extends ra{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ys=-90,js=1,hr=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ys,js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Ys,js,t,e);r.layers=this.layers,this.add(r);let a=new yn(Ys,js,t,e);a.layers=this.layers,this.add(a);let o=new yn(Ys,js,t,e);o.layers=this.layers,this.add(o);let c=new yn(Ys,js,t,e);c.layers=this.layers,this.add(c);let l=new yn(Ys,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ca=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Vp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vp(){this._document.hidden===!1&&this.reset()}var ah="\\[\\]\\.:\\/",Gp=new RegExp("["+ah+"]","g"),oh="[^"+ah+"]",Hp="[^"+ah.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",oh),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),jp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Zp=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Nc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var ur=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fh=class fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fh.prototype.isMatrix2=!0;var Uc=fh;var ha=class extends oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function lh(i,t,e,n){let s=Jp(n);switch(e){case Yc:return i*t;case Qo:return i*t/s.components*s.byteLength;case tl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case el:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case nl:return i*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case Ea:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(i){switch(i){case pn:case Hc:return{byteLength:1,components:1};case mr:case Wc:case je:return{byteLength:2,components:1};case Ko:case $o:return{byteLength:2,components:4};case hi:case Jo:case ei:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,x)=>u.start-x.start);let p=0;for(let u=1;u<d.length;u++){let x=d[p],y=d[u];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,d[p]=y)}d.length=p+1;for(let u=0,x=d.length;u<x;u++){let y=d[u];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Km=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,O0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,og=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:Qp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:_m,color_pars_fragment:vm,color_pars_vertex:ym,color_vertex:Mm,common:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Em,emissivemap_fragment:wm,emissivemap_pars_fragment:Am,colorspace_fragment:Cm,colorspace_pars_fragment:Rm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Dm,envmap_pars_vertex:Lm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:km,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:jm,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Km,lights_fragment_maps:$m,lights_fragment_end:Qm,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:y0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:E0,opaque_fragment:w0,packing:A0,premultiplied_alpha_fragment:C0,project_vertex:R0,dithering_fragment:P0,dithering_pars_fragment:I0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:j0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:K0,background_vert:$0,background_frag:Q0,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:ag,distance_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:bg,meshtoon_vert:Tg,meshtoon_frag:Eg,points_vert:wg,points_frag:Ag,shadow_vert:Cg,shadow_frag:Rg,sprite_vert:Pg,sprite_frag:Ig},$t={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},yi={basic:{uniforms:Sn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Sn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Sn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Sn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Sn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Sn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Sn([$t.points,$t.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Sn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Sn([$t.common,$t.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Sn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Sn([$t.sprite,$t.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Sn([$t.common,$t.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Sn([$t.lights,$t.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};yi.physical={uniforms:Sn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Ll={r:0,b:0,g:0},Dg=new ue,Rd=new pe;Rd.set(-1,0,0,0,1,0,0,0,1);function Lg(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,c,l,h=null,d=0,p=null;function u(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){let v=g.backgroundBlurriness>0;M=t.get(M,v)}return M}function x(g){let M=!1,v=u(g);v===null?f(a,o):v&&v.isColor&&(f(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(g,M){let v=u(M);v&&v.isCubeTexture?(l===void 0&&(l=new Ne(new Nn(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Cs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rd),l.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ae,(h!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new ci(2,2),new Be({name:"BackgroundMaterial",uniforms:Cs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Me.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function f(g,M){g.getRGB(Ll,rh(i)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,M=1){a.set(g),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,f(a,o)},render:x,addToRenderList:y,dispose:m}}function Ng(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(C,X,et,P,B){let q=!1,N=d(C,P,et,X);r!==N&&(r=N,l(r.object)),q=u(C,P,et,B),q&&x(C,P,et,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(C,X,et,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,X,et,P){let B=P.wireframe===!0,q=n[X.id];q===void 0&&(q={},n[X.id]=q);let N=C.isInstancedMesh===!0?C.id:0,tt=q[N];tt===void 0&&(tt={},q[N]=tt);let H=tt[et.id];H===void 0&&(H={},tt[et.id]=H);let V=H[B];return V===void 0&&(V=p(c()),H[B]=V),V}function p(C){let X=[],et=[],P=[];for(let B=0;B<e;B++)X[B]=0,et[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:et,attributeDivisors:P,object:C,attributes:{},index:null}}function u(C,X,et,P){let B=r.attributes,q=X.attributes,N=0,tt=et.getAttributes();for(let H in tt)if(tt[H].location>=0){let I=B[H],G=q[H];if(G===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),I===void 0||I.attribute!==G||G&&I.data!==G.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function x(C,X,et,P){let B={},q=X.attributes,N=0,tt=et.getAttributes();for(let H in tt)if(tt[H].location>=0){let I=q[H];I===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(I=C.instanceColor));let G={};G.attribute=I,I&&I.data&&(G.data=I.data),B[H]=G,N++}r.attributes=B,r.attributesNum=N,r.index=P}function y(){let C=r.newAttributes;for(let X=0,et=C.length;X<et;X++)C[X]=0}function f(C){m(C,0)}function m(C,X){let et=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;et[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),B[C]!==X&&(i.vertexAttribDivisor(C,X),B[C]=X)}function g(){let C=r.newAttributes,X=r.enabledAttributes;for(let et=0,P=X.length;et<P;et++)X[et]!==C[et]&&(i.disableVertexAttribArray(et),X[et]=0)}function M(C,X,et,P,B,q,N){N===!0?i.vertexAttribIPointer(C,X,et,B,q):i.vertexAttribPointer(C,X,et,P,B,q)}function v(C,X,et,P){y();let B=P.attributes,q=et.getAttributes(),N=X.defaultAttributeValues;for(let tt in q){let H=q[tt];if(H.location>=0){let V=B[tt];if(V===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let I=V.normalized,G=V.itemSize,$=t.get(V);if($===void 0)continue;let z=$.buffer,Y=$.type,F=$.bytesPerElement,J=Y===i.INT||Y===i.UNSIGNED_INT||V.gpuType===Jo;if(V.isInterleavedBufferAttribute){let Z=V.data,ft=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Vt=V.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)m(H.location+Ot,Z.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)f(H.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ot=0;Ot<H.locationSize;Ot++)M(H.location+Ot,G/H.locationSize,Y,I,ft*F,(Vt+G/H.locationSize*Ot)*F,J)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)m(H.location+Z,V.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<H.locationSize;Z++)f(H.location+Z);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Z=0;Z<H.locationSize;Z++)M(H.location+Z,G/H.locationSize,Y,I,G*F,G/H.locationSize*Z*F,J)}}else if(N!==void 0){let I=N[tt];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(H.location,I);break;case 3:i.vertexAttrib3fv(H.location,I);break;case 4:i.vertexAttrib4fv(H.location,I);break;default:i.vertexAttrib1fv(H.location,I)}}}}g()}function w(){O();for(let C in n){let X=n[C];for(let et in X){let P=X[et];for(let B in P){let q=P[B];for(let N in q)h(q[N].object),delete q[N];delete P[B]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let X=n[C.id];for(let et in X){let P=X[et];for(let B in P){let q=P[B];for(let N in q)h(q[N].object),delete q[N];delete P[B]}}delete n[C.id]}function _(C){for(let X in n){let et=n[X];for(let P in et){let B=et[P];if(B[C.id]===void 0)continue;let q=B[C.id];for(let N in q)h(q[N].object),delete q[N];delete B[C.id]}}}function T(C){for(let X in n){let et=n[X],P=C.isInstancedMesh===!0?C.id:0,B=et[P];if(B!==void 0){for(let q in B){let N=B[q];for(let tt in N)h(N[tt].object),delete N[tt];delete B[q]}delete et[P],Object.keys(et).length===0&&delete n[X]}}}function O(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:f,disableUnusedAttributes:g}}function Ug(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let u=0;u<h;u++)p+=l[u];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pn&&_!==ei&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(he("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:E}}function Og(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||s;return s=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let x=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?h(null):l();else{let g=r?0:n,M=g*4,v=m.clippingState||null;c.value=v,v=h(x,p,M,u);for(let w=0;w!==M;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,x){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let m=u+y*4,g=p.matrixWorldInverse;o.getNormalMatrix(g),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,v=u;M!==y;++M,v+=4)a.copy(d[M]).applyMatrix4(g,o),a.normal.toArray(f,v),f[v+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Pa=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Nn(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:fn});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=sn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},od=256,Bg=3,zg=20,Pd=256,Id=16,kg=3,Vg=new j,Gg=new Yt,xr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ne(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,p=c.autoClearColor,u=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Gg));let f=new hr(n,s,h);return f.position.copy(o),f.update(c,t),c.autoClear=d,c.autoClearColor=p,c.autoClearDepth=u,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(od,nh(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===pr?this._setSize(t.image.length===0?od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ld(t,!1,!1),n=Math.log2(t)-Bg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Es||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-kg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ld(i,t,e){return new Pa(i,{minFilter:Xn,generateMipmaps:t,type:je,colorSpace:Fr,depthBuffer:e})}function Ia(i,t,e){return new Be({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:gn,blending:fn,depthTest:!1,depthWrite:!1})}function Hg(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wg(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xg(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cd(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hd(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Yo||u===jo)if(t.has(p)){let x=t.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let y=new Pa(x.height);return y.fromEquirectangularTexture(i,p),t.set(p,y),p.addEventListener("dispose",l),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,x=u===Yo||u===jo,y=u===Es||u===pr;if(x||y){let f=e.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new xr(i)),f=x?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let g=p.image;return x&&g&&g.height>0||y&&g&&c(g)?(n===null&&(n=new xr(i)),f=x?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,u){return u===Yo?p.mapping=Es:u===jo&&(p.mapping=pr),p}function c(p){let u=0,x=6;for(let y=0;y<x;y++)p[y]!==void 0&&u++;return u===x}function l(p){let u=p.target;u.removeEventListener("dispose",l);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let f in y)t.update(y[f],i.ARRAY_BUFFER)}function d(x){let y=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let g=y!==null?y.array.length:f.array.length/3-1,M=f.count>=65535?Gr:Vr,v=new M(Math.ceil(g/3)*6,1),w=v.array;if(y!==null){let _=y.array;m=y.version;for(let T=0,O=0;T<g;T+=3){let D=_[T+0],C=_[T+1],X=_[T+2];w[O++]=D,w[O++]=C,w[O++]=C,w[O++]=X,w[O++]=X,w[O++]=D}}else{m=f.version;for(let _=0,T=0;_<g;_+=3){let O=_+0,D=_+1,C=_+2;w[T++]=O,w[T++]=D,w[T++]=D,w[T++]=C,w[T++]=C,w[T++]=O}}v.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,v)}function p(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&d(x)}else d(x);return r.get(x)}function u(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:p,dispose:u}}function Zg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,u){u!==0&&(i.drawElementsInstanced(n,p,r,d*a,u),e.update(p,n,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,u);let y=0;for(let f=0;f<u;f++)y+=p[f];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){let n=new WeakMap,s=new He;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let O=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],M=0;u===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*w*4*d),_=new ps(E,v,w,d);_.type=ei,_.needsUpdate=!0;let T=M*4;for(let D=0;D<d;D++){let C=f[D],X=m[D],et=g[D],P=v*w*4*D;for(let B=0;B<C.count;B++){let q=B*T;u===!0&&(s.fromBufferAttribute(C,B),E[P+q+0]=s.x,E[P+q+1]=s.y,E[P+q+2]=s.z,E[P+q+3]=0),x===!0&&(s.fromBufferAttribute(X,B),E[P+q+4]=s.x,E[P+q+5]=s.y,E[P+q+6]=s.z,E[P+q+7]=0),y===!0&&(s.fromBufferAttribute(et,B),E[P+q+8]=s.x,E[P+q+9]=s.y,E[P+q+10]=s.z,E[P+q+11]=et.itemSize===4?s.w:1)}}p={count:d,texture:_,size:new At(v,w)},n.set(o,p),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<l.length;y++)u+=l[y];let x=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,p=t.get(l,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Qg={[pa]:"LINEAR_TONE_MAPPING",[ma]:"REINHARD_TONE_MAPPING",[ga]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[_a]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[xa]:"CUSTOM_TONE_MAPPING"};function tx(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ce;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Ne(h,d),u=new Ms(-1,1,1,-1,0,1),x=null,y=null,f=!1,m,g=null,M=[],v=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let _=0;_<M.length;_++){let T=M[_];T.setSize&&T.setSize(w,E)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let E=a.width,_=a.height;M.length>0&&o===null&&(o=new We(E,_,{type:je,depthBuffer:!1,stencilBuffer:!1}),c=new We(E,_,{type:je,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(O=>O.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new li(E,_),r===!0&&(l.format=ui,l.type=Fi)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let O=0;O<M.length;O++){let D=M[O];D.setSize&&D.setSize(E,_),T&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(w,E){if(f||w.toneMapping===ti&&M.length===0)return!1;if(g=E,E!==null){let _=E.width,T=E.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(w,E){w.toneMapping=m,f=!0;let _=a,T=o;for(let O=0;O<M.length;O++){let D=M[O];D.enabled!==!1&&(D.render(w,T,_,E),D.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(x!==w.outputColorSpace||y!==w.toneMapping){x=w.outputColorSpace,y=w.toneMapping,d.defines={},Me.getTransfer(x)===Ae&&(d.defines.SRGB_TRANSFER="");let O=Qg[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(g),w.render(p,u),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Dd=new wn,Ld=new li(1,1),Nd=new Xr(1),Ud=new ps,Fd=new To,Od=new Wr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fl(i,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),on(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),on(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),on(e,n)}}function lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Ol(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ol(Ld):r=Dd,e.setTexture2D(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fd,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ol(Nd):r=Od,e.setTextureCube(t||r,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return dx;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(i,t){i.uniform1fv(this.addr,t)}function Sx(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Tx(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Ex(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wx(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Rx(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function Dx(i,t){i.uniform1uiv(this.addr,t)}function Lx(i,t){i.uniform2uiv(this.addr,t)}function Nx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ol(Ld):a=Dd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fd,r[a])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ol(Nd):a=Od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zx(i,t,e){let n=this.cache,s=t.length,r=Fl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function kx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return Tx;case 35674:return Ex;case 35675:return wx;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Dx;case 36294:return Lx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return zx}}var gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},_h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gd(e,l===void 0?new gh(o,i,t):new xh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new _h(o),gd(e,d)),e=d}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Vx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _d=new pe;function Xx(i){Me._getMatrix(_d,Me.workingColorSpace,i);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),o)}else return r}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yx={[pa]:"Linear",[ma]:"Reinhard",[ga]:"Cineon",[Ts]:"ACESFilmic",[_a]:"AgX",[va]:"Neutral",[xa]:"Custom"};function jx(i,t){let e=Yx[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new j;function Zx(){Me.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function Kx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $x(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Qx,t_)}function t_(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(e_,n_)}function n_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i_={[Ss]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function s_(i){return i_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r_={[pr]:"ENVMAP_MODE_REFRACTION"};function a_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o_={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function l_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o_[i.combine]||"ENVMAP_BLENDING_NONE"}function c_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=s_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=a_(e),d=l_(e),p=Jx(e),u=Kx(r),x=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ra).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ra).join(`
`),f.length>0&&(f+=`
`)):(y=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),f=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ve.tonemapping_pars_fragment:"",e.toneMapping!==ti?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=vh(a),a=yd(a,e),a=Md(a,e),o=vh(o),o=yd(o,e),o=Md(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let g=m+y+a,M=m+f+o,v=xd(s,s.VERTEX_SHADER,g),w=xd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,v),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(D){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(v)||"",et=s.getShaderInfoLog(w)||"",P=C.trim(),B=X.trim(),q=et.trim(),N=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,w);else{let H=vd(s,v,"vertex"),V=vd(s,w,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+H+`
`+V)}else P!==""?he("WebGLProgram: Program Info Log:",P):(B===""||q==="")&&(tt=!1);tt&&(D.diagnostics={runnable:N,programLog:P,vertexShader:{log:B,prefix:y},fragmentShader:{log:q,prefix:f}})}s.deleteShader(v),s.deleteShader(w),_=new gr(s,x),T=$x(s,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Gx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=w,this}var h_=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mh(t),e.set(t,n)),n}},Mh=class{constructor(t){this.id=h_++,this.code=t,this.usedTimes=0}};function u_(i){return i===ns||i===Ea||i===wa}function d_(i,t,e,n,s,r){let a=new zr,o=new yh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,T,O,D,C,X){let et=D.fog,P=C.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||B,q),tt=p[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&he("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,I=V!==void 0?V.length:0,G=0;P.morphAttributes.position!==void 0&&(G=1),P.morphAttributes.normal!==void 0&&(G=2),P.morphAttributes.color!==void 0&&(G=3);let $,z,Y,F;if(tt){let wt=yi[tt];$=wt.vertexShader,z=wt.fragmentShader}else{$=_.vertexShader,z=_.fragmentShader;let wt=o.getVertexShaderStage(_),ne=o.getFragmentShaderStage(_);o.update(_,wt,ne),Y=wt.id,F=ne.id}let J=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),ft=C.isInstancedMesh===!0,Vt=C.isBatchedMesh===!0,Ot=!!_.map,Zt=!!_.matcap,Gt=!!N,ht=Gt&&N.isPMREMTexture===!0,Lt=!!_.aoMap,Tt=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Bt=!!_.displacementMap,Xt=!!_.emissiveMap,oe=!!_.metalnessMap,ee=!!_.roughnessMap,st=_.anisotropy>0,U=_.clearcoat>0,Ct=_.diffuseRoughness>0,Pt=_.dispersion>0,Ht=_.retroreflectivity>0,gt=_.iridescence>0,Jt=_.sheen>0,Mt=_.transmission>0,It=st&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,S=U&&!!_.clearcoatNormalMap,W=U&&!!_.clearcoatRoughnessMap,dt=Ct&&!!_.diffuseRoughnessMap,pt=gt&&!!_.iridescenceMap,vt=gt&&!!_.iridescenceThicknessMap,yt=Jt&&!!_.sheenColorMap,lt=Jt&&!!_.sheenRoughnessMap,mt=!!_.specularMap,Nt=!!_.specularColorMap,k=!!_.specularIntensityMap,at=Mt&&!!_.transmissionMap,rt=Mt&&!!_.thicknessMap,Ft=!!_.gradientMap,it=!!_.alphaMap,_t=_.alphaTest>0,Dt=!!_.alphaHash,Rt=!!_.extensions,ot=ti;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ot=i.toneMapping);let St=ht?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,kt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:z,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:F,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Vt,batchingColor:Vt&&C._colorsTexture!==null,instancing:ft,instancingColor:ft&&C.instanceColor!==null,instancingMorph:ft&&C.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:Zt,envMap:Gt,envMapMode:Gt&&N.mapping,envMapPMREM:ht,envMapMaxLod:ht?St.length-1:null,envMapSize:ht?St[0].width:null,aoMap:Lt,lightMap:Tt,bumpMap:Ut,normalMap:Et,displacementMap:Bt,emissiveMap:Xt,normalMapObjectSpace:Et&&_.normalMapType===ku,normalMapTangentSpace:Et&&_.normalMapType===Aa,packedNormalMap:Et&&_.normalMapType===Aa&&u_(_.normalMap.format),metalnessMap:oe,roughnessMap:ee,anisotropy:st,anisotropyMap:It,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Ct,diffuseRoughnessMap:dt,dispersion:Pt,retroreflection:Ht,iridescence:gt,iridescenceMap:pt,iridescenceThicknessMap:vt,sheen:Jt,sheenColorMap:yt,sheenRoughnessMap:lt,specularMap:mt,specularColorMap:Nt,specularIntensityMap:k,transmission:Mt,transmissionMap:at,thicknessMap:rt,gradientMap:Ft,opaque:_.transparent===!1&&_.blending===fr&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:Dt,combine:_.combine,mapUv:Ot&&u(_.map.channel),aoMapUv:Lt&&u(_.aoMap.channel),lightMapUv:Tt&&u(_.lightMap.channel),bumpMapUv:Ut&&u(_.bumpMap.channel),normalMapUv:Et&&u(_.normalMap.channel),displacementMapUv:Bt&&u(_.displacementMap.channel),emissiveMapUv:Xt&&u(_.emissiveMap.channel),metalnessMapUv:oe&&u(_.metalnessMap.channel),roughnessMapUv:ee&&u(_.roughnessMap.channel),anisotropyMapUv:It&&u(_.anisotropyMap.channel),clearcoatMapUv:R&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(_.sheenRoughnessMap.channel),specularMapUv:mt&&u(_.specularMap.channel),specularColorMapUv:Nt&&u(_.specularColorMap.channel),specularIntensityMapUv:k&&u(_.specularIntensityMap.channel),transmissionMapUv:at&&u(_.transmissionMap.channel),thicknessMapUv:rt&&u(_.thicknessMap.channel),alphaMapUv:it&&u(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Et||st),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ot||it),fog:!!et,useFog:_.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:G,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:Xt&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Rt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&_.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function y(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)T.push(O),T.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(f(T,_),m(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function f(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function g(_){let T=p[_.type],O;if(T){let D=yi[T];O=Cn.clone(D.uniforms)}else O=_.uniforms;return O}function M(_,T){let O=h.get(T);return O!==void 0?++O.usedTimes:(O=new c_(i,T,_,s),l.push(O),h.set(T,O)),O}function v(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:g,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:E}}function f_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ed(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,x,y,f,m){let g=i[t];return g===void 0?(g={id:p.id,object:p,geometry:u,material:x,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:f,group:m},i[t]=g):(g.id=p.id,g.object=p,g.geometry=u,g.material=x,g.materialVariant=a(p),g.groupOrder=y,g.renderOrder=p.renderOrder,g.z=f,g.group=m),t++,g}function c(p,u,x,y,f,m,g){g.reversedDepth===!0&&(f=-f);let M=o(p,u,x,y,f,m);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function l(p,u,x,y,f,m){let g=o(p,u,x,y,f,m);x.transmission>0?n.unshift(g):x.transparent===!0?s.unshift(g):e.unshift(g)}function h(p,u){e.length>1&&e.sort(p||p_),n.length>1&&n.sort(u||Td),s.length>1&&s.sort(u||Td)}function d(){for(let p=t,u=i.length;p<u;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function m_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ed,i.set(n,[a])):s>=r.length?(a=new Ed,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Yt};break;case"SpotLight":e={position:new j,direction:new j,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function x_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var __=0;function v_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y_(i){let t=new g_,e=x_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new ue,a=new ue;function o(l){let h=0,d=0,p=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let u=0,x=0,y=0,f=0,m=0,g=0,M=0,v=0,w=0,E=0,_=0,T=0,O=0,D=0;l.sort(v_);for(let X=0,et=l.length;X<et;X++){let P=l[X],B=P.color,q=P.intensity,N=P.distance,tt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ns?tt=P.shadow.map.texture:tt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*q,d+=B.g*q,p+=B.b*q;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],q);D++}else if(P.isSunLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,I=e.get(P);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=I,n.sunShadowMap[x]=tt;let G=V.getViewportCount();for(let $=0;$<G;$++)n.sunShadowMatrix[y+$]=V.getMatrix($),n.sunShadowCascade[y+$]=V._cascadeData[$];y+=G,x++}n.sun[u]=H,u++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,I=e.get(P);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=H,f++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(B).multiplyScalar(q),H.distance=N,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[g]=H;let V=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,V.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[g]=V.matrix,P.castShadow){let I=e.get(P);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,n.spotShadow[g]=I,n.spotShadowMap[g]=tt,_++}g++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(B).multiplyScalar(q),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=H,M++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let V=P.shadow,I=e.get(P);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,I.shadowCameraNear=V.camera.near,I.shadowCameraFar=V.camera.far,n.pointShadow[m]=I,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=H,m++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(q),H.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[v]=H,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let C=n.hash;(C.sunLength!==u||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==M||C.hemiLength!==v||C.numSunShadows!==x||C.numDirectionalShadows!==w||C.numPointShadows!==E||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==D)&&(n.sun.length=u,n.directional.length=f,n.spot.length=g,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-O,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=D,C.sunLength=u,C.directionalLength=f,C.pointLength=m,C.spotLength=g,C.rectAreaLength=M,C.hemiLength=v,C.numSunShadows=x,C.numDirectionalShadows=w,C.numPointShadows=E,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=D,n.version=__++)}function c(l,h){let d=0,p=0,u=0,x=0,y=0,f=0,m=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){let v=l[g];if(v.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),x++}else if(v.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:n}}function wd(i){let t=new y_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function M_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wd(i),t.set(s,[o])):r>=a.length?(o=new wd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],E_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Ad=new ue,Ca=new j,mh=new j;function w_(i,t,e){let n=new ji,s=new At,r=new At,a=new He,o=new lr,c=new Lo,l={},h=e.maxTextureSize,d={[es]:gn,[gn]:es,[rn]:rn},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let x=new Ce;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(x,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(E,_,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Mu&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),X=i.state;X.setBlending(fn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let et=m!==this.type;et&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=E.length;P<B;P++){let q=E[P],N=q.shadow;if(N===void 0){he("WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let tt=N.getFrameExtents();s.multiply(tt),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||et===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===dr){if(q.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new We(s.x,s.y,{format:ns,type:je,minFilter:sn,magFilter:sn,generateMipmaps:!1}),N.map.texture.name=q.name+".shadowMap",N.map.depthTexture=new li(s.x,s.y,ei),N.map.depthTexture.name=q.name+".shadowMapDepth",N.map.depthTexture.format=Li,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ke,N.map.depthTexture.magFilter=Ke}else q.isPointLight?(N.map=new Pa(s.x),N.map.depthTexture=new Xr(s.x,hi)):(N.map=new We(s.x,s.y),N.map.depthTexture=new li(s.x,s.y,hi)),N.map.depthTexture.name=q.name+".shadowMap",N.map.depthTexture.format=Li,this.type===Ss?(N.map.depthTexture.compareFunction=H?Kc:Jc,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ke,N.map.depthTexture.magFilter=Ke);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();q.isPointLight!==!0&&N.updateMatrices(q,T);let I=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:T.layers;for(let G=0;G<V;G++){let $=N.getCamera(G);if(q.isPointLight){let z=N.camera,Y=N.matrix,F=q.distance||z.far;F!==z.far&&(z.far=F,z.updateProjectionMatrix()),Ca.setFromMatrixPosition(q.matrixWorld),z.position.copy(Ca),mh.copy(z.position),mh.add(T_[G]),z.up.copy(E_[G]),z.lookAt(mh),z.updateMatrixWorld(),Y.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Ad.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ad,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,G),i.clear();else{G===0&&(i.setRenderTarget(N.map),i.clear());let z=N.getViewport(G);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),X.viewport(a)}n=N.getFrustum(G),v(_,T,$,q,I,this.type)}N.isPointLightShadow!==!0&&this.type===dr&&g(N,T),N.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(O,D,C)};function g(E,_){let T=t.update(y);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new We(s.x,s.y,{format:ns,type:je}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,T,p,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,T,u,y,null)}function M(E,_,T,O){let D=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)D=C;else if(D=T.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let X=D.uuid,et=_.uuid,P=l[X];P===void 0&&(P={},l[X]=P);let B=P[et];B===void 0&&(B=D.clone(),P[et]=B,_.addEventListener("dispose",w)),D=B}if(D.visible=_.visible,D.wireframe=_.wireframe,O===dr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:d[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=T}return D}function v(E,_,T,O,D,C){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===dr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let P=t.update(E),B=E.material;if(Array.isArray(B)){let q=P.groups;for(let N=0,tt=q.length;N<tt;N++){let H=q[N],V=B[H.materialIndex];if(V&&V.visible){let I=M(E,V,O,C);E.onBeforeShadow(i,E,_,T,P,I,H),i.renderBufferDirect(T,null,P,I,E,H),E.onAfterShadow(i,E,_,T,P,I,H)}}}else if(B.visible){let q=M(E,B,O,C);E.onBeforeShadow(i,E,_,T,P,q,null),i.renderBufferDirect(T,null,P,q,E,null),E.onAfterShadow(i,E,_,T,P,q,null)}}let et=E.children;for(let P=0,B=et.length;P<B;P++)v(et[P],_,T,O,D,C)}function w(E){E.target.removeEventListener("dispose",w);for(let T in l){let O=l[T],D=E.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function A_(i,t){function e(){let k=!1,at=new He,rt=null,Ft=new He(0,0,0,0);return{setMask:function(it){rt!==it&&!k&&(i.colorMask(it,it,it,it),rt=it)},setLocked:function(it){k=it},setClear:function(it,_t,Dt,Rt,ot){ot===!0&&(it*=Rt,_t*=Rt,Dt*=Rt),at.set(it,_t,Dt,Rt),Ft.equals(at)===!1&&(i.clearColor(it,_t,Dt,Rt),Ft.copy(at))},reset:function(){k=!1,rt=null,Ft.set(-1,0,0,0)}}}function n(){let k=!1,at=!1,rt=null,Ft=null,it=null;return{setReversed:function(_t){if(at!==_t){let Dt=t.get("EXT_clip_control");_t?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),at=_t;let Rt=it;it=null,this.setClear(Rt)}},getReversed:function(){return at},setTest:function(_t){_t?Z(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!k&&(i.depthMask(_t),rt=_t)},setFunc:function(_t){if(at&&(_t=Ku[_t]),Ft!==_t){switch(_t){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=_t}},setLocked:function(_t){k=_t},setClear:function(_t){it!==_t&&(it=_t,at&&(_t=1-_t),i.clearDepth(_t))},reset:function(){k=!1,rt=null,Ft=null,it=null,at=!1}}}function s(){let k=!1,at=null,rt=null,Ft=null,it=null,_t=null,Dt=null,Rt=null,ot=null;return{setTest:function(St){k||(St?Z(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(St){at!==St&&!k&&(i.stencilMask(St),at=St)},setFunc:function(St,kt,wt){(rt!==St||Ft!==kt||it!==wt)&&(i.stencilFunc(St,kt,wt),rt=St,Ft=kt,it=wt)},setOp:function(St,kt,wt){(_t!==St||Dt!==kt||Rt!==wt)&&(i.stencilOp(St,kt,wt),_t=St,Dt=kt,Rt=wt)},setLocked:function(St){k=St},setClear:function(St){ot!==St&&(i.clearStencil(St),ot=St)},reset:function(){k=!1,at=null,rt=null,Ft=null,it=null,_t=null,Dt=null,Rt=null,ot=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},p={},u=new WeakMap,x=[],y=null,f=!1,m=null,g=null,M=null,v=null,w=null,E=null,_=null,T=new Yt(0,0,0),O=0,D=!1,C=null,X=null,et=null,P=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=tt>=2);let V=null,I={},G=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),z=new He().fromArray(G),Y=new He().fromArray($);function F(k,at,rt,Ft){let it=new Uint8Array(4),_t=i.createTexture();i.bindTexture(k,_t),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<rt;Dt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(at+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return _t}let J={};J[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Js),Ut(!1),Et(Fc),Z(i.CULL_FACE),Lt(fn);function Z(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ft(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Vt(k,at){return p[k]!==at?(i.bindFramebuffer(k,at),p[k]=at,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=at),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ot(k,at){let rt=x,Ft=!1;if(k){rt=u.get(at),rt===void 0&&(rt=[],u.set(at,rt));let it=k.textures;if(rt.length!==it.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Dt=it.length;_t<Dt;_t++)rt[_t]=i.COLOR_ATTACHMENT0+_t;rt.length=it.length,Ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(rt)}function Zt(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let Gt={[Qn]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};Gt[Tu]=i.MIN,Gt[Eu]=i.MAX;let ht={[bs]:i.ZERO,[wu]:i.ONE,[Au]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[fa]:i.DST_COLOR,[da]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(k,at,rt,Ft,it,_t,Dt,Rt,ot,St){if(k===fn){f===!0&&(ft(i.BLEND),f=!1);return}if(f===!1&&(Z(i.BLEND),f=!0),k!==qo){if(k!==m||St!==D){if((g!==Qn||w!==Qn)&&(i.blendEquation(i.FUNC_ADD),g=Qn,w=Qn),St)switch(k){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",k);break}else switch(k){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",k);break}M=null,v=null,E=null,_=null,T.set(0,0,0),O=0,m=k,D=St}return}it=it||at,_t=_t||rt,Dt=Dt||Ft,(at!==g||it!==w)&&(i.blendEquationSeparate(Gt[at],Gt[it]),g=at,w=it),(rt!==M||Ft!==v||_t!==E||Dt!==_)&&(i.blendFuncSeparate(ht[rt],ht[Ft],ht[_t],ht[Dt]),M=rt,v=Ft,E=_t,_=Dt),(Rt.equals(T)===!1||ot!==O)&&(i.blendColor(Rt.r,Rt.g,Rt.b,ot),T.copy(Rt),O=ot),m=k,D=!1}function Tt(k,at){k.side===rn?ft(i.CULL_FACE):Z(i.CULL_FACE);let rt=k.side===gn;at&&(rt=!rt),Ut(rt),k.blending===fr&&k.transparent===!1?Lt(fn):Lt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ft=k.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Xt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function Et(k){k!==vu?(Z(i.CULL_FACE),k!==X&&(k===Fc?i.cullFace(i.BACK):k===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),X=k}function Bt(k){k!==et&&(N&&i.lineWidth(k),et=k)}function Xt(k,at,rt){k?(Z(i.POLYGON_OFFSET_FILL),(P!==at||B!==rt)&&(P=at,B=rt,a.getReversed()&&(at=-at,rt=-rt),i.polygonOffset(at,rt))):ft(i.POLYGON_OFFSET_FILL)}function oe(k){k?Z(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function ee(k){k===void 0&&(k=i.TEXTURE0+q-1),V!==k&&(i.activeTexture(k),V=k)}function st(k,at,rt){rt===void 0&&(V===null?rt=i.TEXTURE0+q-1:rt=V);let Ft=I[rt];Ft===void 0&&(Ft={type:void 0,texture:void 0},I[rt]=Ft),(Ft.type!==k||Ft.texture!==at)&&(V!==rt&&(i.activeTexture(rt),V=rt),i.bindTexture(k,at||J[k]),Ft.type=k,Ft.texture=at)}function U(){let k=I[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function gt(){try{i.texSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function It(){try{i.texStorage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function S(){try{i.texImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function W(){try{i.texImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function dt(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function pt(k,at){d[k]!==at&&(i.pixelStorei(k,at),d[k]=at)}function vt(k){z.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),z.copy(k))}function yt(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function lt(k,at){let rt=l.get(at);rt===void 0&&(rt=new WeakMap,l.set(at,rt));let Ft=rt.get(k);Ft===void 0&&(Ft=i.getUniformBlockIndex(at,k.name),i.uniformBlockBinding(at,Ft,Ft),rt.set(k,Ft))}function mt(k,at,rt){let it=l.get(at).get(k);c[it]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,rt),c[it]=rt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,I={},p={},c={},u=new WeakMap,x=[],y=null,f=!1,m=null,g=null,M=null,v=null,w=null,E=null,_=null,T=new Yt(0,0,0),O=0,D=!1,C=null,X=null,et=null,P=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ft,bindFramebuffer:Vt,drawBuffers:Ot,useProgram:Zt,setBlending:Lt,setMaterial:Tt,setFlipSided:Ut,setCullFace:Et,setLineWidth:Bt,setPolygonOffset:Xt,setScissorTest:oe,activeTexture:ee,bindTexture:st,unbindTexture:U,compressedTexImage2D:Ct,compressedTexImage3D:Pt,texImage2D:S,texImage3D:W,pixelStorei:pt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:mt,texStorage2D:It,texStorage3D:R,texSubImage2D:Ht,texSubImage3D:gt,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Mt,scissor:vt,viewport:yt,reset:Nt}}function C_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,d=new Set,p,u=new WeakMap,x=new Set,y=new FinalizationRegistry(R=>x.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return f?new OffscreenCanvas(R,S):Br("canvas")}function g(R,S,W){let dt=1,pt=It(R);if((pt.width>W||pt.height>W)&&(dt=W/Math.max(pt.width,pt.height)),dt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(dt*pt.width),yt=Math.floor(dt*pt.height);p===void 0&&(p=m(vt,yt));let lt=S?m(vt,yt):p;return lt.width=vt,lt.height=yt,lt.getContext("2d").drawImage(R,0,0,vt,yt),he("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+vt+"x"+yt+")."),lt}else return"data"in R&&he("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,S,W,dt,pt,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;dt&&(yt=t.get("EXT_texture_norm16"),yt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=S;if(S===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8),W===i.UNSIGNED_SHORT&&yt&&(lt=yt.R16_EXT),W===i.SHORT&&yt&&(lt=yt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8),W===i.UNSIGNED_SHORT&&yt&&(lt=yt.RG16_EXT),W===i.SHORT&&yt&&(lt=yt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGB16_EXT),W===i.SHORT&&yt&&(lt=yt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),S===i.RGBA){let mt=vt?Or:Me.getTransfer(pt);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=mt===Ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&yt&&(lt=yt.RGBA16_EXT),W===i.SHORT&&yt&&(lt=yt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(R,S){let W;return R?S===null||S===hi||S===Fi?W=i.DEPTH24_STENCIL8:S===ei?W=i.DEPTH32F_STENCIL8:S===mr&&(W=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===Fi?W=i.DEPTH_COMPONENT24:S===ei?W=i.DEPTH_COMPONENT32F:S===mr&&(W=i.DEPTH_COMPONENT16),W}function T(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function O(R){let S=new WeakRef(R);n.get(R).__ref=S,x.add(S),y.register(R,S,S)}function D(R){let S=n.get(R).__ref;S!==void 0&&(x.delete(S),y.unregister(S))}function C(R){et(R.target)}function X(R){P(R.target)}function et(R){R.removeEventListener("dispose",C),D(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",X),D(R),tt(R)}function B(){for(let R of x){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):et(S))}x.clear(),d.clear()}function q(R){let S=n.get(R);if(S.__webglInit===void 0)return;let W=R.source,dt=u.get(W);if(dt){let pt=dt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&N(R),Object.keys(dt).length===0&&u.delete(W)}n.remove(R)}function N(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let W=R.source,dt=u.get(W);delete dt[S.__cacheKey],a.memory.textures--}function tt(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&et(W),R.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(S.__webglFramebuffer[pt]))for(let vt=0;vt<S.__webglFramebuffer[pt].length;vt++)i.deleteFramebuffer(S.__webglFramebuffer[pt][vt]);else i.deleteFramebuffer(S.__webglFramebuffer[pt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pt])}else{if(Array.isArray(S.__webglFramebuffer))for(let pt=0;pt<S.__webglFramebuffer.length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[pt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pt=0;pt<S.__webglColorRenderbuffer.length;pt++)S.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=R.textures;for(let pt=0,vt=dt.length;pt<vt;pt++){let yt=n.get(dt[pt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(dt[pt])}n.remove(R)}let H=0;function V(){H=0}function I(){return H}function G(R){H=R}function $(){let R=H;return R>=s.maxTextures&&he("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Y(R,S){let W=n.get(R);if(R.isVideoTexture&&Jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let dt=R.image;if(dt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(W,R,S);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function F(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Tt(W,R,S);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function J(R,S){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Tt(W,R,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function Z(R,S){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Ut(W,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let ft={[Jn]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Vt={[Ke]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Gu]:i.NEVER,[$c]:i.ALWAYS,[Hu]:i.LESS,[Jc]:i.LEQUAL,[Wu]:i.EQUAL,[Kc]:i.GEQUAL,[Xu]:i.GREATER,[qu]:i.NOTEQUAL};function Zt(R,S){if(S.type===ei&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===Zo||S.magFilter===ya||S.magFilter===Xn||S.minFilter===sn||S.minFilter===Zo||S.minFilter===ya||S.minFilter===Xn)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ft[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ft[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ft[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Vt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Vt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ke||S.minFilter!==ya&&S.minFilter!==Xn||S.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C),O(S));let dt=S.source,pt=u.get(dt);pt===void 0&&(pt={},u.set(dt,pt));let vt=z(S);if(vt!==R.__cacheKey){pt[vt]===void 0&&(pt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),pt[vt].usedTimes++;let yt=pt[R.__cacheKey];yt!==void 0&&(pt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&N(S)),R.__cacheKey=vt,R.__webglTexture=pt[vt].texture}return W}function ht(R,S,W){return Math.floor(Math.floor(R/W)/S)}function Lt(R,S,W,dt){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,dt,S.data);else{vt.sort((k,at)=>k.start-at.start);let yt=0;for(let k=1;k<vt.length;k++){let at=vt[yt],rt=vt[k],Ft=at.start+at.count,it=ht(rt.start,S.width,4),_t=ht(at.start,S.width,4);rt.start<=Ft+1&&it===_t&&ht(rt.start+rt.count-1,S.width,4)===it?at.count=Math.max(at.count,rt.start+rt.count-at.start):(++yt,vt[yt]=rt)}vt.length=yt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let k=0,at=vt.length;k<at;k++){let rt=vt[k],Ft=Math.floor(rt.start/4),it=Math.ceil(rt.count/4),_t=Ft%S.width,Dt=Math.floor(Ft/S.width),Rt=it,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Dt,Rt,ot,W,dt,S.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function Tt(R,S,W){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let pt=Gt(R,S),vt=S.source;e.bindTexture(dt,R.__webglTexture,i.TEXTURE0+W);let yt=n.get(vt);if(vt.version!==yt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ot=Me.getPrimaries(Me.workingColorSpace),St=S.colorSpace===di?null:Me.getPrimaries(S.colorSpace),kt=S.colorSpace===di||ot===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let mt=g(S.image,!1,s.maxTextureSize);mt=Mt(S,mt);let Nt=r.convert(S.format,S.colorSpace),k=r.convert(S.type),at=E(S.internalFormat,Nt,k,S.normalized,S.colorSpace,S.isVideoTexture);Zt(dt,S);let rt,Ft=S.mipmaps,it=S.isVideoTexture!==!0,_t=yt.__version===void 0||pt===!0,Dt=vt.dataReady,Rt=T(S,mt);if(S.isDepthTexture)at=_(S.format===ui,S.type),_t&&(it?e.texStorage2D(i.TEXTURE_2D,1,at,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,at,mt.width,mt.height,0,Nt,k,null));else if(S.isDataTexture)if(Ft.length>0){it&&_t&&e.texStorage2D(i.TEXTURE_2D,Rt,at,Ft[0].width,Ft[0].height);for(let ot=0,St=Ft.length;ot<St;ot++)rt=Ft[ot],it?Dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,k,rt.data):e.texImage2D(i.TEXTURE_2D,ot,at,rt.width,rt.height,0,Nt,k,rt.data);S.generateMipmaps=!1}else it?(_t&&e.texStorage2D(i.TEXTURE_2D,Rt,at,mt.width,mt.height),Dt&&Lt(S,mt,Nt,k)):e.texImage2D(i.TEXTURE_2D,0,at,mt.width,mt.height,0,Nt,k,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,at,Ft[0].width,Ft[0].height,mt.depth);for(let ot=0,St=Ft.length;ot<St;ot++)if(rt=Ft[ot],S.format!==xn)if(Nt!==null)if(it){if(Dt)if(S.layerUpdates.size>0){let kt=lh(rt.width,rt.height,S.format,S.type);for(let wt of S.layerUpdates){let ne=rt.data.subarray(wt*kt/rt.data.BYTES_PER_ELEMENT,(wt+1)*kt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,wt,rt.width,rt.height,1,Nt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,rt.width,rt.height,mt.depth,Nt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,at,rt.width,rt.height,mt.depth,0,rt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,rt.width,rt.height,mt.depth,Nt,k,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,at,rt.width,rt.height,mt.depth,0,Nt,k,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{it&&_t&&e.texStorage2D(i.TEXTURE_2D,Rt,at,Ft[0].width,Ft[0].height);for(let ot=0,St=Ft.length;ot<St;ot++)rt=Ft[ot],S.format!==xn?Nt!==null?it?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,at,rt.width,rt.height,0,rt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,rt.width,rt.height,Nt,k,rt.data):e.texImage2D(i.TEXTURE_2D,ot,at,rt.width,rt.height,0,Nt,k,rt.data)}else if(S.isDataArrayTexture)if(it){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,at,mt.width,mt.height,mt.depth),Dt)if(S.layerUpdates.size>0){let ot=lh(mt.width,mt.height,S.format,S.type);for(let St of S.layerUpdates){let kt=mt.data.subarray(St*ot/mt.data.BYTES_PER_ELEMENT,(St+1)*ot/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,mt.width,mt.height,1,Nt,k,kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,k,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,mt.width,mt.height,mt.depth,0,Nt,k,mt.data);else if(S.isData3DTexture)it?(_t&&e.texStorage3D(i.TEXTURE_3D,Rt,at,mt.width,mt.height,mt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,k,mt.data)):e.texImage3D(i.TEXTURE_3D,0,at,mt.width,mt.height,mt.depth,0,Nt,k,mt.data);else if(S.isFramebufferTexture){if(_t)if(it)e.texStorage2D(i.TEXTURE_2D,Rt,at,mt.width,mt.height);else{let ot=mt.width,St=mt.height;for(let kt=0;kt<Rt;kt++)e.texImage2D(i.TEXTURE_2D,kt,at,ot,St,0,Nt,k,null),ot>>=1,St>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),mt.parentNode!==ot){ot.appendChild(mt),d.add(S),ot.onpaint=St=>{let kt=St.changedElements;for(let wt of d)kt.includes(wt.image)&&(wt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let kt=i.RGBA,wt=i.RGBA,ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,kt,wt,ne,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(it&&_t){let ot=It(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Rt,at,ot.width,ot.height)}for(let ot=0,St=Ft.length;ot<St;ot++)rt=Ft[ot],it?Dt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Nt,k,rt):e.texImage2D(i.TEXTURE_2D,ot,at,Nt,k,rt);S.generateMipmaps=!1}else if(it){if(_t){let ot=It(mt);e.texStorage2D(i.TEXTURE_2D,Rt,at,ot.width,ot.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,k,mt)}else e.texImage2D(i.TEXTURE_2D,0,at,Nt,k,mt);M(S)&&S.mipmapsAutoUpdate===!0&&v(dt),yt.__version=vt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ut(R,S,W){if(S.image.length!==6)return;let dt=Gt(R,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let vt=n.get(pt);if(pt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let yt=Me.getPrimaries(Me.workingColorSpace),lt=S.colorSpace===di?null:Me.getPrimaries(S.colorSpace),mt=S.colorSpace===di||yt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Nt=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,at=[];for(let wt=0;wt<6;wt++)!Nt&&!k?at[wt]=g(S.image[wt],!0,s.maxCubemapSize):at[wt]=k?S.image[wt].image:S.image[wt],at[wt]=Mt(S,at[wt]);let rt=at[0],Ft=r.convert(S.format,S.colorSpace),it=r.convert(S.type),_t=E(S.internalFormat,Ft,it,S.normalized,S.colorSpace),Dt=S.isVideoTexture!==!0,Rt=vt.__version===void 0||dt===!0,ot=pt.dataReady,St=T(S,rt);Zt(i.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(_t=_(S.format===ui,S.type),Rt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,rt.width,rt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,rt.width,rt.height,0,Ft,it,null)}else if(Nt){Dt&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,_t,rt.width,rt.height);for(let wt=0;wt<6;wt++){kt=at[wt].mipmaps;for(let ne=0;ne<kt.length;ne++){let Qt=kt[ne];S.format!==xn?Ft!==null?Dt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,Qt.width,Qt.height,Ft,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,_t,Qt.width,Qt.height,0,Qt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,0,0,Qt.width,Qt.height,Ft,it,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne,_t,Qt.width,Qt.height,0,Ft,it,Qt.data)}}}else{if(kt=S.mipmaps,Dt&&Rt){kt.length>0&&St++;let wt=It(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,_t,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(k){Dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at[wt].width,at[wt].height,Ft,it,at[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,at[wt].width,at[wt].height,0,Ft,it,at[wt].data);for(let ne=0;ne<kt.length;ne++){let _e=kt[ne].image[wt].image;Dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,_e.width,_e.height,Ft,it,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,_t,_e.width,_e.height,0,Ft,it,_e.data)}}else{Dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Ft,it,at[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,_t,Ft,it,at[wt]);for(let ne=0;ne<kt.length;ne++){let Qt=kt[ne];Dt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,0,0,Ft,it,Qt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ne+1,_t,Ft,it,Qt.image[wt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),vt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Et(R,S,W,dt,pt,vt){let yt=r.convert(W.format,W.colorSpace),lt=r.convert(W.type),mt=E(W.internalFormat,yt,lt,W.normalized,W.colorSpace),Nt=n.get(S),k=n.get(W);if(k.__renderTarget=S,!Nt.__hasExternalTextures){let at=Math.max(1,S.width>>vt),rt=Math.max(1,S.height>>vt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,vt,mt,at,rt,S.depth,0,yt,lt,null):e.texImage2D(pt,vt,mt,at,rt,0,yt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,pt,k.__webglTexture,0,Ht(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,pt,k.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(R,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let dt=S.depthTexture,pt=dt&&dt.isDepthTexture?dt.type:null,vt=_(S.stencilBuffer,pt),yt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(S),vt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(S),vt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,vt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let dt=S.textures;for(let pt=0;pt<dt.length;pt++){let vt=dt[pt],yt=r.convert(vt.format,vt.colorSpace),lt=r.convert(vt.type),mt=E(vt.internalFormat,yt,lt,vt.normalized,vt.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(S),mt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(R,S,W){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(S.depthTexture);pt.__renderTarget=S;let vt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!pt.__webglTexture||vt.width!==S.width||vt.height!==S.height)&&(vt.width=S.width,vt.height=S.height,S.depthTexture.needsUpdate=!0),dt?Z(S.depthTexture,0):Y(S.depthTexture,0);let yt=pt.__webglTexture,lt=Ht(S),mt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Nt=S.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Li)gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,yt,0);else if(S.depthTexture.format===ui)gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,yt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(R){let S=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let dt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",pt)};dt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=dt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)Xt(S.__webglFramebuffer[dt],R,dt);else R.texture.mipmaps.length>0?Xt(S.__webglFramebuffer[0],R,0):Xt(S.__webglFramebuffer,R,0);else if(W){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Bt(S.__webglDepthbuffer[dt],R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,vt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Bt(S.__webglDepthbuffer,R,!1);else{let pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,S,W){let dt=n.get(R);S!==void 0&&Et(dt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&oe(R)}function st(R){let S=R.texture,W=n.get(R),dt=n.get(S);R.addEventListener("dispose",X),O(R);let pt=R.textures,vt=R.isWebGLCubeRenderTarget===!0,yt=pt.length>1;if(yt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),vt){W.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0){W.__webglFramebuffer[lt]=[];for(let mt=0;mt<S.mipmaps.length;mt++)W.__webglFramebuffer[lt][mt]=i.createFramebuffer()}else W.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)W.__webglFramebuffer[lt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(yt)for(let lt=0,mt=pt.length;lt<mt;lt++){let Nt=n.get(pt[lt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let mt=pt[lt];W.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[lt]);let Nt=r.convert(mt.format,mt.colorSpace),k=r.convert(mt.type),at=E(mt.internalFormat,Nt,k,mt.normalized,mt.colorSpace,R.isXRRenderTarget===!0),rt=Ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,at,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,W.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)Et(W.__webglFramebuffer[lt][mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else Et(W.__webglFramebuffer[lt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let lt=0,mt=pt.length;lt<mt;lt++){let Nt=pt[lt],k=n.get(Nt),at=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,k.__webglTexture),Zt(at,Nt),Et(W.__webglFramebuffer,R,Nt,i.COLOR_ATTACHMENT0+lt,at,0),M(Nt)&&v(at)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,dt.__webglTexture),Zt(lt,S),S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)Et(W.__webglFramebuffer[mt],R,S,i.COLOR_ATTACHMENT0,lt,mt);else Et(W.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,lt,0);M(S)?v(lt):S.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&oe(R)}function U(R){let S=R.textures;for(let W=0,dt=S.length;W<dt;W++){let pt=S[W];if(M(pt)&&pt.mipmapsAutoUpdate===!0){let vt=w(R),yt=n.get(pt).__webglTexture;e.bindTexture(vt,yt),v(vt),e.unbindTexture()}}}let Ct=[];function Pt(R){if(R.samples>0){if(gt(R)===!1){let S=R.textures,W=R.width,dt=R.height,pt=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),lt=S.length>1;if(lt)for(let Nt=0;Nt<S.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Nt=0;Nt<S.length;Nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Nt]);let k=n.get(S[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,W,dt,0,0,W,dt,pt,i.NEAREST),c===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+Nt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ct.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Nt=0;Nt<S.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Nt]);let k=n.get(S[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Jt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Mt(R,S){let W=R.colorSpace,dt=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Fr&&W!==di&&(Me.getTransfer(W)===Ae?(dt!==xn||pt!==pn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",W)),S}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=V,this.getTextureUnits=I,this.setTextureUnits=G,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=Z,this.rebindTextures=ee,this.setupRenderTarget=st,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=gt,this.dispose=B}function R_(i,t){function e(n,s=di){let r,a=Me.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Jo)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===jc)return i.RGB;if(n===xn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===el)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Ma||n===Sa||n===ba||n===Ta)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===Ea||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===El||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===wa||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,u=null,x=null,y=typeof XRWebGLBinding<"u",f=new Sh,m={},g=e.getContextAttributes(),M=null,v=null,w=[],E=[],_=new At,T=null,O=null,D=new yn;D.viewport=new He;let C=new yn;C.viewport=new He;let X=[D,C],et=new Wo,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=w[z];return Y===void 0&&(Y=new er,w[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=w[z];return Y===void 0&&(Y=new er,w[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=w[z];return Y===void 0&&(Y=new er,w[z]=Y),Y.getHandSpace()};function q(z){let Y=E.indexOf(z.inputSource);if(Y===-1)return;let F=w[Y];F!==void 0&&(F.update(z.inputSource,z.frame,l||a),F.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",tt);for(let z=0;z<w.length;z++){let Y=E[z];Y!==null&&(E[z]=null,w[z].disconnect(Y))}P=null,B=null,f.reset();for(let z in m)delete m[z];if(t.setRenderTarget(M),u=null,p=null,d=null,s=null,v=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),O!==null){let z=O.camera;z.fov=O.fov,z.zoom=O.zoom,z.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",N),s.addEventListener("inputsourceschange",tt),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,J=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=g.stencil?ui:Li,J=g.stencil?Fi:hi);let ft={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new We(p.textureWidth,p.textureHeight,{format:xn,type:pn,depthTexture:new li(p.textureWidth,p.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new We(u.framebufferWidth,u.framebufferHeight,{format:xn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(z){for(let Y=0;Y<z.removed.length;Y++){let F=z.removed[Y],J=E.indexOf(F);J>=0&&(E[J]=null,w[J].disconnect(F))}for(let Y=0;Y<z.added.length;Y++){let F=z.added[Y],J=E.indexOf(F);if(J===-1){for(let ft=0;ft<w.length;ft++)if(ft>=E.length){E.push(F),J=ft;break}else if(E[ft]===null){E[ft]=F,J=ft;break}if(J===-1)break}let Z=w[J];Z&&Z.connect(F)}}function H(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Y=z.near,F=z.far;f.texture!==null&&(f.depthNear>0&&(Y=f.depthNear),f.depthFar>0&&(F=f.depthFar)),et.near=C.near=D.near=Y,et.far=C.far=D.far=F,(P!==et.near||B!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),P=et.near,B=et.far),et.layers.mask=z.layers.mask|6,D.layers.mask=et.layers.mask&-5,C.layers.mask=et.layers.mask&-3;let J=z.parent,Z=et.cameras;H(et,J);for(let ft=0;ft<Z.length;ft++)H(Z[ft],J);et.projectionMatrix.copy(D.projectionMatrix),et.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&z.isPerspectiveCamera&&(O={camera:z,fov:z.fov,zoom:z.zoom}),V(z,et,J)};function V(z,Y,F){F===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(F.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Qs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(z){c=z,p!==null&&(p.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(et)},this.getCameraTexture=function(z){return m[z]};let I=null;function G(z,Y){if(h=Y.getViewerPose(l||a),x=Y,h!==null){let F=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let J=!1;F.length!==et.cameras.length&&(et.cameras.length=0,J=!0);for(let Ot=0;Ot<F.length;Ot++){let Zt=F[Ot],Gt=null;if(u!==null)Gt=u.getViewport(Zt);else{let Lt=d.getViewSubImage(p,Zt);Gt=Lt.viewport,Ot===0&&(t.setRenderTargetTextures(v,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(v))}let ht=X[Ot];ht===void 0&&(ht=new yn,ht.layers.enable(Ot),ht.viewport=new He,X[Ot]=ht),ht.matrix.fromArray(Zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ot===0&&(et.matrix.copy(ht.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),J===!0&&et.cameras.push(ht)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ot=d.getDepthInformation(F[0]);Ot&&Ot.isValid&&Ot.texture&&f.init(Ot,s.renderState)}if(Z&&Z.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<F.length;Ot++){let Zt=F[Ot].camera;if(Zt){let Gt=m[Zt];Gt||(Gt=new qr,m[Zt]=Gt);let ht=d.getCameraImage(Zt);Gt.sourceTexture=ht}}}}for(let F=0;F<w.length;F++){let J=E[F],Z=w[F];J!==null&&Z!==void 0&&Z.update(J,Y,l||a)}I&&I(z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),x=null}let $=new Cd;$.setAnimationLoop(G),this.setAnimationLoop=function(z){I=z},this.dispose=function(){}}},D_=new ue,Bd=new pe;Bd.set(-1,0,0,0,1,0,0,0,1);function L_(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,rh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,g,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&u(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,g,M):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===gn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===gn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let g=t.get(m),M=g.envMap,v=g.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Bd),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,g,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*g,f.scale.value=M*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,g){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=g.texture,f.transmissionSamplerSize.value.set(g.width,g.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let g=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(g.matrixWorld),f.nearDistance.value=g.shadow.camera.near,f.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,t,e,n){let s={},r={};function a(g,M){let v=M.program;n.uniformBlockBinding(g,v,s[g.id])}function o(g,M){let v=s[g.id];v===void 0&&(x(g),v=c(g),s[g.id]=v,g.addEventListener("dispose",f));let w=M.program;n.updateUBOMapping(g,w);let E=t.render.frame;r[g.id]!==E&&(l(g),r[g.id]=E)}function c(g){let M=i.createBuffer(),v=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(g){let M=s[g.id],v=g.uniforms,w=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=v.length;E<_;E++){let T=v[E];if(Array.isArray(T))for(let O=0,D=T.length;O<D;O++)h(T[O],E,O,w);else h(T,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,M,v,w){if(p(g,M,v,w)===!0){let E=g.__offset,_=g.value;if(Array.isArray(_)){let T=0;for(let O=0;O<_.length;O++){let D=_[O],C=y(D,!0);d(D,g.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,g.__data)}}function d(g,M,v){typeof g=="number"||typeof g=="boolean"?M[v]=g:g.isMatrix3?(M[v]=g.elements[0],M[v+1]=g.elements[1],M[v+2]=g.elements[2],M[v+3]=0,M[v+4]=g.elements[3],M[v+5]=g.elements[4],M[v+6]=g.elements[5],M[v+7]=0,M[v+8]=g.elements[6],M[v+9]=g.elements[7],M[v+10]=g.elements[8],M[v+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-v),v):g.toArray(M,v)}function p(g,M,v,w){let E=g.value,_=M+"_"+v;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);let T=w[_],O=!1;for(let D=0;D<E.length;D++)u(E[D],T,D)===!0&&(O=!0);return O}return u(E,w,_)}function u(g,M,v){if(M[v]===void 0)return typeof g=="number"||typeof g=="boolean"?M[v]=g:ArrayBuffer.isView(g)?M[v]=g.slice():M[v]=g.clone(),!0;{let w=M[v];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return M[v]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function x(g){let M=g.uniforms,v=0,w=16;for(let _=0,T=M.length;_<T;_++){let O=Array.isArray(M[_])?M[_]:[M[_]];for(let D=0,C=O.length;D<C;D++){let X=O[D],et=Array.isArray(X.value)?X.value:[X.value],P=Array.isArray(M[_])||Array.isArray(X.value),B=v;for(let N=0,tt=et.length;N<tt;N++){let H=et[N],V=y(H,P),I=v%w,G=I%V.boundary,$=I+G;v+=G,$!==0&&w-$<V.storage&&(v+=w-$),N===0&&(B=v),v+=V.storage}let q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new q((v-B)/Float32Array.BYTES_PER_ELEMENT),X.__offset=B}}let E=v%w;return E>0&&(v+=w-E),g.__size=v,g.__cache={},this}function y(g,M){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=16,v.storage=48):g.isMatrix4?(v.boundary=16,v.storage=64):g.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(v.boundary=16,v.storage=g.byteLength):he("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(g){let M=g.target;M.removeEventListener("dispose",f),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:a,update:o,dispose:m}}var U_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function F_(){return vi===null&&(vi=new Ui(U_,16,16,ns,je),vi.name="DFG_LUT",vi.minFilter=sn,vi.magFilter=sn,vi.wrapS=gi,vi.wrapT=gi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Ul=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=pn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=u,f=new Set([nl,el,tl]),m=new Set([pn,hi,mr,Fi,Ko,$o]),g=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,E=null,_=[],T=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,C=!1,X=null,et=null,P=null,B=null;this._outputColorSpace=Ye;let q=0,N=0,tt=null,H=-1,V=null,I=new He,G=new He,$=null,z=new Yt(0),Y=0,F=e.width,J=e.height,Z=1,ft=null,Vt=null,Ot=new He(0,0,F,J),Zt=new He(0,0,F,J),Gt=!1,ht=new ji,Lt=new Eo,Tt=!1,Ut=!1,Et=new ue,Bt=new j,Xt=new He,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function st(){return tt===null?Z:1}let U=n;function Ct(A,K){return e.getContext(A,K)}let Pt,Ht,gt,Jt,Mt,It,R,S,W,dt,pt,vt,yt,lt,mt,Nt,k,at,rt,Ft,it,_t,Dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let K="webgl2";if(U=Ct(K,A),U===null)throw Ct(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(A){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),fe("WebGLRenderer: "+A.message),A}function Rt(){Pt=new Yg(U),Pt.init(),it=new R_(U,Pt),Ht=new Fg(U,Pt,t,it),gt=new A_(U,Pt),Ht.reversedDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),et=U.createFramebuffer(),P=U.createFramebuffer(),B=U.createFramebuffer(),Jt=new Jg(U),Mt=new f_,It=new C_(U,Pt,gt,Mt,Ht,it,Jt),R=new qg(D),S=new $p(U),_t=new Ng(U,S),W=new jg(U,S,Jt,_t),dt=new $g(U,W,S,_t,Jt),at=new Kg(U,Ht,It),mt=new Og(Mt),pt=new d_(D,R,Pt,Ht,_t,mt),vt=new L_(D,Mt),yt=new m_,lt=new M_(Pt),k=new Lg(D,R,gt,dt,x,c),Nt=new w_(D,dt,Ht),Dt=new N_(U,Jt,Ht,gt),rt=new Ug(U,Pt,Jt),Ft=new Zg(U,Pt,Jt),Jt.programs=pt.programs,D.capabilities=Ht,D.extensions=Pt,D.properties=Mt,D.renderLists=yt,D.shadowMap=Nt,D.state=gt,D.info=Jt}y!==pn&&(O=new tx(y,e.width,e.height,o,s,r));let ot=new bh(D,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(F,J,!1))},this.getSize=function(A){return A.set(F,J)},this.setSize=function(A,K,xt=!0){if(ot.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,J=K,e.width=Math.floor(A*Z),e.height=Math.floor(K*Z),xt===!0&&(e.style.width=A+"px",e.style.height=K+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(F*Z,J*Z).floor()},this.setDrawingBufferSize=function(A,K,xt){F=A,J=K,Z=xt,e.width=Math.floor(A*xt),e.height=Math.floor(K*xt),this.setViewport(0,0,A,K)},this.setEffects=function(A){if(y===pn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let K=0;K<A.length;K++)if(A[K].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,K,xt,ct){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,K,xt,ct),gt.viewport(I.copy(Ot).multiplyScalar(st()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,K,xt,ct){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,K,xt,ct),gt.scissor(G.copy(Zt).multiplyScalar(st()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){gt.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){ft=A},this.setTransparentSort=function(A){Vt=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,xt=!0){let ct=0;if(A){let ut=!1;if(tt!==null){let qt=tt.texture.format;ut=f.has(qt)}if(ut){let qt=tt.texture.type,ie=m.has(qt),Wt=k.getClearColor(),Kt=k.getClearAlpha(),b=Wt.r,L=Wt.g,Q=Wt.b;ie?(g[0]=b,g[1]=L,g[2]=Q,g[3]=Kt,U.clearBufferuiv(U.COLOR,0,g)):(M[0]=b,M[1]=L,M[2]=Q,M[3]=Kt,U.clearBufferiv(U.COLOR,0,M))}else ct|=U.COLOR_BUFFER_BIT}K&&(ct|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(ct|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&U.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),k.dispose(),yt.dispose(),lt.dispose(),It.dispose(),Mt.dispose(),R.dispose(),dt.dispose(),W.dispose(),_t.dispose(),Dt.dispose(),pt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",qe),ot.removeEventListener("sessionend",hn),nn.stop()};function St(A){A.preventDefault(),th("WebGLRenderer: Context Lost."),C=!0}function kt(){th("WebGLRenderer: Context Restored."),C=!1;let A=Jt.autoReset,K=Nt.enabled,xt=Nt.autoUpdate,ct=Nt.needsUpdate,ut=Nt.type;Rt(),Jt.autoReset=A,Nt.enabled=K,Nt.autoUpdate=xt,Nt.needsUpdate=ct,Nt.type=ut}function wt(A){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let K=A.target;K.removeEventListener("dispose",ne),Qt(K)}function Qt(A){_e(A),Mt.remove(A)}function _e(A){let K=Mt.get(A).programs;K!==void 0&&(K.forEach(function(xt){pt.releaseProgram(xt)}),A.isShaderMaterial&&pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,xt,ct,ut,qt){K===null&&(K=oe);let ie=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Wt=as(A,K,xt,ct,ut);gt.setMaterial(ct,ie);let Kt=xt.index,b=1;if(ct.wireframe===!0){if(Kt=W.getWireframeAttribute(xt),Kt===void 0)return;b=2}let L=xt.drawRange,Q=xt.attributes.position,nt=L.start*b,bt=(L.start+L.count)*b;qt!==null&&(nt=Math.max(nt,qt.start*b),bt=Math.min(bt,(qt.start+qt.count)*b)),Kt!==null?(nt=Math.max(nt,0),bt=Math.min(bt,Kt.count)):Q!=null&&(nt=Math.max(nt,0),bt=Math.min(bt,Q.count));let jt=bt-nt;if(jt<0||jt===1/0)return;_t.setup(ut,ct,Wt,xt,Kt);let se,re=rt;if(Kt!==null&&(se=S.get(Kt),re=Ft,re.setIndex(se)),ut.isMesh)ct.wireframe===!0?(gt.setLineWidth(ct.wireframeLinewidth*st()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(ut.isLine){let te=ct.linewidth;te===void 0&&(te=1),gt.setLineWidth(te*st()),ut.isLineSegments?re.setMode(U.LINES):ut.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else ut.isPoints?re.setMode(U.POINTS):ut.isSprite&&re.setMode(U.TRIANGLES);if(ut.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))re.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let te=ut._multiDrawStarts,zt=ut._multiDrawCounts,ce=ut._multiDrawCount,ae=Kt?S.get(Kt).bytesPerElement:1,Ge=Mt.get(ct).currentProgram.getUniforms();for(let Ue=0;Ue<ce;Ue++)Ge.setValue(U,"_gl_DrawID",Ue),re.render(te[Ue]/ae,zt[Ue])}else if(ut.isInstancedMesh)re.renderInstances(nt,jt,ut.count);else if(xt.isInstancedBufferGeometry){let te=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,zt=Math.min(xt.instanceCount,te);re.renderInstances(nt,jt,zt)}else re.render(nt,jt)};function Ee(A,K,xt,ct){X!==null&&A.isNodeMaterial&&X.setObject(ct,A),Tt===!0&&mt.setState(A,xt,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,un(A,K,ct),A.side=es,A.needsUpdate=!0,un(A,K,ct),A.side=rn):un(A,K,ct)}this.compile=function(A,K,xt=null){xt===null&&(xt=A),X!==null&&X.renderStart(A,K,xt),E=lt.get(xt),E.init(K),T.push(E),xt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(K.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),A!==xt&&A.traverseVisible(function(ut){ut.isLight&&ut.layers.test(K.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Ut=this.localClippingEnabled,Tt=mt.init(this.clippingPlanes,Ut),Tt===!0&&mt.setGlobalState(this.clippingPlanes,K),X!==null&&Nt.render(E.state.shadowsArray,xt,K);let ct=new Set;return A.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let qt=ut.material;if(qt)if(Array.isArray(qt))for(let ie=0;ie<qt.length;ie++){let Wt=qt[ie];Ee(Wt,xt,K,ut),ct.add(Wt)}else Ee(qt,xt,K,ut),ct.add(qt)}),E=T.pop(),X!==null&&X.renderEnd(),ct},this.compileAsync=function(A,K,xt=null){let ct=this.compile(A,K,xt);return new Promise(ut=>{function qt(){if(ct.forEach(function(ie){let Kt=Mt.get(ie).currentProgram;(Kt===void 0||Kt.isReady())&&ct.delete(ie)}),ct.size===0){ut(A);return}setTimeout(qt,10)}Pt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let Se=null;function ze(A){Se&&Se(A)}function qe(){nn.stop()}function hn(){nn.start()}let nn=new Cd;nn.setAnimationLoop(ze),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(A){Se=A,ot.setAnimationLoop(A),A===null?nn.stop():nn.start()},ot.addEventListener("sessionstart",qe),ot.addEventListener("sessionend",hn),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;X!==null&&X.renderStart(A,K);let xt=ot.enabled===!0&&ot.isPresenting===!0,ct=O!==null&&(tt===null||xt)&&O.begin(D,tt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(K),K=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,K,tt),E=lt.get(A,T.length),E.init(K),E.state.textureUnits=It.getTextureUnits(),T.push(E),Et.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Lt.setFromArrayCamera(K):ht.setFromProjectionMatrix(Et,Zn,K.reversedDepth),Ut=this.localClippingEnabled,Tt=mt.init(this.clippingPlanes,Ut),w=yt.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let ie=D.xr.getDepthSensingMesh();ie!==null&&pi(ie,K,-1/0,D.sortObjects)}pi(A,K,0,D.sortObjects),w.finish(),X!==null&&X.updateLights(E.state.lightsArray),D.sortObjects===!0&&w.sort(ft,Vt),ee=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ee&&k.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&mt.beginShadows();let ut=E.state.shadowsArray;if(Nt.render(ut,A,K),Tt===!0&&mt.endShadows(),(ct&&O.hasRenderPass())===!1){let ie=w.opaque,Wt=w.transmissive;if(E.setupLights(),K.isArrayCamera){let Kt=K.cameras;if(Wt.length>0)for(let b=0,L=Kt.length;b<L;b++){let Q=Kt[b];Ds(ie,Wt,A,Q)}ee&&k.render(A);for(let b=0,L=Kt.length;b<L;b++){let Q=Kt[b];Bi(w,A,Q,Q.viewport)}}else Wt.length>0&&Ds(ie,Wt,A,K),ee&&k.render(A),Bi(w,A,K)}tt!==null&&N===0&&(It.updateMultisampleRenderTarget(tt),It.updateRenderTargetMipmap(tt)),ct&&O.end(D),A.isScene===!0&&A.onAfterRender(D,A,K),_t.resetDefaultState(),H=-1,V=null,T.pop(),T.length>0?(E=T[T.length-1],It.setTextureUnits(E.state.textureUnits),Tt===!0&&mt.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,X!==null&&X.renderEnd()};function pi(A,K,xt,ct){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)xt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let ie=K.isArrayCamera?Lt:ht;if(!A.frustumCulled||A.intersectsFrustum(ie)){ct&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);let Wt=dt.update(A),Kt=A.material;Kt.visible&&w.push(A,Wt,Kt,xt,Xt.z,null,K)}}else if(A.isMesh||A.isLine||A.isPoints){let ie=K.isArrayCamera?Lt:ht;if(!A.frustumCulled||A.intersectsFrustum(ie)){let Wt=dt.update(A),Kt=A.material;if(ct&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Xt.copy(Wt.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(Kt)){let b=Wt.groups;for(let L=0,Q=b.length;L<Q;L++){let nt=b[L],bt=Kt[nt.materialIndex];bt&&bt.visible&&w.push(A,Wt,bt,xt,Xt.z,nt,K)}}else Kt.visible&&w.push(A,Wt,Kt,xt,Xt.z,null,K)}}}let qt=A.children;for(let ie=0,Wt=qt.length;ie<Wt;ie++)pi(qt[ie],K,xt,ct)}function Bi(A,K,xt,ct){let{opaque:ut,transmissive:qt,transparent:ie}=A;E.setupLightsView(xt),Tt===!0&&mt.setGlobalState(D.clippingPlanes,xt),ct&&gt.viewport(I.copy(ct)),ut.length>0&&zi(ut,K,xt),qt.length>0&&zi(qt,K,xt),ie.length>0&&zi(ie,K,xt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ds(A,K,xt,ct){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ct.id]===void 0){let nt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ct.id]=new We(1,1,{generateMipmaps:!0,type:nt?je:pn,minFilter:Xn,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let qt=E.state.transmissionRenderTarget[ct.id],ie=ct.viewport||I;qt.setSize(ie.z*D.transmissionResolutionScale,ie.w*D.transmissionResolutionScale);let Wt=D.getRenderTarget(),Kt=D.getActiveCubeFace(),b=D.getActiveMipmapLevel();D.setRenderTarget(qt),D.getClearColor(z),Y=D.getClearAlpha(),Y<1&&D.setClearColor(16777215,.5),D.clear(),ee&&k.render(xt);let L=D.toneMapping;D.toneMapping=ti;let Q=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),E.setupLightsView(ct),Tt===!0&&mt.setGlobalState(D.clippingPlanes,ct),zi(A,xt,ct),It.updateMultisampleRenderTarget(qt),It.updateRenderTargetMipmap(qt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let bt=0,jt=K.length;bt<jt;bt++){let se=K[bt],{object:re,geometry:te,material:zt,group:ce}=se;if(zt.side===rn&&re.layers.test(ct.layers)){let ae=zt.side;zt.side=gn,zt.needsUpdate=!0,Ls(re,xt,ct,te,zt,ce),zt.side=ae,zt.needsUpdate=!0,nt=!0}}nt===!0&&(It.updateMultisampleRenderTarget(qt),It.updateRenderTargetMipmap(qt))}D.setRenderTarget(Wt,Kt,b),D.setClearColor(z,Y),Q!==void 0&&(ct.viewport=Q),D.toneMapping=L}function zi(A,K,xt){let ct=K.isScene===!0?K.overrideMaterial:null;for(let ut=0,qt=A.length;ut<qt;ut++){let ie=A[ut],{object:Wt,geometry:Kt,group:b}=ie,L=ie.material;L.allowOverride===!0&&ct!==null&&(L=ct),Wt.layers.test(xt.layers)&&Ls(Wt,K,xt,Kt,L,b)}}function Ls(A,K,xt,ct,ut,qt){X!==null&&ut.isNodeMaterial&&X.setObject(A,ut),A.onBeforeRender(D,K,xt,ct,ut,qt),A.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ut.onBeforeRender(D,K,xt,ct,A,qt),ut.transparent===!0&&ut.side===rn&&ut.forceSinglePass===!1?(ut.side=gn,ut.needsUpdate=!0,D.renderBufferDirect(xt,K,ct,ut,A,qt),ut.side=es,ut.needsUpdate=!0,D.renderBufferDirect(xt,K,ct,ut,A,qt),ut.side=rn):D.renderBufferDirect(xt,K,ct,ut,A,qt),A.onAfterRender(D,K,xt,ct,ut,qt)}function Sr(A){let K=0;for(let xt of A)xt.texture!==null&&K++;return K}function un(A,K,xt){K.isScene!==!0&&(K=oe);let ct=Mt.get(A),ut=E.state.lights,qt=E.state.shadowsArray,ie=ut.state.version,Wt=pt.getParameters(A,ut.state,qt,K,xt,E.state.lightProbeGridArray),Kt=pt.getProgramCacheKey(Wt),b=ct.programs;ct.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?K.environment:null,ct.fog=K.fog;let L=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ct.envMap=R.get(A.envMap||ct.environment,L),ct.envMapRotation=ct.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,b===void 0&&(A.addEventListener("dispose",ne),b=new Map,ct.programs=b,ct.programVariants=new Map);let Q=b.get(Kt);if(Q!==void 0){if(ct.currentProgram===Q&&ct.lightsStateVersion===ie)return On(A,Wt),Q}else Wt.uniforms=pt.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,xt,Wt),A.onBeforeCompile(Wt,D),Q=pt.acquireProgram(Wt,Kt),b.set(Kt,Q),ct.uniforms=Wt.uniforms;let nt=ct.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(nt.clippingPlanes=mt.uniform),On(A,Wt),ct.needsLights=ka(A),ct.lightsStateVersion=ie,ct.needsLights&&(nt.ambientLightColor.value=ut.state.ambient,nt.lightProbe.value=ut.state.probe,nt.sunLights.value=ut.state.sun,nt.sunLightShadows.value=ut.state.sunShadow,nt.directionalLights.value=ut.state.directional,nt.directionalLightShadows.value=ut.state.directionalShadow,nt.spotLights.value=ut.state.spot,nt.spotLightShadows.value=ut.state.spotShadow,nt.rectAreaLights.value=ut.state.rectArea,nt.ltc_1.value=ut.state.rectAreaLTC1,nt.ltc_2.value=ut.state.rectAreaLTC2,nt.pointLights.value=ut.state.point,nt.pointLightShadows.value=ut.state.pointShadow,nt.hemisphereLights.value=ut.state.hemi,nt.sunShadowMatrix.value=ut.state.sunShadowMatrix,nt.sunShadowCascade.value=ut.state.sunShadowCascade,nt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,nt.spotLightMatrix.value=ut.state.spotLightMatrix,nt.spotLightMap.value=ut.state.spotLightMap,nt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=Sr(E.state.lightProbeGridArray),ct.currentProgram=Q,ct.uniformsList=null,Q}function $l(A,K,xt,ct,ut){let qt=Mt.get(A),ie=qt.currentProgram.id+","+ct+","+ut,Wt=qt.programVariants.get(ie);return Wt===void 0?(Wt=un(A,K,xt),qt.programVariants.set(ie,Wt)):(qt.currentProgram=Wt,qt.uniformsList=null,qt.outputColorSpace=ct,qt.toneMapping=ut),Wt}function Ei(A){if(A.uniformsList===null){let K=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function On(A,K){let xt=Mt.get(A);xt.outputColorSpace=K.outputColorSpace,xt.batching=K.batching,xt.batchingColor=K.batchingColor,xt.instancing=K.instancing,xt.instancingColor=K.instancingColor,xt.instancingMorph=K.instancingMorph,xt.skinning=K.skinning,xt.morphTargets=K.morphTargets,xt.morphNormals=K.morphNormals,xt.morphColors=K.morphColors,xt.morphTargetsCount=K.morphTargetsCount,xt.numClippingPlanes=K.numClippingPlanes,xt.numIntersection=K.numClipIntersection,xt.vertexAlphas=K.vertexAlphas,xt.vertexTangents=K.vertexTangents,xt.toneMapping=K.toneMapping}function as(A,K,xt,ct,ut){K.isScene!==!0&&(K=oe),It.resetTextureUnits();let qt=K.fog,ie=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?K.environment:null,Wt=tt===null?D.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Me.workingColorSpace,Kt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,b=R.get(ct.envMap||ie,Kt),L=ct.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,Q=!!xt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),nt=!!xt.morphAttributes.position,bt=!!xt.morphAttributes.normal,jt=!!xt.morphAttributes.color,se=ti;ct.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(se=D.toneMapping);let re=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,te=re!==void 0?re.length:0,zt=Mt.get(ct),ce=E.state.lights;if(Tt===!0&&(Ut===!0||A!==V)){let we=A===V&&ct.id===H;mt.setState(ct,A,we)}let ae=!1,Ge=!1;ct.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==ce.state.version||ut.isBatchedMesh&&zt.batching===!1||!ut.isBatchedMesh&&zt.batching===!0||ut.isBatchedMesh&&zt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&zt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&zt.instancing===!1||!ut.isInstancedMesh&&zt.instancing===!0||ut.isSkinnedMesh&&zt.skinning===!1||!ut.isSkinnedMesh&&zt.skinning===!0||ut.isInstancedMesh&&zt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&zt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&zt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&zt.instancingMorph===!1&&ut.morphTexture!==null||zt.envMap!==b||ct.fog===!0&&zt.fog!==qt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==mt.numPlanes||zt.numIntersection!==mt.numIntersection)||zt.vertexAlphas!==L||zt.vertexTangents!==Q||zt.morphTargets!==nt||zt.morphNormals!==bt||zt.morphColors!==jt||zt.morphTargetsCount!==te||zt.numLightProbeGrids!==Sr(E.state.lightProbeGridArray)?ae=!0:(zt.outputColorSpace!==Wt||zt.toneMapping!==se)&&(Ge=!0):(ae=!0,zt.__version=ct.version);let Ue=zt.currentProgram;(ae===!0||Ge===!0)&&(Ue=Ge===!0?$l(ct,K,ut,Wt,se):un(ct,K,ut),X&&ct.isNodeMaterial&&X.onUpdateProgram(ct,Ue,zt));let Qe=!1,Fe=!1,ye=!1,le=Ue.getUniforms(),De=zt.uniforms;if(gt.useProgram(Ue.program)&&(Qe=!0,Fe=!0,ye=!0),ct.id!==H&&(H=ct.id,Fe=!0),Qe||V!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),le.setValue(U,"projectionMatrix",A.projectionMatrix),le.setValue(U,"viewMatrix",A.matrixWorldInverse);let Le=le.map.cameraPosition;Le!==void 0&&Le.setValue(U,Bt.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&le.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&le.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,Fe=!0,ye=!0)}if(zt.needsLights&&(ce.state.sunShadowMap.length>0&&le.setValue(U,"sunShadowMap",ce.state.sunShadowMap,It),ce.state.directionalShadowMap.length>0&&le.setValue(U,"directionalShadowMap",ce.state.directionalShadowMap,It),ce.state.spotShadowMap.length>0&&le.setValue(U,"spotShadowMap",ce.state.spotShadowMap,It),ce.state.pointShadowMap.length>0&&le.setValue(U,"pointShadowMap",ce.state.pointShadowMap,It)),ut.isSkinnedMesh){le.setOptional(U,ut,"bindMatrix"),le.setOptional(U,ut,"bindMatrixInverse");let we=ut.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(U,"boneTexture",we.boneTexture,It))}ut.isBatchedMesh&&(le.setOptional(U,ut,"batchingTexture"),le.setValue(U,"batchingTexture",ut._matricesTexture,It),le.setOptional(U,ut,"batchingIdTexture"),le.setValue(U,"batchingIdTexture",ut._indirectTexture,It),le.setOptional(U,ut,"batchingColorTexture"),ut._colorsTexture!==null&&le.setValue(U,"batchingColorTexture",ut._colorsTexture,It));let Pe=xt.morphAttributes;if((Pe.position!==void 0||Pe.normal!==void 0||Pe.color!==void 0)&&at.update(ut,xt,Ue),(Fe||zt.receiveShadow!==ut.receiveShadow)&&(zt.receiveShadow=ut.receiveShadow,le.setValue(U,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&K.environment!==null&&(De.envMapIntensity.value=K.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=F_()),Fe){if(le.setValue(U,"toneMappingExposure",D.toneMappingExposure),zt.needsLights&&bn(De,ye),qt&&ct.fog===!0&&vt.refreshFogUniforms(De,qt),vt.refreshMaterialUniforms(De,ct,Z,J,E.state.transmissionRenderTarget[A.id]),zt.needsLights&&zt.numLightProbeGrids>0){let we=v,Le=0;for(let Tn of E.state.lightProbeGridArray)Tn.texture!==null&&(we.textures[Le]=Tn.texture,we.min[Le]=Tn.boundingBox.min,we.max[Le]=Tn.boundingBox.max,we.resolution[Le]=Tn.resolution,Le++);for(let Tn in we)we[Tn].length=Le;De.probesSH.value=we.textures,De.probesMin.value=we.min,De.probesMax.value=we.max,De.probesResolution.value=we.resolution}gr.upload(U,Ei(zt),De,It)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(gr.upload(U,Ei(zt),De,It),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&le.setValue(U,"center",ut.center),le.setValue(U,"modelViewMatrix",ut.modelViewMatrix),le.setValue(U,"normalMatrix",ut.normalMatrix),le.setValue(U,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let we=ct.uniformsGroups;for(let Le=0,Tn=we.length;Le<Tn;Le++){let ki=we[Le];Dt.update(ki,Ue),Dt.bind(ki,Ue)}}return Ue}function bn(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.sunLights.needsUpdate=K,A.sunLightShadows.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function ka(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(A,K,xt){let ct=Mt.get(A);ct.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Mt.get(A.texture).__webglTexture=K,Mt.get(A.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:xt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){let xt=Mt.get(A);xt.__webglFramebuffer=K,xt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,xt=0){tt=A,q=K,N=xt;let ct=null,ut=!1,qt=!1;if(A){let Wt=Mt.get(A);if(Wt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,Wt.__webglFramebuffer),I.copy(A.viewport),G.copy(A.scissor),$=A.scissorTest,gt.viewport(I),gt.scissor(G),gt.setScissorTest($),H=-1;return}else if(Wt.__webglFramebuffer===void 0)It.setupRenderTarget(A);else if(Wt.__hasExternalTextures)It.rebindTextures(A,Mt.get(A.texture).__webglTexture,Mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let L=A.depthTexture;if(Wt.__boundDepthTexture!==L){if(L!==null&&Mt.has(L)&&(A.width!==L.image.width||A.height!==L.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(A)}}let Kt=A.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(qt=!0);let b=Mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(b[K])?ct=b[K][xt]:ct=b[K],ut=!0):A.samples>0&&It.useMultisampledRTT(A)===!1?ct=Mt.get(A).__webglMultisampledFramebuffer:Array.isArray(b)?ct=b[xt]:ct=b,I.copy(A.viewport),G.copy(A.scissor),$=A.scissorTest}else I.copy(Ot).multiplyScalar(Z).floor(),G.copy(Zt).multiplyScalar(Z).floor(),$=Gt;if(xt!==0&&(ct=et),gt.bindFramebuffer(U.FRAMEBUFFER,ct)&&gt.drawBuffers(A,ct),gt.viewport(I),gt.scissor(G),gt.setScissorTest($),ut){let Wt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Wt.__webglTexture,xt)}else if(qt){let Wt=K;for(let Kt=0;Kt<A.textures.length;Kt++){let b=Mt.get(A.textures[Kt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Kt,b.__webglTexture,xt,Wt)}}else if(A!==null&&xt!==0){let Wt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,xt)}H=-1};function qn(A){let K=Mt.get(A);return(K.__readFormat!==A.format||K.__readType!==A.type)&&(K.__readFormat=A.format,K.__readType=A.type,K.__formatReadable=Ht.textureFormatReadable(A.format),K.__typeReadable=Ht.textureTypeReadable(A.type)),K}this.readRenderTargetPixels=function(A,K,xt,ct,ut,qt,ie,Wt=0){if(!(A&&A.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(Kt=Kt[ie],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){gt.bindFramebuffer(U.FRAMEBUFFER,Kt);try{let b=A.textures[Wt],L=b.format,Q=b.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Wt);let nt=qn(b);if(nt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-ct&&xt>=0&&xt<=A.height-ut&&U.readPixels(K,xt,ct,ut,it.convert(L),it.convert(Q),qt)}finally{let b=tt!==null?Mt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,b)}}},this.readRenderTargetPixelsAsync=async function(A,K,xt,ct,ut,qt,ie,Wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(Kt=Kt[ie],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(K>=0&&K<=A.width-ct&&xt>=0&&xt<=A.height-ut){gt.bindFramebuffer(U.FRAMEBUFFER,Kt);let b=A.textures[Wt],L=b.format,Q=b.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Wt);let nt=qn(b);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,qt.byteLength,U.STREAM_READ),U.readPixels(K,xt,ct,ut,it.convert(L),it.convert(Q),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let jt=tt!==null?Mt.get(tt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,jt);let se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ju(U,se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,qt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(se),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,xt=0){let ct=Math.pow(2,-xt),ut=Math.floor(A.image.width*ct),qt=Math.floor(A.image.height*ct),ie=K!==null?K.x:0,Wt=K!==null?K.y:0;It.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,xt,0,0,ie,Wt,ut,qt),gt.unbindTexture()},this.copyTextureToTexture=function(A,K,xt=null,ct=null,ut=0,qt=0){let ie,Wt,Kt,b,L,Q,nt,bt,jt,se=A.isCompressedTexture?A.mipmaps[qt]:A.image;if(xt!==null)ie=xt.max.x-xt.min.x,Wt=xt.max.y-xt.min.y,Kt=xt.isBox3?xt.max.z-xt.min.z:1,b=xt.min.x,L=xt.min.y,Q=xt.isBox3?xt.min.z:0;else{let le=Math.pow(2,-ut);ie=Math.floor(se.width*le),Wt=Math.floor(se.height*le),A.isDataArrayTexture?Kt=se.depth:A.isData3DTexture?Kt=Math.floor(se.depth*le):Kt=1,b=0,L=0,Q=0}ct!==null?(nt=ct.x,bt=ct.y,jt=ct.z):(nt=0,bt=0,jt=0);let re=it.convert(K.format),te=it.convert(K.type),zt;K.isData3DTexture?(It.setTexture3D(K,0),zt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(It.setTexture2DArray(K,0),zt=U.TEXTURE_2D_ARRAY):(It.setTexture2D(K,0),zt=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let ce=gt.getParameter(U.UNPACK_ROW_LENGTH),ae=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ge=gt.getParameter(U.UNPACK_SKIP_PIXELS),Ue=gt.getParameter(U.UNPACK_SKIP_ROWS),Qe=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,se.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,b),gt.pixelStorei(U.UNPACK_SKIP_ROWS,L),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Q);let Fe=A.isDataArrayTexture||A.isData3DTexture,ye=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){let le=Mt.get(A),De=Mt.get(K),Pe=Mt.get(le.__renderTarget),we=Mt.get(De.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Pe.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Le=0;Le<Kt;Le++)Fe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(A).__webglTexture,ut,Q+Le),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(K).__webglTexture,qt,jt+Le)),U.blitFramebuffer(b,L,b+ie,L+Wt,nt,bt,nt+ie,bt+Wt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ut!==0||A.isRenderTargetTexture||Mt.has(A)){let le=Mt.get(A),De=Mt.get(K);gt.bindFramebuffer(U.READ_FRAMEBUFFER,P),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Pe=0;Pe<Kt;Pe++)Fe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.__webglTexture,ut,Q+Pe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,le.__webglTexture,ut),ye?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,qt,jt+Pe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,qt),ut!==0?U.blitFramebuffer(b,L,b+ie,L+Wt,nt,bt,nt+ie,bt+Wt,U.COLOR_BUFFER_BIT,U.NEAREST):ye?U.copyTexSubImage3D(zt,qt,nt,bt,jt+Pe,b,L,ie,Wt):U.copyTexSubImage2D(zt,qt,nt,bt,b,L,ie,Wt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(zt,qt,nt,bt,jt,ie,Wt,Kt,re,te,se.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,qt,nt,bt,jt,ie,Wt,Kt,re,se.data):U.texSubImage3D(zt,qt,nt,bt,jt,ie,Wt,Kt,re,te,se):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,qt,nt,bt,ie,Wt,re,te,se.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,qt,nt,bt,se.width,se.height,re,se.data):U.texSubImage2D(U.TEXTURE_2D,qt,nt,bt,ie,Wt,re,te,se);gt.pixelStorei(U.UNPACK_ROW_LENGTH,ce),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe),qt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&U.generateMipmap(zt),gt.unbindTexture()},this.initRenderTarget=function(A){Mt.get(A).__webglFramebuffer===void 0&&It.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?It.setTextureCube(A,0):A.isData3DTexture?It.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?It.setTexture2DArray(A,0):It.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){q=0,N=0,tt=null,gt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var zd={type:"change"},Eh={type:"start"},Vd={type:"end"},Bl=new nr,kd=new kn,O_=Math.cos(70*As.DEG2RAD),ln=new j,Un=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6,zl=class extends ha{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new $e,this._lastTargetPosition=new j,this._quat=new $e().setFromUnitVectors(t.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ur,this._sphericalDelta=new ur,this._scale=1,this._panOffset=new j,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new j,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z_.bind(this),this._onPointerDown=B_.bind(this),this._onPointerUp=k_.bind(this),this._onContextMenu=Y_.bind(this),this._onMouseWheel=H_.bind(this),this._onKeyDown=W_.bind(this),this._onTouchStart=X_.bind(this),this._onTouchMove=q_.bind(this),this._onMouseDown=V_.bind(this),this._onMouseMove=G_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=Z_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zd),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new j(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Bl.origin.copy(this.object.position),Bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bl.direction))<O_?this.object.lookAt(this.target):(kd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bl.intersectPlane(kd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function B_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function z_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function V_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Eh)}function G_(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function H_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vd))}function W_(i){this.enabled!==!1&&this._handleKeyDown(i)}function X_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(Eh)}function q_(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function Y_(i){this.enabled!==!1&&i.preventDefault()}function j_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gd(i,t=40){let e=i.map(g=>g[0]),n=i.map(g=>g[1]),s=[Math.min(...e),Math.min(...n),Math.max(...e),Math.max(...n)],r=()=>{let g=document.createElement("canvas");g.width=Math.round((s[2]-s[0])*t),g.height=Math.round((s[3]-s[1])*t);let M=g.getContext("2d");return M.scale(t,t),M.translate(-s[0],-s[1]),M.lineCap="butt",[g,M]},a=[[33.9,5,13.2,27.6,4.6],[48.5,6.4,13.2,27.6,4.6],[22,2.6,8,28,3.2]],o=.083,c=(g,[M,v,w,E,_],T)=>{g.save(),g.translate(M,v),g.rotate(o),T.piso&&(g.fillStyle=T.orilla,g.fillRect(-w/2-.5,-E/2-.5,w+1,E+1),g.fillStyle=T.piso,g.fillRect(-w/2,-E/2,w,E),g.fillStyle=T.zona,g.fillRect(-_/2,-E/2,_,5.8),g.fillRect(-_/2,E/2-5.8,_,5.8),g.beginPath(),g.arc(0,0,1.8,0,7),g.fill()),g.strokeStyle=T.linea,g.lineWidth=T.ancho,g.globalAlpha=T.alfa,g.strokeRect(-w/2,-E/2,w,E),g.beginPath(),g.moveTo(-w/2,0),g.lineTo(w/2,0),g.stroke(),g.beginPath(),g.arc(0,0,1.8,0,7),g.stroke();for(let O of[-1,1]){g.save(),g.scale(1,O),g.strokeRect(-_/2,-E/2,_,5.8),g.beginPath(),g.arc(0,-E/2+5.8,Math.min(1.8,_/2),0,Math.PI),g.stroke();let D=Math.min(6.5,w/2-.25);g.beginPath(),g.moveTo(-D,-E/2),g.lineTo(-D,-E/2+1.6),g.arc(0,-E/2+1.6,D,Math.PI,0,!0),g.lineTo(D,-E/2),g.stroke(),g.restore()}g.restore()},l=(g,M)=>{g.fillStyle=M,g.fillRect(s[0],s[1],s[2]-s[0],s[3]-s[1])},h=(g,M)=>{g.save(),g.strokeStyle="#6f6d66",g.globalAlpha=M,g.lineWidth=.05;for(let v=s[0];v<s[2];v+=6)g.beginPath(),g.moveTo(v,s[1]),g.lineTo(v-2,s[3]),g.stroke();for(let v=s[1];v<s[3];v+=6)g.beginPath(),g.moveTo(s[0],v),g.lineTo(s[2],v+3.6),g.stroke();g.restore()},d=(g,M,v)=>{g.save(),g.translate(41.2,5.7),g.rotate(o),g.strokeStyle=M,g.globalAlpha=v,g.lineWidth=.11,g.strokeRect(-14.2,-13.2,28.4,26.4),g.beginPath(),g.moveTo(-14.2,0),g.lineTo(14.2,0),g.stroke(),g.beginPath(),g.arc(0,0,3,0,7),g.stroke(),g.restore()},[p,u]=r();l(u,"#c9c4b7"),h(u,.22),a.forEach((g,M)=>c(u,g,{orilla:"#1c5063",piso:M===2?"#c9973c":"#2b6f85",zona:M===2?"#1c5063":"#a54c30",linea:"#ffffff",ancho:.11,alfa:1})),d(u,"#f7d27a",.75);{let g=5,M=()=>(g=g*16807%2147483647)/2147483647,v=s[2]-s[0],w=s[3]-s[1];for(let E=0;E<260;E++)u.globalAlpha=.02+M()*.035,u.fillStyle=M()>.45?"#efe6d2":"#1d2a2e",u.beginPath(),u.ellipse(s[0]+M()*v,s[1]+M()*w,.2+M()*2.6,.12+M()*1.1,M()*3,0,7),u.fill();u.strokeStyle="#15191b";for(let E=0;E<420;E++){u.globalAlpha=.04+M()*.08,u.lineWidth=.015+M()*.03;let _=s[0]+M()*v,T=s[1]+M()*w,O=M()*6.28;u.beginPath(),u.moveTo(_,T),u.quadraticCurveTo(_+Math.cos(O)*.3,T+Math.sin(O)*.3,_+Math.cos(O+.5)*.7,T+Math.sin(O+.5)*.7),u.stroke()}u.globalAlpha=1}let[x,y]=r();l(y,"#bcbab2");let f=11,m=()=>(f=f*16807%2147483647)/2147483647;for(let g=0;g<70;g++)y.globalAlpha=.05+m()*.07,y.fillStyle=m()>.5?"#8d8b84":"#d8d3c2",y.beginPath(),y.ellipse(s[0]+m()*50,s[1]+m()*42,1+m()*4,.6+m()*2.4,m()*3,0,7),y.fill();y.globalAlpha=1,y.strokeStyle="#5d5a53";for(let g=0;g<46;g++){y.globalAlpha=.25+m()*.35,y.lineWidth=.012+m()*.03;let M=s[0]+m()*48,v=s[1]+m()*40,w=m()*6.28;y.beginPath(),y.moveTo(M,v);for(let E=0;E<9;E++)w+=(m()-.5)*1.2,M+=Math.cos(w)*.7,v+=Math.sin(w)*.7,y.lineTo(M,v);y.stroke()}return y.globalAlpha=1,h(y,.6),d(y,"#d9a63c",.8),a.forEach(g=>c(y,g,{linea:"#a35a52",ancho:.09,alfa:.55})),{bonita:p,hoy:x,bbox:s}}var Hd=23,ni=()=>((Hd=Hd*16807%2147483647)-1)/2147483646,Da=i=>i[Math.floor(ni()*i.length)],J_=[2775660,9324084,12160837,3095367,14473420,5597514,6114664,11450556,3428990,2303530,15131870],K_=[13212280,12158051,14726548,10120013],$_=[2037523,3810843,5913380,1184274],Q_=[2832966,3956096,2106923,9075558];function is(i,{y:t=.1,piso:e=0,vuelta:n=!1,ancho:s=.7}={}){let r=n?[...i,i[0]]:i,a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));let o=a.at(-1);return{y:t,piso:e,ancho:s,total:o,en(c,l,h){let d,p=1;if(n)d=(c%o+o)%o;else{let M=(c%(2*o)+2*o)%(2*o);M>o?(d=2*o-M,p=-1):d=M}let u=1;for(;u<a.length-1&&a[u]<d;)u++;let x=(d-a[u-1])/(a[u]-a[u-1]||1),y=r[u-1],f=r[u],m=(f[0]-y[0])/(a[u]-a[u-1]||1),g=(f[1]-y[1])/(a[u]-a[u-1]||1);return h.x=y[0]+(f[0]-y[0])*x-g*l*p,h.z=y[1]+(f[1]-y[1])*x+m*l*p,h.r=Math.atan2(m*p,g*p),h}}}function Wd({cuerpo:i,movil:t,quietos:e,canchas:n,mesas:s,pasillos:r,calle:a,banqueta:o,tapado:c,H:l}){let h=new Oe,d=[],p=I=>d.push({e:.93+ni()*.13,f:ni()*6.28,ropa:Da(J_),piel:Da(K_),pelo:Da($_),pant:Da(Q_),mochila:ni()>.45,piso:0,...I}),u=(I,G)=>{for(let $=0;$<G;$++){let z=ni()*I.total*2,Y=(.25+ni())*I.ancho;p({t:"camina",r:I,d:z,lado:Y,v:1.05+ni()*.5,piso:I.piso}),ni()>.55&&p({t:"camina",r:I,d:z+.15,lado:Y+.62,v:d.at(-1).v,piso:I.piso})}};u(is([[-33.4,23],[-27.4,17.4],[-6,19.6],[1,20.3],[8,21.2],[14.8,20.8],[18.4,23.6],[23,22.4],[36,22.6],[49,23.2],[55.6,18.6],[59.4,6],[60.8,-5]]),20),u(is([[20.8,-15],[18.9,-10.6],[18.2,6],[17.8,8.6]]),5),u(is([[7,-34.5],[20,-32],[28,-29.6],[28,-24],[26.4,-18.8],[24.4,-19.2],[23.4,-28.4],[8.4,-31.8]],{vuelta:!0}),11),u(is(o,{ancho:.35,y:-.5}),9),u(is([[14.2,18.9],[-27,15.9]],{ancho:.4}),5),u(is([[10.5,-4.6],[9.7,10.6]],{y:.42,piso:4,ancho:.4}),5);for(let I of[1,2,3])for(let G of r)u(is(G,{y:.32,piso:I,ancho:.45}),5);e.forEach(([I,G,$])=>p({t:"quieto",x:I,z:G,y:$,r:ni()*6.28})),n.forEach(([I,G,$,z,Y],F)=>{for(let J=0;J<Y;J++)p({t:"juega",cx:I,cz:G,w:$,l:z,a:.33+ni()*.22,b:.27+ni()*.2,f2:ni()*6.28,mochila:!1,c:F,ropa:J%2?16184816:[12144943,15905076,1785682][F],pant:J%2?16184816:2106923})}),s.forEach(([I,G],$)=>{for(let z of[-1,1])p({t:"ping",x:I+z*2.05,z:G,l:z,m:$,r:z<0?Math.PI/2:-Math.PI/2,mochila:!1})});let x=()=>new Ve({roughness:.85}),y=d.length,f={},m=(I,G,$)=>{let z=new Gn(G,x(),y);z.frustumCulled=!1;let Y=new Yt;d.forEach((F,J)=>z.setColorAt(J,Y.set($(F)))),f[I]=z,h.add(z)};m("torso",i.torso,I=>I.ropa),m("cabeza",i.cabeza,I=>I.piel),m("pelo",i.pelo,I=>I.pelo);let{pierna:g,brazo:M}=i;m("pi",g,I=>I.pant),m("pd",g,I=>I.pant),m("bi",M,I=>I.ropa),m("bd",M,I=>I.ropa),m("mochila",i.mochila,I=>Da([2375759,2829616,8141356,4938303]));let v=new Gn(new gs(.34,14).rotateX(-Math.PI/2),new Kn({color:1320495,transparent:!0,opacity:.24,depthWrite:!1}),y);v.frustumCulled=!1,h.add(v);let w=new ue,E=new ue,_=new ue,T=new ue().makeScale(0,0,0),O={},D=(I,G,$,z,Y,F=0)=>{E.makeRotationX(F).setPosition($,z,Y),f[I].setMatrixAt(G,_.multiplyMatrices(w,E))},C=new Gn(new _s(1,1),x(),n.length+s.length);C.frustumCulled=!1;{let I=new Yt;for(let G=0;G<C.count;G++)C.setColorAt(G,I.set(G<n.length?14251567:16777215))}h.add(C);let X=[],et=(I,G)=>{let $=t(I,G?"camion":["sedan","suv","hatch","pickup"][X.length%4]);return h.add($),$},P=is(a),B=P.total;[[8398635,6.2,0,1],[15329506,6.2,38,1],[3362927,6.6,12,-1],[2369580,6.6,66,-1],[15657696,6.2,82,1,1]].forEach(([I,G,$,z,Y])=>X.push({a:et(I,Y),v:G,d:$,sen:z}));let q=document.createElement("canvas");q.width=210,q.height=120;{let I=q.getContext("2d");["#006847","#ffffff","#ce1126"].forEach((G,$)=>{I.fillStyle=G,I.fillRect($*70,0,70,120)}),I.fillStyle="#7a5a2e",I.beginPath(),I.arc(105,60,15,0,7),I.fill()}let N=new $n(q);N.colorSpace=Ye;let tt=new ci(3.2,1.8,12,1).translate(1.6,0,0),H=new Ne(tt,new Ve({map:N,side:rn,roughness:.9}));H.position.set(-23.3,10.3,21.6),h.add(H);let V=!1;return{g:h,cuantos:y,sinCanchas(I){V=I},paso(I,G,$){d.forEach((F,J)=>{if(F.piso&&F.piso<4&&$<.03||V&&F.t==="juega"){for(let Ut in f)f[Ut].setMatrixAt(J,T);v.setMatrixAt(J,T);return}let Z,ft,Vt,Ot,Zt=0,Gt=0,ht=0,Lt=0;if(F.t==="camina"){F.r.en(F.d+F.v*I,F.lado,O),Z=O.x,Vt=O.z,Ot=O.r,ft=F.r.y;let Ut=F.f+I*F.v*4.6;Zt=Math.sin(Ut)*.52,Gt=Math.abs(Math.cos(Ut))*.035,ht=-Zt*.75}else if(F.t==="juega"){let Ut=I*F.a,Et=I*F.b;Z=F.cx+Math.sin(Ut+F.f)*(F.w/2-1.1),Vt=F.cz+Math.sin(Et+F.f2)*(F.l/2-2.6);let Bt=Math.cos(Ut+F.f)*F.a*(F.w/2-1.1),Xt=Math.cos(Et+F.f2)*F.b*(F.l/2-2.6),oe=Math.hypot(Bt,Xt);Ot=Math.atan2(Bt,Xt),ft=.12;let ee=F.f+I*8.5;Zt=Math.sin(ee)*Math.min(.8,.2+oe*.2),Gt=Math.abs(Math.sin(ee))*.07,ht=-Zt-.4,Lt=Math.min(.16,oe*.04),F.x=Z,F.z=Vt}else if(F.t==="ping"){let Ut=I*2.6+(F.l>0?Math.PI:0);Z=F.x,Vt=F.z+Math.sin(I*1.3+F.m*2+F.l)*.35,Ot=F.r,ft=.1,ht=-.9-Math.max(0,Math.sin(Ut))*.7,Gt=Math.abs(Math.sin(Ut))*.03,Lt=.12}else Z=F.x,Vt=F.z,ft=F.y,Ot=F.r+Math.sin(I*.35+F.f)*.5,ht=Math.max(0,Math.sin(I*.8+F.f))*-.7,Gt=Math.sin(I*1.6+F.f)*.008;if(V&&!F.piso&&c(Z,Vt)){for(let Ut in f)f[Ut].setMatrixAt(J,T);v.setMatrixAt(J,T);return}ft+=F.piso?G[F.piso]:0;let Tt=F.e;w.makeRotationY(Ot).multiply(E.makeRotationX(Lt)).multiply(E.makeScale(Tt,Tt,Tt)).setPosition(Z,ft+Gt,Vt),D("torso",J,0,1.13,0),D("cabeza",J,0,1.6,.01),D("pelo",J,0,1.625,-.012),D("pi",J,-.085,.86,0,Zt),D("pd",J,.085,.86,0,-Zt),D("bi",J,-.235,1.36,0,ht),D("bd",J,.235,1.36,0,F.t==="camina"||F.t==="juega"?-ht:ht*.3),F.mochila?D("mochila",J,0,1.17,-.21):f.mochila.setMatrixAt(J,T),v.setMatrixAt(J,_.makeTranslation(Z+.12,ft+.02,Vt-.1))});for(let F in f)f[F].instanceMatrix.needsUpdate=!0;v.instanceMatrix.needsUpdate=!0,n.map((F,J)=>d.filter(Z=>Z.t==="juega"&&Z.c===J)).forEach((F,J)=>{if(V)return C.setMatrixAt(J,T);let Z=1.9+J*.3,ft=Math.floor(I/Z),Vt=I/Z-ft,Ot=F[ft*3%F.length],Zt=F[(ft*3+3)%F.length];if(!Ot||!Zt)return;let Gt=.13;C.setMatrixAt(J,_.makeScale(Gt,Gt,Gt).setPosition(Ot.x+(Zt.x-Ot.x)*Vt,1.2+Math.sin(Vt*Math.PI)*1.7,Ot.z+(Zt.z-Ot.z)*Vt))}),s.forEach(([F,J],Z)=>{let ft=(I*1.15+Z*.4)%2,Vt=ft<1?ft:2-ft,Ot=.94+Math.abs(Math.sin(Vt*Math.PI*1.5))*.34;C.setMatrixAt(n.length+Z,_.makeScale(.045,.045,.045).setPosition(F-1.6+3.2*Vt,Ot,J+Math.sin(I*1.3+Z)*.3))}),C.instanceMatrix.needsUpdate=!0,X.forEach(F=>{let J=((F.d+F.v*I)%B+B)%B,Z=F.sen>0?J:B-J;P.en(Z,F.sen>0?1.25:-1.5,O),F.a.position.set(O.x,-.52,O.z),F.a.rotation.y=O.r+(F.sen>0?0:Math.PI);for(let ft of F.a.userData.ruedas)ft.rotation.x=F.v*I/.33});let Y=tt.attributes.position;for(let F=0;F<Y.count;F++){let J=Y.getX(F);Y.setZ(F,Math.sin(J*2.1-I*4.2)*.13*J*.6)}Y.needsUpdate=!0,tt.computeVertexNormals()},noche(I){v.material.opacity=I?.1:.24}}}var me={LISO:0,CONCRETO:1,ESTUCO:2,ASFALTO:3,PASTO:4,MADERA:5,LAMINA:6,METAL:7,BLOCK:8,TIERRA:9,PANEL:10,LOSETA:11},tv=new Vn,ev=new $e,nv=new j,iv=new j(1,1,1),sv=new ue,kl=new Yt,rv=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(i=>{let t=i[1]?[1,0,0]:[0,1,0],e=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];return[i,[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].map(([n,s])=>[i[0]+t[0]*n+e[0]*s,i[1]+t[1]*n+e[1]*s,i[2]+t[2]*n+e[2]*s])]}),Vl=class{constructor(t=2){this.nivel=t,this.t=0,this.n=0,this.crece(4096)}crece(t){let e=(n,s)=>(n&&s.set(n),s);this.c=t,this.p=e(this.p,new Float32Array(t*3)),this.nn=e(this.nn,new Int8Array(t*4)),this.k=e(this.k,new Uint16Array(t*3)),this.tt=e(this.tt,new Uint8Array(t))}cabe(t){this.n+t>this.c&&this.crece(Math.max(this.c*2,this.n+t))}de(t){return this.t=t,this}vert(t,e,n,s,r,a,o,c,l){let h=this.n++,d=h*3,p=h*4;this.p[d]=t,this.p[d+1]=e,this.p[d+2]=n,this.nn[p]=s*127,this.nn[p+1]=r*127,this.nn[p+2]=a*127,this.k[d]=o,this.k[d+1]=c,this.k[d+2]=l,this.tt[h]=this.t}tinta(t){return kl.set(t),[kl.r,kl.g,kl.b].map(e=>Math.min(1,Math.max(0,e))*65535)}mete(t,e,n=0,s=0,r=0,a=0,o=0,c=0){t.attributes.normal||t.computeVertexNormals();let l=sv.compose(nv.set(n,s,r),ev.setFromEuler(tv.set(o,a,c,"YXZ")),iv).elements,h=t.attributes.position,d=t.attributes.normal,p=t.index,u=p?p.count:h.count,[x,y,f]=this.tinta(e);this.cabe(u);for(let m=0;m<u;m++){let g=p?p.getX(m):m,M=h.getX(g),v=h.getY(g),w=h.getZ(g),E=d.getX(g),_=d.getY(g),T=d.getZ(g);this.vert(l[0]*M+l[4]*v+l[8]*w+l[12],l[1]*M+l[5]*v+l[9]*w+l[13],l[2]*M+l[6]*v+l[10]*w+l[14],l[0]*E+l[4]*_+l[8]*T,l[1]*E+l[5]*_+l[9]*T,l[2]*E+l[6]*_+l[10]*T,x,y,f)}return this}caja(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),[d,p,u]=this.tinta(s);this.cabe(36);for(let[x,y]of rv)for(let f of y){let m=f[0]*t/2,g=f[2]*n/2;this.vert(r+l*m+h*g,a+f[1]*e/2,o-h*m+l*g,l*x[0]+h*x[2],x[1],-h*x[0]+l*x[2],d,p,u)}return this}cil(t,e,n,s,r,a,o,c=10){return this.mete(new An(t,e,n,c),s,r,a,o)}bola(t,e,n,s,r,a=1){return this.mete(new _s(t,a),e,n,s,r)}malla(t){if(!this.n)return new Oe;let e=new Ce,n=this.n;e.setAttribute("position",new en(this.p.slice(0,n*3),3)),e.setAttribute("normal",new en(this.nn.slice(0,n*4),4,!0)),e.setAttribute("color",new en(this.k.slice(0,n*3),3,!0)),e.setAttribute("aTipo",new en(this.tt.slice(0,n),1));let s=new Ne(e,t);return s.castShadow=s.receiveShadow=!0,this.p=this.nn=this.k=this.tt=null,s}};var wh=[[3.2,.025,0],[4.8,.48,0],[2.4,.62,0],[4,.85,0],[2.4,1.1,0],[2,.48,0],[2.4,1,.52],[2.4,.1,.58],[2.4,.85,0],[3.2,.95,0],[4.8,.75,.46],[2.4,.55,0]],Xd=Math.PI*2,Rn=i=>i<0?0:i>1?1:i,av=i=>i-Math.floor(i),Rs=i=>Math.abs(av(i+.5)-.5),qd=i=>i*i*(3-2*i);function ov(i,t,e,n){let s=new Float32Array((t+1)*(e+1)),r=t+1;for(let h=0;h<e;h++){let d=h*r;for(let p=0;p<t;p++)s[d+p]=n()*2-1;s[d+t]=s[d]}s.copyWithin(e*r,0,r);let a=new Float32Array(i*i),o=new Uint16Array(i),c=new Float32Array(i);for(let h=0;h<i;h++){let d=h*t/i;o[h]=d|0,c[h]=qd(d-o[h])}let l=new Float32Array(r);for(let h=0;h<i;h++){let d=h*e/i,p=(d|0)*r,u=qd(d-(d|0));for(let x=0;x<r;x++)l[x]=s[p+x]+u*(s[p+r+x]-s[p+x]);for(let x=0,y=h*i;x<i;x++,y++){let f=o[x];a[y]=l[f]+c[x]*(l[f+1]-l[f])}}return a}function lv(i,t){let e=i*i,n=i-1,s=new Uint8Array(e*12*4),r=new Float32Array(e),a=(M,v=M)=>ov(i,M,v,t),o=a(5),c=a(17),l=a(63),h=a(i>>1),d=a(8,94),p=a(72,5),u=a(9),x=a(12),y=a(156,42),f=new Float32Array(144);for(let M=0;M<f.length;M++)f[M]=t()*2-1;let m=new Float32Array(i),g=new Float32Array(2048);for(let M=0;M<i;M++)m[M]=Math.sin(Xd*16*M/i);for(let M=0;M<2048;M++)g[M]=Math.sin(Xd*M/2048);for(let M=0;M<12;M++){let v=M*e*4,w=wh[M][0],_=.5*(w/i);for(let O=0,D=0;O<i;O++){let C=O/i;for(let X=0;X<i;X++,D++){let et=X/i,P=o[D],B=c[D],q=l[D],N=h[D],tt=x[D],H=u[D],V=0,I=0,G=.8,$,z,Y,F;switch(M){case 0:I=.008*B+.006*N,V=.03*N,G=.68+.02*P;break;case 1:{let Z=Rn((-N-.55)*3.2),ft=Rn(1-Math.abs(H+.085*q+.025*N)*44)*Rn((tt-.12)*3);$=Rn(1-Math.min(Rs(et*2),Rs(C*2))*2.4/(.005+_)),I=.078*P+.045*B+.036*q+.044*N-.15*Z-.21*ft-.075*$,V=.22*q+.18*N-.42*Z-.7*ft-.3*$,G=.83+.055*B+.045*N;break}case 2:Y=Rn((-p[D]-.22)*1.8)*Rn(.55+P),I=.026*P+.023*q+.037*N-.055*Y,V=.32*N+.19*q+.05*B,G=.88+.04*N;break;case 3:{let Z=Rn((P+.35*B-.57)*5),ft=Rn((tt+.08*q-.25)*14);Y=Rn((N-.32)*2),I=.075*P+.065*q+.115*N+.12*Y-.105*ft-.26*Z,V=.29*N+.16*q+.15*Y-.12*ft,G=.91+.055*N-.35*Z-.06*ft;break}case 4:Y=y[D],F=Rn((P+.42*tt-.15)*2),I=.12*P+.105*B+.095*q+.13*Y+.085*N+.13*F,V=.38*Y+.26*N+.22*q+.15*B,G=.91+.045*N;break;case 5:z=(C*47+.6*P+.14*B+.035*q)*2048|0,Y=g[z&2047],$=Rn(1-Rs(C*10)*.2/(.0025+_)),I=.055*P+.12*d[D]+.048*Y+.025*N-.25*$,V=.21*d[D]+.11*Y+.07*N-.65*$,G=.62+.085*d[D]+.12*$;break;case 6:Y=m[X],I=.025*P+.016*q+.016*N-.025*Y,V=.014*N,G=.44+.07*B+.025*N;break;case 7:I=.018*P+.012*B+.014*N,V=.12*N+.04*q,G=.38+.045*P+.035*N;break;case 8:{let Z=C*12|0,ft=et*6+(Z&1)*.5;F=Math.min(Rs(ft)*.4,Rs(C*12)*.2),$=Rn((.006+_-F)/(.003+_)),z=f[Z*6+(ft|0)%6],I=.075*z+.038*B+.048*q+.065*N-.18*$,V=.17*N+.11*q-.8*$,G=.87+.045*N+.045*$;break}case 9:Y=Rn((q+.55*N-.61)*3.6),I=.13*P+.095*B+.075*q+.08*N+.18*Y,V=.22*B+.25*q+.24*N+.56*Y,G=.91+.045*N-.15*Y;break;case 10:case 11:{let Z=M===10;F=Math.min(Rs(et*4),Rs(C*4))*w*.25,$=Rn(((Z?.008:.004)+_-F)/(.002+_)),z=f[(C*4|0)*4+(et*4|0)],I=(Z?.035:.055)*z+.018*P+.018*N+.012*q-(Z?.43:.24)*$,V=.045*N+.025*q-(Z?1.15:.85)*$,G=(Z?.39:.53)+.035*z+.025*N+.26*$;break}}r[D]=V;let J=v+D*4;s[J+2]=128+Math.round(127*Math.max(-1,Math.min(1,I))),s[J+3]=Math.round(Rn(G)*255)}}let T=wh[M][1]*.5;for(let O=0,D=0;O<i;O++){let C=(O+1&n)*i,X=(O-1&n)*i,et=O*i;for(let P=0;P<i;P++,D++){let B=(r[et+(P-1&n)]-r[et+(P+1&n)])*T,q=(r[X+P]-r[C+P])*T;M===6&&(B-=.46*m[P+(i>>6)&n]);let N=127/Math.sqrt(1+B*B+q*q),tt=v+D*4;s[tt]=128+Math.round(B*N),s[tt+1]=128+Math.round(q*N)}}}return s}var cv=`
attribute float aTipo;
varying vec3 rlrPos;
varying vec3 rlrNor;
flat varying float rlrTipo;
`,hv=wh.map(([i,,t])=>`vec2(${i.toFixed(3)},${t.toFixed(3)})`).join(`,
`),uv=`
uniform highp sampler2DArray rlrAtlas;
varying vec3 rlrPos;
varying vec3 rlrNor;
flat varying float rlrTipo;
uniform mat3 normalMatrix;
const vec2 rlrParams[12] = vec2[12](${hv});

vec2 rlrPend(vec2 rg) {
  vec2 p = (rg * 255.0 - 128.0) / 127.0;
  return p * inversesqrt(max(0.15, 1.0 - dot(p,p)));
}
`,dv=`
int rlrId = clamp(int(rlrTipo + 0.5), 0, 11);
vec2 rlrPar = rlrParams[rlrId];
vec3 rlrP = rlrPos / rlrPar.x;
vec3 rlrN = normalize(rlrNor);
vec3 rlrW = rlrN * rlrN;
rlrW *= rlrW;
rlrW *= rlrW;
rlrW /= max(dot(rlrW, vec3(1.0)), 0.00001);
vec3 rlrS = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0), rlrN));
float rlrT = float(rlrId);
vec4 rlrX = texture(rlrAtlas, vec3(-rlrP.z * rlrS.x, rlrP.y, rlrT));
vec4 rlrY = texture(rlrAtlas, vec3(rlrP.x, -rlrP.z * rlrS.y, rlrT));
vec4 rlrZ = texture(rlrAtlas, vec3(rlrP.x * rlrS.z, rlrP.y, rlrT));
if (rlrId == 8) {
  rlrY = texture(rlrAtlas, vec3(rlrP.x, -rlrP.z * rlrS.y, 1.0));
}
vec4 rlrMix = rlrX * rlrW.x + rlrY * rlrW.y + rlrZ * rlrW.z;
vec2 rlrUV = vec2(dot(rlrPos, vec3(0.037,0.013,0.021)),
                  dot(rlrPos, vec3(-0.019,0.031,0.034)));
float rlrMacro = texture(rlrAtlas, vec3(rlrUV, 1.0)).b - 0.50196;
float rlrVar = (rlrMix.b * 255.0 - 128.0) / 127.0;
float rlrAmp = (rlrId == 0 || rlrId == 7) ? 0.16 : 0.68;
diffuseColor.rgb *= max(0.35, 1.0 + rlrVar + rlrMacro * rlrAmp);
if (rlrId == 4) {
  float seco = smoothstep(0.02, 0.36, rlrVar + rlrMacro);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(1.18,0.99,0.83), seco);
}
`,fv=`
vec2 rlrDX = rlrPend(rlrX.rg);
vec2 rlrDY = rlrPend(rlrY.rg);
vec2 rlrDZ = rlrPend(rlrZ.rg);
// Whiteout: suma de pendientes en las bases orientadas de cada cara.
vec3 rlrD = vec3(0.0, rlrDX.y, -rlrDX.x * rlrS.x) * rlrW.x
          + vec3(rlrDY.x, 0.0, -rlrDY.y * rlrS.y) * rlrW.y
          + vec3(rlrDZ.x * rlrS.z, rlrDZ.y, 0.0) * rlrW.z;
rlrD -= rlrN * dot(rlrN, rlrD);
normal = normalize(normalMatrix * (rlrN + rlrD));
#ifdef FLIP_SIDED
  normal = -normal;
#endif
#ifdef DOUBLE_SIDED
  normal *= faceDirection;
#endif
`;function Yd({r:i,nivel:t,azar:e}){let n=t===1?256:512,s=new ps(lv(n,e),n,n,12);s.name="Campus \xB7 materiales triplanares",s.format=xn,s.type=pn,s.colorSpace=di,s.wrapS=s.wrapT=Jn,s.magFilter=sn,s.minFilter=Xn,s.generateMipmaps=!0,s.anisotropy=Math.min(t===1?2:8,i.capabilities.getMaxAnisotropy()),s.needsUpdate=!0;function r(o){o.uniforms.rlrAtlas={value:s},o.vertexShader=cv+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      rlrPos = position;
      rlrNor = normal;
      rlrTipo = aTipo;
    `),o.fragmentShader=uv+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+dv).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * rlrMix.a, 0.055, 1.0);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor = clamp(metalnessFactor * rlrPar.y, 0.0, 1.0);
      `).replace("#include <normal_fragment_maps>",fv)}function a(o={}){let c=new Ve({color:16777215,roughness:1,metalness:1,...o,vertexColors:!0});return c.onBeforeCompile=r,c.customProgramCacheKey=()=>"campus-triplanar-array-r187-v1",c}return{lote:a(),clona:a}}var Si={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},pv=new Ms(-1,1,1,-1,0,1),Ah=class extends Ce{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}},mv=new Ah,bi=class{constructor(t){this._mesh=new Ne(mv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vr=class extends Pn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cn.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new bi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var La=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vr(Si),this.copyPass.material.blending=fn,this.timer=new ca}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}La!==void 0&&(a instanceof La?n=!0:a instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends Pn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Na={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ue},cameraProjectionMatrixInverse:{value:new ue},cameraWorldMatrix:{value:new ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new j(-1,-1,-1)},sceneBoxMax:{value:new j(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ua={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Xl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function jd(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=gv(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],c=2*Math.PI*o/n,l=new j(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new Ui(s,t,t);return r.wrapS=Jn,r.wrapT=Jn,r.needsUpdate=!0,r}function gv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var Fa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ch(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraProjectionMatrixInverse:{value:new ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ch(i,t,e){let n=xv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function xv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new j(Math.cos(r),Math.sin(r),a))}return n}var ql=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,c=Math.floor(t+o),l=Math.floor(e+o),h=(3-Math.sqrt(3))/6,d=(c+l)*h,p=c-d,u=l-d,x=t-p,y=e-u,f,m;x>y?(f=1,m=0):(f=0,m=1);let g=x-f+h,M=y-m+h,v=x-1+2*h,w=y-1+2*h,E=c&255,_=l&255,T=this.perm[E+this.perm[_]]%12,O=this.perm[E+f+this.perm[_+m]]%12,D=this.perm[E+1+this.perm[_+1]]%12,C=.5-x*x-y*y;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[T],x,y));let X=.5-g*g-M*M;X<0?s=0:(X*=X,s=X*X*this._dot(this.grad3[O],g,M));let et=.5-v*v-w*w;return et<0?r=0:(et*=et,r=et*et*this._dot(this.grad3[D],v,w)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),d=Math.floor(e+l),p=Math.floor(n+l),u=1/6,x=(h+d+p)*u,y=h-x,f=d-x,m=p-x,g=t-y,M=e-f,v=n-m,w,E,_,T,O,D;g>=M?M>=v?(w=1,E=0,_=0,T=1,O=1,D=0):g>=v?(w=1,E=0,_=0,T=1,O=0,D=1):(w=0,E=0,_=1,T=1,O=0,D=1):M<v?(w=0,E=0,_=1,T=0,O=1,D=1):g<v?(w=0,E=1,_=0,T=0,O=1,D=1):(w=0,E=1,_=0,T=1,O=1,D=0);let C=g-w+u,X=M-E+u,et=v-_+u,P=g-T+2*u,B=M-O+2*u,q=v-D+2*u,N=g-1+3*u,tt=M-1+3*u,H=v-1+3*u,V=h&255,I=d&255,G=p&255,$=this.perm[V+this.perm[I+this.perm[G]]]%12,z=this.perm[V+w+this.perm[I+E+this.perm[G+_]]]%12,Y=this.perm[V+T+this.perm[I+O+this.perm[G+D]]]%12,F=this.perm[V+1+this.perm[I+1+this.perm[G+1]]]%12,J=.6-g*g-M*M-v*v;J<0?s=0:(J*=J,s=J*J*this._dot3(this.grad3[$],g,M,v));let Z=.6-C*C-X*X-et*et;Z<0?r=0:(Z*=Z,r=Z*Z*this._dot3(this.grad3[z],C,X,et));let ft=.6-P*P-B*B-q*q;ft<0?a=0:(ft*=ft,a=ft*ft*this._dot3(this.grad3[Y],P,B,q));let Vt=.6-N*N-tt*tt-H*H;return Vt<0?o=0:(Vt*=Vt,o=Vt*Vt*this._dot3(this.grad3[F],N,tt,H)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,d,p,u,x,y=(t+e+n+s)*c,f=Math.floor(t+y),m=Math.floor(e+y),g=Math.floor(n+y),M=Math.floor(s+y),v=(f+m+g+M)*l,w=f-v,E=m-v,_=g-v,T=M-v,O=t-w,D=e-E,C=n-_,X=s-T,et=O>D?32:0,P=O>C?16:0,B=D>C?8:0,q=O>X?4:0,N=D>X?2:0,tt=C>X?1:0,H=et+P+B+q+N+tt,V=a[H][0]>=3?1:0,I=a[H][1]>=3?1:0,G=a[H][2]>=3?1:0,$=a[H][3]>=3?1:0,z=a[H][0]>=2?1:0,Y=a[H][1]>=2?1:0,F=a[H][2]>=2?1:0,J=a[H][3]>=2?1:0,Z=a[H][0]>=1?1:0,ft=a[H][1]>=1?1:0,Vt=a[H][2]>=1?1:0,Ot=a[H][3]>=1?1:0,Zt=O-V+l,Gt=D-I+l,ht=C-G+l,Lt=X-$+l,Tt=O-z+2*l,Ut=D-Y+2*l,Et=C-F+2*l,Bt=X-J+2*l,Xt=O-Z+3*l,oe=D-ft+3*l,ee=C-Vt+3*l,st=X-Ot+3*l,U=O-1+4*l,Ct=D-1+4*l,Pt=C-1+4*l,Ht=X-1+4*l,gt=f&255,Jt=m&255,Mt=g&255,It=M&255,R=o[gt+o[Jt+o[Mt+o[It]]]]%32,S=o[gt+V+o[Jt+I+o[Mt+G+o[It+$]]]]%32,W=o[gt+z+o[Jt+Y+o[Mt+F+o[It+J]]]]%32,dt=o[gt+Z+o[Jt+ft+o[Mt+Vt+o[It+Ot]]]]%32,pt=o[gt+1+o[Jt+1+o[Mt+1+o[It+1]]]]%32,vt=.6-O*O-D*D-C*C-X*X;vt<0?h=0:(vt*=vt,h=vt*vt*this._dot4(r[R],O,D,C,X));let yt=.6-Zt*Zt-Gt*Gt-ht*ht-Lt*Lt;yt<0?d=0:(yt*=yt,d=yt*yt*this._dot4(r[S],Zt,Gt,ht,Lt));let lt=.6-Tt*Tt-Ut*Ut-Et*Et-Bt*Bt;lt<0?p=0:(lt*=lt,p=lt*lt*this._dot4(r[W],Tt,Ut,Et,Bt));let mt=.6-Xt*Xt-oe*oe-ee*ee-st*st;mt<0?u=0:(mt*=mt,u=mt*mt*this._dot4(r[dt],Xt,oe,ee,st));let Nt=.6-U*U-Ct*Ct-Pt*Pt-Ht*Ht;return Nt<0?x=0:(Nt*=Nt,x=Nt*Nt*this._dot4(r[pt],U,Ct,Pt,Ht)),27*(h+d+p+u+x)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var yr=class i extends Pn{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=jd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new We(this.width,this.height,{type:je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Be({defines:Object.assign({},Na.defines),uniforms:Cn.clone(Na.uniforms),vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new na,this.normalMaterial.blending=fn,this.pdMaterial=new Be({defines:Object.assign({},Fa.defines),uniforms:Cn.clone(Fa.uniforms),vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Be({defines:Object.assign({},Ua.defines),uniforms:Cn.clone(Ua.uniforms),vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader,blending:fn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Be({uniforms:Cn.clone(Si.uniforms),vertexShader:Si.vertexShader,fragmentShader:Si.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:fa,blendDst:bs,blendEquation:Qn,blendSrcAlpha:da,blendDstAlpha:bs,blendEquationAlpha:Qn}),this.blendMaterial=new Be({uniforms:Cn.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:qo,blendSrc:fa,blendDst:bs,blendEquation:Qn,blendSrcAlpha:da,blendDstAlpha:bs,blendEquationAlpha:Qn}),this._fsQuad=new bi(null),this._originalClearColor=new Yt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new li;s.format=ui,s.type=Fi,this.normalRenderTarget=new We(this.width,this.height,{minFilter:Ke,magFilter:Ke,type:je,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ch(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=fn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=fn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=fn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new ql,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let c=a,l=o;s[(a*t+o)*4]=(e.noise(c,l)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Ui(s,t,t,xn,pn);return r.wrapS=Jn,r.wrapT=Jn,r.needsUpdate=!0,r}};yr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Zd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Mr=class i extends Pn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new We(r,a,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new We(r,a,{type:je,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Zd;this.highPassUniforms=Cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cn.clone(Si.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:Si.vertexShader,fragmentShader:Si.fragmentShader,premultipliedAlpha:!0,blending:ua,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Kn,this._fsQuad=new bi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],c=a+1<t?e[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Mr.BlurDirectionX=new At(1,0);Mr.BlurDirectionY=new At(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Yl=class extends Pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Cn.clone(Oa.uniforms),this.material=new ar({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ts?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _v=`
  varying vec3 vDir;

  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }
`,vv=`
  uniform vec3 uSol;
  uniform float uNoche;
  uniform float uEntorno;

  varying vec3 vDir;

  float hash21(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  float ruido(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
      mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    mat2 m = mat2(1.62, 1.18, -1.18, 1.62);
    float n = 0.0;
    float a = .52;

    for (int i = 0; i < OCTAVAS; i++) {
      n += a * ruido(p);
      p = m * p + vec2(17.13, 8.71);
      a *= .49;
    }

    return n;
  }

  float estrellas(vec3 d) {
    vec2 p = d.xz / (1.0 + d.y) * 390.0;
    vec2 id = floor(p);
    float h = hash21(id);
    vec2 centro = vec2(hash21(id + 8.3), hash21(id + 41.7));
    vec2 q = fract(p) - (.15 + .7 * centro);
    float ancho = max(.055, length(fwidth(p)) * .38);
    float punto = 1.0 - smoothstep(.0, ancho, length(q));
    return punto * step(.986, h) * pow(h, 28.0)
      * smoothstep(.06, .45, d.y);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = max(d.y, 0.0);
    float mu = clamp(dot(d, uSol), -1.0, 1.0);
    float ang = length(d - uSol);
    float horizonte = exp(-h * 10.5);
    float altura = pow(h, .42);
    float oeste = pow(max(mu, 0.0), 5.0);

    vec3 cielo;

    if (uNoche < .5) {
      vec3 cenit = vec3(.055, .205, .56);
      vec3 medio = vec3(.23, .50, .92);
      vec3 bruma = vec3(1.13, 1.055, .925);

      cielo = mix(medio, cenit, altura);
      cielo = mix(cielo, bruma, horizonte * .88);
      cielo += vec3(.23, .176, .105) * oeste * (1.0 - .45 * h);

      float aureola = .075 / (.026 + 1.0 - mu);
      cielo += vec3(1.0, .87, .68) * aureola * .24;

      // Cirros de altura, alargados por el viento.
      vec2 uv = d.xz / (h + .095);
      uv = mat2(.86, .51, -.51, .86) * uv;
      uv *= vec2(1.65, 5.6);
      uv += vec2(13.5, 28.7);

      float capa = fbm(uv + .52 * ruido(uv * .7));
      float cirro = smoothstep(.54, .79, capa);
      cirro *= smoothstep(.045, .31, h);
      cirro *= .12 + .19 * smoothstep(.32, .8, ruido(uv * .36));

      vec3 nube = vec3(1.32, 1.30, 1.25) + .38 * oeste;
      cielo = mix(cielo, nube, cirro);

      // El disco no duplica la luz directa en el PMREM.
      float disco = 1.0 - smoothstep(.0043, .0054, ang);
      float halo = exp(-ang * 30.0);
      cielo += vec3(1.0, .88, .69) *
        (halo * .85 + disco * mix(35.0, 2.0, uEntorno));
    } else {
      vec3 cenit = vec3(.0021, .0052, .016);
      vec3 medio = vec3(.008, .019, .046);
      vec3 ciudad = vec3(.082, .059, .052);

      cielo = mix(medio, cenit, altura);
      cielo = mix(cielo, ciudad, exp(-h * 9.5) * .93);

      float luces = ruido(d.xz * 7.0 + 12.7);
      cielo += vec3(.028, .016, .007) * luces * exp(-h * 15.0);

      if (d.y > .02) {
        cielo += vec3(.42, .48, .60) * estrellas(d) * (1.0 - uEntorno);
      }

      float luna = 1.0 - smoothstep(.0044, .0055, ang);
      cielo += vec3(.68, .79, 1.0) *
        (.065 * exp(-ang * 14.0) + luna * mix(2.8, .18, uEntorno));
    }

    // Hemisferio inferior para reflejos y luz rebotada.
    vec3 suelo = mix(
      vec3(.335, .310, .273),
      vec3(.0085, .0078, .0082),
      uNoche
    );

    // fuera del entorno, bajo el horizonte sigue la bruma y no se nota la orilla del mundo
    vec3 lejos = mix(vec3(.60, .66, .73), vec3(.020, .021, .031), uNoche);
    cielo = mix(mix(lejos, suelo, uEntorno), cielo, smoothstep(-.105, .012, d.y));

    gl_FragColor = vec4(max(cielo, vec3(0.0)), 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,yv={uniforms:{tDiffuse:{value:null},uNoche:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uNoche;
    varying vec2 vUv;

    float grano(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * .1031);
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec3 c = texel.rgb;

      // OutputPass ya entreg\xF3 valores de pantalla.
      float lum = dot(c, vec3(.2126, .7152, .0722));
      float curva = lum * (1.0 - lum) * (lum - .48);
      c += curva * mix(.135, .085, uNoche);

      vec2 p = (vUv - .5) * 2.0;
      float radio = dot(p, p);
      float vineta = smoothstep(.22, 2.05, radio);
      c *= 1.0 - vineta * mix(.046, .072, uNoche);

      float n = grano(floor(gl_FragCoord.xy)) - .5;
      c += n * mix(.0048, .0065, uNoche) *
        (.42 + .58 * sin(clamp(lum, 0.0, 1.0) * 3.14159));

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `};function Jd({r:i,es:t,cam:e,nivel:n,caja:s}){let r=n===2,a=new j(-70,83,60).normalize(),o=i.getSize(new At),c=Math.max(1,o.x),l=Math.max(1,o.y);i.outputColorSpace=Ye,i.toneMapping=Ts,i.shadowMap.enabled=!0,i.shadowMap.type=Ss;let h=new la(16773593,3.15);h.position.set(-70,83,60),h.target.position.set(0,0,0),h.castShadow=!0;let d=h.shadow.camera;Object.assign(d,{left:-95,right:105,top:90,bottom:-90,near:10,far:320}),d.updateProjectionMatrix();let p=r?4096:2048;h.shadow.mapSize.set(p,p),h.shadow.bias=r?-105e-6:-16e-5,h.shadow.normalBias=r?.031:.052,h.shadow.radius=r?2.1:1.65,h.shadow.intensity=.96;let u=new sa(13230335,12692369,.38);t.add(h,h.target,u);let x=new vs(780,r?48:32,r?24:16);function y(V){let I=new Be({defines:{OCTAVAS:r?5:3},uniforms:{uSol:{value:a.clone()},uNoche:{value:0},uEntorno:{value:V?1:0}},vertexShader:_v,fragmentShader:vv,side:gn,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!V}),G=new Ne(x,I);return G.frustumCulled=!1,G.renderOrder=-1e4,G.name=V?"Cielo PMREM":"Atm\xF3sfera de Tijuana",G}let f=y(!1);t.add(f);let m=new ms,g=y(!0);m.add(g);let M=new xr(i),v=i.getRenderTarget(),w=i.toneMapping,E=i.toneMappingExposure;i.toneMapping=ti,i.toneMappingExposure=1;function _(V){g.material.uniforms.uNoche.value=V?1:0;let I=M.fromScene(m,.018,.1,1e3,{size:r?256:128});return I.texture.name=V?"Ambiente nocturno":"Ambiente diurno",I}let T=_(!1),O=_(!0);M.dispose(),g.material.dispose(),m.remove(g),i.setRenderTarget(v),i.toneMapping=w,i.toneMappingExposure=E;let D=new kr(14278883,83e-5);t.fog=D;let C,X,et,P,B=!1;if(r){let V=new We(c,l,{type:je,format:xn,depthBuffer:!0,stencilBuffer:!1,samples:4});V.texture.name="Campus HDR MSAA",C=new Hl(i,V),C.setPixelRatio(i.getPixelRatio()),C.setSize(c,l),C.addPass(new Wl(t,e)),X=new yr(t,e,c,l),X.output=yr.OUTPUT.Default,X.blendIntensity=.56,X.updateGtaoMaterial({radius:1.95,distanceExponent:1.65,thickness:.52,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),X.updatePdMaterial({lumaPhi:8,depthPhi:1.6,normalPhi:3,radius:5,radiusExponent:1,rings:2,samples:12});let I=X.render.bind(X),G=[];X.render=function(...$){G.length=0,t.traverseVisible(z=>{if(!z.isMesh)return;let Y=z.material,F=Array.isArray(Y)?Y.every(J=>J.transparent||!J.depthWrite):Y&&(Y.transparent||!Y.depthWrite);(z===f||F||z.userData.sinAO)&&G.push(z)});for(let z of G)z.visible=!1;try{I(...$)}finally{for(let z of G)z.visible=!0}},C.addPass(X),et=new Mr(new At(c,l),.075,.32,1.45),C.addPass(et),C.addPass(new Yl),P=new vr(yv),P.material.toneMapped=!1,C.addPass(P)}function q(V){h.castShadow=!!V,h.shadow.needsUpdate=!0,i.shadowMap.needsUpdate=!0}function N(V){B=!!V,f.material.uniforms.uNoche.value=B?1:0,t.environment=B?O.texture:T.texture,t.environmentIntensity=B?.85:.62,h.color.setHex(B?11718399:16773599),h.intensity=B?.2:4,u.color.setHex(B?7838158:13230335),u.groundColor.setHex(B?5786704:12692369),u.intensity=B?.16:.18,D.color.setHex(B?2501176:12832731),D.density=B?.0016:.0017,i.toneMappingExposure=B?1.35:.82,r&&(et.strength=B?.34:.075,et.radius=B?.46:.32,et.threshold=B?1.1:1.45,X.blendIntensity=B?.4:.56,P.uniforms.uNoche.value=B?1:0),h.shadow.needsUpdate=!0,i.shadowMap.needsUpdate=!0}function tt(V,I){C&&(C.setPixelRatio(i.getPixelRatio()),C.setSize(Math.max(1,V),Math.max(1,I)))}function H(){e.getWorldPosition(f.position),C?C.render():i.render(t,e)}return N(!1),tt(c,l),{sol:h,noche:N,tam:tt,render:H,sombra:q}}var Rh=Math.PI,Kd=Rh/180;function $d({nivel:i=2}){let t=()=>{let e={uNoche:{value:0},uTinte:{value:new Yt(13933128)},uFuerza:{value:0}},n=new Ve({color:3493220,roughness:.115,metalness:.48,envMapIntensity:.65,side:rn,transparent:!1,depthWrite:!0});return n.userData.u=e,n.customProgramCacheKey=()=>`rlr-vidrio-interior-187-${i}`,n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`
        attribute vec2 aCuarto;
        attribute vec3 aTang;
        attribute float aId;
        varying vec2 rCuarto;
        varying vec3 rTang;
        varying vec3 rArriba;
        varying float rId;
      `+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        rCuarto = aCuarto;
        rId = aId;
        rTang = normalize(mat3(modelViewMatrix) * aTang);
        rArriba = normalize(mat3(modelViewMatrix) * vec3(0.,1.,0.));
      `),s.fragmentShader=`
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
          ${i===2?`
          float carril = rCaja(lp,vec2(.72,.15))*techo;
          c = mix(c,vec3(.32,.34,.33),carril);
          float franja = rCaja(vec2(p.x-3.55,p.y-.86),vec2(3.3,.035));
          c *= 1.-.12*franja*fondo;
          `:""}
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
      `+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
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
        // Peque\xF1as separaciones entre volumenes.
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
      `)},n};return{dia:t(),clona:t}}var Ps=class{constructor({nivel:t=2,azar:e=null}={}){this.nivel=t,this.azar=e,this.p=[],this.n=[],this.s=[],this.t=[],this.ids=[],this.i=[],this.signo=1,this.inclinacion=0}pon(t,e,n,s,r,a,o,c){if(s<=0||r<=0)return this;let l=this.p.length/3,h=this.azar?(this.azar()-.5)*.6*Kd:0,d=a+h,p=this.inclinacion,u=Math.cos(d),x=Math.sin(d),y=Math.cos(p),f=Math.sin(p),m=this.signo;for(let[g,M]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=g*s*.5,w=M*r*.5;this.p.push(t+u*v+x*f*w,e+y*w,n-x*v+u*f*w),this.n.push(x*y,-f,u*y),this.t.push(u*m,0,-x*m),this.s.push(o+v*m,e+w*y),this.ids.push(c)}return this.i.push(l,l+1,l+2,l,l+2,l+3),this}malla(t){if(!this.p.length)return new Oe;let e=new Ce;for(let[s,r,a]of[["position",this.p,3],["normal",this.n,3],["aCuarto",this.s,2],["aTang",this.t,3],["aId",this.ids,1]])e.setAttribute(s,new de(r,a));e.setIndex(this.i),e.computeBoundingSphere();let n=new Ne(e,t);return n.receiveShadow=!0,n.castShadow=!1,n.name="Vidrio \xB7 salones",n}};function Qd({W:i,F:t,V:e,a:n,b:s,f:r,est:a,e:o,k:c,H:l,azar:h}){let d=s[0]-n[0],p=s[1]-n[1],u=Math.hypot(d,p);if(u<.01)return;let x=d/u,y=p/u,f=y*r,m=-x*r,g=-Math.atan2(p,d),M=g+(r>0?Rh:0),v=e.nivel!==1,w=(tt,H,V)=>[n[0]+x*tt+f*V,H,n[1]+y*tt+m*V],E=(tt,H,V,I,G,$,z,Y)=>{H>.001&&V>.001&&tt.caja(H,V,I,G,...w($,z,Y),g)},_=(...tt)=>E(t.de(me.METAL),...tt),T=(...tt)=>E(i.de(me.ESTUCO),...tt),O=(tt,H=.08)=>new Yt(tt).multiplyScalar(1+(h()-.5)*H),D=(tt,H,V,I,G,$)=>t.de(me.METAL).cil(I,I,G,$,...w(tt,H,V),v?12:7),C=4279118,X=7897476,et=3159608,P=(tt,H,V,I,G,$)=>{let z=Math.max(1,Math.round(H/(v?1.48:2.85))),Y=H/z;E(t.de(me.PANEL),H,I,$-.025,6700596,tt,V,G-.013);for(let F=0;F<z;F++)E(t.de(me.PANEL),Y-.017,I-.018,$,O(10046773,.15),tt-H/2+Y*(F+.5),V,G)};e.azar=h,e.signo=-r;let B=c*113+o*7+1,q=a==="mixto"?u*.32:u,N=a==="mixto"?[[0,q,"cortina"],[q,u,"cinta"]]:[[0,u,a]];for(let[tt,H,V]of N){let I=H-tt,G=(tt+H)/2,$=V==="cortina",z=V==="barro",Y=$?.29:1.3,F=$?l-.055:l-.75,J=F-Y,Z=(F+Y)/2,ft=$?.065:-.01,Vt=Math.max(1,Math.round(I/($?1.21:1.37))),Ot=I/Vt;if(!$){T(I+.09,1.02,.28,O(15790317),G,.79,0),T(I+.09,.75,.28,O(15330024),G,l-.375,0);for(let Gt of[tt,H])T(.19,J+.02,.28,15198437,Gt,Z,0);z&&(P(G,I+.12,.79,.98,.196,.12),P(G,I+.12,l-.375,.74,.196,.12)),_(I+.05,.058,.31,9606804,G,Y-.012,.056),_(I,.032,.17,et,G,F-.008,.064),v&&_(I,.025,.035,6844012,G,Y-.05,.204)}_(I,.064,.115,C,G,Y+.021,ft+.018),_(I,.056,.115,C,G,F-.022,ft+.018);let Zt=$?1.23:F-.57;$&&_(I,.055,.125,C,G,Zt,ft+.022);for(let Gt=0;Gt<=Vt;Gt++){let ht=tt+Gt*Ot;if(_(Gt===0||Gt===Vt?.083:.048,J,.112,C,ht,Z,ft+.025),v&&_(.016,J,.014,X,ht-.012,Z,ft+.087),Gt===Vt)break;let Lt=ht+Ot/2,Tt=h()<($?.055:.105)&&Ot>.65&&J>.9,Ut=(Et,Bt,Xt=ft,oe=0)=>{e.inclinacion=oe,e.pon(...w(Lt,(Et+Bt)/2,Xt),Ot-.038,(Bt-Et)/Math.cos(oe),M,Lt,B)};if(!Tt)Ut(Y+.022,F-.022);else{let Et=F-.045,Bt=Math.min(.69,J*.49),Xt=-25*Kd,oe=Et-Bt,ee=Bt*Math.sin(-Xt);Ut(Y+.022,oe),_(Ot,.044,.1,C,Lt,oe,ft+.02),Ut(Et-Bt*Math.cos(Xt),Et,ft+ee*.5,Xt),_(Ot-.035,.041,.045,C,Lt,Et-Bt*Math.cos(Xt),ft+ee);for(let st of[-1,1])t.de(me.METAL).mete(new Nn(.037,Bt,.04),C,...w(Lt+st*(Ot-.075)/2,Et-Bt*Math.cos(Xt)/2,ft+ee/2),M,Xt)}}}if(e.inclinacion=0,a==="cortina"&&c===3?(P(u/2,u+1.6,.35,1.15,.7,1.5),_(u+1.65,.052,1.55,8474946,u/2,.937,.71),_(u+1.63,.044,.075,5716786,u/2,-.234,1.417),_(u+1.57,.027,1.38,7684918,u/2,-.23,.69)):(E(t.de(me.CONCRETO),u+.32,.28,.48,14014163,u/2,.12,.17),_(u+.34,.035,.062,9673111,u/2,.256,.39),v&&_(u+.3,.025,.04,6844272,u/2,-.015,.365)),(o===3||o===5)&&u>4){let tt=Math.min(1.52,u/3.5),H=As.clamp(u*(o===5?.38:.62),.68,u-2*tt-.68);for(let I=0;I<3;I++){let G=H+I*tt,$=l-.76,z=O(14211539,.12);_(1.08,.76,.42,z,G,$,.43),_(.66,.63,.028,7831165,G-.13,$,.65),_(.25,.59,.026,12698815,G+.35,$,.65),_(1.16,.058,.56,7830648,G,$-.43,.39);let Y=(F,J,Z,ft)=>t.de(me.METAL).mete(new An(F,F,J,v?24:12),Z,...w(G-.13,$,ft),M,Rh/2);if(Y(.286,.035,4936532,.676),Y(.076,.046,10330782,.702),v){for(let F=-4;F<=4;F++)_(2*Math.sqrt(.28**2-(F*.058)**2),.012,.018,11778228,G-.13,$+F*.058,.717);for(let F of[.14,.225,.281])t.de(me.METAL).mete(new ys(F,.008,4,24),11383470,...w(G-.13,$,.726),M)}for(let F of[-1,1])_(.054,.29,.055,7501939,G+F*.41,$-.56,.23);D(G+.56,$-.27,.262,.024,.69,12039849),_(.28,.04,.041,12039849,G+.44,$-.61,.258)}let V=u-.32;D(V,l/2,.285,.054,l,9606801);for(let I of[.49,l-.46])D(V,I,.285,.066,.055,5988704)}if(a!=="cortina"&&u>5){let tt=Math.max(1,Math.floor(u/9));for(let H=0;H<tt;H++){let V=(H+.5)*u/tt;a==="mixto"&&V<q||(_(.32,.14,.17,5594205,V,.91,.27),_(.265,.058,.13,14014154,V,.835,.29))}}}function jl({azar:i,nivel:t}){let e=t===2,n=Math.PI*2,s=(P=0,B=0,q=0)=>new j(P,B,q),r=(P,B)=>P+(B-P)*i(),a=P=>P[Math.floor(i()*P.length)%P.length],o={value:0},c=new Map,l=new Map,h=s(0,1,0);function d(P){let B=(e?512:256)/(P==="pasto"?2:1),q=document.createElement("canvas");q.width=q.height=B;let N=q.getContext("2d");N.scale(B/512,B/512);let tt=G=>`rgb(${G},${G},${G})`;function H(G,$,z,Y,F,J){N.strokeStyle=J,N.lineWidth=F,N.lineCap="round",N.beginPath(),N.moveTo(G,$),N.lineTo(z,Y),N.stroke()}function V(G,$,z,Y,F,J){N.save(),N.translate(G,$),N.rotate(z),N.fillStyle=tt(J),N.beginPath(),N.moveTo(0,0),N.bezierCurveTo(F*.9,-Y*.24,F*.62,-Y*.72,0,-Y),N.bezierCurveTo(-F*.59,-Y*.7,-F*.8,-Y*.26,0,0),N.fill(),H(0,0,0,-Y*.86,Math.max(.8,F*.052),tt(Math.min(255,J+19))),N.restore()}if(P==="pasto")for(let G=0;G<74;G++){let $=r(155,357),z=$+r(-146,146),Y=r(28,358),F=r(4,13),J=Math.floor(r(142,252)),Z=N.createLinearGradient($,508,z,Y);Z.addColorStop(0,tt(Math.floor(J*.48))),Z.addColorStop(1,tt(J)),N.fillStyle=Z,N.beginPath(),N.moveTo($-F,512),N.quadraticCurveTo($,Y+65,z,Y),N.quadraticCurveTo($+F,Y+94,$+F,512),N.fill(),G%9===0&&V(z,Y+10,(z-$)*.003,24,5,J)}else if(P==="abanico"){H(256,508,256,290,12,tt(177));for(let G=0;G<58;G++){let $=(G/57-.5)*2.8+r(-.013,.013),z=r(203,243)+28*Math.cos($),Y=Math.floor(r(159,249));N.save(),N.translate(256,289),N.rotate($),N.fillStyle=tt(Y),N.beginPath(),N.moveTo(-3,8),N.lineTo(-8,-z*.61),N.lineTo(r(-8,8),-z),N.lineTo(8,-z*.59),N.lineTo(3,8),N.fill(),H(0,0,0,-z*.91,1.5,tt(Math.min(255,Y+16))),N.restore()}}else{let G=P==="pirul",$=P==="eucalipto",z=G?15:$?10:12;for(let Y=0;Y<z;Y++){let F=r(-1.05,1.05),J=r(212,300),Z=r(325,455),ft=256+Math.sin(F)*r(130,230),Vt=r(65,213)+Math.abs(F)*83;H(J,Z,ft,Vt,r(3,6),"#99917a");let Ot=G?12:$?6:8;for(let Zt=0;Zt<Ot;Zt++){let Gt=(Zt+r(.2,1))/Ot,ht=Zt%2?1:-1,Lt=J+(ft-J)*Gt,Tt=Z+(Vt-Z)*Gt,Ut=F*.6+ht*r(.43,1.39);V(Lt,Tt,Ut,r(43,83)*($?1.35:1),r(23,43)*(G?.38:$?.57:1),Math.floor(r(165,253)))}V(ft,Vt,F,r(41,71),G?13:$?17:32,235)}}let I=new $n(q);return I.colorSpace=Ye,I.minFilter=Xn,I.magFilter=sn,I.anisotropy=e?4:2,I}let p=new Ve({vertexColors:!0,roughness:.96}),u={};function x(P){if(u[P])return u[P];let B=d(P),q=P==="pasto"?.24:.29,N=new Ve({map:B,alphaTest:q,vertexColors:!0,side:rn,roughness:.89,metalness:0,alphaToCoverage:e}),tt=new lr({map:B,alphaTest:q,side:rn,depthPacking:Zc});return N.onBeforeCompile=H=>{H.uniforms.uTiempoVeg=o,H.vertexShader=`uniform float uTiempoVeg;
attribute float aViento;
`+H.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 vpVeg = (instanceMatrix * vec4(position, 1.0)).xyz;
          float faseVeg = dot(vpVeg.xz, vec2(.37,.29)) + vpVeg.y * .43;
          float brisaVeg = sin(uTiempoVeg * 1.27 + faseVeg)
            + .38 * sin(uTiempoVeg * 2.19 + faseVeg * 1.83);
          transformed.xz += vec2(.78,.45) * aViento * brisaVeg;
        `),H.fragmentShader=H.fragmentShader.replace("#include <normal_fragment_begin>",`
          #include <normal_fragment_begin>
          normal *= faceDirection;
        `).replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.045,.054,.031);
          #if NUM_DIR_LIGHTS > 0
            float retroVeg = max(0.0, -dot(normal, directionalLights[0].direction));
            reflectedLight.directDiffuse += diffuseColor.rgb *
              directionalLights[0].color * (.085 * retroVeg);
          #endif
        `)},N.customProgramCacheKey=()=>"vegetacion-r187-v1",u[P]={mat:N,depth:tt}}function y(){return{p:[],n:[],c:[],uv:[],w:[],i:[]}}function f(P,B,q,N,tt=0,H=0,V=0){P.p.push(B.x,B.y,B.z),P.n.push(q.x,q.y,q.z),P.c.push(N.r,N.g,N.b),P.uv.push(tt,H),P.w.push(V)}function m(P,B){let q=new Ce,N=(tt,H,V)=>q.setAttribute(tt,new de(H,V));return N("position",P.p,3),N("normal",P.n,3),N("color",P.c,3),B&&(N("uv",P.uv,2),N("aViento",P.w,1)),q.setIndex(P.i),q.computeBoundingSphere(),q.boundingSphere.radius+=.12,q}function g(P,B,q,N,tt=e?8:5){let H;for(let V=0;V<B.length;V++){let I=B[V],G=B[Math.min(V+1,B.length-1)].clone().sub(B[Math.max(0,V-1)]).normalize();H||(H=Math.abs(G.x)<.85?s(1,0,0):s(0,0,1));let $=s().crossVectors(G,H).normalize();H=s().crossVectors($,G).normalize();let z=P.p.length/3;for(let Y=0;Y<tt;Y++){let F=n*Y/tt,J=H.clone().multiplyScalar(Math.cos(F)).addScaledVector($,Math.sin(F));if(f(P,I.clone().addScaledVector(J,q[V]*r(.93,1.07)),J,new Yt(N).multiplyScalar(r(.76,1.14))),V){let Z=z+Y,ft=z+(Y+1)%tt;P.i.push(Z-tt,ft-tt,Z,ft-tt,ft,Z)}}}}function M(P,B,q,N,tt,H,V,I=0){let G=P.p.length/3,$=I?e?4:2:1;for(let z=0;z<=$;z++){let Y=z/$;for(let F=0;F<2;F++){let J=B.clone().addScaledVector(q,F-.5).addScaledVector(N,Y);J.y-=I*Y*Y;let Z=tt.clone().addScaledVector(q,(F-.5)*.27).normalize();f(P,J,Z,H.clone().multiplyScalar(.73+.27*Y),F,Y,V*(.12+Y*.88))}if(z){let F=G+z*2-2;P.i.push(F,F+1,F+2,F+2,F+1,F+3)}}}function v(P,B=0){return s(Math.cos(P),B,Math.sin(P))}function w(P,B,q,N,tt,H){let V=tt==="pirul";for(let I=0;I<N;I++){let G=i()*n,$=r(-1,1),z=Math.cbrt(i()),Y=v(G).multiplyScalar(Math.sqrt(1-$*$));Y.y=$;let F=Y.clone().multiply(q).multiplyScalar(z).add(B),J=(.59+.41*z)*(.84+.16*$)*r(.82,1.15),Z=new Yt(H).multiplyScalar(J),ft=i()*n,Vt=r(.65,1.12)*Math.min(1.12,q.x+.24),Ot=v(ft,V?r(-1.6,-.57):r(-.66,1.6)).normalize().multiplyScalar(Vt*(V?1.35:1)),Zt=v(ft+Math.PI/2).multiplyScalar(Vt*r(.86,1.32));Y.y+=.39,Y.normalize(),M(P,F.clone().addScaledVector(Ot,-.47),Zt,Ot,Y,Z,.037)}}function E(P){let B=y(),q=y(),N=P==="ficus",tt=P==="pirul",H=P==="eucalipto";if(N||tt||H){let I=H?7.5:tt?5.4:5,G=H?11840148:tt?7955018:7825751,$=N?5403460:tt?8885844:7375223,z=[s(0,-.12,0),s(.04,.65,-.03),s(r(-.12,.12),1.5,.07),s(.13,I*.48,-.09),s(-.09,I*.66,.08),s(.08,I*.83,.04)];g(B,z,[.22,.157,.136,.105,.066,.023],G,e?11:7);let Y=N?13:H?10:12;for(let F=0;F<Y;F++){let J=F*2.39996+r(-.3,.3),Z=F/(Y-1),ft=z[2+Math.floor(Z*2.99)].clone(),Vt=(H?1.18:1.48)*Math.sqrt(1-Z*Z)*r(.78,1.09),Ot=v(J).multiplyScalar(Vt);Ot.y=I*((H?.43:.54)+Z*(H?.48:.29))+r(-.2,.2);let Zt=ft.clone().lerp(Ot,.52).add(v(J+.6,-.4).multiplyScalar(.24));g(B,[ft,Zt,Ot],[.072*(1-.48*Z),.04,.012],G,e?6:4);let Gt=Ot.clone().add(v(J+1.3,.54).multiplyScalar(.48));g(B,[Zt,Gt],[.031,.009],G,e?5:3);let ht=r(.77,1.02)*(H?.82:1);w(q,Ot,s(ht,ht*(tt?1.25:.91),ht),e?N?49:H?29:40:N?23:H?14:19,P,$)}}else if(P==="arbusto")for(let I=0;I<5;I++){let G=v(I*2.4).multiplyScalar(I?.42:0);G.y=I?.51:.81,w(q,G,s(.54,.51,.54),e?19:9,"ficus",6848067)}else if(P==="palma"){let I=s(.19,6.85,-.12),G=[],$=[];for(let Y=0;Y<=12;Y++){let F=Y/12;G.push(s(.19*F+.12*Math.sin(F*3),F*6.85-.06,-.12*F)),$.push(.166+.095*Math.exp(-F*16)+.032*F)}g(B,G,$,9732458,e?12:7),g(B,[s(.19,5.19,-.12),s(.19,5.68,-.12),I],[.26,.48,.31],7491897);for(let Y=0;Y<(e?43:24);Y++){let F=Y*2.4,J=I.clone().addScaledVector(v(F),.19);J.y-=r(.09,.68),M(q,J,v(F+Math.PI/2).multiplyScalar(r(.39,.73)),v(F,-3.6).multiplyScalar(r(.26,.43)),v(F),new Yt(a([10187852,8412222,7623481])),.011,.12)}let z=e?32:23;for(let Y=0;Y<z;Y++){let F=Y*2.4,J=.99-1.36*Y/z,Z=v(F,J*1.67).normalize().multiplyScalar(r(1.8,2.46)),ft=I.clone();ft.y+=r(-.09,.19),g(B,[ft,ft.clone().addScaledVector(Z,.54)],[.036,.019],7828295,4),M(q,ft,v(F+Math.PI/2).multiplyScalar(r(1.28,1.85)),Z,v(F,.77).normalize(),new Yt(a([6650691,7571017,5336128])),.064,r(.22,.57))}}else for(let I=0;I<3;I++){let G=I*Math.PI/3;M(q,s(),v(G),s(r(-.13,.13),1,r(-.13,.13)),v(G+Math.PI/2,1.4).normalize(),new Yt(16777215),.054)}let V=P==="palma"?"abanico":P==="arbusto"?"ficus":P;return{tronco:B.i.length?m(B,!1):null,hojas:m(q,!0),...x(V)}}function _(P,B,q,N,tt,H,V=1){let I=P==="pasto"?1:e?3:2,G=P+Math.floor(i()*I);l.has(G)||l.set(G,E(P)),c.has(G)||c.set(G,[]);let $=new $e().setFromAxisAngle(h,i()*n),z=new ue().compose(s(B,N,q),$,s(tt,tt*V,tt)),Y=new Yt(H).multiplyScalar(r(.84,1.12));Y.r*=r(.93,1.09),Y.b*=r(.91,1.1),c.get(G).push({m:z,c:Y})}function T(P,B,q=0,N=1,tt){let H=tt||a(["ficus","ficus","ficus","pirul","eucalipto"]);_(H,P,B,q,N*r(.91,1.09),16777215,r(.93,1.08))}function O(P,B,q=0,N=1){_("palma",P,B,q,N*r(.94,1.06),16777215,r(.92,1.09))}function D(P,B,q=0,N=.7){_("arbusto",P,B,q,N,16777215,r(.77,1.14))}function C(P,B){let q=B?[12756587,11901536,13678460,10259285]:[7570245,8885070,6585148,9606483];for(let[N,tt,H]of P)_("pasto",N,H,tt,r(.2,.5),a(q))}function X(){let P=new Oe;P.name="Vegetaci\xF3n \xB7 campus";for(let[B,q]of c){let N=l.get(B);for(let tt of[!1,!0]){let H=tt?N.hojas:N.tronco;if(!H)continue;let V=new Gn(H,tt?N.mat:p,q.length);V.name=B+(tt?" \xB7 follaje":" \xB7 troncos"),q.forEach(({m:I,c:G},$)=>{V.setMatrixAt($,I),tt&&V.setColorAt($,G)}),V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),V.castShadow=V.receiveShadow=!0,tt&&(V.customDepthMaterial=N.depth),V.computeBoundingSphere(),P.add(V)}}return P}function et(P){o.value=P}return{arbol:T,palma:O,arbusto:D,matas:C,malla:X,viento:et}}function tf({azar:i,nivel:t}){let e=t===2,n=Math.PI,s=n*2,r=[-1,1],a={sedan:[4.6,1.8,1.45,.323,1.36,-1.35],suv:[4.7,1.9,1.75,.361,1.39,-1.39],hatch:[4,1.72,1.5,.307,1.21,-1.22],pickup:[5.4,1.95,1.85,.382,1.65,-1.59],camion:[7.6,2.42,3.12,.475,2.29,-2.19]},o=[[29,15329506],[47,5593440],[65,12107201],[79,2171945],[88,8398635],[96,2308950],[100,11838861]],c=()=>{let V=i();return V<.39?"sedan":V<.72?"suv":V<.89?"hatch":"pickup"};function l(V,I){if(I!=null)return new Yt(I);if(V==="camion")return new Yt(15657696);let G=i()*100;return new Yt(o.find($=>G<$[0])?.[1]??11838861).multiplyScalar(.93+.12*i())}let h=new or({color:16777215,metalness:.2,roughness:.42,clearcoat:.7,clearcoatRoughness:.36,envMapIntensity:1.12}),d=new or({color:2373188,metalness:.2,roughness:.3,clearcoat:.5,clearcoatRoughness:.34,envMapIntensity:1.55}),p=new Ve({vertexColors:!0,roughness:.69,metalness:.06}),u=new Ve({vertexColors:!0,roughness:.32,metalness:.63}),x=new Ve({vertexColors:!0,roughness:.23,metalness:.19}),y=new Ve({color:14475738,roughness:.19,metalness:.22}),f=new Ve({color:10163995,roughness:.23,metalness:.15}),m=[h,d,p,u,x],g=document.createElement("canvas");g.width=g.height=e?128:64;let M=g.getContext("2d"),v=g.width,w=M.createImageData(v,v);for(let V=0;V<v;V++)for(let I=0;I<v;I++){let G=Math.abs((I+.5)/v*2-1),$=Math.abs((V+.5)/v*2-1),z=Math.pow(G**4+$**4,.25),Y=As.clamp((1-z)/.48,0,1);w.data[(V*v+I)*4+3]=174*Y*Y*(3-2*Y)}M.putImageData(w,0,0);let E=new Kn({map:new $n(g),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1});class _{constructor(){this.p=[],this.c=[],this.i=[]}vert(I,G){this.p.push(...I);let $=new Yt(G);return this.c.push($.r,$.g,$.b),this.p.length/3-1}tira(I,G,$=!1){let z=I[0].length,Y=this.p.length/3;for(let F of I)for(let J of F)this.vert(J,G);for(let F=1;F<I.length;F++)for(let J=1;J<z;J++){let Z=Y+(F-1)*z+J-1,ft=Z+1,Vt=Z+z,Ot=Vt+1;$?this.i.push(Z,Vt,ft,ft,Vt,Ot):this.i.push(Z,ft,Vt,ft,Ot,Vt)}}quad(I,G,$,z,Y,F=!1){this.tira([[I,G],[z,$]],Y,F)}geo(){let I=new Ce;return I.setAttribute("position",new de(this.p,3)),I.setAttribute("color",new de(this.c,3)),I.setIndex(this.i),I.computeVertexNormals(),I.computeBoundingSphere(),I}}let T=1645599,O=2434601,D=12172992,C=(V,I,G)=>[V,I,G],X=new Map;function et(V){if(X.has(V))return X.get(V);let[I,G,$,z,Y,F]=a[V],J=G/2,Z=I/2,ft=V==="camion",Vt=V==="pickup",Ot=V==="suv",Zt=V==="sedan",Gt=ft?1.31:$*(Vt?.645:Ot?.63:.657),ht=ft?.37:Vt||Ot?.245:.165,Lt=Array.from({length:7},()=>new _),[Tt,Ut,Et,Bt,Xt,oe,ee]=Lt,st=[Y,F],U=ft?.265:Vt||Ot?.235:.205,Ct=J-U*.43,Pt=ft?[[-1,.91,.96],[-.975,.99,1],[-.91,1,1],[.91,1,1],[.975,.99,1],[1,.91,.96]]:[[-1,.78,.77],[-.974,.92,.91],[-.91,.982,.99],[-.72,1,1],[-.44,.996,1],[0,.992,1],[.48,1,1],[.72,.998,.99],[.88,.968,.92],[.965,.89,.8],[1,.73,.716]];function Ht([it,_t,Dt]){let Rt=J*_t,ot=Gt*Dt,St=it*Z,kt=[[0,ht],[.78,ht],[.93,ht+.046],[.99,ht+.14],[1,ot*.74],[.987,ot-.075],[.935,ot-.018],[.77,ot],[0,ot+.018]],wt=e?kt:kt.filter((ne,Qt)=>![1,4,6].includes(Qt));return[...wt.slice(0,-1).map(([ne,Qt])=>C(ne*Rt,Qt,St)),...wt.slice().reverse().map(([ne,Qt])=>C(-ne*Rt,Qt,St))]}let gt=Pt.map(Ht);Tt.tira(gt,16777215);function Jt(it,_t){let Dt=C(0,(ht+it[Math.floor(it.length/2)][1])*.5,it[0][2]),Rt=Tt.vert(Dt,16777215);for(let ot=0;ot<it.length-1;ot++){let St=Tt.vert(it[ot],16777215),kt=Tt.vert(it[ot+1],16777215);Tt.i.push(Rt,_t?kt:St,_t?St:kt)}}Jt(gt[0],!0),Jt(gt.at(-1),!1);let[Mt,It,R,S]=(ft?[-.975,-.94,.92,.976]:Vt?[-.285,-.255,.23,.535]:Zt?[-.7,-.385,.188,.555]:Ot?[-.882,-.76,.26,.58]:[-.865,-.655,.225,.58]).map(it=>it*Z),W=Gt-.015,dt=$-.045,pt=J*(ft?.973:.921),vt=J*(ft?.935:.77);function yt(it,_t,Dt,Rt=0){let ot=Mt+(It-Mt)*it,St=S+(R-S)*it;return C(_t*(pt+(vt-pt)*it+Rt),W+(dt-W)*it,ot+(St-ot)*Dt)}for(let it of r){Tt.tira([[yt(0,it,0),yt(0,it,1)],[yt(1,it,0),yt(1,it,1)]],16777215,it>0);let _t=ft?[0,.135,.27,.405,.54,.675,.81,1]:Vt?[0,.44,1]:Zt?[0,.465,1]:[0,.23,.55,1];for(let Dt=1;Dt<_t.length;Dt++){let Rt=_t[Dt-1]+.012,ot=_t[Dt]-.012;for(let[St,kt,wt,ne,Qt]of[[Et,0,.057,.952,.009],[Ut,.009,.105,.91,.015]])St.tira([[yt(wt,it,Rt+kt,Qt),yt(wt,it,ot-kt,Qt)],[yt(ne,it,Rt+kt,Qt),yt(ne,it,ot-kt,Qt)]],T,it>0)}}for(let it of r){let Dt=function(Rt,ot,St){let kt=yt(Rt,1,_t);return C(kt[0]*ot,kt[1],kt[2]+it*(St+.036*(1-ot*ot)))},_t=it>0?1:0;for(let[Rt,ot,St,kt,wt]of[[Tt,0,1,1,0],[Et,.045,.965,.969,.009],[Ut,.09,.92,.932,.016]]){let ne=e?[-kt,-kt*.53,0,kt*.53,kt]:[-kt,0,kt];Rt.tira([ne.map(Qt=>Dt(ot,Qt,wt)),ne.map(Qt=>Dt(St,Qt,wt))],T,it<0)}}Tt.tira([It,(It+R)/2,R].map(it=>[-1,-.91,0,.91,1].map(_t=>C(vt*_t,dt+.045*(1-Math.abs(_t)**6),it))),16777215,!0);function lt(it,_t,Dt,Rt,ot=e?10:6){let[St,kt,wt]=_t,[ne,Qt,_e]=Dt;it.tira([-.5,0,.5].map(Ee=>Array.from({length:ot+1},(Se,ze)=>{let qe=ze*s/ot,hn=Math.cos(Ee*n);return C(St+ne*hn*Math.cos(qe),kt+Qt*Math.sin(Ee*n),wt+_e*hn*Math.sin(qe))})),Rt,!0)}function mt(it,_t,Dt,Rt,ot,St,kt,wt,ne=.025){let Qt=(_e,Ee)=>C(_e,Ee,_t*(kt-ne*(_e/J)**2));it.quad(Qt(Dt,ot),Qt(Rt,ot),Qt(Rt,St),Qt(Dt,St),wt,_t<0)}for(let it of r){let _t=it>0,Dt=_t?Gt*.716:Gt*.77;if(lt(Et,C(0,ht+.096,it*(Z-.052)),C(J*.885,.064,.091),3553596),_t){let St=Dt-.153,kt=Dt-.047;Bt.quad(C(-J*.405,St-.009,Z+.016),C(J*.405,St-.009,Z+.016),C(J*.455,kt+.008,Z+.014),C(-J*.455,kt+.008,Z+.014),7501948),Et.quad(C(-J*.389,St,Z+.021),C(J*.389,St,Z+.021),C(J*.438,kt,Z+.019),C(-J*.438,kt,Z+.019),2106408);for(let Qt=0;Qt<(e?3:2);Qt++){let _e=(Qt+1)/(e?4:3),Ee=St+(kt-St)*_e,Se=J*(.382+.043*_e);mt(Bt,it,-Se,Se,Ee,Ee+.007,Z+.029,Qt===0?6449517:4475728,.008)}mt(Bt,it,-J*.448,J*.448,kt+.003,kt+.014,Z+.026,10791597,.01);let wt=ht+.063,ne=Math.min(ht+.151,St-.022);if(ne>wt+.018&&(Et.quad(C(-J*.565,wt,Z+.041),C(J*.565,wt,Z+.041),C(J*.495,ne,Z+.037),C(-J*.495,ne,Z+.037),1514270),e)){let Qt=wt+(ne-wt)*.53;mt(Bt,it,-J*.51,J*.51,Qt,Qt+.007,Z+.047,4278091,.008);for(let _e of r)for(let Ee=1;Ee<=3;Ee++){let Se=_e*J*Ee*.125;mt(Et,it,Se-.006,Se+.006,wt+.008,ne-.008,Z+.049,3159610,.008)}}if(mt(Et,it,-J*.84,J*.84,Dt+.015,Dt+.024,Z+.017,4474954,.065),!ft)for(let Qt of r){let _e=Qt*J*.7,Ee=Qt*J*.755,Se=Z-.115,ze=Math.min(Z-.14,S+.025);Et.quad(C(_e-.005,Gt+.009,Se),C(_e+.005,Gt+.009,Se),C(Ee+.005,Gt+.009,ze),C(Ee-.005,Gt+.009,ze),5658971)}}else{mt(Et,it,-J*.835,J*.835,Dt+.014,Dt+.024,Z+.016,4803662,.055),mt(Bt,it,-J*.415,J*.415,Dt-.105,Dt-.088,Z+.022,8752014,.018);for(let St of r){let kt=St*J*.435;mt(Et,it,kt-.006,kt+.006,ht+.163,Dt-.022,Z+.019,4935248,.02)}if(mt(Et,it,-J*.435,J*.435,ht+.155,ht+.165,Z+.02,4935248,.02),!ft&&!Vt)for(let St of r){let kt=St*J*.685,wt=St*J*.745;Et.quad(C(kt-.005,Gt+.009,-Z+.105),C(kt+.005,Gt+.009,-Z+.105),C(wt+.005,Gt+.009,Mt-.025),C(wt-.005,Gt+.009,Mt-.025),5658971,!0)}}let Rt=_t?ht+.112:Math.max(ht+.17,Dt-.274),ot=_t?Z+.056:Z+.029;mt(Et,it,-.169,.169,Rt-.007,Rt+.143,ot,2698544,.006),mt(Bt,it,-.157,.157,Rt,Rt+.134,ot+.004,14079690,.006);for(let St=0;St<(e?6:4);St++){let wt=-.119+St*(.238/(e?6:4));mt(Et,it,wt,wt+(e?.022:.037),Rt+.048,Rt+.084,ot+.008,4870226,.006)}for(let St of r){let kt=Dt-(_t?.133:.151),wt=(Qt,_e,Ee=0)=>{let Se=_t?.455:.425,ze=_t?.908:.925,qe=St*J*(Se+(ze-Se)*Qt),hn=kt+Qt*(_t?.031:.018)+_e*(_t?.137:.166),nn=Z+.028-Qt*(_t?.103:.088)-_e*.009+Ee;return C(qe,hn,it*nn)},ne=(Qt,_e,Ee,Se,ze,qe,hn)=>{Qt.quad(wt(_e,Se,qe),wt(Ee,Se,qe),wt(Ee,ze,qe),wt(_e,ze,qe),hn,St*it<0)};if(ne(Et,0,1,0,1,0,_t?1515044:2755598),_t){if(ne(Xt,.04,.96,.08,.92,.006,7305858),e)for(let[Qt,_e]of[[.3,.05],[.66,.04]]){let Ee=wt(Qt,.44,.01);lt(Et,Ee,C(_e*1.25,_e*1.2,.014),2107180,8),lt(oe,C(Ee[0],Ee[1],Ee[2]+it*.008),C(_e,_e*.95,.016),15331056,8)}ne(oe,.06,.94,.8,.91,.012,15922675),ne(Xt,.86,.95,.12,.74,.012,11958836)}else ne(ee,.04,.96,.4,.94,.007,10688027),ne(ee,.04,.62,.07,.36,.007,8196630),ne(Xt,.65,.96,.07,.36,.007,14277846)}}for(let it of r){let _t=it*J;if(lt(Et,C(it*(pt+.075),Gt+.105,S-.16),C(.128,.071,.091),T),lt(Tt,C(it*(pt+.085),Gt+.13,S-.153),C(.124,.059,.088),16777215),!ft)for(let Dt of[.22,.63]){let Rt=Mt+(S-Mt)*Dt;lt(Bt,C(_t*.996,Gt-.118,Rt),C(.026,.022,.092),10199201,6)}if(Et.quad(C(_t*.976,ht+.028,F+z),C(_t*.976,ht+.028,Y-z),C(_t*.996,ht+.091,Y-z),C(_t*.996,ht+.091,F+z),T,it>0),ft){let Dt=it*(J+.004);Et.quad(C(Dt,.79,-Z*.91),C(Dt,.79,Z*.91),C(Dt,1.07,Z*.91),C(Dt,1.07,-Z*.91),2580842,it>0)}for(let Dt of st){let Rt=e?16:9,ot=(St,kt)=>Array.from({length:Rt+1},(wt,ne)=>{let Qt=-.24+(n+.48)*ne/Rt;return C(it*(J+kt),z+St*Math.sin(Qt),Dt+St*Math.cos(Qt))});Et.tira([ot(z*.76,.009),ot(z*1.105,.012)],1118997,it>0),Et.tira([ot(z*1.105,.012),ot(z*1.16,.006)],3487546,it>0)}}if(Vt){Et.quad(C(-J*.81,Gt+.022,-Z*.88),C(-J*.81,Gt+.022,Mt-.025),C(J*.81,Gt+.022,Mt-.025),C(J*.81,Gt+.022,-Z*.88),3158580);for(let it of r)lt(Tt,C(it*J*.856,Gt+.035,(-Z*.88+Mt)/2),C(.065,.045,(Mt+Z*.88)/2+.04),16777215)}let Nt=new _,k=e?20:12;function at(it,_t){return Array.from({length:k+1},(Dt,Rt)=>C(it,_t*Math.cos(Rt*s/k),_t*Math.sin(Rt*s/k)))}let rt=U/2;Nt.tira([at(-rt,z*.61),at(-rt,z*.89),at(-rt*.7,z),at(rt*.7,z),at(rt,z*.91),at(rt,z*.61)],O),Nt.tira([at(rt,z*.62),at(rt+.009,z*.55)],D),Nt.tira([at(rt-.004,z*.55),at(rt-.004,0)],3422267);for(let it=0;it<5;it++){let _t=it*s/5,Dt=(Rt,ot)=>C(rt+.014,z*Rt*Math.cos(_t+ot),z*Rt*Math.sin(_t+ot));Nt.quad(Dt(.12,-.39),Dt(.56,-.115),Dt(.56,.115),Dt(.12,.39),11975614)}Nt.tira([at(rt+.018,z*.174),at(rt+.018,0)],9607582);let Ft={geos:Lt.map(it=>it.geo()),rueda:Nt.geo(),plano:new ci(G*1.46,I*1.27).rotateX(-n/2),wx:Ct,R:z,ejes:st};return X.set(V,Ft),Ft}let P=new Map;function B(V,I,G=0,$=.06,z,Y){Object.hasOwn(a,z)||(z=c()),P.has(z)||P.set(z,[]),P.get(z).push({mat:new ue().makeRotationY(G).setPosition(V,$,I),color:l(z,Y)})}function q(V,I){for(let G of r)for(let $ of V.ejes){let z=new ue().makeRotationY(G<0?n:0).setPosition(G*V.wx,V.R,$);I(z,G,$)}}function N(){let V=new Oe;for(let[I,G]of P){let z=function(Y,F,J=1){let Z=new Gn(Y,F,G.length*J);Z.castShadow=Z.receiveShadow=F!==E;let ft=0;for(let Vt of G)J===4?q($,Ot=>Z.setMatrixAt(ft++,Vt.mat.clone().multiply(Ot))):(Z.setMatrixAt(ft,Vt.mat),F===h&&Z.setColorAt(ft,Vt.color),ft++);Z.computeBoundingSphere(),V.add(Z)},$=et(I);m.forEach((Y,F)=>z($.geos[F],Y)),z($.rueda,u,4),z($.plano,E)}return V}function tt(V,I){Object.hasOwn(a,I)||(I=c());let G=et(I),$=new Oe,z=h.clone();z.color.copy(l(I,V));function Y(F,J){let Z=new Ne(F,J);return Z.castShadow=Z.receiveShadow=J!==E,$.add(Z),Z}return[z,d,p,u].forEach((F,J)=>Y(G.geos[J],F)),Y(G.geos[5],y),Y(G.geos[6],f),Y(G.plano,E),$.userData.ruedas=[],q(G,(F,J,Z)=>{let ft=new Oe;ft.position.set(J*G.wx,G.R,Z);let Vt=new Ne(G.rueda,u);Vt.rotation.y=J<0?n:0,Vt.castShadow=Vt.receiveShadow=!0,ft.add(Vt),$.add(ft),$.userData.ruedas.push(ft)}),$}function H(V){y.emissive.setHex(V?16769709:0),y.emissiveIntensity=V?3.6:0,f.emissive.setHex(V?16716553:0),f.emissiveIntensity=V?1.65:0}return{pon:B,malla:N,movil:tt,noche:H}}function ef({L:i,V:t,azar:e,nivel:n,via:s}){let r=[],a=n>=2,o=Math.PI,c=o*2,l=(st,U)=>st+(U-st)*e(),h=(st,U)=>Math.floor(l(st,U+1)),d=st=>st[Math.floor(e()*st.length)],p=st=>Math.max(0,Math.min(1,st)),u=(st,U=l(.87,1.06))=>new Yt(st).multiplyScalar(U),x=[14272167,14866109,13209462,14201210,12168352,14999505,12152659,14000778,12958894,11183773,14141082],y=[12432808,13222581,11117722,13682873,11835015,11314846],f=[4277319,5657422,6707533,3423296,7760476],m=[],g=[4215643,5465707,3491405,6583672,3754058],M=[11713226,13880512,6388881,10248020,5464164,13022103],{CONCRETO:v,ESTUCO:w,ASFALTO:E,METAL:_,LAMINA:T,BLOCK:O,TIERRA:D,LISO:C}=me,X=(...st)=>i.caja(...st),et=(...st)=>i.cil(...st),P=new Map;function B(st,U,Ct,Pt,Ht,gt){let Jt=st+":"+U;P.has(Jt)||P.set(Jt,{t:st,c:U,p:[]}),P.get(Jt).p.push(...Ct,...Pt,...Ht,...Ct,...Ht,...gt)}function q(){for(let{t:st,c:U,p:Ct}of P.values()){let Pt=new Ce;Pt.setAttribute("position",new de(Ct,3)),Pt.computeVertexNormals(),i.de(st).mete(Pt,U)}P.clear()}function N(st,U,Ct,Pt,Ht=5){let gt=new j(...U).sub(new j(...st)),Jt=gt.length();if(Jt<.001)return;let Mt=new An(Ct,Ct,Jt,Ht,1,!0);Mt.applyQuaternion(new $e().setFromUnitVectors(new j(0,1,0),gt.normalize())),i.mete(Mt,Pt,(st[0]+U[0])/2,(st[1]+U[1])/2,(st[2]+U[2])/2)}function tt(st,U,Ct,Pt=0){let Ht=Math.cos(Ct),gt=Math.sin(Ct),Jt=(It,R,S)=>[st+Ht*It+gt*S,Pt+R,U-gt*It+Ht*S];return{p:Jt,b:(It,R,S,W,dt,pt,vt)=>X(It,R,S,W,...Jt(dt,pt,vt),Ct)}}let H=-8*o/180,V=Math.cos(H),I=Math.sin(H),G=(st,U)=>[V*st+I*U,-I*st+V*U];function $(st,U){let Ct=Math.hypot(st,U),Pt=p((Ct-108)/140),Ht=p((-U+.24*st-36)/95),gt=p((st-.14*U-57)/88),Jt=.84+.095*Math.sin(st*.043+U*.017)+.065*Math.cos(U*.063-st*.023);return-.72+25*Pt*Pt*(3-2*Pt)*Math.max(Ht,gt)*Jt}let z=[10259829,10720379,10457208,10786430,10062708];i.de(D);let Y=new gs(420,a?112:64);Y.rotateX(-o/2),i.mete(Y,10457466,0,-.735,0);let F=a?8:12;function J(st,U,Ct=0){let[Pt,Ht]=G(st,U);return[Pt,$(Pt,Ht)+Ct,Ht]}for(let st=-288;st<288;st+=F)for(let U=-288;U<288;U+=F){let Ct=Math.hypot(st+F/2,U+F/2);if(Ct>285)continue;let Pt=Ct<102?10720898:d(z);B(D,Pt,J(st,U),J(st,U+F),J(st+F,U+F),J(st+F,U))}function Z(st,U,Ct,Pt,Ht,gt,Jt){let Mt=gt!==0,It=Ht+(Mt?o/2:o),R=Mt?Pt:Ct,S=Mt?Ct:Pt,{p:W,b:dt}=tt(st,U,It,-.56),pt=e()<(gt===2?.43:.59)?2:1,vt=l(2.72,3.04),yt=pt*vt,lt=e()<.21,mt=u(d(x)),Nt=u(d(y)),k=d(f),at=S/2,rt=pt===2&&e()<.48?l(.55,1.55):0;i.de(v),dt(R+.12,.25,S+.1,9603968,0,.055,0);for(let Rt=0;Rt<pt;Rt++){let ot=Rt?rt:0,St=at-ot,kt=Rt*vt;i.de(lt&&Rt===pt-1?O:w),dt(R,vt,S-ot,Rt&&e()<.24?u(d(x)):mt,0,kt+vt/2,-ot/2),i.de(v),dt(R+.12,.15,S-ot+.14,Nt,0,kt+vt,-ot/2);let wt=gt===2&&!Rt&&Jt%2===0,ne=!Rt&&(wt||e()<.51),Qt=ne?R*.49:.97,_e=-R/2+Qt/2+.34;if(!Rt){if(i.de(_),dt(Qt,2.22,.085,k,_e,1.16,St+.045),dt(Qt+.18,.12,.18,11182739,_e,2.31,St+.08),ne)for(let Se=1;Se<(a?10:5);Se++)dt(Qt-.06,.025,.035,7828330,_e,.1+Se*2.1/(a?10:5),St+.103);else dt(.055,.18,.05,11641997,_e+.33,1.03,St+.11);wt&&(i.de(T),dt(R+.14,.15,1.05,d([9326913,6584952,9731415]),0,2.52,St+.45))}let Ee=Rt?2:1;for(let Se=0;Se<Ee;Se++){let ze=Rt?(Se?.245:-.245)*R:R*.25,qe=Math.min(Rt?1.58:1.48,R*.28),hn=kt+1.59,nn=St+.045;if(i.de(_),dt(qe+.16,1.34,.09,8879986,ze,hn,nn),i.de(C),dt(qe,1.18,.055,d(g),ze,hn,nn+.065),i.de(_),dt(.046,1.21,.045,12762544,ze,hn,nn+.11),a||!Rt){for(let pi=-2;pi<=2;pi++)dt(.025,1.29,.025,k,ze+pi*qe/5,hn,nn+.145);dt(qe+.07,.032,.035,k,ze,hn-.23,nn+.145)}i.de(v),dt(qe+.25,.08,.25,12169378,ze,hn-.67,nn+.045)}for(let Se=0;Se<2;Se++){let ze=(Se?.23:-.23)*R;i.de(_),dt(1.31,1.13,.08,11577757,ze,kt+1.62,-at-.035),i.de(C),dt(1.18,1.01,.045,d(g),ze,kt+1.62,-at-.095),a&&(i.de(_),dt(.035,1.03,.03,k,ze,kt+1.62,-at-.13))}}let Ft=l(.25,.53);i.de(lt?O:w);for(let Rt of[-1,1])dt(.12,Ft,S-rt,mt,Rt*(R/2-.06),yt+Ft/2,-rt/2),dt(R,Ft,.12,mt,0,yt+Ft/2,Rt>0?at-rt-.06:-at+.06);e()<.46&&(i.de(lt?O:w),dt(2.12,2.08,2.36,u(d(x)),-R*.25,yt+1.08,-at+1.48),i.de(v),dt(2.3,.13,2.52,Nt,-R*.25,yt+2.16,-at+1.48));let it=R*.27,_t=-at+1.35,Dt=e()<.78?2434857:12167045;if(i.de(v),dt(1.36,.27,1.36,9735296,it,yt+.19,_t),i.de(C),et(.52,.59,1.05,Dt,...W(it,yt+.87,_t),a?12:7),et(.22,.52,.17,Dt,...W(it,yt+1.48,_t),a?12:7),et(.22,.22,.07,3158580,...W(it,yt+1.6,_t),8),e()<.57){i.de(_);let Rt=R*.23,ot=at-rt-1.12;N(W(Rt-.62,yt+.43,ot),W(Rt+.62,yt+.43,ot),.27,12894387,9);for(let St of[-1,1])dt(.1,.24,.35,7827815,Rt+St*.43,yt+.18,ot),a&&et(.23,.23,.05,12894387,...W(Rt+St*.58,yt+.43,ot),7)}if(i.de(_),lt||e()<.32)for(let Rt of[-1,1])for(let ot=0;ot<(a?3:1);ot++){let St=Rt*(R/2-.19)+ot*.045;N(W(St,yt,-at+.2),W(St+.025,yt+l(.78,1.42),-at+.2),.014,6901564,4)}if(e()<.32){let Rt=-R*.32,ot=at-rt-.75;N(W(Rt,yt,ot),W(Rt,yt+2.25,ot),.025,k);for(let St=0;St<3;St++)N(W(Rt-.43,yt+2.1-St*.16,ot),W(Rt+.43,yt+2.1-St*.16,ot),.015,9868171,4)}if(e()<.41){for(let ot of[-1,1])N(W(ot*1.45,yt,.05),W(ot*1.45,yt+1.55,.05),.026,k);N(W(-1.45,yt+1.48,.05),W(1.45,yt+1.48,.05),.012,k,3),i.de(C);for(let ot=0;ot<5;ot++){let St=l(.36,.78);dt(l(.28,.48),St,.028,d(M),-1.09+ot*.53,yt+1.46-St/2,.05)}}}for(let st=0;st<13;st++)Z(-8+st*7.1,-49.5+st*.86,6.3,8,-.12,0,st);for(let st=0;st<10;st++)Z(87.5-st*3.1,-31+st*7.1,9,6.2,-.42,1,st);for(let st=0;st<5;st++)Z(-43-st*3.6,-30+st*11,10,9,.18,2,st);i.de(E),X(80,.11,30,8750465,50,-.635,60),i.de(w),X(48,2.38,22,11644837,62,.59,59),i.de(T);for(let st of[-1,1]){let U=new Nn(48.55,.12,11.42);i.mete(U,st>0?8756137:9677238,62,2.12,59+st*5.65,0,st*.056)}X(48.7,.13,.36,7769758,62,2.48,59),i.de(_);for(let st=0;st<=(a?40:20);st++){let U=38+st*(a?1.2:2.4);for(let Ct of[-1,1])N([U,2.48,59],[U,1.85,59+Ct*11.3],.027,7440534,4)}for(let st=0;st<4;st++)X(.075,1.92,3.75,6647928,37.96,.39,51+st*5.2),X(.13,.1,4,9671307,37.91,1.4,51+st*5.2);i.de(v);for(let st=0;st<10;st++)X(5.1,.018,.09,13025971,15,-.568,47+st*2.65);let ft=[9013122,9407621,8750208];function Vt(st,U,Ct){return st>-45-Ct&&st<78+Ct&&U>-46-Ct&&U<41+Ct||st>-66-Ct&&st<95+Ct&&U>-59-Ct&&U<77+Ct?!1:Math.hypot(st,U)<264}function Ot(st,U,Ct,Pt,Ht,gt,Jt,Mt){let[It,R]=G(st,U),{p:S}=tt(It,R,H),W=Ct/2,dt=Pt/2,pt=[[-W,-dt],[-W,dt],[W,dt],[W,-dt]],vt=pt.map(([k,at])=>J(st+k,U+at)),yt=Math.max(...vt.map(k=>k[1]))+Ht,lt=pt.map(([k,at])=>S(k,yt,at)),mt=Mt?T:w;for(let k=0;k<4;k++){let at=(k+1)%4,rt=vt[k].slice(),Ft=vt[at].slice();rt[1]-=.38,Ft[1]-=.38,B(mt,gt,rt,Ft,lt[at],lt[k])}if(Mt){let k=S(-W,yt+.63,0),at=S(W,yt+.63,0);B(T,Jt,lt[0],k,at,lt[3]),B(T,Jt,k,lt[1],lt[2],at),B(T,gt,lt[0],lt[1],k,k),B(T,gt,lt[2],lt[3],at,at)}else B(v,Jt,...lt);let Nt=Math.hypot(It,R);if(Nt<(a?262:150)){let k=Ht>4.8?2:1;for(let at=0;at<k;at++){let rt=yt-1.77-at*2.75;for(let Ft of[-1,1]){let it=Ft*(dt+.024),_t=d(g),Dt=-W*.65,Rt=Mt?W*.68:-W*.05,ot=[S(Dt,rt,it),S(Rt,rt,it),S(Rt,rt+.91,it),S(Dt,rt+.91,it)];if(Ft<0&&ot.reverse(),B(C,_t,...ot),e()<.34){let St=S(0,0,Ft*.05),kt=S(0,0,0);m.push(ot.map(wt=>wt.map((ne,Qt)=>ne+St[Qt]-kt[Qt])))}}}if(!Mt&&a&&Nt<215){i.de(w);let at=tt(It,R,H,yt),rt=.16;at.b(Ct,.34,rt,gt,0,.17,dt-rt/2),at.b(Ct,.34,rt,gt,0,.17,rt/2-dt),at.b(rt,.34,Pt,gt,W-rt/2,.17,0),at.b(rt,.34,Pt,gt,rt/2-W,.17,0),e()<.34&&R<40&&at.b(2.1,2,2.3,u(d(x)),-W+1.4,1,-dt+1.5)}!Mt&&R<40&&e()<.62&&(i.de(C),et(.43,.52,1.04,d([3158322,3750199,12035980]),...S(W*.49,yt+.52,dt*.45),a?7:5))}}let Zt=44,Gt=35;for(let st=-6;st<=6;st++)for(let U=-8;U<=8;U++){let Ct=st*Zt,Pt=U*Gt;if(Math.hypot(Ct,Pt)>278)continue;for(let Mt of[0,1]){let It=a?6:3;for(let R=0;R<It;R++){let S=Ct-Zt/2+(Mt?0:R*Zt/It),W=Pt-Gt/2+(Mt?R*Gt/It:0),dt=Mt?6.5:Zt/It,pt=Mt?Gt/It:6.3,[vt,yt]=G(S+dt/2,W+pt/2);if(!Vt(vt,yt,6))continue;let lt=Mt?.085:.063;B(E,ft[Mt],J(S,W,lt),J(S,W+pt,lt),J(S+dt,W+pt,lt),J(S+dt,W,lt))}}let Ht=e()<.14,gt=Ht?2:a?5:4,Jt=Ht?1:2;for(let Mt=0;Mt<gt;Mt++)for(let It=0;It<Jt;It++){let R=35.5/gt,S=26.5/Jt,W=Ct-14+(Mt+.5)*R,dt=Pt-9.5+(It+.5)*S,[pt,vt]=G(W,dt);if(!Vt(pt,vt,Math.hypot(R,S)*.51)||e()<.095)continue;let lt=vt>40&&vt<115&&pt>-100&&pt<120?l(2.44,3.32):Ht?l(3.8,6.3):e()<.53?l(2.65,3.35):l(5.3,6.35);Ot(W,dt,R-l(.32,1.1),S-l(1.1,3.7),lt,d(x),d(Ht?[9477538,11120814,9281448]:y),Ht)}if(e()<(a?.78:.45)){let[Mt,It]=G(Ct+l(-14,15),Pt-10.4);Vt(Mt,It,3)&&!(It>40&&It<115)&&t.arbol(Mt,It,$(Mt,It),l(.64,1.04),0)}}q();function ht(st,U){for(let Ct=1;Ct<st.length;Ct++){let[Pt,Ht]=st[Ct-1],gt=st[Ct][0]-Pt,Jt=st[Ct][1]-Ht,Mt=Math.hypot(gt,Jt);if(!(Mt<.001)){if(U<=Mt||Ct===st.length-1){let It=p(U/Mt);return{x:Pt+gt*It,z:Ht+Jt*It,a:Math.atan2(gt,Jt)}}U-=Mt}}return null}let Lt=st=>st.slice(1).reduce((U,Ct,Pt)=>U+Math.hypot(Ct[0]-st[Pt][0],Ct[1]-st[Pt][1]),0),Tt=(st,U)=>st<-45||st>78||U<-46||U>41;for(let st of[-1,1]){let U=st<0?s.oeste:s.este,Ct=Lt(U),Pt=Math.ceil(Ct/2.4),Ht=Ct/Pt;for(let gt=0;gt<Pt;gt++){let Jt=ht(U,(gt+.5)*Ht);if(!Jt)continue;let{p:Mt,b:It}=tt(Jt.x,Jt.z,Jt.a),[R,,S]=Mt(st*.86,0,0);if(!Tt(R,S))continue;let W=gt%9===3||gt%9===4;i.de(v),It(1.68,W?.105:.19,Ht-.018,u(11183514,l(.91,1.03)),st*.86,W?-.492:-.45,0),It(.16,W?.09:.21,Ht-.012,!W&&e()<.42?d([12034141,12755287,11115122]):10065291,st*.095,W?-.49:-.445,0),a&&gt%8===1&&!W&&(i.de(_),et(.255,.255,.024,5724248,...Mt(st*.81,-.346,.1),12),It(.32,.012,.035,3751486,st*.81,-.33,.1))}}let Ut=[],Et=s.oeste,Bt=Lt(Et);for(let st=5;st<Bt;st+=25.5){let U=ht(Et,st);if(!U)continue;let{p:Ct,b:Pt}=tt(U.x,U.z,U.a),[Ht,,gt]=Ct(-.65,0,0);if(!Tt(Ht,gt))continue;let Jt=l(8.5,9.25);i.de(v),et(.105,.185,Jt+.46,10065806,Ht,(Jt-.46)/2,gt,a?9:6),i.de(_),Pt(2.18,.095,.13,6511436,-.65,Jt-.47,0);let Mt=[];for(let R of[-.88,0,.88]){let S=Ct(-.65+R,Jt-.29,0);et(.052,.065,.18,6776927,...S,6),Mt.push(S)}if(Mt.push(Ct(-.7,Jt-2.45,0)),Ut.push(Mt),Ut.length%3===1){let S=Jt-1.62;i.de(_),Pt(.83,.1,.76,6711138,-.91,S-.56,0),et(.34,.34,1.02,9542551,...Ct(-1.03,S,0),a?12:8);for(let W of[-.48,.38,.52])et(.365,.365,.055,7503225,...Ct(-1.03,S+W,0),10);for(let W of[-1,1])et(.046,.062,.19,6511440,...Ct(-1.03,S+.63,W*.16),6),N(Ct(-1.03,S+.72,W*.16),Ct(-.65+W*.88,Jt-.29,0),.014,3750712,4);Pt(.28,.39,.18,7896955,-.49,Jt-2.53,.13)}let It=Jt-1.25;if(i.de(_),N(Ct(-.65,It-.42,0),Ct(.48,It+.29,0),.045,8752008),N(Ct(.48,It+.29,0),Ct(1.83,It+.42,0),.039,8752008),N(Ct(-.65,It-.89,0),Ct(.44,It+.26,0),.023,7567734),Pt(.71,.145,.34,7633787,1.9,It+.39,0),i.de(C),Pt(.54,.062,.275,14735807,1.96,It+.29,0),r.push(Ct(1.96,It+.22,0)),a){i.de(_);for(let R of[2.34,2.52,It-.42])et(.166,.166,.052,6712167,Ht,R,gt,9);Pt(.18,.24,.025,11840135,-.65,2.05,.16)}}i.de(_);for(let st=1;st<Ut.length;st++){let U=Ut[st-1],Ct=Ut[st];for(let Pt=0;Pt<Ct.length;Pt++){if(!a&&Pt===1)continue;let Ht=U[Pt],gt=Ct[Pt],Mt=Math.hypot(gt[0]-Ht[0],gt[2]-Ht[2])*(Pt===3?.049:.031),It=a?12:6,R=W=>{let dt=(Math.cosh(1)-Math.cosh(2*W-1))/(Math.cosh(1)-1);return[Ht[0]+(gt[0]-Ht[0])*W,Ht[1]+(gt[1]-Ht[1])*W-Mt*dt,Ht[2]+(gt[2]-Ht[2])*W]},S=Ht;for(let W=1;W<=It;W++){let dt=R(W/It);N(S,dt,Pt===3?.023:.014,3158833,a?5:3),S=dt}}}let Xt=s.eje,oe=Lt(Xt);for(let st of[.068,.91]){let U=ht(Xt,oe*st);if(!U||!Tt(U.x,U.z))continue;let Ct=ht(s.oeste,Lt(s.oeste)*st),Pt=ht(s.este,Lt(s.este)*st);if(!Ct||!Pt)continue;let Ht=Math.max(2,Math.hypot(Ct.x-Pt.x,Ct.z-Pt.z)-1.1),{p:gt,b:Jt}=tt(U.x,U.z,U.a),Mt=Ht/2,It=[[-.53,-.515],[-.31,-.455],[0,-.418],[.31,-.455],[.53,-.515]];for(let R=1;R<It.length;R++){let[S,W]=It[R-1],[dt,pt]=It[R];B(E,6447451,gt(-Mt,W,S),gt(-Mt,pt,dt),gt(Mt,pt,dt),gt(Mt,W,S));for(let vt=-Mt+.19;vt<Mt-.4;vt+=.85){if(e()<.11)continue;let yt=l(.31,.46);B(v,d([11903333,12167023,11049320]),gt(vt,W+.006,S),gt(vt,pt+.006,dt),gt(vt+yt,pt+.006,dt),gt(vt+yt,W+.006,S))}}if(i.de(_),et(.31,.31,.021,5264207,...gt(-Mt*.63,-.506,4.2),a?14:8),a)for(let R=-2;R<=2;R++)Jt(.36,.009,.018,3751227,-Mt*.63,-.491,4.2+R*.075)}q(),i.de(C);let ee=[];for(let st=0;st<(a?260:110);st++){let U=e()*c,Ct=100+165*Math.sqrt(e()),Pt=Math.cos(U)*Ct,Ht=Math.sin(U)*Ct;Vt(Pt,Ht,4)&&ee.push([Pt,$(Pt,Ht)+l(5.6,7.2),Ht])}return{focos:r,lejanas:ee,prendidas:m}}var Ze=Math.PI,Dh=2*Ze,Mv=Ze/180,Ie=5264985,In=2567216,ii=15000538,Dn=10857389,Sv=9989448,Ph=6309435,nf=2643338,Ba=2435114,Ih=(i,t,e)=>new j(i,t,e),bv=Ih(0,1,0),be=[-1,1];function Je(i,t,e,n=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=i.nivel===1,c=(g,M,v)=>[t+r*g+a*v,s+M,e-a*g+r*v];function l(g,M,v=0,w=0,E=0,_=0,T=0,O=0){(_||T||O)&&g.applyMatrix4(new ue().makeRotationFromEuler(new Vn(_,O,T,"YXZ"))),i.mete(g,M,...c(v,w,E),n)}function h(g,M,v,w,E,_,T,O=0,D=0,C=0){l(new Nn(g,M,v),w,E,_,T,O,D,C)}function d(g,M,v,w,E,_,T=g,O=8,D=0){l(new An(g,T,M,o?Math.max(5,Math.ceil(O*.65)):O),v,w,E,_,D)}function p(g,M,v,w,E=6,_=v){let T=Ih(...g),O=Ih(...M),D=O.clone().sub(T),C=D.length();if(C<1e-6)return;let X=new An(_,v,C,o?4:E,1,!0);X.applyQuaternion(new $e().setFromUnitVectors(bv,D.normalize())),l(X,w,...T.lerp(O,.5).toArray())}function u(g,M,v,w=6){for(let E=1;E<g.length;E++)p(g[E-1],g[E],M,v,w)}function x(g,M,v,w,E,_,T=0,O=0,D=20){l(new ys(g,M,o?3:5,o?Math.ceil(D*.65):D),v,w,E,_,T,0,O)}function y(g,M,v){let w=new Ce;w.setAttribute("position",new de(g.flat(),3)),w.setIndex(M),w.computeVertexNormals(),l(w,v)}function f(g,M,v,w,E){y([g,M,v,w],[0,1,2,0,2,3,2,1,0,3,2,0],E)}let m=g=>i.de(g);return m(me.METAL),{geo:l,caja:h,cil:d,tubo:p,linea:u,aro:x,caras:y,lamina:f,de:m,pos:c,bajo:o}}function ss(i,t=10){let e=[],n=[];for(let[a,o,c,l=0]of i)for(let h=0;h<t;h++){let d=h*Dh/t;e.push(o*Math.cos(d),a,l+c*Math.sin(d))}for(let a=1;a<i.length;a++)for(let o=0;o<t;o++){let c=(a-1)*t+o,l=(a-1)*t+(o+1)%t;n.push(c,c+t,l,l,c+t,l+t)}let s=(i.length-1)*t;for(let a=1;a<t-1;a++)n.push(0,a,a+1,s,s+a+1,s+a);let r=new Ce;return r.setAttribute("position",new de(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function sf(i,t,e,n,s,r=.1){let{caja:a,cil:o,tubo:c,linea:l,aro:h,de:d,bajo:p}=Je(i,t,e,n<0?Ze:0,r),u=7831168,x=12339497,y=13093314;if(s){a(1.05,.32,1.65,3752778,0,.24,-1.38),a(.98,.07,1.54,5857896,0,.435,-1.38);for(let m of be)for(let g of[-1.98,-.76])c([m*.43,.105,g],[m*.53,.105,g],.105,Ba,9);c([0,.35,-1.45],[0,3.45,-.34],.095,u,8),c([0,.42,-1.43],[0,1.98,-.87],.155,3493479,8);for(let m of be)c([m*.4,.38,-1.98],[0,2.36,-.72],.035,u)}else{l([[0,0,-1.22],[0,2.82,-1.22],[0,3.13,-1.17],[0,3.34,-1.02],[0,3.44,-.8],[0,3.44,-.08]],.084,u,8),o(.135,.15,Ie,0,.075,-1.22);for(let g of be){l([[g*1.5,0,-.11],[g*1.5,2.1,-.11],[g*1.5,2.1,-.83],[g*1.5,.04,-1.08],[g*1.5,.04,-.11]],.038,ii);for(let M=1;M<8;M++)c([g*1.5,M*.26,-.11],[g*1.5,M*.26,-1.08+M*.031],.005,y,4)}c([-1.5,2.1,-.11],[1.5,2.1,-.11],.043,ii),c([-1.5,2.1,-.83],[1.5,2.1,-.83],.025,u);let m=p?10:18;for(let g=0;g<=m;g++){let M=3*g/m-1.5;l([[M,.04,-1.08],[M,2.1,-.83],[M,2.1,-.11]],.005,y,4)}for(let g=1;g<=m*.7;g++){let M=g*2.1/Math.ceil(m*.7);c([-1.5,M,-1.08+M*.119],[1.5,M,-1.08+M*.119],.005,y,4)}}for(let m of be)c([0,3.43,-.55],[m*.61,3.47,-.065],.034,u);d(me.LISO),a(1.8,1.05,.044,14476257,0,3.425,-.022);for(let m of be)a(.045,1.07,.062,u,m*.88,3.425,-.02),a(1.8,.042,.062,u,0,3.425+m*.51,-.02),a(.035,.45,.009,10048580,m*.295,3.275,.006),a(.625,.035,.009,10048580,0,3.275+m*.225,.006);d(me.METAL),a(.17,.15,.15,x,0,3,.081);for(let m of be)c([m*.055,2.95,.08],[m*.13,3.048,.2],.012,x);h(.225,.012,x,0,3.05,.38,Ze/2,0,28);let f=p?8:12;for(let m=0;m<f;m++)for(let g of be){let M=m*Dh/f,v=M+g*Ze/f;l([[.22*Math.cos(M),3.04,.38+.22*Math.sin(M)],[.145*Math.cos(v),2.83,.38+.145*Math.sin(v)],[.12*Math.cos(M),2.64,.38+.12*Math.sin(M)]],.0045,ii,4)}h(.12,.005,ii,0,2.64,.38,Ze/2,0,12)}function Zl(i,t,e,n=0,s=0){let{caja:r,linea:a,tubo:o,de:c}=Je(i,t,e,n,s);for(let l of be){let h=l*.76;a([[h,.035,.235],[h,.395,.15],[h,.405,-.18],[h,.035,-.24]],.034,In),a([[h,.39,.225],[h,.39,-.205],[h,.895,-.31]],.028,In),a([[h,.41,.175],[h,.63,.145],[h,.655,-.24]],.021,In);for(let d of[-.23,.23])r(.105,.035,.12,In,h,.018,d)}o([-.78,.29,0],[.78,.29,0],.024,Ie),c(me.MADERA);for(let l=0;l<4;l++)r(2,.042,.104,[9726022,10516561,9528389,10055243][l],0,.44,-.171+l*.114);for(let l=0;l<3;l++)r(2,.11,.039,l===1?9462595:Sv,0,.57+l*.128,-.22-l*.026,-.2)}function Lh(i,t,e,n=0,s=0){let{caja:r,de:a}=Je(i,t,e,n,s);a(me.CONCRETO);for(let o of be)r(.17,.105,1.56,13158335,o*.68,.065,0),r(.145,.29,1.37,ii,o*.68,.245,0),r(.16,.32,.57,14277073,o*.68,.52,0),r(1.94,.095,.305,ii,0,.427,o*.64),r(1.93,.014,.285,14079436,0,.48,o*.64);r(2,.105,.78,ii,0,.703,0),a(me.LISO),r(1.975,.019,.758,10375497,0,.764,0)}function Nh(i,t,e,n,s,r=0,a=0){let{caja:o,de:c,bajo:l}=Je(i,t,e,r,a),h=.065,d=2.85,p=Math.max(1,Math.ceil((n-.5)/4.5));for(let u=0;u<=p;u++){let x=(n-.52)*(u/p-.5);for(let y of be){let f=y*(s/2-.25),m=d-f*Math.tan(h);o(.087,m,.087,Ph,x,m/2,f),o(.18,.055,.18,Ie,x,.028,f)}o(.068,.135,s-.12,Ph,x,d,0,h)}for(let u of[-1,0,1]){let x=u*(s/2-.1);o(n,.1,.065,Ph,0,d+.08-x*Math.tan(h),x)}c(me.PANEL),o(n,.068,s/Math.cos(h),12102816,0,d+.164,0,h),c(me.METAL);for(let u of be)o(n,.12,.045,7689544,0,d+.146-u*s*.5*Math.tan(h),u*s*.5);if(!l)for(let u=-n/2+.45;u<n/2;u+=.45)o(.018,.021,s,10655628,u,d+.204,0,h)}function rf(i,t,e,n=0,s=0){let{caja:r,tubo:a,linea:o,lamina:c,de:l,bajo:h}=Je(i,t,e,n,s),d=4739931,p=11766368,u=9128252;for(let f of be)for(let m of be)r(.103,2.69,.103,d,f*.61,1.345,m*.59);l(me.MADERA),r(1.32,.115,1.28,8807236,0,1.32,0);for(let f=0;f<8;f++)for(let m of be)r(.141,.72,.038,f%3===0?10911317:p,(f-3.5)*.149,1.765,m*.59);for(let f of be)r(1.31,.075,.076,d,0,2.16,f*.59),c([0,3.12,-.78],[f*.82,2.65,-.78],[f*.82,2.65,.78],[0,3.12,.78],u),r(.065,.09,1.59,6898234,f*.81,2.65,0);l(me.METAL);for(let f of be)a([.61,1.36,f*.37],[1.52,.04,f*.37],.038,d);for(let f=0;f<6;f++)r(.12,.055,.75,10057299,.7+f*.14,1.21-f*.202,0,0,.98);let x=h?9:16,y=f=>[-.54-2.8*f,1.39-1.21*(.5-.5*Math.cos(Ze*f))+.065*Math.sin(4*Ze*f)];l(me.LISO);for(let f=0;f<x;f++){let[m,g]=y(f/x),[M,v]=y((f+1)/x);c([m,g,-.34],[M,v,-.34],[M,v,.34],[m,g,.34],nf);for(let w of be)c([m,g,w*.34],[M,v,w*.34],[M,v+.155,w*.37],[m,g+.155,w*.37],2312312),a([m,g+.15,w*.37],[M,v+.15,w*.37],.035,nf)}l(me.METAL),a([.53,2.43,.59],[3.34,2.43,.59],.06,d);for(let f of be)a([3.15,2.44,.59],[3.32,.025,.59+f*1.05],.048,d);a([3.25,1.05,-.015],[3.25,1.05,1.195],.025,d);for(let f of[1.35,2.48]){for(let m of be)o([[f+m*.26,2.42,.59],[f+m*.22,.53,.59]],.009,Dn,4);r(.47,.052,.22,13935417,f,.51,.59)}}function af(i,t,e,n=0,s=0){let{caja:r,tubo:a,aro:o,de:c}=Je(i,t,e,n,s);for(let l of be){r(1.525,.046,1.367,2642804,0,.737,l*.6865),r(.02,.004,2.74,ii,l*.751,.762,0),r(1.525,.004,.02,ii,0,.762,l*1.36),r(.036,.06,2.65,In,l*.72,.685,0);for(let h of be)r(.046,.62,.046,Ie,l*.605,.375,h*.955),o(.042,.015,Ba,l*.605,.056,h*.955,0,Ze/2,10),a([l*.605,.22,h*.955],[l*.605,.69,h*.35],.016,Ie);r(1.23,.035,.035,Ie,0,.235,l*.955),r(.018,.195,.02,In,l*.86,.817,0)}r(.006,.004,2.74,ii,0,.762,0),c(me.LISO),r(1.73,.145,.007,4410963,0,.836,0),r(1.74,.012,.01,ii,0,.912,0)}function of(i,t,e,n=0,s=0,r=5467254){let{tubo:a,linea:o,aro:c,geo:l,bajo:h}=Je(i,t,e,n,s);for(let x of be){c(.325,.023,Ba,0,.35,x*.536,0,Ze/2,24),c(.3,.009,Dn,0,.35,x*.536,0,Ze/2,20);let y=h?3:6;for(let f=0;f<y;f++){let m=f*Ze/y,g=.3*Math.cos(m),M=.3*Math.sin(m);a([0,.35-g,x*.536-M],[0,.35+g,x*.536+M],.003,Dn,3)}a([-.067,.35,x*.536],[.067,.35,x*.536],.018,Ie)}let d=[0,.315,-.075],p=[0,.815,-.23],u=[0,.79,.355];o([d,p,u,[0,.655,.405],d],.021,r);for(let x of be)o([d,[x*.046,.35,-.536],p],.012,r),a([x*.042,.35,.536],[0,.68,.4],.014,r);o([u,[0,.975,.305],[0,1.025,.385]],.014,Dn),a([-.285,1.025,.385],[.285,1.025,.385],.016,In),a(p,[0,.942,-.265],.017,Dn),l(ss([[-.025,.066,.095],[.01,.085,.135],[.027,.06,.105]],8),Ba,0,.95,-.265),c(.084,.012,Ie,.052,.315,-.075,0,Ze/2,12),a([-.1,.315,-.075],[.1,.315,-.075],.014,Ie)}function lf(i,t,e,n,s=0,r=0){let{linea:a,tubo:o}=Je(i,t,e,s,r),c=n*.63;for(let l of be)o([-c/2,.045,l*.27],[c/2,.045,l*.27],.029,Ie);for(let l=0;l<=n;l++){let h=l*.63-c/2;a([[h,.04,-.27],[h,.69,-.27],[h,.78,-.18],[h,.78,.18],[h,.69,.27],[h,.04,.27]],.026,Dn)}}function cf(i,t,e,n=0,s=0,r=4.4){let{cil:a,linea:o,caja:c,pos:l}=Je(i,t,e,n,s);return a(.105,.31,Ie,0,.155,0,.14),a(.046,r-.25,4541520,0,(r+.25)/2,0,.08),o([[0,r-.28,0],[0,r-.04,.15],[0,r,.54]],.033,Ie),c(.275,.095,.55,4540747,0,r,.66),c(.23,.025,.44,15263189,0,r-.058,.67),l(0,r-.075,.67)}function hf(i,t,e,n=0,s=0,r=7){let{cil:a,caja:o,pos:c}=Je(i,t,e,n,s);a(.14,.34,Ie,0,.17,0,.18),a(.065,r-.15,Ie,0,(r+.15)/2,0,.113,10),o(1.26,.08,.085,In,0,r-.14,0);for(let l of be){o(.52,.37,.125,3554881,l*.325,r,.1,.58),o(.46,.31,.017,14475481,l*.325,r-.04,.161,.58);for(let h=-1;h<=1;h++)o(.012,.31,.07,In,l*.325+h*.13,r+.045,.023,.58)}return c(0,r-.06,.19)}function uf(i,t,e,n=0){let{cil:s,caja:r,de:a}=Je(i,t,e,0,n);for(let o of be){let c=o*.265,l=o<0?3631453:3562615;s(.224,.7,l,c,.38,0,.19,12),s(.235,.075,In,c,.758,0,.235,12),s(.155,.009,1514782,c,.8,0,.155,12),r(.135,.15,.012,12240316,c,.5,.216)}r(1.02,.058,.46,Ie,0,.03,0)}function Jl(i,t,e,n=0,s=0,r="paquete"){let{caja:a,cil:o,aro:c,tubo:l,bajo:h}=Je(i,t,e,n,s),d=r==="mini",p=d?.85:2,u=d?.3:1.4,x=d?.65:1.2;for(let v of be)a(.083,.095,u+.07,Ie,v*p*.35,.048,0);a(p,x-.12,u,13224383,0,x/2+.04,0),a(p+.024,.034,u+.025,14802901,0,x-.017,0);let y=d?.245:.45,f=d?-.105:-.32,m=d?.36:x+.013,g=d?.158:0;o(y,.019,3423035,f,m,g,y,18,d?Ze/2:0);for(let v=0;v<5;v++){let w=v*Dh/5,E=y*.49*Math.cos(w),_=y*.49*Math.sin(w);d?a(y*.79,y*.23,.012,7568765,f+E,m+_,g+.014,0,w+.28):a(y*.79,.016,y*.23,7634555,f+E,m+.014,_,0,0,-w-.28)}for(let v of[.38,.68,1])c(y*v,.008,Dn,f,m+(d?0:.035),g+(d?.032:0),d?0:Ze/2,0,20);o(y*.17,.05,Dn,f,m+(d?0:.025),g+(d?.025:0),y*.17,10,d?Ze/2:0);let M=h?6:11;for(let v=0;v<M;v++)a(d?.195:1.22,.022,.029,7831421,d?.295:-.26,.17+v*(x-.31)/M,u/2+.01);d?l([.36,.24,-.1],[.51,.07,-.21],.025,11313547):(a(.54,.7,.38,10528159,.62,.48,-.83),a(.62,.36,.56,11975090,.62,.22,-1.04),a(.017,.86,.008,Ie,.48,.58,.706))}function Uh(i,t,e,n=0,s=0){let{caja:r,tubo:a,de:o,bajo:c}=Je(i,t,e,n,s),l=15*Mv,h=Math.cos(l),d=Math.sin(l),p=.43,u=(y,f,m,g,M,v,w)=>r(y,f,m,g,M,p-v*d+w*h,v*h+w*d,l);for(let y of be){r(.075,.065,1.92,Ie,y*.415,.04,0);for(let f of be)a([y*.415,.065,f*.86],[y*.415,p-f*.86*d-.026,f*.86*h],.022,Dn)}u(1.13,.048,2.2,Dn,0,0,0),o(me.LISO),u(1.092,.009,2.16,2110795,0,0,.027);let x=7899031;for(let y=1;y<6;y++)u(.004,.002,2.16,x,(y-3)*.182,0,.033);for(let y=1;y<12;y++)u(1.092,.002,y===6?.013:.004,x,0,(y-6)*.18,.033);if(!c)for(let y of be)u(.009,.003,2.16,11252406,y*.548,0,.033)}function df(i,t,e,n=0,s=11754311){let{cil:r,tubo:a,linea:o,caras:c,geo:l,de:h,bajo:d}=Je(i,t,e,0,n);r(.025,2.57,Dn,0,1.285,0,.032,10),r(.27,.065,Ie,0,.033,0,.31,12),r(.075,.68,Ie,0,.38,0,.095),r(.57,.052,14144711,0,.744,0,.565,20),r(.54,.025,Ie,0,.706,0,.54,16);let p=(x,y,f)=>[y*Math.cos(x),f,y*Math.sin(x)],u=new Yt(s).multiplyScalar(.86);for(let x=0;x<8;x++){let y=x*Ze/4,f=y+Ze/4,m=(y+f)/2,g=p(y,1.37,2.09),M=p(f,1.37,2.09),v=p(m,1.28,2.035);h(me.LISO),c([[0,2.56,0],g,M,v],[0,2,1,1,2,3,0,1,2,1,3,2],x%2?u:s),h(me.METAL),a([0,2.535,0],g,.011,Dn,4),d||a([0,2.08,0],p(y,.68,2.31),.009,Dn,4)}r(.045,.07,Ie,0,2.58,0);for(let x=0;x<4;x++){let y=x*Ze/2,f=Math.sin(y),m=Math.cos(y),{caja:g,linea:M,tubo:v,de:w}=Je(i,t+f*.91,e+m*.91,y+Ze,n);for(let E of be)M([[E*.195,.015,.21],[E*.19,.438,.16],[E*.19,.438,-.17],[E*.215,.015,-.24]],.016,Ie),v([E*.19,.42,-.17],[E*.19,.84,-.255],.016,Ie);w(me.LISO),g(.445,.039,.41,12697523,0,.46,0),g(.445,.185,.032,13815745,0,.733,-.22,-.2)}}function Kl(i,t,e,n=0,s=11118235,r=1.1){let{caja:a,de:o}=Je(i,t,e,0,n),c=r,l=c*.59,h=Math.min(.65,c*.48),d=Math.min(.065,c*.09);o(me.CONCRETO),a(c-.065,.075,l-.065,7829359,0,.038,0),a(c,h-.145,l,s,0,(h-.145)/2+.07,0);for(let p of be)a(c,.087,d,s,0,h-.0435,p*(l-d)/2),a(d,.087,l-2*d,s,p*(c-d)/2,h-.0435,0);o(me.TIERRA),a(c-2*d,.025,l-2*d,5325110,0,h-.061,0)}function Fh(i,t,e,n=0,s=3159350){let{geo:r,cil:a,aro:o,linea:c,de:l,bajo:h}=Je(i,t,e,0,n);l(me.CONCRETO),a(.62,.105,9671563,0,.0525,0,.64,16),l(me.LISO),r(ss([[.105,.48,.48],[.15,.555,.555],[.25,.575,.575],[1.085,.575,.575],[1.19,.55,.55],[1.32,.38,.38],[1.35,.245,.245]],h?12:20),s);let d=new Yt(s).multiplyScalar(.78);for(let p of[.28,.65,1.025])o(.573,.017,d,0,p,0,Ze/2,0,20);a(.26,.071,d,0,1.375,0,.268,16),a(.215,.018,s,0,1.418,0,.215,16),c([[0,.23,.55],[0,.23,.685],[0,.076,.685],[.32,.076,.685]],.023,11315611),a(.042,.063,Ie,0,.268,.66)}function ff(i,t,e,n=0){let{caja:s,cil:r,de:a}=Je(i,t,e,0,n);a(me.LISO),s(.37,.043,.37,Ba,0,.022,0),r(.149,.052,4276539,0,.068,0,.171,10);let o=13985324,c=h=>.133-.101*(h-.085)/.675,l=[.085,.31,.408,.525,.612,.76];for(let h=1;h<l.length;h++){let d=l[h-1],p=l[h];r(c(p),p-d,h%2?o:15000015,0,(d+p)/2,0,c(d),10)}r(.021,.004,6504240,0,.762,0)}function pf(i,t,e,n,s,r=0,a=2){let o=n-t,c=s-e,l=Math.hypot(o,c);if(l<.001)return;let{caja:h,bajo:d}=Je(i,(t+n)/2,(e+s)/2,Math.atan2(-c,o),r),p=Math.ceil(l/2.45),u=l/p,x=Math.max(1,Math.round(u/.12)),y=3159093;for(let f of[.22,a-.19])h(l,.045,.038,y,0,f,0);for(let f=0;f<=p;f++){let m=f*u-l/2;if(h(.069,a+.035,.069,In,m,(a+.035)/2,0),d||h(.082,.026,.082,Ie,m,a+.044,0),f<p)for(let g=1;g<x;g++)h(.021,a-.07,.023,y,m+g*u/x,(a+.07)/2,0)}}function mf(i,t,e,n,s,r=0,a=0){let{caja:o,de:c,bajo:l}=Je(i,t,e,r,a),h=n,d=s;c(me.LAMINA),o(h-.09,d-.12,.038,3422266,0,d/2+.02,0);let p=Math.max(2,Math.round(h/(l?.19:.115)));for(let u=1;u<p;u++)o(.024,d-.135,.021,4277576,h*(u/p-.5),d/2+.02,.026);c(me.METAL);for(let u of be)o(.092,d,.105,In,u*(h-.092)/2,d/2,0),o(h,.065,.086,In,0,u<0?.065:d-.032,0),o(.044,d-.1,.078,In,u*.024,d/2+.02,0);o(.19,.065,.049,Ie,.094,d*.48,.059)}function gf(i,t,e,n=0,s=0){let{caja:r,cil:a,tubo:o,pos:c,de:l}=Je(i,t,e,n,s),h=4739668;for(let u of[-2.12,0,2.12])r(.082,2.49,.082,h,u,1.245,-.615),r(.18,.055,.18,Ie,u,.028,-.615),r(.075,.104,1.65,h,u,2.46,.075,.055),o([u,2.005,-.615],[u,2.445,.19],.029,h);for(let u of be)r(4.52,.086,.068,h,0,2.5-u*.041,u*.745+.075),r(4.25,.048,.048,h,0,u<0?.27:2.28,-.615),l(me.LISO),r(2.024,1.96,.016,10006448,u*1.062,1.275,-.615),r(2.022,.044,.005,12767179,u*1.062,1.325,-.603),l(me.METAL);l(me.PANEL),r(4.6,.064,1.72,12238520,0,2.57,.075,.055);let[d,,p]=c(-.38,0,-.23);Zl(i,d,p,n,s),l(me.METAL),a(.034,2.34,Dn,2.08,1.17,.66),r(.41,.49,.045,3561588,2.08,2.16,.66),r(.315,.235,.012,ii,2.08,2.19,.69),r(.24,.108,.01,4613755,2.08,2.216,.698);for(let u of be)a(.034,.014,In,2.08+u*.096,2.065,.697,.034,8,Ze/2)}function xf(i,t,e,n=0,s=8){let{cil:r,tubo:a,geo:o,de:c,bajo:l}=Je(i,t,e,0,n);c(me.CONCRETO),r(.25,.18,11184543,0,.09,0,.32,12),c(me.METAL),r(.028,s-.16,Dn,0,(s+.16)/2,0,.072,10),r(.103,.14,Ie,0,.244,0,.118,10),o(new vs(.061,l?6:10,5),11770726,0,s+.045,0),a([.048,s-.08,0],[.085,1.12,0],.005,13223609,4),a([.055,1.08,0],[.12,1.24,0],.012,Ie)}function _f(){let i=ss([[-.31,.163,.109],[-.245,.171,.112],[-.115,.137,.093],[.075,.166,.111,.008],[.195,.202,.112,.006],[.247,.21,.092],[.284,.137,.076],[.31,.069,.061]],10),t=ss([[-.115,.049,.052,-.012],[-.084,.051,.055,-.012],[-.076,.057,.075,.023],[-.04,.076,.089,.013],[.023,.084,.096,.004],[.072,.077,.085],[.103,.055,.065],[.115,.026,.035]],10),e=ss([[-.057,.065,.039,-.054],[-.013,.084,.061,-.039],[.041,.089,.098,-.004],[.082,.08,.088,-.004],[.112,.058,.067],[.127,.025,.035]],10),n=ss([[-.86,.059,.129,.058],[-.834,.064,.134,.061],[-.801,.061,.118,.05],[-.768,.052,.065],[-.69,.047,.05,-.008],[-.553,.065,.075,-.016],[-.445,.058,.063,.006],[-.39,.063,.068,.014],[-.19,.081,.088,.004],[-.065,.091,.1],[0,.087,.099]],8),s=ss([[-.6,.021,.025,.078],[-.571,.033,.045,.072],[-.515,.033,.042,.063],[-.49,.027,.032,.054],[-.38,.042,.047,.023],[-.305,.044,.046,-.004],[-.26,.042,.044,-.012],[-.135,.055,.058,-.007],[-.058,.062,.066],[0,.051,.052]],8),r=ss([[-.206,.105,.054],[-.186,.146,.077],[-.128,.158,.092,-.009],[.092,.149,.085],[.168,.124,.069],[.206,.076,.048]],8);return{torso:i,cabeza:t,pelo:e,pierna:n,brazo:s,mochila:r}}var{LISO:Oi,CONCRETO:Ln,ESTUCO:fi,ASFALTO:Oh,PASTO:vf,MADERA:Is,LAMINA:yf,METAL:cn,BLOCK:Mf,TIERRA:Sf,PANEL:za,LOSETA:Ev}=me,Te=3.7,wv=15905076,rs=(i,t,e)=>new j(i,t,e),bf=i=>new Zi(i.map(([t,e])=>new At(t,-e))),Fn=(i,t)=>new rr(bf(i),{depth:t,bevelEnabled:!1}).rotateX(-Math.PI/2),Ti=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[c,l]=i[r];o>e!=l>e&&t<(c-a)*(e-o)/(l-o)+a&&(n=!n)}return n},Bh=7,ge=()=>((Bh=Bh*16807%2147483647)-1)/2147483646;function Tf(i,t,e){Bh=7;let n=t.m,s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=matchMedia("(max-width: 640px)").matches||matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600?1:2,a=new Ul({antialias:r===1,powerPreference:"high-performance"});a.setPixelRatio(Math.min(devicePixelRatio,2)),a.shadowMap.autoUpdate=!1,i.prepend(a.domElement);let o=new ms,c=new yn(34,1,2,900),l={frente:[[-34,60,104],[16,2,0]],canchas:[[84,40,62],[30,1,1]],arriba:[[20,158,6],[20,0,-4]]},h=new zl(c,a.domElement);c.position.set(...(l.inicio=[[52,62,104],[18,2,-2]])[0]),h.target.set(...l.inicio[1]),h.enableDamping=!s,h.maxPolarAngle=1.42,h.enablePan=!1,h.enableZoom=!1;let d=Jd({r:a,es:o,cam:c,nivel:r,caja:i}),p=d.sol,u=Yd({r:a,nivel:r,azar:ge}),x=$d({nivel:r}),y=()=>new Vl(r),f=y(),m=jl({azar:ge,nivel:r}),{arbol:g,palma:M,arbusto:v}=m,w=tf({azar:ge,nivel:r}),E=(b,L,Q=0,nt=.06)=>w.pon(b,L,Q,nt),_=[],T=(b,L,Q=.1)=>_.push([b,L,Q]),O=y(),D=(b,L,Q,nt,bt,jt)=>O.caja(b,L,Q,16773583,nt,bt,jt),C=n.calle,X=(b,L)=>b.map(([Q,nt])=>[Q+L,nt]),et=b=>{let L=C.eje,Q=1;for(;Q<L.length-1&&L[Q][1]<b;)Q++;let[nt,bt]=[L[Q-1],L[Q]],jt=(b-nt[1])/(bt[1]-nt[1]);return[nt[0]+(bt[0]-nt[0])*jt,Math.atan2(bt[0]-nt[0],bt[1]-nt[1])]};f.de(Ln).mete(Fn([...C.este,...[...C.oeste].reverse()],.1),10986394,0,-.62,0),f.mete(Fn([...C.oeste,...[...X(C.oeste,-1.8)].reverse()],.16),12170408,0,-.66,0).mete(Fn([...X(C.este,1.5),...[...C.este].reverse()],.16),12170408,0,-.66,0);for(let b=0;b<22;b++){let L=-58+b/22*114,[Q,nt]=et(L);f.caja(.13,.05,2.1,12760978,Q,-.543,L,nt)}for(let[b,L]of C.estacionados)E(b,L,et(L)[1],-.52);for(let b=1;b<C.barda.length;b++){let[L,Q]=[C.barda[b-1],C.barda[b]],nt=Q[0]-L[0],bt=Q[1]-L[1],jt=Math.hypot(nt,bt),se=-Math.atan2(bt,nt),re=b===1?1.8:b===5?4.2:0,te=(L[0]+Q[0])/2,zt=(L[1]+Q[1])/2;if(f.de(fi).caja(jt+.1,2.9,.2,12432548,te,.8,zt,se).de(Ln).caja(jt+.16,.08,.28,11117204,te,2.28,zt,se),re)for(let ce of[0,Math.PI])mf(f,te+Math.sin(se+ce)*.13,zt+Math.cos(se+ce)*.13,re,2.7,se+ce,-.52)}for(let[b,L]of[[-31.2,-9.6],[-31.9,-3.2],[-33.2,4.6]])ff(f,b,L,-.52);f.de(Ln).mete(Fn(n.predio,.5),12104616,0,-.5,0),f.de(Oh).mete(Fn(n.estacionamiento,.06),8750730),f.de(Ln).mete(Fn(n.patios,.06),11775651);let P=y(),B=y(),{focos:q,lejanas:N,prendidas:tt}=ef({L:B,V:m,azar:ge,nivel:r,via:C});o.add(B.malla(u.lote));for(let[b,L,Q]of q)D(.5,.05,.25,b,L,Q);let H=(()=>{let b=[],L=[],Q=new Yt;for(let jt of tt){Q.setHex([16762487,16767392,16773330,13624063][ge()*4|0]).multiplyScalar(.35+ge()*.6);for(let se of[0,1,2,0,2,3])b.push(...jt[se]),L.push(Q.r,Q.g,Q.b)}let nt=new Ce;nt.setAttribute("position",new de(b,3)),nt.setAttribute("color",new de(L,3));let bt=new Ne(nt,new Kn({vertexColors:!0,side:rn}));return bt.visible=!1,bt.userData.sinAO=!0,o.add(bt),bt})();for(let[b,L,Q]of N)D(.5,.16,.5,b,L,Q);{let b=[],L=r===2?2600:700;for(let Q=0;Q<L;Q++){let nt=ge()<.35,bt=nt?24+ge()*44:5+ge()*90,jt=nt?28+ge()*16:-60+ge()*6;!Ti(n.predio,bt,jt)&&bt>et(jt)[0]+9&&(b.push([bt,-.72,jt]),Q%34===0&&v(bt,jt,-.75,.4+ge()*.7))}m.matas(b,!0)}P.de(Oh).mete(Fn([[-37,43.2],[9.6,46.4],[9.6,74.5],[-46,74.5]],.05),8354676,0,-.735,0).de(Ln).mete(Fn([[26,29.4],[57,30],[66,14],[70,16],[60,44.6],[22,43.4]],.05),10525326,0,-.735,0);for(let b=0;b<3;b++)for(let L=0;L<13;L++){let Q=-30+L*2.9-b*1.2,nt=50.6+b*9.4;P.de(Oi).caja(.1,.02,4.7,13223090,Q-1.45,-.675,nt),ge()>.38&&E(Q,nt,b%2?Math.PI:0,-.685)}for(let[b,L,Q]of[[-33,45.4,.9],[-20,45.6,.75],[-5,46,.95],[8,47,.7],[27,41.6,.85],[34,42,.7],[43,42.6,.9],[54,42.4,.8],[64,33,.9],[69,22,.8]])g(b,L,-.72,Q,"ficus");for(let b=0;b<9;b++)ge()>.25&&E(15,48.3+b*2.65,Math.PI/2,-.575);f.de(Mf).mete(Fn(n.loma,2.7),11051929).de(Sf).mete(Fn(n.loma,.35),11048041,0,2.7,0),f.de(fi).caja(13.6,3,6,14209990,65,4.5,-12.8,-.07).de(yf).caja(14,.16,6.5,13225161,65,6.1,-12.8,-.07).de(cn);for(let b of[-4.6,-1.4,1.8,5])f.caja(1.5,1.1,.08,3885648,65+b,4.8,-9.8+b*.07,-.07).caja(1.66,.09,.14,12171440,65+b,4.2,-9.77+b*.07,-.07);[[45,-15.6,1.2],[49,-17.4,1.4],[53.5,-15.2,1.15],[57,-19.5,1.3],[61,-21,1.1],[68,-24,1.35],[72,-28,1.2],[47,-25,.8],[55,-28.5,.9],[63,-29,1]].forEach(([b,L,Q],nt)=>g(b,L,3.05,Q,["pirul","ficus","pirul","eucalipto","ficus"][nt%5]));for(let b=0;b<46;b++){let L=37+ge()*40,Q=-35+ge()*24;Ti(n.loma,L,Q)&&!(L>57&&Q>-17)&&v(L,Q,3,.35+ge()*.6)}{let b=[],L=r===2?1500:500;for(let Q=0;Q<L;Q++){let nt=34+ge()*46,bt=-37+ge()*28;Ti(n.loma,nt,bt)&&!(nt>57.6&&nt<72.4&&bt>-16.5)&&b.push([nt,3.04,bt])}m.matas(b,!0)}let V=Gd(n.canchas,r===2?64:36),I=new ea(bf(n.canchas)).rotateX(-Math.PI/2);{let b=I.attributes.position,L=new Float32Array(b.count*2),Q=V.bbox;for(let nt=0;nt<b.count;nt++)L[nt*2]=(b.getX(nt)-Q[0])/(Q[2]-Q[0]),L[nt*2+1]=1-(b.getZ(nt)-Q[1])/(Q[3]-Q[1]);I.setAttribute("uv",new en(L,2)),I.setAttribute("color",new en(new Float32Array(b.count*3).fill(1),3)),I.setAttribute("aTipo",new en(new Float32Array(b.count).fill(Ln),1))}let G=b=>{let L=new $n(b);return L.colorSpace=Ye,L.anisotropy=16,L},$=G(V.bonita),z=G(V.hoy),Y=u.clona({map:$}),F=new Ne(I,Y);F.position.y=.1,F.receiveShadow=!0,o.add(F);let J=y(),Z=(b,L,Q,nt)=>sf(J,b,L,Q,nt,0);Z(34.9,-7.8,1),Z(49.7,-6.3,1),Z(32.8,17.7,-1),Z(47.4,19.1,-1),Z(23.4,-10.6,1,1),Z(20.5,16.2,-1,1);let ft=J.malla(u.lote);ft.position.y=.1,o.add(ft),[[61.6,-4.6,1.1],[60.2,2.6,1],[61.6,6.2,1.25],[58,7.4,1],[60.9,11.2,1.35],[56.9,15.4,1.2],[57.7,18.8,1.4],[54.3,22.6,1.1],[24.2,26.4,1],[30.6,25,.95],[36.3,26.1,1.1],[39,26.2,1],[45.5,27.6,.95],[51.5,27.2,1]].forEach(([b,L,Q],nt)=>g(b,L,0,Q,nt%4===3?"pirul":"ficus")),M(42.4,28.2,0,1.05),M(48.6,28.4,0,.95);for(let b=0;b<16;b++)v(62.6-b*.62+ge(),-8+b*2.05,0,.45+ge()*.35);f.de(Mf).caja(.35,1.7,33,11183514,63.6,.8,5.4,-.33).de(Ln).caja(.44,.09,33,10196619,63.6,1.69,5.4,-.33);for(let[b,L,Q]of[[25.7,23.8,6],[41.4,24.7,5.8]]){Nh(f,b,L,Q,3.6,-.06,0);for(let nt of[-1.5,1.5])Lh(f,b+nt,L,-.06,.02)}for(let[b,L]of[[59.3,-2],[58.6,4.8],[56.8,10.4]])Zl(f,b,L,-Math.PI/2-.3,.1);let Vt=y(),Ot=y();for(let[b,L,Q]of[[41.5,-9,0],[41,20,Math.PI],[27.8,-9.6,0],[57,-8,-.5]]){let[nt,bt,jt]=hf(Vt,b,L,Q,0,7);Ot.caja(1.1,.06,.3,16773583,nt,bt,jt,Q)}let Zt=Vt.malla(u.lote);o.add(Zt);for(let b=0;b<7;b++)T(24.5+b*2.6+ge(),21.6+ge()*1.4);f.de(vf).caja(13.4,.08,4.8,5012034,31.7,.12,-14.4,-.07),rf(f,31.6,-14.7,-.07,.16),Nh(f,30.8,-21.2,6.1,6.2,-.07,.06);for(let b of[-1.9,0,1.9])Lh(f,30.8+b*.07,-21.2+b,-.07,.06);f.de(fi).caja(8.4,3,7.2,13617853,14.2,1.5,-26.8,-.07).de(Ln).caja(8.8,.25,7.6,13025975,14.2,3.1,-26.8,-.07),Fh(f,16.4,-28.6,3.2),Jl(f,12.4,-27.6,-.07,3.22,"mini"),f.de(fi).caja(8,3,6.4,13354682,6.4,1.5,-20.9,-.08).caja(7.6,3.2,6.4,13354682,14.3,1.6,-20.2,-.08).de(Ln).caja(8.3,.2,6.7,13092027,6.4,3.1,-20.9,-.08).caja(7.9,.2,6.7,13618372,14.3,3.3,-20.2,-.08).de(cn);for(let[b,L]of[[4.2,-24.2],[8.4,-23.9],[12.2,-23.5],[16.2,-23.2]])f.caja(1.4,1,.1,3951184,b,1.8,L,-.08).caja(1.56,.08,.16,11448491,b,1.27,L,-.08);for(let b of[-21.2,-19.8])f.cil(.4,.4,.5,13225680,10.6,3.6,b,6);f.de(fi).caja(.2,1.2,9,13222837,18.9,.6,-20.6,-.05).caja(.2,1.2,8,13222837,22,.6,-21,-.05).caja(3.1,1.2,.2,13222837,20.6,.6,-25,-.05);for(let[b,L]of[[23.4,-21.6],[23.6,-26.2]])af(f,b,L,Math.PI/2,.06);g(20.2,-33,0,1),g(27.6,-32.2,0,1.1),g(33,-28.2,0,.9),M(9,-36,0,.75),f.de(cn);let Gt=y(),ht=(b,L,Q,nt,bt=2.1)=>{let jt=Q-b,se=nt-L,re=Math.hypot(jt,se),te=-Math.atan2(se,jt);Gt.caja(re,bt,.05,2050620,(b+Q)/2,bt/2+.1,(L+nt)/2,te);for(let zt=0;zt<=re/3;zt++)f.cil(.04,.04,bt+.15,9410455,b+jt*zt*3/re,bt/2+.1,L+se*zt*3/re,5)};ht(24.6,-11.9,38.6,-11.1),ht(38.6,-11.1,39,-16.4);let Lt=Gt.malla(u.clona({transparent:!0,opacity:.78,depthWrite:!1}));Lt.castShadow=!1,o.add(Lt),pf(f,-32.4,18.4,-36.4,32,.04,2.1),f.de(fi).caja(.3,2,12.5,11774875,20.6,1,34.2,.38).caja(41,1.5,.3,11774875,-1,.75,39.8,-.09).de(Oi);for(let b=0;b<20;b++){let L=b<10?0:1,Q=b%10,nt=-16.3+Q*2.74,bt=24.3+L*5.1+Q*.24;b!==6&&b!==13&&E(nt,bt,-.08+L*Math.PI),f.caja(.1,.02,4.8,14275778,nt-1.37,.08,bt-.1,-.08),Q===9&&f.caja(.1,.02,4.8,14275778,nt+1.37,.08,bt+.1,-.08)}E(13.2,30.8,-.08),E(17,30.9,-.04),f.de(Ln).caja(2.6,.9,6.2,11446684,-28.1,.45,28.7,-.12).de(Sf).caja(2.1,.1,5.7,6969408,-28.1,.92,28.7,-.12);for(let b of[26.8,28.6,30.4])v(-28.1,b,.9,.7);f.de(Ln).mete(new An(4.1,4.1,.35,24,1,!1,-Math.PI/2,Math.PI).scale(1,1,.55),10722704,7.7,.18,17.9,-.08).de(vf).mete(new An(3.8,3.8,.4,24,1,!1,-Math.PI/2,Math.PI).scale(1,1,.55),5995072,7.7,.2,17.9,-.08);{let b=[];for(let L=0;L<260;L++){let Q=ge()*Math.PI,nt=Math.sqrt(ge())*3.6;b.push([7.7+Math.cos(Q)*nt,.39,17.9+Math.sin(Q)*nt*.55])}for(let L=0;L<320;L++)b.push([25.2+ge()*13,.15,-16.6+ge()*4.4]);m.matas(b,!1)}[[-26,19.8],[-19,20.4],[-11,20.8]].forEach(([b,L])=>{Kl(f,b,L,.05,11118235,2.6),v(b-.7,L,.55,.5),v(b+.6,L,.55,.55)}),g(-28.1,28.7,.9,.7),g(16.6,24.4,0,.85);for(let b=0;b<6;b++)T(-9+b*2.2+ge(),20.2+ge());for(let[b,L]of[[-27,22.5],[-15,29.2],[0,30],[14.6,31],[8,-33.5],[30,-30.8],[-25,-44],[-37,-10],[-46.7,24],[-55,46]]){let[Q,nt,bt]=cf(f,b,L,b<-36?Math.PI/2:.4,b<-36?-.5:0,4.6);D(.24,.03,.44,Q,nt,bt)}for(let b=0;b<9;b++)f.de(Oi).caja(.55,.04,3.2,13222824,-44.2+b*1.02,-.535,20.4+b*.36,-.36);lf(f,21.6,28.3,8,-.05,.06);for(let b=0;b<7;b++)of(f,19.55+b*.63,28.3+b*.03,(ge()-.5)*.16,.06,[9190187,2973555,3356475,11897395][b%4]);for(let[b,L]of[[17.4,25.4],[30.6,21.8],[57.6,.4],[29.6,-27.4],[-24.6,18.4],[13.2,20.6]])uf(f,b,L,.08);for(let[b,L]of[[-20.4,17.9],[-8,18.8],[3.6,19.8],[22,24.6]])Zl(f,b,L,-.08,.06);xf(f,-23.4,21.6,.04,11.4),gf(f,-43.4,9.2,Math.PI/2-.28,-.5),f.de(za).caja(.5,3.6,2.2,2372671,-31.4,1.8,17.6,-.3).de(cn).caja(.56,.4,2.24,13212229,-31.4,3.1,17.6,-.3);for(let[b,L,Q]of[[-28.4,-30,.75],[-36.4,-9,.8],[-44,17,.8],[-50.2,34,.85]])g(b-1.6,L,-.5,Q,"ficus");[[-22,19.4],[-21.3,19.1],[1.4,21.2],[2.1,21.6],[28,21.6],[44.5,21.8],[59.8,-2.2],[57.4,11]].forEach(([b,L])=>T(b,L));let Tt=n.edificio,Ut=Tt.map((b,L)=>[b,Tt[(L+1)%Tt.length]]),Et=["barro","cinta","cinta","cinta","cortina","mixto","barro","barro","barro"],Bt=.083,Xt=Math.cos(Bt),oe=Math.sin(Bt),ee=([b,L],Q,nt)=>[b+Q*Xt-nt*oe,L+Q*oe+nt*Xt],st=[];{let b=n.origen,L=Tt[0];for(let Q of[.5,9.1,15.1,23.7])for(let nt=0;nt<6;nt++)st.push([...ee(b,.7+7.15*nt+3.55,Q+3),Q,nt]);for(let Q=0;Q<4;Q++)for(let nt of[.5,10])st.push([...ee(L,nt+3.4,.7+6*Q+3),-1,Q])}let U=st.filter(([b,L])=>[[-3.3,-2.8],[3.3,-2.8],[-3.3,2.8],[3.3,2.8]].every(([Q,nt])=>Ti(Tt,...ee([b,L],Q,nt)))),Ct=[],Pt=[],Ht=14869213,gt=(b,L,Q)=>new Yt(b).lerp(new Yt(L),Q),Jt=(b,L)=>{let Q=y(),nt=y(),bt=y(),jt=new Ps({nivel:r,azar:ge});Q.de(Ev).mete(Fn(Tt,.3),14276560),Ut.forEach(([ye,le],De)=>{let Pe=le[0]-ye[0],we=le[1]-ye[1],Le=Math.hypot(Pe,we),Tn=we/Le,ki=-Pe/Le,os=Ti(Tt,(ye[0]+le[0])/2+Tn*.6,(ye[1]+le[1])/2+ki*.6)?-1:1;Qd({W:Q,F:nt,V:jt,a:ye,b:le,f:os,est:Et[De],e:De,k:L,H:Te,azar:ge})});let se=[];U.forEach(([ye,le],De)=>{let Pe=(En,Yn)=>ee([ye,le],En,Yn),we=De===8||De===9,Le=De===15;bt.de(fi);for(let[En,Yn,Ns,wi]of[[-3.55,0,.12,6],[3.55,0,.12,6],[0,-3,7.1,.12],[0,3,7.1,.12]]){let[ls,br]=Pe(En,Yn);bt.caja(Ns,2.5,wi,15131868,ls,1.55,br,-Bt)}let[Tn,ki]=Pe(-3.44,0),[os,Ql]=Pe(-3.4,0);bt.de(cn).caja(.05,1.3,3.2,9410197,Tn,1.85,ki,-Bt).de(Oi).caja(.05,1.2,3.1,we?15856108:2377535,os,1.85,Ql,-Bt);let[tc,Ef]=Pe(2.6,-2.95);if(bt.de(Is).caja(.95,2.1,.16,9067064,tc,1.35,Ef,-Bt),we)for(let En of[-1.7,0,1.7]){let[Yn,Ns]=Pe(.5,En);bt.de(Is).caja(4.5,.8,.7,12170148,Yn,.7,Ns,-Bt).de(Oi).caja(4.7,.05,.85,3093559,Yn,1.12,Ns,-Bt);for(let wi=-1.6;wi<2;wi+=.8){let[ls,br]=Pe(.5+wi,En);bt.de(cn).cil(.05,.06,.26,11450040,ls,1.27,br,8)}}else if(Le)for(let En=-2.2;En<=2.3;En+=1.1){let[Yn,Ns]=Pe(.4,En);bt.de(Is).caja(4.8,1.9,.36,9396793,Yn,1.25,Ns,-Bt).de(Oi);for(let wi=0;wi<4;wi++)for(let ls=0;ls<16;ls++){let[br,wf]=Pe(-1.85+ls*.3,En);bt.caja(.26,.24+ge()*.1,.42,[8007466,3033699,12757098,4020804,14078146][Math.floor(ge()*5)],br,.55+wi*.45,wf,-Bt)}}else for(let En=0;En<6;En++)for(let Yn=0;Yn<4;Yn++)se.push(Pe(-1.9+En*.98,-2+Yn*1.34))});let re=new Oe,te=new ue,zt=new Yt,ce=(ye,le,De,Pe,we)=>{let Le=new Gn(ye,le,De.length);De.forEach(([Tn,ki],os)=>{let[Ql,tc]=ee([Tn,ki],Pe[0],0);Le.setMatrixAt(os,te.makeRotationY(-Bt+(Pe[2]||0)).setPosition(Ql,Pe[1],tc)),we&&Le.setColorAt(os,zt.set(we(os)))}),Le.castShadow=Le.receiveShadow=!0,re.add(Le)},ae=y().de(Is).caja(.5,.035,.62,12622442,0,.74,0).de(cn);for(let ye of[-.2,.2])for(let le of[-.26,.26])ae.caja(.028,.73,.028,3817539,ye,.365,le);ae.de(Oi).caja(.42,.035,.42,3497072,.52,.45,0).caja(.035,.36,.42,3497072,.74,.7,0).de(cn);for(let ye of[.34,.7])for(let le of[-.18,.18])ae.caja(.024,.45,.024,4870227,ye,.225,le);let Ge=se.filter(()=>ge()>.28),Ue=[2776432,10242611,14209990,3489867,12555332,6059856,7100022];ce(ae.malla(u.lote).geometry,u.lote,se,[0,.3]),ce(Mt.torso,It,Ge,[.5,1.06,-Math.PI/2],ye=>Ue[ye%7]),ce(Mt.cabeza,It,Ge,[.5,1.5,-Math.PI/2],ye=>[13212280,12158051,14265996,10120013][ye%4]),ce(Mt.pelo,It,Ge,[.5,1.5,-Math.PI/2],ye=>[2037523,3351322,4862240,1315346][ye%4]),re.add(bt.malla(u.lote)),re.visible=!1,b.add(re),b.userData.dentro=re;let Qe=Q.malla(u.clona({color:Ht})),Fe=x.clona();b.userData.vid=Fe,Pt.push(Fe),b.add(Qe,jt.malla(Fe),nt.malla(u.lote)),b.userData.mat=Qe.material},Mt=_f(),It=new Ve({roughness:.82}),R=new Oe,S=y();R.userData={id:"pb",y:0},S.de(Oh).mete(Fn(Tt,.1),7237488,0,.02,0);for(let b=-26;b<20;b+=7.2)for(let L=-42;L<19;L+=7.2)if(Ti(Tt,b,L)){S.de(cn).caja(.4,Te-.1,.4,13289146,b,Te/2,L).de(Ln);for(let Q=0;Q<6;Q++)S.cil(.34,.34,.17,Q%2?2369322:13081134,b,.2+Q*.17,L,14);S.de(cn),Ti(Tt,b+7.2,L)&&S.caja(7.2,.42,.24,12170666,b+3.6,Te-.35,L).caja(7.2,.05,.4,13025975,b+3.6,Te-.55,L),Ti(Tt,b,L+7.2)&&S.caja(.2,.34,7.2,11775908,b,Te-.3,L+3.6)}let W=(b,L)=>[[-1.25,-2.5],[1.25,-2.5],[-1.25,2.5],[1.25,2.5]].every(([Q,nt])=>Ti(Tt,b+Q,L+nt)),dt=0;for(let b=-26;b<20;b+=7.2)for(let L of[2.3,4.9])for(let Q of[-37.8,-26.8,-14.8,-3.8,1.2,12.2])W(b+L,Q)&&(dt++,S.de(Oi).caja(.08,.02,4.8,13218396,b+L+(L<3?-1.25:1.25),.13,Q),ge()>.3&&E(b+L,Q,ge()>.5?0:Math.PI,.12));Ut.forEach(([b,L],Q)=>{let nt=L[0]-b[0],bt=L[1]-b[1],jt=Math.hypot(nt,bt);if(Q!==4){if(Q===3){let se=-Math.atan2(bt,nt),re=Math.round(jt/2.6);S.de(cn).caja(jt,2.1,.05,2050620,(b[0]+L[0])/2,1.2,(b[1]+L[1])/2,se);for(let te=0;te<=re;te++)S.cil(.035,.035,2.35,10133920,b[0]+nt*te/re,1.2,b[1]+bt*te/re,7);return void S.caja(jt,.45,.3,10854290,(b[0]+L[0])/2,Te-.24,(b[1]+L[1])/2,se)}S.de(fi).caja(jt,Te,.28,12236200,(b[0]+L[0])/2,Te/2,(b[1]+L[1])/2,-Math.atan2(bt,nt))}}),R.add(S.malla(u.lote)),R.userData.mat=new Ve,o.add(R),Ct.push(R);for(let b=1;b<=3;b++){let L=new Oe;L.userData={id:"p"+b,y:b*Te},Jt(L,b),o.add(L),Ct.push(L)}let pt=new Oe,vt=y(),yt=y(),lt=new Ps({nivel:r,azar:ge});pt.userData={id:"gym",y:4*Te},vt.de(Ln).mete(Fn(Tt,.3),13026234),Ut.forEach(([b,L])=>{let Q=L[0]-b[0],nt=L[1]-b[1],bt=Math.hypot(Q,nt),jt=-Math.atan2(nt,Q),se=(b[0]+L[0])/2,re=(b[1]+L[1])/2;vt.de(fi).caja(bt+.3,1,.26,14474197,se,.75,re,jt).de(cn).caja(bt+.42,.06,.38,10330785,se,1.28,re,jt)});{let[b,L,Q,nt]=n.gimnasio,bt=Math.hypot(L[0]-b[0],L[1]-b[1]),jt=Math.hypot(nt[0]-b[0],nt[1]-b[1])/2,se=[(b[0]+Q[0])/2,(b[1]+Q[1])/2],re=new Zi([[-jt,0],[jt,0],[jt,3.2],[0,3.9],[-jt,3.2]].map(([zt,ce])=>new At(zt,ce))),te=Math.atan(.7/jt);yt.de(fi).mete(new rr(re,{depth:bt,bevelEnabled:!1}).translate(0,0,-bt/2).rotateY(Math.PI/2),16053230,se[0],.3,se[1],-Bt);for(let zt of[-1,1]){let[ce,ae]=ee(se,0,zt*(jt+.3)/2);yt.de(yf).mete(new Nn(bt+.7,.07,(jt+.32)/Math.cos(te)),14672608,ce,3.89,ae,-Bt,zt*te);let[Ge,Ue]=ee(se,0,zt*(jt+.38));vt.de(cn).caja(bt+.7,.16,.16,10133663,Ge,3.46,Ue,-Bt);for(let Qe=-5;Qe<=5;Qe++){let[Fe,ye]=ee(se,Qe*2.3,zt*(jt+.05));lt.pon(Fe,2.1,ye,1.9,1.25,-Bt+(zt<0?Math.PI:0),Qe*2.3,900+zt),vt.caja(2.02,.07,.12,4673362,Fe,1.44,ye,-Bt).caja(2.02,.07,.12,4673362,Fe,2.76,ye,-Bt);for(let le of[-1,0,1]){let[De,Pe]=ee([Fe,ye],le*.97,0);vt.caja(.05,1.3,.12,4673362,De,2.1,Pe,-Bt)}}}for(let zt=-5;zt<=5;zt+=2){let[ce,ae]=ee(se,zt*2.2,0);vt.de(cn).cil(.3,.3,.3,12172989,ce,4.35,ae,14).bola(.38,12830919,ce,4.62,ae,2)}}let mt=yt.malla(u.clona({color:Ht}));pt.userData.mat=mt.material,vt.de(Is).caja(6,.12,17.5,10120261,12.6,.36,3.6,-Bt);for(let b of[-3.6,.6,4.8,9])Kl(vt,14.6-b*.08,b,.42,10393997,1.2),df(vt,12-b*.08,b+1.6,.42,b>2?13212229:14538955);for(let[b,L]of[[-9,-36],[-5,-36.4],[-9.6,-30],[-20,-14],[-14,-14.6],[-21,9]])Jl(vt,b,L,-Bt,.3);for(let[b,L]of[[-1,-30],[-3.2,-30.2]])Fh(vt,b,L,.3);for(let[b,L]of[[-6,-22.4],[-4.7,-22.3],[-3.4,-22.2]])Jl(vt,b,L,-Bt,.3,"mini");for(let b=0;b<8;b++)for(let L=0;L<3;L++){let[Q,nt]=ee([-12,-27],b*1.2,L*2.6);Uh(vt,Q,nt,-Bt,.3)}vt.de(cn);for(let[b,L,Q,nt]of[[-9,-33,.42,3.6],[-16.8,-14.3,.42,4]])vt.caja(nt,.1,.1,11579044,b,Q,L,-Bt);vt.de(za).caja(5.4,2.5,2.2,13617856,12.9,1.6,-7.4,-Bt).de(Oi).caja(5,1,.1,2042416,12.8,1.9,-6.28,-Bt).de(za).caja(6,.14,3.6,10112309,12.9,2.95,-6.9,-Bt).de(Is).caja(5,.1,.5,9396793,12.8,1.35,-6.05,-Bt),D(4.6,.05,.08,12.8,4*Te+2.8,-5.6),vt.de(Is);for(let b=0;b<13;b++)vt.caja(.07,.16,5.6,9396793,10.2+b*.4,3.26,8.4+b*.035,-Bt);for(let b of[5.9,11.1])vt.caja(5.4,.18,.1,8345138,12.5-b*.03,3.1,b,-Bt);for(let[b,L]of[[10.4,5.8],[15,6.2],[10,11],[14.6,11.4]])vt.caja(.14,2.9,.14,8345138,b,1.75,L,-Bt);{let b=jl({azar:ge,nivel:r});for(let L of[-3.6,.6,4.8,9])b.arbusto(14.6-L*.08,L,.92,.6);pt.add(b.malla())}let Nt=x.clona();Pt.push(Nt),pt.userData.vid=Nt,pt.add(vt.malla(u.lote),mt,lt.malla(Nt)),o.add(pt),Ct.push(pt);let k=new Ve({transparent:!0,emissive:16777215,emissiveIntensity:.12,roughness:.4});{let b=document.createElement("canvas");b.width=2048,b.height=96;let L=b.getContext("2d");L.fillStyle="#fff8e8",L.font="600 66px Marcellus, Georgia, serif",L.textAlign="center",L.textBaseline="middle",L.fillText("UNIVERSIDAD ESP\xCDRITU INGENIUM",1024,52,1900);let Q=new $n(b);Q.colorSpace=Ye,Q.anisotropy=8;let[nt,bt]=Ut[4],jt=bt[0]-nt[0],se=bt[1]-nt[1],re=Math.hypot(jt,se),te=-se/re,zt=jt/re,ce=zt>0?1:-1,ae=new Ne(new ci(24,1.12),k);k.map=k.emissiveMap=Q,ae.position.set((nt[0]+bt[0])/2+te*ce*1.5,.35,(nt[1]+bt[1])/2+zt*ce*1.5),ae.rotation.y=-Math.atan2(se*Math.sign(jt),Math.abs(jt)),Ct[3].add(ae)}let at=y(),rt=new Ps({nivel:r,azar:ge}),Ft=-18.1,it=-22.5,_t=20;at.de(fi).cil(2.5,2.5,4*Te+1.4,14079695,Ft,2*Te+.5,it,48).de(cn).cil(2.72,2.72,.16,12106679,Ft,4*Te+1.26,it,48).de(za).cil(2.62,2.62,.7,10046773,Ft,4*Te+.8,it,48);for(let b=1;b<4;b++){for(let L=0;L<_t;L++){let Q=L/_t*Math.PI*2,nt=rt.s.length;rt.pon(Ft+Math.sin(Q)*2.53,b*Te+2.05,it+Math.cos(Q)*2.53,.8,1.5,Q,L*.8,950+b);for(let jt=nt+1;jt<rt.s.length;jt+=2)rt.s[jt]-=b*Te;let bt=Q+Math.PI/_t;at.de(cn).caja(.06,1.6,.1,4279118,Ft+Math.sin(bt)*2.55,b*Te+2.05,it+Math.cos(bt)*2.55,bt)}for(let L of[1.27,2.83])at.cil(2.6,2.6,.07,5923686,Ft,b*Te+L,it,48)}let Dt=x.clona(),Rt=new Oe;Pt.push(Dt),Rt.add(at.malla(u.lote),rt.malla(Dt)),o.add(Rt),f.de(Ln);for(let b=0;b<13;b++)f.caja(1.7,.28*(13-b),.42,11644063,17.2-b*.03,.14*(13-b),9.6+b*.42,-Bt);let ot=new Oe,St=y(),kt=new Ps({nivel:r,azar:ge}),wt=n.nuevo,ne=wt.reduce((b,L)=>b+L[0],0)/4,Qt=wt.reduce((b,L)=>b+L[1],0)/4,_e=wt.map(([b,L])=>[ne+(b-ne)*.965,Qt+(L-Qt)*.965]);for(let b=0;b<=t.nuevoPisos;b++)St.de(Ln).mete(Fn(wt,.35),14605525,0,b*Te,0);_e.forEach((b,L)=>{let Q=_e[(L+1)%4],nt=Q[0]-b[0],bt=Q[1]-b[1],jt=Math.hypot(nt,bt),se=bt*((b[0]+Q[0])/2-ne)-nt*((b[1]+Q[1])/2-Qt)>0?1:-1,re=Math.atan2(bt/jt*se,-nt/jt*se),te=Math.round(jt/1.5),zt=jt/te;for(let ce=0;ce<t.nuevoPisos;ce++)for(let ae=0;ae<te;ae++){let Ge=(ae+.5)/te,Ue=b[0]+nt*Ge,Qe=b[1]+bt*Ge,Fe=kt.s.length;kt.pon(Ue,ce*Te+.35+(Te-.35)/2,Qe,zt-.05,Te-.4,re,ae*zt,700+ce*9+L);for(let ye=Fe+1;ye<kt.s.length;ye+=2)kt.s[ye]-=ce*Te;St.de(cn).caja(.05,Te-.35,.12,4870998,b[0]+nt*(ae/te),ce*Te+.35+(Te-.35)/2,b[1]+bt*(ae/te),re)}}),wt.forEach((b,L)=>{let Q=wt[(L+1)%4],nt=Q[0]-b[0],bt=Q[1]-b[1],jt=Math.hypot(nt,bt),se=Math.round(jt/2.4);for(let re=0;re<=se;re++)St.de(re%4?cn:za).caja(.12,t.nuevoPisos*Te,.5,re%4?13882059:10046773,b[0]+nt*re/se,t.nuevoPisos*Te/2,b[1]+bt*re/se,-Math.atan2(bt,nt))});for(let b=0;b<5;b++)for(let L=0;L<6;L++)Uh(St,38+b*1.25,-4+L*2.6,0,t.nuevoPisos*Te+.35);{let b=jl({azar:ge,nivel:r});for(let L=0;L<9;L++){let Q=24+L%3*3.6,nt=-4+Math.floor(L/3)*6;Kl(St,Q,nt,t.nuevoPisos*Te+.35,10393997,2.2),b.arbusto(Q,nt,t.nuevoPisos*Te+1,.9)}ot.add(b.malla())}let Ee=x.clona();Pt.push(Ee),ot.add(St.malla(u.lote),kt.malla(Ee)),ot.visible=!1,o.add(ot),o.add(f.malla(u.lote),P.malla(u.lote),m.malla(),w.malla());let Se=new Ve({vertexColors:!0,emissive:16766090,emissiveIntensity:.15}),ze=O.malla(Se),qe=Ot.malla(Se);ze.castShadow=qe.castShadow=!1,o.add(ze,qe);let hn=[[41.5,10.5,-2,190],[41,10.5,14,190],[25,10,4,95],[-6,10.5,28,260],[20,9,-27,95]].map(([b,L,Q,nt])=>{let bt=new oa(16769723,0,54,1.75);return bt.position.set(b,L,Q),bt.userData.i=nt,o.add(bt),bt}),nn=!1,pi=()=>hn.forEach((b,L)=>b.intensity=nn&&!(ot.visible&&L<3)?b.userData.i:0),Bi=Wd({cuerpo:Mt,movil:w.movil,quietos:_,H:Te,tapado:(b,L)=>Ti(wt,b,L),canchas:[[33.9,5,13.2,27.6,7],[48.5,6.4,13.2,27.6,8],[22,2.6,8,28,5]],mesas:[[23.4,-21.6],[23.6,-26.2]],pasillos:[[ee(n.origen,1,7.8),ee(n.origen,41,7.8)],[ee(n.origen,1,22.4),ee(n.origen,41,22.4)]],calle:C.eje,banqueta:X(C.oeste,-.9)});o.add(Bi.g);let Ds=!s,zi=3,Ls=0,Sr=b=>{let L=document.createElement(e&&!b?"button":"span");return L.className="etq "+b,i.append(L),L},un=Ct.map(b=>{let L=Sr("");return L.dataset.piso=b.userData.id,L.onclick=()=>e?.(b.userData.id),L}),$l=(t.sitios||[]).map(([b,L,Q,nt])=>{let bt=Sr("sitio");return bt.textContent=b,{d:bt,p:rs(L,Q,nt)}}),Ei=rs(),On=0,as=0,bn=!0,ka=!0,qn=null,A=1,K=()=>{a.shadowMap.needsUpdate=!0,bn=!0};K();let xt=()=>{let b=i.clientWidth,L=i.clientHeight;if(!b)return;a.setSize(b,L,!1),d.tam(b,L),c.aspect=b/L,c.fov=b<560?50:34,c.updateProjectionMatrix();let Q=A;A=Math.max(1,.5/(Math.tan(c.fov*Math.PI/360)*c.aspect)),qn||c.position.sub(h.target).multiplyScalar(A/Q).add(h.target),bn=!0};new ResizeObserver(xt).observe(i),xt(),h.addEventListener("change",()=>bn=!0),h.addEventListener("start",()=>qn=null),new IntersectionObserver(([b])=>{ka=b.isIntersecting,bn=!0}).observe(i);let ct=(b,L)=>{s?(c.position.copy(b),h.target.copy(L),bn=!0):qn={p:b,t:L}},ut=(b,L)=>rs(...b).sub(rs(...L)).multiplyScalar(A).add(rs(...L)),qt=0,ie=0,Wt=0,Kt=b=>{let L=b-qt;if(qt=b,L>400||!Ds){ie=Wt=0;return}if(Wt+=L,++ie<45)return;let Q=Wt/ie,nt=a.getPixelRatio();ie=Wt=0,Q>52&&nt>.8&&(a.setPixelRatio(Math.max(.8,nt*.78)),xt())};return a.setAnimationLoop(b=>{if(!ka){Ls=b;return}let L=b-Ls;if(L<26&&!qn&&(h.update(),!bn)||(L>=26&&(Ls=b,Ds&&(zi+=Math.min(L,80)/1e3,bn=!0)),Math.abs(as-On)>.002&&(On=s?as:On+(as-On)*.11,K()),qn&&(c.position.lerp(qn.p,.09),h.target.lerp(qn.t,.09),bn=!0,c.position.distanceTo(qn.p)<.3&&(qn=null)),h.update(),!bn))return;bn=!1,Ct.forEach((te,zt)=>{te.position.y=te.userData.y+On*zt*8.5}),Rt.visible=On<.03,Ct.forEach(te=>te.userData.dentro&&(te.userData.dentro.visible=On>.03)),Bi.paso(zi,Ct.map(te=>te.position.y),On),p.shadow.intensity=.96-.5*Math.min(1,On),m.viento(zi),d.render(),Kt(b);let Q=i.clientWidth,nt=i.clientHeight,bt=Q<560,jt=(c.position.y-h.target.y)/c.position.distanceTo(h.target)<.94&&(!bt||as>0),se=-99;[...Ct.keys()].reverse().forEach(te=>{let zt=Ct[te];if(un[te].hidden=!jt||!un[te].title,un[te].hidden)return;let ce=bt?un[te].title.split(",")[0]:un[te].title;un[te].textContent!==ce&&(un[te].textContent=ce),Ei.set(-27,zt.position.y+(te===4?2.2:Te/2),14).project(c);let ae=Math.max((1-Ei.y)/2*nt,se+30);se=ae;let Ge=un[te].offsetWidth;un[te].style.transform=`translate(${Math.max(8,Math.min(Q-Ge-8,(Ei.x+1)/2*Q-Ge*.75))}px,${ae-13}px)`});let re=un.filter(te=>!te.hidden).map(te=>{let[zt,ce]=te.style.transform.match(/-?[\d.]+/g).map(Number);return[zt,ce,zt+te.offsetWidth,ce+te.offsetHeight]});$l.forEach(({d:te,p:zt})=>{Ei.copy(zt).project(c);let ce=(Ei.x+1)/2*Q,ae=(1-Ei.y)/2*nt;if(te.hidden=Q<640||On>.05||ot.visible&&!/Estac/.test(te.textContent)||ce<0||ce>Q||ae<10||ae>nt-60,te.hidden)return;let Ge=te.offsetWidth,Ue=te.offsetHeight,Qe=Math.max(8,Math.min(Q-Ge-8,ce-Ge/2)),Fe=ae-12;for(let ye=0;ye<8&&re.some(le=>Qe<le[2]+4&&Qe+Ge>le[0]-4&&Fe<le[3]+3&&Fe+Ue>le[1]-3);ye++)Fe-=Ue+5;re.push([Qe,Fe,Qe+Ge,Fe+Ue]),te.style.transform=`translate(${Qe}px,${Fe}px)`})}),{etiquetas(b){un.forEach(L=>{L.title=b[L.dataset.piso]||""}),bn=!0},escenario({usa:b,nuevo:L}){Ct.forEach(Q=>{let nt=b.includes(Q.userData.id);Q.userData.vid&&(Q.userData.vid.userData.u.uFuerza.value=nt?.85:0),Q.userData.mat.color.copy(nt?gt(Ht,wv,.34):gt(Ht,Ht,0))}),un.forEach(Q=>Q.classList.toggle("on",b.includes(Q.dataset.piso))),ot.visible=!!L,ft.visible=Zt.visible=qe.visible=!L,Bi.sinCanchas?.(!!L),pi(),K()},separar(b){as=b?1:0;let L=rs(b?2:18,b?24:2,-2);ct(ut(b?[30,74,118]:l.inicio[0],L.toArray()),L)},canchas(b){Y.map=b?z:$,bn=!0},noche(b){i.classList.toggle("noche",b),H.visible=b,d.noche(b),nn=b,pi(),Se.emissiveIntensity=b?3:.15,Pt.forEach(L=>L.userData.u.uNoche.value=b?1:0),k.emissiveIntensity=b?1.1:.12,w.noche(b),Bi.noche(b),K()},mover(b){Ds=b,bn=!0},gente:Bi.cuantos,vista(b){let[L,Q]=l[b];ct(ut(L,Q),rs(...Q))},girar(b){let L=c.position.clone().sub(h.target).applyAxisAngle(rs(0,1,0),b);ct(h.target.clone().add(L),h.target.clone())},acercar(b){let L=c.position.clone().sub(h.target);L.setLength(Math.max(34,Math.min(230,L.length()*b))),ct(h.target.clone().add(L),h.target.clone())},aulas:U.length,bajo:dt}}var zh=i=>Math.round(i).toLocaleString("es-MX");function jS(i,t){mn("#tresd").innerHTML=`<div class="lienzo" id="lienzo" role="group" aria-label="Modelo 3D del edificio, las canchas y el predio"><div class="mandos"><button type="button" data-m="izq" aria-label="Girar a la izquierda">\u27F2</button><button type="button" data-m="der" aria-label="Girar a la derecha">\u27F3</button><button type="button" data-m="mas" aria-label="Acercar">+</button><button type="button" data-m="menos" aria-label="Alejar">\u2212</button><button type="button" data-m="sep" aria-pressed="false">Separar pisos</button></div></div>
  <div class="esc"><div class="vistas" role="group" aria-label="Vistas"><button type="button" data-v3="inicio">General</button><button type="button" data-v3="frente">Frente</button><button type="button" data-v3="canchas">Canchas</button><button type="button" data-v3="arriba">Desde arriba</button></div>
  <div class="ver"><label class="hoy"><input type="checkbox" id="noche"> De noche, con el turno de la tarde</label><label class="hoy"><input type="checkbox" id="hoy"> Canchas como est\xE1n hoy</label><label class="hoy"><input type="checkbox" id="pausa"> Detener el movimiento</label></div>
  <div class="opciones" id="escenarios" role="radiogroup" aria-label="Cu\xE1nto usa la universidad">${t.map((s,r)=>`<button type="button" role="radio" data-i="${r}">${s.t}<b>${zh(s.n)}</b></button>`).join("")}</div>
  <p class="grande"><b id="capN"></b> <span>estudiantes inscritos</span></p><p id="capT"></p>
  <details><summary>C\xF3mo se calcula el cupo</summary><p>De cada 100 m\xB2 de piso, 55 son aula; el resto son pasillos, ba\xF1os, oficinas y laboratorios. Cada estudiante sentado ocupa 1.8 m\xB2. Cada lugar se usa en dos turnos, con 85 % de ocupaci\xF3n. ${i.notaCupo||""} El n\xFAmero final lo fijan Protecci\xF3n Civil y el reglamento de construcci\xF3n de Tijuana.</p><p>El modelo sale de la foto a\xE9rea, las fotos del lugar y el aval\xFAo. Los salones por dentro, los colores de las canchas y las plantas son ilustrativos.</p></details></div>`;let e;try{e=Tf(mn("#lienzo"),i.geo),e.etiquetas(i.etiquetas),mn("#gente3d")&&(mn("#gente3d").textContent=zh(e.gente))}catch(s){console.warn(s),mn("#lienzo").classList.add("sin3d")}let n=s=>{let r=t[s];kh("#escenarios button").forEach((a,o)=>a.setAttribute("aria-checked",o===s)),mn("#capN").textContent=zh(r.n),mn("#capT").textContent=r.x,e?.escenario(r)};mn("#escenarios").onclick=s=>{let r=s.target.closest("button");r&&n(+r.dataset.i)},mn(".vistas").onclick=s=>{let r=s.target.dataset.v3;r&&e?.vista(r)},mn("#hoy").onchange=s=>e?.canchas(s.target.checked),mn("#noche").onchange=s=>e?.noche(s.target.checked),mn("#pausa").checked=matchMedia("(prefers-reduced-motion: reduce)").matches,mn("#pausa").onchange=s=>e?.mover(!s.target.checked),mn("#lienzo .mandos").onclick=s=>{let r=s.target.dataset.m;if(!(!r||!e)&&(r==="izq"&&e.girar(.45),r==="der"&&e.girar(-.45),r==="mas"&&e.acercar(.8),r==="menos"&&e.acercar(1.25),r==="sep")){let a=s.target.getAttribute("aria-pressed")!=="true";s.target.setAttribute("aria-pressed",a),s.target.textContent=a?"Juntar pisos":"Separar pisos",e.separar(a)}},n(0)}var ZS=i=>{mn("#zonas").innerHTML=i.zonas.map(t=>`<polygon points="${i.geo.svg[t.id]}" style="--c:${t.c}"/>`).join("")+`<polygon class="lim" points="${i.geo.svg.predio}"/>`,mn("#areas").innerHTML=i.zonas.map(t=>`<tr><th><i style="background:${t.c}"></i>${t.t}</th><td>${t.m}</td></tr>`).join("")+i.areas.map(([t,e,n])=>`<tr class="${n?"":"total"}"><th>${t}</th><td>${e}</td></tr>`).join("")};export{jS as a,ZS as b};
